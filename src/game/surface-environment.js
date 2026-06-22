import * as THREE from "three";
import { chance, intRange, range, rngFrom } from "../core/random.js";

const WIND_PROFILES = {
  jungle: { strength: [0.42, 0.78], speed: [0.42, 0.7], gust: [0.28, 0.52], turbulence: [0.16, 0.3] },
  ocean: { strength: [0.58, 0.94], speed: [0.52, 0.86], gust: [0.32, 0.58], turbulence: [0.12, 0.24] },
  crystal: { strength: [0.3, 0.64], speed: [0.3, 0.58], gust: [0.2, 0.4], turbulence: [0.08, 0.2] },
  toxic: { strength: [0.36, 0.74], speed: [0.34, 0.68], gust: [0.3, 0.62], turbulence: [0.2, 0.38] },
  desert: { strength: [0.62, 1], speed: [0.58, 0.96], gust: [0.36, 0.7], turbulence: [0.18, 0.34] },
  rocky: { strength: [0.38, 0.8], speed: [0.38, 0.72], gust: [0.25, 0.5], turbulence: [0.14, 0.3] },
  ice: { strength: [0.68, 1], speed: [0.65, 1], gust: [0.42, 0.78], turbulence: [0.12, 0.28] },
  rogue: { strength: [0.42, 0.82], speed: [0.32, 0.7], gust: [0.3, 0.6], turbulence: [0.1, 0.24] }
};

export function createWindSystem(planet) {
  const rng = rngFrom(planet.seed, "surface-wind-v1");
  const profile = WIND_PROFILES[planet.type] || WIND_PROFILES.rocky;
  const angle = rng() * Math.PI * 2;
  return {
    baseStrength: range(rng, ...profile.strength),
    speed: range(rng, ...profile.speed),
    gustiness: range(rng, ...profile.gust),
    turbulence: range(rng, ...profile.turbulence),
    phase: rng() * Math.PI * 2,
    baseAngle: angle,
    direction: new THREE.Vector2(Math.cos(angle), Math.sin(angle)),
    strength: 0,
    gust: 0
  };
}

export function updateWindSystem(wind, time) {
  const slow = Math.sin(time * wind.speed * 0.21 + wind.phase);
  const medium = Math.sin(time * wind.speed * 0.73 + wind.phase * 1.7);
  const pulse = Math.sin(time * wind.speed * 1.61 + wind.phase * 0.43);
  wind.gust = THREE.MathUtils.clamp(0.5 + slow * 0.24 + medium * 0.17 + pulse * 0.09, 0, 1);
  wind.strength = wind.baseStrength * (0.68 + wind.gustiness * wind.gust * 0.64);
  const angle = wind.baseAngle + slow * wind.turbulence + medium * wind.turbulence * 0.28;
  wind.direction.set(Math.cos(angle), Math.sin(angle));
  return wind;
}

