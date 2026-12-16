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
    this.noiseBuffer = undefined;
    this.nextPulse = 0;
    this.wasPressed = false;
    this.mergedRatio = 0;
  }

  ensureContext() {
    if (!this.context) {
      const Audio = window.AudioContext ?? window.webkitAudioContext;
      if (!Audio) return false;
      this.context = new Audio();
      this.master = this.context.createGain();
      this.master.gain.value = 0.7;
      this.master.connect(this.context.destination);

      // Generate a 1.5s white noise buffer once for crisp crack & knead synthesis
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
    this.nextPulse = 0;
  }

  resume() {
    if (this.context) {
      void this.context.resume().catch(() => {});
    }
  }

  playCrackImpulse(delaySec, freq, gainPeak, duration) {
    const ctx = this.context;
    if (!ctx || !this.noiseBuffer || ctx.state !== "running" || document.hidden) return;
    const now = ctx.currentTime + delaySec;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, now);
    filter.Q.setValueAtTime(2.6, now);

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(1200, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.004);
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
    if (!this.enabled || !this.context || this.context.state !== "running" || document.hidden) return;
    // Stage 1: delicate brittle stress-whitening tick right before rupture
    this.playCrackImpulse(0, 4400 + Math.random() * 2200, 0.22, 0.018);
  }

  playShellThump(delaySec, peak) {
    const ctx = this.context;
    if (!ctx || ctx.state !== "running" || document.hidden) return;
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(195 + Math.random() * 45, now);
    osc.frequency.exponentialRampToValueAtTime(82, now + 0.042);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    osc.connect(env);
    env.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  triggerCrack(count = 1) {
    if (!this.enabled || !this.context || this.context.state !== "running" || document.hidden) return;
    // Stage 2: crisp multi-band snap + short low-mid shell resonance thump
    this.playShellThump(0, Math.min(0.24, 0.12 + count * 0.03));
    const layers = Math.min(4, Math.max(1, count + 1));
    for (let i = 0; i < layers; i += 1) {
      const delay = i * (0.016 + Math.random() * 0.02);
      const freq = 2500 + Math.random() * 3200;
      const peak = Math.max(0.2, 0.56 - i * 0.09);
      const duration = 0.036 + Math.random() * 0.032;
      this.playCrackImpulse(delay, freq, peak, duration);
    }
  }

  playSoftSquish(intensity, released) {
    const ctx = this.context;
    if (!ctx || !this.noiseBuffer || ctx.state !== "running" || document.hidden) return;
    const now = ctx.currentTime;
    const duration = released ? 0.16 : 0.24 + 0.12 * intensity;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    const startFreq = released ? 460 : 320 + intensity * 260;
    const endFreq = released ? 280 : 220 + intensity * 140;
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    filter.Q.setValueAtTime(1.4, now);

    const env = ctx.createGain();
    const peak = released ? 0.07 : 0.06 + 0.14 * intensity;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.03);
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
    if (!this.enabled || !ctx || ctx.state !== "running" || document.hidden) return;
    const now = ctx.currentTime;
    const pressed = pressure > 0;
    const released = this.wasPressed && !pressed;
    this.wasPressed = pressed;
    if (!pressed && !released) return;
    if (pressed && now < this.nextPulse) return;

    const intensity = Math.min(1, Math.max(0, pressure));
    const tactileGain = 0.82 + intensity * 0.18;
    if (this.mode === "crispy") {
      this.playSoftSquish(intensity * tactileGain, released);
      // Stage 3: granular shard-on-shard rustle while pressing/dragging cracked glaze
      if (pressed && Math.random() < 0.6) {
        this.playCrackImpulse(0.008, 3200 + Math.random() * 2400, 0.11 * intensity * (1 + this.mergedRatio * 0.35), 0.026);
        if (Math.random() < 0.5) {
          this.playCrackImpulse(0.045, 3800 + Math.random() * 2000, 0.1 * intensity, 0.022);
        }
      }
      this.nextPulse = now + 0.2;
    } else {
      this.playSoftSquish(intensity * tactileGain, released);
      this.nextPulse = now + 0.24;
    }
  }
}
