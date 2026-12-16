export interface DoomsdayAssetManifest {
  video: boolean;
  image: boolean;
  audio: boolean;
}

type AudioMode = "mp3" | "synth";

class DoomsdayAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private droneNodes: AudioNode[] = [];
  private mp3Audio: HTMLAudioElement | null = null;

  private _isEnabled = false;
  private _mode: AudioMode = "mp3";
  private hasCustomMp3 = true;
  private lastHoverAt = 0;
  private listeners: Set<() => void> = new Set();

  public get isEnabled(): boolean {
    return this._isEnabled;
  }

  public get mode(): AudioMode {
    return this._mode;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => {
      try {
        fn();
      } catch {
        // Ignore subscriber error
      }
    });
  }

  public setHasCustomMp3(exists: boolean) {
    this.hasCustomMp3 = exists;
    this._mode = exists ? "mp3" : "synth";
    this.notify();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.85;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private startAmbientDrone() {
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      this.stopAmbientDrone();

      const ambientGain = ctx.createGain();
      ambientGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      ambientGain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 2.0);
      ambientGain.connect(this.masterGain);
      this.ambientGain = ambientGain;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(220, ctx.currentTime);
      filter.Q.setValueAtTime(3.2, ctx.currentTime);
      filter.connect(ambientGain);

      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.09, ctx.currentTime);
      lfoDepth.gain.setValueAtTime(140, ctx.currentTime);
      lfo.connect(lfoDepth);
      lfoDepth.connect(filter.frequency);
      lfo.start();

      const freqs = [
        { f: 36.71, type: "sawtooth" as OscillatorType, vol: 0.35 },
        { f: 36.98, type: "sawtooth" as OscillatorType, vol: 0.32 },
        { f: 55.0, type: "triangle" as OscillatorType, vol: 0.25 },
        { f: 73.42, type: "sine" as OscillatorType, vol: 0.22 },
        { f: 87.31, type: "sine" as OscillatorType, vol: 0.1 },
      ];

      const created: AudioNode[] = [lfo, lfoDepth, filter, ambientGain];

      freqs.forEach(({ f, type, vol }) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        oscGain.gain.setValueAtTime(vol, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        created.push(osc, oscGain);
      });

      this.droneNodes = created;
    } catch {
      // Gracefully ignore audio failure
    }
  }

  private stopAmbientDrone() {
    try {
      if (this.ctx && this.ambientGain) {
        this.ambientGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
      }
    } catch {
      // Ignore teardown errors
    }

    const nodes = [...this.droneNodes];
    this.droneNodes = [];
    window.setTimeout(() => {
      nodes.forEach((n) => {
        try {
          if ("stop" in n && typeof (n as OscillatorNode).stop === "function") {
            (n as OscillatorNode).stop();
          }
          n.disconnect();
        } catch {
          // Ignore teardown errors
        }
      });
    }, 240);
  }

  private startMp3Track() {
    try {
      if (!this.mp3Audio) {
        this.mp3Audio = new Audio("./audio/doomsday-theme.mp3");
        this.mp3Audio.preload = "auto";
        this.mp3Audio.loop = true;
        this.mp3Audio.volume = 0.35;
        this.mp3Audio.onerror = () => {
          if (this._isEnabled) {
            this._mode = "synth";
            this.startAmbientDrone();
            this.notify();
          }
        };
      }
      const playPromise = this.mp3Audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (this._isEnabled) {
            this._mode = "synth";
            this.startAmbientDrone();
            this.notify();
          }
        });
      }
    } catch {
      this._mode = "synth";
      this.startAmbientDrone();
      this.notify();
    }
  }

  private stopMp3Track() {
    try {
      if (this.mp3Audio) {
        this.mp3Audio.pause();
      }
    } catch {
      // Ignore pause errors
    }
  }

  public enable() {
    try {
      this.ensureContext();
      this._isEnabled = true;

      if (this.hasCustomMp3) {
        this._mode = "mp3";
        this.startMp3Track();
      } else {
        this._mode = "synth";
        this.startAmbientDrone();
      }
      this.notify();
    } catch {
      // Ensure audio never crashes UI
    }
  }

  public disable() {
    try {
      this._isEnabled = false;
      this.stopMp3Track();
      this.stopAmbientDrone();
      this.notify();
    } catch {
      // Ignore disable errors
    }
  }

  public toggle(): boolean {
    if (this._isEnabled) {
      this.disable();
    } else {
      this.enable();
      this.playClick();
    }
    return this._isEnabled;
  }

  public playHover() {
    if (!this._isEnabled) return;
    try {
      const now = performance.now();
      if (now - this.lastHoverAt < 65) return;
      this.lastHoverAt = now;

      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(980, t);
      osc.frequency.exponentialRampToValueAtTime(1480, t + 0.045);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1300, t);
      filter.Q.setValueAtTime(2.5, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.032, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t);
      osc.stop(t + 0.06);
    } catch {
      // Ignore SFX failure
    }
  }

  public playBootBeep(step = 0) {
    if (!this._isEnabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      const baseFreq = 520 + step * 110;
      osc.frequency.setValueAtTime(baseFreq, t);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.15, t + 0.06);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.06, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.1);
    } catch {
      // Ignore SFX failure
    }
  }

  public playClick() {
    if (!this._isEnabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;

      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(145, t);
      subOsc.frequency.exponentialRampToValueAtTime(42, t + 0.11);

      subGain.gain.setValueAtTime(0.22, t);
      subGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);

      subOsc.connect(subGain);
      subGain.connect(this.masterGain);
      subOsc.start(t);
      subOsc.stop(t + 0.13);

      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = "square";
      clickOsc.frequency.setValueAtTime(2100, t);
      clickOsc.frequency.exponentialRampToValueAtTime(520, t + 0.03);

      clickGain.gain.setValueAtTime(0.035, t);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);

      clickOsc.connect(clickGain);
      clickGain.connect(this.masterGain);
      clickOsc.start(t);
      clickOsc.stop(t + 0.04);
    } catch {
      // Ignore SFX failure
    }
  }

  public playPowerUp() {
    if (!this._isEnabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(55, t);
      osc1.frequency.exponentialRampToValueAtTime(220, t + 0.55);

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(110, t);
      osc2.frequency.exponentialRampToValueAtTime(440, t + 0.55);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(180, t);
      filter.frequency.exponentialRampToValueAtTime(1800, t + 0.4);
      filter.frequency.exponentialRampToValueAtTime(320, t + 0.85);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.18, t + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 0.92);
      osc2.stop(t + 0.92);
    } catch {
      // Ignore SFX failure
    }
  }
}

export const doomsdayAudio = new DoomsdayAudioEngine();
