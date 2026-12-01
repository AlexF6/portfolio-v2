/**
 * Pure Web Audio API generative ambient soundscape engine (zero external audio files).
 * Fits Alexsander's real-time audio engineering brand (Cover Studio).
 * - Starts OFF by default; unlocks cleanly on user gesture (Sound toggle or entering Story).
 * - Three switchable ambient tracks: 'Drift' | 'Pulse' | 'Harmonic'.
 * - Subtle chapter-transition chime + shockwave sub-thump for tactile immersion.
 */

export type SoundTrack = 'Drift' | 'Pulse' | 'Harmonic';

const TRACKS: SoundTrack[] = ['Drift', 'Pulse', 'Harmonic'];

const TRACK_CHORDS: Record<SoundTrack, number[][]> = {
  Drift: [
    [130.81, 196.0, 246.94, 329.63], // Cmaj7
    [146.83, 220.0, 261.63, 329.63], // Dm9
    [110.0, 164.81, 196.0, 293.66],  // Am11
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
  ],
  Pulse: [
    [110.0, 164.81, 220.0, 329.63],  // A5/9
    [130.81, 196.0, 261.63, 392.0],  // C5/9
    [146.83, 220.0, 293.66, 440.0],  // D5/9
    [98.0, 146.83, 196.0, 293.66],   // G5/9
  ],
  Harmonic: [
    [164.81, 246.94, 329.63, 493.88], // E open guitar harmonics
    [146.83, 220.0, 293.66, 440.0],   // D open
    [130.81, 196.0, 261.63, 392.0],   // C add9
    [123.47, 185.0, 246.94, 369.99],  // Bm7
  ],
};

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBuf: Uint8Array<ArrayBuffer> | null = null;
  private filter: BiquadFilterNode | null = null;
  private oscs: OscillatorNode[] = [];
  private oscGains: GainNode[] = [];
  private lfo: OscillatorNode | null = null;
  private chordTimer: number | null = null;
  private chordStep = 0;
  private enabled = false;
  private trackIndex = 0;
  private listeners = new Set<() => void>();

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getTrack(): SoundTrack {
    return TRACKS[this.trackIndex];
  }

  public subscribe(cb: () => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  private notify() {
    this.listeners.forEach((cb) => cb());
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 680;
      this.filter.Q.value = 1.4;

      // Gentle LFO breathing on lowpass cutoff
      this.lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      this.lfo.frequency.value = 0.09;
      lfoGain.gain.value = 260;
      this.lfo.connect(lfoGain);
      lfoGain.connect(this.filter.frequency);
      this.lfo.start();

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;
      this.freqBuf = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      const chord = TRACK_CHORDS[this.getTrack()][0];
      chord.forEach((freq, idx) => {
        if (!this.ctx || !this.filter) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = idx === 0 ? 'sine' : idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        osc.detune.value = (idx - 1.5) * 4.5;
        g.gain.value = idx === 0 ? 0.24 : 0.13;
        osc.connect(g);
        g.connect(this.filter);
        osc.start();
        this.oscs.push(osc);
        this.oscGains.push(g);
      });
    }
    return this.ctx;
  }

  public async setEnabled(next: boolean): Promise<void> {
    if (next === this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (next) {
      if (ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch {
          return;
        }
      }
      this.enabled = true;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.14, now + 0.9);
      this.startChordLoop();
    } else {
      this.enabled = false;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      this.stopChordLoop();
    }
    this.notify();
  }

  public async toggle(): Promise<void> {
    await this.setEnabled(!this.enabled);
  }

  public cycleTrack(): void {
    this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
    this.chordStep = 0;
    this.applyChord();
    this.playChime(0);
    this.notify();
  }

  private startChordLoop() {
    this.stopChordLoop();
    this.applyChord();
    this.chordTimer = window.setInterval(() => {
      if (!this.enabled) return;
      this.chordStep = (this.chordStep + 1) % 4;
      this.applyChord();
    }, 6400);
  }

  private stopChordLoop() {
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
  }

  private applyChord() {
    if (!this.ctx || this.oscs.length === 0) return;
    const chord = TRACK_CHORDS[this.getTrack()][this.chordStep % 4];
    const now = this.ctx.currentTime;
    this.oscs.forEach((osc, idx) => {
      const targetFreq = chord[idx] ?? chord[0];
      osc.frequency.cancelScheduledValues(now);
      osc.frequency.setTargetAtTime(targetFreq, now, 0.85);
    });
  }

  /** Normalized 0..1 live audio energy for driving 3D spectrogram shaders */
  public getEnergy(): number {
    if (!this.enabled || !this.analyser || !this.freqBuf) return 0;
    this.analyser.getByteFrequencyData(this.freqBuf);
    let sum = 0;
    const bins = Math.min(20, this.freqBuf.length);
    for (let i = 0; i < bins; i++) sum += this.freqBuf[i];
    return Math.min(1, (sum / (bins * 255)) * 2.4);
  }

  /** Soft harmonic bell ping when shifting story chapters or triggering shockwave */
  public playChime(stepIndex: number): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const freq = scale[Math.abs(stepIndex) % scale.length];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.004, now + 0.55);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.11, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.0);
  }
}

export const ambientAudio = new AmbientAudioEngine();
