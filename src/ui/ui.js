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
    this.log = document.querySelector("#space-index");
    this.help = document.querySelector("#help-panel");
    this.scan = document.querySelector("#scan-card");
    this.transition = document.querySelector("#transition");
    this.debug = document.querySelector("#debug-panel");
    this.radar = document.querySelector("#radar");
    this.radarBlips = document.querySelector("#radar-blips");
    this.speedMeter = document.querySelector("#speed-meter");
    this.crosshair = document.querySelector("#crosshair");
    this.footer = document.querySelector(".footer-hints");
    this.mobileControls = document.querySelector("#mobile-controls");
    this.mobileContextAction = document.querySelector("#mobile-context-action");
    this.alienSubtitle = document.querySelector("#alien-subtitle");
    this.currentTab = "planets";
    this.selectedIndexId = null;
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
    document.querySelector("#fullscreen-button").addEventListener("click", () => this.toggleFullscreen());
    document.querySelector("#mobile-log-button").addEventListener("click", () => this.toggleLog());
    document.querySelector("#mobile-help-button").addEventListener("click", () => this.toggleHelp());
    document.querySelector("#mobile-mute-button").addEventListener("click", () => this.onMute?.());
    document.querySelector("#mobile-fullscreen-button").addEventListener("click", () => this.toggleFullscreen());
    document.addEventListener("fullscreenchange", () => {
      this.updateFullscreenButtons();
      this.onFullscreenChange?.();
    });
    document.addEventListener("webkitfullscreenchange", () => {
      this.updateFullscreenButtons();
      this.onFullscreenChange?.();
    });
    document.querySelector("#clear-save").addEventListener("click", () => {
      if (window.confirm("Clear every scanned record for this universe seed?")) this.onClear?.();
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
        this.selectedIndexId = null;
        this.renderIndex();
      });
    });
  }

  start(seed, store) {
    this.store = store;
    this.title.classList.remove("visible");
    window.setTimeout(() => this.title.classList.add("hidden"), 850);
    this.hud.classList.remove("hidden");
    this.toast(`Expedition ${seed} initialized`);
    this.updateIndexCounts();
  }

  setMode(mode, planet = null) {
    const surface = mode === "surface";
    this.mobileControls.classList.toggle("surface", surface);
    this.mobileContextAction.dataset.inputCode = surface ? "KeyR" : "KeyL";
    this.mobileContextAction.querySelector("span").textContent = surface ? "RETURN" : "LAND";
    this.mobileContextAction.querySelector("i").textContent = surface ? "↥" : "↧";
    this.radar.classList.toggle("hidden", surface);
    this.speedMeter.classList.toggle("hidden", surface);
    this.crosshair.classList.toggle("hidden", surface);
    if (surface) {
      this.locationName.textContent = planet.name;
      this.locationSubtitle.textContent = `${planet.typeLabel} · surface field site`;
      this.footer.innerHTML = "<span><kbd>WASD</kbd> HOVER</span><span><kbd>F</kbd> LIGHT</span><span><kbd>E</kbd> SCAN</span><span><kbd>R</kbd> RETURN</span>";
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
      const scale = 48 / 9000;
      const blip = document.createElement("i");
      blip.className = "radar-blip";
      blip.style.left = `${61 + Math.max(-50, Math.min(50, dx * scale))}px`;
      blip.style.top = `${61 + Math.max(-50, Math.min(50, dz * scale))}px`;
      const color = object.planet?.atmosphere || object.star?.color || "#ffffff";
      blip.style.background = color;
      blip.style.boxShadow = `0 0 7px ${color}`;
      this.radarBlips.append(blip);
    });
  }

  toggleLog() {
    this.help.classList.add("hidden");
    this.log.classList.toggle("hidden");
    if (!this.log.classList.contains("hidden")) this.renderIndex();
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
    return !this.log.classList.contains("hidden") || !this.help.classList.contains("hidden");
  }

  renderHelp(mode = "space") {
    document.querySelector("#help-title").textContent = mode === "surface" ? "Surface fieldwork" : "Piloting";
    const controls = mode === "surface"
      ? [["WASD", "Hover across terrain"], ["Mouse drag / arrows", "Look around"], ["Shift", "Quick glide"], ["F", "Toggle drone flashlight"], ["E", "Scan nearby life or flora"], ["R", "Return to ship"], ["J / Tab", "Space Index"], ["M", "Mute music"]]
      : [["W / S", "Forward and reverse thrust"], ["A / D", "Turn ship"], ["Mouse drag", "Free look and steer"], ["Space / Ctrl", "Rise and descend"], ["Shift", "Starlight boost"], ["E", "Scan nearby object"], ["L", "Land when close"], ["J / Tab", "Space Index"], ["`", "Debug telemetry"], ["M", "Mute music"]];
    controls.push(["Touch", "Left joystick moves; drag the right side to look"]);
    document.querySelector("#help-content").innerHTML = controls.map(([key, value]) => `<div class="control-row"><b>${key}</b><span>${value}</span></div>`).join("");
  }

  showAlienSubtitle(settlement, phrase) {
    document.querySelector("#alien-speaker").textContent = `${settlement.language} · TRANSLATION PENDING`;
    document.querySelector("#alien-speech").textContent = phrase;
    this.alienSubtitle.classList.remove("hidden");
  }

  hideAlienSubtitle() {
    this.alienSubtitle.classList.add("hidden");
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

  renderIndex() {
    if (!this.store) return;
    const { planets, species, settlements } = this.store.data;
    document.querySelector("#planet-total").textContent = Object.keys(planets).length;
    document.querySelector("#species-total").textContent = Object.keys(species).length;
    document.querySelector("#settlement-total").textContent = Object.keys(settlements).length;
    const collection = this.currentTab === "planets" ? planets : this.currentTab === "species" ? species : settlements;
    const entries = Object.values(collection).reverse();
    const container = document.querySelector("#index-entries");
    if (!entries.length) {
      const emptyName = this.currentTab === "planets" ? "worlds" : this.currentTab === "species" ? "lifeforms" : "settlements";
      container.innerHTML = `<div class="empty-log">No ${emptyName} indexed yet.<br />Scan discoveries to preserve them here.</div>`;
      this.renderIndexDetail(null);
      return;
    }
    if (!this.selectedIndexId || !entries.some((entry) => entry.id === this.selectedIndexId)) {
      this.selectedIndexId = entries[0].id;
    }
    container.innerHTML = entries.map((entry) => {
      const meta = this.currentTab === "planets"
        ? `${entry.type} · ${entry.characteristics?.starSystem || "system unresolved"} · ${entry.species.length} biosignature${entry.species.length === 1 ? "" : "s"}`
        : this.currentTab === "species"
          ? `${entry.rarity} · ${entry.bodyType} · ${entry.planet}`
          : `${entry.rarity} · ${entry.language} · ${entry.planet}`;
      return `<button class="index-card ${entry.id === this.selectedIndexId ? "active" : ""}" data-index-id="${entry.id}">
        <img src="${entry.image}" alt="" />
        <span><strong>${entry.name}</strong><small>${meta}</small></span>
      </button>`;
    }).join("");
    container.querySelectorAll("[data-index-id]").forEach((button) => {
      button.addEventListener("click", () => {
        this.selectedIndexId = button.dataset.indexId;
        this.renderIndex();
      });
    });
    this.renderIndexDetail(entries.find((entry) => entry.id === this.selectedIndexId));
  }

  renderIndexDetail(entry) {
    const detail = document.querySelector("#index-detail");
    if (!entry) {
      detail.innerHTML = `<div class="empty-index-detail"><span>◎</span><p>Select a scanned record to inspect its complete survey data.</p></div>`;
      return;
    }
    const characteristics = Object.entries(entry.characteristics || {});
    detail.innerHTML = `
      <div class="index-hero">
        <img src="${entry.image}" alt="Procedural survey portrait of ${entry.name}" />
        <div class="index-hero-shade"></div>
        <div class="index-title">
          <span>${this.currentTab === "planets" ? entry.typeLabel || entry.type : this.currentTab === "species" ? `${entry.rarity} lifeform` : `${entry.rarity} humanoid settlement`}</span>
          <h3>${entry.name}</h3>
          ${this.currentTab !== "planets" ? `<small>FIRST RECORDED ON ${entry.planet}</small>` : ""}
        </div>
      </div>
      <div class="index-record">
        <p class="index-description">${entry.description}</p>
        <div class="characteristic-grid">
          ${characteristics.map(([key, value]) => `
            <div><span>${humanize(key)}</span><strong>${value}</strong></div>
          `).join("")}
        </div>
        ${entry.species?.length ? `
          <div class="associated-species">
            <span>REGISTERED BIOSIGNATURES</span>
            <p>${entry.species.join(" · ")}</p>
          </div>
        ` : ""}
        ${entry.phrase ? `
          <div class="associated-species">
            <span>RECORDED LANGUAGE SAMPLE · ${entry.language}</span>
            <p>“${entry.phrase}”<br />${entry.translation}</p>
          </div>
        ` : ""}
      </div>
    `;
  }

  updateIndexCounts() {
    if (!this.store) return;
    const counts = this.store.counts();
    document.querySelector("#planet-total").textContent = counts.planets;
    document.querySelector("#species-total").textContent = counts.species;
    document.querySelector("#settlement-total").textContent = counts.settlements;
  }

  toggleDebug() {
    this.debug.classList.toggle("hidden");
  }

  async toggleFullscreen() {
    const root = document.documentElement;
    const active = document.fullscreenElement || document.webkitFullscreenElement;
    try {
      if (active) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) await exit.call(document);
      } else {
        const request = root.requestFullscreen || root.webkitRequestFullscreen;
        if (!request) {
          this.toast("Fullscreen is not supported by this browser");
          return;
        }
        await request.call(root, { navigationUI: "hide" });
      }
    } catch {
      this.toast("Fullscreen could not be opened");
    }
  }

  updateFullscreenButtons() {
    const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    for (const selector of ["#fullscreen-button", "#mobile-fullscreen-button"]) {
      const button = document.querySelector(selector);
      if (!button) continue;
      button.textContent = active ? "×" : "⛶";
      button.setAttribute("aria-label", active ? "Exit fullscreen" : "Enter fullscreen");
    }
  }

  updateDebug({
    chunk,
    activeChunks,
    chunkLimit = 27,
    loadedChunks = activeChunks,
    queuedChunks = 0,
    lastGenerationMs = 0,
    fps,
    seed,
    mode
  }) {
    const coordinates = chunk.y === null || chunk.y === undefined
      ? `${chunk.x}, ${chunk.z}`
      : `${chunk.x}, ${chunk.y}, ${chunk.z}`;
    this.debug.innerHTML = `MODE ${mode.toUpperCase()}<br>CHUNK ${coordinates}<br>ACTIVE ${activeChunks} / ${chunkLimit}<br>LOADED ${loadedChunks} · QUEUED ${queuedChunks}<br>LAST GEN ${lastGenerationMs.toFixed(1)} ms<br>FPS ${fps}<br>SEED ${seed}`;
  }

  setMuted(muted) {
    document.querySelector("#mute-button").textContent = muted ? "×" : "♫";
    document.querySelector("#mobile-mute-button").textContent = muted ? "×" : "♫";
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

function humanize(value) {
  return value.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
}
