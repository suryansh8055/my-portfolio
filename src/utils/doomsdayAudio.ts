export interface DoomsdayAssetManifest {
  audio: boolean;
  logo: boolean;
  wallpaper?: boolean;
}

type AudioMode = "mp3" | "synth";

class DoomsdayAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private droneNodes: AudioNode[] = [];
  private mp3Audio: HTMLAudioElement | null = null;

  private _isEnabled = false;
  private _mode: AudioMode = "synth";
  private hasCustomMp3 = false;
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
        // Ignore subscriber faults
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
      ambientGain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 2.2);
      ambientGain.connect(this.masterGain);
      this.ambientGain = ambientGain;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(210, ctx.currentTime);
      filter.Q.setValueAtTime(3.6, ctx.currentTime);
      filter.connect(ambientGain);

      // Slow breathing LFO over filter cutoff
      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
      lfoDepth.gain.setValueAtTime(145, ctx.currentTime);
      lfo.connect(lfoDepth);
      lfoDepth.connect(filter.frequency);
      lfo.start();

      // Deep dark D-minor Doomsday pad
      const voices = [
        { f: 36.71, type: "sawtooth" as OscillatorType, vol: 0.34 }, // D1 sub
        { f: 37.04, type: "sawtooth" as OscillatorType, vol: 0.30 }, // Detuned D1
        { f: 55.0, type: "triangle" as OscillatorType, vol: 0.24 },  // A1 fifth
        { f: 73.42, type: "sine" as OscillatorType, vol: 0.22 },     // D2 octave
        { f: 87.31, type: "sine" as OscillatorType, vol: 0.11 },     // F2 dark minor third
      ];

      const created: AudioNode[] = [lfo, lfoDepth, filter, ambientGain];

      voices.forEach(({ f, type, vol }) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        g.gain.setValueAtTime(vol, ctx.currentTime);
        osc.connect(g);
        g.connect(filter);
        osc.start();
        created.push(osc, g);
      });

      this.droneNodes = created;
    } catch {
      // Safe fallback
    }
  }

  private stopAmbientDrone() {
    try {
      if (this.ctx && this.ambientGain) {
        this.ambientGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.16);
      }
    } catch {
      // Ignore teardown failure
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
    }, 260);
  }

  private startMp3Track() {
    try {
      if (!this.mp3Audio) {
        this.mp3Audio = new Audio("./audio/doomsday-theme.mp3");
        this.mp3Audio.preload = "auto";
        this.mp3Audio.loop = true;
        this.mp3Audio.volume = 0.34;
        this.mp3Audio.onerror = () => {
          if (this._isEnabled) {
            this._mode = "synth";
            this.startAmbientDrone();
            this.notify();
          }
        };
      }
      const p = this.mp3Audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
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
      // Never throw to UI
    }
  }

  public disable() {
    try {
      this._isEnabled = false;
      this.stopMp3Track();
      this.stopAmbientDrone();
      this.notify();
    } catch {
      // Ignore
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

  // Heavy cinematic bass "BWAAAM" trailer impact on ENTER PORTFOLIO
  public playBwaaam() {
    if (!this._isEnabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;

      // 1. Sub-bass drop punch
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(68, t);
      subOsc.frequency.exponentialRampToValueAtTime(28, t + 1.35);

      subGain.gain.setValueAtTime(0.0001, t);
      subGain.gain.linearRampToValueAtTime(0.42, t + 0.06);
      subGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.55);

      subOsc.connect(subGain);
      subGain.connect(this.masterGain);
      subOsc.start(t);
      subOsc.stop(t + 1.6);

      // 2. Detuned brass/armor sawtooth unison swell
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(140, t);
      filter.frequency.exponentialRampToValueAtTime(1150, t + 0.22);
      filter.frequency.exponentialRampToValueAtTime(130, t + 1.45);
      filter.Q.setValueAtTime(4.2, t);

      const brassGain = ctx.createGain();
      brassGain.gain.setValueAtTime(0.0001, t);
      brassGain.gain.linearRampToValueAtTime(0.24, t + 0.08);
      brassGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);

      filter.connect(brassGain);
      brassGain.connect(this.masterGain);

      [55, 55.35, 110, 82.41].forEach((freq) => {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, t);
        osc.connect(filter);
        osc.start(t);
        osc.stop(t + 1.55);
      });
    } catch {
      // Safe fallback
    }
  }

  // Subtle metallic armor / sci-fi energy hum on hovering cards and buttons
  public playHover() {
    if (!this._isEnabled) return;
    try {
      const now = performance.now();
      if (now - this.lastHoverAt < 70) return;
      this.lastHoverAt = now;

      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, t);
      osc.frequency.exponentialRampToValueAtTime(340, t + 0.06);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(620, t);
      filter.Q.setValueAtTime(3.0, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.038, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t);
      osc.stop(t + 0.085);
    } catch {
      // Ignore SFX fault
    }
  }

  // Sharp futuristic latch/click sound
  public playClick() {
    if (!this._isEnabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;

      const latchOsc = ctx.createOscillator();
      const latchGain = ctx.createGain();
      latchOsc.type = "square";
      latchOsc.frequency.setValueAtTime(1950, t);
      latchOsc.frequency.exponentialRampToValueAtTime(480, t + 0.035);

      latchGain.gain.setValueAtTime(0.045, t);
      latchGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);

      latchOsc.connect(latchGain);
      latchGain.connect(this.masterGain);
      latchOsc.start(t);
      latchOsc.stop(t + 0.045);

      const thumpOsc = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thumpOsc.type = "sine";
      thumpOsc.frequency.setValueAtTime(140, t);
      thumpOsc.frequency.exponentialRampToValueAtTime(46, t + 0.09);

      thumpGain.gain.setValueAtTime(0.18, t);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);

      thumpOsc.connect(thumpGain);
      thumpGain.connect(this.masterGain);
      thumpOsc.start(t);
      thumpOsc.stop(t + 0.11);
    } catch {
      // Ignore SFX fault
    }
  }

  // Boot / telemetry step pulse
  public playBootBeep(step = 0) {
    if (!this._isEnabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const f = 440 + step * 95;

      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 1.18, t + 0.055);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.055, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.09);
    } catch {
      // Ignore SFX fault
    }
  }

  // Harmonic surge on form transmission / diagnostics complete
  public playPowerUp() {
    if (!this._isEnabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(200, t);
      filter.frequency.exponentialRampToValueAtTime(2200, t + 0.35);
      filter.frequency.exponentialRampToValueAtTime(300, t + 0.85);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);

      filter.connect(gain);
      gain.connect(this.masterGain);

      [110, 165, 220].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 0 ? "sawtooth" : "triangle";
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 2, t + 0.55);
        osc.connect(filter);
        osc.start(t);
        osc.stop(t + 0.92);
      });
    } catch {
      // Ignore SFX fault
    }
  }
}

export const doomsdayAudio = new DoomsdayAudioEngine();
