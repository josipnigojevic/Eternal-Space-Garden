import { planetPortrait, speciesPortrait } from "./portraits.js";

const EMPTY_INDEX = () => ({ planets: {}, species: {}, version: 2 });

export class DiscoveryStore {
  constructor(seed) {
    this.seed = seed;
    this.key = `endless-star-garden:${seed}`;
    this.data = this.load();
  }

  load() {
    try {
      return this.migrate(JSON.parse(localStorage.getItem(this.key)) || EMPTY_INDEX());
    } catch {
      return EMPTY_INDEX();
    }
  }

  migrate(data) {
    const migrated = {
      planets: data.planets || {},
      species: data.species || {},
      version: 2
    };
    for (const entry of Object.values(migrated.planets)) {
      entry.characteristics ||= {};
      entry.image ||= planetPortrait({
        seed: entry.id,
        colors: entry.colors,
        atmosphere: entry.atmosphereColor,
        rings: entry.characteristics.rings,
        type: entry.type
      });
    }
    for (const entry of Object.values(migrated.species)) {
      entry.characteristics ||= {};
      entry.image ||= speciesPortrait({
        seed: entry.id,
        bodyType: entry.bodyType,
        archetype: entry.bodyType,
        colorA: entry.colorA,
        colorB: entry.colorB
      });
    }
    return migrated;
  }

  discoverPlanet(planet) {
    const fresh = !this.data.planets[planet.id];
    this.data.planets[planet.id] = {
      id: planet.id,
      seed: planet.seed,
      name: planet.name,
      type: planet.type,
      typeLabel: planet.typeLabel,
      description: planet.scan,
      species: planet.species.map((item) => item.name),
      colors: planet.colors,
      atmosphereColor: planet.atmosphere,
      image: planetPortrait(planet),
      characteristics: {
        classification: planet.typeLabel,
        meanTemperature: `${planet.temperature}°C`,
        gravity: `${planet.gravity} g`,
        radius: `${Math.round(planet.radius)} survey units`,
        atmosphere: planet.atmosphereComposition,
        weather: planet.weather,
        primaryResources: planet.resources,
        surfaceHazard: planet.hazard,
        dayLength: `${planet.dayLength} standard hours`,
        estimatedAge: `${planet.age} billion years`,
        waterCoverage: `${planet.waterCoverage}%`,
        rings: planet.rings ? "Present" : "None",
        moons: String(planet.moons),
        biosignatures: String(planet.species.length)
      }
    };
    this.save();
    return fresh;
  }

  discoverSpecies(species, planet) {
    const key = `${planet.id}:${species.id}`;
    const fresh = !this.data.species[key];
    const colorA = `#${species.colorA.getHexString()}`;
    const colorB = `#${species.colorB.getHexString()}`;
    this.data.species[key] = {
      id: key,
      seed: species.seed,
      name: species.name,
      bodyType: species.bodyType,
      description: species.description,
      rarity: species.rarity,
      planet: planet.name,
      colorA,
      colorB,
      image: speciesPortrait({ ...species, colorA, colorB }),
      characteristics: {
        archetype: species.bodyType,
        rarity: species.rarity,
        observedSize: `${species.size.toFixed(2)} explorer units`,
        habitat: species.habitat,
        locomotion: species.movement,
        diet: species.diet,
        communication: species.communication,
        temperament: species.temperament,
        socialStructure: species.social,
        defensiveResponse: species.defense,
        surfaceTexture: species.texture,
        primarySense: species.primarySense,
        symmetry: species.symmetry,
        appendages: String(species.appendages),
        estimatedLifespan: `${species.lifespan} local years`,
        homeworld: planet.name
      }
    };
    this.save();
    return fresh;
  }

  counts() {
    return {
      planets: Object.keys(this.data.planets).length,
      species: Object.keys(this.data.species).length
    };
  }

  save() {
    // Portraits are deterministic from the stored seed and traits. Excluding
    // the encoded SVG string keeps an effectively unbounded index from
    // exhausting localStorage; migrate() restores every image on load.
    const compact = JSON.stringify(this.data, (key, value) => key === "image" ? undefined : value);
    localStorage.setItem(this.key, compact);
  }

  clear() {
    localStorage.removeItem(this.key);
    this.data = EMPTY_INDEX();
  }
}
