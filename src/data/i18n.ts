export type Locale = 'en' | 'es';

export function getLocalePrefix(locale: Locale): string {
  return locale === 'es' ? '/es' : '';
}

export function localizedPath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return clean;
  return clean === '/' ? '/es/' : `/es${clean}`;
}

export interface LocalizedContent {
  lang: Locale;
  meta: {
    homeTitle: string;
    homeDescription: string;
    coverStudioTitle: string;
    coverStudioDescription: string;
    clipsTitle: string;
    clipsDescription: string;
  };
  nav: {
    skipToContent: string;
    showCode: string;
    hideCode: string;
    about: string;
    work: string;
    experience: string;
    cv: string;
    contact: string;
    exitXray: string;
    backToStage: string;
  };
  hero: {
    role: string;
    headline: string;
    tagline: string;
    ctaWork: string;
    ctaCv: string;
    cta3d: string;
    availability: string;
    copyEmail: string;
    copied: string;
    coverCardCopy: string;
    clipsCardPrefix: string;
    clipsCardSuffix: string;
    proof: { value: string; label: string }[];
    expHudBanner: string;
    expExit: string;
    expOpenCase: string;
  };
  about: {
    label: string;
    hintDesktop: string;
    inspectBtn: string;
    showStatementBtn: string;
    statementLead: string;
    statementBold1: string;
    statementMid: string;
    statementBold2: string;
    statementEnd: string;
    lensReveal: string;
    proofRow: { value: string; label: string }[];
    capabilitiesHeading: string;
    capabilitiesSub: string;
    capabilities: { num: string; title: string; desc: string }[];
  };
  coverStudio: {
    title: string;
    status: string;
    summary: string;
    openCase: string;
    liveApp: string;
    viewGithub: string;
    subMeta: string;
    modes: { id: string; label: string; summary: string; metric: string }[];
    pipelineNodes: { id: string; label: string; title: string; detail: string; modules: string[] }[];
    specs: { label: string; value: string }[];
    caseStudy: {
      intro: string;
      modesHeading: string;
      archHeading: string;
      repoTopologyHeading: string;
      repoTopology: { dir: string; desc: string }[];
      hardwareHeading: string;
      hardwareBody: string;
      testsHeading: string;
      testRows: { runtime: string; command: string; coverage: string }[];
      nextLabel: string;
    };
  };
  clips: {
    title: string;
    fullTitle: string;
    status: string;
    summaryPrefix: string;
    summarySuffix: string;
    openCase: string;
    subMeta: string;
    throughputTitle: string;
    throughputSub: string;
    throughputNote: string;
    benchmarks: { label: string; speed: string; ratio: number }[];
    framingModes: { id: string; name: string; desc: string }[];
    specs: { label: string; value: string }[];
    caseStudy: {
      intro: string;
      gpuHeading: string;
      speedupBadge: string;
      gpuNote: string;
      guiTitle: string;
      guiBody: string;
      dictTitle: string;
      dictBody: string;
      framingHeading: string;
      allModes: { mode: string; detail: string }[];
      cliHeading: string;
      prevLabel: string;
      backLabel: string;
    };
  };
  webCraft: {
    heading: string;
    subtitle: string;
    liveDemo: string;
    githubSource: string;
    projects: {
      id: string;
      title: string;
      subtitle: string;
      description: string;
      stack: string[];
      liveUrl: string;
      repoUrl: string;
      imageKey: 'spot-ai' | 'nana-beauty';
    }[];
  };
  experience: {
    heading: string;
    availability: string;
    timelineHint: string;
    workLabel: string;
    educationLabel: string;
    stackLabel: string;
    entries: {
      year: string;
      period: string;
      kind: 'work' | 'education';
      title: string;
      organization: string;
      summary?: string;
      stack?: string[];
    }[];
    stackDomains: { domain: string; items: string[] }[];
  };
  motto: {
    eyebrow: string;
    line1: string;
    line2Highlight: string;
    honestLine1: string;
    honestLine2: string;
    hoverHint: string;
    breakBtn: string;
    fixBtn: string;
  };
  dock: {
    site: string;
    mode3d: string;
    showCodeTooltip: string;
    soundOn: string;
    soundOff: string;
  };
  portal: {
    eyebrow: string;
    question: string;
    siteTitle: string;
    siteDesc: string;
    storyTitle: string;
    storyDesc: string;
  };
  story: {
    topLabel: string;
    skipToSite: string;
    scrollCue: string;
    chapters: {
      num: string;
      tag: string;
      headline: string;
      body: string;
      shape: 'ring' | 'globe' | 'cover-studio' | 'clips' | 'hourglass' | 'planets' | 'experience' | 'monolith' | 'contact';
      actionType?: 'pulse' | 'cover-studio' | 'clips' | 'planets' | 'shatter' | 'finish';
      actionLabel?: string;
    }[];
  };
  contact: {
    heading: string;
    body: string;
    sendEmail: string;
    copyEmail: string;
    downloadCv: string;
    location: string;
    circleCta: string;
    steps: { num: string; title: string; sub: string }[];
  };
  ruler: { id: string; label: string }[];
}

