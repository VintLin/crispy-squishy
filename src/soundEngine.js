/**
 * Procedural Web Audio synthesizer for crispy glaze cracks and soft dough kneading.
 * Zero external audio files required.
 */
export class SoundEngine {
  constructor() {
    this.enabled = false;
    this.mode = "crispy";
    this.context = undefined;
    this.master = undefined;
    this.compressor = undefined;
    this.noiseBuffer = undefined;
    this.nextPulse = 0;
    this.nextCrack = 0;
    this.nextMicroCreak = 0;
    this.wasPressed = false;
    this.mergedRatio = 0;
    this.pressure = 0;
    this.lastPressureAt = 0;
  }

  ensureContext() {
    if (!this.context) {
      const Audio = window.AudioContext ?? window.webkitAudioContext;
      if (!Audio) return false;
      this.context = new Audio();

      // A gentle compressor keeps several simultaneous shard sounds comfortable
      // on phone speakers when multiple fingers land at once.
      this.master = this.context.createGain();
      this.master.gain.value = 0.64;
      this.compressor = this.context.createDynamicsCompressor();
      this.compressor.threshold.value = -18;
      this.compressor.knee.value = 10;
      this.compressor.ratio.value = 5;
      this.compressor.attack.value = 0.003;
      this.compressor.release.value = 0.18;
      this.master.connect(this.compressor);
      this.compressor.connect(this.context.destination);

      // Generate a 1.5s white noise buffer once for crack and knead synthesis.
      const length = Math.floor(this.context.sampleRate * 1.5);
      const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return true;
  }

  async enable() {
    if (!this.ensureContext()) return false;
    try {
      await this.context.resume();
      this.enabled = true;
      return true;
    } catch {
      this.enabled = false;
      return false;
    }
  }

  setMode(nextMode) {
    this.mode = nextMode;
  }

  setMergedRatio(ratio) {
    this.mergedRatio = Math.max(0, Math.min(1, ratio));
  }

  async disable(suspend = true) {
    this.enabled = false;
    this.quiet();
    if (suspend) {
      await this.context?.suspend().catch(() => {});
    }
  }

  quiet() {
    this.wasPressed = false;
    this.pressure = 0;
    this.lastPressureAt = 0;
    this.nextPulse = 0;
    this.nextCrack = 0;
    this.nextMicroCreak = 0;
  }

  resume() {
    if (this.context) {
      void this.context.resume().catch(() => {});
    }
  }

  isReady() {
    return Boolean(this.enabled && this.context && this.context.state === "running" && !document.hidden);
  }

  playCrackImpulse(delaySec, freq, gainPeak, duration) {
    const ctx = this.context;
    if (!this.isReady() || !this.noiseBuffer) return;
    const now = ctx.currentTime + delaySec;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, now);
    filter.Q.setValueAtTime(2.8, now);

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(1400, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.0025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(hp);
    hp.connect(env);
    env.connect(this.master);

    const offset = Math.random() * Math.max(0.1, this.noiseBuffer.duration - duration - 0.05);
    src.start(now, offset, duration + 0.02);
    src.stop(now + duration + 0.02);
  }

  triggerMicroCreak() {
    if (!this.isReady()) return;
    const now = this.context.currentTime;
    if (now < this.nextMicroCreak) return;
    this.nextMicroCreak = now + 0.045;
    // A restrained high tick suggests stress in the glaze without sounding like
    // a repeated digital click during a long drag.
    this.playCrackImpulse(0, 4200 + Math.random() * 2400, 0.105, 0.024);
  }

  triggerCrack(count = 1) {
    if (!this.isReady()) return;
    const now = this.context.currentTime;
    if (now < this.nextCrack) return;
    this.nextCrack = now + Math.max(0.075, 0.15 - count * 0.012);

    const pressureScale = 0.82 + this.pressure * 0.18;
    const embeddedScale = 1 - this.mergedRatio * 0.28;
    // Fractures use only short high-frequency layers. There is deliberately no
    // tonal impact layer, so a crack cannot turn into a drum-like thump.
    const layers = Math.min(3, Math.max(1, count + 1));
    for (let i = 0; i < layers; i += 1) {
      const delay = i * (0.014 + Math.random() * 0.016);
      const freq = 2400 + Math.random() * 3300;
      const peak = (0.26 - i * 0.045) * pressureScale * embeddedScale;
      const duration = 0.034 + Math.random() * 0.026;
      this.playCrackImpulse(delay, freq, peak, duration);
    }
  }

  playSoftSquish(intensity, released) {
    const ctx = this.context;
    if (!this.isReady() || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const duration = released ? 0.2 : 0.22 + 0.14 * intensity;
    const dampedIntensity = intensity * (1 - this.mergedRatio * 0.16);

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    const startFreq = released ? 620 : 480 + dampedIntensity * 260;
    const endFreq = released ? 320 : 320 + dampedIntensity * 150;
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    filter.Q.setValueAtTime(0.75, now);

    const env = ctx.createGain();
    const peak = released ? 0.032 : 0.028 + 0.07 * dampedIntensity;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.master);

    const offset = Math.random() * Math.max(0.1, this.noiseBuffer.duration - duration - 0.05);
    src.start(now, offset, duration + 0.02);
    src.stop(now + duration + 0.02);

  }

  update(pressure) {
    const ctx = this.context;
    if (!this.isReady()) return;
    const now = ctx.currentTime;
    const rawPressure = Math.min(1, Math.max(0, pressure));
    const deltaTime = this.lastPressureAt ? Math.min(0.1, Math.max(0.001, now - this.lastPressureAt)) : 1 / 60;
    this.lastPressureAt = now;
    const smoothing = 1 - Math.exp(-deltaTime / 0.045);
    this.pressure += (rawPressure - this.pressure) * smoothing;

    const pressed = rawPressure > 0.018;
    const released = this.wasPressed && !pressed;
    this.wasPressed = pressed;
    if (!pressed && !released) return;
    if (pressed && now < this.nextPulse) return;

    const intensity = Math.min(1, Math.max(0, this.pressure));
    const tactileGain = 0.84 + intensity * 0.16;
    this.playSoftSquish(intensity * tactileGain, released);

    if (this.mode === "crispy" && pressed) {
      // Small shard friction is sparse and quiet. Actual fracture events use
      // triggerCrack, so a long press does not turn into a stream of loud pops.
      if (Math.random() < 0.48) {
        this.playCrackImpulse(0.008, 3000 + Math.random() * 2400, 0.065 * intensity, 0.03);
        if (intensity > 0.58 && Math.random() < 0.28) {
          this.playCrackImpulse(0.038, 3600 + Math.random() * 1900, 0.052 * intensity, 0.026);
        }
      }
    }
    this.nextPulse = now + (released ? 0.12 : this.mode === "crispy" ? 0.18 : 0.22);
  }
}
