import { planetPortrait, settlementPortrait, speciesPortrait } from "./portraits.js";

const EMPTY_INDEX = () => ({ planets: {}, species: {}, settlements: {}, version: 3 });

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
      settlements: data.settlements || {},
      version: 3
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
    for (const entry of Object.values(migrated.settlements)) {
      entry.characteristics ||= {};
      entry.image ||= settlementPortrait(entry);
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
        planetComposition: planet.composition || "Unresolved",
        primaryResources: planet.resources,
        surfaceHazard: planet.hazard,
        dayLength: `${planet.dayLength} standard hours`,
        estimatedAge: `${planet.age} billion years`,
        starSystem: planet.starSystem ? `${planet.starSystem} · ${planet.star.typeLabel}` : "None · Unbound",
        parentStar: planet.star ? `${planet.star.name} · ${planet.star.typeLabel}` : "None",
        orbitalDistance: planet.orbitDistance
          ? `${Math.round(planet.orbitDistance)} survey units`
          : "Unbound drift",
        stellarIrradiance: `${(planet.stellarIrradiance ?? 1).toFixed(2)} garden light`,
        waterCoverage: `${planet.waterCoverage}%`,
        rings: planet.rings ? "Present" : "None",
        moons: String(planet.moons),
        biosignatures: String(planet.species.length),
        structuredSignals: planet.settlement ? "Unconfirmed surface source" : "None detected"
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

  discoverSettlement(settlement, planet) {
    const fresh = !this.data.settlements[settlement.id];
    this.data.settlements[settlement.id] = {
      id: settlement.id,
      seed: settlement.seed,
      name: settlement.name,
      planet: planet.name,
      language: settlement.language,
      rarity: settlement.rarity,
      description: settlement.description,
      phrase: settlement.phrases[0],
      translation: settlement.translation,
      structures: settlement.structures,
      inhabitants: settlement.inhabitants,
      colors: settlement.colors,
      atmosphere: settlement.atmosphere,
      image: settlementPortrait(settlement),
      characteristics: {
        classification: "Peaceful humanoid settlement",
        rarity: settlement.rarity,
        homeworld: planet.name,
        cultureLanguage: settlement.language,
        observedPopulation: `${settlement.inhabitants} inhabitants in survey range`,
        architecture: settlement.structures.join(", "),
        disposition: "Mysterious, peaceful, observant",
        translationConfidence: "Low",
        recordedPhrase: settlement.phrases[0]
      }
    };
    this.save();
    return fresh;
  }

  counts() {
    return {
      planets: Object.keys(this.data.planets).length,
      species: Object.keys(this.data.species).length,
      settlements: Object.keys(this.data.settlements).length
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
