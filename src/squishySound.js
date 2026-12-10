export class SquishySound {
  constructor() {
    this.enabled = false;
    this.mode = "crunchy";
    this.recordings = new Map();
    this.context = undefined;
    this.master = undefined;
    this.sources = new Set();
    this.generation = 0;
    this.nextPulse = 0;
    this.wasPressed = false;
    this.mergedRatio = 0;
  }

  async loadBuffer(key, filename) {
    if (this.recordings.has(key)) return this.recordings.get(key);
    const url = `${import.meta.env.BASE_URL}audio/${filename}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error("Recording unavailable");
    const recording = await this.context.decodeAudioData(await response.arrayBuffer());
    if (recording.duration < 2) throw new Error("Recording too short");
    this.recordings.set(key, recording);
    return recording;
  }

  async enable() {
    const generation = ++this.generation;
    try {
      if (!this.context) {
        const Audio = window.AudioContext ?? window.webkitAudioContext;
        if (!Audio) return false;
        this.context = new Audio();
        this.master = this.context.createGain();
        this.master.gain.value = 0.65;
        this.master.connect(this.context.destination);
      }
      void this.context.resume().catch(() => {});
      // Load both crinkle and gel so Crispy mode can crossfade from crunch to soft knead
      await Promise.all([
        this.loadBuffer("crunchy", "crinkle.mp3"),
        this.loadBuffer("gel", "gel.mp3"),
      ]);
      if (generation !== this.generation) return false;
      this.enabled = true;
      return true;
    } catch {
      if (generation !== this.generation) return false;
      this.enabled = false;
      this.quiet();
      await this.context?.suspend().catch(() => {});
      return false;
    }
  }

  setMode(nextMode) {
    if (this.mode === nextMode) return;
    this.mode = nextMode;
    this.quiet();
  }

  setMergedRatio(ratio) {
    this.mergedRatio = Math.max(0, Math.min(1, ratio));
  }

  playExcerpt(buffer, { duration, rate, peak, attack = 0.025 }) {
    const ctx = this.context;
    if (!ctx || !buffer || ctx.state !== "running" || document.hidden) return;
    const now = ctx.currentTime;
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peak, now + attack);
    gain.gain.setValueAtTime(peak, Math.max(now + attack, now + duration - 0.09));
    gain.gain.linearRampToValueAtTime(0.001, now + duration);
    source.connect(gain);
    gain.connect(this.master);
    this.sources.add(source);
    source.onended = () => {
      this.sources.delete(source);
      source.disconnect();
      gain.disconnect();
    };
    const maxOffset = Math.max(0, buffer.duration - duration * rate);
    source.start(now, Math.random() * maxOffset, duration * rate);
  }

  triggerCrack(count = 1) {
    if (!this.enabled || !this.context || this.context.state !== "running" || document.hidden) return;
    const buf = this.recordings.get("crunchy");
    if (!buf) return;
    const layers = Math.min(3, Math.max(1, count));
    for (let i = 0; i < layers; i += 1) {
      const delayMs = i * 28;
      window.setTimeout(() => {
        if (!this.enabled) return;
        this.playExcerpt(buf, {
          duration: 0.2 + Math.random() * 0.08,
          rate: 1.04 + i * 0.08 + Math.random() * 0.14,
          peak: Math.max(0.25, 0.58 - i * 0.12),
          attack: 0.012,
        });
      }, delayMs);
    }
  }

  async disable(suspend = true) {
    this.generation += 1;
    this.enabled = false;
    this.quiet();
    if (suspend) {
      await this.context?.suspend().catch(() => {});
    }
  }

  quiet() {
    for (const source of this.sources) {
      try {
        source.stop();
      } catch {
        // Already ended.
      }
    }
    this.sources.clear();
    this.wasPressed = false;
    this.nextPulse = 0;
  }

  resume() {
    if (this.context) {
      void this.context.resume().catch(() => {});
    }
  }

  update(shape, pressure) {
    const ctx = this.context;
    if (!this.enabled || !ctx || ctx.state !== "running" || document.hidden) return;
    const now = ctx.currentTime;
    const pressed = pressure > 0;
    const released = this.wasPressed && !pressed;
    this.wasPressed = pressed;
    if (!pressed && !released) return;
    if (pressed && now < this.nextPulse) return;
    if (this.sources.size >= 3) return;

    const intensity = Math.min(1, Math.max(0, pressure));
    const crunchBuf = this.recordings.get("crunchy");
    const gelBuf = this.recordings.get("gel");

    if (this.mode === "crunchy") {
      // Crossfade from crisp crunch to soft dough knead as shell merges into dough
      const crunchWeight = 1 - this.mergedRatio * 0.78;
      const gelWeight = 0.25 + this.mergedRatio * 0.75;
      const duration = released ? 0.24 : 0.58 + 0.22 * intensity;
      if (crunchBuf && crunchWeight > 0.15) {
        this.playExcerpt(crunchBuf, {
          duration,
          rate: 0.94 + Math.random() * 0.12,
          peak: (released ? 0.08 : 0.18 + 0.36 * intensity) * crunchWeight,
        });
      }
      if (gelBuf && gelWeight > 0.2) {
        this.playExcerpt(gelBuf, {
          duration: released ? 0.28 : 0.85 + 0.25 * intensity,
          rate: 0.96,
          peak: (released ? 0.08 : 0.14 + 0.32 * intensity) * gelWeight,
        });
      }
      this.nextPulse = now + duration - 0.08;
    } else if (gelBuf) {
      const duration = released ? 0.28 : 1.1 + 0.25 * intensity;
      this.playExcerpt(gelBuf, {
        duration,
        rate: 1,
        peak: released ? 0.12 : 0.2 + 0.5 * intensity,
      });
      this.nextPulse = now + duration - 0.08;
    }
  }
}
