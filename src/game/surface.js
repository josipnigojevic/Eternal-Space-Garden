import * as THREE from "three";
import { fbm2D, intRange, range, rngFrom } from "../core/random.js";
import { createCreature, updateCreature } from "./species.js";
import { createFloraField, updateFloraField } from "./flora.js";
import { createSettlement, updateSettlement } from "./settlements.js";
import {
  createSurfaceSky,
  createWaterSurface,
  createWeatherSystem,
  createWindSystem,
  updateWaterSurface,
  updateWeatherSystem,
  updateWindSystem
} from "./surface-environment.js";
import { disposeObject } from "./dispose.js";

export const SURFACE_SIZE = 2200;

const TERRAIN_PROFILES = {
  jungle: { broad: 58, ridge: 22, mountain: 45, detail: 7, broadFreq: 0.00165, ridgeFreq: 0.0042, mountainFreq: 0.00072 },
  ocean: { broad: 26, ridge: 12, mountain: 34, detail: 4, broadFreq: 0.00145, ridgeFreq: 0.0038, mountainFreq: 0.00062 },
  crystal: { broad: 72, ridge: 52, mountain: 88, detail: 10, broadFreq: 0.0019, ridgeFreq: 0.0054, mountainFreq: 0.00076 },
  toxic: { broad: 48, ridge: 28, mountain: 52, detail: 8, broadFreq: 0.0017, ridgeFreq: 0.0048, mountainFreq: 0.0007 },
  desert: { broad: 46, ridge: 18, mountain: 66, detail: 6, broadFreq: 0.00125, ridgeFreq: 0.0032, mountainFreq: 0.00056 },
  rocky: { broad: 70, ridge: 45, mountain: 92, detail: 11, broadFreq: 0.0018, ridgeFreq: 0.005, mountainFreq: 0.00068 },
  ice: { broad: 54, ridge: 36, mountain: 74, detail: 7, broadFreq: 0.00155, ridgeFreq: 0.0044, mountainFreq: 0.00062 }
};

export class SurfaceWorld {
  constructor(planet, camera, input, celestialContext = {}) {
    this.planet = planet;
    this.camera = camera;
    this.input = input;
    this.celestialContext = celestialContext;
    this.wind = createWindSystem(planet);
    updateWindSystem(this.wind, 0);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(planet.colors[1]).multiplyScalar(0.1);
    this.baseFogDensity = planet.type === "jungle" ? 0.00082 : planet.type === "ocean" ? 0.00072 : 0.00064;
    this.scene.fog = new THREE.FogExp2(
      this.scene.background.clone().lerp(new THREE.Color(planet.atmosphere), 0.19),
      this.baseFogDensity
    );
    this.rng = rngFrom(planet.seed, "surface");
    this.noiseSeed = Math.floor(this.rng() * 100000);
    this.creatures = [];
    this.scannables = [];
    this.obstacles = [];
    this.floraAnimated = [];
    this.floraWindUniforms = null;
    this.floraStats = null;
    this.settlementSystem = null;
    this.water = null;
    this.weather = null;
    this.yaw = 0;
    this.pitch = -0.08;
    this.speed = 0;
    this.time = 0;

    this.buildLighting();
    this.buildSky();
    this.buildTerrain();
    this.buildWeather();
    this.buildSettlement();
    this.buildFlora();
    this.buildCreatures();
    this.drone = this.buildDrone();
    this.scene.add(this.drone);
    this.drone.position.set(0, this.heightAt(0, 0) + 3.2, 0);
    this.camera.position.set(0, this.drone.position.y + 7, 14);
  }

  buildLighting() {
    this.scene.add(new THREE.HemisphereLight(this.planet.atmosphere, this.planet.colors[1], 1.28));
    const sun = new THREE.DirectionalLight(0xfff1dc, 2.05);
    sun.position.set(-280, 420, 160);
    sun.castShadow = false;
    this.scene.add(sun);
    const horizon = new THREE.PointLight(this.planet.atmosphere, 2.4, 940);
    horizon.position.set(460, 105, -580);
    this.scene.add(horizon);
    const fill = new THREE.DirectionalLight(this.planet.colors[2], 0.48);
    fill.position.set(220, 90, 320);
    this.scene.add(fill);
  }

