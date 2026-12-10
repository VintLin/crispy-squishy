export class SquishySound {
  constructor() {
    this.enabled = false;
    this.mode = "crunchy";
    this.recordings = new Map();
    this.context = undefined;
    this.recording = undefined;
    this.master = undefined;
    this.sources = new Set();
    this.generation = 0;
    this.nextPulse = 0;
    this.wasPressed = false;
  }

  async enable() {
    const generation = ++this.generation;
    const mode = this.mode;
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
      this.recording = this.recordings.get(mode);
      if (!this.recording) {
        const url = `${import.meta.env.BASE_URL}audio/${mode === "gel" ? "gel.mp3" : "crinkle.mp3"}`;
        const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
        if (!response.ok) throw new Error("Recording unavailable");
        const recording = await this.context.decodeAudioData(await response.arrayBuffer());
        if (recording.duration < 2) throw new Error("Recording too short");
        this.recordings.set(mode, recording);
        if (generation !== this.generation) return false;
        this.recording = recording;
      }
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

  async setMode(nextMode) {
    if (this.mode === nextMode) return;
    this.mode = nextMode;
    this.quiet();
    if (this.enabled) {
      await this.enable();
    }
  }

  triggerCrack() {
    const ctx = this.context;
    const buf = this.recordings.get("crunchy") ?? this.recording;
    if (!this.enabled || !ctx || !buf || ctx.state !== "running" || document.hidden) return;
    const now = ctx.currentTime;
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    const duration = 0.24;
    const rate = 1.05 + Math.random() * 0.18;
    source.buffer = buf;
    source.playbackRate.value = rate;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.62, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    source.connect(gain);
    gain.connect(this.master);
    this.sources.add(source);
    source.onended = () => {
      this.sources.delete(source);
      source.disconnect();
      gain.disconnect();
    };
    const maxOffset = Math.max(0, buf.duration - duration * rate);
    source.start(now, Math.random() * maxOffset, duration * rate);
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
    if (!this.enabled || !ctx || !this.recording || ctx.state !== "running" || document.hidden) {
      return;
    }
    const now = ctx.currentTime;
    const pressed = pressure > 0;
    const released = this.wasPressed && !pressed;
    this.wasPressed = pressed;
    if (!pressed && !released) return;
    if (pressed && now < this.nextPulse) return;
    if (this.sources.size >= 2) return;

    const intensity = Math.min(1, Math.max(0, pressure));
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    const duration = released
      ? 0.28
      : this.mode === "gel"
        ? 1.1 + 0.25 * intensity
        : 0.65 + 0.18 * intensity;
    const rate = this.mode === "gel" ? 1 : 0.92;

    source.buffer = this.recording;
    source.playbackRate.value = rate;
    const peak = released ? 0.12 : 0.2 + 0.5 * intensity;

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.035);
    gain.gain.setValueAtTime(peak, now + duration - 0.12);
    gain.gain.linearRampToValueAtTime(0, now + duration);

    source.connect(gain);
    gain.connect(this.master);
    this.sources.add(source);
    source.onended = () => {
      this.sources.delete(source);
      source.disconnect();
      gain.disconnect();
    };
    const maxOffset = Math.max(0, this.recording.duration - duration * rate);
    source.start(now, Math.random() * maxOffset, duration * rate);
    this.nextPulse = now + duration - 0.08;
  }
}
