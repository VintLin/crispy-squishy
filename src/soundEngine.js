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

  triggerCrack(count = 1) {
    if (!this.enabled || !this.context || this.context.state !== "running" || document.hidden) return;
    const layers = Math.min(4, Math.max(1, count + 1));
    for (let i = 0; i < layers; i += 1) {
      const delay = i * (0.018 + Math.random() * 0.022);
      const freq = 2400 + Math.random() * 2800;
      const peak = Math.max(0.18, 0.52 - i * 0.09);
      const duration = 0.04 + Math.random() * 0.035;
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
    if (this.mode === "crispy") {
      this.playSoftSquish(intensity, released);
      if (pressed && Math.random() < 0.45 * (1 - this.mergedRatio * 0.5)) {
        this.playCrackImpulse(0.01, 2800 + Math.random() * 2200, 0.16 * intensity, 0.032);
      }
      this.nextPulse = now + 0.22;
    } else {
      this.playSoftSquish(intensity, released);
      this.nextPulse = now + 0.28;
    }
  }
}
