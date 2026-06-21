import * as THREE from "three";
import { intRange, pick, range, rngFrom, speciesName } from "../core/random.js";

// Twenty-four independently modelled silhouettes. Each archetype is further
// varied by scale, appendage count, proportions, materials, color, and motion.
export const BODY_ARCHETYPES = [
  "floating jelly",
  "crystal-legged insect",
  "plant-animal hybrid",
  "orb light being",
  "hopping stone",
  "winged seed",
  "ribbon worm",
  "tripod grazer",
  "spiral shell crawler",
  "manta glider",
  "fungal tower walker",
  "lantern crab",
  "feathered serpent",
  "geometric mote colony",
  "six-finned swimmer",
  "burrowing flower",
  "magnetic ring beast",
  "glass antler runner",
  "balloon medusa",
  "walking coral",
  "star-backed tortoise",
  "needle swarm",
  "rooted sky kite",
  "prismatic snail"
];

const MOVEMENTS = [
  "gentle orbiting", "tidal drifting", "curious hopping", "slow grazing", "harmonic flocking", "solitary hovering",
  "spiral swimming", "magnetic skating", "rhythmic burrowing", "windborne gliding", "three-beat walking", "elastic bounding",
  "sideways scuttling", "undulating flight", "rolling migration", "root-assisted climbing", "short-range blinking", "thermal soaring",
  "synchronized pulsing", "sand-sailing", "reef crawling", "electrostatic levitation", "moonward stretching", "stop-motion stalking"
];
const HABITATS = [
  "crystal valleys", "warm shallows", "high fungal groves", "magnetic plains", "shadow dunes", "polar lightfields",
  "basalt labyrinths", "floating kelp forests", "storm mesas", "opal salt flats", "subglacial caverns", "amber marshes",
  "singing canyons", "cloud reefs", "tidal caves", "radioactive gardens", "obsidian coasts", "low-gravity plateaus",
  "silica forests", "methane deltas", "aurora steppes", "living ruins", "thermal vents", "perpetual twilight belts"
];
const COMMUNICATIONS = [
  "soft color changes", "subsonic pulses", "electrostatic song", "perfumed spores", "reflected starlight", "ground-borne drumming",
  "polarized flashes", "magnetic glyphs", "harmonic wingbeats", "bioluminescent punctuation", "shared dreaming", "crystal resonance",
  "thermal signatures", "ribbon-like gestures", "radio chirps", "pheromone geometry", "echo-location chords", "shifting skin mosaics",
  "gravity ripples", "clicking shell plates", "ultraviolet calligraphy", "root-network impulses", "ionized vapor rings", "synchronized shadows"
];
const DIETS = [
  "mineral salts", "airborne spores", "stellar radiation", "thermal plankton", "silica moss", "electrical storms",
  "ferrous pebbles", "floating pollen", "methane algae", "moonlight", "crystal lichen", "volcanic aerosols",
  "magnetic dust", "tidal microorganisms", "decaying sky reeds", "charged ice", "subsurface fungi", "solar nectar",
  "atmospheric ions", "opal bacteria", "other creatures' shed light", "radioactive roots", "cloud coral", "nothing measurable"
];
const TEMPERAMENTS = [
  "unhurried", "curious", "ritualistic", "shy", "playful", "watchful", "communal", "solitary",
  "migratory", "territorial only at dusk", "drawn to music", "indifferent to visitors", "protective of young", "easily startled",
  "patient", "mischievous", "highly social", "dreamlike", "methodical", "weather-sensitive", "nocturnal", "sun-seeking", "nomadic", "eerily calm"
];
const SOCIALS = [
  "solitary individuals", "bonded pairs", "small family knots", "vast seasonal herds", "temporary feeding circles", "distributed colonies",
  "matriarchal clusters", "wandering choirs", "nested symbiotic groups", "age-ranked caravans", "fluid swarms", "territorial mosaics",
  "three-member pods", "interplanetary migratory flocks", "root-linked communes", "nursery reefs", "loosely connected drifters", "moon-cycle gatherings",
  "storm-following bands", "silent processions", "spiral formations", "mutualistic gardens", "cooperative burrows", "unknown social structures"
];
const DEFENSES = [
  "instant camouflage", "a harmless light burst", "crystal armor", "burrowing beneath the surface", "releasing decoy spores", "forming a defensive ring",
  "reflecting predators' silhouettes", "brief magnetic repulsion", "inflating into a larger shape", "shedding brittle outer plates", "ultrasonic disorientation", "freezing in place",
  "coordinated swarm patterns", "toxic-tasting pigments", "rolling downhill", "vanishing into local fog", "static arcs", "thorn deployment",
  "warning harmonics", "rapid color inversion", "false eye patterns", "a cloud of glittering scales", "thermal masking", "no observed defense"
];
const TEXTURES = [
  "velvet skin", "faceted crystal", "porous stone", "translucent membrane", "woven fibers", "metallic scales",
  "mossy plates", "liquid glass", "opal shell", "feather-like leaves", "ceramic armor", "gelatinous tissue",
  "braided roots", "silica fur", "iridescent film", "basalt hide", "frosted cartilage", "amber chitin",
  "cloudlike vapor", "mirror-polished bone", "paper-thin wings", "luminous bark", "magnetic dust", "pearl nodules"
];
const SENSES = [
  "magnetic north", "infrared weather", "electrical fields", "distant vibrations", "polarized light", "chemical trails",
  "stellar position", "gravity gradients", "ultraviolet patterns", "subsurface water", "radio emissions", "air pressure",
  "crystal resonance", "living heat", "moon phase", "nearby dreams", "mineral density", "wind direction",
  "planetary rotation", "echoes through stone", "bioluminescent signals", "static charge", "solar flares", "unknown dimensions"
];
const AIRBORNE = new Set([
  "floating jelly", "orb light being", "winged seed", "ribbon worm", "manta glider", "feathered serpent",
  "geometric mote colony", "balloon medusa", "needle swarm", "rooted sky kite", "magnetic ring beast"
]);
const HOPPERS = new Set(["hopping stone", "burrowing flower", "star-backed tortoise"]);

