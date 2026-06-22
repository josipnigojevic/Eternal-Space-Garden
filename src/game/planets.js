import * as THREE from "three";
import { chance, intRange, pick, range, rngFrom, planetName } from "../core/random.js";
import { generateSpecies } from "./species.js";
import { generateSettlementData } from "./settlements.js";

export const PLANET_TYPES = {
  rocky: {
    label: "Rocky World",
    colors: ["#8f6757", "#3a2427", "#d7a76e"],
    atmosphere: "#d7a58c",
    words: ["tectonic choirs", "iron mesas", "fossilized lightning"]
  },
  ice: {
    label: "Ice World",
    colors: ["#c9f4ff", "#487fab", "#eafcff"],
    atmosphere: "#8be7ff",
    words: ["glass glaciers", "blue crevasses", "cryovolcanic mist"]
  },
  jungle: {
    label: "Jungle World",
    colors: ["#1c563b", "#77d44e", "#d4ff80"],
    atmosphere: "#78ffad",
    words: ["canopy oceans", "walking forests", "pollen auroras"]
  },
  ocean: {
    label: "Ocean World",
    colors: ["#083b63", "#1693a5", "#8fffe1"],
    atmosphere: "#4fe9ff",
    words: ["endless tides", "luminous reefs", "storm pearls"]
  },
  crystal: {
    label: "Crystal World",
    colors: ["#37246b", "#a164ff", "#f2b8ff"],
    atmosphere: "#d091ff",
    words: ["singing geodes", "prismatic fields", "quartz storms"]
  },
  desert: {
    label: "Desert World",
    colors: ["#8f431f", "#d98c3c", "#ffd086"],
    atmosphere: "#ffb05e",
    words: ["migrating dunes", "opal salt flats", "buried gardens"]
  },
  toxic: {
    label: "Toxic Glow World",
    colors: ["#172e25", "#53df45", "#d2ff35"],
    atmosphere: "#8eff4c",
    words: ["acid rainbows", "phosphor swamps", "volatile bloom"]
  },
  gas: {
    label: "Gas Giant",
    colors: ["#6b407c", "#d886ad", "#ffc98f"],
    atmosphere: "#f2a9ff",
    words: ["silken storms", "floating seas", "diamond weather"]
  },
  rogue: {
    label: "Rogue Planet",
    colors: ["#111728", "#27324c", "#7082a6"],
    atmosphere: "#61718d",
    words: ["starless glaciers", "wandering night plains", "frozen impact gardens"]
  }
};

const ATMOSPHERES = [
  "nitrogen-oxygen", "argon mist", "carbon dioxide", "methane haze", "neon-xenon", "ammonia vapor",
  "water-rich clouds", "sulfur aerosols", "helium-hydrogen", "chlorine traces", "ionized oxygen", "silicate vapor",
  "nitrogen-methane", "ozone-rich air", "phosphine clouds", "hydrogen sulfide", "krypton fog", "sodium vapor",
  "dense steam", "thin carbon monoxide", "organic tholins", "magnesium dust", "electrically charged haze", "unknown noble gases"
];
const WEATHER = [
  "slow auroral tides", "electrical monsoons", "diamond sleet", "glass rain", "perpetual calm", "spiraling superstorms",
  "warm mineral rain", "cryovolcanic snow", "magnetic dust fronts", "luminous fog banks", "seasonal vapor oceans", "high-altitude lightning",
  "opal hail", "pollen cyclones", "thermal updraft rivers", "acidic drizzle", "singing wind", "tidal cloud walls",
  "shadow frost", "plasma squalls", "methane rain", "silica flurries", "rainbow turbulence", "unmeasured weather"
];
const RESOURCES = [
  "iron and basalt", "water ice", "rare silicates", "living polymers", "piezoelectric crystal", "helium-3",
  "organic aerosols", "superconductive minerals", "phosphorescent salts", "dense carbon", "liquid hydrocarbons", "magnetic ore",
  "opal deposits", "geothermal energy", "metallic hydrogen", "ammonia ice", "silica fiber", "bioactive clay",
  "sulfur compounds", "radioactive glass", "floating kelp", "crystal spores", "ancient ceramics", "unclassified matter"
];
const HAZARDS = [
  "minimal", "violent magnetic storms", "corrosive air", "extreme cold", "extreme heat", "high radiation",
  "unstable ground", "electrical fauna", "toxic pollen", "tidal flooding", "crystal eruptions", "low visibility",
  "micro-meteor activity", "gravity shear", "acidic oceans", "rapid weather shifts", "thin atmosphere", "spore saturation",
  "volcanic lightning", "hallucinogenic aerosols", "moving terrain", "orbital debris", "unknown temporal effects", "none detected"
];
const COMPOSITIONS = {
  rocky: ["silicate rock", "iron-rich crust", "carbon-heavy geology", "mineral glass"],
  ice: ["frozen volatiles", "methane ice", "water ice over silicate rock", "ammonia-rich cryogenic crust"],
  jungle: ["organic sediment", "silicate rock beneath living soil", "iron-rich crust with deep aquifers", "carbon-heavy geology"],
  ocean: ["oceanic crust", "mineral-rich basalt beneath global water", "organic sediment", "hydrated silicate mantle"],
  crystal: ["crystalline mantle", "mineral glass", "piezoelectric silicates", "rare-earth crystal lattice"],
  desert: ["silicate rock", "iron-rich crust", "mineral glass", "carbon-heavy geology"],
  toxic: ["toxic mineral deposits", "sulfur-rich silicate rock", "heavy-metal crust", "volatile mineral glass"],
  gas: ["hydrogen-helium envelope", "metallic hydrogen depths", "ammonia cloud strata", "carbon-rich compressed atmosphere"],
  rogue: ["methane ice", "frozen volatiles", "carbon-heavy geology", "iron-rich crust beneath starless ice"]
};

