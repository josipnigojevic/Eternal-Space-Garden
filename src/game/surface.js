import * as THREE from "three";
import { fbm2D, intRange, pick, range, rngFrom } from "../core/random.js";
import { createCreature, updateCreature } from "./species.js";
import { disposeObject } from "./dispose.js";

const SURFACE_SIZE = 1400;

export class SurfaceWorld {
  constructor(planet, camera, input) {
    this.planet = planet;
    this.camera = camera;
    this.input = input;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(planet.colors[1]).multiplyScalar(0.1);
    this.scene.fog = new THREE.FogExp2(this.scene.background.clone().lerp(new THREE.Color(planet.atmosphere), 0.12), 0.00105);
    this.rng = rngFrom(planet.seed, "surface");
    this.noiseSeed = Math.floor(this.rng() * 100000);
    this.creatures = [];
    this.scannables = [];
    this.obstacles = [];
    this.yaw = 0;
    this.pitch = -0.08;
    this.speed = 0;
    this.time = 0;

    this.buildLighting();
    this.buildSky();
    this.buildTerrain();
    this.buildFlora();
    this.buildCreatures();
    this.drone = this.buildDrone();
    this.scene.add(this.drone);
    this.drone.position.set(0, this.heightAt(0, 0) + 3.2, 0);
    this.camera.position.set(0, this.drone.position.y + 7, 14);
  }

  buildLighting() {
    this.scene.add(new THREE.HemisphereLight(this.planet.atmosphere, this.planet.colors[1], 1.15));
    const sun = new THREE.DirectionalLight(0xfff1dc, 1.85);
    sun.position.set(-180, 260, 90);
    sun.castShadow = false;
    this.scene.add(sun);
    const horizon = new THREE.PointLight(this.planet.atmosphere, 2.1, 700);
    horizon.position.set(320, 80, -420);
    this.scene.add(horizon);
  }

