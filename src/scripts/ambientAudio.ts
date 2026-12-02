/**
 * Ambient audio engine powered by Web Audio API + streaming track (/audio/gilded-void.mp3).
 * - Starts OFF by default; lazy-loads audio only when the user enables sound (zero initial bandwidth cost).
 * - Smooth fade-in / fade-out, live volume control (0..1), and AnalyserNode metering for subtle 3D reactivity.
 * - Subtle harmonic chime on chapter transitions.
 */

export type SoundTrack = 'Gilded Void';

const AUDIO_SRC = '/audio/gilded-void.mp3';
const VOLUME_STORAGE_KEY = 'portfolio-audio-volume';
const MAX_OUTPUT_GAIN = 0.65;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const readStoredVolume = (): number => {
  if (typeof window === 'undefined') return 0.45;
  try {
    const raw = window.localStorage.getItem(VOLUME_STORAGE_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) return clamp01(parsed);
    }
  } catch {
    // ignore storage access errors
  }
  return 0.45;
};

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private mediaSource: MediaElementAudioSourceNode | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBuf: Uint8Array<ArrayBuffer> | null = null;
  private pauseTimer: number | null = null;
  private enabled = false;
  private volume = readStoredVolume();
  private listeners = new Set<() => void>();

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getVolume(): number {
    return this.volume;
  }

  public getTrack(): SoundTrack {
    return 'Gilded Void';
  }

  public subscribe(cb: () => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  private notify() {
    this.listeners.forEach((cb) => cb());
  }

  private targetGain(): number {
    return Math.max(0.0001, this.volume * MAX_OUTPUT_GAIN);
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();

      this.audioEl = new Audio(AUDIO_SRC);
      this.audioEl.loop = true;
      this.audioEl.preload = 'none';
      this.audioEl.crossOrigin = 'anonymous';

      this.mediaSource = this.ctx.createMediaElementSource(this.audioEl);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.88;
      this.freqBuf = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

      this.mediaSource.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public async setEnabled(next: boolean): Promise<void> {
    if (next === this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.audioEl) return;

    if (this.pauseTimer !== null) {
      window.clearTimeout(this.pauseTimer);
      this.pauseTimer = null;
    }

    if (next) {
      if (ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch {
          return;
        }
      }
      try {
        await this.audioEl.play();
      } catch {
        return;
      }
      this.enabled = true;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(this.targetGain(), now + 0.85);
    } else {
      this.enabled = false;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      const el = this.audioEl;
      this.pauseTimer = window.setTimeout(() => {
        if (!this.enabled) el.pause();
        this.pauseTimer = null;
      }, 430);
    }
    this.notify();
  }

  public setVolume(next: number): void {
    const clamped = clamp01(next);
    this.volume = clamped;
    try {
      window.localStorage.setItem(VOLUME_STORAGE_KEY, clamped.toFixed(2));
    } catch {
      // ignore storage errors
    }

    if (clamped > 0 && !this.enabled) {
      void this.setEnabled(true);
      return;
    }

    if (this.ctx && this.masterGain && this.enabled) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.targetGain(), now, 0.06);
    }
    this.notify();
  }

  public async toggle(): Promise<void> {
    await this.setEnabled(!this.enabled);
  }

  public cycleTrack(): void {
    this.playChime(0);
    this.notify();
  }

  /** Normalized 0..1 calm audio energy for subtle 3D breathing */
  public getEnergy(): number {
    if (!this.enabled || !this.analyser || !this.freqBuf || this.volume <= 0.001) return 0;
    this.analyser.getByteFrequencyData(this.freqBuf);
    let sum = 0;
    const bins = Math.min(18, this.freqBuf.length);
    for (let i = 0; i < bins; i++) sum += this.freqBuf[i];
    return Math.min(1, (sum / (bins * 255)) * 1.05);
  }

  /** Soft harmonic bell ping when shifting story chapters or triggering shockwave */
  public playChime(stepIndex: number): void {
    if (!this.enabled || !this.ctx || !this.masterGain || this.volume <= 0.01) return;
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const freq = scale[Math.abs(stepIndex) % scale.length];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.004, now + 0.55);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.9);
  }
}

export const ambientAudio = new AmbientAudioEngine();
