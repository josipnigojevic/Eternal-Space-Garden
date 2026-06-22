import * as THREE from "three";
import { chance, intRange, pick, range, rngFrom } from "../core/random.js";

const SETTLEMENT_CHANCE = {
  jungle: 0.14,
  ocean: 0.11,
  crystal: 0.09,
  toxic: 0.035,
  rocky: 0.025,
  desert: 0.018,
  ice: 0.012,
  gas: 0
};

const STRUCTURE_TYPES = [
  "glowing huts",
  "crystal towers",
  "ring shrines",
  "antenna totems",
  "floating lanterns",
  "small bridges",
  "signal stones"
];

const SETTLEMENT_PREFIXES = [
  "Vel", "Oru", "Thael", "Iri", "Soma", "Kora", "Nemi", "Aru", "Lun", "Veya", "Cael", "Mira"
];
const SETTLEMENT_SUFFIXES = [
  "Enclave", "Hearth", "Concord", "Sanctum", "Gathering", "Terrace", "Choir", "Haven", "Circle", "Reach"
];
const CULTURE_SUFFIXES = ["Cant", "Tongue", "Chorus", "Speech", "Whisper", "Resonance"];
const DESCRIPTION_STARTS = [
  "A peaceful constellation of dwellings arranged around a communal light.",
  "A compact settlement whose architecture follows the planet's magnetic lines.",
  "A quiet habitation built to preserve the surrounding terrain rather than dominate it.",
  "A ceremonial village of luminous structures and carefully placed signal stones.",
  "A small inhabited refuge where technology and local crystal growth have become inseparable."
];
const CULTURE_DETAILS = [
  "Its inhabitants exchange gifts of polished mineral and answer visitors with patient light-signals.",
  "No weapons are visible; public spaces appear devoted to music, navigation, and shared meals.",
  "The settlement's lanterns repeat fragments of speech as slowly shifting color.",
  "Residents maintain a respectful distance while several antennae quietly study the explorer.",
  "Bridges and shrines are aligned toward a star that is not visible from the current hemisphere."
];
const TRANSLATIONS = [
  "Translation uncertain: a greeting, followed by a request to move gently.",
  "Translation uncertain: the speaker may be offering shelter or asking about the stars.",
  "Translation uncertain: repeated references to light, memory, and safe passage.",
  "Translation uncertain: likely a peaceful acknowledgement of the visitor.",
  "Translation uncertain: the phrase appears to welcome a traveler returning from darkness."
];

const ONSETS = ["", "v", "l", "s", "th", "r", "n", "m", "k", "h", "sh", "y", "z", "d", "f"];
const VOWELS = ["a", "e", "i", "o", "u", "ae", "ia", "ou", "ei"];
const CODAS = ["", "", "", "n", "l", "r", "m", "s", "th", "k"];

export function generateSettlementData(planet, force = false) {
  if (planet.type === "gas") return null;
  const rng = rngFrom(planet.seed, "humanoid-settlement-v1");
  const probability = SETTLEMENT_CHANCE[planet.type] || 0.01;
  if (!force && !chance(rng, probability)) return null;

  const languageRoot = capitalize(generateWord(rng, 2, 3));
  const language = `${languageRoot} ${pick(rng, CULTURE_SUFFIXES)}`;
  const name = `${pick(rng, SETTLEMENT_PREFIXES)}${generateWord(rng, 1, 2)} ${pick(rng, SETTLEMENT_SUFFIXES)}`;
  const structureCount = intRange(rng, 3, 5);
  const structurePool = [...STRUCTURE_TYPES];
  const structures = [];
  while (structures.length < structureCount && structurePool.length) {
    structures.push(structurePool.splice(Math.floor(rng() * structurePool.length), 1)[0]);
  }
  const phrases = Array.from({ length: 5 }, () => generateSentence(rng));
  const rarity = chance(rng, 0.12) ? "exceptional" : "rare";
  const description = `${pick(rng, DESCRIPTION_STARTS)} ${pick(rng, CULTURE_DETAILS)}`;

  return {
    id: `${planet.id}:settlement`,
    seed: `${planet.seed}:settlement`,
    name,
    planet: planet.name,
    language,
    rarity,
    structures,
    inhabitants: intRange(rng, 2, 4),
    phrases,
    translation: pick(rng, TRANSLATIONS),
    description,
    colors: planet.colors,
    atmosphere: planet.atmosphere
  };
}

