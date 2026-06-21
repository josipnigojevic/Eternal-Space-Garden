export class DiscoveryStore {
  constructor(seed) {
    this.seed = seed;
    this.key = `endless-star-garden:${seed}`;
    this.data = this.load();
  }

  load() {
    try {
      return JSON.parse(localStorage.getItem(this.key)) || { planets: {}, species: {}, completed: false };
    } catch {
      return { planets: {}, species: {}, completed: false };
    }
  }

  discoverPlanet(planet) {
    const fresh = !this.data.planets[planet.id];
    this.data.planets[planet.id] = {
      id: planet.id,
      name: planet.name,
      type: planet.type,
      description: planet.scan,
      species: planet.species.map((item) => item.name)
    };
    this.save();
    return fresh;
  }

  discoverSpecies(species, planet) {
    const key = `${planet.id}:${species.id}`;
    const fresh = !this.data.species[key];
    this.data.species[key] = {
      id: key,
      name: species.name,
      bodyType: species.bodyType,
      description: species.description,
      rarity: species.rarity,
      planet: planet.name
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
    localStorage.setItem(this.key, JSON.stringify(this.data));
  }

  clear() {
    localStorage.removeItem(this.key);
    this.data = { planets: {}, species: {}, completed: false };
  }
}