  buildSky() {
    const count = 500;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const theta = this.rng() * Math.PI * 2;
      const phi = this.rng() * Math.PI * 0.48;
      const radius = 620;
      positions[i * 3] = Math.cos(theta) * Math.cos(phi) * radius;
      positions[i * 3 + 1] = 70 + Math.sin(phi) * radius;
      positions[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * radius;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({ color: 0xdceeff, size: 2.2, transparent: true, opacity: 0.68, depthWrite: false })
    );
    this.scene.add(stars);

    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(42, 24, 18),
      new THREE.MeshBasicMaterial({ color: this.planet.colors[2] })
    );
    moon.position.set(-330, 260, -500);
    this.scene.add(moon);
  }

  heightAt(x, z) {
    const broad = fbm2D(x * 0.0034, z * 0.0034, this.noiseSeed) * 34;
    const detail = fbm2D(x * 0.014, z * 0.014, this.noiseSeed + 77) * 4;
    const typeScale = this.planet.type === "ocean" ? 0.35 : this.planet.type === "crystal" ? 1.25 : 1;
    return (broad + detail) * typeScale;
  }

  buildTerrain() {
    const segments = 120;
    const geometry = new THREE.PlaneGeometry(SURFACE_SIZE, SURFACE_SIZE, segments, segments);
    geometry.rotateX(-Math.PI / 2);
    const positions = geometry.attributes.position;
    const colors = [];
    const low = new THREE.Color(this.planet.colors[1]).multiplyScalar(0.35);
    const mid = new THREE.Color(this.planet.colors[0]).multiplyScalar(0.58);
    const high = new THREE.Color(this.planet.colors[2]).multiplyScalar(0.72);
    for (let i = 0; i < positions.count; i += 1) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      const y = this.heightAt(x, z);
      positions.setY(i, y);
      const normalized = THREE.MathUtils.clamp((y + 34) / 75, 0, 1);
      const color = normalized < 0.55 ? low.clone().lerp(mid, normalized / 0.55) : mid.clone().lerp(high, (normalized - 0.55) / 0.45);
      color.offsetHSL(0, 0, fbm2D(x * 0.04, z * 0.04, this.noiseSeed + 20) * 0.05);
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
      const water = new THREE.Mesh(
        new THREE.PlaneGeometry(SURFACE_SIZE, SURFACE_SIZE),
        new THREE.MeshPhysicalMaterial({
          color: this.planet.colors[1],
          transparent: true,
          opacity: 0.55,
          roughness: 0.12,
          metalness: 0.1,
          transmission: 0.16
        })
      );
      water.rotation.x = -Math.PI / 2;
      water.position.y = -3;
      this.scene.add(water);
    }
  }

  buildFlora() {
    const count = this.planet.type === "gas" ? 12 : 75;
    for (let i = 0; i < count; i += 1) {
      const nearby = i < 14;
      const angle = (i / 14) * Math.PI * 2 + range(this.rng, -0.14, 0.14);
      const closeRadius = range(this.rng, 30, 78);
      const x = nearby ? Math.cos(angle) * closeRadius : range(this.rng, -SURFACE_SIZE * 0.44, SURFACE_SIZE * 0.44);
      const z = nearby ? Math.sin(angle) * closeRadius : range(this.rng, -SURFACE_SIZE * 0.44, SURFACE_SIZE * 0.44);
      if (Math.hypot(x, z) < 28) continue;
      const y = this.heightAt(x, z);
      const group = this.createFloraObject(i);
      group.position.set(x, y, z);
      group.rotation.y = this.rng() * Math.PI * 2;
      group.scale.setScalar(range(this.rng, 0.7, 2.2));
      this.scene.add(group);
      this.obstacles.push({
        object: group,
        radius: Math.max(1.2, group.scale.x * (crystalOrTreeRadius(group)))
      });
      if (i % 9 === 0) {
        group.userData.flora = {
          name: pick(this.rng, ["Resonant Frond", "Memory Crystal", "Nightglass Bloom", "Solar Reed", "Whisper Coral"]),
          description: pick(this.rng, [
            "Its branching pattern encodes the local magnetic weather.",
            "The organism stores daylight and releases it as a low evening chord.",
            "A mineral colony growing one translucent thought at a time."
          ])
        };
        this.scannables.push(group);
      }
    }
  }

  createFloraObject(index) {
    const group = new THREE.Group();
    const crystalLike = ["crystal", "ice", "desert"].includes(this.planet.type) || index % 4 === 0;
    const material = new THREE.MeshStandardMaterial({
      color: crystalLike ? this.planet.colors[2] : this.planet.colors[0],
      emissive: this.planet.colors[crystalLike ? 1 : 2],
      emissiveIntensity: crystalLike ? 0.42 : 0.18,
      roughness: crystalLike ? 0.23 : 0.72,
      metalness: crystalLike ? 0.34 : 0
    });
    if (crystalLike) {
      const pieces = intRange(this.rng, 2, 6);
      for (let i = 0; i < pieces; i += 1) {
        const shard = new THREE.Mesh(new THREE.ConeGeometry(range(this.rng, 0.25, 0.8), range(this.rng, 3, 11), 5), material.clone());
        shard.position.set(range(this.rng, -1.2, 1.2), range(this.rng, 1.4, 3), range(this.rng, -1.2, 1.2));
        shard.rotation.z = range(this.rng, -0.45, 0.45);
        group.add(shard);
      }
    } else {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.35, range(this.rng, 3, 9), 6), material);
      stem.position.y = 2.5;
      group.add(stem);
      for (let i = 0; i < intRange(this.rng, 3, 7); i += 1) {
        const petal = new THREE.Mesh(new THREE.SphereGeometry(range(this.rng, 0.3, 0.9), 8, 5), material.clone());
        const angle = (i / 5) * Math.PI * 2;
        petal.position.set(Math.cos(angle) * 1.1, range(this.rng, 4, 7), Math.sin(angle) * 1.1);
        petal.scale.set(0.5, 1.8, 0.45);
        group.add(petal);
      }
    }
    return group;
  }

  buildCreatures() {
    this.planet.species.forEach((species, speciesIndex) => {
      const count = intRange(this.rng, 2, species.rarity === "mythic" ? 2 : 4);
      for (let i = 0; i < count; i += 1) {
        const creature = createCreature(species, i);
        const showcase = speciesIndex === 0 && i === 0;
        const angle = showcase ? Math.PI / 2 : this.rng() * Math.PI * 2;
        const radius = showcase ? 24 : range(this.rng, 40 + speciesIndex * 25, 190 + speciesIndex * 45);
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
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
    this.yaw += this.input.yawDelta;
    this.pitch = THREE.MathUtils.clamp(this.pitch + this.input.pitchDelta, -0.35, 0.4);
    const rotate = (this.input.down("ArrowRight") ? 1 : 0) - (this.input.down("ArrowLeft") ? 1 : 0);
    this.yaw += rotate * delta * 1.25;

    const forwardInput = (this.input.down("KeyW", "ArrowUp") ? 1 : 0) - (this.input.down("KeyS", "ArrowDown") ? 1 : 0);
    const strafeInput = (this.input.down("KeyD") ? 1 : 0) - (this.input.down("KeyA") ? 1 : 0);
    const boost = this.input.down("ShiftLeft", "ShiftRight");
    const targetSpeed = Math.hypot(forwardInput, strafeInput) * (boost ? 55 : 24);
    this.speed = THREE.MathUtils.damp(this.speed, targetSpeed, 6, delta);

    const forward = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const right = new THREE.Vector3(forward.z, 0, -forward.x);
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

    this.creatures.forEach((creature) => updateCreature(creature, this.time, delta, this.drone.position));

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
    this.scannables.forEach((object) => {
      const distance = object.position.distanceTo(this.drone.position);
      if (distance < best) {
        nearest = { object, distance };
        best = distance;
      }
    });
    return nearest;
  }

  resolveObstacleCollisions(previousPosition) {
    const droneRadius = 2.15;
    let hit = null;
    for (const obstacle of this.obstacles) {
      const dx = this.drone.position.x - obstacle.object.position.x;
      const dz = this.drone.position.z - obstacle.object.position.z;
      const minimum = droneRadius + obstacle.radius;
      const distanceSq = dx * dx + dz * dz;
      if (distanceSq >= minimum * minimum) continue;
      if (distanceSq < 0.001) {
        this.drone.position.x = previousPosition.x;
        this.drone.position.z = previousPosition.z;
      } else {
        const distance = Math.sqrt(distanceSq);
        this.drone.position.x = obstacle.object.position.x + dx / distance * (minimum + 0.05);
        this.drone.position.z = obstacle.object.position.z + dz / distance * (minimum + 0.05);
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
  }
}

function crystalOrTreeRadius(group) {
  return group.children.length > 5 ? 1.75 : 1.35;
}