export function createSettlement({ settlement, planet, heightAt, waterLevel = -Infinity }) {
  if (!settlement) return null;
  const rng = rngFrom(settlement.seed, "surface-layout");
  const root = new THREE.Group();
  root.name = settlement.name;
  root.userData.settlement = settlement;

  const center = findSettlementCenter(rng, heightAt, waterLevel);
  const baseY = heightAt(center.x, center.z);
  root.position.set(center.x, baseY, center.z);

  const primary = new THREE.Color(planet.colors[2]);
  const secondary = new THREE.Color(planet.atmosphere);
  const dark = new THREE.Color(planet.colors[1]).multiplyScalar(0.34);
  const materials = {
    shell: new THREE.MeshStandardMaterial({
      color: dark,
      emissive: primary,
      emissiveIntensity: 0.18,
      roughness: 0.54,
      metalness: 0.28
    }),
    glow: new THREE.MeshStandardMaterial({
      color: secondary,
      emissive: secondary,
      emissiveIntensity: 1.25,
      roughness: 0.22,
      metalness: 0.12
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: primary,
      emissive: secondary,
      emissiveIntensity: 0.48,
      transparent: true,
      opacity: 0.72,
      roughness: 0.15,
      metalness: 0.2
    })
  };

  const obstacles = [];
  settlement.structures.forEach((type, index) => {
    const angle = index / settlement.structures.length * Math.PI * 2 + range(rng, -0.22, 0.22);
    const radius = range(rng, 8, 17);
    const localX = Math.cos(angle) * radius;
    const localZ = Math.sin(angle) * radius;
    const localY = heightAt(center.x + localX, center.z + localZ) - baseY;
    const structure = createStructure(type, rng, materials);
    structure.position.set(localX, localY, localZ);
    structure.rotation.y = -angle + range(rng, -0.3, 0.3);
    root.add(structure);
    if (structure.userData.collisionRadius) {
      obstacles.push({ object: structure, radius: structure.userData.collisionRadius });
    }
  });

  const inhabitants = [];
  for (let index = 0; index < settlement.inhabitants; index += 1) {
    const figure = createHumanoid(rng, materials, settlement);
    const phase = index / settlement.inhabitants * Math.PI * 2 + rng();
    const radius = range(rng, 3.5, 9);
    figure.userData.wander = {
      phase,
      radius,
      speed: range(rng, 0.08, 0.18),
      sway: range(rng, 0.15, 0.42)
    };
    setInhabitantPosition(figure, root, center, heightAt, phase, radius);
    root.add(figure);
    inhabitants.push(figure);
  }

  const centralLight = new THREE.PointLight(secondary, 1.4, 78, 2);
  centralLight.position.set(0, 7, 0);
  root.add(centralLight);

  return {
    root,
    settlement,
    inhabitants,
    obstacles,
    exclusionZone: { x: center.x, z: center.z, radius: 31 },
    heightAt,
    center
  };
}

export function updateSettlement(system, time) {
  if (!system) return;
  const { root, inhabitants, heightAt, center } = system;
  for (const figure of inhabitants) {
    const wander = figure.userData.wander;
    const angle = wander.phase + time * wander.speed;
    const radius = wander.radius + Math.sin(time * 0.21 + wander.phase) * 1.4;
    setInhabitantPosition(figure, root, center, heightAt, angle, radius);
    figure.rotation.y = -angle + Math.PI / 2;
    figure.rotation.z = Math.sin(time * 1.25 + wander.phase) * 0.025;
    figure.userData.arms.forEach((arm, index) => {
      arm.rotation.z = (index ? -1 : 1) * (0.28 + Math.sin(time * 1.1 + wander.phase) * wander.sway);
    });
    figure.userData.head.position.y = 3.15 + Math.sin(time * 1.7 + wander.phase) * 0.06;
  }
}

function findSettlementCenter(rng, heightAt, waterLevel) {
  let fallback = null;
  let highest = { x: 88, z: 0, y: heightAt(88, 0) };
  for (let attempt = 0; attempt < 18; attempt += 1) {
    const angle = rng() * Math.PI * 2;
    const radius = range(rng, 72, 128);
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = heightAt(x, z);
    if (y > highest.y) highest = { x, z, y };
    if (y <= waterLevel + 4) continue;
    fallback = { x, z };
    const slope = Math.max(
      Math.abs(heightAt(x + 12, z) - y),
      Math.abs(heightAt(x - 12, z) - y),
      Math.abs(heightAt(x, z + 12) - y),
      Math.abs(heightAt(x, z - 12) - y)
    );
    if (slope < 8) return fallback;
  }
  return fallback || { x: highest.x, z: highest.z };
}