export function generateSpecies(planetSeed, count) {
  const species = [];
  for (let i = 0; i < count; i += 1) {
    const rng = rngFrom(planetSeed, "species", i);
    const bodyType = pick(rng, BODY_ARCHETYPES);
    const rarityRoll = rng();
    const rarity = rarityRoll > 0.965 ? "mythic" : rarityRoll > 0.82 ? "rare" : rarityRoll > 0.48 ? "uncommon" : "common";
    const colorA = new THREE.Color().setHSL(rng(), range(rng, 0.45, 0.92), range(rng, 0.42, 0.68));
    const colorB = new THREE.Color().setHSL((rng() + range(rng, 0.12, 0.42)) % 1, range(rng, 0.5, 0.98), range(rng, 0.5, 0.78));
    const movement = pick(rng, MOVEMENTS);
    const habitat = pick(rng, HABITATS);
    const communication = pick(rng, COMMUNICATIONS);
    const diet = pick(rng, DIETS);
    const temperament = pick(rng, TEMPERAMENTS);
    const social = pick(rng, SOCIALS);
    const defense = pick(rng, DEFENSES);
    const texture = pick(rng, TEXTURES);
    const primarySense = pick(rng, SENSES);
    const size = range(rng, 0.55, 2.35);
    const lifespan = intRange(rng, 3, rarity === "mythic" ? 900 : 260);
    const appendages = intRange(rng, 2, 14);
    const symmetry = pick(rng, ["bilateral", "radial", "triangular", "spiral", "asymmetric", "fractal"]);

    species.push({
      id: `${planetSeed}-species-${i}`,
      seed: `${planetSeed}:species:${i}`,
      name: speciesName(rng),
      bodyType,
      archetype: bodyType,
      rarity,
      size,
      movement,
      habitat,
      communication,
      diet,
      temperament,
      social,
      defense,
      texture,
      primarySense,
      lifespan,
      appendages,
      symmetry,
      colorA,
      colorB,
      description: `${capitalize(rarity)} ${bodyType}s with ${texture} and ${symmetry} symmetry. They inhabit ${habitat}, moving by ${movement} while feeding on ${diet}. ${capitalize(temperament)} by nature, they gather as ${social} and communicate through ${communication}. Their primary sense detects ${primarySense}; when threatened they rely on ${defense}.`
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
    emissiveIntensity: 0.24,
    roughness: species.texture.includes("glass") || species.texture.includes("crystal") ? 0.2 : 0.48,
    metalness: species.texture.includes("metal") || species.texture.includes("mirror") ? 0.62 : 0.08,
    transparent: species.texture.includes("translucent") || species.bodyType.includes("jelly"),
    opacity: species.bodyType.includes("jelly") ? 0.76 : 0.92
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: species.colorB,
    emissive: species.colorB,
    emissiveIntensity: 0.82,
    roughness: 0.24,
    metalness: 0.18,
    side: THREE.DoubleSide
  });

  buildArchetype(group, species, rng, bodyMat, accentMat);
  group.scale.setScalar(species.size);
  group.userData.collisionRadius = Math.max(1.2, species.size * 1.55);
  return group;
}

function buildArchetype(group, species, rng, bodyMat, accentMat) {
  switch (species.bodyType) {
    case "floating jelly":
    case "balloon medusa":
      addJelly(group, rng, bodyMat, accentMat, species.bodyType === "balloon medusa");
      break;
    case "crystal-legged insect":
    case "lantern crab":
      addInsect(group, rng, bodyMat, accentMat, species.bodyType === "lantern crab");
      break;
    case "plant-animal hybrid":
    case "fungal tower walker":
    case "walking coral":
      addPlantWalker(group, rng, bodyMat, accentMat, species.bodyType);
      break;
    case "orb light being":
    case "magnetic ring beast":
      addOrb(group, rng, bodyMat, accentMat, species.bodyType === "magnetic ring beast");
      break;
    case "hopping stone":
    case "star-backed tortoise":
      addStone(group, rng, bodyMat, accentMat, species.bodyType === "star-backed tortoise");
      break;
    case "winged seed":
    case "manta glider":
    case "rooted sky kite":
      addGlider(group, rng, bodyMat, accentMat, species.bodyType);
      break;
    case "ribbon worm":
    case "feathered serpent":
      addRibbon(group, rng, bodyMat, accentMat, species.bodyType === "feathered serpent");
      break;
    case "tripod grazer":
    case "glass antler runner":
      addGrazer(group, rng, bodyMat, accentMat, species.bodyType === "glass antler runner");
      break;
    case "spiral shell crawler":
    case "prismatic snail":
      addSnail(group, rng, bodyMat, accentMat, species.bodyType === "prismatic snail");
      break;
    case "geometric mote colony":
    case "needle swarm":
      addColony(group, rng, bodyMat, accentMat, species.bodyType === "needle swarm");
      break;
    case "six-finned swimmer":
      addSwimmer(group, rng, bodyMat, accentMat);
      break;
    case "burrowing flower":
      addBurrowingFlower(group, rng, bodyMat, accentMat);
      break;
    default:
      addOrb(group, rng, bodyMat, accentMat, false);
  }
}

function addJelly(group, rng, body, accent, balloon) {
  const bell = new THREE.Mesh(new THREE.SphereGeometry(balloon ? 1.25 : 1.45, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.64), body);
  bell.scale.y = balloon ? 1.35 : 0.72;
  bell.position.y = balloon ? 0.8 : 0;
  group.add(bell);
  const tentacles = intRange(rng, balloon ? 3 : 5, balloon ? 5 : 9);
  for (let i = 0; i < tentacles; i += 1) {
    const offset = (i - (tentacles - 1) / 2) * 0.27;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(offset, -0.15, 0),
      new THREE.Vector3(offset * 0.8, -1.25, Math.sin(i) * 0.3),
      new THREE.Vector3(offset * 1.25, -2.6, Math.cos(i) * 0.55)
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 8, balloon ? 0.035 : 0.05, 5, false), accent));
  }
}

