const MOODS = {
  rocky: [0, 2, 5, 7, 10],
  ice: [0, 2, 7, 9],
  jungle: [0, 4, 7, 9, 11],
  ocean: [0, 2, 5, 7, 9],
  crystal: [0, 4, 7, 9, 14],
  desert: [0, 2, 7, 9],
  toxic: [0, 1, 6, 8, 10],
  gas: [0, 5, 7, 10],
  rogue: [0, 2, 5, 9],
  space: [0, 2, 7, 9, 11]
};

const ROOTS = {
  rocky: 48,
  ice: 50,
  jungle: 48,
  ocean: 46,
  crystal: 50,
  desert: 45,
  toxic: 47,
  gas: 43,
  rogue: 41,
  space: 45
};

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.music = null;
    this.muted = false;
    this.phraseTimer = null;
    this.noteTimers = [];
    this.step = 0;
    this.mood = "space";
    this.padVoices = [];
  }

  async start() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.48;
    this.master.connect(this.ctx.destination);

    this.music = this.ctx.createGain();
    this.music.gain.value = 0.19;
    this.music.connect(this.master);

    this.wash = this.ctx.createBiquadFilter();
    this.wash.type = "lowpass";
    this.wash.frequency.value = 1050;
    this.wash.Q.value = 0.55;

    this.reverb = this.ctx.createConvolver();
    this.reverb.buffer = this.createReverbImpulse(4.8, 2.6);
    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.value = 0.42;
    this.dryGain = this.ctx.createGain();
    this.dryGain.gain.value = 0.72;

    this.wash.connect(this.dryGain).connect(this.music);
    this.wash.connect(this.reverb).connect(this.reverbGain).connect(this.music);

    [0, 7, 12].forEach((interval, index) => this.createPadVoice(interval, index));
    this.retunePads();
    this.scheduleNextPhrase(1.8);
    await this.ctx.resume();
  }

  createReverbImpulse(seconds, decay) {
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buffer = this.ctx.createBuffer(2, length, this.ctx.sampleRate);
    for (let channel = 0; channel < 2; channel += 1) {
      const data = buffer.getChannelData(channel);
      for (let index = 0; index < length; index += 1) {
        const envelope = Math.pow(1 - index / length, decay);
        data[index] = (this.unit(index * 2 + channel * 7919) * 2 - 1) * envelope * (channel ? 0.86 : 1);
      }
    }
    return buffer;
  }

  createPadVoice(interval, index) {
    const oscillator = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    oscillator.type = index === 1 ? "triangle" : "sine";
    oscillator.detune.value = (index - 1) * 5;
    filter.type = "lowpass";
    filter.frequency.value = 520 + index * 120;
    gain.gain.value = index === 0 ? 0.012 : 0.008;
    oscillator.connect(filter).connect(gain).connect(this.wash);
    oscillator.start();
    this.padVoices.push({ oscillator, gain, interval });
  }

  scheduleNextPhrase(delaySeconds) {
    window.clearTimeout(this.phraseTimer);
    this.phraseTimer = window.setTimeout(() => {
      if (!this.ctx) return;
      if (!this.muted) this.playPhrase();
      const quietSpace = 5.8 + this.unit(this.step + 41) * 8.5;
      this.scheduleNextPhrase(quietSpace);
    }, delaySeconds * 1000);
  }

  playPhrase() {
    const scale = MOODS[this.mood] || MOODS.space;
    const root = ROOTS[this.mood] || ROOTS.space;
    const noteCount = 2 + Math.floor(this.unit(this.step + 3) * 4);
    const spacing = 0.78 + this.unit(this.step + 7) * 0.72;
    const phraseStart = this.ctx.currentTime + 0.08;
    for (let index = 0; index < noteCount; index += 1) {
      const sequenceIndex = this.step + index * 3;
      const scaleDegree = scale[Math.floor(this.unit(sequenceIndex + 11) * scale.length)];
      const octave = this.unit(sequenceIndex + 19) > 0.78 ? 12 : 0;
      const note = root + 12 + scaleDegree + octave;
      this.playSoftKey(note, phraseStart + index * spacing, 4.4 + this.unit(sequenceIndex) * 2.6);
      if (index === 0 && this.unit(sequenceIndex + 29) > 0.48) {
        this.playSoftKey(root + scale[0], phraseStart + 0.04, 6.8, 0.32);
      }
    }
    this.step += noteCount + 1;
  }

  playSoftKey(note, start, duration, volumeScale = 1) {
    const output = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2100, start);
    filter.frequency.exponentialRampToValueAtTime(520, start + Math.min(3.4, duration * 0.7));
    output.gain.setValueAtTime(0.0001, start);
    output.gain.exponentialRampToValueAtTime(0.042 * volumeScale, start + 0.028);
    output.gain.exponentialRampToValueAtTime(0.018 * volumeScale, start + 0.42);
    output.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    output.connect(filter).connect(this.wash);

    [
      { ratio: 1, type: "triangle", gain: 1 },
      { ratio: 2, type: "sine", gain: 0.2 },
      { ratio: 3, type: "sine", gain: 0.07 }
    ].forEach((partial) => {
      const oscillator = this.ctx.createOscillator();
      const partialGain = this.ctx.createGain();
      oscillator.type = partial.type;
      oscillator.frequency.value = this.midi(note) * partial.ratio;
      oscillator.detune.value = (this.unit(note * partial.ratio + this.step) - 0.5) * 3;
      partialGain.gain.value = partial.gain;
      oscillator.connect(partialGain).connect(output);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.1);
    });
  }

  setMood(type) {
    this.mood = type || "space";
    if (!this.ctx) return;
    const target = type === "toxic" ? 680 : type === "crystal" ? 1450 : type === "rogue" ? 540 : 1050;
    this.wash.frequency.setTargetAtTime(target, this.ctx.currentTime, 3.5);
    this.retunePads();
  }

  retunePads() {
    if (!this.ctx) return;
    const root = ROOTS[this.mood] || ROOTS.space;
    const now = this.ctx.currentTime;
    this.padVoices.forEach((voice) => {
      voice.oscillator.frequency.setTargetAtTime(this.midi(root + voice.interval), now, 3.8);
    });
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
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.48, this.ctx.currentTime, 0.08);
    }
    return this.muted;
  }

  midi(note) {
    return 440 * 2 ** ((note - 69) / 12);
  }

  unit(index) {
    const value = Math.sin(index * 91.173 + 18.73) * 43758.5453;
    return value - Math.floor(value);
  }
}