export function createSurfaceSky(planet, rng, celestialContext = {}) {
  const root = new THREE.Group();
  root.name = `${planet.name} celestial sky`;
  const irradiance = THREE.MathUtils.clamp(planet.stellarIrradiance ?? 1, 0.015, 1.55);
  const isRogue = planet.isRogue || planet.type === "rogue";
  const zenith = new THREE.Color(planet.colors[1]).multiplyScalar(isRogue ? 0.008 : 0.012 + irradiance * 0.06);
  const horizon = new THREE.Color(planet.atmosphere).multiplyScalar(isRogue ? 0.018 : 0.04 + irradiance * 0.24);
  const lower = new THREE.Color(planet.colors[0]).multiplyScalar(isRogue ? 0.012 : 0.025 + irradiance * 0.1);
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1380, 36, 20),
    new THREE.ShaderMaterial({
      uniforms: {
        zenith: { value: zenith },
        horizon: { value: horizon },
        lower: { value: lower }
      },
      vertexShader: `
        varying vec3 vDirection;
        void main() {
          vDirection = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 zenith;
        uniform vec3 horizon;
        uniform vec3 lower;
        varying vec3 vDirection;
        void main() {
          float height = clamp(vDirection.y * .5 + .5, 0.0, 1.0);
          vec3 color = mix(lower, horizon, smoothstep(.18, .5, height));
          color = mix(color, zenith, smoothstep(.5, .94, height));
          float haze = 1.0 - smoothstep(.38, .63, abs(vDirection.y));
          color += horizon * haze * .2;
          gl_FragColor = vec4(color, 1.0);
        }
      `,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false
    })
  );
  root.add(dome);

  const starCount = planet.type === "jungle" || planet.type === "toxic" ? 420 : 620;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const starPalette = [
    new THREE.Color("#ffffff"),
    new THREE.Color(planet.atmosphere),
    new THREE.Color(planet.colors[2])
  ];
  for (let index = 0; index < starCount; index += 1) {
    const theta = rng() * Math.PI * 2;
    const y = range(rng, 0.08, 0.98);
    const radial = Math.sqrt(1 - y * y);
    const radius = 1080;
    positions[index * 3] = Math.cos(theta) * radial * radius;
    positions[index * 3 + 1] = y * radius;
    positions[index * 3 + 2] = Math.sin(theta) * radial * radius;
    const color = starPalette[index % starPalette.length];
    colors.set([color.r, color.g, color.b], index * 3);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  starGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  root.add(new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      size: 2.4,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      fog: false
    })
  ));

  const bodies = [];
  if (celestialContext.star) bodies.push(celestialContext.star);
  const moonSpecs = planet.moonSpecs || [];
  moonSpecs.forEach((moon, index) => {
    const angle = moon.phase + index * 1.37;
    bodies.push({
      direction: new THREE.Vector3(Math.cos(angle), 0.32 + Math.abs(Math.sin(moon.tilt + angle)) * 0.54, Math.sin(angle)),
      size: THREE.MathUtils.clamp(22 + moon.radius * 0.62, 22, 46),
      colors: [planet.colors[(index + 1) % 3], planet.colors[(index + 2) % 3]],
      atmosphere: planet.atmosphere,
      rings: false
    });
  });
  for (const nearby of celestialContext.nearby || []) bodies.push(nearby);
  if (!bodies.length && !isRogue) {
    bodies.push({
      direction: new THREE.Vector3(-0.58, 0.5, -0.74),
      size: 34,
      colors: [planet.colors[2], planet.colors[0]],
      atmosphere: planet.atmosphere,
      rings: chance(rng, 0.18)
    });
  }

  bodies.slice(0, 5).forEach((body, index) => {
    const direction = body.direction.clone().normalize();
    direction.y = Math.max(0.16, Math.abs(direction.y));
    direction.normalize();
    const distance = 760 + index * 45;
    const group = body.kind === "star" ? createCelestialStar(body) : createCelestialBody(body, rng);
    group.position.copy(direction.multiplyScalar(distance));
    group.lookAt(0, 0, 0);
    root.add(group);
  });

  return root;
}

function createCelestialStar(body) {
  const group = new THREE.Group();
  const radius = body.size;
  const colorA = new THREE.Color(body.colors?.[0] || "#ffe0a0");
  const colorB = new THREE.Color(body.colors?.[1] || "#fff7d8");
  group.add(new THREE.Mesh(
    new THREE.SphereGeometry(radius, 24, 16),
    new THREE.MeshBasicMaterial({ color: colorA, fog: false })
  ));
  group.add(new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.22, 20, 14),
    new THREE.MeshBasicMaterial({
      color: colorB,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false
    })
  ));
  group.add(new THREE.PointLight(colorA, 2.8, 420));
  return group;
}

