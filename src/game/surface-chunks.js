import * as THREE from "three";
import { intRange, range, rngFrom } from "../core/random.js";
import { createFloraField, updateFloraField } from "./flora.js";
import { createWaterSurface } from "./surface-environment.js";
import { disposeObject } from "./dispose.js";

export const SURFACE_CHUNK_SIZE = 560;
export const ACTIVE_SURFACE_CHUNKS = 9;
export const SURFACE_TERRAIN_SEGMENTS = 64;
export const SURFACE_TERRAIN_STEP = SURFACE_CHUNK_SIZE / SURFACE_TERRAIN_SEGMENTS;

const HALF_CHUNK = SURFACE_CHUNK_SIZE / 2;
const GRASS_TARGETS = {
  jungle: [9000, 12000],
  lush: [8200, 10800],
  toxic: [5000, 7000],
  ocean: [2800, 4200],
  rocky: [620, 980],
  crystal: [440, 760],
  ice: [0, 0],
  rogue: [0, 0],
  desert: [140, 300],
  barren: [60, 150]
};
const FROZEN_COVER_TARGET = [720, 1180];

export class SurfaceChunkManager {
  constructor({ scene, planet, heightAt, wind, exclusionZones = [] }) {
    this.scene = scene;
    this.planet = planet;
    this.heightAt = heightAt;
    this.wind = wind;
    this.exclusionZones = exclusionZones;
    this.chunks = new Map();
    this.currentChunk = { x: Number.NaN, z: Number.NaN };
    this.lastPlayerPosition = null;
    this.activeKeys = new Set();
    this.preloadKeys = new Set();
    this.queuedKeys = new Set();
    this.generationQueue = [];
    this.generationCooldown = 0;
    this.listsDirty = false;
    this.water = surfaceWaterProfile(planet);
    this.waterSurface = this.water.enabled
      ? createWaterSurface(this.planet, SURFACE_CHUNK_SIZE * 3 + 12, this.water.level)
      : null;
    if (this.waterSurface) {
      this.waterSurface.mesh.renderOrder = -1;
      this.scene.add(this.waterSurface.mesh);
    }
    this.stats = {
      activeChunks: 0,
      loadedChunks: 0,
      queuedChunks: 0,
      preloadedChunks: 0,
      lastGenerationMs: 0,
      grassInstances: 0,
      frozenCoverInstances: 0,
      floraFeatures: 0
    };
  }

  update(playerPosition, time, delta) {
    const next = this.chunkFromPosition(playerPosition);
    if (next.x !== this.currentChunk.x || next.z !== this.currentChunk.z) {
      this.currentChunk = next;
      this.scheduleActiveChunks(this.chunks.size === 0);
      if (this.waterSurface) {
        this.waterSurface.mesh.position.x = next.x * SURFACE_CHUNK_SIZE;
        this.waterSurface.mesh.position.z = next.z * SURFACE_CHUNK_SIZE;
      }
    }
    const movementX = this.lastPlayerPosition ? playerPosition.x - this.lastPlayerPosition.x : 0;
    const movementZ = this.lastPlayerPosition ? playerPosition.z - this.lastPlayerPosition.z : 0;
    this.schedulePreload(playerPosition, movementX, movementZ);
    this.lastPlayerPosition = playerPosition.clone();
    this.processGenerationQueue(delta);
    for (const chunk of this.chunks.values()) {
      this.updateReveal(chunk, delta);
      if (chunk.grass?.material.userData.grassUniforms) {
        const uniforms = chunk.grass.material.userData.grassUniforms;
        uniforms.time.value = time;
        uniforms.direction.value.copy(this.wind.direction);
        uniforms.strength.value = this.wind.strength;
        uniforms.gust.value = this.wind.gust;
      }
      updateFloraField(chunk.animated, time, this.wind, chunk.windUniforms);
    }
    const listsChanged = this.listsDirty;
    if (this.listsDirty) {
      this.recalculateStats();
      this.listsDirty = false;
    }
    this.updateStreamingStats();
    return listsChanged;
  }

  chunkFromPosition(position) {
    return {
      x: Math.floor((position.x + HALF_CHUNK) / SURFACE_CHUNK_SIZE),
      z: Math.floor((position.z + HALF_CHUNK) / SURFACE_CHUNK_SIZE)
    };
  }

