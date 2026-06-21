const MOODS = {
  rocky: [0, 3, 7, 10],
  ice: [0, 2, 7, 9],
  jungle: [0, 4, 7, 11],
  ocean: [0, 2, 5, 9],
  crystal: [0, 4, 7, 9, 14],
  desert: [0, 3, 7, 8],
  toxic: [0, 1, 6, 10],
  gas: [0, 5, 7, 10],
  space: [0, 2, 7, 9]
};

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.music = null;
    this.muted = false;
    this.timer = null;
    this.step = 0;
    this.mood = "space";
  }

  async start() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.48;
    this.master.connect(this.ctx.destination);

    this.music = this.ctx.createGain();
    this.music.gain.value = 0.24;
    this.music.connect(this.master);

    const wash = this.ctx.createBiquadFilter();
    wash.type = "lowpass";
    wash.frequency.value = 900;
    wash.Q.value = 0.8;
    wash.connect(this.music);
    this.wash = wash;

    [48, 55, 62].forEach((midi, index) => this.createPad(midi, index));
    this.timer = window.setInterval(() => this.arpeggiate(), 820);
    await this.ctx.resume();
  }

  createPad(midi, index) {
    const oscillator = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    oscillator.type = index === 1 ? "triangle" : "sine";
    oscillator.frequency.value = this.midi(midi);
    oscillator.detune.value = (index - 1) * 7;
    gain.gain.value = 0.025;
    oscillator.connect(gain).connect(this.wash);
    oscillator.start();
  }

  arpeggiate() {
    if (!this.ctx || this.muted) return;
    const scale = MOODS[this.mood] || MOODS.space;
    const note = 60 + scale[this.step % scale.length] + (this.step % 7 === 5 ? 12 : 0);
    this.step += 1;
    const now = this.ctx.currentTime;
    const oscillator = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = this.midi(note);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(360, now + 2.8);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
    oscillator.connect(filter).connect(gain).connect(this.music);
    oscillator.start(now);
    oscillator.stop(now + 3.3);
  }

  setMood(type) {
    this.mood = type || "space";
    if (this.wash && this.ctx) {
      const target = type === "toxic" ? 620 : type === "crystal" ? 1800 : 1000;
      this.wash.frequency.setTargetAtTime(target, this.ctx.currentTime, 2);
    }
  }

  sound(kind) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const oscillator = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    oscillator.connect(gain).connect(this.master);
    const configs = {
      scan: [440, 880, 0.7, "sine"],
      land: [180, 70, 1.7, "triangle"],
      return: [90, 360, 1.4, "sine"],
      discovery: [523, 1046, 1.2, "sine"],
      boost: [80, 130, 0.3, "sawtooth"]
    };
    const [from, to, duration, type] = configs[kind] || configs.scan;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, now);
    oscillator.frequency.exponentialRampToValueAtTime(to, now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(kind === "boost" ? 0.05 : 0.14, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.05);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.48, this.ctx.currentTime, 0.05);
    }
    return this.muted;
  }

  midi(note) {
    return 440 * 2 ** ((note - 69) / 12);
  }
}
