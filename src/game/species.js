import * as THREE from "three";
import { chance, intRange, pick, range, rngFrom, speciesName } from "../core/random.js";

const BODY_TYPES = [
  "floating jelly",
  "crystal-legged insect",
  "plant-animal hybrid",
  "orb light being",
  "hopping stone",
  "winged seed",
  "ribbon worm"
];
const BEHAVIORS = ["gentle orbiting", "tidal drifting", "curious hopping", "slow grazing", "harmonic flocking", "solitary hovering"];
const HABITATS = ["crystal valleys", "warm shallows", "high fungal groves", "magnetic plains", "shadow dunes", "polar lightfields"];
const RARITIES = ["common", "uncommon", "rare", "mythic"];

export function generateSpecies(planetSeed, count) {
  const species = [];
  for (let i = 0; i < count; i += 1) {
    const rng = rngFrom(planetSeed, "species", i);
    const bodyType = pick(rng, BODY_TYPES);
    const rarityRoll = rng();
    const rarity = rarityRoll > 0.96 ? "mythic" : rarityRoll > 0.82 ? "rare" : rarityRoll > 0.5 ? "uncommon" : "common";
    const colorA = new THREE.Color().setHSL(rng(), range(rng, 0.45, 0.92), range(rng, 0.48, 0.7));
    const colorB = new THREE.Color().setHSL((rng() + 0.2) % 1, range(rng, 0.45, 0.95), range(rng, 0.5, 0.78));
    const movement = pick(rng, BEHAVIORS);
    const habitat = pick(rng, HABITATS);
    species.push({
      id: `${planetSeed}-species-${i}`,
      seed: `${planetSeed}:species:${i}`,
      name: speciesName(rng),
      bodyType,
      rarity,
      size: range(rng, 0.65, 2.1),
      movement,
      habitat,
      colorA,
      colorB,
      description: `A ${rarity} ${bodyType} adapted to ${habitat}. It moves by ${movement} and communicates through ${pick(rng, ["soft color changes", "subsonic pulses", "electrostatic song", "perfumed spores", "reflected starlight"])}.`
    });
  }
  return species;
}

export function createCreature(species, instance = 0) {
  const rng = rngFrom(species.seed, instance, "body");
  const group = new THREE.Group();
  group.userData.species = species;
  group.userData.baseY = 0;
  group.userData.phase = rng() * Math.PI * 2;
  group.userData.speed = range(rng, 0.25, 0.75);
  group.userData.radius = range(rng, 2, 8);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: species.colorA,
    emissive: species.colorB,
    emissiveIntensity: 0.28,
    roughness: 0.38,
    metalness: species.bodyType.includes("crystal") || species.bodyType.includes("stone") ? 0.55 : 0.05,
    transparent: true,
    opacity: species.bodyType.includes("jelly") ? 0.78 : 1
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: species.colorB,
    emissive: species.colorB,
    emissiveIntensity: 0.85,
    roughness: 0.24,
    metalness: 0.2
  });

  const scale = species.size;
  switch (species.bodyType) {
    case "floating jelly": {
      const bell = new THREE.Mesh(new THREE.SphereGeometry(1.45, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), bodyMat);
      bell.scale.y = 0.72;
      group.add(bell);
      for (let i = 0; i < intRange(rng, 4, 7); i += 1) {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3((i - 2.5) * 0.3, -0.2, 0),
          new THREE.Vector3((i - 2.5) * 0.2, -1.4, Math.sin(i) * 0.25),
          new THREE.Vector3((i - 2.5) * 0.34, -2.7, Math.cos(i) * 0.5)
        ]);
        group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.045, 5, false), accentMat));
      }
      break;
    }
    case "crystal-legged insect": {
      group.add(new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), bodyMat));
      for (let i = 0; i < 6; i += 1) {
        const leg = new THREE.Mesh(new THREE.ConeGeometry(0.13, 2.1, 5), accentMat);
        leg.position.set(Math.cos(i) * 1.1, -0.9, Math.sin(i) * 1.1);
        leg.rotation.z = Math.cos(i) * 0.55;
        leg.rotation.x = Math.sin(i) * 0.55;
        group.add(leg);
      }
      break;
    }
    case "plant-animal hybrid": {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 3.4, 7), bodyMat);
      trunk.position.y = 1.4;
      group.add(trunk);
      for (let i = 0; i < 5; i += 1) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.42, 2.3, 5), accentMat);
        leaf.position.set(Math.cos(i * 1.25) * 0.5, 3.2, Math.sin(i * 1.25) * 0.5);
        leaf.rotation.z = Math.cos(i * 1.25) * 0.8;
        leaf.rotation.x = Math.sin(i * 1.25) * 0.8;
        group.add(leaf);
      }
      break;
    }
    case "orb light being": {
      const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 2), accentMat);
      group.add(orb);
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(1.65, 0.045, 5, 40),
        new THREE.MeshBasicMaterial({ color: species.colorB, transparent: true, opacity: 0.7 })
      );
      halo.rotation.x = Math.PI / 2.4;
      group.add(halo);
      break;
    }
    case "hopping stone": {
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2, 0), bodyMat);
      stone.scale.y = 0.8;
      group.add(stone);
      [ -0.55, 0.55 ].forEach((x) => {
        const foot = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), accentMat);
        foot.position.set(x, -0.8, 0);
        group.add(foot);
      });
      break;
    }
    case "winged seed": {
      const seed = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.5, 5, 9), bodyMat);
      seed.rotation.z = Math.PI / 2;
      group.add(seed);
      [ -1, 1 ].forEach((side) => {
        const wing = new THREE.Mesh(new THREE.CircleGeometry(1.25, 14), accentMat);
        wing.scale.set(1.2, 0.45, 1);
        wing.position.x = side * 1.25;
        wing.rotation.y = side * 0.45;
        group.add(wing);
      });
      break;
    }
    default: {
      const points = [];
      for (let i = 0; i < 7; i += 1) {
        points.push(new THREE.Vector3((i - 3) * 0.75, Math.sin(i * 1.4) * 0.5, Math.cos(i) * 0.4));
      }
      const ribbon = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 30, 0.35, 8, false), bodyMat);
      group.add(ribbon);
      for (let i = 1; i < 7; i += 2) {
        const node = new THREE.Mesh(new THREE.SphereGeometry(0.18, 7, 5), accentMat);
        node.position.copy(points[i]);
        group.add(node);
      }
    }
  }

  group.scale.setScalar(scale);
  group.userData.bodyMaterial = bodyMat;
  return group;
}

export function updateCreature(creature, time, delta, playerPosition) {
  const { species, phase, speed, baseY } = creature.userData;
  creature.rotation.y += delta * speed * 0.45;
  const wave = Math.sin(time * speed + phase);

  if (["floating jelly", "orb light being", "winged seed", "ribbon worm"].includes(species.bodyType)) {
    creature.position.y = baseY + 4 + wave * 1.5;
    creature.position.x += Math.cos(time * speed + phase) * delta * 0.45;
    creature.position.z += Math.sin(time * speed * 0.7 + phase) * delta * 0.45;
  } else if (species.bodyType === "hopping stone") {
    creature.position.y = baseY + Math.max(0, Math.sin(time * 2.2 * speed + phase)) * 1.8;
  } else {
    creature.position.y = baseY + Math.sin(time * speed + phase) * 0.18;
  }

  if (playerPosition && creature.position.distanceTo(playerPosition) < 13) {
    const away = creature.position.clone().sub(playerPosition).setY(0).normalize();
    creature.position.addScaledVector(away, delta * 2);
  }
}
