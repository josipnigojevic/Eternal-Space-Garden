import * as THREE from "three";
import { chance, intRange, pick, range, rngFrom } from "../core/random.js";
import { createPlanetMesh, generatePlanetData, updatePlanetMesh } from "./planets.js";
import {
  createStarMesh,
  generateStarData,
  generateSystemPlanetCount,
  updateStarMesh
} from "./stars.js";
import { disposeObject } from "./dispose.js";

export const CHUNK_SIZE = 42000;
export const ACTIVE_CHUNK_COUNT = 27;

const HALF_CHUNK = CHUNK_SIZE / 2;
const PLACEMENT_ATTEMPTS = 36;
const MAJOR_OBJECT_GAP = 220;

export class Universe {
  constructor(scene, seed) {
    this.scene = scene;
    this.seed = seed;
    this.chunks = new Map();
    this.planets = [];
    this.stars = [];
    this.scannables = [];
    this.colliders = [];
    this.currentChunk = { x: Number.NaN, y: Number.NaN, z: Number.NaN };
    this.lastPlayerPosition = null;
    this.activeKeys = new Set();
    this.preloadKeys = new Set();
    this.queuedKeys = new Set();
    this.generationQueue = [];
    this.generationCooldown = 0;
    this.listsDirty = false;
    this.stats = {
      activeChunks: 0,
      loadedChunks: 0,
      queuedChunks: 0,
      preloadedChunks: 0,
      lastGenerationMs: 0
    };
    this.shared = this.createSharedMaterials();
  }

  createSharedMaterials() {
    return {
      ruin: new THREE.MeshStandardMaterial({
        color: 0x242841,
        emissive: 0x5763aa,
        emissiveIntensity: 0.18,
        metalness: 0.72,
        roughness: 0.28
      }),
      crystal: new THREE.MeshStandardMaterial({
        color: 0x866aff,
        emissive: 0x7b5cff,
        emissiveIntensity: 0.75,
        metalness: 0.25,
        roughness: 0.2
      })
    };
  }

  chunkFromPosition(position) {
    return {
      x: Math.floor((position.x + HALF_CHUNK) / CHUNK_SIZE),
      y: Math.floor((position.y + HALF_CHUNK) / CHUNK_SIZE),
      z: Math.floor((position.z + HALF_CHUNK) / CHUNK_SIZE)
    };
  }

  update(playerPosition, time, delta) {
    const next = this.chunkFromPosition(playerPosition);
    if (
      next.x !== this.currentChunk.x ||
      next.y !== this.currentChunk.y ||
      next.z !== this.currentChunk.z
    ) {
      this.currentChunk = next;
      this.scheduleActiveChunks(this.chunks.size === 0);
    }
    const movement = this.lastPlayerPosition
      ? playerPosition.clone().sub(this.lastPlayerPosition)
      : new THREE.Vector3();
    this.schedulePreload(playerPosition, movement);
    this.lastPlayerPosition = playerPosition.clone();
    this.processGenerationQueue(delta);

    for (const chunk of this.chunks.values()) {
      this.updateChunkReveal(chunk, delta);
      chunk.nebulaMaterials.forEach((material) => {
        material.uniforms.time.value = time;
      });
      chunk.stars.forEach((star) => updateStarMesh(star, time, delta));
      chunk.planets.forEach((planet) => {
        const orbit = planet.userData.orbit;
        const drift = planet.userData.drift;
        if (drift) {
          setDriftPosition(planet.position, drift, time);
        } else if (orbit) {
          orbit.angle = orbit.phase + time * orbit.speed;
          setOrbitalPosition(planet.position, orbit);
        }
        updatePlanetMesh(planet, time, delta);
      });
      chunk.animated.forEach((object, index) => {
        object.rotation.y += delta * (0.035 + index * 0.007);
        object.position.y = object.userData.baseY + Math.sin(time * 0.5 + object.userData.phase) * object.userData.floatAmount;
      });
    }
    if (this.listsDirty) {
      this.rebuildObjectLists();
      this.listsDirty = false;
    }
    this.updateStats();
  }