  buildSky() {
    this.sky = createSurfaceSky(this.planet, rngFrom(this.planet.seed, "surface-sky"), this.celestialContext);
    this.scene.add(this.sky);
  }

  heightAt(x, z) {
    const profile = TERRAIN_PROFILES[this.planet.type] || TERRAIN_PROFILES.rocky;
    const broad = fbm2D(x * profile.broadFreq, z * profile.broadFreq, this.noiseSeed) * profile.broad;
    const ridgeNoise = 1 - Math.abs(fbm2D(x * profile.ridgeFreq, z * profile.ridgeFreq, this.noiseSeed + 113));
    const ridges = (Math.pow(ridgeNoise, 3.2) - 0.28) * profile.ridge;
    const macro = fbm2D(x * profile.mountainFreq, z * profile.mountainFreq, this.noiseSeed + 431);
    const mountains = Math.pow(Math.max(0, macro - 0.12), 2.15) * profile.mountain * 4.4;
    const detail = fbm2D(x * 0.012, z * 0.012, this.noiseSeed + 77) * profile.detail;
    const valleys = -Math.pow(Math.max(0, -fbm2D(x * 0.0011, z * 0.0011, this.noiseSeed + 907) - 0.18), 2) * profile.broad * 1.15;
    const dunes = this.planet.type === "desert"
      ? (Math.sin(x * 0.017 + fbm2D(x * 0.002, z * 0.002, this.noiseSeed + 51) * 4) + Math.sin(z * 0.011)) * 3.8
      : 0;
    const rawHeight = broad + ridges + mountains + detail + valleys + dunes;
    const terraceStrength = this.planet.type === "crystal"
      ? 0.24
      : this.planet.type === "rocky"
        ? 0.16
        : this.planet.type === "desert"
          ? 0.1
          : 0;
    const terraceStep = this.planet.type === "crystal" ? 16 : 22;
    const terraced = Math.round(rawHeight / terraceStep) * terraceStep;
    return THREE.MathUtils.lerp(rawHeight, terraced, terraceStrength);
  }