export function generatePlanetData(
  worldSeed,
  chunkX,
  chunkY,
  chunkZ,
  index,
  guaranteed = false,
  stellarContext = null
) {
  const seed = `${worldSeed}:${chunkX}:${chunkY}:${chunkZ}:planet:${index}`;
  const rng = rngFrom(seed);
  const isRogue = Boolean(stellarContext?.rogue);
  const star = isRogue ? null : stellarContext?.star || null;
  const orbitDistance = isRogue ? null : stellarContext?.orbitDistance || 3900;
  const normalizedOrbit = star ? orbitDistance / star.habitableOrbit : 1;
  const stellarIrradiance = isRogue
    ? 0.018
    : THREE.MathUtils.clamp(1 / Math.pow(normalizedOrbit, 2.22), 0.035, 1.8);
  const modeledTemperature = Math.round(THREE.MathUtils.clamp(
    20 + (1 / Math.max(0.42, normalizedOrbit) - 1) * 165 + range(rng, -14, 14),
    -185,
    165
  ));
  const temperature = isRogue
    ? Math.round(range(rng, -168, -72))
    : guaranteed
      ? Math.round(range(rng, 18, 29))
      : modeledTemperature;
  const type = isRogue ? "rogue" : guaranteed ? "jungle" : selectPlanetType(rng, temperature);
  const config = PLANET_TYPES[type];
  const radius = type === "gas" ? range(rng, 1100, 1480) : range(rng, 620, 980);
  const speciesCount = type === "gas" || isRogue ? intRange(rng, 0, 1) : intRange(rng, 1, 3);
  const species = generateSpecies(seed, speciesCount);
  const descriptor = pick(rng, config.words);
  const atmosphereComposition = pick(rng, ATMOSPHERES);
  const weather = pick(rng, WEATHER);
  const resources = pick(rng, RESOURCES);
  const hazard = pick(rng, HAZARDS);
  const dayLength = range(rng, 4, 180).toFixed(1);
  const age = range(rng, 0.3, 11.8).toFixed(2);
  const waterCoverage = type === "ocean"
    ? intRange(rng, 72, 99)
    : type === "ice"
      ? intRange(rng, 30, 88)
      : type === "jungle"
        ? intRange(rng, 32, 72)
        : isRogue
          ? intRange(rng, 0, 18)
          : intRange(rng, 0, 68);
  const rings = type === "gas" || chance(rng, 0.26);
  const moonCount = type === "gas" ? intRange(rng, 1, 3) : intRange(rng, 0, 2);
  const moonRng = rngFrom(seed, "moons");
  const moonSpecs = [];
  let previousOrbit = rings ? radius * 2.35 : radius * 1.72;
  for (let moonIndex = 0; moonIndex < moonCount; moonIndex += 1) {
    const moonRadius = range(moonRng, radius * 0.06, radius * 0.15);
    const orbit = previousOrbit + moonRadius + radius * range(moonRng, 0.36, 0.72);
    moonSpecs.push({
      radius: moonRadius,
      orbit,
      phase: moonRng() * Math.PI * 2,
      tilt: range(moonRng, -0.45, 0.45),
      speed: range(moonRng, 0.018, 0.062),
      colorIndex: moonIndex % 3
    });
    previousOrbit = orbit + moonRadius;
  }
  const ringExtent = rings ? radius * 2.08 : radius * 1.08;
  const moonExtent = moonSpecs.reduce((largest, moon) => Math.max(largest, moon.orbit + moon.radius), 0);
  const systemRadius = Math.max(ringExtent, moonExtent, radius * 1.12);
  const composition = pick(rng, COMPOSITIONS[type] || COMPOSITIONS.rocky);
  const systemLabel = star ? `${star.name} system` : isRogue ? "Unbound / Rogue" : "Unresolved";
  const planet = {
    id: `planet:${chunkX}:${chunkY}:${chunkZ}:${index}`,
    seed,
    name: guaranteed ? "Aurelia Bloom" : planetName(rng),
    isHome: guaranteed,
    type,
    typeLabel: config.label,
    radius,
    chunk: { x: chunkX, y: chunkY, z: chunkZ },
    localX: 0,
    localY: 0,
    localZ: 0,
    rotationSpeed: range(rng, 0.007, 0.025) * (chance(rng, 0.15) ? -1 : 1),
    colors: config.colors,
    atmosphere: config.atmosphere,
    rings,
    moons: moonCount,
    moonSpecs,
    systemRadius,
    species,
    scan: `${config.label} with ${descriptor} beneath ${atmosphereComposition} skies. ${capitalize(weather)} dominates the climate. ${star ? `Its ${orbitDistance.toFixed(0)}-unit orbit around ${star.name} produces an estimated mean temperature of ${temperature}°C. ` : isRogue ? "No parent star is detected; the world drifts through interstellar night. " : ""}Planet Composition: ${composition}. Atmospheric models suggest ${speciesCount ? `${speciesCount} stable biosignature${speciesCount > 1 ? "s" : ""}` : "no confirmed surface biosphere"}.`,
    temperature,
    orbitDistance,
    stellarIrradiance,
    composition,
    starSystem: star ? star.name : null,
    isRogue,
    star: star ? {
      id: star.id,
      name: star.name,
      type: star.type,
      typeLabel: star.typeLabel,
      spectralClass: star.spectralClass,
      color: star.color,
      luminosity: star.luminosity
    } : null,
    gravity: range(rng, 0.35, 2.3).toFixed(2),
    atmosphereComposition,
    weather,
    resources,
    hazard,
    dayLength,
    age,
    waterCoverage
  };
  planet.settlement = isRogue ? null : generateSettlementData(planet);
  return planet;
}

