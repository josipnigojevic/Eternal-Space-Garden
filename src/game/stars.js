import * as THREE from "three";
import { pick, range, rngFrom } from "../core/random.js";

const STAR_CLASSES = [
  {
    key: "red-dwarf",
    label: "Red Dwarf",
    spectralClass: "M",
    colors: ["#ff6b45", "#ffb06b", "#7d1c18"],
    radius: [360, 500],
    luminosity: [0.3, 0.55],
    weight: 4
  },
  {
    key: "yellow-dwarf",
    label: "Yellow Dwarf",
    spectralClass: "G",
    colors: ["#ffe0a0", "#fff4d2", "#ff9e54"],
    radius: [500, 690],
    luminosity: [0.82, 1.18],
    weight: 5
  },
  {
    key: "white-star",
    label: "White Main-Sequence Star",
    spectralClass: "A",
    colors: ["#d9f2ff", "#ffffff", "#81b9ff"],
    radius: [610, 790],
    luminosity: [1.45, 2.15],
    weight: 2
  },
  {
    key: "red-giant",
    label: "Red Giant",
    spectralClass: "K III",
    colors: ["#ff744f", "#ffc080", "#8f211e"],
    radius: [900, 1220],
    luminosity: [2.2, 3.35],
    weight: 1
  },
  {
    key: "white-dwarf",
    label: "White Dwarf",
    spectralClass: "DA",
    colors: ["#effcff", "#ffffff", "#86c8ff"],
    radius: [185, 255],
    luminosity: [0.2, 0.4],
    weight: 1
  }
];

const WEIGHTED_CLASSES = STAR_CLASSES.flatMap((starClass) =>
  Array.from({ length: starClass.weight }, () => starClass)
);
const STAR_PREFIXES = ["Aster", "Cinder", "Vel", "Ilyr", "Sola", "Orun", "Cael", "Nacre", "Thae", "Vesper"];
const STAR_SUFFIXES = ["Helion", "Vigil", "Crown", "Beacon", "Ember", "Choir", "Lantern", "Heart", "Eye", "Dawn"];

export function generateStarData(worldSeed, chunkX, chunkY, chunkZ, isHome = false) {
  const seed = `${worldSeed}:${chunkX}:${chunkY}:${chunkZ}:star`;
  const rng = rngFrom(seed);
  const starClass = isHome
    ? STAR_CLASSES.find((entry) => entry.key === "yellow-dwarf")
    : pick(rng, WEIGHTED_CLASSES);
  const luminosity = range(rng, ...starClass.luminosity);
  const radius = range(rng, ...starClass.radius);
  return {
    id: `star:${chunkX}:${chunkY}:${chunkZ}`,
    seed,
    name: isHome ? "Aurelia Sol" : `${pick(rng, STAR_PREFIXES)} ${pick(rng, STAR_SUFFIXES)}`,
    type: starClass.key,
    typeLabel: starClass.label,
    spectralClass: starClass.spectralClass,
    colors: starClass.colors,
    color: starClass.colors[0],
    radius,
    luminosity,
    habitableOrbit: 3900 * Math.sqrt(luminosity),
    rotationSpeed: range(rng, 0.004, 0.012),
    pulseSpeed: range(rng, 0.35, 0.75),
    scan: `${starClass.label}, spectral class ${starClass.spectralClass}. Its estimated luminosity is ${luminosity.toFixed(2)} solar garden units.`
  };
}

export function generateSystemPlanetCount(star, rng, isHome = false) {
  if (isHome) return 4;
  const ranges = {
    "red-dwarf": [2, 4],
    "yellow-dwarf": [3, 5],
    "white-star": [3, 5],
    "red-giant": [4, 6],
    "white-dwarf": [1, 3]
  };
  const [minimum, maximum] = ranges[star.type] || [2, 4];
  const roll = rng();
  const shaped = Math.pow(roll, 0.72);
  return minimum + Math.min(maximum - minimum, Math.floor(shaped * (maximum - minimum + 1)));
}

export function createStarMesh(data) {
  const group = new THREE.Group();
  group.name = data.name;
  group.userData.star = data;
  const colors = data.colors.map((color) => new THREE.Color(color));
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(data.radius * 0.985, 32, 22),
    new THREE.MeshBasicMaterial({ color: colors[0] })
  );
  group.add(core);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      colorA: { value: colors[0] },
      colorB: { value: colors[1] },
      colorC: { value: colors[2] },
      seed: { value: rngFrom(data.seed, "surface")() * 20 },
      pulseSpeed: { value: data.pulseSpeed },
      reveal: { value: 1 }
    },
    vertexShader: `
      varying vec3 vPosition;
      varying vec3 vNormalW;
      void main() {
        vPosition = position;
        vNormalW = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float time;
      uniform float seed;
      uniform float pulseSpeed;
      uniform float reveal;
      uniform vec3 colorA;
      uniform vec3 colorB;
      uniform vec3 colorC;
      varying vec3 vPosition;
      varying vec3 vNormalW;
      void main() {
        float cells = sin(vPosition.x * .014 + seed + sin(vPosition.y * .009))
          + sin(vPosition.y * .017 - seed + sin(vPosition.z * .011))
          + sin(vPosition.z * .013 + time * pulseSpeed);
        float pattern = cells / 6.0 + .5;
        float pulse = .96 + sin(time * pulseSpeed * .7 + seed) * .04;
        float rim = pow(1.0 - max(dot(normalize(vNormalW), vec3(0., 0., 1.)), 0.0), 2.0);
        vec3 color = mix(colorC, colorA, smoothstep(.15, .72, pattern));
        color = mix(color, colorB, smoothstep(.7, .95, pattern));
        color = color * pulse + colorB * rim * .24;
        gl_FragColor = vec4(color, reveal);
      }
    `,
    transparent: true
  });
  material.userData.opaqueAfterReveal = true;
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(data.radius, 36, 24), material);
  sphere.userData.starShader = material;
  group.add(sphere);

  const glowMaterial = new THREE.MeshBasicMaterial({
    color: data.color,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    depthWrite: false
  });
  const glow = new THREE.Mesh(new THREE.SphereGeometry(data.radius * 1.2, 24, 16), glowMaterial);
  group.add(glow);
  const corona = new THREE.Mesh(
    new THREE.SphereGeometry(data.radius * 1.48, 20, 14),
    new THREE.MeshBasicMaterial({
      color: colors[1],
      transparent: true,
      opacity: 0.035,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false
    })
  );
  group.add(corona);

  return group;
}

export function updateStarMesh(group, time, delta) {
  group.rotation.y += group.userData.star.rotationSpeed * delta;
  group.traverse((object) => {
    if (object.userData.starShader) object.userData.starShader.uniforms.time.value = time;
  });
}