function createStructure(type, rng, materials) {
  const group = new THREE.Group();
  if (type === "glowing huts") {
    addMesh(group, new THREE.CylinderGeometry(3.2, 4.2, 4.8, 7), materials.shell, [0, 2.4, 0]);
    addMesh(group, new THREE.ConeGeometry(4.7, 2.8, 7), materials.glass, [0, 6.1, 0]);
    addMesh(group, new THREE.TorusGeometry(2.5, 0.14, 6, 22), materials.glow, [0, 4.3, 0], [Math.PI / 2, 0, 0]);
    group.userData.collisionRadius = 4.4;
  } else if (type === "crystal towers") {
    const count = intRange(rng, 2, 4);
    for (let index = 0; index < count; index += 1) {
      const height = range(rng, 7, 15);
      addMesh(
        group,
        new THREE.ConeGeometry(range(rng, 0.8, 1.8), height, 5),
        index % 2 ? materials.glass : materials.glow,
        [range(rng, -2.5, 2.5), height / 2, range(rng, -2.5, 2.5)],
        [range(rng, -0.08, 0.08), rng() * Math.PI, range(rng, -0.08, 0.08)]
      );
    }
    group.userData.collisionRadius = 3.8;
  } else if (type === "ring shrines") {
    addMesh(group, new THREE.CylinderGeometry(2.8, 3.5, 0.8, 10), materials.shell, [0, 0.4, 0]);
    addMesh(group, new THREE.TorusGeometry(4.5, 0.28, 8, 32), materials.glow, [0, 5.2, 0]);
    addMesh(group, new THREE.SphereGeometry(0.75, 10, 8), materials.glass, [0, 5.2, 0]);
    group.userData.collisionRadius = 3.6;
  } else if (type === "antenna totems") {
    addMesh(group, new THREE.CylinderGeometry(0.36, 0.8, 10, 6), materials.shell, [0, 5, 0]);
    addMesh(group, new THREE.TorusGeometry(2.1, 0.16, 6, 24), materials.glow, [0, 8, 0], [Math.PI / 2, 0, 0]);
    addMesh(group, new THREE.SphereGeometry(0.48, 9, 7), materials.glass, [0, 10.4, 0]);
    group.userData.collisionRadius = 1.4;
  } else if (type === "floating lanterns") {
    for (let index = 0; index < 4; index += 1) {
      const angle = index / 4 * Math.PI * 2;
      addMesh(
        group,
        new THREE.OctahedronGeometry(range(rng, 0.6, 1.1), 0),
        materials.glow,
        [Math.cos(angle) * 3.2, 4.5 + index * 0.9, Math.sin(angle) * 3.2]
      );
    }
  } else if (type === "small bridges") {
    addMesh(group, new THREE.BoxGeometry(10, 0.6, 2.4), materials.shell, [0, 1.2, 0], [0, 0, range(rng, -0.08, 0.08)]);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.12, 10, 5), materials.glow, [0, 2, -1.1], [0, 0, Math.PI / 2]);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.12, 10, 5), materials.glow, [0, 2, 1.1], [0, 0, Math.PI / 2]);
    group.userData.collisionRadius = 4.8;
  } else {
    for (let index = 0; index < 5; index += 1) {
      const angle = index / 5 * Math.PI * 2;
      const height = range(rng, 1.8, 4.8);
      addMesh(
        group,
        new THREE.DodecahedronGeometry(range(rng, 0.45, 0.9), 0),
        index === 0 ? materials.glow : materials.shell,
        [Math.cos(angle) * 3.1, height, Math.sin(angle) * 3.1]
      );
    }
    group.userData.collisionRadius = 2.8;
  }
  return group;
}

function createHumanoid(rng, materials, settlement) {
  const group = new THREE.Group();
  group.userData.settlement = settlement;
  group.userData.collisionRadius = 0.65;
  const bodyMaterial = chance(rng, 0.5) ? materials.glow : materials.glass;
  addMesh(group, new THREE.CylinderGeometry(0.42, 0.7, 2.1, 6), bodyMaterial, [0, 1.75, 0]);
  const head = addMesh(group, new THREE.IcosahedronGeometry(0.58, 1), materials.glow, [0, 3.15, 0]);
  const arms = [
    addLimb(group, materials.glass, [-0.43, 2.35, 0], [-1.05, 1.45, 0], 0.14),
    addLimb(group, materials.glass, [0.43, 2.35, 0], [1.05, 1.45, 0], 0.14)
  ];
  addLimb(group, materials.shell, [-0.28, 0.9, 0], [-0.42, 0, 0], 0.18);
  addLimb(group, materials.shell, [0.28, 0.9, 0], [0.42, 0, 0], 0.18);
  group.userData.head = head;
  group.userData.arms = arms;
  group.scale.setScalar(range(rng, 0.82, 1.12));
  return group;
}

function addLimb(group, material, from, to, radius) {
  const start = new THREE.Vector3(...from);
  const end = new THREE.Vector3(...to);
  const direction = end.clone().sub(start);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), 5), material);
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  group.add(mesh);
  return mesh;
}

function setInhabitantPosition(figure, root, center, heightAt, angle, radius) {
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const y = heightAt(center.x + x, center.z + z) - root.position.y;
  figure.position.set(x, y, z);
}

function addMesh(group, geometry, material, position, rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  group.add(mesh);
  return mesh;
}

function generateSentence(rng) {
  const count = intRange(rng, 3, 6);
  const words = Array.from({ length: count }, () => generateWord(rng, 1, 3));
  if (count > 3 && chance(rng, 0.28)) {
    const index = intRange(rng, 1, count - 2);
    words[index] = `${words[index]}-${generateWord(rng, 1, 2)}`;
  }
  words[0] = capitalize(words[0]);
  return `${words.join(" ")}${chance(rng, 0.16) ? "?" : "."}`;
}

function generateWord(rng, minSyllables, maxSyllables) {
  const syllables = intRange(rng, minSyllables, maxSyllables);
  let word = "";
  for (let index = 0; index < syllables; index += 1) {
    word += `${pick(rng, ONSETS)}${pick(rng, VOWELS)}${pick(rng, CODAS)}`;
  }
  return word.replace(/([aeiou])\1+/g, "$1");
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