export function createPlanetMesh(data) {
  const group = new THREE.Group();
  group.userData.planet = data;
  group.userData.moonMeshes = [];
  const colors = data.colors.map((color) => new THREE.Color(color));
  const seedFloat = (rngFrom(data.seed, "shader")() * 1000) % 100;
  const geometry = new THREE.SphereGeometry(data.radius, 48, 32);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      colorA: { value: colors[0] },
      colorB: { value: colors[1] },
      colorC: { value: colors[2] },
      seed: { value: seedFloat },
      gas: { value: data.type === "gas" ? 1 : 0 },
      crystal: { value: data.type === "crystal" ? 1 : 0 },
      toxic: { value: data.type === "toxic" ? 1 : 0 },
      reveal: { value: 1 }
    },
    vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vPosition;
      uniform float seed;
      uniform float crystal;
      void main() {
        vNormalW = normalize(normalMatrix * normal);
        vec3 p = position;
        float ridges = sin(p.x * .035 + seed) * sin(p.y * .028 - seed) * sin(p.z * .033);
        p += normal * ridges * (1.8 + crystal * 3.2);
        vPosition = p;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormalW;
      varying vec3 vPosition;
      uniform vec3 colorA;
      uniform vec3 colorB;
      uniform vec3 colorC;
      uniform float time;
      uniform float seed;
      uniform float gas;
      uniform float crystal;
      uniform float toxic;
      uniform float reveal;
      float pattern(vec3 p) {
        float a = sin(p.x * .052 + sin(p.z * .031 + seed));
        float b = sin(p.y * (.045 + gas * .045) + seed + sin(p.x * .017));
        float c = sin((p.x + p.y + p.z) * .022 - seed);
        return (a + b + c) / 3.0 * .5 + .5;
      }
      void main() {
        float n = pattern(vPosition);
        float bands = sin(vPosition.y * (.07 + gas * .11) + seed) * .5 + .5;
        n = mix(n, bands, gas * .78);
        vec3 color = mix(colorA, colorB, smoothstep(.18, .72, n));
        color = mix(color, colorC, smoothstep(.72, .96, n));
        float fresnel = pow(1.0 - max(dot(normalize(vNormalW), vec3(0.,0.,1.)), 0.0), 2.0);
        color += colorC * fresnel * .12;
        color += toxic * colorC * (sin(time * 1.4 + n * 10.0) * .03 + .05);
        color += crystal * pow(max(dot(vNormalW, normalize(vec3(.3,.8,.4))), 0.0), 8.0) * colorC;
        gl_FragColor = vec4(color, reveal);
      }
    `,
    transparent: true
  });
  const planet = new THREE.Mesh(geometry, material);
  material.userData.opaqueAfterReveal = true;
  planet.userData.shader = material;
  group.add(planet);

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(data.radius * 1.075, 32, 24),
    new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color(data.atmosphere) },
        reveal: { value: 1 }
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        uniform vec3 glowColor;
        uniform float reveal;
        void main() {
          float intensity = pow(max(0.0, 0.68 - dot(vNormal, vec3(0, 0, 1.0))), 2.3);
          gl_FragColor = vec4(glowColor, intensity * .75 * reveal);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false
    })
  );
  group.add(atmosphere);

  if (data.rings) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(data.radius * 1.38, data.radius * 2.05, 96, 5),
      new THREE.ShaderMaterial({
        uniforms: {
          inner: { value: colors[1] },
          outer: { value: colors[2] },
          reveal: { value: 1 }
        },
        vertexShader: `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform vec3 inner;
          uniform vec3 outer;
          uniform float reveal;
          void main() {
            float radius = length(vUv - vec2(.5)) * 2.0;
            float stripes = .28 + .5 * abs(sin(radius * 90.0));
            float fade = smoothstep(.67, .72, radius) * (1.0 - smoothstep(.96, 1.0, radius));
            gl_FragColor = vec4(mix(inner, outer, radius), stripes * fade * .6 * reveal);
          }
        `,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    ring.rotation.x = Math.PI / 2 + 0.18;
    ring.rotation.z = seedFloat * 0.04;
    group.add(ring);
  }

  for (const spec of data.moonSpecs) {
    const pivot = new THREE.Group();
    pivot.rotation.y = spec.phase;
    pivot.rotation.z = spec.tilt;
    const moon = new THREE.Mesh(
      new THREE.IcosahedronGeometry(spec.radius, 2),
      new THREE.MeshStandardMaterial({ color: colors[spec.colorIndex], roughness: 0.9 })
    );
    moon.position.x = spec.orbit;
    pivot.add(moon);
    pivot.userData.orbitSpeed = spec.speed;
    group.add(pivot);
    group.userData.moonMeshes.push({ mesh: moon, radius: spec.radius });
  }

  return group;
}

export function updatePlanetMesh(group, time, delta) {
  group.rotation.y += group.userData.planet.rotationSpeed * delta;
  group.children.forEach((child) => {
    if (child.userData.shader) child.userData.shader.uniforms.time.value = time;
    if (child.userData.orbitSpeed) child.rotation.y += child.userData.orbitSpeed * delta;
  });
}

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

function selectPlanetType(rng, temperature) {
  if (rng() < 0.17) return "gas";
  if (temperature >= 95) return pick(rng, ["desert", "desert", "toxic", "rocky"]);
  if (temperature >= 48) return pick(rng, ["desert", "toxic", "rocky", "crystal"]);
  if (temperature >= -8) {
    return pick(rng, ["jungle", "jungle", "ocean", "ocean", "rocky", "crystal", "desert", "toxic"]);
  }
  if (temperature >= -52) return pick(rng, ["ice", "ice", "rocky", "crystal", "ocean"]);
  return pick(rng, ["ice", "ice", "ice", "rocky", "crystal"]);
}
