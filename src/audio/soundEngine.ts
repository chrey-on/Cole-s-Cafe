export type AmbienceId = 'morning' | 'golden' | 'night';

export type SfxName =
  | 'tap'
  | 'pour'
  | 'warm'
  | 'topping'
  | 'swirl'
  | 'pet'
  | 'serve'
  | 'golden'
  | 'shutter';

interface AudioPrefs {
  bgmEnabled: boolean;
  sfxEnabled: boolean;
  bgmVolume: number; // 0..1 (scaled internally to gentle 0.13 max)
  sfxVolume: number; // 0..1 (scaled internally to 0.36 max)
}

const STORAGE_KEY = 'coles_cafe_audio_prefs_v1';

const DEFAULT_PREFS: AudioPrefs = {
  bgmEnabled: true,
  sfxEnabled: true,
  bgmVolume: 0.72,
  sfxVolume: 0.8
};

// Warm lo-fi music-box chord progression: Cmaj7 -> Am7 -> Fmaj7 -> G6
const CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0],  // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 329.63]  // G6
];

const MELODY_NOTES: number[] = [
  523.25, 659.25, 783.99, 659.25,
  440.0, 523.25, 659.25, 523.25,
  349.23, 440.0, 523.25, 659.25,
  392.0, 493.88, 587.33, 493.88
];

class CozySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private bgmBus: GainNode | null = null;
  private bgmFilter: BiquadFilterNode | null = null;
  private sfxBus: GainNode | null = null;
  private rainBus: GainNode | null = null;
  private rainSource: AudioBufferSourceNode | null = null;

  private bgmTimer: number | null = null;
  private stepIdx = 0;
  private lastPourAt = 0;
  private lastWarmAt = 0;
  private ambience: AmbienceId = 'morning';
  private prefs: AudioPrefs = this.loadPrefs();

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx) return;
        if (document.hidden) {
          this.ctx.suspend().catch(() => {});
        } else if (this.prefs.bgmEnabled || this.prefs.sfxEnabled) {
          this.ctx.resume().catch(() => {});
        }
      });
    }
  }

  private loadPrefs(): AudioPrefs {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_PREFS };
      const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
      return {
        bgmEnabled: parsed.bgmEnabled ?? DEFAULT_PREFS.bgmEnabled,
        sfxEnabled: parsed.sfxEnabled ?? DEFAULT_PREFS.sfxEnabled,
        bgmVolume: typeof parsed.bgmVolume === 'number' ? Math.min(1, Math.max(0, parsed.bgmVolume)) : DEFAULT_PREFS.bgmVolume,
        sfxVolume: typeof parsed.sfxVolume === 'number' ? Math.min(1, Math.max(0, parsed.sfxVolume)) : DEFAULT_PREFS.sfxVolume
      };
    } catch {
      return { ...DEFAULT_PREFS };
    }
  }

  private savePrefs(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.prefs));
    } catch {
      // Ignore storage quota errors
    }
  }

  public getPrefs(): AudioPrefs {
    return { ...this.prefs };
  }

  public getState(): { initialized: boolean; state: string } {
    return {
      initialized: this.ctx !== null,
      state: this.ctx ? this.ctx.state : 'uninitialized'
    };
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();

        // Master limiter prevents clipping when multiple cute SFX overlap
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.004, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.18, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.9, this.ctx.currentTime);

        this.bgmBus = this.ctx.createGain();
        this.bgmFilter = this.ctx.createBiquadFilter();
        this.bgmFilter.type = 'lowpass';
        this.bgmFilter.frequency.setValueAtTime(1150, this.ctx.currentTime);
        this.bgmFilter.connect(this.bgmBus);

        this.sfxBus = this.ctx.createGain();
        this.rainBus = this.ctx.createGain();

        this.bgmBus.connect(this.compressor);
        this.rainBus.connect(this.compressor);
        this.sfxBus.connect(this.compressor);
        this.compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        this.applyGains();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().then(() => {
          if (this.prefs.bgmEnabled && this.bgmTimer === null) {
            this.startBgmLoop();
          }
        }).catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private applyGains(): void {
    if (!this.ctx || !this.bgmBus || !this.sfxBus || !this.rainBus) return;
    const now = this.ctx.currentTime;
    const bgmTarget = this.prefs.bgmEnabled ? this.prefs.bgmVolume * 0.14 : 0;
    const sfxTarget = this.prefs.sfxEnabled ? this.prefs.sfxVolume * 0.36 : 0;
    const rainTarget = this.prefs.bgmEnabled && this.ambience === 'night' ? this.prefs.bgmVolume * 0.055 : 0;

    this.bgmBus.gain.setTargetAtTime(bgmTarget, now, 0.08);
    this.sfxBus.gain.setTargetAtTime(sfxTarget, now, 0.05);
    this.rainBus.gain.setTargetAtTime(rainTarget, now, 0.25);
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.prefs.bgmEnabled && this.bgmTimer === null) {
      this.startBgmLoop();
    }
    this.ensureRainBed();
  }

  public setAmbience(ambience: AmbienceId): void {
    this.ambience = ambience;
    this.applyGains();
    if (ambience === 'night') {
      this.ensureRainBed();
    }
  }

  public updatePrefs(patch: Partial<AudioPrefs>): AudioPrefs {
    this.prefs = { ...this.prefs, ...patch };
    this.savePrefs();
    this.ensureContext();
    this.applyGains();

    if (this.prefs.bgmEnabled && this.bgmTimer === null) {
      this.startBgmLoop();
    } else if (!this.prefs.bgmEnabled && this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    return this.getPrefs();
  }

  private ensureRainBed(): void {
    if (!this.ctx || !this.rainBus || this.rainSource) return;
    try {
      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        // Soft brown/pink rain texture
        data[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = data[i];
        data[i] *= 2.8;
      }

      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(900, this.ctx.currentTime);
      filter.Q.setValueAtTime(0.6, this.ctx.currentTime);

      source.connect(filter);
      filter.connect(this.rainBus);
      source.start();
      this.rainSource = source;
    } catch {
      // Ignore rain noise errors
    }
  }

  private startBgmLoop(): void {
    if (this.bgmTimer !== null || typeof window === 'undefined') return;
    this.playBgmBeat();
    this.bgmTimer = window.setInterval(() => {
      if (this.prefs.bgmEnabled && !document.hidden) {
        this.playBgmBeat();
      }
    }, 680);
  }

  private playBgmBeat(): void {
    const ctx = this.ctx;
    if (!ctx || !this.bgmBus || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const step = this.stepIdx % 16;
    const chordIndex = Math.floor(step / 4);

    // Play warm low-pass Rhodes chord on beat 0 of each 4-step bar using persistent bgmFilter
    if (step % 4 === 0 && this.bgmFilter) {
      const chord = CHORDS[chordIndex];
      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 2.55);
        osc.connect(gain);
        gain.connect(this.bgmFilter!);
        osc.start(now);
        osc.stop(now + 2.6);
      });
    }

    // Gentle music-box bell arpeggio note on every beat
    const melodyFreq = MELODY_NOTES[step];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(melodyFreq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
    osc.connect(gain);
    gain.connect(this.bgmBus);
    osc.start(now);
    osc.stop(now + 0.65);

    this.stepIdx = (this.stepIdx + 1) % 16;
  }

  public playSfx(name: SfxName, progressPct = 50): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus) return;
    const now = ctx.currentTime;

    if (name === 'pour') {
      if (now - this.lastPourAt < 0.085) return;
      this.lastPourAt = now;
      const freq = 340 + progressPct * 2.6 + (Math.random() * 40 - 20);
      this.tone(freq, 0.08, 'sine', 0.18, 0);
      return;
    }

    switch (name) {
      case 'tap':
        this.tone(520, 0.06, 'triangle', 0.22, 0);
        break;
      case 'warm': {
        if (now - this.lastWarmAt < 0.22) return;
        this.lastWarmAt = now;
        const baseFreq = 280 + progressPct * 1.8;
        this.tone(baseFreq, 0.18, 'sine', 0.13, 0);
        this.tone(baseFreq * 1.5, 0.2, 'sine', 0.09, 0.06);
        break;
      }
      case 'topping':
        this.tone(587.33, 0.09, 'triangle', 0.24, 0);
        this.tone(783.99, 0.12, 'sine', 0.22, 0.045);
        break;
      case 'swirl':
        [523.25, 587.33, 659.25, 783.99].forEach((f, i) => {
          this.tone(f, 0.14, 'sine', 0.18, i * 0.045);
        });
        break;
      case 'pet':
        this.tone(659.25, 0.1, 'triangle', 0.25, 0);
        this.tone(880.0, 0.16, 'sine', 0.22, 0.075);
        break;
      case 'serve':
        // Cute service bell ting + cozy triad
        this.tone(1046.5, 0.28, 'sine', 0.24, 0);
        this.tone(523.25, 0.34, 'triangle', 0.18, 0.06);
        this.tone(659.25, 0.34, 'triangle', 0.16, 0.11);
        this.tone(783.99, 0.4, 'triangle', 0.16, 0.16);
        break;
      case 'golden':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          this.tone(f, 0.28, 'sine', 0.22, i * 0.065);
        });
        break;
      case 'shutter':
        this.tone(920, 0.04, 'triangle', 0.24, 0);
        this.tone(620, 0.06, 'sine', 0.18, 0.03);
        break;
    }
  }

  private tone(freq: number, dur: number, type: OscillatorType, vol: number, delay: number): void {
    if (!this.ctx || !this.sfxBus) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }
}

export const soundEngine = new CozySoundEngine();