function addInsect(group, rng, body, accent, crab) {
  const shell = new THREE.Mesh(crab ? new THREE.SphereGeometry(1.2, 10, 7) : new THREE.OctahedronGeometry(1.1, 0), body);
  shell.scale.set(crab ? 1.45 : 1, crab ? 0.55 : 1, crab ? 1 : 1.1);
  group.add(shell);
  const legs = crab ? 8 : 6;
  for (let i = 0; i < legs; i += 1) {
    const angle = (i / legs) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.ConeGeometry(0.12, crab ? 2.4 : 2.05, 5), accent);
    leg.position.set(Math.cos(angle) * 1.15, -0.8, Math.sin(angle) * 1.15);
    leg.rotation.z = Math.cos(angle) * 0.65;
    leg.rotation.x = Math.sin(angle) * 0.65;
    group.add(leg);
  }
  if (crab) {
    [ -1, 1 ].forEach((side) => {
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.38, 8, 6), accent);
      lantern.position.set(side * 1.45, 0.35, -0.3);
      group.add(lantern);
    });
  }
}

function addPlantWalker(group, rng, body, accent, type) {
  const height = type === "fungal tower walker" ? 4.8 : 3.4;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.72, height, type === "walking coral" ? 5 : 7), body);
  trunk.position.y = height * 0.42;
  group.add(trunk);
  const crownCount = type === "walking coral" ? 8 : intRange(rng, 4, 7);
  for (let i = 0; i < crownCount; i += 1) {
    const angle = (i / crownCount) * Math.PI * 2;
    const crown = new THREE.Mesh(
      type === "fungal tower walker" ? new THREE.SphereGeometry(0.75, 9, 6) : new THREE.ConeGeometry(0.34, 2.1, 5),
      accent
    );
    crown.position.set(Math.cos(angle) * 0.65, height * 0.92 + Math.sin(i) * 0.35, Math.sin(angle) * 0.65);
    crown.rotation.z = Math.cos(angle) * 0.85;
    crown.rotation.x = Math.sin(angle) * 0.85;
    group.add(crown);
  }
  for (let i = 0; i < 3; i += 1) {
    const root = new THREE.Mesh(new THREE.ConeGeometry(0.15, 1.8, 5), body);
    const angle = i / 3 * Math.PI * 2;
    root.position.set(Math.cos(angle) * 0.45, -0.65, Math.sin(angle) * 0.45);
    root.rotation.z = Math.cos(angle) * 0.35;
    group.add(root);
  }
}