  scheduleActiveChunks(initial = false) {
    const wanted = new Set();
    for (let dy = -1; dy <= 1; dy += 1) {
      for (let dz = -1; dz <= 1; dz += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          const x = this.currentChunk.x + dx;
          const y = this.currentChunk.y + dy;
          const z = this.currentChunk.z + dz;
          const key = this.chunkKey(x, y, z);
          wanted.add(key);
          if (initial && dx === 0 && dy === 0 && dz === 0) {
            if (!this.chunks.has(key)) {
              this.createChunk(x, y, z);
              this.generationCooldown = 0.05;
            }
          } else {
            this.queueChunk(x, y, z, 0);
          }
        }
      }
    }
    this.activeKeys = wanted;
    this.trimChunks();
  }

  schedulePreload(playerPosition, movement) {
    if (!Number.isFinite(this.currentChunk.x)) return;
    if (movement.lengthSq() < 0.0001) return;
    const center = new THREE.Vector3(
      this.currentChunk.x * CHUNK_SIZE,
      this.currentChunk.y * CHUNK_SIZE,
      this.currentChunk.z * CHUNK_SIZE
    );
    const normalized = playerPosition.clone().sub(center).multiplyScalar(1 / HALF_CHUNK);
    const directions = [];
    if (Math.abs(normalized.x) > 0.5 && Math.sign(movement.x) === Math.sign(normalized.x)) {
      directions.push({ axis: "x", sign: Math.sign(normalized.x) });
    }
    if (Math.abs(normalized.y) > 0.5 && Math.sign(movement.y) === Math.sign(normalized.y)) {
      directions.push({ axis: "y", sign: Math.sign(normalized.y) });
    }
    if (Math.abs(normalized.z) > 0.5 && Math.sign(movement.z) === Math.sign(normalized.z)) {
      directions.push({ axis: "z", sign: Math.sign(normalized.z) });
    }
    const preload = new Set();
    for (const direction of directions) {
      for (let a = -1; a <= 1; a += 1) {
        for (let b = -1; b <= 1; b += 1) {
          const coords = { ...this.currentChunk };
          coords[direction.axis] += direction.sign * 2;
          const otherAxes = ["x", "y", "z"].filter((axis) => axis !== direction.axis);
          coords[otherAxes[0]] += a;
          coords[otherAxes[1]] += b;
          const key = this.chunkKey(coords.x, coords.y, coords.z);
          preload.add(key);
          this.queueChunk(coords.x, coords.y, coords.z, 1);
        }
      }
    }
    this.preloadKeys = preload;
    this.pruneGenerationQueue();
    this.trimChunks();
  }

  pruneGenerationQueue() {
    this.generationQueue = this.generationQueue.filter((job) => (
      this.activeKeys.has(job.key) || this.preloadKeys.has(job.key)
    ));
    this.queuedKeys = new Set(this.generationQueue.map((job) => job.key));
  }

  queueChunk(x, y, z, priority) {
    const key = this.chunkKey(x, y, z);
    if (this.chunks.has(key)) return;
    if (this.queuedKeys.has(key)) {
      const queued = this.generationQueue.find((job) => job.key === key);
      if (queued) queued.priority = Math.min(queued.priority, priority);
    } else {
      this.queuedKeys.add(key);
      this.generationQueue.push({ key, x, y, z, priority });
    }
    this.generationQueue.sort((a, b) => (
      a.priority - b.priority ||
      chunkDistance(a, this.currentChunk) - chunkDistance(b, this.currentChunk)
    ));
  }

  processGenerationQueue(delta) {
    this.generationCooldown = Math.max(0, this.generationCooldown - delta);
    if (this.generationCooldown > 0) return;
    while (this.generationQueue.length) {
      const job = this.generationQueue.shift();
      this.queuedKeys.delete(job.key);
      if (!this.activeKeys.has(job.key) && !this.preloadKeys.has(job.key)) continue;
      const started = typeof performance !== "undefined" ? performance.now() : Date.now();
      this.createChunk(job.x, job.y, job.z);
      const ended = typeof performance !== "undefined" ? performance.now() : Date.now();
      this.stats.lastGenerationMs = ended - started;
      this.generationCooldown = this.stats.lastGenerationMs > 8 ? 0.045 : 0.018;
      break;
    }
  }

  trimChunks() {
    for (const [key, chunk] of this.chunks) {
      if (!this.activeKeys.has(key) && !this.preloadKeys.has(key)) this.removeChunk(key, chunk);
    }
  }

  updateStats() {
    this.stats.activeChunks = [...this.activeKeys].filter((key) => this.chunks.has(key)).length;
    this.stats.loadedChunks = this.chunks.size;
    this.stats.queuedChunks = this.generationQueue.length;
    this.stats.preloadedChunks = [...this.preloadKeys].filter((key) => this.chunks.has(key)).length;
  }

  chunkKey(x, y, z) {
    return `${x},${y},${z}`;
  }

  createChunk(chunkX, chunkY, chunkZ) {
    const key = this.chunkKey(chunkX, chunkY, chunkZ);
    const rng = rngFrom(this.seed, "chunk", chunkX, chunkY, chunkZ);
    const group = new THREE.Group();
    group.name = `Chunk ${key}`;
    group.position.set(chunkX * CHUNK_SIZE, chunkY * CHUNK_SIZE, chunkZ * CHUNK_SIZE);
    const chunk = {
      key,
      coords: { x: chunkX, y: chunkY, z: chunkZ },
      group,
      stars: [],
      planets: [],
      animated: [],
      scannables: [],
      colliders: [],
      reserved: [],
      revealAge: 0,
      revealDelay: range(rng, 0.04, 0.32),
      revealDuration: range(rng, 1.75, 2.5),
      revealMaterials: [],
      revealLights: [],
      nebulaMaterials: [],
      revealed: false
    };

    this.createStarField(group, rng);
    this.createNebula(group, rng, chunk);

    const isHome = chunkX === 0 && chunkY === 0 && chunkZ === 0;
    const hasSystem = isHome || chance(rng, 0.48);
    if (hasSystem) {
      const starData = generateStarData(this.seed, chunkX, chunkY, chunkZ, isHome);
      const planetCount = generateSystemPlanetCount(starData, rng, isHome);
      this.createStellarSystem(group, chunk, rng, chunkX, chunkY, chunkZ, planetCount, isHome, starData);
    }
    if (chance(rng, hasSystem ? 0.025 : 0.1)) {
      this.createRoguePlanet(group, chunk, rng, chunkX, chunkY, chunkZ);
    }

    this.createGardenStructures(group, chunk, rng);
    if (chance(rng, 0.09)) this.createAnomaly(group, chunk, rng, chunkX, chunkY, chunkZ);
    this.createAsteroids(group, chunk, rng);

    this.prepareChunkReveal(chunk);
    this.scene.add(group);
    this.chunks.set(key, chunk);
    this.listsDirty = true;
  }

  createStellarSystem(group, chunk, rng, chunkX, chunkY, chunkZ, planetCount, isHome, starData) {
    const starPosition = isHome
      ? new THREE.Vector3(4300, 0, -1500)
      : new THREE.Vector3(range(rng, -420, 420), range(rng, -360, 360), range(rng, -420, 420));
    if (!this.positionFitsChunk(starPosition, starData.radius * 1.48)) return;
    chunk.reserved.push({ position: starPosition.clone(), radius: starData.radius * 1.32 });
    const star = createStarMesh(starData);
    star.position.copy(starPosition);
    group.add(star);
    chunk.stars.push(star);
    chunk.scannables.push(star);
    chunk.colliders.push({
      object: star,
      radius: starData.radius * 1.06,
      label: starData.name,
      kind: "star"
    });

    let previousExtent = starData.radius * 1.4;
    for (let index = 0; index < planetCount; index += 1) {
      const guaranteed = isHome && index === 0;
      const nominalOrbit = guaranteed
        ? 4300
        : Math.max(
          previousExtent + 720,
          starData.radius + 2900 + index * 3350 + range(rng, -240, 240)
        );
      const data = generatePlanetData(
        this.seed,
        chunkX,
        chunkY,
        chunkZ,
        index,
        guaranteed,
        { star: starData, orbitDistance: nominalOrbit }
      );
      const placementRadius = data.systemRadius + 90;
      const orbitDistance = Math.max(nominalOrbit, previousExtent + placementRadius + 260);
      const starOffset = Math.max(Math.abs(starPosition.x), Math.abs(starPosition.y), Math.abs(starPosition.z));
      if (starOffset + orbitDistance + placementRadius > HALF_CHUNK - MAJOR_OBJECT_GAP) continue;
      let angle = guaranteed ? Math.PI : rng() * Math.PI * 2;
      const inclination = guaranteed ? 0 : range(rng, -0.34, 0.34);
      let position = null;
      for (let attempt = 0; attempt < PLACEMENT_ATTEMPTS; attempt += 1) {
        const candidateOrbit = {
          center: starPosition,
          radius: orbitDistance,
          angle,
          inclination
        };
        const candidate = setOrbitalPosition(new THREE.Vector3(), candidateOrbit);
        if (
          this.positionFitsChunk(candidate, placementRadius) &&
          this.isPositionSafe(chunk.reserved, candidate, placementRadius)
        ) {
          position = candidate;
          break;
        }
        angle += Math.PI * (3 - Math.sqrt(5));
      }
      if (!position) continue;

      data.orbitDistance = orbitDistance;
      data.localX = position.x;
      data.localY = position.y;
      data.localZ = position.z;
      chunk.reserved.push({ position: position.clone(), radius: placementRadius });
      const planet = createPlanetMesh(data);
      planet.position.copy(position);
      planet.userData.orbit = {
        center: starPosition.clone(),
        radius: orbitDistance,
        angle,
        phase: angle,
        inclination,
        speed: range(rng, 0.00016, 0.00046) / Math.sqrt(Math.max(1, orbitDistance / 4000))
      };
      group.add(planet);
      chunk.planets.push(planet);
      chunk.scannables.push(planet);
      chunk.colliders.push({ object: planet, radius: data.radius + 8, label: data.name, kind: "planet" });
      for (const moon of planet.userData.moonMeshes) {
        chunk.colliders.push({
          object: moon.mesh,
          radius: moon.radius + 4,
          label: `${data.name} moon`,
          kind: "moon"
        });
      }
      previousExtent = orbitDistance + placementRadius;
    }
  }

  createRoguePlanet(group, chunk, rng, chunkX, chunkY, chunkZ) {
    const data = generatePlanetData(
      this.seed,
      chunkX,
      chunkY,
      chunkZ,
      90,
      false,
      { rogue: true }
    );
    const driftRadius = range(rng, 260, 720);
    const placementRadius = data.systemRadius + driftRadius + 120;
    const position = this.findSafePlacement(chunk, rng, placementRadius);
    if (!position) return;
    const planet = createPlanetMesh(data);
    planet.position.copy(position);
    const axisA = new THREE.Vector3(range(rng, -1, 1), range(rng, -0.55, 0.55), range(rng, -1, 1)).normalize();
    const axisB = new THREE.Vector3().crossVectors(axisA, new THREE.Vector3(0.21, 1, -0.34)).normalize();
    planet.userData.drift = {
      origin: position.clone(),
      axisA,
      axisB,
      radiusA: driftRadius,
      radiusB: driftRadius * range(rng, 0.38, 0.72),
      speed: range(rng, 0.004, 0.009),
      phase: rng() * Math.PI * 2
    };
    group.add(planet);
    chunk.planets.push(planet);
    chunk.scannables.push(planet);
    chunk.colliders.push({
      object: planet,
      radius: data.radius + 8,
      label: `${data.name} · unbound`,
      kind: "rogue-planet"
    });
  }

  findSafePlacement(chunk, rng, radius, fixed = null) {
    if (fixed) {
      if (!this.positionFitsChunk(fixed, radius) || !this.isPositionSafe(chunk.reserved, fixed, radius)) return null;
      chunk.reserved.push({ position: fixed.clone(), radius });
      return fixed.clone();
    }

    const limit = HALF_CHUNK - radius - MAJOR_OBJECT_GAP;
    if (limit <= 0) return null;
    for (let attempt = 0; attempt < PLACEMENT_ATTEMPTS; attempt += 1) {
      const candidate = new THREE.Vector3(
        range(rng, -limit, limit),
        range(rng, -limit, limit),
        range(rng, -limit, limit)
      );
      if (!this.isPositionSafe(chunk.reserved, candidate, radius)) continue;
      chunk.reserved.push({ position: candidate.clone(), radius });
      return candidate;
    }
    return null;
  }

  positionFitsChunk(position, radius) {
    const limit = HALF_CHUNK - radius - MAJOR_OBJECT_GAP;
    return Math.abs(position.x) <= limit && Math.abs(position.y) <= limit && Math.abs(position.z) <= limit;
  }

  isPositionSafe(reserved, position, radius) {
    return reserved.every((other) =>
      position.distanceToSquared(other.position) >= (radius + other.radius + MAJOR_OBJECT_GAP) ** 2
    );
  }

  createStarField(group, rng) {
    const count = 175;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#89dfff"),
      new THREE.Color("#b8a1ff"),
      new THREE.Color("#ffd2a3")
    ];
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = range(rng, -HALF_CHUNK, HALF_CHUNK);
      positions[i * 3 + 1] = range(rng, -HALF_CHUNK, HALF_CHUNK);
      positions[i * 3 + 2] = range(rng, -HALF_CHUNK, HALF_CHUNK);
      const color = pick(rng, palette);
      colors.set([color.r, color.g, color.b], i * 3);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 3,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    group.add(new THREE.Points(geometry, material));
  }

  createNebula(group, rng, chunk) {
    if (!chance(rng, 0.48)) return;
    const count = 156;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const center = new THREE.Vector3(
      range(rng, -7200, 7200),
      range(rng, -7200, 7200),
      range(rng, -7200, 7200)
    );
    const base = new THREE.Color().setHSL(rng(), 0.7, 0.55);
    for (let i = 0; i < count; i += 1) {
      const radius = Math.pow(rng(), 0.62);
      const angle = rng() * Math.PI * 2;
      positions[i * 3] = center.x + Math.cos(angle) * radius * range(rng, 1800, 3900);
      positions[i * 3 + 1] = center.y + range(rng, -1, 1) * radius * range(rng, 900, 2100);
      positions[i * 3 + 2] = center.z + Math.sin(angle) * radius * range(rng, 1800, 3900);
      const color = base.clone().offsetHSL(
        range(rng, -0.1, 0.1),
        range(rng, -0.08, 0.08),
        range(rng, -0.18, 0.16)
      );
      colors.set([color.r, color.g, color.b], i * 3);
      sizes[i] = range(rng, 620, 1380) * (1.2 - radius * 0.3);
      phases[i] = rng() * Math.PI * 2;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("cloudSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("phase", new THREE.BufferAttribute(phases, 1));
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        reveal: { value: 1 },
        opacity: { value: 0.048 }
      },
      vertexShader: `
        attribute vec3 color;
        attribute float cloudSize;
        attribute float phase;
        uniform float time;
        varying vec3 vColor;
        varying float vPulse;
        void main() {
          vec3 p = position;
          p.y += sin(time * .035 + phase) * 12.0;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          float pulse = .92 + sin(time * .08 + phase) * .08;
          gl_PointSize = cloudSize * pulse * clamp(480.0 / max(1.0, -mvPosition.z), .28, 2.2);
          gl_Position = projectionMatrix * mvPosition;
          vColor = color;
          vPulse = pulse;
        }
      `,
      fragmentShader: `
        uniform float reveal;
        uniform float opacity;
        varying vec3 vColor;
        varying float vPulse;
        void main() {
          vec2 p = gl_PointCoord - .5;
          float distanceToCenter = length(p);
          float softCloud = 1.0 - smoothstep(.12, .5, distanceToCenter);
          float wisps = .78 + sin((p.x + p.y) * 18.0) * .1 + sin(p.x * 31.0 - p.y * 17.0) * .07;
          float alpha = softCloud * softCloud * wisps * opacity * reveal * vPulse;
          if (alpha < .002) discard;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    group.add(new THREE.Points(geometry, material));
    chunk.nebulaMaterials.push(material);
  }

  createAsteroids(group, chunk, rng) {
    if (!chance(rng, 0.28)) return;
    const fieldRadius = range(rng, 330, 500);
    const center = this.findSafePlacement(chunk, rng, fieldRadius + 45);
    if (!center) return;

    const count = intRange(rng, 9, 21);
    const geometry = new THREE.IcosahedronGeometry(1, 1);
    const material = new THREE.MeshStandardMaterial({ color: 0x343443, roughness: 0.9, metalness: 0.12 });
    const mesh = new THREE.InstancedMesh(geometry, material, count);
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const chunkWorld = chunk.group.position;

    for (let i = 0; i < count; i += 1) {
      const theta = rng() * Math.PI * 2;
      const phi = range(rng, -0.62, 0.62);
      const radius = range(rng, fieldRadius * 0.28, fieldRadius);
      const asteroidRadius = range(rng, 4, 20);
      const localPosition = center.clone().add(new THREE.Vector3(
        Math.cos(theta) * Math.cos(phi) * radius,
        Math.sin(phi) * radius * 0.72,
        Math.sin(theta) * Math.cos(phi) * radius
      ));
      quaternion.setFromEuler(new THREE.Euler(rng() * 3, rng() * 3, rng() * 3));
      scale.setScalar(asteroidRadius);
      matrix.compose(localPosition, quaternion, scale);
      mesh.setMatrixAt(i, matrix);
      chunk.colliders.push({
        position: localPosition.clone().add(chunkWorld),
        radius: asteroidRadius * 0.82,
        label: "asteroid",
        kind: "asteroid"
      });
    }
    mesh.instanceMatrix.needsUpdate = true;
    group.add(mesh);
  }

  createGardenStructures(group, chunk, rng) {
    if (chance(rng, 0.17)) {
      const position = this.findSafePlacement(chunk, rng, 58);
      if (position) {
        const formation = new THREE.Group();
        formation.position.copy(position);
        for (let i = 0; i < intRange(rng, 4, 9); i += 1) {
          const crystal = new THREE.Mesh(
            new THREE.ConeGeometry(range(rng, 2, 6), range(rng, 14, 44), 5),
            this.shared.crystal.clone()
          );
          crystal.position.set(range(rng, -25, 25), range(rng, -18, 18), range(rng, -25, 25));
          crystal.rotation.set(rng(), rng(), rng());
          formation.add(crystal);
        }
        this.registerAnimated(chunk, formation, range(rng, 1, 5), rng() * Math.PI * 2);
        chunk.colliders.push({ object: formation, radius: 34, label: "crystal formation", kind: "structure" });
        group.add(formation);
      }
    }

    if (chance(rng, 0.14)) {
      const position = this.findSafePlacement(chunk, rng, 72);
      if (position) {
        const ruin = new THREE.Group();
        ruin.position.copy(position);
        const ringCount = intRange(rng, 2, 4);
        for (let i = 0; i < ringCount; i += 1) {
          const arch = new THREE.Mesh(
            new THREE.TorusGeometry(20 + i * 11, 1.7, 6, 26, Math.PI * 1.4),
            this.shared.ruin.clone()
          );
          arch.rotation.set(rng() * Math.PI, rng() * Math.PI, rng() * Math.PI);
          ruin.add(arch);
        }
        this.registerAnimated(chunk, ruin, range(rng, 0.5, 3), rng() * Math.PI * 2);
        chunk.colliders.push({ object: ruin, radius: 48, label: "alien ruin", kind: "structure" });
        group.add(ruin);
      }
    }

    if (chance(rng, 0.15)) {
      const position = this.findSafePlacement(chunk, rng, 52);
      if (position) {
        const life = new THREE.Group();
        life.position.copy(position);
        for (let i = 0; i < intRange(rng, 3, 6); i += 1) {
          const floater = new THREE.Mesh(
            new THREE.SphereGeometry(range(rng, 2, 5), 9, 6),
            new THREE.MeshStandardMaterial({
              color: new THREE.Color().setHSL(rng(), 0.75, 0.6),
              emissive: new THREE.Color().setHSL(rng(), 0.8, 0.4),
              emissiveIntensity: 0.7
            })
          );
          floater.scale.y = range(rng, 1.5, 3.2);
          floater.position.set(range(rng, -22, 22), range(rng, -22, 22), range(rng, -22, 22));
          life.add(floater);
        }
        this.registerAnimated(chunk, life, range(rng, 7, 20), rng() * Math.PI * 2);
        chunk.colliders.push({ object: life, radius: 30, label: "floating life colony", kind: "life" });
        group.add(life);
      }
    }
  }

  registerAnimated(chunk, object, floatAmount, phase) {
    object.userData.baseY = object.position.y;
    object.userData.phase = phase;
    object.userData.floatAmount = floatAmount;
    chunk.animated.push(object);
  }

  createAnomaly(group, chunk, rng, chunkX, chunkY, chunkZ) {
    const position = this.findSafePlacement(chunk, rng, 92);
    if (!position) return;
    const anomaly = new THREE.Group();
    const color = new THREE.Color().setHSL(rng(), 0.85, 0.62);
    anomaly.add(
      new THREE.Mesh(
        new THREE.TorusKnotGeometry(22, 1.4, 80, 9, 2, 5),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending })
      )
    );
    anomaly.add(new THREE.PointLight(color, 5, 190, 2));
    anomaly.position.copy(position);
    anomaly.userData.baseY = anomaly.position.y;
    anomaly.userData.phase = rng() * Math.PI * 2;
    anomaly.userData.floatAmount = 8;
    anomaly.userData.anomaly = {
      id: `anomaly:${chunkX}:${chunkY}:${chunkZ}`,
      name: pick(rng, ["Quiet Singularity", "Violet Memory", "Lattice Door", "Unfinished Star", "Chronicle Bloom"]),
      scan: pick(rng, [
        "A folded pocket of spacetime emitting a chord with no measurable source.",
        "The anomaly appears to remember every vessel that has not yet arrived.",
        "Crystalline geometry is assembling itself from vacuum fluctuations."
      ])
    };
    chunk.animated.push(anomaly);
    chunk.scannables.push(anomaly);
    chunk.colliders.push({ object: anomaly, radius: 42, label: anomaly.userData.anomaly.name, kind: "anomaly" });
    group.add(anomaly);
  }

  prepareChunkReveal(chunk) {
    const materials = new Map();
    chunk.group.traverse((object) => {
      if (object.isLight) {
        chunk.revealLights.push({ light: object, intensity: object.intensity });
        object.intensity = 0;
      }
      const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of objectMaterials) {
        if (!material || materials.has(material.uuid)) continue;
        if (material.uniforms?.reveal) {
          material.uniforms.reveal.value = 0;
          materials.set(material.uuid, { material, shader: true });
        } else {
          const entry = {
            material,
            shader: false,
            opacity: material.opacity,
            transparent: material.transparent,
            depthWrite: material.depthWrite
          };
          material.transparent = true;
          material.opacity = 0;
          materials.set(material.uuid, entry);
        }
      }
    });
    chunk.revealMaterials = [...materials.values()];
  }

  updateChunkReveal(chunk, delta) {
    if (chunk.revealed) return;
    chunk.revealAge += delta;
    const raw = THREE.MathUtils.clamp(
      (chunk.revealAge - chunk.revealDelay) / chunk.revealDuration,
      0,
      1
    );
    const reveal = raw * raw * (3 - 2 * raw);
    for (const entry of chunk.revealMaterials) {
      if (entry.shader) entry.material.uniforms.reveal.value = reveal;
      else entry.material.opacity = entry.opacity * reveal;
    }
    for (const entry of chunk.revealLights) entry.light.intensity = entry.intensity * reveal;

    if (raw < 1) return;
    for (const entry of chunk.revealMaterials) {
      if (entry.shader) {
        entry.material.uniforms.reveal.value = 1;
        if (entry.material.userData.opaqueAfterReveal) {
          entry.material.transparent = false;
          entry.material.needsUpdate = true;
        }
      } else {
        entry.material.opacity = entry.opacity;
        entry.material.transparent = entry.transparent;
        entry.material.depthWrite = entry.depthWrite;
        entry.material.needsUpdate = true;
      }
    }
    for (const entry of chunk.revealLights) entry.light.intensity = entry.intensity;
    chunk.revealMaterials.length = 0;
    chunk.revealLights.length = 0;
    chunk.revealed = true;
  }

  removeChunk(key, chunk) {
    chunk.stars.length = 0;
    chunk.planets.length = 0;
    chunk.scannables.length = 0;
    chunk.colliders.length = 0;
    chunk.reserved.length = 0;
    chunk.revealMaterials.length = 0;
    chunk.revealLights.length = 0;
    chunk.nebulaMaterials.length = 0;
    disposeObject(chunk.group);
    this.chunks.delete(key);
    this.listsDirty = true;
  }

  rebuildObjectLists() {
    this.planets = [];
    this.stars = [];
    this.scannables = [];
    this.colliders = [];
    for (const chunk of this.chunks.values()) {
      this.stars.push(...chunk.stars);
      this.planets.push(...chunk.planets);
      this.scannables.push(...chunk.scannables);
      this.colliders.push(...chunk.colliders);
    }
  }

  resolveCollision(position, velocity, playerRadius = 5) {
    const center = new THREE.Vector3();
    let collision = null;
    for (const collider of this.colliders) {
      if (collider.object) collider.object.getWorldPosition(center);
      else center.copy(collider.position);
      const minimum = collider.radius + playerRadius;
      const distanceSq = position.distanceToSquared(center);
      if (distanceSq >= minimum * minimum) continue;

      const distance = Math.sqrt(Math.max(distanceSq, 0.0001));
      const normal = position.clone().sub(center);
      if (normal.lengthSq() < 0.0001) normal.set(0, 1, 0);
      else normal.multiplyScalar(1 / distance);
      position.copy(center).addScaledVector(normal, minimum + 0.15);
      const inwardSpeed = velocity.dot(normal);
      if (inwardSpeed < 0) velocity.addScaledVector(normal, -inwardSpeed * 1.15);
      collision = collider;
    }
    return collision;
  }

  nearest(position, maxDistance = Infinity, onlyPlanets = false) {
    let result = null;
    let best = maxDistance;
    const source = onlyPlanets ? this.planets : this.scannables;
    const world = new THREE.Vector3();
    source.forEach((object) => {
      object.getWorldPosition(world);
      const radius = object.userData.planet?.radius || object.userData.star?.radius || 0;
      const distance = Math.max(0, world.distanceTo(position) - radius);
      if (distance < best) {
        best = distance;
        result = { object, distance, worldPosition: world.clone() };
      }
    });
    return result;
  }

  dispose() {
    for (const [key, chunk] of this.chunks) this.removeChunk(key, chunk);
    this.generationQueue.length = 0;
    this.queuedKeys.clear();
    this.activeKeys.clear();
    this.preloadKeys.clear();
    Object.values(this.shared).forEach((material) => material.dispose());
  }
}

function setOrbitalPosition(target, orbit) {
  const cos = Math.cos(orbit.angle);
  const sin = Math.sin(orbit.angle);
  target.set(
    orbit.center.x + cos * orbit.radius,
    orbit.center.y + sin * Math.sin(orbit.inclination) * orbit.radius,
    orbit.center.z + sin * Math.cos(orbit.inclination) * orbit.radius
  );
  return target;
}

function setDriftPosition(target, drift, time) {
  const angle = drift.phase + time * drift.speed;
  target.copy(drift.origin)
    .addScaledVector(drift.axisA, Math.cos(angle) * drift.radiusA)
    .addScaledVector(drift.axisB, Math.sin(angle) * drift.radiusB);
  return target;
}

function chunkDistance(chunk, center) {
  return Math.max(
    Math.abs(chunk.x - center.x),
    Math.abs(chunk.y - center.y),
    Math.abs(chunk.z - center.z)
  );
}
