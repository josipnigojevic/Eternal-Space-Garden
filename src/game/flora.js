import * as THREE from "three";
import { intRange, pick, range, rngFrom } from "../core/random.js";

export const FLORA_ARCHETYPES = [
  "glow reeds",
  "orb tree",
  "canopy tree",
  "crystal cactus",
  "helix spiral",
  "fan coral",
  "umbrella mushrooms",
  "halo flower",
  "needle spires",
  "antler plant",
  "jelly fronds",
  "ribbon grass",
  "pod blossoms",
  "bulb clusters",
  "star fronds",
  "floating leaves"
];

const BIOME_PROFILES = {
  jungle: {
    features: [105, 138],
    groundCover: [3900, 5200],
    clusters: [13, 18],
    glowDots: [90, 145],
    showcase: 22,
    weights: ["canopy tree", "canopy tree", "canopy tree", "orb tree", "canopy tree", "umbrella mushrooms", "halo flower", "antler plant", "ribbon grass", "pod blossoms", "bulb clusters", "star fronds", "floating leaves", "helix spiral"]
  },
  ocean: {
    features: [52, 72],
    groundCover: [520, 820],
    clusters: [8, 12],
    glowDots: [60, 100],
    showcase: 14,
    weights: ["fan coral", "jelly fronds", "ribbon grass", "glow reeds", "umbrella mushrooms", "floating leaves", "star fronds", "bulb clusters"]
  },
  crystal: {
    features: [44, 62],
    groundCover: [360, 620],
    clusters: [7, 10],
    glowDots: [65, 105],
    showcase: 11,
    weights: ["crystal cactus", "needle spires", "halo flower", "helix spiral", "bulb clusters", "star fronds", "glow reeds"]
  },
  toxic: {
    features: [62, 84],
    groundCover: [2500, 3600],
    clusters: [8, 12],
    glowDots: [80, 125],
    showcase: 15,
    weights: ["glow reeds", "jelly fronds", "orb tree", "halo flower", "bulb clusters", "pod blossoms", "floating leaves", "ribbon grass", "helix spiral"]
  },
  lush: {
    features: [92, 124],
    groundCover: [3600, 4800],
    clusters: [10, 14],
    glowDots: [75, 115],
    showcase: 18,
    weights: FLORA_ARCHETYPES
  },
  desert: {
    features: [20, 34],
    groundCover: [70, 130],
    clusters: [3, 5],
    glowDots: [8, 20],
    showcase: 3,
    weights: ["crystal cactus", "needle spires", "antler plant", "pod blossoms", "bulb clusters", "helix spiral"]
  },
  rocky: {
    features: [24, 40],
    groundCover: [90, 170],
    clusters: [4, 6],
    glowDots: [10, 24],
    showcase: 4,
    weights: ["needle spires", "crystal cactus", "antler plant", "bulb clusters", "star fronds", "glow reeds"]
  },
  ice: {
    features: [22, 36],
    groundCover: [80, 155],
    clusters: [3, 6],
    glowDots: [20, 42],
    showcase: 4,
    weights: ["crystal cactus", "needle spires", "glow reeds", "halo flower", "fan coral", "helix spiral"]
  },
  barren: {
    features: [8, 15],
    groundCover: [12, 28],
    clusters: [2, 4],
    glowDots: [4, 12],
    showcase: 2,
    weights: ["needle spires", "crystal cactus", "bulb clusters"]
  },
  gas: {
    features: [0, 0],
    groundCover: [0, 0],
    clusters: [0, 0],
    glowDots: [0, 0],
    showcase: 0,
    weights: []
  }
};

const NAME_PREFIXES = [
  "Aurora", "Velvet", "Moonlit", "Prismatic", "Whispering", "Opaline", "Astral", "Tidal",
  "Luminous", "Dreaming", "Amber", "Celadon", "Violet", "Silver", "Echoing", "Gossamer",
  "Singing", "Radiant", "Nightglass", "Solar", "Mirage", "Halo", "Frost", "Ember"
];
const NAME_SUFFIXES = [
  "Bloom", "Crown", "Garden", "Frond", "Choir", "Lantern", "Spire", "Reed",
  "Coral", "Veil", "Bough", "Lattice", "Orchid", "Thicket", "Bell", "Plume",
  "Fan", "Spiral", "Pod", "Star", "Canopy", "Tendril", "Pearl", "Branch"
];
const ECOLOGICAL_ROLES = [
  "stores atmospheric charge for the surrounding root network",
  "filters mineral dust into edible crystal sugars",
  "anchors loose soil with a web of translucent roots",
  "releases warm spores when the local moon rises",
  "guides migrating lifeforms with polarized light",
  "condenses airborne moisture into glowing droplets",
  "turns geothermal vibration into slow pulses of light",
  "shelters microscopic grazers beneath its luminous canopy",
  "absorbs harmful radiation and re-emits it as harmless color",
  "synchronizes its growth with nearby magnetic storms",
  "exchanges nutrients through an underground fungal lattice",
  "marks seasonal water paths with bioluminescent pollen"
];
const SCAN_DETAILS = [
  "Its glow strengthens when approached but produces no measurable heat.",
  "Each branch follows a different mathematical sequence.",
  "The specimen appears dormant until exposed to music.",
  "Fine motes drift around it in a stable miniature weather system.",
  "Its outer tissue is soft, while the interior rings like glass.",
  "The organism slowly rotates to face the brightest star.",
  "Its root tips rearrange nearby stones into protective circles.",
  "Pigments migrate through the structure in visible tidal waves.",
  "The oldest growth rings contain traces of ancient atmospheric chemistry.",
  "It shares electrical impulses with every similar plant in the valley.",
  "Tiny lights along its surface blink in repeating prime-number patterns.",
  "The local soil is measurably cooler beneath its canopy."
];
const RARITIES = ["common", "common", "uncommon", "uncommon", "rare", "mythic"];