function addOrb(group, rng, body, accent, magnetic) {
  group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(magnetic ? 0.85 : 1.15, magnetic ? 1 : 2), magnetic ? body : accent));
  const rings = magnetic ? 3 : 1;
  for (let i = 0; i < rings; i += 1) {
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.45 + i * 0.34, 0.045 + i * 0.015, 5, 40),
      new THREE.MeshBasicMaterial({ color: i % 2 ? body.color : accent.color, transparent: true, opacity: 0.72 })
    );
    halo.rotation.set(i * 0.7, i * 0.55, i * 0.4);
    group.add(halo);
  }
}

function addStone(group, rng, body, accent, tortoise) {
  const stone = new THREE.Mesh(tortoise ? new THREE.DodecahedronGeometry(1.35, 0) : new THREE.DodecahedronGeometry(1.2, 0), body);
  stone.scale.set(tortoise ? 1.25 : 1, tortoise ? 0.55 : 0.8, tortoise ? 1.55 : 1);
  group.add(stone);
  const feet = tortoise ? 4 : 2;
  for (let i = 0; i < feet; i += 1) {
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 6), accent);
    foot.position.set((i % 2 ? 1 : -1) * 0.72, -0.72, tortoise ? (i < 2 ? -0.72 : 0.72) : 0);
    group.add(foot);
  }
  if (tortoise) {
    for (let i = 0; i < 5; i += 1) {
      const star = new THREE.Mesh(new THREE.ConeGeometry(0.23, 1.25, 5), accent);
      star.position.set(Math.cos(i * 1.25) * 0.7, 0.85, Math.sin(i * 1.25) * 0.7);
      group.add(star);
    }
  }
}

function addGlider(group, rng, body, accent, type) {
  const core = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, type === "manta glider" ? 2.2 : 1.5, 5, 9), body);
  core.rotation.z = Math.PI / 2;
  group.add(core);
  [ -1, 1 ].forEach((side) => {
    const geometry = type === "rooted sky kite"
      ? new THREE.ConeGeometry(1.5, 3.4, 3)
      : new THREE.CircleGeometry(type === "manta glider" ? 1.75 : 1.25, type === "manta glider" ? 18 : 12);
    const wing = new THREE.Mesh(geometry, accent);
    wing.scale.set(type === "manta glider" ? 1.6 : 1.2, type === "manta glider" ? 0.58 : 0.45, 1);
    wing.position.x = side * (type === "manta glider" ? 1.6 : 1.2);
    wing.rotation.y = side * 0.45;
    if (type === "rooted sky kite") wing.rotation.z = side * Math.PI / 2;
    group.add(wing);
  });
  if (type === "rooted sky kite") {
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.12, 4.5, 5), body);
    tail.position.y = -2.2;
    group.add(tail);
  }
}

function addRibbon(group, rng, body, accent, feathered) {
  const points = [];
  for (let i = 0; i < 9; i += 1) points.push(new THREE.Vector3((i - 4) * 0.72, Math.sin(i * 1.3) * 0.48, Math.cos(i) * 0.42));
  group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 36, 0.31, 8, false), body));
  for (let i = 1; i < points.length; i += feathered ? 1 : 2) {
    const node = new THREE.Mesh(feathered ? new THREE.ConeGeometry(0.22, 1.25, 3) : new THREE.SphereGeometry(0.18, 7, 5), accent);
    node.position.copy(points[i]).add(new THREE.Vector3(0, 0.35, 0));
    node.rotation.z = Math.PI / 2;
    group.add(node);
  }
}

