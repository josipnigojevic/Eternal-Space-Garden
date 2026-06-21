export function hashString(value) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < String(value).length; i += 1) {
    h ^= String(value).charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h += h << 13;
  h ^= h >>> 7;
  h += h << 3;
  h ^= h >>> 17;
  h += h << 5;
  return h >>> 0;
}

export function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rngFrom(...parts) {
  return mulberry32(hashString(parts.join("|")));
}

export const pick = (rng, values) => values[Math.floor(rng() * values.length)];
export const range = (rng, min, max) => min + (max - min) * rng();
export const intRange = (rng, min, max) => Math.floor(range(rng, min, max + 1));
export const chance = (rng, probability) => rng() < probability;

export function fbm2D(x, y, seed = 0) {
  let value = 0;
  let amp = 0.55;
  let frequency = 1;
  for (let octave = 0; octave < 5; octave += 1) {
    value += amp * valueNoise(x * frequency, y * frequency, seed + octave * 101);
    frequency *= 2.03;
    amp *= 0.48;
  }
  return value;
}

function valueNoise(x, y, seed) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const tx = smooth(x - xi);
  const ty = smooth(y - yi);
  const a = randomGrid(xi, yi, seed);
  const b = randomGrid(xi + 1, yi, seed);
  const c = randomGrid(xi, yi + 1, seed);
  const d = randomGrid(xi + 1, yi + 1, seed);
  return lerp(lerp(a, b, tx), lerp(c, d, tx), ty) * 2 - 1;
}

function randomGrid(x, y, seed) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 69069);
  h = (h ^ (h >>> 13)) >>> 0;
  return (Math.imul(h, 1274126177) >>> 0) / 4294967295;
}

const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

const PLANET_PREFIX = [
  "Ae", "Ny", "Tha", "Oru", "Vela", "Cyr", "Ily", "Ke", "Sola", "Mira", "Elo", "Zha", "Astra", "Lumi",
  "Oph", "Caeli", "Yva", "Tess", "Rho", "Uma", "Prax", "Sere", "Noct", "Auri", "Xan", "Bel", "Iona", "Khe",
  "Vey", "Quin", "Sael", "Dara", "Eris", "Fae", "Gala", "Hyra", "Juno", "Lyss", "Myr", "Novi", "Pavo", "Rhea"
];
const PLANET_CORE = [
  "rel", "mora", "thos", "voss", "peria", "oris", "ara", "yune", "eon", "allis", "quor", "tari",
  "dara", "elis", "fane", "gora", "hyss", "ion", "jura", "kora", "lume", "myra", "neth", "opal",
  "phex", "rune", "syl", "teth", "ulon", "vare", "wynd", "xera", "yara", "zeth", "cael", "dris"
];
const PLANET_SUFFIX = [
  " Prime", " Bloom", " Reach", " Haven", " Drift", "-7", "-9", " II", " V", " Minor", "",
  " Verge", " Crown", " Deep", " Echo", " Sanctuary", " Ascendant", " III", " IV", " IX", "-12",
  " Obscura", " Meridian", " Garden", " Wake", " Cradle", " Terminus", " Song", " Expanse", " Hollow", " Tide", " Aurora", " Rest"
];
const SPECIES_A = [
  "Glass", "Amber", "Velvet", "Orryx", "Moon", "Prism", "Silk", "Echo", "Moss", "Halo", "Lattice", "Quiet",
  "Aether", "Azure", "Cinder", "Dawn", "Dusk", "Ember", "Frost", "Glimmer", "Honey", "Ivory", "Jade", "Kelp",
  "Lilac", "Morrow", "Nimbus", "Opal", "Pearl", "Quartz", "Rune", "Saffron", "Tidal", "Umber", "Viridian", "Willow",
  "Xeno", "Yellow", "Zephyr", "Aurora", "Brass", "Coral", "Dream", "Elder", "Flint", "Ghost", "Hollow", "Indigo"
];
const SPECIES_B = [
  "wing", "loom", "spore", "ribbon", "crystal", "hush", "seed", "tide", "lantern", "stone", "vapor", "crown",
  "bloom", "coil", "drum", "eye", "fin", "gill", "heart", "iris", "jaw", "kite", "leaf", "mantle",
  "needle", "orbit", "plume", "quill", "root", "shell", "thorn", "umbra", "veil", "whorl", "yarn", "zenith",
  "bell", "carapace", "dew", "feather", "glyph", "horn", "isle", "knell", "marrow", "net", "pod", "ray"
];
const SPECIES_C = [
  " Drifters", " Walkers", " Floaters", " Singers", " Hoppers", " Weavers", " Motes", " Grazers", " Dancers", " Keepers",
  " Pilgrims", " Heralds", " Burrowers", " Gliders", " Crawlers", " Gardeners", " Swimmers", " Climbers", " Watchers", " Dreamers",
  " Sculptors", " Tenders", " Skaters", " Leapers", " Choirs", " Colonies", " Wanderers", " Needlers", " Shapers", " Lanterns",
  " Sailors", " Roamers", " Whistlers", " Architects", " Foragers", " Orbiters"
];

export function planetName(rng) {
  return `${pick(rng, PLANET_PREFIX)}${pick(rng, PLANET_CORE)}${pick(rng, PLANET_SUFFIX)}`;
}

export function speciesName(rng) {
  return `${pick(rng, SPECIES_A)}${pick(rng, SPECIES_B)}${pick(rng, SPECIES_C)}`;
}
