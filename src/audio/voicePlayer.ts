import { IAN_VOICE_CLIPS, type IanVoiceClip } from '../data/voices';
import { soundEngine } from './soundEngine';

export interface VoicePlaybackState {
  playingClipId: string | null;
  lastClipId: string | null;
  playedInCycleCount: number;
  totalPlays: number;
  bagRemaining: number;
  ducking: boolean;
}

function shuffleClips(items: IanVoiceClip[], avoidFirstId: string | null): IanVoiceClip[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (avoidFirstId && copy.length > 1 && copy[0].id === avoidFirstId) {
    const swapIdx = 1 + Math.floor(Math.random() * (copy.length - 1));
    [copy[0], copy[swapIdx]] = [copy[swapIdx], copy[0]];
  }
  return copy;
}

class IanVoicePlayer {
  private audio: HTMLAudioElement | null = null;
  private bag: IanVoiceClip[] = [];
  private playingClipId: string | null = null;
  private lastClipId: string | null = null;
  private playedInCycle = new Set<string>();
  private totalPlays = 0;
  private playToken = 0;
  private ducking = false;
  private listeners = new Set<(state: VoicePlaybackState) => void>();
  private fallbackTimer: number | null = null;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.preload = 'auto';
    }
    return this.audio;
  }

  private emit(): void {
    const snapshot = this.getDiag();
    this.listeners.forEach((cb) => cb(snapshot));
  }

  public subscribe(cb: (state: VoicePlaybackState) => void): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  public getDiag(): VoicePlaybackState {
    return {
      playingClipId: this.playingClipId,
      lastClipId: this.lastClipId,
      playedInCycleCount: this.playedInCycle.size,
      totalPlays: this.totalPlays,
      bagRemaining: this.bag.length,
      ducking: this.ducking
    };
  }

  private setDuck(active: boolean): void {
    this.ducking = active;
    soundEngine.setVoiceDucking(active);
  }

  private clearFallbackTimer(): void {
    if (this.fallbackTimer !== null) {
      window.clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }
  }

  public stop(): void {
    this.playToken += 1;
    this.clearFallbackTimer();
    if (this.audio) {
      this.audio.onended = null;
      this.audio.onerror = null;
      this.audio.pause();
      try {
        this.audio.currentTime = 0;
      } catch {}
    }
    this.playingClipId = null;
    this.setDuck(false);
    this.emit();
  }

  public playNextShuffled(): IanVoiceClip {
    if (this.bag.length === 0) {
      this.playedInCycle.clear();
      this.bag = shuffleClips(IAN_VOICE_CLIPS, this.lastClipId);
    }
    const clip = this.bag.shift()!;
    this.playedInCycle.add(clip.id);
    this.startClip(clip);
    return clip;
  }

  public playClipById(id: string): IanVoiceClip | null {
    const clip = IAN_VOICE_CLIPS.find((c) => c.id === id);
    if (!clip) return null;
    if (this.playingClipId === id) {
      this.stop();
      return null;
    }
    this.startClip(clip);
    return clip;
  }

  private startClip(clip: IanVoiceClip): void {
    this.playToken += 1;
    const token = this.playToken;
    this.clearFallbackTimer();

    this.lastClipId = clip.id;
    this.playingClipId = clip.id;
    this.totalPlays += 1;
    this.setDuck(true);
    this.emit();

    const audio = this.ensureAudio();
    if (!audio) return;

    audio.onended = null;
    audio.onerror = null;
    audio.pause();
    audio.src = clip.src;
    audio.volume = 1.0;

    const finish = () => {
      if (this.playToken !== token) return;
      this.clearFallbackTimer();
      this.playingClipId = null;
      this.setDuck(false);
      this.emit();
    };

    audio.onended = finish;
    audio.onerror = finish;

    // Safety ceiling so ducking can never remain stuck if a browser drops 'ended'
    this.fallbackTimer = window.setTimeout(finish, 7500);

    try {
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // If autoplay was blocked, keep quote visible briefly then unduck cleanly
          if (this.playToken === token) {
            this.clearFallbackTimer();
            this.fallbackTimer = window.setTimeout(finish, 1800);
          }
        });
      }
    } catch {
      finish();
    }
  }
}

export const voicePlayer = new IanVoicePlayer();