export function createFloraField({
  planet,
  heightAt,
  surfaceSize = 2200,
  exclusionZones = [],
  wind,
  fieldKey = "primary",
  featureScale = 1,
  groundCoverScale = 1,
  glowScale = 1,
  showcaseCount,
  placementFilter
}) {
  const rng = rngFrom(planet.seed, "flora-field-v3", fieldKey);
  const profile = BIOME_PROFILES[planet.type] || BIOME_PROFILES.rocky;
  const root = new THREE.Group();
  root.name = `${planet.name} flora field`;
  const resources = createResources(planet, wind);
  const scannables = [];
  const obstacles = [];
  const animated = [];
  const batches = new Map();
  const archetypeCounts = {};
  const clusterCount = scaledRange(profile.clusters, Math.max(0.22, Math.sqrt(featureScale)));
  const clusterCenters = createClusterCenters(rng, clusterCount, surfaceSize, heightAt, exclusionZones, placementFilter);
  const featureRange = scaledRange(profile.features, featureScale);
  const featureCount = intRange(rng, featureRange[0], featureRange[1]);
  const localShowcaseCount = showcaseCount ?? Math.min(featureCount, Math.round(profile.showcase * featureScale));
  let placedFeatureCount = 0;

  for (let index = 0; index < featureCount; index += 1) {
    const placement = featurePlacement(
      rng,
      index,
      localShowcaseCount,
      clusterCenters,
      surfaceSize,
      heightAt,
      exclusionZones,
      placementFilter
    );
    if (!placement) continue;
    const archetype = index < localShowcaseCount ? profile.weights[index % profile.weights.length] : pick(rng, profile.weights);
    const specimenRng = rngFrom(planet.seed, "flora-specimen", index, archetype);
    archetypeCounts[archetype] = (archetypeCounts[archetype] || 0) + 1;
    const specimen = createFloraSpecimen(archetype, specimenRng, resources);
    specimen.group.position.set(placement.x, placement.y, placement.z);
    specimen.group.rotation.y = specimenRng() * Math.PI * 2;
    specimen.group.userData.baseRotation = specimen.group.rotation.y;
    const scale = range(specimenRng, specimen.minScale, specimen.maxScale) * (index === 0 ? 1.15 : 1);
    specimen.group.scale.setScalar(scale);
    specimen.group.userData.flora = generateFloraData(planet, archetype, specimenRng, specimen, scale, index, fieldKey);
    placedFeatureCount += 1;

    const isScannable = index === 0 || index % Math.max(5, Math.floor(featureCount / 8)) === 0;
    if (specimen.animated || isScannable) {
      root.add(specimen.group);
    } else {
      batchSpecimen(specimen.group, batches);
    }
    if (specimen.animated) animated.push(specimen.group);
    if (specimen.collisionRadius > 0) {
      if (!specimen.group.parent) root.add(specimen.group);
      obstacles.push({
        object: specimen.group,
        radius: specimen.collisionRadius * scale
      });
    }
    if (isScannable) {
      scannables.push(specimen.group);
    }
  }

  const batchCount = flushBatches(root, batches);
  const groundCoverRange = scaledRange(profile.groundCover, groundCoverScale);
  const glowRange = scaledRange(profile.glowDots, glowScale);
  const groundCoverCount = addGroundCover(
    root,
    rng,
    groundCoverRange,
    resources,
    clusterCenters,
    heightAt,
    surfaceSize,
    exclusionZones
  );
  addBioluminescentDots(root, rng, glowRange, resources, clusterCenters, heightAt, surfaceSize, exclusionZones);

  return {
    root,
    scannables,
    obstacles,
    animated,
    windUniforms: resources.windUniforms,
    stats: {
      profile: planet.type,
      featureCount: placedFeatureCount,
      groundCover: groundCoverCount,
      archetypes: profile.weights,
      archetypeCounts,
      batches: batchCount
    }
  };
}

export function updateFloraField(animated, time, wind, windUniforms) {
  if (windUniforms && wind) {
    windUniforms.time.value = time;
    windUniforms.direction.value.copy(wind.direction);
    windUniforms.strength.value = wind.strength;
    windUniforms.gust.value = wind.gust;
  }
  for (const plant of animated) {
    const { animationKind, phase = 0, baseRotation = 0 } = plant.userData;
    const sway = wind?.strength || 0.35;
    if (animationKind === "float") {
      plant.rotation.y = baseRotation + Math.sin(time * (0.16 + sway * 0.08) + phase) * (0.07 + sway * 0.08);
      for (const child of plant.children) {
        if (child.userData.floatBaseY !== undefined) {
          child.position.y = child.userData.floatBaseY + Math.sin(time * child.userData.floatSpeed + child.userData.floatPhase) * child.userData.floatAmount * (0.8 + sway * 0.35);
        }
      }
    } else if (animationKind === "spiral") {
      plant.rotation.y = baseRotation + Math.sin(time * (0.18 + sway * 0.08) + phase) * (0.08 + sway * 0.08);
    } else {
      plant.rotation.z = Math.sin(time * (0.22 + sway * 0.14) + phase) * (0.008 + sway * 0.018);
    }
  }
}