function addGrazer(group, rng, body, accent, antlers) {
  const torso = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 7), body);
  torso.scale.set(1.45, 0.72, 0.9);
  torso.position.y = 1.65;
  group.add(torso);
  const legs = antlers ? 4 : 3;
  for (let i = 0; i < legs; i += 1) {
    const angle = i / legs * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 2.8, 5), accent);
    leg.position.set(Math.cos(angle) * 0.75, 0.25, Math.sin(angle) * 0.55);
    group.add(leg);
  }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.48, 9, 6), accent);
  head.position.set(0, 2.25, -1.15);
  group.add(head);
  if (antlers) {
    [ -1, 1 ].forEach((side) => {
      const antler = new THREE.Mesh(new THREE.ConeGeometry(0.09, 2.3, 5), accent);
      antler.position.set(side * 0.38, 3.25, -1.15);
      antler.rotation.z = side * 0.3;
      group.add(antler);
    });
  }
}

function addSnail(group, rng, body, accent, prism) {
  const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 2.8, 5, 9), body);
  foot.rotation.z = Math.PI / 2;
  foot.position.y = -0.55;
  group.add(foot);
  const shell = new THREE.Mesh(prism ? new THREE.IcosahedronGeometry(1.25, 1) : new THREE.TorusGeometry(0.78, 0.38, 8, 20), accent);
  shell.position.set(0.35, 0.4, 0);
  shell.rotation.y = Math.PI / 2;
  group.add(shell);
  [ -1, 1 ].forEach((side) => {
    const feeler = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 1.25, 5), accent);
    feeler.position.set(-1.3, 0.35, side * 0.25);
    feeler.rotation.z = 0.7;
    group.add(feeler);
  });
}

function addColony(group, rng, body, accent, needles) {
  const count = needles ? intRange(rng, 13, 22) : intRange(rng, 8, 15);
  for (let i = 0; i < count; i += 1) {
    const mote = new THREE.Mesh(
      needles ? new THREE.ConeGeometry(0.08, range(rng, 0.8, 1.8), 4) : new THREE.TetrahedronGeometry(range(rng, 0.16, 0.42)),
      i % 2 ? body : accent
    );
    mote.position.set(range(rng, -1.7, 1.7), range(rng, -1.3, 1.3), range(rng, -1.3, 1.3));
    mote.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    group.add(mote);
  }
}

function addSwimmer(group, rng, body, accent) {
  const torso = new THREE.Mesh(new THREE.SphereGeometry(1.15, 12, 8), body);
  torso.scale.set(1.8, 0.7, 0.72);
  group.add(torso);
  for (let i = 0; i < 6; i += 1) {
    const angle = i / 6 * Math.PI * 2;
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.8, 3), accent);
    fin.position.set(Math.cos(angle) * 0.45, Math.sin(angle) * 0.75, 0);
    fin.rotation.z = -angle + Math.PI / 2;
    group.add(fin);
  }
}

function addBurrowingFlower(group, rng, body, accent) {
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 7), body);
  bulb.position.y = 0.15;
  group.add(bulb);
  const petals = intRange(rng, 6, 10);
  for (let i = 0; i < petals; i += 1) {
    const angle = i / petals * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.8, 4), accent);
    petal.position.set(Math.cos(angle) * 0.75, 0.85, Math.sin(angle) * 0.75);
    petal.rotation.z = Math.cos(angle) * 0.85;
    petal.rotation.x = Math.sin(angle) * 0.85;
    group.add(petal);
  }
}

export function updateCreature(creature, time, delta, playerPosition) {
  const { species, phase, speed, baseY } = creature.userData;
  creature.rotation.y += delta * speed * 0.45;
  const wave = Math.sin(time * speed + phase);

  if (AIRBORNE.has(species.bodyType)) {
    creature.position.y = baseY + 4 + wave * 1.5;
    creature.position.x += Math.cos(time * speed + phase) * delta * 0.42;
    creature.position.z += Math.sin(time * speed * 0.7 + phase) * delta * 0.42;
  } else if (HOPPERS.has(species.bodyType)) {
    creature.position.y = baseY + Math.max(0, Math.sin(time * 2.2 * speed + phase)) * 1.8;
  } else {
    creature.position.y = baseY + Math.sin(time * speed + phase) * 0.18;
  }

  if (playerPosition && creature.position.distanceTo(playerPosition) < 13) {
    const away = creature.position.clone().sub(playerPosition).setY(0);
    if (away.lengthSq() > 0.001) creature.position.addScaledVector(away.normalize(), delta * 2);
  }
}

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);