  scheduleActiveChunks(initial = false) {
    const wanted = new Set();
    for (let dz = -1; dz <= 1; dz += 1) {
      for (let dx = -1; dx <= 1; dx += 1) {
        const x = this.currentChunk.x + dx;
        const z = this.currentChunk.z + dz;
        const key = `${x},${z}`;
        wanted.add(key);
        if (initial && dx === 0 && dz === 0) {
          if (!this.chunks.has(key)) {
            this.createChunk(x, z);
            this.generationCooldown = 0.05;
          }
        } else {
          this.queueChunk(x, z, 0);
        }
      }
    }
    this.activeKeys = wanted;
    this.trimChunks();
  }

  schedulePreload(playerPosition, movementX, movementZ) {
    if (!Number.isFinite(this.currentChunk.x)) return;
    if (movementX * movementX + movementZ * movementZ < 0.0001) return;
    const centerX = this.currentChunk.x * SURFACE_CHUNK_SIZE;
    const centerZ = this.currentChunk.z * SURFACE_CHUNK_SIZE;
    const normalizedX = (playerPosition.x - centerX) / HALF_CHUNK;
    const normalizedZ = (playerPosition.z - centerZ) / HALF_CHUNK;
    const preload = new Set();
    if (Math.abs(normalizedX) > 0.46 && Math.sign(movementX) === Math.sign(normalizedX)) {
      const x = this.currentChunk.x + Math.sign(normalizedX) * 2;
      for (let dz = -1; dz <= 1; dz += 1) {
        const z = this.currentChunk.z + dz;
        preload.add(`${x},${z}`);
        this.queueChunk(x, z, 1);
      }
    }
    if (Math.abs(normalizedZ) > 0.46 && Math.sign(movementZ) === Math.sign(normalizedZ)) {
      const z = this.currentChunk.z + Math.sign(normalizedZ) * 2;
      for (let dx = -1; dx <= 1; dx += 1) {
        const x = this.currentChunk.x + dx;
        preload.add(`${x},${z}`);
        this.queueChunk(x, z, 1);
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

  queueChunk(x, z, priority) {
    const key = `${x},${z}`;
    if (this.chunks.has(key)) return;
    if (this.queuedKeys.has(key)) {
      const queued = this.generationQueue.find((job) => job.key === key);
      if (queued) queued.priority = Math.min(queued.priority, priority);
    } else {
      this.queuedKeys.add(key);
      this.generationQueue.push({ key, x, z, priority });
    }
    this.generationQueue.sort((a, b) => (
      a.priority - b.priority ||
      Math.max(Math.abs(a.x - this.currentChunk.x), Math.abs(a.z - this.currentChunk.z)) -
      Math.max(Math.abs(b.x - this.currentChunk.x), Math.abs(b.z - this.currentChunk.z))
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
      this.createChunk(job.x, job.z);
      const ended = typeof performance !== "undefined" ? performance.now() : Date.now();
      this.stats.lastGenerationMs = ended - started;
      this.generationCooldown = this.stats.lastGenerationMs > 8 ? 0.05 : 0.02;
      break;
    }
  }

  trimChunks() {
    for (const [key, chunk] of this.chunks) {
      if (!this.activeKeys.has(key) && !this.preloadKeys.has(key)) this.removeChunk(key, chunk);
    }
  }

  updateStreamingStats() {
    this.stats.activeChunks = [...this.activeKeys].filter((key) => this.chunks.has(key)).length;
    this.stats.loadedChunks = this.chunks.size;
    this.stats.queuedChunks = this.generationQueue.length;
    this.stats.preloadedChunks = [...this.preloadKeys].filter((key) => this.chunks.has(key)).length;
  }

  createChunk(chunkX, chunkZ) {
    const key = `${chunkX},${chunkZ}`;
    const originX = chunkX * SURFACE_CHUNK_SIZE;
    const originZ = chunkZ * SURFACE_CHUNK_SIZE;
    const rng = rngFrom(this.planet.seed, "surface-chunk-v1", chunkX, chunkZ);
    const root = new THREE.Group();
    root.name = `Surface chunk ${key}`;
    root.position.set(originX, 0, originZ);

    const terrain = this.createTerrain(originX, originZ);
    root.add(terrain);

    const localExclusionZones = this.exclusionZones
      .filter((zone) => (
        Math.abs(zone.x - originX) < HALF_CHUNK + zone.radius &&
        Math.abs(zone.z - originZ) < HALF_CHUNK + zone.radius
      ))
      .map((zone) => ({ x: zone.x - originX, z: zone.z - originZ, radius: zone.radius }));

    const grass = this.createDenseGrass(chunkX, chunkZ, originX, originZ, localExclusionZones);
    if (grass) root.add(grass.mesh);
    const frozenCover = this.createFrozenGroundCover(chunkX, chunkZ, originX, originZ, localExclusionZones);
    if (frozenCover) root.add(frozenCover.mesh);

    const featureScale = this.planet.type === "jungle" || this.planet.type === "lush" ? 0.115 : 0.13;
    const field = createFloraField({
      planet: this.planet,
      heightAt: (x, z) => this.heightAt(originX + x, originZ + z),
      surfaceSize: SURFACE_CHUNK_SIZE,
      exclusionZones: localExclusionZones,
      wind: this.wind,
      fieldKey: key,
      featureScale,
      groundCoverScale: 0,
      glowScale: 0.16,
      showcaseCount: chunkX === 0 && chunkZ === 0 ? 4 : 0,
      placementFilter: (x, z, y) => this.isDryGround(y) && this.isTraversable(originX + x, originZ + z, y)
    });
    root.add(field.root);
    const chunkDistance = Math.max(
      Math.abs(chunkX - this.currentChunk.x),
      Math.abs(chunkZ - this.currentChunk.z)
    );

    const chunk = {
      key,
      coords: { x: chunkX, z: chunkZ },
      root,
      terrain,
      grass,
      frozenCover,
      scannables: field.scannables,
      obstacles: field.obstacles,
      animated: field.animated,
      windUniforms: field.windUniforms,
      floraStats: field.stats,
      revealAge: 0,
      revealDelay: range(rng, 0.06, 0.2) + chunkDistance * 0.18,
      revealDuration: range(rng, 1.9, 2.65) + chunkDistance * 0.42,
      revealMaterials: [],
      revealed: false
    };
    this.prepareReveal(chunk);
    this.scene.add(root);
    this.chunks.set(key, chunk);
    this.listsDirty = true;
  }

  createTerrain(originX, originZ) {
    const geometry = new THREE.PlaneGeometry(
      SURFACE_CHUNK_SIZE,
      SURFACE_CHUNK_SIZE,
      SURFACE_TERRAIN_SEGMENTS,
      SURFACE_TERRAIN_SEGMENTS
    );
    geometry.rotateX(-Math.PI / 2);
    const positions = geometry.attributes.position;
    const colors = [];
    const normals = [];
    const low = new THREE.Color(this.planet.colors[1]).multiplyScalar(0.3);
    const mid = new THREE.Color(this.planet.colors[0]).multiplyScalar(0.62);
    const high = new THREE.Color(this.planet.colors[2]).multiplyScalar(0.76);
    for (let index = 0; index < positions.count; index += 1) {
      const localX = positions.getX(index);
      const localZ = positions.getZ(index);
      const worldX = originX + localX;
      const worldZ = originZ + localZ;
      const y = this.heightAt(worldX, worldZ);
      positions.setY(index, y);
      const normalized = THREE.MathUtils.clamp((y + 70) / 175, 0, 1);
      const color = normalized < 0.55
        ? low.clone().lerp(mid, normalized / 0.55)
        : mid.clone().lerp(high, (normalized - 0.55) / 0.45);
      const tint = Math.sin(worldX * 0.008 + worldZ * 0.006) * 0.018;
      color.offsetHSL(tint, 0, tint * 0.8);
      colors.push(color.r, color.g, color.b);
      const normal = this.terrainNormalAt(worldX, worldZ);
      normals.push(normal.x, normal.y, normal.z);
    }
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: this.planet.type === "crystal" ? 0.28 : 0.9,
      metalness: this.planet.type === "crystal" ? 0.42 : 0.03
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = "streamed surface terrain";
    return mesh;
  }

  createDenseGrass(chunkX, chunkZ, originX, originZ, exclusionZones) {
    const targetRange = GRASS_TARGETS[this.planet.type] || GRASS_TARGETS.rocky;
    const rng = rngFrom(this.planet.seed, "dense-surface-grass-v1", chunkX, chunkZ);
    const target = intRange(rng, targetRange[0], targetRange[1]);
    if (!target) return null;

    const geometry = createGrassClumpGeometry(rngFrom(this.planet.seed, "grass-geometry"));
    const material = createGrassMaterial(this.planet, this.wind);
    const mesh = new THREE.InstancedMesh(geometry, material, target);
    mesh.name = "dense instanced surface grass";
    mesh.frustumCulled = true;
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const position = new THREE.Vector3();
    let placed = 0;

    for (let attempt = 0; attempt < target * 4 && placed < target; attempt += 1) {
      const localX = range(rng, -HALF_CHUNK, HALF_CHUNK);
      const localZ = range(rng, -HALF_CHUNK, HALF_CHUNK);
      if (insideExclusionZone(localX, localZ, exclusionZones, 2)) continue;
      const worldX = originX + localX;
      const worldZ = originZ + localZ;
      const y = this.heightAt(worldX, worldZ);
      if (!this.isDryGround(y) || !this.isTraversable(worldX, worldZ, y)) continue;
      const normal = this.terrainNormalAt(worldX, worldZ);
      quaternion.setFromUnitVectors(UP, normal);
      quaternion.multiply(TEMP_QUATERNION.setFromAxisAngle(UP, rng() * Math.PI * 2));
      const height = range(rng, 0.58, this.planet.type === "jungle" ? 1.38 : 1.12);
      const width = range(rng, 0.92, this.planet.type === "jungle" ? 1.62 : 1.42);
      scale.set(width, height, width);
      position.set(localX, y - 0.045, localZ);
      matrix.compose(position, quaternion, scale);
      mesh.setMatrixAt(placed, matrix);
      placed += 1;
    }
    mesh.count = placed;
    mesh.instanceMatrix.needsUpdate = true;
    return { mesh, material, count: placed };
  }

  createFrozenGroundCover(chunkX, chunkZ, originX, originZ, exclusionZones) {
    if (this.planet.type !== "ice" && this.planet.type !== "rogue") return null;
    const rng = rngFrom(this.planet.seed, "frozen-ground-cover-v1", chunkX, chunkZ);
    const target = intRange(rng, FROZEN_COVER_TARGET[0], FROZEN_COVER_TARGET[1]);
    const geometry = new THREE.ConeGeometry(0.28, 1.05, 4);
    geometry.translate(0, 0.52, 0);
    const material = new THREE.MeshStandardMaterial({
      color: 0xdff8ff,
      emissive: 0x65b9d8,
      emissiveIntensity: 0.1,
      roughness: 0.72,
      metalness: 0.08,
      transparent: true,
      opacity: 0.82
    });
    const mesh = new THREE.InstancedMesh(geometry, material, target);
    mesh.name = "instanced frost shards";
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const position = new THREE.Vector3();
    let placed = 0;
    for (let attempt = 0; attempt < target * 5 && placed < target; attempt += 1) {
      const localX = range(rng, -HALF_CHUNK, HALF_CHUNK);
      const localZ = range(rng, -HALF_CHUNK, HALF_CHUNK);
      if (insideExclusionZone(localX, localZ, exclusionZones, 2)) continue;
      const worldX = originX + localX;
      const worldZ = originZ + localZ;
      const y = this.heightAt(worldX, worldZ);
      if (!this.isTraversable(worldX, worldZ, y)) continue;
      const normal = this.terrainNormalAt(worldX, worldZ);
      quaternion.setFromUnitVectors(UP, normal);
      quaternion.multiply(TEMP_QUATERNION.setFromAxisAngle(UP, rng() * Math.PI * 2));
      scale.set(range(rng, 0.28, 0.82), range(rng, 0.18, 0.78), range(rng, 0.28, 0.82));
      position.set(localX, y - 0.035, localZ);
      matrix.compose(position, quaternion, scale);
      mesh.setMatrixAt(placed, matrix);
      placed += 1;
    }
    mesh.count = placed;
    mesh.instanceMatrix.needsUpdate = true;
    return { mesh, material, count: placed };
  }

  terrainNormalAt(x, z) {
    const sample = SURFACE_TERRAIN_STEP * 0.32;
    return TEMP_NORMAL.set(
      this.heightAt(x - sample, z) - this.heightAt(x + sample, z),
      sample * 2,
      this.heightAt(x, z - sample) - this.heightAt(x, z + sample)
    ).normalize().clone();
  }

  isDryGround(height) {
    return !this.water.enabled || height > this.water.level + 0.65;
  }

  isTraversable(x, z, height) {
    const slope = Math.max(
      Math.abs(this.heightAt(x + 2.5, z) - height),
      Math.abs(this.heightAt(x, z + 2.5) - height)
    );
    return slope < 4.8;
  }

  prepareReveal(chunk) {
    const materials = new Map();
    chunk.root.traverse((object) => {
      const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of objectMaterials) {
        if (!material || materials.has(material.uuid)) continue;
        const entry = {
          material,
          opacity: material.opacity,
          transparent: material.transparent,
          depthWrite: material.depthWrite
        };
        material.transparent = true;
        material.opacity = 0;
        material.needsUpdate = true;
        materials.set(material.uuid, entry);
      }
    });
    chunk.revealMaterials = [...materials.values()];
  }

  updateReveal(chunk, delta) {
    if (chunk.revealed) return;
    chunk.revealAge += delta;
    const raw = THREE.MathUtils.clamp(
      (chunk.revealAge - chunk.revealDelay) / chunk.revealDuration,
      0,
      1
    );
    const reveal = raw * raw * (3 - 2 * raw);
    for (const entry of chunk.revealMaterials) entry.material.opacity = entry.opacity * reveal;
    if (raw < 1) return;
    for (const entry of chunk.revealMaterials) {
      entry.material.opacity = entry.opacity;
      entry.material.transparent = entry.transparent;
      entry.material.depthWrite = entry.depthWrite;
      entry.material.needsUpdate = true;
    }
    chunk.revealMaterials.length = 0;
    chunk.revealed = true;
  }

  removeChunk(key, chunk) {
    chunk.scannables.length = 0;
    chunk.obstacles.length = 0;
    chunk.animated.length = 0;
    chunk.revealMaterials.length = 0;
    disposeObject(chunk.root);
    this.chunks.delete(key);
    this.listsDirty = true;
  }

  getScannables() {
    return [...this.chunks.values()].flatMap((chunk) => chunk.scannables);
  }

  getObstacles() {
    return [...this.chunks.values()].flatMap((chunk) => chunk.obstacles);
  }

  recalculateStats() {
    this.stats.grassInstances = [...this.chunks.values()]
      .reduce((total, chunk) => total + (chunk.grass?.count || 0), 0);
    this.stats.frozenCoverInstances = [...this.chunks.values()]
      .reduce((total, chunk) => total + (chunk.frozenCover?.count || 0), 0);
    this.stats.floraFeatures = [...this.chunks.values()]
      .reduce((total, chunk) => total + chunk.floraStats.featureCount, 0);
  }

  dispose() {
    for (const [key, chunk] of this.chunks) this.removeChunk(key, chunk);
    this.generationQueue.length = 0;
    this.queuedKeys.clear();
    this.activeKeys.clear();
    this.preloadKeys.clear();
    if (this.waterSurface) {
      disposeObject(this.waterSurface.mesh);
      this.waterSurface = null;
    }
  }
}

export function surfaceWaterProfile(planet) {
  const coverage = Number(planet.waterCoverage ?? (
    planet.type === "ocean" ? 84 :
      planet.type === "jungle" ? 38 :
        planet.type === "toxic" ? 24 : 0
  ));
  if (planet.type === "ice" || planet.type === "desert" || planet.type === "rogue") {
    return { enabled: false, level: -Infinity };
  }
  if (planet.type === "ocean") return { enabled: true, level: 5 + coverage * 0.025 };
  if (planet.type === "jungle" || planet.type === "lush") {
    return { enabled: true, level: -4 + coverage * 0.065 };
  }
  if (planet.type === "toxic" && coverage >= 12) {
    return { enabled: true, level: -12 + coverage * 0.08 };
  }
  if ((planet.type === "rocky" || planet.type === "crystal") && coverage >= 56) {
    return { enabled: true, level: -18 + coverage * 0.08 };
  }
  return { enabled: false, level: -Infinity };
}

function createGrassClumpGeometry(rng) {
  const positions = [];
  const normals = [];
  const blades = 11;
  for (let index = 0; index < blades; index += 1) {
    const angle = index / blades * Math.PI * 2 + range(rng, -0.3, 0.3);
    const baseRadius = range(rng, 0.16, 0.62);
    const baseX = Math.cos(angle) * baseRadius;
    const baseZ = Math.sin(angle) * baseRadius;
    const width = range(rng, 0.045, 0.095);
    const height = range(rng, 0.58, 1.18);
    const lean = range(rng, 0.12, 0.42);
    const sideX = Math.cos(angle + Math.PI / 2) * width;
    const sideZ = Math.sin(angle + Math.PI / 2) * width;
    const tipX = baseX + Math.cos(angle) * lean;
    const tipZ = baseZ + Math.sin(angle) * lean;
    positions.push(
      baseX - sideX, 0, baseZ - sideZ,
      baseX + sideX, 0, baseZ + sideZ,
      tipX, height, tipZ
    );
    const normal = new THREE.Vector3(-Math.sin(angle), 0.35, Math.cos(angle)).normalize();
    for (let vertex = 0; vertex < 3; vertex += 1) normals.push(normal.x, normal.y, normal.z);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  return geometry;
}

function createGrassMaterial(planet, wind) {
  const material = new THREE.MeshBasicMaterial({
    color: grassPalette(planet),
    side: THREE.DoubleSide
  });
  const uniforms = {
    time: { value: 0 },
    direction: { value: wind.direction.clone() },
    strength: { value: wind.strength },
    gust: { value: wind.gust }
  };
  material.userData.grassUniforms = uniforms;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.grassTime = uniforms.time;
    shader.uniforms.grassWindDirection = uniforms.direction;
    shader.uniforms.grassWindStrength = uniforms.strength;
    shader.uniforms.grassWindGust = uniforms.gust;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      `#include <common>
      uniform float grassTime;
      uniform vec2 grassWindDirection;
      uniform float grassWindStrength;
      uniform float grassWindGust;`
    );
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      vec2 grassWorld = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xz;
      float grassHeight = clamp(position.y, 0.0, 1.4);
      float grassWave = sin(dot(grassWorld, vec2(.052, .038)) + grassTime * 1.25)
        + sin(dot(grassWorld, vec2(-.027, .061)) + grassTime * .72) * .34;
      float grassBend = grassHeight * grassHeight * grassWindStrength * (.18 + grassWindGust * .16);
      transformed.x += grassWindDirection.x * grassWave * grassBend;
      transformed.z += grassWindDirection.y * grassWave * grassBend;`
    );
  };
  material.customProgramCacheKey = () => "dense-grass-v1";
  return material;
}

function grassPalette(planet) {
  const terrainBase = new THREE.Color(planet.colors[0]);
  if (planet.type === "jungle" || planet.type === "lush") {
    return terrainBase.clone().lerp(new THREE.Color(planet.colors[1]), 0.1).multiplyScalar(0.72);
  }
  if (planet.type === "toxic") {
    return terrainBase.clone().lerp(new THREE.Color(planet.colors[1]), 0.12).multiplyScalar(0.74);
  }
  if (planet.type === "ocean") {
    return terrainBase.clone().lerp(new THREE.Color(planet.colors[2]), 0.08).multiplyScalar(0.78);
  }
  return terrainBase.clone().lerp(new THREE.Color(planet.colors[2]), 0.08).multiplyScalar(0.7);
}

function insideExclusionZone(x, z, zones, padding = 0) {
  return zones.some((zone) => Math.hypot(x - zone.x, z - zone.z) < zone.radius + padding);
}

const UP = new THREE.Vector3(0, 1, 0);
const TEMP_NORMAL = new THREE.Vector3();
const TEMP_QUATERNION = new THREE.Quaternion();
