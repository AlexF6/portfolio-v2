/**
 * Live Signal Lab — Real Browser-Native Interactive Studio Instruments:
 * 1. Interactive Dotted Signal Seal Core (2D particle matrix shaped as an acoustic pick/waveform, scatters under cursor & pulses with audio)
 * 2. Cover Studio 4-Stem Audio Engine (Pure Web Audio API synth + Mix Presets + Solo/Mute/Gain + Live FFT + Live 6-String Guitar Fretboard)
 * 3. Clips 9:16 Active-Speaker Framing Lab (Interactive 16:9 -> 9:16 spring-damped YuNet tracker + live word-snapped captions)
 */

type StemKey = 'drums' | 'bass' | 'guitar' | 'lead';
type FramingMode = 'smart_crop' | 'split_screen' | 'blur_bg' | 'stack' | 'pip';
type MixPresetId = 'full' | 'no-guitar' | 'solo-guitar' | 'rhythm';

interface ChordDef {
  name: string;
  bassHz: number;
  guitarHz: number[];
  leadHz: number[];
  frets: (number | null)[]; // 6 strings E A D G B e (null = muted, 0 = open, 1..4 = fret)
}

const CHORDS: ChordDef[] = [
  {
    name: 'Am7',
    bassHz: 110.0,
    guitarHz: [220.0, 261.63, 329.63, 392.0],
    leadHz: [523.25, 493.88, 440.0, 392.0],
    frets: [null, 0, 2, 0, 1, 0],
  },
  {
    name: 'Fmaj7',
    bassHz: 87.31,
    guitarHz: [174.61, 220.0, 261.63, 329.63],
    leadHz: [440.0, 523.25, 659.25, 523.25],
    frets: [null, null, 3, 2, 1, 0],
  },
  {
    name: 'C',
    bassHz: 130.81,
    guitarHz: [261.63, 329.63, 392.0, 523.25],
    leadHz: [659.25, 587.33, 523.25, 392.0],
    frets: [null, 3, 2, 0, 1, 0],
  },
  {
    name: 'G6',
    bassHz: 98.0,
    guitarHz: [196.0, 246.94, 293.66, 329.63],
    leadHz: [493.88, 587.33, 493.88, 440.0],
    frets: [3, 2, 0, 0, 0, 0],
  },
];

const MIX_PRESETS: Record<MixPresetId, Record<StemKey, { gain: number; muted: boolean; solo: boolean }>> = {
  full: {
    drums: { gain: 0.82, muted: false, solo: false },
    bass: { gain: 0.78, muted: false, solo: false },
    guitar: { gain: 0.9, muted: false, solo: false },
    lead: { gain: 0.72, muted: false, solo: false },
  },
  'no-guitar': {
    drums: { gain: 0.88, muted: false, solo: false },
    bass: { gain: 0.84, muted: false, solo: false },
    guitar: { gain: 0.0, muted: true, solo: false },
    lead: { gain: 0.76, muted: false, solo: false },
  },
  'solo-guitar': {
    drums: { gain: 0.82, muted: false, solo: false },
    bass: { gain: 0.78, muted: false, solo: false },
    guitar: { gain: 0.96, muted: false, solo: true },
    lead: { gain: 0.72, muted: false, solo: false },
  },
  rhythm: {
    drums: { gain: 0.9, muted: false, solo: false },
    bass: { gain: 0.9, muted: false, solo: false },
    guitar: { gain: 0.25, muted: true, solo: false },
    lead: { gain: 0.0, muted: true, solo: false },
  },
};

