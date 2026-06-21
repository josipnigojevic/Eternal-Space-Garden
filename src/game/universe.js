import * as THREE from "three";
import { chance, intRange, pick, range, rngFrom } from "../core/random.js";
import { createPlanetMesh, generatePlanetData, updatePlanetMesh } from "./planets.js";
import { disposeObject } from "./dispose.js";

export const CHUNK_SIZE = 2600;

export class Universe {
  constructor(scene, seed) {
    this.scene = scene;
    this.seed = seed;
    this.chunks = new Map();
    this.planets = [];
    this.scannables = [];
    this.colliders = [];
    this.currentChunk = { x: Number.NaN, z: Number.NaN };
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
      x: Math.floor((position.x + CHUNK_SIZE / 2) / CHUNK_SIZE),
      z: Math.floor((position.z + CHUNK_SIZE / 2) / CHUNK_SIZE)
    };
  }

  update(playerPosition, time, delta) {
    const next = this.chunkFromPosition(playerPosition);
    if (next.x !== this.currentChunk.x || next.z !== this.currentChunk.z) {
      this.currentChunk = next;
      this.refreshChunks();
    }
    for (const chunk of this.chunks.values()) {
      chunk.planets.forEach((planet) => updatePlanetMesh(planet, time, delta));
      chunk.animated.forEach((object, index) => {
        object.rotation.y += delta * (0.04 + index * 0.008);
        object.position.y = object.userData.baseY + Math.sin(time * 0.5 + object.userData.phase) * object.userData.floatAmount;
      });
    }
  }

  refreshChunks() {
    const wanted = new Set();
    for (let dz = -1; dz <= 1; dz += 1) {
      for (let dx = -1; dx <= 1; dx += 1) {
        const x = this.currentChunk.x + dx;
        const z = this.currentChunk.z + dz;
        const key = `${x},${z}`;
        wanted.add(key);
        if (!this.chunks.has(key)) this.createChunk(x, z);
      }
    }
    for (const [key, chunk] of this.chunks) {
      if (!wanted.has(key)) this.removeChunk(key, chunk);
    }
    this.rebuildObjectLists();
  }

  createChunk(chunkX, chunkZ) {
    const key = `${chunkX},${chunkZ}`;
    const rng = rngFrom(this.seed, "chunk", chunkX, chunkZ);
    const group = new THREE.Group();
    group.name = `Chunk ${key}`;
    group.position.set(chunkX * CHUNK_SIZE, 0, chunkZ * CHUNK_SIZE);
    const chunk = { group, planets: [], animated: [], scannables: [], colliders: [] };

    this.createStarField(group, rng);
    this.createNebula(group, rng);
    this.createAsteroids(group, chunk, rng, chunkX, chunkZ);
    this.createGardenStructures(group, chunk, rng);

    const isHome = chunkX === 0 && chunkZ === 0;
    const planetCount = isHome ? 2 : intRange(rng, 0, 3);
    for (let i = 0; i < planetCount; i += 1) {
      let x = isHome && i === 0 ? 0 : range(rng, -CHUNK_SIZE * 0.4, CHUNK_SIZE * 0.4);
      let z = isHome && i === 0 ? -620 : range(rng, -CHUNK_SIZE * 0.4, CHUNK_SIZE * 0.4);
      if (i > 0 && Math.hypot(x, z) < 420) z += 620;
      const data = generatePlanetData(this.seed, chunkX, chunkZ, i, x, z, isHome && i === 0);
      if (isHome && i === 0) data.y = 0;
      const planet = createPlanetMesh(data);
      planet.position.set(data.localX, data.y, data.localZ);
      group.add(planet);
      chunk.planets.push(planet);
      chunk.scannables.push(planet);
      chunk.colliders.push({ object: planet, radius: data.radius + 4, label: data.name, kind: "planet" });
    }

    if (chance(rng, 0.22)) this.createAnomaly(group, chunk, rng, chunkX, chunkZ);
    this.scene.add(group);
    this.chunks.set(key, chunk);
  }

  createStarField(group, rng) {
    const count = 440;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [new THREE.Color("#ffffff"), new THREE.Color("#89dfff"), new THREE.Color("#b8a1ff"), new THREE.Color("#ffd2a3")];
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = range(rng, -CHUNK_SIZE / 2, CHUNK_SIZE / 2);
      positions[i * 3 + 1] = range(rng, -900, 900);
      positions[i * 3 + 2] = range(rng, -CHUNK_SIZE / 2, CHUNK_SIZE / 2);
      const color = pick(rng, palette);
      colors.set([color.r, color.g, color.b], i * 3);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 3.3,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    group.add(new THREE.Points(geometry, material));
  }

  createNebula(group, rng) {
    if (!chance(rng, 0.7)) return;
    const count = 90;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const center = new THREE.Vector3(
      range(rng, -800, 800),
      range(rng, -260, 260),
      range(rng, -800, 800)
    );
    const base = new THREE.Color().setHSL(rng(), 0.7, 0.55);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = center.x + range(rng, -520, 520);
      positions[i * 3 + 1] = center.y + range(rng, -210, 210);
      positions[i * 3 + 2] = center.z + range(rng, -520, 520);
      const color = base.clone().offsetHSL(range(rng, -0.08, 0.08), 0, range(rng, -0.14, 0.14));
      colors.set([color.r, color.g, color.b], i * 3);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 95,
      vertexColors: true,
      transparent: true,
      opacity: 0.035,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    group.add(new THREE.Points(geometry, material));
  }

  createAsteroids(group, chunk, rng, chunkX, chunkZ) {
    if (!chance(rng, 0.46)) return;
    const count = intRange(rng, 18, 45);
    const geometry = new THREE.IcosahedronGeometry(1, 1);
    const material = new THREE.MeshStandardMaterial({ color: 0x343443, roughness: 0.9, metalness: 0.12 });
    const mesh = new THREE.InstancedMesh(geometry, material, count);
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const centerX = range(rng, -900, 900);
    const centerZ = range(rng, -900, 900);
    for (let i = 0; i < count; i += 1) {
      const angle = rng() * Math.PI * 2;
      const radius = range(rng, 120, 430);
      quaternion.setFromEuler(new THREE.Euler(rng() * 3, rng() * 3, rng() * 3));
      const asteroidRadius = range(rng, 4, 24);
      scale.setScalar(asteroidRadius);
      const localPosition = new THREE.Vector3(
        centerX + Math.cos(angle) * radius,
        range(rng, -80, 80),
        centerZ + Math.sin(angle) * radius
      );
      matrix.compose(
        localPosition,
        quaternion,
        scale
      );
      mesh.setMatrixAt(i, matrix);
      chunk.colliders.push({
        position: localPosition.clone().add(new THREE.Vector3(chunkX * CHUNK_SIZE, 0, chunkZ * CHUNK_SIZE)),
        radius: asteroidRadius * 0.82,
        label: "asteroid",
        kind: "asteroid"
      });
    }
    group.add(mesh);
  }

  createGardenStructures(group, chunk, rng) {
    if (chance(rng, 0.38)) {
      const formation = new THREE.Group();
      formation.position.set(range(rng, -1050, 1050), range(rng, -180, 180), range(rng, -1050, 1050));
      for (let i = 0; i < intRange(rng, 5, 13); i += 1) {
        const crystal = new THREE.Mesh(new THREE.ConeGeometry(range(rng, 2, 7), range(rng, 16, 52), 5), this.shared.crystal.clone());
        crystal.position.set(range(rng, -30, 30), range(rng, -12, 12), range(rng, -30, 30));
        crystal.rotation.set(rng(), rng(), rng());
        formation.add(crystal);
      }
      formation.userData.baseY = formation.position.y;
      formation.userData.phase = rng() * 6;
      formation.userData.floatAmount = range(rng, 1, 5);
      chunk.animated.push(formation);
      chunk.colliders.push({ object: formation, radius: 34, label: "crystal formation", kind: "structure" });
      group.add(formation);
    }

    if (chance(rng, 0.3)) {
      const ruin = new THREE.Group();
      ruin.position.set(range(rng, -1050, 1050), range(rng, -200, 200), range(rng, -1050, 1050));
      const ringCount = intRange(rng, 2, 4);
      for (let i = 0; i < ringCount; i += 1) {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(22 + i * 12, 1.8, 6, 28, Math.PI * 1.4), this.shared.ruin.clone());
        arch.rotation.set(rng() * Math.PI, rng() * Math.PI, rng() * Math.PI);
        ruin.add(arch);
      }
      ruin.userData.baseY = ruin.position.y;
      ruin.userData.phase = rng() * 6;
      ruin.userData.floatAmount = range(rng, 0.5, 3);
      chunk.animated.push(ruin);
      chunk.colliders.push({ object: ruin, radius: 48, label: "alien ruin", kind: "structure" });
      group.add(ruin);
    }

    if (chance(rng, 0.34)) {
      const life = new THREE.Group();
      life.position.set(range(rng, -1050, 1050), range(rng, -120, 230), range(rng, -1050, 1050));
      for (let i = 0; i < intRange(rng, 3, 8); i += 1) {
        const floater = new THREE.Mesh(
          new THREE.SphereGeometry(range(rng, 2, 6), 10, 7),
          new THREE.MeshStandardMaterial({
            color: new THREE.Color().setHSL(rng(), 0.75, 0.6),
            emissive: new THREE.Color().setHSL(rng(), 0.8, 0.4),
            emissiveIntensity: 0.7
          })
        );
        floater.scale.y = range(rng, 1.5, 3.4);
        floater.position.set(range(rng, -24, 24), range(rng, -15, 15), range(rng, -24, 24));
        life.add(floater);
      }
      life.userData.baseY = life.position.y;
      life.userData.phase = rng() * 6;
      life.userData.floatAmount = range(rng, 8, 24);
      chunk.animated.push(life);
      chunk.colliders.push({ object: life, radius: 30, label: "floating life colony", kind: "life" });
      group.add(life);
    }
  }

  createAnomaly(group, chunk, rng, chunkX, chunkZ) {
    const anomaly = new THREE.Group();
    const color = new THREE.Color().setHSL(rng(), 0.85, 0.62);
    anomaly.add(
      new THREE.Mesh(
        new THREE.TorusKnotGeometry(22, 1.4, 90, 10, 2, 5),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending })
      )
    );
    const light = new THREE.PointLight(color, 5, 190, 2);
    anomaly.add(light);
    anomaly.position.set(range(rng, -1000, 1000), range(rng, -180, 180), range(rng, -1000, 1000));
    anomaly.userData.baseY = anomaly.position.y;
    anomaly.userData.phase = rng() * 6;
    anomaly.userData.floatAmount = 8;
    anomaly.userData.anomaly = {
      id: `anomaly:${chunkX}:${chunkZ}`,
      name: pick(rng, ["Quiet Singularity", "Violet Memory", "Lattice Door", "Unfinished Star", "Chronicle Bloom"]),
      scan: pick(rng, [
        "A folded pocket of spacetime emitting a chord with no measurable source.",
        "The anomaly appears to remember every vessel that has not yet arrived.",
        "Crystalline geometry is assembling itself from vacuum fluctuations."
      ])
    };
    chunk.animated.push(anomaly);
    chunk.scannables.push(anomaly);
    group.add(anomaly);
  }

  removeChunk(key, chunk) {
    chunk.planets.length = 0;
    chunk.scannables.length = 0;
    chunk.colliders.length = 0;
    disposeObject(chunk.group);
    this.chunks.delete(key);
  }

  rebuildObjectLists() {
    this.planets = [];
    this.scannables = [];
    this.colliders = [];
    for (const chunk of this.chunks.values()) {
      this.planets.push(...chunk.planets);
      this.scannables.push(...chunk.scannables);
      this.colliders.push(...chunk.colliders);
    }
  }

  resolveCollision(position, velocity, playerRadius = 7) {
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
      const radius = object.userData.planet?.radius || 0;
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
    Object.values(this.shared).forEach((material) => material.dispose());
  }
}
