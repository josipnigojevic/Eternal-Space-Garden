export class UIManager {
  constructor() {
    this.title = document.querySelector("#title-screen");
    this.seedInput = document.querySelector("#seed-input");
    this.hud = document.querySelector("#hud");
    this.locationName = document.querySelector("#location-name");
    this.locationSubtitle = document.querySelector("#location-subtitle");
    this.nearby = document.querySelector("#nearby-prompt");
    this.nearbyKind = document.querySelector("#nearby-kind");
    this.nearbyName = document.querySelector("#nearby-name");
    this.landKey = document.querySelector("#land-key");
    this.landLabel = document.querySelector("#land-label");
    this.speedValue = document.querySelector("#speed-value");
    this.log = document.querySelector("#discovery-log");
    this.help = document.querySelector("#help-panel");
    this.scan = document.querySelector("#scan-card");
    this.transition = document.querySelector("#transition");
    this.complete = document.querySelector("#expedition-complete");
    this.debug = document.querySelector("#debug-panel");
    this.radar = document.querySelector("#radar");
    this.radarBlips = document.querySelector("#radar-blips");
    this.speedMeter = document.querySelector("#speed-meter");
    this.crosshair = document.querySelector("#crosshair");
    this.footer = document.querySelector(".footer-hints");
    this.currentTab = "planets";
    this.scanTimer = null;
    this.store = null;

    document.querySelector("#random-seed").addEventListener("click", () => {
      const words = ["VELVET", "LUMINOUS", "QUIET", "AMBER", "PRISM", "ORCHID", "HALO", "TIDAL"];
      const nouns = ["GARDEN", "VOYAGE", "NEBULA", "BLOOM", "HORIZON", "ARCHIVE", "DREAM", "LATTICE"];
      this.seedInput.value = `${words[Math.floor(Math.random() * words.length)]}-${nouns[Math.floor(Math.random() * nouns.length)]}-${Math.floor(Math.random() * 999)}`;
    });
    document.querySelector("#start-button").addEventListener("click", () => {
      this.onStart?.(this.seedInput.value.trim() || "LUMINOUS-GARDEN");
    });
    document.querySelector("#log-button").addEventListener("click", () => this.toggleLog());
    document.querySelector("#help-button").addEventListener("click", () => this.toggleHelp());
    document.querySelector("#mute-button").addEventListener("click", () => this.onMute?.());
    document.querySelector("#continue-button").addEventListener("click", () => this.complete.classList.add("hidden"));
    document.querySelector("#clear-save").addEventListener("click", () => {
      if (window.confirm("Clear this seed's expedition archive?")) this.onClear?.();
    });
    document.querySelectorAll("[data-close]").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.close === "log") this.log.classList.add("hidden");
        if (button.dataset.close === "help") this.help.classList.add("hidden");
      });
    });
    document.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-tab]").forEach((tab) => tab.classList.remove("active"));
        button.classList.add("active");
        this.currentTab = button.dataset.tab;
        this.renderLog();
      });
    });
  }

  start(seed, store) {
    this.store = store;
    this.title.classList.remove("visible");
    window.setTimeout(() => this.title.classList.add("hidden"), 850);
    this.hud.classList.remove("hidden");
    this.toast(`Expedition ${seed} initialized`);
    this.updateObjective();
  }

  setMode(mode, planet = null) {
    const surface = mode === "surface";
    this.radar.classList.toggle("hidden", surface);
    this.speedMeter.classList.toggle("hidden", surface);
    this.crosshair.classList.toggle("hidden", surface);
    if (surface) {
      this.locationName.textContent = planet.name;
      this.locationSubtitle.textContent = `${planet.typeLabel} · surface field site`;
      this.footer.innerHTML = "<span><kbd>WASD</kbd> HOVER</span><span><kbd>E</kbd> SCAN</span><span><kbd>R</kbd> RETURN</span>";
    } else {
      this.footer.innerHTML = "<span><kbd>WASD</kbd> MOVE</span><span><kbd>SHIFT</kbd> BOOST</span><span><kbd>H</kbd> HELP</span>";
    }
    this.renderHelp(mode);
  }

  setLocation(name, subtitle) {
    this.locationName.textContent = name;
    this.locationSubtitle.textContent = subtitle;
  }

  setSpeed(speed) {
    this.speedValue.textContent = Math.round(Math.abs(speed));
  }

  setNearby(data) {
    if (!data) {
      this.nearby.classList.add("hidden");
      return;
    }
    this.nearby.classList.remove("hidden");
    this.nearbyKind.textContent = data.kind;
    this.nearbyName.textContent = data.name;
    this.landKey.classList.toggle("hidden", !data.land);
    this.landLabel.classList.toggle("hidden", !data.land);
  }

  setRadar(objects, playerPosition) {
    this.radarBlips.replaceChildren();
    objects.slice(0, 12).forEach((object) => {
      const position = object.worldPosition;
      const dx = position.x - playerPosition.x;
      const dz = position.z - playerPosition.z;
      const scale = 48 / 1600;
      const blip = document.createElement("i");
      blip.className = "radar-blip";
      blip.style.left = `${61 + Math.max(-50, Math.min(50, dx * scale))}px`;
      blip.style.top = `${61 + Math.max(-50, Math.min(50, dz * scale))}px`;
      blip.style.background = object.planet ? object.planet.atmosphere : "#ffffff";
      blip.style.boxShadow = `0 0 7px ${object.planet ? object.planet.atmosphere : "#ffffff"}`;
      this.radarBlips.append(blip);
    });
  }

  toggleLog() {
    this.help.classList.add("hidden");
    this.log.classList.toggle("hidden");
    if (!this.log.classList.contains("hidden")) this.renderLog();
  }

  toggleHelp() {
    this.log.classList.add("hidden");
    this.help.classList.toggle("hidden");
  }

  closePanels() {
    this.log.classList.add("hidden");
    this.help.classList.add("hidden");
  }

  isPanelOpen() {
    return !this.log.classList.contains("hidden") || !this.help.classList.contains("hidden") || !this.complete.classList.contains("hidden");
  }

  renderHelp(mode = "space") {
    document.querySelector("#help-title").textContent = mode === "surface" ? "Surface fieldwork" : "Piloting";
    const controls = mode === "surface"
      ? [["WASD", "Hover across terrain"], ["Mouse drag / arrows", "Look around"], ["Shift", "Quick glide"], ["E", "Scan nearby life or flora"], ["R", "Return to ship"], ["J / Tab", "Discovery archive"], ["M", "Mute music"]]
      : [["W / S", "Forward and reverse thrust"], ["A / D", "Turn ship"], ["Mouse drag", "Free look and steer"], ["Space / Ctrl", "Rise and descend"], ["Shift", "Starlight boost"], ["E", "Scan nearby object"], ["L", "Land when close"], ["J / Tab", "Discovery archive"], ["`", "Debug telemetry"], ["M", "Mute music"]];
    document.querySelector("#help-content").innerHTML = controls.map(([key, value]) => `<div class="control-row"><b>${key}</b><span>${value}</span></div>`).join("");
  }

  showScan({ title, body, tags = [] }) {
    window.clearTimeout(this.scanTimer);
    document.querySelector("#scan-title").textContent = title;
    document.querySelector("#scan-body").textContent = body;
    document.querySelector("#scan-tags").innerHTML = tags.map((tag) => `<span>${tag}</span>`).join("");
    this.scan.classList.remove("hidden");
    this.scanTimer = window.setTimeout(() => this.scan.classList.add("hidden"), 6500);
  }

  async showTransition(text, callback) {
    document.querySelector("#transition-text").textContent = text;
    this.transition.classList.remove("hidden");
    requestAnimationFrame(() => this.transition.classList.add("visible"));
    await this.wait(800);
    callback();
    await this.wait(650);
    this.transition.classList.remove("visible");
    await this.wait(800);
    this.transition.classList.add("hidden");
  }

  renderLog() {
    if (!this.store) return;
    const { planets, species } = this.store.data;
    document.querySelector("#planet-total").textContent = Object.keys(planets).length;
    document.querySelector("#species-total").textContent = Object.keys(species).length;
    const entries = Object.values(this.currentTab === "planets" ? planets : species).reverse();
    const container = document.querySelector("#log-entries");
    if (!entries.length) {
      container.innerHTML = `<div class="empty-log">Nothing catalogued yet.<br />The garden is waiting.</div>`;
      return;
    }
    container.innerHTML = entries.map((entry) => {
      const meta = this.currentTab === "planets"
        ? `${entry.type} · ${entry.species.length} biosignature${entry.species.length === 1 ? "" : "s"}`
        : `${entry.rarity} · ${entry.bodyType} · ${entry.planet}`;
      return `<article class="log-entry"><h4>${entry.name}</h4><span class="meta">${meta}</span><p>${entry.description}</p></article>`;
    }).join("");
  }

  updateObjective() {
    if (!this.store) return;
    const counts = this.store.counts();
    const total = Math.min(counts.planets, 5) + Math.min(counts.species, 10);
    document.querySelector("#objective-count").textContent = `${total} / 15`;
    document.querySelector("#objective-bar").style.width = `${(total / 15) * 100}%`;
    document.querySelector("#planet-total").textContent = counts.planets;
    document.querySelector("#species-total").textContent = counts.species;
    if (counts.planets >= 5 && counts.species >= 10 && !this.store.data.completed) {
      this.store.data.completed = true;
      this.store.save();
      this.complete.classList.remove("hidden");
    }
  }

  toggleDebug() {
    this.debug.classList.toggle("hidden");
  }

  updateDebug({ chunk, activeChunks, fps, seed, mode }) {
    this.debug.innerHTML = `MODE ${mode.toUpperCase()}<br>CHUNK ${chunk.x}, ${chunk.z}<br>ACTIVE ${activeChunks} / 9<br>FPS ${fps}<br>SEED ${seed}`;
  }

  setMuted(muted) {
    document.querySelector("#mute-button").textContent = muted ? "×" : "♫";
    this.toast(muted ? "Sound garden muted" : "Sound garden awakened");
  }

  toast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.querySelector("#toast-container").append(toast);
    window.setTimeout(() => toast.remove(), 3200);
  }

  wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }
}