  buildTerrain() {
    const segments = 164;
    const geometry = new THREE.PlaneGeometry(SURFACE_SIZE, SURFACE_SIZE, segments, segments);
    geometry.rotateX(-Math.PI / 2);
    const positions = geometry.attributes.position;
    const colors = [];
    const low = new THREE.Color(this.planet.colors[1]).multiplyScalar(0.3);
    const mid = new THREE.Color(this.planet.colors[0]).multiplyScalar(0.62);
    const high = new THREE.Color(this.planet.colors[2]).multiplyScalar(0.76);
    for (let i = 0; i < positions.count; i += 1) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      const y = this.heightAt(x, z);
      positions.setY(i, y);
      const normalized = THREE.MathUtils.clamp((y + 70) / 175, 0, 1);
      const color = normalized < 0.55 ? low.clone().lerp(mid, normalized / 0.55) : mid.clone().lerp(high, (normalized - 0.55) / 0.45);
      const moisture = fbm2D(x * 0.006, z * 0.006, this.noiseSeed + 20);
      color.offsetHSL(moisture * 0.018, 0, fbm2D(x * 0.032, z * 0.032, this.noiseSeed + 20) * 0.065);
      colors.push(color.r, color.g, color.b);
    }
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: this.planet.type === "crystal" ? 0.28 : 0.88,
      metalness: this.planet.type === "crystal" ? 0.45 : 0.04
    });
    const terrain = new THREE.Mesh(geometry, material);
    this.scene.add(terrain);

    if (this.planet.type === "ocean") {
      this.water = createWaterSurface(this.planet, SURFACE_SIZE, -8, this.wind);
      this.scene.add(this.water.mesh);
    }
  }

  buildWeather() {
    this.weather = createWeatherSystem(this.planet, this.wind);
    this.scene.add(this.weather.root);
  }

  buildFlora() {
    const field = createFloraField({
      planet: this.planet,
      heightAt: (x, z) => this.heightAt(x, z),
      surfaceSize: SURFACE_SIZE,
      exclusionZones: this.settlementSystem ? [this.settlementSystem.exclusionZone] : [],
      wind: this.wind
    });
    this.scene.add(field.root);
    this.scannables.push(...field.scannables);
    this.obstacles.push(...field.obstacles);
    this.floraAnimated.push(...field.animated);
    this.floraWindUniforms = field.windUniforms;
    this.floraStats = field.stats;
  }

  buildSettlement() {
    this.settlementSystem = createSettlement({
      settlement: this.planet.settlement,
      planet: this.planet,
      heightAt: (x, z) => this.heightAt(x, z)
    });
    if (!this.settlementSystem) return;
    this.scene.add(this.settlementSystem.root);
    this.scannables.push(this.settlementSystem.root, ...this.settlementSystem.inhabitants);
    this.obstacles.push(...this.settlementSystem.obstacles);
  }

  buildCreatures() {
    this.planet.species.forEach((species, speciesIndex) => {
      const count = intRange(this.rng, 2, species.rarity === "mythic" ? 2 : 4);
      for (let i = 0; i < count; i += 1) {
        const creature = createCreature(species, i);
        const showcase = speciesIndex === 0 && i === 0;
        let angle = showcase ? Math.PI / 2 : this.rng() * Math.PI * 2;
        let radius = showcase ? 24 : range(this.rng, 40 + speciesIndex * 25, 190 + speciesIndex * 45);
        let x = Math.cos(angle) * radius;
        let z = Math.sin(angle) * radius;
        if (this.settlementSystem) {
          const zone = this.settlementSystem.exclusionZone;
          for (let attempt = 0; attempt < 8 && Math.hypot(x - zone.x, z - zone.z) < zone.radius + 8; attempt += 1) {
            angle = this.rng() * Math.PI * 2;
            radius = range(this.rng, 45, 230);
            x = Math.cos(angle) * radius;
            z = Math.sin(angle) * radius;
          }
        }
        const y = this.heightAt(x, z);
        creature.position.set(x, y, z);
        creature.userData.baseY = y;
        this.scene.add(creature);
        this.creatures.push(creature);
        this.scannables.push(creature);
      }
    });
  }

  buildDrone() {
    const drone = new THREE.Group();
    const shellMaterial = new THREE.MeshStandardMaterial({
      color: 0x284253,
      metalness: 0.48,
      roughness: 0.52,
      emissive: 0x020609,
      emissiveIntensity: 0.04
    });
    const darkMaterial = new THREE.MeshStandardMaterial({ color: 0x101827, metalness: 0.88, roughness: 0.2 });
    const glowMaterial = new THREE.MeshBasicMaterial({ color: 0x18756c });
    const lensMaterial = new THREE.MeshBasicMaterial({ color: 0x81ffe0, blending: THREE.AdditiveBlending });

    const shell = new THREE.Mesh(new THREE.SphereGeometry(1.15, 16, 10), shellMaterial);
    shell.scale.set(1.25, 0.62, 1.45);
    drone.add(shell);

    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 8), darkMaterial);
    eye.position.set(0, 0.08, 1.32);
    eye.scale.set(1.25, 0.75, 0.45);
    drone.add(eye);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 7), lensMaterial);
    lens.position.set(0, 0.1, 1.58);
    drone.add(lens);

    const rotors = [];
    [ [-1, -1], [1, -1], [-1, 1], [1, 1] ].forEach(([x, z]) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 2.25, 6), darkMaterial);
      arm.rotation.z = Math.PI / 2;
      arm.rotation.y = Math.atan2(z, x);
      arm.position.set(x * 1.18, -0.05, z * 1.18);
      drone.add(arm);

      const rotorPod = new THREE.Group();
      rotorPod.position.set(x * 2.05, 0, z * 2.05);
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.42, 10), shellMaterial);
      pod.rotation.x = Math.PI / 2;
      rotorPod.add(pod);
      const rotor = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.055, 5, 30), glowMaterial);
      rotor.rotation.x = Math.PI / 2;
      rotorPod.add(rotor);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.035, 0.09), glowMaterial);
      blade.position.y = 0.04;
      rotorPod.add(blade);
      rotors.push(blade);
      drone.add(rotorPod);
    });

    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 1.15, 5), darkMaterial);
    antenna.position.set(0, 1.05, -0.2);
    drone.add(antenna);
    const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), lensMaterial);
    antennaTip.position.set(0, 1.65, -0.2);
    drone.add(antennaTip);

    [ -0.72, 0.72 ].forEach((x) => {
      const hoverJet = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.8, 8), glowMaterial);
      hoverJet.position.set(x, -0.72, -0.2);
      hoverJet.rotation.z = Math.PI;
      drone.add(hoverJet);
    });

    const light = new THREE.PointLight(0x81ffe0, 0.45, 16);
    light.position.z = 1.5;
    drone.add(light);
    drone.userData.rotors = rotors;
    drone.userData.lens = lens;
    return drone;
  }

  update(delta) {
    this.time += delta;
    updateWindSystem(this.wind, this.time);
    this.scene.fog.density = this.baseFogDensity * (0.94 + this.wind.gust * 0.13);
    this.yaw += this.input.yawDelta;
    this.pitch = THREE.MathUtils.clamp(this.pitch + this.input.pitchDelta, -0.35, 0.4);
    const rotate = (this.input.down("ArrowLeft") ? 1 : 0) - (this.input.down("ArrowRight") ? 1 : 0);
    this.yaw += rotate * delta * 1.25;

    const keyboardForward = (this.input.down("KeyW", "ArrowUp") ? 1 : 0) - (this.input.down("KeyS", "ArrowDown") ? 1 : 0);
    const keyboardStrafe = (this.input.down("KeyD") ? 1 : 0) - (this.input.down("KeyA") ? 1 : 0);
    const forwardInput = THREE.MathUtils.clamp(keyboardForward + this.input.moveY, -1, 1);
    const strafeInput = THREE.MathUtils.clamp(keyboardStrafe + this.input.moveX, -1, 1);
    const boost = this.input.down("ShiftLeft", "ShiftRight");
    const targetSpeed = Math.hypot(forwardInput, strafeInput) * (boost ? 55 : 24);
    this.speed = THREE.MathUtils.damp(this.speed, targetSpeed, 6, delta);

    const forward = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const right = new THREE.Vector3(-forward.z, 0, forward.x);
    const move = forward.multiplyScalar(forwardInput).addScaledVector(right, strafeInput);
    if (move.lengthSq()) move.normalize();
    const previousPosition = this.drone.position.clone();
    this.drone.position.addScaledVector(move, this.speed * delta);
    this.drone.position.x = THREE.MathUtils.clamp(this.drone.position.x, -SURFACE_SIZE * 0.47, SURFACE_SIZE * 0.47);
    this.drone.position.z = THREE.MathUtils.clamp(this.drone.position.z, -SURFACE_SIZE * 0.47, SURFACE_SIZE * 0.47);
    this.lastCollision = this.resolveObstacleCollisions(previousPosition);
    const ground = this.heightAt(this.drone.position.x, this.drone.position.z);
    this.drone.position.y = THREE.MathUtils.damp(this.drone.position.y, ground + 3.2 + Math.sin(this.time * 2.2) * 0.25, 8, delta);
    if (move.lengthSq()) this.drone.rotation.y = Math.atan2(move.x, move.z);
    this.drone.userData.rotors.forEach((rotor, index) => {
      rotor.rotation.y += delta * (boost ? 28 : 16) * (index % 2 ? -1 : 1);
    });
    this.drone.userData.lens.scale.setScalar(1 + Math.sin(this.time * 3) * 0.08);
    this.sky.position.copy(this.drone.position);

    this.creatures.forEach((creature) => updateCreature(creature, this.time, delta, this.drone.position));
    updateFloraField(this.floraAnimated, this.time, this.wind, this.floraWindUniforms);
    updateSettlement(this.settlementSystem, this.time);
    updateWaterSurface(this.water, this.wind, this.time);
    updateWeatherSystem(this.weather, this.wind, this.time, this.drone.position);

    const cameraForward = new THREE.Vector3(Math.sin(this.yaw), Math.sin(this.pitch), Math.cos(this.yaw)).normalize();
    const desired = this.drone.position.clone().addScaledVector(cameraForward, -16).add(new THREE.Vector3(0, 7, 0));
    this.camera.position.lerp(desired, 1 - Math.exp(-delta * 5));
    this.camera.lookAt(
      this.drone.position
        .clone()
        .addScaledVector(cameraForward, 26)
        .add(new THREE.Vector3(0, 4.5, 0))
    );
    this.camera.fov = THREE.MathUtils.damp(this.camera.fov, boost ? 64 : 58, 4, delta);
    this.camera.updateProjectionMatrix();
  }

  nearest(maxDistance = 26) {
    let nearest = null;
    let best = maxDistance;
    const worldPosition = new THREE.Vector3();
    this.scannables.forEach((object) => {
      object.getWorldPosition(worldPosition);
      const distance = worldPosition.distanceTo(this.drone.position);
      if (distance < best) {
        nearest = { object, distance };
        best = distance;
      }
    });
    return nearest;
  }

  nearestSettlement(maxDistance = 44) {
    if (!this.settlementSystem) return null;
    const worldPosition = new THREE.Vector3();
    let nearest = null;
    let best = maxDistance;
    for (const object of [this.settlementSystem.root, ...this.settlementSystem.inhabitants]) {
      object.getWorldPosition(worldPosition);
      const distance = worldPosition.distanceTo(this.drone.position);
      if (distance < best) {
        nearest = { object, distance, settlement: this.settlementSystem.settlement };
        best = distance;
      }
    }
    return nearest;
  }

  resolveObstacleCollisions(previousPosition) {
    const droneRadius = 2.15;
    let hit = null;
    const obstaclePosition = new THREE.Vector3();
    for (const obstacle of this.obstacles) {
      obstacle.object.getWorldPosition(obstaclePosition);
      const dx = this.drone.position.x - obstaclePosition.x;
      const dz = this.drone.position.z - obstaclePosition.z;
      const minimum = droneRadius + obstacle.radius;
      const distanceSq = dx * dx + dz * dz;
      if (distanceSq >= minimum * minimum) continue;
      if (distanceSq < 0.001) {
        this.drone.position.x = previousPosition.x;
        this.drone.position.z = previousPosition.z;
      } else {
        const distance = Math.sqrt(distanceSq);
        this.drone.position.x = obstaclePosition.x + dx / distance * (minimum + 0.05);
        this.drone.position.z = obstaclePosition.z + dz / distance * (minimum + 0.05);
      }
      this.speed *= 0.24;
      hit = obstacle;
    }
    for (const creature of this.creatures) {
      const dx = this.drone.position.x - creature.position.x;
      const dz = this.drone.position.z - creature.position.z;
      const minimum = droneRadius + (creature.userData.collisionRadius || 1.5);
      const distanceSq = dx * dx + dz * dz;
      if (distanceSq >= minimum * minimum) continue;
      if (distanceSq < 0.001) {
        this.drone.position.x = previousPosition.x;
        this.drone.position.z = previousPosition.z;
      } else {
        const distance = Math.sqrt(distanceSq);
        this.drone.position.x = creature.position.x + dx / distance * (minimum + 0.05);
        this.drone.position.z = creature.position.z + dz / distance * (minimum + 0.05);
      }
      this.speed *= 0.35;
      hit = creature;
    }
    return hit;
  }

  dispose() {
    disposeObject(this.scene);
    this.creatures.length = 0;
    this.scannables.length = 0;
    this.obstacles.length = 0;
    this.floraAnimated.length = 0;
    this.settlementSystem = null;
  }
}
