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
  | 'shutter'
  | 'doorbell';

export type RainMode = 'auto' | 'on' | 'off';

interface AudioPrefs {
  bgmEnabled: boolean;
  sfxEnabled: boolean;
  bgmVolume: number; // 0..1
  sfxVolume: number; // 0..1
  rainMode: RainMode;
  fireplaceEnabled: boolean;
}

const STORAGE_KEY = 'coles_cafe_audio_prefs_v1';

const DEFAULT_PREFS: AudioPrefs = {
  bgmEnabled: true,
  sfxEnabled: true,
  bgmVolume: 0.72,
  sfxVolume: 0.8,
  rainMode: 'auto',
  fireplaceEnabled: false
};

// Warm Cafe Lo-Fi chord progression: Cmaj7 -> Am7 -> Fmaj7 -> G6
const CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0],  // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 329.63]  // G6
];

// 32-step bouncy Animal Crossing / Cafe Kalimba pentatonic melody (0 = rest)
const KALIMBA_MELODY: number[] = [
  523.25, 0, 659.25, 783.99, 0, 659.25, 587.33, 523.25,
  440.0, 0, 523.25, 659.25, 0, 523.25, 493.88, 440.0,
  349.23, 0, 440.0, 523.25, 0, 659.25, 587.33, 523.25,
  392.0, 0, 493.88, 587.33, 659.25, 0, 587.33, 493.88
];

const STEP_DUR_SEC = 0.36;
const LOOKAHEAD_SEC = 0.12;
const SCHEDULER_MS = 25;

class CozySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private highPass: BiquadFilterNode | null = null;
  private bgmBus: GainNode | null = null;
  private bgmFilter: BiquadFilterNode | null = null;
  private sfxBus: GainNode | null = null;
  private rainBus: GainNode | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private fireBus: GainNode | null = null;
  private fireSource: AudioBufferSourceNode | null = null;
  private rimBuffer: AudioBuffer | null = null;

  private schedulerTimer: number | null = null;
  private nextNoteTime = 0;
  private stepIdx = 0;
  private scheduledBeats = 0;
  private lastPourAt = 0;
  private lastWarmAt = 0;
  private ambience: AmbienceId = 'morning';
  private voiceDucked = false;
  private prefs: AudioPrefs = this.loadPrefs();
  private globalUnlockBound: (() => void) | null = null;

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx) return;
        if (document.hidden) {
          this.stopScheduler();
          this.ctx.suspend().catch(() => {});
        } else if (this.prefs.bgmEnabled || this.prefs.sfxEnabled) {
          this.ctx
            .resume()
            .then(() => {
              if (this.prefs.bgmEnabled && this.ctx) {
                this.nextNoteTime = this.ctx.currentTime + 0.06;
                this.startScheduler();
              }
            })
            .catch(() => {});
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
        bgmVolume:
          typeof parsed.bgmVolume === 'number'
            ? Math.min(1, Math.max(0, parsed.bgmVolume))
            : DEFAULT_PREFS.bgmVolume,
        sfxVolume:
          typeof parsed.sfxVolume === 'number'
            ? Math.min(1, Math.max(0, parsed.sfxVolume))
            : DEFAULT_PREFS.sfxVolume,
        rainMode:
          parsed.rainMode === 'auto' || parsed.rainMode === 'on' || parsed.rainMode === 'off'
            ? parsed.rainMode
            : DEFAULT_PREFS.rainMode,
        fireplaceEnabled: parsed.fireplaceEnabled ?? DEFAULT_PREFS.fireplaceEnabled
      };
    } catch {
      return { ...DEFAULT_PREFS };
    }
  }

  private savePrefs(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.prefs));
    } catch {}
  }

  public getPrefs(): AudioPrefs {
    return { ...this.prefs };
  }

  private getEffectiveGains(): { bgm: number; sfx: number; rain: number; fireplace: number } {
    const bgmDuck = this.voiceDucked ? 0.15 : 1;
    const ambDuck = this.voiceDucked ? 0.25 : 1;
    const rainOn =
      this.prefs.rainMode === 'on' ||
      (this.prefs.rainMode === 'auto' && this.ambience === 'night' && this.prefs.bgmEnabled);
    return {
      bgm: this.prefs.bgmEnabled ? this.prefs.bgmVolume * 0.62 * bgmDuck : 0,
      sfx: this.prefs.sfxEnabled ? this.prefs.sfxVolume * 0.95 : 0,
      rain: rainOn ? this.prefs.bgmVolume * 0.22 * ambDuck : 0,
      fireplace: this.prefs.fireplaceEnabled ? Math.max(0.18, this.prefs.bgmVolume) * 0.26 * ambDuck : 0
    };
  }

  public getState(): {
    initialized: boolean;
    state: string;
    bgmRunning: boolean;
    scheduledBeats: number;
    voiceDucked: boolean;
    rainMode: RainMode;
    fireplaceEnabled: boolean;
    effectiveGains: { bgm: number; sfx: number; rain: number; fireplace: number };
  } {
    return {
      initialized: this.ctx !== null,
      state: this.ctx ? this.ctx.state : 'uninitialized',
      bgmRunning: this.schedulerTimer !== null && this.prefs.bgmEnabled,
      scheduledBeats: this.scheduledBeats,
      voiceDucked: this.voiceDucked,
      rainMode: this.prefs.rainMode,
      fireplaceEnabled: this.prefs.fireplaceEnabled,
      effectiveGains: this.getEffectiveGains()
    };
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();

        // Clear muddy low-end boom for crisp phone speakers
        this.highPass = this.ctx.createBiquadFilter();
        this.highPass.type = 'highpass';
        this.highPass.frequency.setValueAtTime(140, this.ctx.currentTime);

        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-8, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(12, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.14, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(1.15, this.ctx.currentTime);

        this.bgmBus = this.ctx.createGain();
        this.bgmFilter = this.ctx.createBiquadFilter();
        this.bgmFilter.type = 'lowpass';
        this.bgmFilter.frequency.setValueAtTime(2400, this.ctx.currentTime);
        this.bgmFilter.connect(this.bgmBus);

        this.sfxBus = this.ctx.createGain();
        this.rainBus = this.ctx.createGain();
        this.fireBus = this.ctx.createGain();

        this.bgmBus.connect(this.highPass);
        this.rainBus.connect(this.highPass);
        this.fireBus.connect(this.highPass);
        this.sfxBus.connect(this.highPass);
        this.highPass.connect(this.compressor);
        this.compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        // Pre-bake tiny wooden rim-tick buffer
        const rimLen = Math.floor(this.ctx.sampleRate * 0.035);
        this.rimBuffer = this.ctx.createBuffer(1, rimLen, this.ctx.sampleRate);
        const rimData = this.rimBuffer.getChannelData(0);
        for (let i = 0; i < rimLen; i++) {
          rimData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (rimLen * 0.25));
        }

        // Start BGM & rain silently at 0.0001 so startScheduler() fades them in smoothly; SFX ready immediately
        const { sfx } = this.getEffectiveGains();
        this.bgmBus.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.rainBus.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.fireBus.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.sfxBus.gain.setValueAtTime(sfx, this.ctx.currentTime);

        this.ctx.onstatechange = () => {
          if (!this.ctx) return;
          if (this.ctx.state === 'running') {
            this.removeGlobalUnlockListeners();
            if (this.prefs.bgmEnabled && this.schedulerTimer === null) {
              this.nextNoteTime = this.ctx.currentTime + 0.01;
              this.startScheduler();
            }
            this.ensureRainBed();
            this.ensureFireplaceBed();
          }
        };
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private applyGains(): void {
    if (!this.ctx || !this.bgmBus || !this.sfxBus || !this.rainBus || !this.fireBus) return;
    const now = this.ctx.currentTime;
    const { bgm, sfx, rain, fireplace } = this.getEffectiveGains();

    this.bgmBus.gain.setTargetAtTime(bgm, now, 0.06);
    this.sfxBus.gain.setTargetAtTime(sfx, now, 0.03);
    this.rainBus.gain.setTargetAtTime(rain, now, 0.16);
    this.fireBus.gain.setTargetAtTime(fireplace, now, 0.16);
  }

  public setVoiceDucking(active: boolean): void {
    if (this.voiceDucked === active) return;
    this.voiceDucked = active;
    this.applyGains();
  }

  private playSilentHardwareUnlock(ctx: AudioContext): void {
    try {
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {}
  }

  private removeGlobalUnlockListeners(): void {
    if (!this.globalUnlockBound || typeof window === 'undefined') return;
    const events = ['pointerdown', 'touchstart', 'mousedown', 'keydown'];
    events.forEach((ev) => window.removeEventListener(ev, this.globalUnlockBound!, true));
    this.globalUnlockBound = null;
  }

  private installGlobalUnlockListeners(): void {
    if (this.globalUnlockBound || typeof window === 'undefined') return;
    this.globalUnlockBound = () => {
      this.unlock();
    };
    const events = ['pointerdown', 'touchstart', 'mousedown', 'keydown'];
    events.forEach((ev) =>
      window.addEventListener(ev, this.globalUnlockBound!, { capture: true, passive: true })
    );
  }

  public tryAutoStart(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.playSilentHardwareUnlock(ctx);

    const startNow = () => {
      this.removeGlobalUnlockListeners();
      if (this.prefs.bgmEnabled && this.schedulerTimer === null) {
        this.nextNoteTime = ctx.currentTime + 0.01;
        this.startScheduler();
      }
      this.ensureRainBed();
      this.ensureFireplaceBed();
    };

    if (ctx.state === 'running') {
      startNow();
      return;
    }

    this.installGlobalUnlockListeners();
    ctx.resume().then(() => {
      if (ctx.state === 'running') {
        startNow();
      }
    }).catch(() => {});
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.playSilentHardwareUnlock(ctx);

    const startAfterResume = () => {
      if (ctx.state === 'running') {
        this.removeGlobalUnlockListeners();
      }
      if (this.prefs.bgmEnabled && this.schedulerTimer === null) {
        this.nextNoteTime = ctx.currentTime + 0.01;
        this.startScheduler();
      }
      this.ensureRainBed();
      this.ensureFireplaceBed();
    };

    if (ctx.state !== 'running') {
      ctx.resume().then(startAfterResume).catch(() => {});
    } else {
      startAfterResume();
    }
  }

  public unlockAndEnter(): void {
    this.unlock();
    this.playSfx('doorbell');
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
    const ctx = this.ensureContext();
    this.ensureRainBed();
    this.ensureFireplaceBed();
    this.applyGains();

    if (this.prefs.bgmEnabled && ctx && this.schedulerTimer === null) {
      if (ctx.state !== 'running') {
        ctx.resume().then(() => {
          if (this.prefs.bgmEnabled) {
            this.nextNoteTime = ctx.currentTime + 0.01;
            this.startScheduler();
          }
        }).catch(() => {});
      } else {
        this.nextNoteTime = ctx.currentTime + 0.01;
        this.startScheduler();
      }
    } else if (!this.prefs.bgmEnabled) {
      this.stopScheduler();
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
        data[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = data[i];
        data[i] *= 3.0;
      }

      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1000, this.ctx.currentTime);
      filter.Q.setValueAtTime(0.65, this.ctx.currentTime);

      source.connect(filter);
      filter.connect(this.rainBus);
      source.start();
      this.rainSource = source;
    } catch {}
  }

  private ensureFireplaceBed(): void {
    if (!this.ctx || !this.fireBus || this.fireSource) return;
    try {
      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 3;
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      let rumble = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        rumble = (rumble + 0.015 * white) / 1.015;
        // Occasional warm wooden crackle pops
        const crackle = Math.random() < 0.0018 ? (Math.random() * 2 - 1) * 0.75 : 0;
        data[i] = rumble * 2.2 + crackle;
      }

      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1400, this.ctx.currentTime);

      source.connect(lp);
      lp.connect(this.fireBus);
      source.start();
      this.fireSource = source;
    } catch {}
  }

  private fadeInBgm(durationSec = 2.4): void {
    if (!this.ctx || !this.bgmBus || !this.rainBus || !this.fireBus) return;
    const now = this.ctx.currentTime;
    const { bgm, rain, fireplace } = this.getEffectiveGains();

    this.bgmBus.gain.cancelScheduledValues(now);
    this.bgmBus.gain.setValueAtTime(0.0001, now);
    this.bgmBus.gain.linearRampToValueAtTime(Math.max(0.0001, bgm), now + durationSec);

    this.rainBus.gain.cancelScheduledValues(now);
    this.rainBus.gain.setValueAtTime(0.0001, now);
    this.rainBus.gain.linearRampToValueAtTime(Math.max(0.0001, rain), now + Math.max(1.0, durationSec - 0.4));

    this.fireBus.gain.cancelScheduledValues(now);
    this.fireBus.gain.setValueAtTime(0.0001, now);
    this.fireBus.gain.linearRampToValueAtTime(Math.max(0.0001, fireplace), now + Math.max(1.0, durationSec - 0.4));
  }

  private startScheduler(): void {
    if (this.schedulerTimer !== null || typeof window === 'undefined') return;
    this.fadeInBgm(2.4);
    this.runSchedulerTick();
    this.schedulerTimer = window.setInterval(() => {
      if (this.prefs.bgmEnabled && !document.hidden) {
        this.runSchedulerTick();
      }
    }, SCHEDULER_MS);
  }

  private stopScheduler(): void {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.bgmBus && this.rainBus && this.fireBus) {
      const now = this.ctx.currentTime;
      this.bgmBus.gain.setTargetAtTime(0.0001, now, 0.08);
      this.rainBus.gain.setTargetAtTime(0.0001, now, 0.08);
      this.fireBus.gain.setTargetAtTime(0.0001, now, 0.08);
    }
  }

  private runSchedulerTick(): void {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !this.prefs.bgmEnabled) return;

    // Guard against stale nextNoteTime after long pauses
    if (this.nextNoteTime < ctx.currentTime - 0.1) {
      this.nextNoteTime = ctx.currentTime + 0.02;
    }

    while (this.nextNoteTime < ctx.currentTime + LOOKAHEAD_SEC) {
      this.scheduleBeat(this.stepIdx, this.nextNoteTime);
      this.nextNoteTime += STEP_DUR_SEC;
      this.stepIdx = (this.stepIdx + 1) % 32;
      this.scheduledBeats++;
    }
  }

  private scheduleBeat(step: number, time: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.bgmBus || !this.bgmFilter) return;

    // Warm Electric Piano chord on beat 0 of every 8-step bar
    if (step % 8 === 0) {
      const chordIdx = Math.floor(step / 8);
      const chord = CHORDS[chordIdx];
      chord.forEach((freq) => {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, time);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, time);

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.32, time);

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(0.15, time + 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, time + STEP_DUR_SEC * 7.6);

        osc1.connect(gain);
        osc2.connect(subGain);
        subGain.connect(gain);
        gain.connect(this.bgmFilter!);

        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + STEP_DUR_SEC * 7.8);
        osc2.stop(time + STEP_DUR_SEC * 7.8);
      });
    }

    // Cute bouncy Kalimba pluck melody
    const melodyFreq = KALIMBA_MELODY[step];
    if (melodyFreq > 0) {
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const hGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(melodyFreq, time);
      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(melodyFreq * 2, time);
      hGain.gain.setValueAtTime(0.22, time);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.34, time + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.31);

      osc.connect(gain);
      harmonic.connect(hGain);
      hGain.connect(gain);
      gain.connect(this.bgmBus);

      osc.start(time);
      harmonic.start(time);
      osc.stop(time + 0.34);
      harmonic.stop(time + 0.34);
    }

    // Subtle wooden rim-tick on offbeats
    if (step % 4 === 2 && this.rimBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.rimBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1250, time);
      bp.Q.setValueAtTime(2.5, time);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12, time);
      src.connect(bp);
      bp.connect(gain);
      gain.connect(this.bgmBus);
      src.start(time);
    }
  }

  public playSfx(name: SfxName, progressPct = 50): void {
    if (!this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus) return;

    this.playSilentHardwareUnlock(ctx);

    const dispatch = () => {
      if (!this.ctx || !this.sfxBus) return;
      const now = this.ctx.currentTime;
      const baseTime = now + 0.005;

      if (name === 'pour') {
        if (now - this.lastPourAt < 0.085) return;
        this.lastPourAt = now;
        const freq = 360 + progressPct * 2.6 + (Math.random() * 40 - 20);
        this.toneAt(freq, 0.09, 'sine', 0.38, baseTime);
        return;
      }

      switch (name) {
        case 'tap':
          this.toneAt(540, 0.07, 'triangle', 0.44, baseTime);
          break;
        case 'warm': {
          if (now - this.lastWarmAt < 0.22) return;
          this.lastWarmAt = now;
          const baseFreq = 300 + progressPct * 1.8;
          this.toneAt(baseFreq, 0.18, 'sine', 0.32, baseTime);
          this.toneAt(baseFreq * 1.5, 0.2, 'sine', 0.24, baseTime + 0.055);
          break;
        }
        case 'topping':
          this.toneAt(587.33, 0.1, 'triangle', 0.48, baseTime);
          this.toneAt(783.99, 0.14, 'sine', 0.46, baseTime + 0.045);
          break;
        case 'swirl':
          [523.25, 587.33, 659.25, 783.99].forEach((f, i) => {
            this.toneAt(f, 0.15, 'sine', 0.4, baseTime + i * 0.045);
          });
          break;
        case 'pet':
          this.toneAt(659.25, 0.11, 'triangle', 0.5, baseTime);
          this.toneAt(880.0, 0.18, 'sine', 0.46, baseTime + 0.075);
          break;
        case 'doorbell':
          // Cute 3-note cafe door bell
          this.toneAt(783.99, 0.22, 'sine', 0.5, baseTime);
          this.toneAt(1046.5, 0.26, 'triangle', 0.48, baseTime + 0.09);
          this.toneAt(1318.51, 0.34, 'sine', 0.44, baseTime + 0.18);
          break;
        case 'serve':
          this.toneAt(1046.5, 0.3, 'sine', 0.56, baseTime);
          this.toneAt(523.25, 0.36, 'triangle', 0.4, baseTime + 0.06);
          this.toneAt(659.25, 0.36, 'triangle', 0.38, baseTime + 0.11);
          this.toneAt(783.99, 0.42, 'triangle', 0.38, baseTime + 0.16);
          break;
        case 'golden':
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
            this.toneAt(f, 0.3, 'sine', 0.48, baseTime + i * 0.065);
          });
          break;
        case 'shutter':
          this.toneAt(920, 0.05, 'triangle', 0.48, baseTime);
          this.toneAt(620, 0.07, 'sine', 0.4, baseTime + 0.03);
          break;
      }
    };

    if (ctx.state !== 'running') {
      ctx.resume().then(dispatch).catch(() => {});
    } else {
      dispatch();
    }
  }

  private toneAt(
    freq: number,
    dur: number,
    type: OscillatorType,
    vol: number,
    startTime: number
  ): void {
    if (!this.ctx || !this.sfxBus) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);
    osc.connect(gain);
    gain.connect(this.sfxBus);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.02);
  }
}

export const soundEngine = new CozySoundEngine();