function createResources(planet, wind) {
  const geometries = {
    stem: new THREE.CylinderGeometry(0.12, 0.18, 1, 6),
    branch: new THREE.CylinderGeometry(0.075, 0.11, 1, 6),
    bulb: new THREE.SphereGeometry(0.5, 9, 7),
    tinyBulb: new THREE.SphereGeometry(0.13, 7, 5),
    crystal: new THREE.ConeGeometry(0.42, 2.4, 5),
    petal: new THREE.ConeGeometry(0.34, 1.5, 5),
    leaf: new THREE.SphereGeometry(0.55, 8, 5),
    cap: new THREE.SphereGeometry(1, 12, 7, 0, Math.PI * 2, 0, Math.PI * 0.5),
    halo: new THREE.TorusGeometry(1, 0.055, 5, 30),
    fan: new THREE.CircleGeometry(1, 12, 0, Math.PI),
    blade: new THREE.ConeGeometry(0.1, 1.8, 3),
    tendril: createTendrilGeometry(),
    ribbon: createRibbonGeometry(),
    helix: createHelixGeometry()
  };

  const base = new THREE.Color(planet.colors[0]);
  const accent = new THREE.Color(planet.colors[2]);
  const atmosphere = new THREE.Color(planet.atmosphere);
  const shiftedA = shiftedPastel(base, 0.19, 0.56);
  const shiftedB = shiftedPastel(accent, -0.16, 0.63);
  const warmGlow = shiftedPastel(atmosphere, 0.11, 0.72);
  const stemColor = base.clone().lerp(new THREE.Color("#173f4a"), 0.62);
  const grassColor = planet.type === "jungle" || planet.type === "lush"
    ? base.clone().lerp(new THREE.Color("#55b96b"), 0.62)
    : planet.type === "toxic"
      ? base.clone().lerp(new THREE.Color("#78d94f"), 0.58)
      : shiftedA.clone().multiplyScalar(0.82);

  const windUniforms = {
    time: { value: 0 },
    direction: { value: wind?.direction.clone() || new THREE.Vector2(1, 0) },
    strength: { value: wind?.strength || 0.4 },
    gust: { value: wind?.gust || 0.4 },
    speed: { value: wind?.speed || 0.5 }
  };
  const standard = (color, emissive, intensity, roughness = 0.58, metalness = 0.03, windResponse = 0.7) => {
    const material = new THREE.MeshStandardMaterial({
      color,
      emissive,
      emissiveIntensity: intensity,
      roughness,
      metalness,
      side: THREE.DoubleSide
    });
    installWindShader(material, windUniforms, windResponse);
    return material;
  };

  const materials = {
    stem: standard(stemColor, atmosphere, 0.08, 0.76, 0.03, 0.42),
    grass: standard(grassColor, shiftedB, 0.08, 0.76, 0.01, 1.38),
    leafA: standard(shiftedA, shiftedB, 0.14, 0.62, 0.03, 1.15),
    leafB: standard(shiftedB, shiftedA, 0.18, 0.55, 0.03, 1.3),
    petal: standard(accent.clone().lerp(shiftedB, 0.55), warmGlow, 0.26, 0.38, 0.03, 0.95),
    crystal: standard(atmosphere.clone().lerp(accent, 0.35), shiftedB, 0.48, 0.18, 0.34, 0.1),
    glow: standard(warmGlow, warmGlow, 0.68, 0.22, 0.03, 0.72),
    softGlow: standard(shiftedA.clone().lerp(warmGlow, 0.45), warmGlow, 0.32, 0.36, 0.03, 0.86),
    dark: standard(stemColor.clone().multiplyScalar(0.45), atmosphere, 0.04, 0.86, 0.03, 0.05)
  };
  return { geometries, materials, windUniforms };
}