export const CONTENT: Record<Locale, LocalizedContent> = {
  en: {
    lang: 'en',
    meta: {
      homeTitle: 'Alexsander González — Full-Stack & Applied AI Engineer',
      homeDescription:
        'Full-Stack & Applied AI Engineer in Medellín. I build AI tools that run on your machine: Rust real-time audio, local ONNX/Vulkan pipelines, and polished web interfaces.',
      coverStudioTitle: 'Cover Studio Case Study — Alexsander González',
      coverStudioDescription:
        'Technical case study for Cover Studio: native Rust WASAPI/ASIO audio engine, Tauri v2, Web AudioWorklet, and PyTorch-free ONNX DirectML stem separation.',
      clipsTitle: 'Clips Case Study — Alexsander González',
      clipsDescription:
        'Technical case study for Clips: 100% local Python, FFmpeg, Faster-Whisper, whisper.cpp Vulkan GPU acceleration (~8× realtime), and YuNet ONNX face tracking.',
    },
    nav: {
      skipToContent: 'Skip to main content',
      showCode: '[ SHOW CODE ]',
      hideCode: '[ HIDE CODE ]',
      about: 'About',
      work: 'Work',
      experience: 'Experience',
      cv: 'CV',
      contact: 'Contact',
      exitXray: 'EXIT [ SHOW CODE ]',
      backToStage: 'Back to Home',
    },
    hero: {
      role: 'Full-Stack & Applied AI Engineer',
      headline: 'I build AI tools that run on your machine.',
      tagline: 'Real-time audio, video and local models. No API keys, no cloud.',
      ctaWork: 'VIEW CASE STUDIES',
      ctaCv: 'DOWNLOAD CV',
      cta3d: 'EXPLORE IN 3D',
      availability: 'Available for Full-Stack & Applied AI roles',
      copyEmail: 'COPY EMAIL',
      copied: 'COPIED',
      coverCardCopy: 'Guitar practice studio · 6-stem AI separation · Rust audio engine',
      clipsCardPrefix: 'Long video to 9:16 shorts · ',
      clipsCardSuffix: ' realtime local transcription',
      proof: [
        { value: '~8×', label: 'realtime local transcription on a mid-range GPU' },
        { value: '6', label: 'stems separated on-device' },
        { value: '0', label: 'API keys or cloud calls' },
      ],
      expHudBanner: '3D INTERACTIVE ORBIT · DRAG TO ROTATE',
      expExit: 'EXIT 3D [ ESC ]',
      expOpenCase: 'OPEN CASE STUDY',
    },
    about: {
      label: 'About',
      hintDesktop: 'Hover statement to inspect the engine layer',
      inspectBtn: 'Inspect stack',
      showStatementBtn: 'Show statement',
      statementLead: 'Most AI apps wrap a remote endpoint. I focus on ',
      statementBold1: 'real-time audio engines, local ONNX and Vulkan pipelines,',
      statementMid: ' and ',
      statementBold2: 'interfaces people actually want to operate every day',
      statementEnd: ' — currently open to Full-Stack, Product, and Applied AI roles.',
      lensReveal:
        'Rust core-audio (cpal · rtrb lock-free) · htdemucs_6s + Basic Pitch ONNX DirectML · whisper.cpp ~8× Vulkan · YuNet ONNX CV · SHA-256 model lock · Zero cloud API keys.',
      proofRow: [
        { value: '~8×', label: 'Vulkan Whisper speed (RX 6600)' },
        { value: '0', label: 'PyTorch or cloud API deps' },
        { value: '3', label: 'Tested runtimes (Rust · Py · TS)' },
        { value: 'SHA-256', label: 'Commit-pinned model verification' },
      ],
      capabilitiesHeading: 'From low-level audio buffers to the final pixel.',
      capabilitiesSub: 'WHAT I BUILD',
      capabilities: [
        {
          num: '01',
          title: 'Real-Time Audio',
          desc: 'Lock-free Rust WASAPI/ASIO engines (cpal, rtrb) paired with Web AudioWorklet mixers, YIN tuners, and sample-accurate looping.',
        },
        {
          num: '02',
          title: 'Local AI & ONNX',
          desc: 'PyTorch-free DirectML and Vulkan inference pipelines (htdemucs_6s, Basic Pitch, whisper.cpp, YuNet) running on consumer GPUs.',
        },
        {
          num: '03',
          title: 'Video Automation',
          desc: 'Programmatic FFmpeg and OpenCV studios with active-speaker tracking, 8 framing engines, and word-snapped dynamic subtitles.',
        },
        {
          num: '04',
          title: 'Full-Stack Systems',
          desc: 'Production Ruby on Rails, FastAPI, Node, React, TypeScript, and relational SQL architectures with clean REST contracts.',
        },
        {
          num: '05',
          title: 'Creative Frontend',
          desc: 'Astro, Three.js GLSL particle shaders, Lenis scroll choreography, and zero-CLS editorial interfaces people enjoy operating.',
        },
        {
          num: '06',
          title: 'Verified Delivery',
          desc: 'Commit-pinned SHA-256 model locks and automated unit test suites across Rust, Python, and TypeScript.',
        },
      ],
    },
    coverStudio: {
      title: 'COVER STUDIO',
      status: 'Live Web App · Open Source',
      summary:
        'Guitar cover recording & practice studio for Windows and web—combining a lock-free native Rust WASAPI/ASIO engine with PyTorch-free ONNX DirectML 6-stem separation and guitar/vocal transcription.',
      openCase: 'Case Study',
      liveApp: 'Try Live App',
      viewGithub: 'GitHub Repo',
      subMeta: 'Zero PyTorch · AMD RX 6600 DirectML',
      modes: [
        {
          id: 'prepare',
          label: 'Prepare',
          summary:
            'Song analysis (tempo, key, capo, Original / No Guitar / Solo Guitar stem mix), ASIO/WASAPI audio interface routing, YIN string tuner, and round-trip latency calibration.',
          metric: 'YIN Tuner · Latency Calibration',
        },
        {
          id: 'play',
          label: 'Play',
          summary:
            'Music-stand view engineered to remain legible from 1–2 meters: current and upcoming chord diagrams, chord lane, count-in, large transport controls, and vocal melody rendered as guitar tab.',
          metric: 'Legible at 1–2 m · Vocal Tab + MIDI',
        },
        {
          id: 'studio',
          label: 'Studio',
          summary:
            'Multi-take timeline with sample-accurate drag looping, lane comping to select the best pass, real-time monitoring, and export of full mixes, isolated guitar stems, or individual takes.',
          metric: 'Sample-Accurate Loop · Stem Export',
        },
      ],
      pipelineNodes: [
        {
          id: 'audio-engine',
          label: 'AUDIO ENGINE',
          title: 'Dual StudioEngine: Native Rust & Web AudioWorklet',
          detail:
            'A single StudioEngine TypeScript interface drives both webEngine.ts (Web Audio + AudioWorklet) and nativeEngine.ts (Rust core-audio via Tauri v2). The Rust engine uses cpal streams, lock-free rtrb ring buffers, sample-accurate looping, metronome, count-in, and ASIO/WASAPI driver probing.',
          modules: ['core-audio/mixer.rs', 'core-audio/native.rs', 'rtrb lock-free', 'Tauri v2'],
        },
        {
          id: 'inference',
          label: 'INFERENCE',
          title: 'PyTorch-Free Local ONNX + Music DSP Sidecar',
          detail:
            'Python ai-worker runs htdemucs_6s (ONNX, 258 MB) for guitar/no-guitar/vocal stem separation and Basic Pitch (ONNX) for polyphonic guitar & vocal transcription, accelerated on AMD RX 6600 via DirectML (~2 min CPU fallback). music_dsp.py computes Ellis DP beat tracking, tuning-aware chromagrams, and HMM/Viterbi chord detection (including power chords and 7ths).',
          modules: ['htdemucs_6s ONNX', 'Basic Pitch ONNX', 'DirectML RX 6600', 'HMM / Viterbi DSP'],
        },
        {
          id: 'integrity',
          label: 'INTEGRITY',
          title: 'Pinned Model Provenance & Cross-Language Tests',
          detail:
            'fetch_models.py downloads commit-pinned model artifacts verified against SHA-256 digests in models.lock.json. Pure domain logic is unit-tested across all three runtimes: cargo test (Rust mixer, YIN, calibration), unittest (DSP, chords, note decoding), and node --test + tsc --noEmit (UI core).',
          modules: ['SHA-256 models.lock.json', 'cargo test', 'Python unittest', 'node --test'],
        },
      ],
      specs: [
        { label: 'Audio Engine', value: 'Rust (WASAPI / ASIO) + Web AudioWorklet' },
        { label: 'ML Runtime', value: 'ONNX Runtime + DirectML · Zero PyTorch' },
        { label: 'Models', value: 'htdemucs_6s (6-stem) + Basic Pitch' },
        { label: 'Verification', value: 'SHA-256 models.lock.json · 3 Test Suites' },
      ],
      caseStudy: {
        intro:
          'Desktop and browser studio for recording guitar covers (with optional vocals) on Windows, pairing a lock-free native Rust WASAPI/ASIO engine with PyTorch-free ONNX stem separation and music transcription accelerated on AMD RX 6600 via DirectML.',
        modesHeading: 'Three Purpose-Built Modes',
        archHeading: 'Dual-Engine Architecture & Local AI Pipeline',
        repoTopologyHeading: 'Repository Topology',
        repoTopology: [
          { dir: 'ui/', desc: 'React + TypeScript (Vite), single UI for browser & Tauri WebView' },
          { dir: 'core-audio/', desc: 'Rust ASIO/WASAPI probing, mixer, YIN, WAV I/O, rtrb' },
          { dir: 'src-tauri/', desc: 'Tauri v2 desktop host & local analysis backend launcher' },
          { dir: 'ai-worker/', desc: 'PyTorch-free Python sidecar (ONNX DirectML + DSP)' },
        ],
        hardwareHeading: 'Hardware & Runtime Notes',
        hardwareBody:
          '6-stem separation takes ~2 minutes on CPU (~6 GB RAM in WSL) and offloads to AMD Radeon RX 6600 VRAM on Windows via ONNX DirectML without bundling PyTorch. Vocal melody is transcribed from the separated vocal stem via Basic Pitch and displayed directly as single-line guitar tab plus MIDI export.',
        testsHeading: 'Cross-Runtime Verification',
        testRows: [
          {
            runtime: 'Rust · core-audio',
            command: 'cargo test -p core-audio',
            coverage: 'Real-time mixer, sample-accurate looping, take assembly, latency calibration, YIN pitch tuner',
          },
          {
            runtime: 'Python · ai-worker',
            command: 'ai-worker/.venv/bin/python -m unittest discover -s ai-worker/tests',
            coverage: 'Model integrity/security, DSP tempo & beats, HMM/Viterbi chord detection, note decoding',
          },
          {
            runtime: 'TypeScript · ui core',
            command: 'cd ui && npx tsc -p tsconfig.core.json && node --test tests/core.test.mjs',
            coverage: 'Pure domain logic: YIN tuner, beat grid, take assembly, WAV encoding, chords/capo/barre, tab',
          },
          {
            runtime: 'TypeScript · full UI',
            command: 'cd ui && npx tsc --noEmit -p .',
            coverage: 'Strict typecheck across Prepare, Play, and Studio screens',
          },
        ],
        nextLabel: 'Next: Clips Case Study',
      },
    },
    clips: {
      title: 'CLIPS',
      fullTitle: 'Programmatic Video-to-Shorts Studio',
      status: 'Private Repository · Case Study',
      summaryPrefix:
        'Local Python + FFmpeg + OpenCV video-to-shorts studio shipped as both a scriptable CLI and an interactive web workbench (',
      summarySuffix:
        ') with autopilot highlight detection, magnetic word-snapped timeline, and editable subtitle dictionaries.',
      openCase: 'Open Case Study',
      subMeta: 'Private Repository · 8 Framing Engines',
      throughputTitle: 'Measured Throughput',
      throughputSub: 'RX 6600 · small',
      throughputNote:
        '100% local execution via whisper.cpp + Vulkan (AMD, NVIDIA, Intel) with automatic CPU Faster-Whisper fallback. Zero API keys or cloud rendering fees.',
      benchmarks: [
        { label: 'whisper.cpp + Vulkan (AMD RX 6600)', speed: '~8× realtime', ratio: 100 },
        { label: 'Faster-Whisper CPU fallback', speed: '~3× realtime', ratio: 37.5 },
      ],
      framingModes: [
        {
          id: 'smart_crop',
          name: 'smart_crop',
          desc: 'Local YuNet ONNX face detection tracks the active speaker and pans a smooth, jitter-free vertical camera.',
        },
        {
          id: 'split_screen',
          name: 'split_screen',
          desc: 'Splits horizontal interviews or two-person podcasts into stacked upper/lower frames automatically.',
        },
        {
          id: 'blur_bg',
          name: 'blur_bg',
          desc: 'Preserves full horizontal framing centered over a darkened, blurred 9:16 backdrop.',
        },
        {
          id: 'stack',
          name: 'stack',
          desc: 'Composes two custom normalized regions vertically—such as speaker webcam above screen/gameplay.',
        },
        {
          id: 'pip',
          name: 'pip',
          desc: 'Full background canvas with floating circular or rectangular speaker camera (auto-detected if unspecified).',
        },
      ],
      specs: [
        { label: 'Execution', value: '100% Local · Zero API Keys' },
        { label: 'GPU Throughput', value: '~8× Realtime Vulkan vs ~3× CPU (RX 6600)' },
        { label: 'Computer Vision', value: 'YuNet ONNX Face Tracking (smart_crop)' },
        { label: 'Surfaces', value: 'Python CLI (clip.py) + Web GUI (:8765)' },
      ],
      caseStudy: {
        intro:
          '100% local Python + FFmpeg + OpenCV video-to-shorts studio (CLI and Web GUI) transforming long-form recordings into 9:16, 4:5, or 1:1 clips with word-level dynamic subtitles, automatic highlight detection, and YuNet ONNX face tracking.',
        gpuHeading: 'Local GPU Transcription & Automatic Fallback',
        speedupBadge: '~2.6× Speedup',
        gpuNote:
          'Configured via engines.yaml using whisper.cpp + Vulkan (AMD, NVIDIA, Intel) with automatic GGML download and transparent CPU fallback.',
        guiTitle: 'Web Workbench · clip.py gui (:8765)',
        guiBody:
          'Drag-and-drop video library, waveform + word-level timeline with automatic word-boundary snapping (Alt to override, F to expand full sentences), live 9:16 subtitle preview (presets.yaml), autopilot highlight rendering, real progress telemetry, and cancellation.',
        dictTitle: 'Subtitle Editing & Dictionary · corrections.yaml',
        dictBody:
          'Double-click inline phrase edits plus persistent dictionary replacements and filler-word cleanup applied identically across both the Web GUI and CLI pipelines, backed by cached JSON transcripts and .ass tracks.',
        framingHeading: 'Eight Programmatic Framing Engines',
        allModes: [
          { mode: 'smart_crop', detail: 'Local YuNet ONNX face detection tracks the active speaker and pans smoothly without jitter.' },
          { mode: 'blur_bg', detail: 'Keeps full horizontal framing centered over a darkened, blurred 9:16 backdrop.' },
          { mode: 'split_screen', detail: 'Splits horizontal interviews or two-person podcasts into stacked top/bottom halves.' },
          { mode: 'center_crop', detail: 'Fast centered aspect conversion for locked-off camera shots.' },
          { mode: 'manual_crop', detail: 'User-defined normalized crop window via --region-a.' },
          { mode: 'fit_color', detail: 'Full frame mounted on a solid color canvas with optional edge cropping.' },
          { mode: 'stack', detail: 'Stacks two custom normalized regions vertically (e.g. webcam above screen/gameplay).' },
          { mode: 'pip', detail: 'Picture-in-picture composition with circular or rectangular camera overlay (auto-detected if omitted).' },
        ],
        cliHeading: 'Scriptable CLI Surface',
        prevLabel: 'Previous: Cover Studio',
        backLabel: 'Return to Home',
      },
    },
    webCraft: {
      heading: 'WEB CRAFT',
      subtitle: 'Public Interfaces · Live Demos & Source',
      liveDemo: 'Live Demo',
      githubSource: 'GitHub Source',
      projects: [
        {
          id: 'spot-ai',
          title: 'SPOT-AI',
          subtitle: 'Curated Generative-AI Gallery',
          description:
            'Immersive showcase interface exploring spatial presentation, WebGL atmosphere, and smooth visual navigation for curated generative media.',
          stack: ['Astro', 'TypeScript', 'Three.js', 'CSS'],
          liveUrl: 'https://ux-design-peach.vercel.app',
          repoUrl: 'https://github.com/AlexF6/ux-design',
          imageKey: 'spot-ai',
        },
        {
          id: 'nana-beauty',
          title: 'NANA Beauty',
          subtitle: 'Editorial Punk/Goth Storefront',
          description:
            'Expressive makeup storefront landing page built around sharp visual art direction, responsive composition, and lightweight static delivery.',
          stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
          liveUrl: 'https://nana-makeup.vercel.app',
          repoUrl: 'https://github.com/AlexF6/nana-makeup',
          imageKey: 'nana-beauty',
        },
      ],
    },
    experience: {
      heading: 'EXPERIENCE & EDUCATION',
      availability: 'Available for Full-Stack, Product & Applied AI roles',
      timelineHint: 'Scroll through timeline',
      workLabel: 'Work Experience',
      educationLabel: 'Education',
      stackLabel: 'Technical Capabilities',
      entries: [
        {
          year: '2026',
          period: '2026 — Present',
          kind: 'education',
          title: 'Systems Engineering',
          organization: 'Instituto Tecnológico Metropolitano de Medellín (ITM)',
        },
        {
          year: '2025',
          period: '2025',
          kind: 'work',
          title: 'Full-Stack Developer Apprentice',
          organization: 'ABA Tech',
          summary:
            'Built full-stack e-commerce applications with Ruby on Rails, React, TypeScript, and relational SQL databases. Implemented RESTful APIs, modular Material UI interfaces, Active Storage file pipelines, and Dockerized development workflows under Git.',
          stack: ['Ruby on Rails', 'React', 'TypeScript', 'SQL', 'Material UI', 'Docker'],
        },
        {
          year: '2022',
          period: '2022 — 2026',
          kind: 'education',
          title: 'Technology in Software Development',
          organization: 'Instituto Tecnológico Metropolitano de Medellín (ITM)',
        },
      ],
      stackDomains: [
        {
          domain: 'Applied AI & Media',
          items: [
            'ONNX Runtime',
            'DirectML',
            'whisper.cpp (Vulkan)',
            'Faster-Whisper',
            'htdemucs_6s',
            'Basic Pitch',
            'OpenCV / YuNet',
            'FFmpeg',
            'Audio DSP (YIN, HMM/Viterbi)',
          ],
        },
        {
          domain: 'Backend & Systems',
          items: [
            'Python',
            'FastAPI',
            'Rust',
            'Tauri v2',
            'Ruby on Rails',
            'Node.js',
            '.NET',
            'PostgreSQL',
            'MySQL / SQLite',
          ],
        },
        {
          domain: 'Frontend & UI',
          items: [
            'TypeScript',
            'React',
            'Astro',
            'Angular',
            'Tailwind CSS',
            'Three.js',
            'Web Audio / AudioWorklet',
            'HTML / CSS',
          ],
        },
        {
          domain: 'Tooling & Delivery',
          items: ['Docker', 'Git / GitHub', 'Vite', 'pnpm', 'Automated Testing'],
        },
      ],
    },
    motto: {
      eyebrow: 'ENGINEERING PHILOSOPHY',
      line1: 'Great engineering',
      line2Highlight: 'feels effortless.',
      honestLine1: 'Until latency spikes',
      honestLine2: 'at 2 AM. Then I profile it.',
      hoverHint: 'Hover to read the honest version',
      breakBtn: 'Break it',
      fixBtn: 'Rebuild it',
    },
    dock: {
      site: 'Site',
      mode3d: 'Story',
      showCodeTooltip: 'Show the code',
      soundOn: 'Sound on',
      soundOff: 'Sound off',
    },
    portal: {
      eyebrow: 'ALEXSANDER GONZÁLEZ · FULL-STACK & APPLIED AI ENGINEER',
      question: 'How would you like to meet me?',
      siteTitle: 'The site',
      siteDesc: 'Explore at your own pace, no sound',
      storyTitle: 'The story',
      storyDesc: 'A journey in 3D, best with sound',
    },
    story: {
      topLabel: 'Alexsander González · a story in particles',
      skipToSite: 'Skip to the site',
      scrollCue: 'SCROLL · DRAG TO TURN',
      chapters: [
        {
          num: '00',
          tag: 'A STORY IN PARTICLES',
          headline: "I don't ship API wrappers.",
          body: 'Scroll to see what actually runs on the metal.',
          shape: 'ring',
        },
        {
          num: '01',
          tag: '2022 → NOW · MEDELLÍN, COLOMBIA',
          headline: 'It started in Medellín.',
          body: 'Systems Engineering at ITM and full-stack Rails, React, and TypeScript production work at ABA Tech.',
          shape: 'globe',
          actionType: 'pulse',
          actionLabel: 'Pulse Medellín',
        },
        {
          num: '02',
          tag: 'REAL-TIME AUDIO · COVER STUDIO',
          headline: 'Then came audio on the metal.',
          body: 'Lock-free Rust WASAPI/ASIO + Web AudioWorklet with PyTorch-free 6-stem ONNX DirectML separation.',
          shape: 'cover-studio',
          actionType: 'cover-studio',
          actionLabel: 'Open Cover Studio',
        },
        {
          num: '03',
          tag: 'LOCAL COMPUTER VISION · CLIPS',
          headline: 'And video at ~8× realtime.',
          body: '100% local whisper.cpp Vulkan GPU acceleration on AMD RX 6600 plus YuNet ONNX speaker tracking across 9:16, 4:5, and 1:1.',
          shape: 'hourglass',
          actionType: 'clips',
          actionLabel: 'Open Clips Case Study',
        },
        {
          num: '04',
          tag: 'SELECTED BUILDS',
          headline: 'Tools & interfaces people feel.',
          body: 'Cover Studio · Clips · SPOT-AI (Astro + Three.js) · NANA Beauty.',
          shape: 'planets',
          actionType: 'planets',
          actionLabel: 'Pick a project to open',
        },
        {
          num: '05',
          tag: 'THE ARCHITECTURE',
          headline: 'Zero cloud keys. Verified SHA\u2011256.',
          body: 'Rust, Python, TypeScript, ONNX Runtime, Vulkan, DirectML — unit-tested across all three runtimes.',
          shape: 'experience',
        },
        {
          num: '06',
          tag: 'PHILOSOPHY',
          headline: 'Great engineering feels effortless.',
          body: 'Until latency spikes at 2 AM. Then I profile it.',
          shape: 'monolith',
          actionType: 'shatter',
          actionLabel: 'Shatter particles',
        },
        {
          num: '07',
          tag: 'HELLO',
          headline: "I'm Alexsander.",
          body: 'Full-Stack & Applied AI Engineer in Medellín, open to building fast local AI tools and memorable web products.',
          shape: 'contact',
          actionType: 'finish',
          actionLabel: 'Enter the full site',
        },
      ],
    },
    contact: {
      heading: "Let's build something real.",
      body: 'Available for Full-Stack, Product, and Applied AI engineering roles. Copy my email directly or inspect repositories and background below.',
      sendEmail: 'Send Email',
      copyEmail: 'Copy Email',
      downloadCv: 'Download CV',
      location: 'Medellín, Colombia · Remote',
      circleCta: "Let's talk",
      steps: [
        { num: '01', title: 'Tell me about the team or build', sub: 'By email or LinkedIn' },
        { num: '02', title: 'Direct reply from me', sub: 'Clear availability & technical context' },
        { num: '03', title: 'Walk through the code', sub: 'Live demo of Cover Studio, Clips & architecture' },
      ],
    },
    ruler: [
      { id: 'stage-shell', label: 'Stage' },
      { id: 'about', label: 'About' },
      { id: 'work', label: 'Selected Work' },
      { id: 'capabilities', label: 'Capabilities' },
      { id: 'experience', label: 'Experience' },
      { id: 'motto', label: 'Philosophy' },
      { id: 'contact', label: 'Contact' },
    ],
  },

  es: {
    lang: 'es',
    meta: {
      homeTitle: 'Alexsander González — Full-Stack & Applied AI Engineer',
      homeDescription:
        'Full-Stack & Applied AI Engineer en Medellín. Construyo herramientas de IA que corren en tu máquina: audio en tiempo real con Rust, pipelines locales ONNX/Vulkan e interfaces web cuidadas.',
      coverStudioTitle: 'Caso de estudio: Cover Studio — Alexsander González',
      coverStudioDescription:
        'Caso de estudio técnico de Cover Studio: motor nativo Rust WASAPI/ASIO, Tauri v2, Web AudioWorklet y separación de 6 stems en ONNX DirectML sin PyTorch.',
      clipsTitle: 'Caso de estudio: Clips — Alexsander González',
      clipsDescription:
        'Caso de estudio técnico de Clips: estudio 100 % local con Python, FFmpeg, Faster-Whisper, whisper.cpp Vulkan (~8× tiempo real) y seguimiento facial YuNet ONNX.',
    },
    nav: {
      skipToContent: 'Ir al contenido principal',
      showCode: '[ SHOW CODE ]',
      hideCode: '[ OCULTAR ]',
      about: 'Sobre mí',
      work: 'Proyectos',
      experience: 'Trayectoria',
      cv: 'CV',
      contact: 'Contacto',
      exitXray: 'SALIR [ SHOW CODE ]',
      backToStage: 'Volver al inicio',
    },
    hero: {
      role: 'Full-Stack & Applied AI Engineer',
      headline: 'Construyo herramientas de IA que corren en tu máquina.',
      tagline: 'Audio en tiempo real, vídeo y modelos locales. Sin claves de API, sin nube.',
      ctaWork: 'VER CASOS DE ESTUDIO',
      ctaCv: 'DESCARGAR CV',
      cta3d: 'EXPLORAR EN 3D',
      availability: 'Disponible para roles Full-Stack & Applied AI',
      copyEmail: 'COPIAR EMAIL',
      copied: 'COPIADO',
      coverCardCopy: 'Estudio de práctica de guitarra · separación 6 stems IA · motor Rust',
      clipsCardPrefix: 'Vídeo largo a shorts 9:16 · ',
      clipsCardSuffix: ' transcripción local en tiempo real',
      proof: [
        { value: '~8×', label: 'tiempo real en transcripción local con GPU media' },
        { value: '6', label: 'stems separados en tu dispositivo' },
        { value: '0', label: 'claves de API o llamadas a la nube' },
      ],
      expHudBanner: 'ÓRBITA 3D INTERACTIVA · ARRASTRA PARA ROTAR',
      expExit: 'SALIR 3D [ ESC ]',
      expOpenCase: 'ABRIR CASO DE ESTUDIO',
    },
    about: {
      label: 'Sobre mí',
      hintDesktop: 'Pasa el cursor sobre el texto para inspeccionar el motor',
      inspectBtn: 'Inspeccionar stack',
      showStatementBtn: 'Ver resumen',
      statementLead: 'La mayoría de apps de IA envuelven una API remota. Yo me enfoco en ',
      statementBold1: 'motores de audio en tiempo real, pipelines locales ONNX y Vulkan,',
      statementMid: ' e ',
      statementBold2: 'interfaces que de verdad da gusto operar a diario',
      statementEnd: ' — actualmente abierto a roles Full-Stack, Product y Applied AI.',
      lensReveal:
        'Rust core-audio (cpal · rtrb lock-free) · htdemucs_6s + Basic Pitch ONNX DirectML · whisper.cpp ~8× Vulkan · YuNet ONNX CV · SHA-256 model lock · Cero claves de API.',
      proofRow: [
        { value: '~8×', label: 'Velocidad Whisper Vulkan (RX 6600)' },
        { value: '0', label: 'Dependencias de PyTorch o nube' },
        { value: '3', label: 'Runtimes con tests (Rust · Py · TS)' },
        { value: 'SHA-256', label: 'Modelos fijados y verificados' },
      ],
      capabilitiesHeading: 'Desde buffers de audio en tiempo real hasta el último píxel.',
      capabilitiesSub: 'QUÉ CONSTRUYO',
      capabilities: [
        {
          num: '01',
          title: 'Audio en tiempo real',
          desc: 'Motores nativos Rust WASAPI/ASIO lock-free (cpal, rtrb) junto a Web AudioWorklet, afinador YIN y loops exactos al sample.',
        },
        {
          num: '02',
          title: 'IA Local y ONNX',
          desc: 'Pipelines de inferencia sin PyTorch en DirectML y Vulkan (htdemucs_6s, Basic Pitch, whisper.cpp, YuNet) en GPUs de consumo.',
        },
        {
          num: '03',
          title: 'Vídeo programático',
          desc: 'Estudios con FFmpeg y OpenCV: seguimiento facial del hablante, 8 motores de encuadre y subtítulos sincronizados por palabra.',
        },
        {
          num: '04',
          title: 'Sistemas Full-Stack',
          desc: 'Aplicaciones en producción con Ruby on Rails, FastAPI, Node, React, TypeScript y bases de datos SQL relacionales.',
        },
        {
          num: '05',
          title: 'Frontend creativo',
          desc: 'Astro, shaders GLSL en Three.js, coreografía de scroll con Lenis e interfaces editoriales con CLS 0.000.',
        },
        {
          num: '06',
          title: 'Entrega verificada',
          desc: 'Modelos fijados por commit con SHA-256 y suites de pruebas automatizadas en Rust, Python y TypeScript.',
        },
      ],
    },
    coverStudio: {
      title: 'COVER STUDIO',
      status: 'App en vivo · Código abierto',
      summary:
        'Estudio de grabación y práctica de covers de guitarra para Windows y web: combina un motor nativo en Rust WASAPI/ASIO lock-free con separación de 6 stems y transcripción en ONNX DirectML sin PyTorch.',
      openCase: 'Caso de estudio',
      liveApp: 'Probar app en vivo',
      viewGithub: 'Ver en GitHub',
      subMeta: 'Sin PyTorch · AMD RX 6600 DirectML',
      modes: [
        {
          id: 'prepare',
          label: 'Prepare',
          summary:
            'Análisis de canción (tempo, tonalidad, capo, mezcla de stems Original / Sin guitarra / Solo guitarra), enrutado ASIO/WASAPI, afinador YIN por cuerdas y calibración de latencia.',
          metric: 'Afinador YIN · Calibración de latencia',
        },
        {
          id: 'play',
          label: 'Play',
          summary:
            'Modo atril diseñado para leerse a 1–2 metros: acorde actual y siguiente con diagrama, carril de acordes, cuenta previa, transporte grande y melodía vocal transcrita a tablatura.',
          metric: 'Legible a 1–2 m · Tab vocal + MIDI',
        },
        {
          id: 'studio',
          label: 'Studio',
          summary:
            'Timeline multi-toma con loop por arrastre exacto al sample, selección de la mejor pasada, monitoreo en tiempo real y exportación de mezcla, stem de guitarra o tomas sueltas.',
          metric: 'Loop exacto al sample · Exportación de stems',
        },
      ],
      pipelineNodes: [
        {
          id: 'audio-engine',
          label: 'AUDIO ENGINE',
          title: 'StudioEngine dual: Rust nativo y Web AudioWorklet',
          detail:
            'Una sola interfaz TypeScript (StudioEngine) controla webEngine.ts (Web Audio + AudioWorklet) y nativeEngine.ts (Rust core-audio vía Tauri v2). El motor Rust usa streams cpal, colas lock-free rtrb, loop exacto al sample, metrónomo y sondeo ASIO/WASAPI.',
          modules: ['core-audio/mixer.rs', 'core-audio/native.rs', 'rtrb lock-free', 'Tauri v2'],
        },
        {
          id: 'inference',
          label: 'INFERENCE',
          title: 'Sidecar ONNX local sin PyTorch + DSP musical',
          detail:
            'ai-worker en Python ejecuta htdemucs_6s (ONNX, 258 MB) para separar stems y Basic Pitch (ONNX) para transcripción polifónica de guitarra y voz, acelerado en AMD RX 6600 vía DirectML (fallback CPU ~2 min). music_dsp.py calcula pulsos con Ellis DP, cromagramas y acordes con HMM/Viterbi.',
          modules: ['htdemucs_6s ONNX', 'Basic Pitch ONNX', 'DirectML RX 6600', 'HMM / Viterbi DSP'],
        },
        {
          id: 'integrity',
          label: 'INTEGRITY',
          title: 'Modelos fijados por SHA-256 y tests en 3 runtimes',
          detail:
            'fetch_models.py descarga modelos fijados por commit y verifica cada SHA-256 contra models.lock.json. La lógica pura tiene tests unitarios en Rust (cargo test), Python (unittest) y TypeScript (node --test + tsc --noEmit).',
          modules: ['SHA-256 models.lock.json', 'cargo test', 'Python unittest', 'node --test'],
        },
      ],
      specs: [
        { label: 'Motor de audio', value: 'Rust (WASAPI / ASIO) + Web AudioWorklet' },
        { label: 'Runtime ML', value: 'ONNX Runtime + DirectML · Sin PyTorch' },
        { label: 'Modelos', value: 'htdemucs_6s (6 stems) + Basic Pitch' },
        { label: 'Verificación', value: 'SHA-256 models.lock.json · 3 suites de tests' },
      ],
      caseStudy: {
        intro:
          'Estudio de escritorio y navegador para grabar covers de guitarra (con voz opcional) en Windows, combinando un motor nativo lock-free en Rust (WASAPI/ASIO) con separación de stems y transcripción en ONNX DirectML acelerada en AMD RX 6600.',
        modesHeading: 'Tres modos pensados para el flujo real',
        archHeading: 'Arquitectura dual y pipeline de IA local',
        repoTopologyHeading: 'Estructura del repositorio',
        repoTopology: [
          { dir: 'ui/', desc: 'React + TypeScript (Vite), una sola UI para navegador y WebView Tauri' },
          { dir: 'core-audio/', desc: 'Sondeo ASIO/WASAPI en Rust, mezclador, YIN, WAV I/O y rtrb' },
          { dir: 'src-tauri/', desc: 'Host de escritorio Tauri v2 y arranque local del backend de análisis' },
          { dir: 'ai-worker/', desc: 'Sidecar Python sin PyTorch (ONNX DirectML + DSP musical)' },
        ],
        hardwareHeading: 'Notas de hardware y rendimiento',
        hardwareBody:
          'La separación en 6 stems toma ~2 minutos en CPU (~6 GB RAM en WSL) y se acelera en la VRAM de la AMD Radeon RX 6600 en Windows vía ONNX DirectML sin empaquetar PyTorch. La melodía vocal se transcribe desde el stem de voz con Basic Pitch y se muestra como tablatura de guitarra además de exportar a MIDI.',
        testsHeading: 'Verificación entre los 3 runtimes',
        testRows: [
          {
            runtime: 'Rust · core-audio',
            command: 'cargo test -p core-audio',
            coverage: 'Mezclador en tiempo real, loop exacto al sample, ensamblado de tomas, calibración, afinador YIN',
          },
          {
            runtime: 'Python · ai-worker',
            command: 'ai-worker/.venv/bin/python -m unittest discover -s ai-worker/tests',
            coverage: 'Integridad de modelos, tempo y pulsos DSP, acordes HMM/Viterbi y decodificador de notas',
          },
          {
            runtime: 'TypeScript · ui core',
            command: 'cd ui && npx tsc -p tsconfig.core.json && node --test tests/core.test.mjs',
            coverage: 'Lógica pura: afinador YIN, rejilla, tomas, codificación WAV, acordes/capo/cejillas y tablatura',
          },
          {
            runtime: 'TypeScript · UI completa',
            command: 'cd ui && npx tsc --noEmit -p .',
            coverage: 'Chequeo estricto de tipos en las pantallas Prepare, Play y Studio',
          },
        ],
        nextLabel: 'Siguiente: Caso de estudio Clips',
      },
    },
    clips: {
      title: 'CLIPS',
      fullTitle: 'Estudio programático de vídeo a shorts',
      status: 'Repositorio privado · Caso de estudio',
      summaryPrefix:
        'Estudio local en Python + FFmpeg + OpenCV disponible tanto en CLI como en interfaz web (',
      summarySuffix:
        ') con piloto automático de mejores momentos, timeline ajustado por palabras y diccionario editable de subtítulos.',
      openCase: 'Abrir caso de estudio',
      subMeta: 'Repositorio privado · 8 motores de encuadre',
      throughputTitle: 'Benchmark medido',
      throughputSub: 'RX 6600 · modelo small',
      throughputNote:
        'Ejecución 100 % local con whisper.cpp + Vulkan (AMD, NVIDIA, Intel) y fallback automático a Faster-Whisper en CPU. Cero claves de API ni costes de nube.',
      benchmarks: [
        { label: 'whisper.cpp + Vulkan (AMD RX 6600)', speed: '~8× tiempo real', ratio: 100 },
        { label: 'Faster-Whisper fallback CPU', speed: '~3× tiempo real', ratio: 37.5 },
      ],
      framingModes: [
        {
          id: 'smart_crop',
          name: 'smart_crop',
          desc: 'Detección facial local YuNet ONNX que sigue al hablante y mueve la cámara vertical suavemente sin temblores.',
        },
        {
          id: 'split_screen',
          name: 'split_screen',
          desc: 'Divide entrevistas horizontales o podcasts de dos personas en mitades apiladas arriba y abajo.',
        },
        {
          id: 'blur_bg',
          name: 'blur_bg',
          desc: 'Mantiene el vídeo horizontal completo centrado sobre un fondo 9:16 difuminado y oscurecido.',
        },
        {
          id: 'stack',
          name: 'stack',
          desc: 'Apila dos zonas personalizadas en vertical, como cámara del hablante arriba y pantalla/juego abajo.',
        },
        {
          id: 'pip',
          name: 'pip',
          desc: 'Lienzo de fondo completo con cámara flotante circular o rectangular (detectada sola si no se indica).',
        },
      ],
      specs: [
        { label: 'Ejecución', value: '100 % local · Cero claves de API' },
        { label: 'Velocidad GPU', value: '~8× tiempo real Vulkan vs ~3× CPU (RX 6600)' },
        { label: 'Visión por computador', value: 'Seguimiento facial YuNet ONNX (smart_crop)' },
        { label: 'Superficies', value: 'CLI Python (clip.py) + Web GUI (:8765)' },
      ],
      caseStudy: {
        intro:
          'Estudio 100 % local en Python + FFmpeg + OpenCV (CLI y Web GUI) que transforma vídeos largos en clips 9:16, 4:5 o 1:1 con subtítulos dinámicos palabra por palabra, búsqueda automática de momentos clave y seguimiento facial YuNet ONNX.',
        gpuHeading: 'Transcripción local por GPU y fallback automático',
        speedupBadge: '~2.6× más rápido',
        gpuNote:
          'Configurado con engines.yaml usando whisper.cpp + Vulkan (AMD, NVIDIA, Intel), descarga automática de modelos GGML y retorno transparente a CPU si la GPU falla.',
        guiTitle: 'Interfaz web · clip.py gui (:8765)',
        guiBody:
          'Biblioteca con subida por arrastre, timeline con forma de onda y ajuste magnético a palabras (Alt para desactivar, F para ampliar frases), vista previa 9:16 en vivo (presets.yaml), piloto automático, progreso real y cancelación de cola.',
        dictTitle: 'Edición de subtítulos y diccionario · corrections.yaml',
        dictBody:
          'Edición en línea con doble clic más reemplazos persistentes y limpieza de muletillas aplicados igual en la GUI y en la CLI, sobre caché de transcripciones JSON y pistas .ass.',
        framingHeading: 'Ocho motores programáticos de encuadre',
        allModes: [
          { mode: 'smart_crop', detail: 'YuNet ONNX local detecta el rostro del hablante y mueve el recorte vertical sin temblores.' },
          { mode: 'blur_bg', detail: 'Mantiene el vídeo horizontal completo centrado sobre fondo 9:16 difuminado y oscurecido.' },
          { mode: 'split_screen', detail: 'Divide entrevistas o podcasts de dos personas en dos mitades apiladas.' },
          { mode: 'center_crop', detail: 'Recorte rápido al centro exacto para planos fijos.' },
          { mode: 'manual_crop', detail: 'Ventana normalizada elegida manualmente vía --region-a.' },
          { mode: 'fit_color', detail: 'Vídeo entero sobre un color liso con recorte opcional de bordes.' },
          { mode: 'stack', detail: 'Dos zonas apiladas en vertical (p. ej. cámara arriba y pantalla/juego abajo).' },
          { mode: 'pip', detail: 'Imagen en imagen con cámara flotante circular o rectangular (auto-detectada si se omite).' },
        ],
        cliHeading: 'CLI programática',
        prevLabel: 'Anterior: Cover Studio',
        backLabel: 'Volver al inicio',
      },
    },
    webCraft: {
      heading: 'WEB CRAFT',
      subtitle: 'Interfaces públicas · Demos en vivo y código',
      liveDemo: 'Ver demo',
      githubSource: 'Código en GitHub',
      projects: [
        {
          id: 'spot-ai',
          title: 'SPOT-AI',
          subtitle: 'Galería curada de IA generativa',
          description:
            'Interfaz inmersiva enfocada en presentación espacial, atmósfera WebGL y navegación visual fluida para piezas curadas de IA generativa.',
          stack: ['Astro', 'TypeScript', 'Three.js', 'CSS'],
          liveUrl: 'https://ux-design-peach.vercel.app',
          repoUrl: 'https://github.com/AlexF6/ux-design',
          imageKey: 'spot-ai',
        },
        {
          id: 'nana-beauty',
          title: 'NANA Beauty',
          subtitle: 'Landing editorial punk/goth',
          description:
            'Landing page de tienda de maquillaje construida con dirección de arte marcada, composición responsive y entrega estática ligera.',
          stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
          liveUrl: 'https://nana-makeup.vercel.app',
          repoUrl: 'https://github.com/AlexF6/nana-makeup',
          imageKey: 'nana-beauty',
        },
      ],
    },
    experience: {
      heading: 'TRAYECTORIA Y STACK',
      availability: 'Disponible para roles Full-Stack, Product y Applied AI',
      timelineHint: 'Recorre la línea de tiempo',
      workLabel: 'Experiencia',
      educationLabel: 'Formación',
      stackLabel: 'Capacidades técnicas',
      entries: [
        {
          year: '2026',
          period: '2026 — Presente',
          kind: 'education',
          title: 'Ingeniería de Sistemas',
          organization: 'Instituto Tecnológico Metropolitano de Medellín (ITM)',
        },
        {
          year: '2025',
          period: '2025',
          kind: 'work',
          title: 'Full-Stack Developer Apprentice',
          organization: 'ABA Tech',
          summary:
            'Desarrollo de aplicaciones e-commerce full-stack con Ruby on Rails, React, TypeScript y bases de datos SQL. APIs REST, interfaces modulares con Material UI, almacenamiento de archivos con Active Storage y flujos contenerizados en Docker con Git.',
          stack: ['Ruby on Rails', 'React', 'TypeScript', 'SQL', 'Material UI', 'Docker'],
        },
        {
          year: '2022',
          period: '2022 — 2026',
          kind: 'education',
          title: 'Tecnología en Desarrollo de Software',
          organization: 'Instituto Tecnológico Metropolitano de Medellín (ITM)',
        },
      ],
      stackDomains: [
        {
          domain: 'Applied AI & Media',
          items: [
            'ONNX Runtime',
            'DirectML',
            'whisper.cpp (Vulkan)',
            'Faster-Whisper',
            'htdemucs_6s',
            'Basic Pitch',
            'OpenCV / YuNet',
            'FFmpeg',
            'Audio DSP (YIN, HMM/Viterbi)',
          ],
        },
        {
          domain: 'Backend & Sistemas',
          items: [
            'Python',
            'FastAPI',
            'Rust',
            'Tauri v2',
            'Ruby on Rails',
            'Node.js',
            '.NET',
            'PostgreSQL',
            'MySQL / SQLite',
          ],
        },
        {
          domain: 'Frontend & UI',
          items: [
            'TypeScript',
            'React',
            'Astro',
            'Angular',
            'Tailwind CSS',
            'Three.js',
            'Web Audio / AudioWorklet',
            'HTML / CSS',
          ],
        },
        {
          domain: 'Herramientas y entrega',
          items: ['Docker', 'Git / GitHub', 'Vite', 'pnpm', 'Testing automatizado'],
        },
      ],
    },
    motto: {
      eyebrow: 'FILOSOFÍA DE INGENIERÍA',
      line1: 'La buena ingeniería',
      line2Highlight: 'se siente invisible.',
      honestLine1: 'Hasta que sube la latencia',
      honestLine2: 'a las 2 AM. Ahí la perfilo.',
      hoverHint: 'Pasa el cursor para ver la versión honesta',
      breakBtn: 'Romperlo',
      fixBtn: 'Reconstruir',
    },
    dock: {
      site: 'Sitio',
      mode3d: 'Historia',
      showCodeTooltip: 'Ver el código',
      soundOn: 'Sonido activo',
      soundOff: 'Sin sonido',
    },
    portal: {
      eyebrow: 'ALEXSANDER GONZÁLEZ · FULL-STACK & APPLIED AI ENGINEER',
      question: '¿Cómo quieres conocerme?',
      siteTitle: 'El sitio',
      siteDesc: 'Explora a tu ritmo, sin sonido',
      storyTitle: 'La historia',
      storyDesc: 'Un viaje en 3D, mejor con sonido',
    },
    story: {
      topLabel: 'Alexsander González · una historia en partículas',
      skipToSite: 'Ir al sitio',
      scrollCue: 'SCROLL · ARRASTRA PARA ROTAR',
      chapters: [
        {
          num: '00',
          tag: 'UNA HISTORIA EN PARTÍCULAS',
          headline: 'No hago wrappers de APIs.',
          body: 'Haz scroll para ver lo que de verdad corre en tu máquina.',
          shape: 'ring',
        },
        {
          num: '01',
          tag: '2022 → HOY · MEDELLÍN, COLOMBIA',
          headline: 'Todo empezó en Medellín.',
          body: 'Ingeniería de Sistemas en el ITM y producción full-stack con Rails, React y TypeScript en ABA Tech.',
          shape: 'globe',
          actionType: 'pulse',
          actionLabel: 'Pulsar Medellín',
        },
        {
          num: '02',
          tag: 'AUDIO EN TIEMPO REAL · COVER STUDIO',
          headline: 'Luego vino el audio nativo.',
          body: 'Rust WASAPI/ASIO lock-free + Web AudioWorklet con separación de 6 stems en ONNX DirectML sin PyTorch.',
          shape: 'cover-studio',
          actionType: 'cover-studio',
          actionLabel: 'Abrir Cover Studio',
        },
        {
          num: '03',
          tag: 'VISIÓN LOCAL · CLIPS',
          headline: 'Y vídeo a ~8× tiempo real.',
          body: 'whisper.cpp con Vulkan en AMD RX 6600 100 % local más seguimiento facial YuNet ONNX en 9:16, 4:5 y 1:1.',
          shape: 'hourglass',
          actionType: 'clips',
          actionLabel: 'Abrir caso de estudio Clips',
        },
        {
          num: '04',
          tag: 'PROYECTOS SELECCIONADOS',
          headline: 'Herramientas que se sienten vivas.',
          body: 'Cover Studio · Clips · SPOT-AI (Astro + Three.js) · NANA Beauty.',
          shape: 'planets',
          actionType: 'planets',
          actionLabel: 'Elige un proyecto para abrir',
        },
        {
          num: '05',
          tag: 'LA ARQUITECTURA',
          headline: 'Cero nube. Verificado con SHA\u2011256.',
          body: 'Rust, Python, TypeScript, ONNX Runtime, Vulkan y DirectML con suites de tests en los tres runtimes.',
          shape: 'experience',
        },
        {
          num: '06',
          tag: 'FILOSOFÍA',
          headline: 'La buena ingeniería es invisible.',
          body: 'Hasta que sube la latencia a las 2 AM. Ahí la perfilo.',
          shape: 'monolith',
          actionType: 'shatter',
          actionLabel: 'Dispersar partículas',
        },
        {
          num: '07',
          tag: 'HOLA',
          headline: 'Soy Alexsander.',
          body: 'Full-Stack & Applied AI Engineer en Medellín, listo para construir herramientas de IA local y productos web memorables.',
          shape: 'contact',
          actionType: 'finish',
          actionLabel: 'Entrar al sitio completo',
        },
      ],
    },
    contact: {
      heading: 'Construyamos algo real.',
      body: 'Disponible para roles de ingeniería Full-Stack, Product y Applied AI. Copia mi email directamente o revisa mis repositorios y perfil abajo.',
      sendEmail: 'Enviar email',
      copyEmail: 'Copiar email',
      downloadCv: 'Descargar CV',
      location: 'Medellín, Colombia · Remoto',
      circleCta: 'Hablemos',
      steps: [
        { num: '01', title: 'Cuéntame sobre el equipo o proyecto', sub: 'Por email o LinkedIn' },
        { num: '02', title: 'Respuesta directa mía', sub: 'Disponibilidad real y contexto técnico' },
        { num: '03', title: 'Recorramos el código', sub: 'Demo en vivo de Cover Studio, Clips y arquitectura' },
      ],
    },
    ruler: [
      { id: 'stage-shell', label: 'Inicio' },
      { id: 'about', label: 'Sobre mí' },
      { id: 'work', label: 'Proyectos' },
      { id: 'capabilities', label: 'Capacidades' },
      { id: 'experience', label: 'Trayectoria' },
      { id: 'motto', label: 'Filosofía' },
      { id: 'contact', label: 'Contacto' },
    ],
  },
};

export function getContent(locale: Locale): LocalizedContent {
  return CONTENT[locale];
}
