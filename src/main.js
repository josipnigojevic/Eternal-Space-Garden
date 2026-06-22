import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import "./styles.css";
import { InputManager } from "./core/input.js";
import { AudioManager } from "./core/audio.js";
import { DiscoveryStore } from "./core/discovery.js";
import { Universe } from "./game/universe.js";
import { createShip, FlightController } from "./game/ship.js";
import { SurfaceWorld } from "./game/surface.js";
import { PLANET_TYPES } from "./game/planets.js";
import { generateSettlementData } from "./game/settlements.js";
import { UIManager } from "./ui/ui.js";

class EndlessStarGarden {
  constructor() {
    this.canvas = document.querySelector("#game-canvas");
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 90000);
    this.scene = this.createSpaceScene();
    this.input = new InputManager(this.canvas);
    this.audio = new AudioManager();
    this.ui = new UIManager();
    this.clock = new THREE.Clock();
    this.started = false;
    this.transitioning = false;
    this.mode = "space";
    this.surface = null;
    this.frameTimes = [];
    this.lastBoostSound = 0;
    this.lastRadarUpdate = -1;
    this.lastDebugUpdate = -1;
    this.lastCollisionNotice = -10;
    this.activeSettlementSpeechId = null;
    this.seed = "";

    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.85, 0.7, 0.72);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    this.ui.onStart = (seed) => this.start(seed);
    this.ui.onMute = () => this.ui.setMuted(this.audio.toggleMute());
    this.ui.onFullscreenChange = () => window.setTimeout(() => this.resize(), 60);
    this.ui.onClear = () => {
      this.store.clear();
      this.ui.renderIndex();
      this.ui.updateIndexCounts();
      this.ui.toast("Space Index cleared");
    };

    window.addEventListener("resize", () => this.resize());
    this.animate();

    // Lightweight browser smoke modes make automated WebGL checks possible
    // without weakening the normal click-to-start audio flow.
    const smokeMode = new URLSearchParams(window.location.search).get("smoke");
    const smokeBiome = new URLSearchParams(window.location.search).get("biome");
    if (smokeMode) {
      window.setTimeout(async () => {
        await this.start("AUTOMATED-SMOKE-TEST", true);
        if (smokeMode === "space-settled") {
          for (let frame = 0; frame < 240; frame += 1) {
            this.universe.update(this.ship.position, frame / 60, 1 / 60);
          }
        }
        if (smokeMode === "space-star") {
          const star = this.universe.stars.find((object) => object.userData.star.id === "star:0:0:0");
          if (star) {
            const position = new THREE.Vector3();
            star.getWorldPosition(position);
            this.ship.position.copy(position).add(new THREE.Vector3(0, 30, star.userData.star.radius + 920));
            this.flight.yaw = Math.PI;
            this.flight.speed = 0;
            this.camera.position.copy(this.ship.position).add(new THREE.Vector3(0, 24, 72));
            this.camera.lookAt(position);
            for (let frame = 0; frame < 240; frame += 1) {
              this.universe.update(this.ship.position, frame / 60, 1 / 60);
            }
          }
        }
        if (
          smokeMode === "surface" ||
          smokeMode === "surface-grass" ||
          smokeMode === "surface-water" ||
          smokeMode === "surface-dark" ||
          smokeMode === "surface-rogue" ||
          smokeMode === "surface-settlement"
        ) {
          const home = this.universe.planets.find((object) => object.userData.planet.isHome);
          if (home) {
            const requestedBiome = smokeMode === "surface-grass"
              ? "jungle"
              : smokeMode === "surface-water"
                ? "ocean"
                : smokeMode === "surface-dark"
                  ? "ice"
                  : smokeMode === "surface-rogue"
                    ? "rogue"
                : smokeBiome;
            if (requestedBiome && PLANET_TYPES[requestedBiome]) {
              const config = PLANET_TYPES[requestedBiome];
              Object.assign(home.userData.planet, {
                type: requestedBiome,
                typeLabel: config.label,
                colors: config.colors,
                atmosphere: config.atmosphere,
                waterCoverage: requestedBiome === "ocean" ? 88 : requestedBiome === "jungle" ? 46 : requestedBiome === "toxic" ? 34 : home.userData.planet.waterCoverage,
                temperature: smokeMode === "surface-dark" ? -82 : smokeMode === "surface-rogue" ? -128 : home.userData.planet.temperature,
                isRogue: smokeMode === "surface-rogue",
                star: smokeMode === "surface-rogue" ? null : home.userData.planet.star,
                starSystem: smokeMode === "surface-rogue" ? null : home.userData.planet.starSystem,
                stellarIrradiance: smokeMode === "surface-rogue"
                  ? 0.018
                  : smokeMode === "surface-dark"
                    ? 0.22
                    : home.userData.planet.stellarIrradiance
              });
            }
            if (smokeMode === "surface-settlement") {
              home.userData.planet.settlement = generateSettlementData(home.userData.planet, true);
            }
            await this.land(home.userData.planet);
            if (
              smokeMode === "surface-grass" ||
              smokeMode === "surface-water" ||
              smokeMode === "surface-dark" ||
              smokeMode === "surface-rogue"
            ) {
              for (let frame = 0; frame < 180; frame += 1) this.surface.update(1 / 60);
            }
            if (smokeMode === "surface-settlement" && this.surface.settlementSystem) {
              const settlementPosition = this.surface.settlementSystem.root.position;
              this.surface.drone.position.set(
                settlementPosition.x,
                this.surface.heightAt(settlementPosition.x, settlementPosition.z) + 3.2,
                settlementPosition.z + 24
              );
            }
          }
        } else if (smokeMode === "index" || smokeMode === "index-species" || smokeMode === "index-settlement") {
          const home = this.universe.planets.find((object) => object.userData.planet.isHome);
          if (home) {
            this.store.discoverPlanet(home.userData.planet);
            home.userData.planet.species.forEach((species) => this.store.discoverSpecies(species, home.userData.planet));
            if (smokeMode === "index-settlement") {
              const settlement = generateSettlementData(home.userData.planet, true);
              this.store.discoverSettlement(settlement, home.userData.planet);
            }
            this.ui.updateIndexCounts();
            this.ui.toggleLog();
            if (smokeMode === "index-species") document.querySelector('[data-tab="species"]').click();
            if (smokeMode === "index-settlement") document.querySelector('[data-tab="settlements"]').click();
          }
        }
      }, 40);
    }
  }

  createSpaceScene() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x02030b);
    scene.fog = new THREE.FogExp2(0x03040d, 0.000011);
    scene.add(new THREE.HemisphereLight(0x8799d5, 0x090914, 1.45));
    const light = new THREE.DirectionalLight(0xffe7cf, 2.8);
    light.position.set(-600, 800, 400);
    scene.add(light);
    const violet = new THREE.PointLight(0x6b4dff, 6, 2400, 1.3);
    violet.position.set(900, 120, -900);
    scene.add(violet);
    return scene;
  }

  async start(seed, silent = false) {
    if (this.started) return;
    this.started = true;
    this.seed = seed;
    if (!silent) await this.audio.start();
    this.store = new DiscoveryStore(seed);
    this.universe = new Universe(this.scene, seed);
    this.ship = createShip();
    this.ship.position.set(0, 20, 0);
    this.scene.add(this.ship);
    this.flight = new FlightController(this.ship, this.camera, this.input);
    this.camera.position.set(0, 34, 42);
    this.universe.update(this.ship.position, 0, 0);
    this.ui.start(seed, this.store);
    this.ui.setMode("space");
    this.audio.setMood("space");
  }

  update(delta, elapsed) {
    this.handleGlobalInput();
    if (!this.started || this.transitioning || this.ui.isPanelOpen()) return;

    if (this.mode === "space") {
      this.flight.update(delta, (position, velocity) => this.universe.resolveCollision(position, velocity, 5));
      this.universe.update(this.ship.position, elapsed, delta);
      if (this.flight.lastCollision && elapsed - this.lastCollisionNotice > 1.4) {
        this.lastCollisionNotice = elapsed;
        this.ui.toast(`Proximity shield: ${this.flight.lastCollision.label}`);
      }
      this.updateSpaceUI(elapsed);
      if (this.flight.boosting && elapsed - this.lastBoostSound > 1.25) {
        this.audio.sound("boost");
        this.lastBoostSound = elapsed;
      }
      if (this.input.consume("KeyE")) this.scanSpace();
      if (this.input.consume("KeyL")) this.tryLand();
    } else {
      this.surface.update(delta);
      if (this.surface.lastCollision && elapsed - this.lastCollisionNotice > 1.4) {
        this.lastCollisionNotice = elapsed;
        this.ui.toast("Drone proximity field engaged");
      }
      this.updateSurfaceUI();
      if (this.input.consume("KeyE")) this.scanSurface();
      if (this.input.consume("KeyR")) this.returnToSpace();
    }
  }

  handleGlobalInput() {
    if (!this.started) return;
    if (this.input.consume("KeyJ") || this.input.consume("Tab")) this.ui.toggleLog();
    if (this.input.consume("KeyH")) this.ui.toggleHelp();
    if (this.input.consume("KeyM")) this.ui.setMuted(this.audio.toggleMute());
    if (this.input.consume("Backquote")) this.ui.toggleDebug();
    if (this.input.consume("Escape")) this.ui.closePanels();
  }

  updateSpaceUI(elapsed) {
    const nearest = this.universe.nearest(this.ship.position, 360);
    if (nearest) {
      const planet = nearest.object.userData.planet;
      const star = nearest.object.userData.star;
      const anomaly = nearest.object.userData.anomaly;
      this.ui.setNearby({
        kind: planet ? planet.typeLabel.toUpperCase() : star ? star.typeLabel.toUpperCase() : "RARE ANOMALY",
        name: planet ? planet.name : star ? star.name : anomaly.name,
        land: Boolean(planet && nearest.distance < 105)
      });
    } else {
      this.ui.setNearby(null);
    }
    const chunk = this.universe.currentChunk;
    this.ui.setLocation(
      `The ${this.regionName(chunk.x, chunk.y, chunk.z)} Expanse`,
      `sector ${chunk.x}, ${chunk.y}, ${chunk.z} · three-dimensional drift`
    );
    this.ui.setSpeed(this.flight.speed);
    if (elapsed - this.lastRadarUpdate > 0.16) {
      this.lastRadarUpdate = elapsed;
      this.ui.setRadar(this.universe.scannables.map((object) => {
        const worldPosition = new THREE.Vector3();
        object.getWorldPosition(worldPosition);
        return {
          worldPosition,
          planet: object.userData.planet,
          star: object.userData.star
        };
      }), this.ship.position);
    }
  }

  updateSurfaceUI() {
    const nearest = this.surface.nearest();
    const settlementEncounter = this.surface.nearestSettlement();
    if (settlementEncounter) {
      if (this.activeSettlementSpeechId !== settlementEncounter.settlement.id) {
        this.activeSettlementSpeechId = settlementEncounter.settlement.id;
        this.ui.showAlienSubtitle(settlementEncounter.settlement, settlementEncounter.settlement.phrases[0]);
      }
    } else if (this.activeSettlementSpeechId) {
      this.activeSettlementSpeechId = null;
      this.ui.hideAlienSubtitle();
    }
    if (!nearest) {
      this.ui.setNearby(null);
      return;
    }
    const species = nearest.object.userData.species;
    const flora = nearest.object.userData.flora;
    const settlement = nearest.object.userData.settlement;
    this.ui.setNearby({
      kind: settlement ? `${settlement.rarity.toUpperCase()} HUMANOID SIGNAL` : species ? `${species.rarity.toUpperCase()} LIFEFORM` : "LOCAL FLORA",
      name: settlement?.name || species?.name || flora?.name,
      land: false
    });
  }

  scanSpace() {
    const nearest = this.universe.nearest(this.ship.position, 320);
    if (!nearest) {
      this.ui.toast("No coherent signal within scanner range");
      return;
    }
    const planet = nearest.object.userData.planet;
    const star = nearest.object.userData.star;
    const anomaly = nearest.object.userData.anomaly;
    this.audio.sound("scan");
    if (planet) {
      const fresh = this.store.discoverPlanet(planet);
      this.ui.showScan({
        title: planet.name,
        body: planet.scan,
        tags: [
          planet.typeLabel,
          planet.starSystem ? `${planet.starSystem} system` : "unbound",
          `${planet.temperature}°C`,
          planet.composition
        ]
      });
      if (fresh) {
        this.audio.sound("discovery");
        this.ui.toast("New world preserved in the Space Index");
      }
      this.ui.updateIndexCounts();
    } else if (star) {
      this.ui.showScan({
        title: star.name,
        body: star.scan,
        tags: [star.typeLabel, `class ${star.spectralClass}`, `${star.luminosity.toFixed(2)} luminosity`]
      });
    } else {
      this.ui.showScan({ title: anomaly.name, body: anomaly.scan, tags: ["rare anomaly", "unresolved", "nonlocal"] });
    }
  }

  tryLand() {
    const nearest = this.universe.nearest(this.ship.position, 110, true);
    if (!nearest) {
      this.ui.toast("Move closer to a planetary atmosphere");
      return;
    }
    const planet = nearest.object.userData.planet;
    if (planet.type === "gas") {
      this.ui.toast("No stable surface found. Orbital scan only.");
      return;
    }
    this.land(planet);
  }

  async land(planet) {
    if (this.transitioning) return;
    this.transitioning = true;
    const celestialContext = this.surfaceCelestialContext(planet);
    this.audio.sound("land");
    await this.ui.showTransition(`Descending to ${planet.name}`, () => {
      this.surface = new SurfaceWorld(planet, this.camera, this.input, celestialContext);
      this.mode = "surface";
      this.ship.visible = false;
      this.renderPass.scene = this.surface.scene;
      this.renderer.toneMappingExposure = THREE.MathUtils.clamp(
        0.42 + (planet.stellarIrradiance ?? 1) * 0.24,
        planet.isRogue ? 0.4 : 0.46,
        0.84
      );
      this.bloom.strength = 0.38;
      this.ui.setMode("surface", planet);
      this.ui.setNearby(null);
      this.audio.setMood(planet.type);
    });
    this.transitioning = false;
  }

  surfaceCelestialContext(planet) {
    const source = this.universe.planets.find((object) => object.userData.planet.id === planet.id);
    if (!source) return { nearby: [] };
    const sourcePosition = new THREE.Vector3();
    source.getWorldPosition(sourcePosition);
    const nearby = this.universe.planets
      .filter((object) => object !== source)
      .map((object) => {
        const data = object.userData.planet;
        const position = new THREE.Vector3();
        object.getWorldPosition(position);
        const direction = position.clone().sub(sourcePosition);
        const distance = Math.max(1, direction.length());
        direction.normalize();
        direction.y = Math.abs(direction.y) * 0.55 + 0.2;
        return {
          distance,
          direction,
          size: THREE.MathUtils.clamp(data.radius / distance * 720, 17, 62),
          colors: data.colors,
          atmosphere: data.atmosphere,
          rings: data.rings
        };
      })
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);
    const sourceStar = this.universe.stars.find((object) => object.userData.star.id === planet.star?.id);
    let star = null;
    if (sourceStar) {
      const starPosition = new THREE.Vector3();
      sourceStar.getWorldPosition(starPosition);
      const direction = starPosition.sub(sourcePosition);
      const distance = Math.max(1, direction.length());
      const data = sourceStar.userData.star;
      star = {
        kind: "star",
        distance,
        direction: direction.normalize(),
        size: THREE.MathUtils.clamp(data.radius / distance * 720, 42, 108),
        colors: data.colors,
        atmosphere: data.color,
        star: data
      };
    }
    return { nearby, star };
  }

  scanSurface() {
    const nearest = this.surface.nearest(27);
    if (!nearest) {
      this.ui.toast("Move closer to a lifeform or unusual flora");
      return;
    }
    const species = nearest.object.userData.species;
    const flora = nearest.object.userData.flora;
    const settlement = nearest.object.userData.settlement;
    this.audio.sound("scan");
    if (settlement) {
      const fresh = this.store.discoverSettlement(settlement, this.surface.planet);
      this.ui.showAlienSubtitle(settlement, settlement.phrases[1] || settlement.phrases[0]);
      this.ui.showScan({
        title: settlement.name,
        body: `${settlement.description} “${settlement.phrases[1] || settlement.phrases[0]}” ${settlement.translation}`,
        tags: [settlement.rarity, settlement.language, `${settlement.inhabitants} inhabitants`]
      });
      if (fresh) {
        this.audio.sound("discovery");
        this.ui.toast("Humanoid settlement preserved in the Space Index");
      }
      this.ui.updateIndexCounts();
    } else if (species) {
      const fresh = this.store.discoverSpecies(species, this.surface.planet);
      this.ui.showScan({
        title: species.name,
        body: species.description,
        tags: [species.rarity, species.bodyType, species.habitat]
      });
      if (fresh) {
        this.audio.sound("discovery");
        this.ui.toast("New lifeform preserved in the Space Index");
      }
      this.ui.updateIndexCounts();
    } else {
      this.ui.showScan({
        title: flora.name,
        body: flora.description,
        tags: flora.tags || [flora.archetype || "flora", flora.rarity || this.surface.planet.type, "local specimen"]
      });
    }
  }

  async returnToSpace() {
    if (this.transitioning) return;
    this.transitioning = true;
    this.audio.sound("return");
    await this.ui.showTransition("Returning to orbital silence", () => {
      this.surface.dispose();
      this.surface = null;
      this.activeSettlementSpeechId = null;
      this.ui.hideAlienSubtitle();
      this.mode = "space";
      this.ship.visible = true;
      this.renderPass.scene = this.scene;
      this.renderer.toneMappingExposure = 1.12;
      this.bloom.strength = 0.85;
      this.camera.position.copy(this.ship.position).add(new THREE.Vector3(0, 20, 40));
      this.ui.setMode("space");
      this.audio.setMood("space");
    });
    this.transitioning = false;
  }

  regionName(x, y, z) {
    const names = ["Luminous", "Velvet", "Quiet", "Orchid", "Prismatic", "Tidal", "Amber", "Singing", "Hollow", "Celadon"];
    const index = Math.abs((x * 17 + y * 23 + z * 31 + this.seed.length * 7) % names.length);
    return names[index];
  }

  resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.composer.setSize(width, height);
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    this.update(delta, elapsed);

    const now = performance.now();
    this.frameTimes.push(now);
    while (this.frameTimes.length && this.frameTimes[0] < now - 1000) this.frameTimes.shift();
    if (this.started && elapsed - this.lastDebugUpdate > 0.25) {
      this.lastDebugUpdate = elapsed;
      const surfaceDebug = this.mode === "surface" && this.surface;
      const streamStats = surfaceDebug ? this.surface.surfaceChunks.stats : this.universe.stats;
      this.ui.updateDebug({
        chunk: surfaceDebug
          ? { ...this.surface.surfaceChunks.currentChunk, y: null }
          : this.universe.currentChunk,
        activeChunks: streamStats.activeChunks,
        chunkLimit: surfaceDebug ? this.surface.activeChunkLimit : 27,
        loadedChunks: streamStats.loadedChunks,
        queuedChunks: streamStats.queuedChunks,
        lastGenerationMs: streamStats.lastGenerationMs,
        fps: this.frameTimes.length,
        seed: this.seed,
        mode: this.mode
      });
    }

    this.composer.render();
    this.input.endFrame();
  }
}

new EndlessStarGarden();