function createCelestialBody(body, rng) {
  const group = new THREE.Group();
  const radius = body.size;
  const colorA = new THREE.Color(body.colors?.[0] || "#9fb8ff");
  const colorB = new THREE.Color(body.colors?.[1] || "#d6a8ff");
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 24, 16),
    new THREE.ShaderMaterial({
      uniforms: {
        colorA: { value: colorA },
        colorB: { value: colorB },
        atmosphere: { value: new THREE.Color(body.atmosphere || "#b7efff") },
        seed: { value: rng() * 20 }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vNormal = normal;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 colorA;
        uniform vec3 colorB;
        uniform vec3 atmosphere;
        uniform float seed;
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          float bands = sin(vPosition.y * .14 + sin(vPosition.x * .07 + seed) * 1.7);
          float light = max(dot(normalize(vNormal), normalize(vec3(-.4, .7, .5))), 0.0);
          float rim = pow(1.0 - max(dot(normalize(vNormal), vec3(0, 0, 1)), 0.0), 2.0);
          vec3 color = mix(colorA, colorB, bands * .5 + .5);
          color *= .55 + light * .7;
          color += atmosphere * rim * .3;
          gl_FragColor = vec4(color, 1.0);
        }
      `,
      fog: false
    })
  );
  group.add(sphere);
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.12, 20, 14),
    new THREE.MeshBasicMaterial({
      color: body.atmosphere || "#b7efff",
      transparent: true,
      opacity: 0.11,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false
    })
  );
  group.add(glow);
  if (body.rings) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(radius * 1.35, radius * 2.05, 64),
      new THREE.MeshBasicMaterial({
        color: colorB,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
        fog: false
      })
    );
    ring.rotation.x = Math.PI / 2 + 0.28;
    group.add(ring);
  }
  return group;
}

export function createWaterSurface(planet, surfaceSize, waterLevel) {
  const geometry = new THREE.PlaneGeometry(surfaceSize + 2, surfaceSize + 2, 1, 1);
  geometry.rotateX(-Math.PI / 2);
  const toxic = planet.type === "toxic";
  const color = toxic
    ? new THREE.Color("#ff7b24")
    : planet.type === "jungle" || planet.type === "lush"
      ? new THREE.Color("#30b7c1").lerp(new THREE.Color(planet.atmosphere), 0.08)
      : planet.type === "ocean"
        ? new THREE.Color("#2ea7db").lerp(new THREE.Color(planet.atmosphere), 0.08)
        : new THREE.Color(planet.atmosphere).lerp(new THREE.Color(planet.colors[2]), 0.2);
  const material = new THREE.MeshStandardMaterial({
    color,
    emissive: toxic ? new THREE.Color("#7a2108") : color.clone().multiplyScalar(0.1),
    emissiveIntensity: toxic ? 0.3 : 0.08,
    transparent: true,
    opacity: toxic ? 0.5 : 0.46,
    roughness: 0.82,
    metalness: 0,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = toxic ? "static toxic water" : "static planetary water";
  mesh.position.y = waterLevel;
  return { mesh, material };
}

export function createWeatherSystem(planet, wind) {
  const rng = rngFrom(planet.seed, "surface-weather-v1");
  const root = new THREE.Group();
  root.name = `${planet.name} weather`;
  const systems = [];
  if (planet.type === "ice") {
    systems.push(createDriftingParticles(rng, {
      kind: "snow",
      count: intRange(rng, 1050, 1450),
      color: new THREE.Color("#e9fbff"),
      size: 2.7,
      fallSpeed: range(rng, 10, 18),
      extent: 180,
      height: 130,
      opacity: range(rng, 0.62, 0.82)
    }, wind));
    systems.push(createDriftingParticles(rng, {
      kind: "snow",
      count: intRange(rng, 520, 780),
      color: new THREE.Color("#bcecff"),
      size: 1.25,
      fallSpeed: range(rng, 18, 29),
      extent: 145,
      height: 105,
      opacity: range(rng, 0.34, 0.52)
    }, wind));
  }
  if (planet.type === "rogue") {
    systems.push(createDriftingParticles(rng, {
      kind: "snow",
      count: intRange(rng, 360, 620),
      color: new THREE.Color("#a9bdd8"),
      size: 1.45,
      fallSpeed: range(rng, 5, 11),
      extent: 165,
      height: 115,
      opacity: range(rng, 0.26, 0.44)
    }, wind));
  }
  if (planet.type === "crystal") {
    systems.push(createDriftingParticles(rng, {
      kind: "crystal",
      count: intRange(rng, 90, 145),
      color: new THREE.Color(planet.atmosphere),
      size: 5.2,
      fallSpeed: -range(rng, 0.8, 2.2),
      extent: 170,
      height: 130,
      opacity: range(rng, 0.48, 0.72)
    }, wind));
  }
  if (planet.type === "jungle" && chance(rng, 0.43)) {
    systems.push(createDriftingParticles(rng, {
      kind: "rain",
      count: intRange(rng, 360, 540),
      color: new THREE.Color(planet.atmosphere).lerp(new THREE.Color("#dffcff"), 0.65),
      size: 2.2,
      fallSpeed: range(rng, 42, 66),
      extent: 145,
      height: 120,
      opacity: range(rng, 0.24, 0.42)
    }, wind));
  }
  for (const system of systems) root.add(system.points);
  return { root, systems };
}

function createDriftingParticles(rng, config, wind) {
  const positions = new Float32Array(config.count * 3);
  const seeds = new Float32Array(config.count);
  const sizes = new Float32Array(config.count);
  for (let index = 0; index < config.count; index += 1) {
    positions[index * 3] = range(rng, -config.extent, config.extent);
    positions[index * 3 + 1] = range(rng, 0, config.height);
    positions[index * 3 + 2] = range(rng, -config.extent, config.extent);
    seeds[index] = rng();
    sizes[index] = range(rng, 0.65, 1.4);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("seed", new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute("particleSize", new THREE.BufferAttribute(sizes, 1));
  const material = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      windDirection: { value: wind.direction.clone() },
      windStrength: { value: wind.strength },
      color: { value: config.color },
      extent: { value: config.extent },
      height: { value: config.height },
      fallSpeed: { value: config.fallSpeed },
      baseSize: { value: config.size },
      opacity: { value: config.opacity },
      kind: { value: config.kind === "rain" ? 1 : config.kind === "crystal" ? 2 : 0 }
    },
    vertexShader: `
      attribute float seed;
      attribute float particleSize;
      uniform float time;
      uniform vec2 windDirection;
      uniform float windStrength;
      uniform float extent;
      uniform float height;
      uniform float fallSpeed;
      uniform float baseSize;
      uniform int kind;
      varying float vSeed;
      varying float vKind;
      void main() {
        vec3 p = position;
        float drift = time * (7.0 + windStrength * 13.0);
        p.x = mod(p.x + windDirection.x * drift + extent, extent * 2.0) - extent;
        p.z = mod(p.z + windDirection.y * drift + sin(time * .7 + seed * 18.0) * 3.0 + extent, extent * 2.0) - extent;
        if (kind == 2) {
          p.y = mod(p.y + time * abs(fallSpeed) + seed * 17.0, height);
          p.x += sin(time * .55 + seed * 20.0) * 6.0;
        } else {
          p.y = mod(p.y - time * fallSpeed + height, height);
        }
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        float perspective = clamp(130.0 / max(1.0, -mvPosition.z), .65, 2.8);
        gl_PointSize = baseSize * particleSize * perspective * (kind == 1 ? 1.45 : 1.0);
        gl_Position = projectionMatrix * mvPosition;
        vSeed = seed;
        vKind = float(kind);
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      uniform float opacity;
      varying float vSeed;
      varying float vKind;
      void main() {
        vec2 p = gl_PointCoord - .5;
        float alpha;
        if (vKind > .5 && vKind < 1.5) {
          alpha = (1.0 - smoothstep(.08, .5, abs(p.x))) * (1.0 - smoothstep(.03, .52, abs(p.y)));
        } else if (vKind > 1.5) {
          float diamond = abs(p.x) + abs(p.y);
          alpha = 1.0 - smoothstep(.18, .52, diamond);
        } else {
          alpha = 1.0 - smoothstep(.12, .5, length(p));
        }
        gl_FragColor = vec4(color, alpha * opacity * (.72 + vSeed * .28));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: config.kind === "crystal" ? THREE.AdditiveBlending : THREE.NormalBlending
  });
  return { points: new THREE.Points(geometry, material), material, config };
}

export function updateWeatherSystem(weather, wind, time, playerPosition) {
  if (!weather) return;
  weather.root.position.set(playerPosition.x, playerPosition.y - 12, playerPosition.z);
  for (const system of weather.systems) {
    system.material.uniforms.time.value = time;
    system.material.uniforms.windDirection.value.copy(wind.direction);
    system.material.uniforms.windStrength.value = wind.strength;
  }
}