export function initSignalLab(): () => void {
  const cleanups: (() => void)[] = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // 0. INTERACTIVE DOTTED SIGNAL SEAL CORE (Manifesto Right Column)
  // =========================================================================
  let liveEnergy = 0;
  const sealCanvas = document.getElementById('signal-seal-canvas') as HTMLCanvasElement | null;
  if (sealCanvas) {
    cleanups.push(mountSignalSealCore(sealCanvas, reducedMotion, () => liveEnergy));
  }

  // Trigger smooth X-Ray lens sweep from the Seal button
  const scanBtn = document.getElementById('seal-xray-btn');
  if (scanBtn) {
    const onScan = () => window.dispatchEvent(new CustomEvent('cinema:xray-sweep'));
    scanBtn.addEventListener('click', onScan);
    cleanups.push(() => scanBtn.removeEventListener('click', onScan));
  }

  const root = document.getElementById('signal-lab-deck');
  if (!root) {
    return () => cleanups.forEach((fn) => fn());
  }

  // Switch between Cover Studio Stem Deck & Clips 9:16 Lab
  const tabBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-lab-tab]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-lab-view]'));

  const setActiveTab = (tabId: string) => {
    tabBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lab-tab') === tabId;
      btn.setAttribute('aria-selected', String(active));
    });
    panels.forEach((p) => {
      p.hidden = p.getAttribute('data-lab-view') !== tabId;
    });
  };

  tabBtns.forEach((btn) => {
    const onClick = () => {
      const id = btn.getAttribute('data-lab-tab');
      if (id) setActiveTab(id);
    };
    btn.addEventListener('click', onClick);
    cleanups.push(() => btn.removeEventListener('click', onClick));
  });

  // =========================================================================
  // 1. COVER STUDIO — LIVE 4-STEM WEB AUDIO ENGINE + GUITAR FRETBOARD
  // =========================================================================
  const playBtn = document.getElementById('lab-audio-play') as HTMLButtonElement | null;
  const specCanvas = document.getElementById('lab-spectrum-canvas') as HTMLCanvasElement | null;
  const chordCanvas = document.getElementById('lab-chord-canvas') as HTMLCanvasElement | null;
  const chordOut = document.getElementById('lab-chord-name');
  const nextChordOut = document.getElementById('lab-chord-next');
  const beatDots = Array.from(root.querySelectorAll<HTMLElement>('[data-beat-dot]'));
  const statusOut = document.getElementById('lab-audio-status');
  const presetBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-mix-preset]'));

  const stemState: Record<StemKey, { gain: number; muted: boolean; solo: boolean; meter: number }> = {
    drums: { gain: 0.82, muted: false, solo: false, meter: 0 },
    bass: { gain: 0.78, muted: false, solo: false, meter: 0 },
    guitar: { gain: 0.9, muted: false, solo: false, meter: 0 },
    lead: { gain: 0.72, muted: false, solo: false, meter: 0 },
  };

  let audioCtx: AudioContext | null = null;
  let analyser: AnalyserNode | null = null;
  let freqData: Uint8Array<ArrayBuffer> | null = null;
  let timeData: Uint8Array<ArrayBuffer> | null = null;
  let stemBuses: Record<StemKey, GainNode> | null = null;
  let isPlaying = false;
  let stepIndex = 0;
  let activeChordIdx = 0;
  let stepTimer: number | null = null;
  let noiseBuf: AudioBuffer | null = null;

  const drawFretboard = (chord: ChordDef) => {
    if (!chordCanvas) return;
    const ctx = chordCanvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 132;
    const h = 152;
    if (chordCanvas.width !== Math.round(w * dpr)) {
      chordCanvas.width = Math.round(w * dpr);
      chordCanvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const padX = 20;
    const topY = 34;
    const gridW = w - padX * 2;
    const gridH = 92;
    const strings = 6;
    const frets = 4;

    // Chord title
    ctx.fillStyle = '#e9b44c';
    ctx.font = '800 15px "Archivo Variable", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(chord.name, w * 0.5, 16);

    // Nut (thick top bar)
    ctx.fillStyle = 'rgba(242, 244, 247, 0.72)';
    ctx.fillRect(padX, topY, gridW, 3);

    // Fret lines
    ctx.strokeStyle = 'rgba(242, 244, 247, 0.16)';
    ctx.lineWidth = 1;
    for (let f = 1; f <= frets; f++) {
      const y = topY + (gridH * f) / frets;
      ctx.beginPath();
      ctx.moveTo(padX, y);
      ctx.lineTo(padX + gridW, y);
      ctx.stroke();
    }

    // String lines + open/muted/finger dots
    const stringLabels = ['E', 'A', 'D', 'G', 'B', 'e'];
    for (let s = 0; s < strings; s++) {
      const x = padX + (gridW * s) / (strings - 1);
      ctx.strokeStyle = 'rgba(242, 244, 247, 0.24)';
      ctx.lineWidth = s < 3 ? 1.35 : 0.9;
      ctx.beginPath();
      ctx.moveTo(x, topY);
      ctx.lineTo(x, topY + gridH);
      ctx.stroke();

      // String name at bottom
      ctx.fillStyle = 'rgba(154, 164, 178, 0.72)';
      ctx.font = '500 9px "JetBrains Mono Variable", monospace';
      ctx.fillText(stringLabels[s], x, topY + gridH + 15);

      const fret = chord.frets[s];
      if (fret === null) {
        ctx.fillStyle = 'rgba(154, 164, 178, 0.65)';
        ctx.font = '600 10px "JetBrains Mono Variable", monospace';
        ctx.fillText('×', x, topY - 7);
      } else if (fret === 0) {
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(x, topY - 10, 3.6, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const fy = topY + ((fret - 0.5) * gridH) / frets;
        ctx.fillStyle = '#e9b44c';
        ctx.beginPath();
        ctx.arc(x, fy, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.textAlign = 'left';
  };

  drawFretboard(CHORDS[0]);

  const effectiveGain = (key: StemKey): number => {
    const anySolo = (Object.keys(stemState) as StemKey[]).some((k) => stemState[k].solo);
    const st = stemState[key];
    if (anySolo) return st.solo ? st.gain : 0;
    return st.muted ? 0 : st.gain;
  };

  const syncBusGains = () => {
    if (!audioCtx || !stemBuses) return;
    const now = audioCtx.currentTime;
    (Object.keys(stemBuses) as StemKey[]).forEach((k) => {
      stemBuses![k].gain.setTargetAtTime(effectiveGain(k), now, 0.025);
    });
  };

  const syncStemControlsUi = () => {
    (Object.keys(stemState) as StemKey[]).forEach((k) => {
      const st = stemState[k];
      const fader = root.querySelector<HTMLInputElement>(`[data-stem-fader="${k}"]`);
      const soloBtn = root.querySelector<HTMLButtonElement>(`[data-stem-solo="${k}"]`);
      const muteBtn = root.querySelector<HTMLButtonElement>(`[data-stem-mute="${k}"]`);
      if (fader) fader.value = String(Math.round(st.gain * 100));
      if (soloBtn) soloBtn.setAttribute('aria-pressed', String(st.solo));
      if (muteBtn) muteBtn.setAttribute('aria-pressed', String(st.muted));
    });
  };

  const applyMixPreset = (presetId: MixPresetId) => {
    const preset = MIX_PRESETS[presetId];
    if (!preset) return;
    (Object.keys(preset) as StemKey[]).forEach((k) => {
      stemState[k].gain = preset[k].gain;
      stemState[k].muted = preset[k].muted;
      stemState[k].solo = preset[k].solo;
    });
    presetBtns.forEach((b) => {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-mix-preset') === presetId));
    });
    syncStemControlsUi();
    syncBusGains();
    if (!isPlaying) void setPlaying(true);
  };

  presetBtns.forEach((btn) => {
    const onPreset = () => {
      const id = btn.getAttribute('data-mix-preset') as MixPresetId | null;
      if (id) applyMixPreset(id);
    };
    btn.addEventListener('click', onPreset);
    cleanups.push(() => btn.removeEventListener('click', onPreset));
  });

  const ensureAudio = (): AudioContext | null => {
    if (audioCtx) return audioCtx;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();

    const master = audioCtx.createGain();
    master.gain.value = 0.62;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.78;
    freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    timeData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));

    master.connect(analyser);
    analyser.connect(audioCtx.destination);

    stemBuses = {
      drums: audioCtx.createGain(),
      bass: audioCtx.createGain(),
      guitar: audioCtx.createGain(),
      lead: audioCtx.createGain(),
    };
    (Object.keys(stemBuses) as StemKey[]).forEach((k) => {
      stemBuses![k].gain.value = effectiveGain(k);
      stemBuses![k].connect(master);
    });

    noiseBuf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.25), audioCtx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;

    return audioCtx;
  };

  const triggerStep = () => {
    if (!audioCtx || !stemBuses || !isPlaying) return;
    const now = audioCtx.currentTime;
    const stepInBar = stepIndex % 8;
    const chordIdx = Math.floor(stepIndex / 8) % CHORDS.length;
    const nextChordIdx = (chordIdx + 1) % CHORDS.length;
    const chord = CHORDS[chordIdx];

    if (chordIdx !== activeChordIdx || stepIndex === 0) {
      activeChordIdx = chordIdx;
      drawFretboard(chord);
    }

    if (chordOut) chordOut.textContent = chord.name;
    if (nextChordOut) nextChordOut.textContent = CHORDS[nextChordIdx].name;
    const beat = Math.floor(stepInBar / 2);
    beatDots.forEach((d, idx) => {
      d.setAttribute('data-active', String(idx === beat));
    });

    // DRUMS
    if (stepInBar === 0 || stepInBar === 5) {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      g.gain.setValueAtTime(0.65, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(g);
      g.connect(stemBuses.drums);
      osc.start(now);
      osc.stop(now + 0.24);
      stemState.drums.meter = Math.max(stemState.drums.meter, 0.95);
    }

    if ((stepInBar === 2 || stepInBar === 6) && noiseBuf) {
      const src = audioCtx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = audioCtx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1850;
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      src.connect(bp);
      bp.connect(g);
      g.connect(stemBuses.drums);
      src.start(now);
      src.stop(now + 0.15);
      stemState.drums.meter = Math.max(stemState.drums.meter, 0.82);
    }

    if (noiseBuf) {
      const src = audioCtx.createBufferSource();
      src.buffer = noiseBuf;
      const hp = audioCtx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 7200;
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(stepInBar % 2 === 0 ? 0.08 : 0.045, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      src.connect(hp);
      hp.connect(g);
      g.connect(stemBuses.drums);
      src.start(now);
      src.stop(now + 0.055);
      stemState.drums.meter = Math.max(stemState.drums.meter, 0.35);
    }

    // BASS
    if (stepInBar === 0 || stepInBar === 3 || stepInBar === 6) {
      const osc = audioCtx.createOscillator();
      const lp = audioCtx.createBiquadFilter();
      const g = audioCtx.createGain();
      osc.type = 'triangle';
      const mult = stepInBar === 6 ? 1.5 : 1;
      osc.frequency.setValueAtTime(chord.bassHz * mult, now);
      lp.type = 'lowpass';
      lp.frequency.value = 340;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.45, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      osc.connect(lp);
      lp.connect(g);
      g.connect(stemBuses.bass);
      osc.start(now);
      osc.stop(now + 0.5);
      stemState.bass.meter = 0.88;
    }

    // GUITAR
    if (stepInBar === 0 || stepInBar === 3 || stepInBar === 4) {
      chord.guitarHz.forEach((hz, idx) => {
        if (!audioCtx || !stemBuses) return;
        const onset = now + idx * 0.018;
        const osc = audioCtx.createOscillator();
        const lp = audioCtx.createBiquadFilter();
        const g = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(hz, onset);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2400, onset);
        lp.frequency.exponentialRampToValueAtTime(520, onset + 0.55);
        g.gain.setValueAtTime(0.001, onset);
        g.gain.linearRampToValueAtTime(0.11, onset + 0.012);
        g.gain.exponentialRampToValueAtTime(0.001, onset + 0.65);
        osc.connect(lp);
        lp.connect(g);
        g.connect(stemBuses.guitar);
        osc.start(onset);
        osc.stop(onset + 0.68);
      });
      stemState.guitar.meter = 0.92;
    }

    // LEAD
    if (stepInBar % 2 === 0) {
      const noteHz = chord.leadHz[(stepInBar / 2) % chord.leadHz.length];
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(noteHz, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.035);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
      osc.connect(g);
      g.connect(stemBuses.lead);
      osc.start(now);
      osc.stop(now + 0.46);
      stemState.lead.meter = 0.84;
    }

    stepIndex++;
  };

  const setPlaying = async (next: boolean) => {
    if (next) {
      const ctx = ensureAudio();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch {
          return;
        }
      }
      isPlaying = true;
      stepIndex = 0;
      triggerStep();
      stepTimer = window.setInterval(triggerStep, 312);
    } else {
      isPlaying = false;
      liveEnergy = 0;
      if (stepTimer !== null) {
        window.clearInterval(stepTimer);
        stepTimer = null;
      }
    }

    if (playBtn) {
      playBtn.setAttribute('aria-pressed', String(isPlaying));
      const playLbl = playBtn.getAttribute('data-label-play') || 'Play live stems';
      const stopLbl = playBtn.getAttribute('data-label-stop') || 'Stop playback';
      const txt = playBtn.querySelector('[data-play-text]');
      if (txt) txt.textContent = isPlaying ? stopLbl : playLbl;
    }
    if (statusOut) {
      statusOut.textContent = isPlaying ? '96 BPM · 48 kHz · Live Web Audio' : 'Standby · Pick a preset or press Play';
    }
  };

  if (playBtn) {
    const onPlayClick = () => void setPlaying(!isPlaying);
    playBtn.addEventListener('click', onPlayClick);
    cleanups.push(() => playBtn.removeEventListener('click', onPlayClick));
  }

  (Object.keys(stemState) as StemKey[]).forEach((key) => {
    const fader = root.querySelector<HTMLInputElement>(`[data-stem-fader="${key}"]`);
    const soloBtn = root.querySelector<HTMLButtonElement>(`[data-stem-solo="${key}"]`);
    const muteBtn = root.querySelector<HTMLButtonElement>(`[data-stem-mute="${key}"]`);

    if (fader) {
      const onInput = () => {
        stemState[key].gain = Number(fader.value) / 100;
        presetBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        syncBusGains();
      };
      fader.addEventListener('input', onInput);
      cleanups.push(() => fader.removeEventListener('input', onInput));
    }

    if (soloBtn) {
      const onSolo = () => {
        stemState[key].solo = !stemState[key].solo;
        if (stemState[key].solo) stemState[key].muted = false;
        presetBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        syncStemControlsUi();
        syncBusGains();
      };
      soloBtn.addEventListener('click', onSolo);
      cleanups.push(() => soloBtn.removeEventListener('click', onSolo));
    }

    if (muteBtn) {
      const onMute = () => {
        stemState[key].muted = !stemState[key].muted;
        if (stemState[key].muted) stemState[key].solo = false;
        presetBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        syncStemControlsUi();
        syncBusGains();
      };
      muteBtn.addEventListener('click', onMute);
      cleanups.push(() => muteBtn.removeEventListener('click', onMute));
    }
  });

  // Live FFT + Waveform Visualizer + Stem VU Meters
  let specRaf = 0;
  let specVisible = false;
  let phase = 0;

  const drawSpectrum = () => {
    if (!specCanvas || !specVisible) {
      specRaf = 0;
      return;
    }
    const ctx = specCanvas.getContext('2d');
    if (!ctx) return;

    const rect = specCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(200, Math.round(rect.width));
    const h = Math.max(120, Math.round(rect.height));
    if (specCanvas.width !== Math.round(w * dpr) || specCanvas.height !== Math.round(h * dpr)) {
      specCanvas.width = Math.round(w * dpr);
      specCanvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(242, 244, 247, 0.06)';
    ctx.lineWidth = 1;
    for (let y = h * 0.25; y < h; y += h * 0.25) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    phase += isPlaying ? 0.075 : 0.02;

    const bars = 40;
    const barGap = 4;
    const barW = Math.max(2, (w - (bars - 1) * barGap) / bars);

    if (isPlaying && analyser && freqData && timeData) {
      analyser.getByteFrequencyData(freqData);
      analyser.getByteTimeDomainData(timeData);
      let s = 0;
      for (let i = 0; i < 16; i++) s += freqData[i];
      liveEnergy = Math.min(1, s / (16 * 220));
    } else {
      liveEnergy = 0;
    }

    for (let i = 0; i < bars; i++) {
      let val = 0;
      if (isPlaying && freqData) {
        const idx = Math.min(freqData.length - 1, Math.floor((i / bars) * (freqData.length * 0.65)));
        val = freqData[idx] / 255;
      } else {
        const norm = i / bars;
        const env = Math.sin(norm * Math.PI);
        val = (0.14 + 0.16 * Math.abs(Math.sin(norm * 10 + phase) * Math.cos(norm * 5 - phase * 0.6))) * env;
      }

      const bh = Math.max(4, val * (h * 0.78));
      const x = i * (barW + barGap);
      const y = h - bh - 10;
      const isPeak = val > 0.54;
      ctx.fillStyle = isPeak ? '#e9b44c' : 'rgba(242, 244, 247, 0.42)';
      ctx.beginPath();
      ctx.roundRect(x, y, barW, bh, 2);
      ctx.fill();
    }

    ctx.strokeStyle = isPlaying ? '#e9b44c' : 'rgba(233, 180, 76, 0.48)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const samples = 84;
    for (let i = 0; i < samples; i++) {
      const px = (i / (samples - 1)) * w;
      let py = h * 0.46;
      if (isPlaying && timeData) {
        const idx = Math.floor((i / samples) * timeData.length);
        const v = (timeData[idx] - 128) / 128;
        py = h * 0.46 + v * (h * 0.34);
      } else {
        const norm = i / samples;
        py = h * 0.46 + Math.sin(norm * Math.PI * 6 + phase * 1.4) * Math.sin(norm * Math.PI) * 14;
      }
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    (Object.keys(stemState) as StemKey[]).forEach((key) => {
      const st = stemState[key];
      st.meter *= 0.89;
      const meterEl = root.querySelector<HTMLElement>(`[data-stem-meter="${key}"]`);
      if (meterEl) {
        const eff = isPlaying ? st.meter * effectiveGain(key) : 0.08 * effectiveGain(key);
        meterEl.style.transform = `scaleX(${Math.max(0.03, Math.min(1, eff)).toFixed(3)})`;
      }
    });

    specRaf = requestAnimationFrame(drawSpectrum);
  };

  // =========================================================================
  // 2. CLIPS — INTERACTIVE 9:16 ACTIVE-SPEAKER TRACKING LAB
  // =========================================================================
  const clipsCanvas = document.getElementById('lab-clips-canvas') as HTMLCanvasElement | null;
  const framingBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-clips-lab-mode]'));
  const framingDescEl = document.getElementById('lab-clips-desc');
  const framingCaptionEl = document.getElementById('lab-clips-caption');

  let activeFraming: FramingMode = 'smart_crop';
  let userDragging = false;
  let speakerAX = 0.34;
  let speakerAY = 0.44;
  let speakerBX = 0.72;
  let speakerBY = 0.46;
  let activeSpeaker: 'A' | 'B' = 'A';
  let camCenterX = 0.34;
  let clipsTime = 0;
  let clipsRaf = 0;

  const captionWords = ['Local', 'GPU', 'inference', 'at', '~8×', 'realtime', 'with', 'zero', 'API', 'keys.'];

  framingBtns.forEach((btn) => {
    const onSelect = () => {
      const m = btn.getAttribute('data-clips-lab-mode') as FramingMode | null;
      if (!m) return;
      activeFraming = m;
      framingBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      const desc = btn.getAttribute('data-clips-lab-desc');
      if (framingDescEl && desc) framingDescEl.textContent = desc;
    };
    btn.addEventListener('click', onSelect);
    cleanups.push(() => btn.removeEventListener('click', onSelect));
  });

  if (clipsCanvas) {
    const updatePointerSpeaker = (e: PointerEvent) => {
      const rect = clipsCanvas.getBoundingClientRect();
      const sourceW = rect.width * 0.6;
      const rx = (e.clientX - rect.left) / Math.max(sourceW, 1);
      const ry = (e.clientY - rect.top) / Math.max(rect.height, 1);
      if (rx >= 0 && rx <= 1) {
        speakerAX = Math.max(0.14, Math.min(0.86, rx));
        speakerAY = Math.max(0.24, Math.min(0.74, ry));
        activeSpeaker = 'A';
      }
    };

    const onDown = (e: PointerEvent) => {
      userDragging = true;
      updatePointerSpeaker(e);
    };
    const onMove = (e: PointerEvent) => {
      if (userDragging) updatePointerSpeaker(e);
    };
    const onUp = () => {
      userDragging = false;
    };

    clipsCanvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    cleanups.push(() => {
      clipsCanvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    });
  }

  const drawClipsLab = () => {
    if (!clipsCanvas || !specVisible) {
      clipsRaf = 0;
      return;
    }
    const ctx = clipsCanvas.getContext('2d');
    if (!ctx) return;

    const rect = clipsCanvas.getBoundingClientRect();
    if (rect.width < 40) {
      clipsRaf = requestAnimationFrame(drawClipsLab);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (clipsCanvas.width !== Math.round(w * dpr) || clipsCanvas.height !== Math.round(h * dpr)) {
      clipsCanvas.width = Math.round(w * dpr);
      clipsCanvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    clipsTime += 0.018;
    if (!userDragging) {
      speakerAX = 0.32 + Math.sin(clipsTime * 0.9) * 0.09;
      speakerAY = 0.46 + Math.cos(clipsTime * 0.6) * 0.03;
      speakerBX = 0.72 + Math.cos(clipsTime * 0.75) * 0.06;
      speakerBY = 0.48 + Math.sin(clipsTime * 0.55) * 0.03;
      activeSpeaker = Math.floor(clipsTime / 2.8) % 2 === 0 ? 'A' : 'B';
    }

    const targetX = activeSpeaker === 'A' ? speakerAX : speakerBX;
    camCenterX += (targetX - camCenterX) * 0.09;

    const gap = 20;
    const outH = h - 24;
    const outW = Math.min(w * 0.32, outH * (9 / 16));
    const srcW = w - outW - gap - 16;
    const srcH = Math.min(h - 24, srcW * (9 / 16));
    const srcX = 8;
    const srcY = (h - srcH) * 0.5;
    const outX = srcX + srcW + gap;
    const outY = (h - outH) * 0.5;

    ctx.fillStyle = '#090d14';
    ctx.strokeStyle = 'rgba(242, 244, 247, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(srcX, srcY, srcW, srcH, 10);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(242, 244, 247, 0.05)';
    for (let i = 1; i < 4; i++) {
      const gx = srcX + (srcW * i) / 4;
      ctx.beginPath();
      ctx.moveTo(gx, srcY);
      ctx.lineTo(gx, srcY + srcH);
      ctx.stroke();
    }

    const drawSpeakerNode = (nx: number, ny: number, label: string, isActive: boolean) => {
      const px = srcX + nx * srcW;
      const py = srcY + ny * srcH;
      const boxS = Math.min(srcW, srcH) * 0.24;

      ctx.fillStyle = isActive ? 'rgba(233, 180, 76, 0.22)' : 'rgba(242, 244, 247, 0.08)';
      ctx.beginPath();
      ctx.arc(px, py - boxS * 0.08, boxS * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(px, py + boxS * 0.38, boxS * 0.36, boxS * 0.2, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isActive ? '#e9b44c' : 'rgba(242, 244, 247, 0.28)';
      ctx.lineWidth = isActive ? 1.5 : 1;
      ctx.strokeRect(px - boxS * 0.5, py - boxS * 0.52, boxS, boxS);

      ctx.fillStyle = isActive ? '#e9b44c' : '#9aa4b2';
      ctx.font = '600 10px "JetBrains Mono Variable", monospace';
      ctx.fillText(isActive ? `${label} · 0.98` : `${label} · idle`, px - boxS * 0.5, py - boxS * 0.6);
    };

    drawSpeakerNode(speakerAX, speakerAY, 'SPK_A', activeSpeaker === 'A');
    drawSpeakerNode(speakerBX, speakerBY, 'SPK_B', activeSpeaker === 'B');

    const cropW = srcH * (9 / 16);
    const cropX = Math.max(srcX + 4, Math.min(srcX + srcW - cropW - 4, srcX + camCenterX * srcW - cropW * 0.5));
    if (activeFraming === 'smart_crop') {
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1.75;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(cropX, srcY + 4, cropW, srcH - 8);
      ctx.setLineDash([]);
    }

    ctx.fillStyle = '#9aa4b2';
    ctx.font = '500 10px "JetBrains Mono Variable", monospace';
    ctx.fillText('16:9 SOURCE · DRAG SPEAKER', srcX + 10, srcY + 18);

    ctx.fillStyle = '#070a10';
    ctx.strokeStyle = 'rgba(233, 180, 76, 0.45)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.roundRect(outX, outY, outW, outH, 12);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(outX + 2, outY + 2, outW - 4, outH - 4, 10);
    ctx.clip();

    if (activeFraming === 'smart_crop') {
      const offset = (targetX - camCenterX) * outW * 0.6;
      const cx = outX + outW * 0.5 + offset;
      const cy = outY + outH * 0.42;
      ctx.fillStyle = 'rgba(233, 180, 76, 0.24)';
      ctx.beginPath();
      ctx.arc(cx, cy - 12, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, cy + 28, 32, 18, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#34d399';
      ctx.strokeRect(cx - 32, cy - 42, 64, 64);
    } else if (activeFraming === 'split_screen' || activeFraming === 'stack') {
      ctx.fillStyle = '#111724';
      ctx.fillRect(outX + 6, outY + 24, outW - 12, outH * 0.4);
      ctx.fillStyle = '#141c2c';
      ctx.fillRect(outX + 6, outY + 28 + outH * 0.4, outW - 12, outH * 0.4);
      ctx.fillStyle = '#e9b44c';
      ctx.beginPath();
      ctx.arc(outX + outW * 0.5, outY + 24 + outH * 0.2, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(242, 244, 247, 0.55)';
      ctx.beginPath();
      ctx.arc(outX + outW * 0.5, outY + 28 + outH * 0.6, 14, 0, Math.PI * 2);
      ctx.fill();
    } else if (activeFraming === 'blur_bg') {
      ctx.fillStyle = 'rgba(233, 180, 76, 0.08)';
      ctx.fillRect(outX, outY, outW, outH);
      ctx.fillStyle = '#121824';
      ctx.fillRect(outX + 6, outY + outH * 0.34, outW - 12, outH * 0.32);
      ctx.strokeStyle = 'rgba(242, 244, 247, 0.35)';
      ctx.strokeRect(outX + 6, outY + outH * 0.34, outW - 12, outH * 0.32);
    } else if (activeFraming === 'pip') {
      ctx.fillStyle = '#101622';
      ctx.fillRect(outX + 6, outY + 24, outW - 12, outH - 64);
      ctx.fillStyle = 'rgba(233, 180, 76, 0.3)';
      ctx.strokeStyle = '#e9b44c';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(outX + outW - 30, outY + 52, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    const wordIdx = Math.floor(clipsTime * 2.2) % captionWords.length;
    const activeWord = captionWords[wordIdx];
    ctx.fillStyle = 'rgba(8, 11, 16, 0.82)';
    ctx.beginPath();
    ctx.roundRect(outX + 10, outY + outH - 42, outW - 20, 26, 6);
    ctx.fill();

    ctx.fillStyle = '#e9b44c';
    ctx.font = '800 12px "Archivo Variable", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(activeWord.toUpperCase(), outX + outW * 0.5, outY + outH - 25);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#e9b44c';
    ctx.font = '600 9px "JetBrains Mono Variable", monospace';
    ctx.fillText(`9:16 · ${activeFraming.toUpperCase()}`, outX + 10, outY + 16);
    ctx.restore();

    if (framingCaptionEl) {
      framingCaptionEl.textContent = `cam_x=${camCenterX.toFixed(2)} · spk=${activeSpeaker} · --mode ${activeFraming}`;
    }

    clipsRaf = requestAnimationFrame(drawClipsLab);
  };

  const io = new IntersectionObserver(
    (entries) => {
      specVisible = Boolean(entries[0]?.isIntersecting);
      if (specVisible) {
        if (!specRaf) specRaf = requestAnimationFrame(drawSpectrum);
        if (!clipsRaf) clipsRaf = requestAnimationFrame(drawClipsLab);
      } else {
        cancelAnimationFrame(specRaf);
        cancelAnimationFrame(clipsRaf);
        specRaf = 0;
        clipsRaf = 0;
      }
    },
    { threshold: 0.05 }
  );
  io.observe(root);

  return () => {
    void setPlaying(false);
    cancelAnimationFrame(specRaf);
    cancelAnimationFrame(clipsRaf);
    io.disconnect();
    if (audioCtx) {
      void audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    cleanups.forEach((fn) => fn());
  };
}

/**
 * Interactive Stippled Dot-Matrix Guitar-Pick / Signal Seal Core (Right side of About Manifesto)
 * Echoes the real Cover Studio emblem geometry and reacts to cursor repulsion & live Web Audio energy.
 */
function mountSignalSealCore(
  canvas: HTMLCanvasElement,
  reducedMotion: boolean,
  getEnergy: () => number
): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const size = 180;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  interface SealDot {
    tx: number;
    ty: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    isWave: boolean;
    phase: number;
  }

  const dots: SealDot[] = [];
  const cx = size / 2;
  const cy = size / 2;
  const step = 6.5;

  // Build crisp dot-matrix guitar-pick / studio badge silhouette with inner waveform band
  for (let y = 26; y <= size - 26; y += step) {
    for (let x = 26; x <= size - 26; x += step) {
      const nx = (x - cx) / 56;
      const ny = (y - cy) / 60;
      // Guitar-pick implicit contour: wide rounded shoulders at top, soft tapered tip at bottom
      const widthAtY = ny < 0 ? Math.sqrt(Math.max(0, 1 - ny * ny * 1.15)) : Math.max(0, 1 - Math.pow(ny, 1.35));
      if (Math.abs(nx) <= widthAtY * 0.94 && ny >= -0.92 && ny <= 0.96) {
        const waveY = Math.sin(nx * 4.2) * 0.16;
        const isWave = Math.abs(ny - waveY) < 0.22;
        dots.push({
          tx: x,
          ty: y,
          x,
          y,
          vx: 0,
          vy: 0,
          isWave,
          phase: nx * 3.5 + ny * 2.1,
        });
      }
    }
  }

  let ptrX = -999;
  let ptrY = -999;
  let rafId = 0;
  let visible = false;
  let disposed = false;
  let t = 0;

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ptrX = e.clientX - r.left;
    ptrY = e.clientY - r.top;
  };
  const onLeave = () => {
    ptrX = -999;
    ptrY = -999;
  };

  canvas.addEventListener('pointermove', onMove, { passive: true });
  canvas.addEventListener('pointerleave', onLeave, { passive: true });

  const render = () => {
    if (disposed) {
      rafId = 0;
      return;
    }
    ctx.clearRect(0, 0, size, size);
    t += 0.045;
    const energy = getEnergy();

    // Subtle dark circular backdrop plate inside the rotating text seal
    ctx.fillStyle = '#0c1018';
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.fill();

    const repR = 46;
    const repR2 = repR * repR;

    for (const d of dots) {
      const targetY = d.ty + (d.isWave ? Math.sin(t + d.phase) * (2.5 + energy * 10) : 0);
      if (!reducedMotion) {
        const dx = d.x - ptrX;
        const dy = d.y - ptrY;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < repR2 && dist2 > 0.1) {
          const dist = Math.sqrt(dist2);
          const f = ((repR - dist) / repR) * 4.2;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx += (d.tx - d.x) * 0.16;
        d.vy += (targetY - d.y) * 0.16;
        d.vx *= 0.76;
        d.vy *= 0.76;
        d.x += d.vx;
        d.y += d.vy;
      } else {
        d.x = d.tx;
        d.y = d.ty;
      }

      ctx.fillStyle = d.isWave ? '#e9b44c' : 'rgba(242, 244, 247, 0.36)';
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.isWave ? 1.85 + energy * 0.8 : 1.35, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reducedMotion && visible) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = 0;
    }
  };

  // Paint initial frame immediately so the core is never empty on fast scroll
  render();

  const io = new IntersectionObserver(
    (entries) => {
      visible = Boolean(entries[0]?.isIntersecting);
      if (visible && !rafId) {
        rafId = requestAnimationFrame(render);
      } else if (!visible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.05 }
  );
  io.observe(canvas);

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    io.disconnect();
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerleave', onLeave);
  };
}