function installWindShader(material, uniforms, response) {
  material.userData.windResponse = response;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.windTime = uniforms.time;
    shader.uniforms.windDirection = uniforms.direction;
    shader.uniforms.windStrength = uniforms.strength;
    shader.uniforms.windGust = uniforms.gust;
    shader.uniforms.windSpeed = uniforms.speed;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      `#include <common>
      uniform float windTime;
      uniform vec2 windDirection;
      uniform float windStrength;
      uniform float windGust;
      uniform float windSpeed;`
    );
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      vec2 windWorld = (modelMatrix * vec4(position, 1.0)).xz;
      #ifdef USE_INSTANCING
        windWorld += instanceMatrix[3].xz;
      #endif
      float windHeight = clamp(position.y + .8, 0.0, 2.4);
      float windPhase = dot(windWorld, vec2(.017, .013)) + windTime * (.65 + windSpeed);
      float windWave = sin(windPhase) + sin(windPhase * 1.87 + 1.6) * .32;
      float windBend = windStrength * ${response.toFixed(3)} * windHeight * (.12 + windGust * .12);
      transformed.x += windDirection.x * windWave * windBend;
      transformed.z += windDirection.y * windWave * windBend;`
    );
  };
  material.customProgramCacheKey = () => `flora-wind-${response.toFixed(3)}`;
}

function shiftedPastel(color, hueShift, lightness) {
  const result = color.clone();
  const hsl = {};
  result.getHSL(hsl);
  result.setHSL((hsl.h + hueShift + 1) % 1, Math.max(0.55, hsl.s), lightness);
  return result;
}

function scaledRange(source, scale) {
  if (scale <= 0) return [0, 0];
  return [
    Math.max(0, Math.round(source[0] * scale)),
    Math.max(0, Math.round(source[1] * scale))
  ];
}

function createClusterCenters(rng, clusterRange, surfaceSize, heightAt, exclusionZones, placementFilter) {
  const count = intRange(rng, clusterRange[0], clusterRange[1]);
  const centers = [];
  for (let i = 0; i < count; i += 1) {
    const nearby = i < Math.min(3, count);
    const angle = nearby ? range(rng, -1.05, 1.05) : rng() * Math.PI * 2;
    const radius = nearby ? range(rng, 42, 125) : range(rng, surfaceSize * 0.12, surfaceSize * 0.43);
    const x = nearby ? Math.sin(angle) * radius : Math.cos(angle) * radius;
    const z = nearby ? Math.cos(angle) * radius : Math.sin(angle) * radius;
    if (insideExclusionZone(x, z, exclusionZones, 18)) continue;
    const y = heightAt(x, z);
    if (placementFilter && !placementFilter(x, z, y)) continue;
    centers.push({
      x,
      z,
      y,
      radius: nearby ? range(rng, 24, 58) : range(rng, 34, 95)
    });
  }
  return centers;
}

function featurePlacement(rng, index, showcaseCount, centers, surfaceSize, heightAt, exclusionZones, placementFilter) {
  if (!centers.length) return null;
  let x;
  let z;
  if (index < showcaseCount) {
    const t = showcaseCount <= 1 ? 0.5 : index / (showcaseCount - 1);
    const angle = THREE.MathUtils.lerp(-1.0, 1.0, t) + range(rng, -0.12, 0.12);
    const radius = 27 + (index % 4) * 15 + range(rng, -3, 5);
    x = Math.sin(angle) * radius;
    z = Math.cos(angle) * radius;
  } else {
    const center = pick(rng, centers);
    const angle = rng() * Math.PI * 2;
    const radius = Math.sqrt(rng()) * center.radius;
    x = center.x + Math.cos(angle) * radius;
    z = center.z + Math.sin(angle) * radius;
  }
  const limit = surfaceSize * 0.46;
  x = THREE.MathUtils.clamp(x, -limit, limit);
  z = THREE.MathUtils.clamp(z, -limit, limit);
  if (Math.hypot(x, z) < 17) return null;
  if (insideExclusionZone(x, z, exclusionZones, 4)) return null;
  const y = heightAt(x, z);
  if (placementFilter && !placementFilter(x, z, y)) return null;
  const slope = Math.max(
    Math.abs(heightAt(x + 2.5, z) - y),
    Math.abs(heightAt(x, z + 2.5) - y)
  );
  return slope > 5.5 ? null : { x, y, z };
}

function createFloraSpecimen(archetype, rng, resources) {
  const group = new THREE.Group();
  const context = { group, rng, ...resources };
  const builders = {
    "glow reeds": buildGlowReeds,
    "orb tree": buildOrbTree,
    "canopy tree": buildCanopyTree,
    "crystal cactus": buildCrystalCactus,
    "helix spiral": buildHelixSpiral,
    "fan coral": buildFanCoral,
    "umbrella mushrooms": buildUmbrellaMushrooms,
    "halo flower": buildHaloFlower,
    "needle spires": buildNeedleSpires,
    "antler plant": buildAntlerPlant,
    "jelly fronds": buildJellyFronds,
    "ribbon grass": buildRibbonGrass,
    "pod blossoms": buildPodBlossoms,
    "bulb clusters": buildBulbClusters,
    "star fronds": buildStarFronds,
    "floating leaves": buildFloatingLeaves
  };
  const meta = builders[archetype](context);
  group.userData.phase = rng() * Math.PI * 2;
  group.userData.baseRotation = group.rotation.y;
  group.userData.animationKind = meta.animationKind || "sway";
  return {
    group,
    minScale: meta.minScale || 0.72,
    maxScale: meta.maxScale || 1.65,
    collisionRadius: meta.collisionRadius ?? 1.2,
    estimatedHeight: meta.estimatedHeight || 6,
    animated: meta.animated === true
  };
}

function buildCanopyTree({ group, rng, geometries, materials }) {
  const height = range(rng, 17, 34);
  const trunkWidth = range(rng, 4.6, 7.8);
  addScaled(
    group,
    geometries.stem,
    materials.stem,
    [0, height / 2, 0],
    [trunkWidth, height, trunkWidth],
    [range(rng, -0.025, 0.025), rng() * Math.PI, range(rng, -0.05, 0.05)]
  );
  const crownCount = intRange(rng, 4, 7);
  for (let index = 0; index < crownCount; index += 1) {
    const angle = index / crownCount * Math.PI * 2 + range(rng, -0.32, 0.32);
    const start = new THREE.Vector3(0, height * range(rng, 0.52, 0.76), 0);
    const reach = range(rng, 4.8, 9.8);
    const end = new THREE.Vector3(
      Math.cos(angle) * reach,
      height * range(rng, 0.72, 1.02),
      Math.sin(angle) * reach
    );
    addBranch(group, geometries.branch, materials.stem, start, end, range(rng, 2.8, 4.7));
    const canopyMaterial = index % 3 === 0 ? materials.softGlow : index % 2 ? materials.leafA : materials.leafB;
    const canopy = addScaled(
      group,
      geometries.bulb,
      canopyMaterial,
      [end.x, end.y + range(rng, 0.3, 1.6), end.z],
      [range(rng, 3.4, 6.4), range(rng, 1.8, 4.1), range(rng, 3.4, 6.4)]
    );
    canopy.rotation.y = rng() * Math.PI;
    if (index % 2 === 0) {
      addScaled(
        group,
        geometries.halo,
        materials.glow,
        [end.x, end.y + range(rng, 1, 3), end.z],
        [range(rng, 1.1, 2.1), range(rng, 1.1, 2.1), range(rng, 1.1, 2.1)],
        [Math.PI / 2 + range(rng, -0.25, 0.25), 0, 0]
      );
    }
  }
  return {
    collisionRadius: range(rng, 1.4, 2.4),
    estimatedHeight: height + 5,
    minScale: 0.78,
    maxScale: 1.38
  };
}

function buildGlowReeds({ group, rng, geometries, materials }) {
  const count = intRange(rng, 5, 10);
  for (let i = 0; i < count; i += 1) {
    const height = range(rng, 3.6, 8.5);
    const x = range(rng, -1.5, 1.5);
    const z = range(rng, -1.1, 1.1);
    addScaled(group, geometries.stem, materials.stem, [x, height / 2, z], [range(rng, 0.65, 1.15), height, range(rng, 0.65, 1.15)], [0, 0, range(rng, -0.13, 0.13)]);
    addScaled(group, geometries.bulb, materials.glow, [x, height + 0.28, z], [0.34, range(rng, 0.7, 1.25), 0.34]);
  }
  addPebbleBase(group, rng, geometries, materials);
  return { collisionRadius: 0, estimatedHeight: 8.8, minScale: 0.65, maxScale: 1.45 };
}

function buildOrbTree({ group, rng, geometries, materials }) {
  const height = range(rng, 4.2, 7.8);
  addScaled(group, geometries.stem, materials.stem, [0, height / 2, 0], [1.9, height, 1.9]);
  const branchCount = intRange(rng, 4, 7);
  for (let i = 0; i < branchCount; i += 1) {
    const angle = i / branchCount * Math.PI * 2 + range(rng, -0.3, 0.3);
    const start = new THREE.Vector3(0, height * range(rng, 0.45, 0.78), 0);
    const end = new THREE.Vector3(Math.cos(angle) * range(rng, 1.4, 3.1), height * range(rng, 0.72, 1.05), Math.sin(angle) * range(rng, 1.4, 3.1));
    addBranch(group, geometries.branch, materials.stem, start, end, range(rng, 1.2, 1.9));
    addScaled(group, geometries.bulb, i % 3 === 0 ? materials.glow : materials.softGlow, [end.x, end.y, end.z], [range(rng, 0.8, 1.5), range(rng, 0.8, 1.5), range(rng, 0.8, 1.5)]);
  }
  return { collisionRadius: 1.35, estimatedHeight: height + 1.3, minScale: 0.78, maxScale: 1.5 };
}

function buildCrystalCactus({ group, rng, geometries, materials }) {
  const count = intRange(rng, 4, 8);
  for (let i = 0; i < count; i += 1) {
    const height = range(rng, 3.2, i === 0 ? 9.2 : 6.7);
    const x = i === 0 ? 0 : range(rng, -1.8, 1.8);
    const z = i === 0 ? 0 : range(rng, -1.5, 1.5);
    addScaled(group, geometries.crystal, materials.crystal, [x, height / 2, z], [range(rng, 0.65, 1.35), height / 2.4, range(rng, 0.65, 1.35)], [0, range(rng, 0, Math.PI), range(rng, -0.22, 0.22)]);
    if (i > 0 && rng() > 0.42) addScaled(group, geometries.bulb, materials.petal, [x, height + 0.1, z], [0.32, 0.48, 0.32]);
  }
  addPebbleBase(group, rng, geometries, materials);
  return { collisionRadius: 1.45, estimatedHeight: 9, minScale: 0.72, maxScale: 1.55 };
}

function buildHelixSpiral({ group, rng, geometries, materials }) {
  const helix = addScaled(group, geometries.helix, materials.petal, [0, 0.15, 0], [range(rng, 0.8, 1.4), range(rng, 0.9, 1.45), range(rng, 0.8, 1.4)]);
  helix.rotation.y = rng() * Math.PI * 2;
  const lights = intRange(rng, 4, 8);
  for (let i = 0; i < lights; i += 1) {
    const t = i / Math.max(1, lights - 1);
    const angle = t * Math.PI * 5.5;
    const radius = 1.15 * (1 - t * 0.38);
    addScaled(group, geometries.tinyBulb, materials.glow, [Math.cos(angle) * radius, 0.7 + t * 7.2, Math.sin(angle) * radius], [1, 1, 1]);
  }
  addPebbleBase(group, rng, geometries, materials);
  return { collisionRadius: 0.9, estimatedHeight: 8, minScale: 0.72, maxScale: 1.45, animationKind: "spiral" };
}

function buildFanCoral({ group, rng, geometries, materials }) {
  const fans = intRange(rng, 2, 5);
  for (let i = 0; i < fans; i += 1) {
    const width = range(rng, 1.8, 3.7);
    const height = range(rng, 3, 6.5);
    const fan = addScaled(group, geometries.fan, i % 2 ? materials.petal : materials.leafB, [range(rng, -1.5, 1.5), height * 0.47, range(rng, -0.35, 0.35)], [width, height, 0.6], [0, range(rng, -0.4, 0.4), range(rng, -0.18, 0.18)]);
    fan.rotation.x = -0.12;
    const rays = intRange(rng, 3, 6);
    for (let ray = 0; ray < rays; ray += 1) {
      const start = new THREE.Vector3(fan.position.x, 0.08, fan.position.z + 0.04);
      const spread = (ray / Math.max(1, rays - 1) - 0.5) * width * 1.55;
      const end = new THREE.Vector3(fan.position.x + spread, height * range(rng, 0.72, 1.0), fan.position.z + 0.12);
      addBranch(group, geometries.branch, materials.softGlow, start, end, 0.34);
      addScaled(group, geometries.tinyBulb, materials.glow, [end.x, end.y, end.z], [0.65, 0.65, 0.65]);
    }
  }
  return { collisionRadius: 0.75, estimatedHeight: 6.5, minScale: 0.72, maxScale: 1.35 };
}

function buildUmbrellaMushrooms({ group, rng, geometries, materials }) {
  const count = intRange(rng, 2, 5);
  for (let i = 0; i < count; i += 1) {
    const height = range(rng, 2.4, i === 0 ? 7 : 5);
    const x = i === 0 ? 0 : range(rng, -2.3, 2.3);
    const z = range(rng, -1.2, 1.2);
    addScaled(group, geometries.stem, materials.stem, [x, height / 2, z], [range(rng, 1.0, 1.6), height, range(rng, 1.0, 1.6)], [0, 0, range(rng, -0.08, 0.08)]);
    addScaled(group, geometries.cap, i % 2 ? materials.leafA : materials.softGlow, [x, height, z], [range(rng, 1.35, 2.3), range(rng, 0.55, 0.9), range(rng, 1.35, 2.3)]);
    for (let dot = 0; dot < 4; dot += 1) {
      const angle = dot / 4 * Math.PI * 2;
      addScaled(group, geometries.tinyBulb, materials.glow, [x + Math.cos(angle) * 1.15, height - 0.05, z + Math.sin(angle) * 1.15], [0.45, 0.45, 0.45]);
    }
  }
  return { collisionRadius: 1.1, estimatedHeight: 7, minScale: 0.68, maxScale: 1.38 };
}

function buildHaloFlower({ group, rng, geometries, materials }) {
  const height = range(rng, 3.6, 6.2);
  addScaled(group, geometries.stem, materials.stem, [0, height / 2, 0], [1.15, height, 1.15]);
  const petals = intRange(rng, 5, 8);
  for (let i = 0; i < petals; i += 1) {
    const angle = i / petals * Math.PI * 2;
    addScaled(group, geometries.petal, i % 2 ? materials.petal : materials.leafB, [Math.cos(angle) * 0.62, height - 0.22, Math.sin(angle) * 0.62], [0.82, 1.15, 0.82], [Math.sin(angle) * 0.65, 0, -Math.cos(angle) * 0.65]);
  }
  addScaled(group, geometries.bulb, materials.softGlow, [0, height + 0.15, 0], [0.68, 0.68, 0.68]);
  const rings = intRange(rng, 1, 3);
  for (let i = 0; i < rings; i += 1) {
    const halo = addScaled(group, geometries.halo, materials.glow, [0, height + 1.1 + i * 0.28, 0], [1.2 + i * 0.45, 1.2 + i * 0.45, 1.2 + i * 0.45]);
    halo.rotation.x = Math.PI / 2 + range(rng, -0.15, 0.15);
  }
  return { collisionRadius: 0.55, estimatedHeight: height + 1.8, minScale: 0.72, maxScale: 1.4, animationKind: "spiral" };
}

function buildNeedleSpires({ group, rng, geometries, materials }) {
  const count = intRange(rng, 4, 10);
  for (let i = 0; i < count; i += 1) {
    const height = range(rng, 2.2, i === 0 ? 8.8 : 6.2);
    addScaled(group, geometries.crystal, i % 3 === 0 ? materials.glow : materials.crystal, [range(rng, -1.8, 1.8), height / 2, range(rng, -1.25, 1.25)], [range(rng, 0.28, 0.58), height / 2.4, range(rng, 0.28, 0.58)], [0, rng() * Math.PI, range(rng, -0.12, 0.12)]);
  }
  addPebbleBase(group, rng, geometries, materials);
  return { collisionRadius: 1.15, estimatedHeight: 8.8, minScale: 0.66, maxScale: 1.45 };
}

function buildAntlerPlant({ group, rng, geometries, materials }) {
  const height = range(rng, 4.8, 8);
  addScaled(group, geometries.stem, materials.stem, [0, height * 0.34, 0], [1.65, height * 0.68, 1.65]);
  const tips = [];
  const first = [
    new THREE.Vector3(-1.2, height * 0.63, 0),
    new THREE.Vector3(1.2, height * 0.63, 0)
  ];
  first.forEach((end) => {
    addBranch(group, geometries.branch, materials.stem, new THREE.Vector3(0, height * 0.45, 0), end, 1.7);
    tips.push(end);
  });
  for (const tip of [...tips]) {
    [ -1, 1 ].forEach((side) => {
      const end = tip.clone().add(new THREE.Vector3(side * range(rng, 0.65, 1.35), range(rng, 1.4, 2.6), range(rng, -0.35, 0.35)));
      addBranch(group, geometries.branch, materials.stem, tip, end, 1.05);
      addScaled(group, geometries.tinyBulb, materials.glow, [end.x, end.y, end.z], [0.9, 0.9, 0.9]);
    });
  }
  return { collisionRadius: 1.05, estimatedHeight: height + 2, minScale: 0.72, maxScale: 1.45 };
}

function buildJellyFronds({ group, rng, geometries, materials }) {
  const count = intRange(rng, 1, 3);
  for (let i = 0; i < count; i += 1) {
    const height = range(rng, 3.7, 7.5);
    const x = range(rng, -1.6, 1.6);
    const z = range(rng, -0.8, 0.8);
    addScaled(group, geometries.stem, materials.stem, [x, height * 0.42, z], [0.72, height * 0.84, 0.72]);
    addScaled(group, geometries.cap, materials.softGlow, [x, height, z], [range(rng, 1.05, 1.7), 0.75, range(rng, 1.05, 1.7)]);
    for (let tendril = 0; tendril < intRange(rng, 3, 6); tendril += 1) {
      const mesh = addScaled(group, geometries.tendril, tendril % 2 ? materials.petal : materials.glow, [x + (tendril - 2) * 0.23, height - 2.8, z], [0.72, range(rng, 0.7, 1.25), 0.72], [0, rng() * Math.PI, 0]);
      mesh.userData.floatBaseY = mesh.position.y;
    }
  }
  return { collisionRadius: 0.45, estimatedHeight: 7.5, minScale: 0.68, maxScale: 1.35 };
}

function buildRibbonGrass({ group, rng, geometries, materials }) {
  const count = intRange(rng, 7, 14);
  for (let i = 0; i < count; i += 1) {
    addScaled(group, geometries.ribbon, i % 3 === 0 ? materials.petal : i % 2 ? materials.leafA : materials.leafB, [range(rng, -1.8, 1.8), 0, range(rng, -1, 1)], [range(rng, 0.55, 1.0), range(rng, 0.65, 1.45), range(rng, 0.55, 1.0)], [0, rng() * Math.PI * 2, range(rng, -0.12, 0.12)]);
    if (rng() > 0.55) addScaled(group, geometries.tinyBulb, materials.glow, [range(rng, -1.4, 1.4), range(rng, 3, 6.4), range(rng, -0.7, 0.7)], [0.7, 0.7, 0.7]);
  }
  return { collisionRadius: 0, estimatedHeight: 6.4, minScale: 0.62, maxScale: 1.32 };
}

function buildPodBlossoms({ group, rng, geometries, materials }) {
  const count = intRange(rng, 2, 5);
  for (let i = 0; i < count; i += 1) {
    const height = range(rng, 2.8, 7);
    const x = range(rng, -1.45, 1.45);
    const z = range(rng, -0.75, 0.75);
    addScaled(group, geometries.stem, materials.stem, [x, height / 2, z], [0.7, height, 0.7], [0, 0, range(rng, -0.2, 0.2)]);
    addScaled(group, geometries.bulb, i % 2 ? materials.petal : materials.softGlow, [x, height + 0.35, z], [range(rng, 0.58, 0.95), range(rng, 1.1, 1.75), range(rng, 0.58, 0.95)]);
    for (let petal = 0; petal < 3; petal += 1) {
      const angle = petal / 3 * Math.PI * 2;
      addScaled(group, geometries.petal, materials.leafB, [x + Math.cos(angle) * 0.52, height - 0.45, z + Math.sin(angle) * 0.52], [0.38, 0.65, 0.38], [Math.sin(angle) * 0.7, 0, -Math.cos(angle) * 0.7]);
    }
  }
  return { collisionRadius: 0.35, estimatedHeight: 7.5, minScale: 0.68, maxScale: 1.4 };
}

function buildBulbClusters({ group, rng, geometries, materials }) {
  const count = intRange(rng, 5, 10);
  for (let i = 0; i < count; i += 1) {
    const height = range(rng, 2.1, 6.4);
    const angle = rng() * Math.PI * 2;
    const radius = range(rng, 0.2, 1.55);
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    addScaled(group, geometries.stem, materials.stem, [x, height / 2, z], [0.55, height, 0.55], [0, 0, Math.cos(angle) * 0.12]);
    addScaled(group, geometries.bulb, i % 3 === 0 ? materials.glow : materials.softGlow, [x, height + 0.25, z], [range(rng, 0.38, 0.65), range(rng, 0.65, 1.1), range(rng, 0.38, 0.65)]);
  }
  return { collisionRadius: 0, estimatedHeight: 6.8, minScale: 0.65, maxScale: 1.38 };
}

function buildStarFronds({ group, rng, geometries, materials }) {
  const count = intRange(rng, 2, 4);
  for (let i = 0; i < count; i += 1) {
    const height = range(rng, 3.2, 7.2);
    const x = range(rng, -1.35, 1.35);
    const z = range(rng, -0.65, 0.65);
    addScaled(group, geometries.stem, materials.stem, [x, height / 2, z], [0.72, height, 0.72]);
    const petals = intRange(rng, 7, 11);
    for (let petal = 0; petal < petals; petal += 1) {
      const angle = petal / petals * Math.PI * 2;
      addScaled(group, geometries.petal, petal % 2 ? materials.leafA : materials.petal, [x + Math.cos(angle) * 0.65, height + Math.sin(angle) * 0.65, z], [0.42, range(rng, 0.85, 1.35), 0.42], [0, 0, -angle + Math.PI / 2]);
    }
    addScaled(group, geometries.tinyBulb, materials.glow, [x, height, z + 0.12], [1.15, 1.15, 1.15]);
  }
  return { collisionRadius: 0.35, estimatedHeight: 7.5, minScale: 0.68, maxScale: 1.42 };
}

function buildFloatingLeaves({ group, rng, geometries, materials }) {
  const height = range(rng, 3.2, 5.8);
  addScaled(group, geometries.stem, materials.stem, [0, height * 0.4, 0], [0.95, height * 0.8, 0.95]);
  const count = intRange(rng, 5, 9);
  for (let i = 0; i < count; i += 1) {
    const angle = i / count * Math.PI * 2 + range(rng, -0.25, 0.25);
    const radius = range(rng, 1.2, 3.4);
    const leafHeight = height + range(rng, -0.4, 3.1);
    const end = new THREE.Vector3(Math.cos(angle) * radius, leafHeight - 0.45, Math.sin(angle) * radius);
    addBranch(group, geometries.branch, materials.stem, new THREE.Vector3(0, height * 0.55, 0), end, 0.52);
    const leaf = addScaled(group, geometries.leaf, i % 2 ? materials.leafA : materials.leafB, [end.x, leafHeight, end.z], [range(rng, 1.0, 1.85), 0.18, range(rng, 0.65, 1.25)], [0, angle + range(rng, -0.4, 0.4), range(rng, -0.12, 0.12)]);
    leaf.userData.floatBaseY = leaf.position.y;
    leaf.userData.floatPhase = rng() * Math.PI * 2;
    leaf.userData.floatSpeed = range(rng, 0.35, 0.65);
    leaf.userData.floatAmount = range(rng, 0.08, 0.24);
  }
  group.userData.animationKind = "float";
  return { collisionRadius: 0.85, estimatedHeight: height + 3, minScale: 0.72, maxScale: 1.35, animationKind: "float", animated: true };
}

function addGroundCover(root, rng, countRange, resources, centers, heightAt, surfaceSize, exclusionZones) {
  const count = intRange(rng, countRange[0], countRange[1]);
  if (!count) {
    root.add(new THREE.Group());
    return 0;
  }
  const mesh = new THREE.InstancedMesh(resources.geometries.blade, resources.materials.grass, count);
  mesh.name = "instanced alien ground cover";
  mesh.frustumCulled = true;
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const baseColor = resources.materials.grass.color.clone();
  for (let i = 0; i < count; i += 1) {
    const position = groundCoverPlacement(
      rng,
      centers,
      surfaceSize,
      heightAt,
      exclusionZones,
      count > 2000 ? 0.68 : 0.18
    );
    quaternion.setFromEuler(new THREE.Euler(0, rng() * Math.PI * 2, range(rng, -0.18, 0.18)));
    const height = range(rng, 0.65, 2.3);
    scale.set(range(rng, 0.55, 1.3), height, range(rng, 0.55, 1.3));
    matrix.compose(new THREE.Vector3(position.x, position.y + height * 0.9, position.z), quaternion, scale);
    mesh.setMatrixAt(i, matrix);
    mesh.setColorAt(
      i,
      baseColor.clone().offsetHSL(
        range(rng, -0.035, 0.035),
        range(rng, -0.08, 0.08),
        range(rng, -0.08, 0.1)
      )
    );
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  root.add(mesh);
  return count;
}

function addBioluminescentDots(root, rng, countRange, resources, centers, heightAt, surfaceSize, exclusionZones) {
  const count = intRange(rng, countRange[0], countRange[1]);
  if (!count) {
    root.add(new THREE.Group());
    return;
  }
  const mesh = new THREE.InstancedMesh(resources.geometries.tinyBulb, resources.materials.glow, count);
  mesh.name = "instanced bioluminescent ground motes";
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  for (let i = 0; i < count; i += 1) {
    const position = groundCoverPlacement(rng, centers, surfaceSize, heightAt, exclusionZones);
    const size = range(rng, 0.28, 0.75);
    scale.setScalar(size);
    matrix.compose(new THREE.Vector3(position.x, position.y + range(rng, 0.12, 0.8), position.z), quaternion.identity(), scale);
    mesh.setMatrixAt(i, matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  root.add(mesh);
}

function groundCoverPlacement(rng, centers, surfaceSize, heightAt, exclusionZones, uniformChance = 0.18) {
  let x = 0;
  let z = 0;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const center = centers.length && rng() > uniformChance ? pick(rng, centers) : null;
    if (center) {
      const angle = rng() * Math.PI * 2;
      const radius = Math.sqrt(rng()) * center.radius * range(rng, 0.72, 1.35);
      x = center.x + Math.cos(angle) * radius;
      z = center.z + Math.sin(angle) * radius;
    } else {
      x = range(rng, -surfaceSize * 0.44, surfaceSize * 0.44);
      z = range(rng, -surfaceSize * 0.44, surfaceSize * 0.44);
    }
    if (!insideExclusionZone(x, z, exclusionZones, 1.5)) break;
  }
  return { x, y: heightAt(x, z), z };
}

function insideExclusionZone(x, z, zones, padding = 0) {
  return zones.some((zone) => Math.hypot(x - zone.x, z - zone.z) < zone.radius + padding);
}

function generateFloraData(planet, archetype, rng, specimen, scale, index, fieldKey) {
  const rarity = pick(rng, RARITIES);
  const name = `${pick(rng, NAME_PREFIXES)} ${pick(rng, archetypeNamePool(archetype))}`;
  const glow = Math.round(range(rng, 18, 98));
  const height = (specimen.estimatedHeight * scale).toFixed(1);
  const ecologicalRole = pick(rng, ECOLOGICAL_ROLES);
  const detail = pick(rng, SCAN_DETAILS);
  return {
    id: `${planet.seed}:flora:${fieldKey}:${index}`,
    name,
    archetype,
    rarity,
    height,
    glow,
    ecologicalRole,
    description: `${capitalize(rarity)} ${archetype} standing approximately ${height} explorer units high. It ${ecologicalRole}. ${detail}`,
    tags: [archetype, rarity, `${glow}% bioluminescence`]
  };
}

function archetypeNamePool(archetype) {
  const specific = {
    "glow reeds": ["Glow Reeds", "Lantern Reeds", "Lightstems", "Reed Choir"],
    "orb tree": ["Orb Tree", "Pearl Bough", "Moon Crown", "Sphere Canopy"],
    "canopy tree": ["Canopy Tree", "Sky Bough", "Lantern Crown", "Cloudroot Tree"],
    "crystal cactus": ["Crystal Cactus", "Prism Thorn", "Quartz Garden", "Glass Cactus"],
    "helix spiral": ["Helix Spiral", "Spiral Vine", "Coil Bloom", "Twilight Helix"],
    "fan coral": ["Fan Coral", "Veil Fan", "Radiant Coral", "Silk Fan"],
    "umbrella mushrooms": ["Umbrella Grove", "Mooncaps", "Halo Caps", "Glass Mushrooms"],
    "halo flower": ["Halo Flower", "Ring Bloom", "Orbit Orchid", "Crown Flower"],
    "needle spires": ["Needle Spires", "Glass Needles", "Sky Pins", "Prism Spires"],
    "antler plant": ["Antler Plant", "Light Antlers", "Branch Crown", "Starlit Bough"],
    "jelly fronds": ["Jelly Fronds", "Medusa Garden", "Drift Bells", "Tidal Fronds"],
    "ribbon grass": ["Ribbon Grass", "Silkgrass", "Dream Ribbons", "Gossamer Grass"],
    "pod blossoms": ["Pod Blossoms", "Pearl Pods", "Sleeping Bells", "Velvet Pods"],
    "bulb clusters": ["Bulb Cluster", "Lantern Cluster", "Glow Bulbs", "Light Pearls"],
    "star fronds": ["Star Fronds", "Astral Stars", "Night Stars", "Radiant Fronds"],
    "floating leaves": ["Floating Leaves", "Sky Lilies", "Hoverleaf Canopy", "Tidal Leaves"]
  };
  return specific[archetype] || NAME_SUFFIXES;
}

function batchSpecimen(group, batches) {
  group.updateMatrixWorld(true);
  const meshes = [];
  group.traverse((object) => {
    if (object.isMesh) meshes.push(object);
  });
  for (const mesh of meshes) {
    const key = `${mesh.geometry.uuid}:${mesh.material.uuid}`;
    if (!batches.has(key)) {
      batches.set(key, {
        geometry: mesh.geometry,
        material: mesh.material,
        matrices: []
      });
    }
    batches.get(key).matrices.push(mesh.matrixWorld.clone());
    mesh.removeFromParent();
  }
}

function flushBatches(root, batches) {
  for (const [key, batch] of batches) {
    const mesh = new THREE.InstancedMesh(batch.geometry, batch.material, batch.matrices.length);
    mesh.name = `batched flora ${key}`;
    batch.matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
    mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = true;
    root.add(mesh);
  }
  return batches.size;
}

function addScaled(group, geometry, material, position, scale, rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.scale.set(...scale);
  mesh.rotation.set(...rotation);
  group.add(mesh);
  return mesh;
}

function addBranch(group, geometry, material, start, end, thickness = 1) {
  const direction = end.clone().sub(start);
  const length = direction.length();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.scale.set(thickness, length, thickness);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  group.add(mesh);
  return mesh;
}

function addPebbleBase(group, rng, geometries, materials) {
  for (let i = 0; i < intRange(rng, 3, 7); i += 1) {
    addScaled(group, geometries.bulb, materials.dark, [range(rng, -1.8, 1.8), range(rng, 0.05, 0.3), range(rng, -1.3, 1.3)], [range(rng, 0.22, 0.55), range(rng, 0.12, 0.26), range(rng, 0.22, 0.55)]);
  }
}

function createTendrilGeometry() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.6, 0),
    new THREE.Vector3(0.25, 1.8, 0.1),
    new THREE.Vector3(-0.2, 0.9, -0.1),
    new THREE.Vector3(0.1, 0, 0)
  ]);
  return new THREE.TubeGeometry(curve, 9, 0.045, 5, false);
}

function createRibbonGeometry() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.35, 1.5, 0.1),
    new THREE.Vector3(-0.25, 3.1, -0.12),
    new THREE.Vector3(0.4, 4.8, 0)
  ]);
  return new THREE.TubeGeometry(curve, 11, 0.13, 4, false);
}

function createHelixGeometry() {
  const points = [];
  for (let i = 0; i <= 28; i += 1) {
    const t = i / 28;
    const radius = 1.25 * (1 - t * 0.35);
    const angle = t * Math.PI * 6;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, t * 8, Math.sin(angle) * radius));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 42, 0.16, 6, false);
}

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);
