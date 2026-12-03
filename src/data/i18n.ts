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
    liveApp: string;
    viewGithub: string;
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
      repoUrl?: string;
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
      homeTitle: 'Alexsander González — Full-Stack Software Engineer · Applied AI',
      homeDescription:
        'Full-Stack Software Engineer in Medellín. Web systems, AI agents, custom MCP servers, skills, LLM integrations, and GPU-accelerated local ONNX/Vulkan pipelines.',
      coverStudioTitle: 'Cover Studio Case Study — Alexsander González',
      coverStudioDescription:
        'Technical case study for Cover Studio: native Rust WASAPI/ASIO audio engine, Tauri v2, Web AudioWorklet, and PyTorch-free ONNX DirectML stem separation.',
      clipsTitle: 'Clip Studio Case Study — Alexsander González',
      clipsDescription:
        'Technical case study for Clip Studio: live browser ONNX WebAssembly video-to-shorts studio plus 100% local Python, FFmpeg, whisper.cpp Vulkan GPU (~8× realtime), and YuNet ONNX face tracking.',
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
      role: 'Full-Stack Software Engineer · Applied AI',
      headline: 'Full-stack systems, AI agents, and GPU-accelerated tools.',
      tagline: 'Web platforms, custom MCP servers, LLM workflows, and local ONNX/Vulkan pipelines built for real production.',
      ctaWork: 'VIEW CASE STUDIES',
      ctaCv: 'DOWNLOAD CV',
      cta3d: 'EXPLORE IN 3D',
      availability: 'Full-Stack @ PEDBOX',
      copyEmail: 'COPY EMAIL',
      copied: 'COPIED',
      coverCardCopy: 'Guitar practice studio · 6-stem AI separation · Rust audio engine',
      clipsCardPrefix: 'Long video to 9:16 shorts · ',
      clipsCardSuffix: ' realtime local transcription',
      proof: [
        { value: '~8×', label: 'realtime local transcription on consumer GPU' },
        { value: '6', label: 'stems separated on-device' },
        { value: '0', label: 'cloud dependencies for local pipelines' },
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
      statementLead: 'I engineer full-stack software across the AI stack — from ',
      statementBold1: 'LLM integrations, custom MCP servers, and agentic test automation,',
      statementMid: ' down to ',
      statementBold2: 'GPU-accelerated local ONNX pipelines and real-time interfaces',
      statementEnd: ' built to hold up in daily production.',
      lensReveal:
        'Full-Stack @ PEDBOX · Custom MCP servers & reusable Skills · Agentic test automation · LLM workflows · ONNX DirectML & Vulkan GPU · Rust core-audio.',
      proofRow: [
        { value: '~8×', label: 'Vulkan GPU Whisper speed' },
        { value: 'MCP', label: 'Custom servers, skills & test agents' },
        { value: '3', label: 'Tested runtimes (Rust · Py · TS)' },
        { value: 'ONNX', label: 'GPU-accelerated local inference' },
      ],
      capabilitiesHeading: 'From full-stack platforms and AI agents to GPU metal.',
      capabilitiesSub: 'WHAT I BUILD',
      capabilities: [
        {
          num: '01',
          title: 'Full-Stack Systems',
          desc: 'Production web platforms, scalable REST APIs, relational SQL databases, and modular architectures in TypeScript, React, Python (FastAPI), and Node.js.',
        },
        {
          num: '02',
          title: 'AI Agents, MCP & Skills',
          desc: 'LLM integrations, custom MCP servers, reusable agent skills, and agent-driven automation workflows—especially for end-to-end testing.',
        },
        {
          num: '03',
          title: 'GPU Local Inference',
          desc: 'PyTorch-free ONNX Runtime (DirectML) and Vulkan pipelines (htdemucs_6s, Basic Pitch, whisper.cpp, YuNet) running across consumer GPUs.',
        },
        {
          num: '04',
          title: 'Real-Time Audio & Media',
          desc: 'Lock-free Rust WASAPI/ASIO engines (cpal, rtrb), Web AudioWorklet mixers, and programmatic FFmpeg + OpenCV video studios.',
        },
        {
          num: '05',
          title: 'Creative Frontend',
          desc: 'Fast, responsive interfaces with React, Astro, Tailwind, Three.js GLSL shaders, and zero-CLS editorial motion.',
        },
        {
          num: '06',
          title: 'Testing & Delivery',
          desc: 'Automated testing workflows across Rust, Python, and TypeScript, Dockerized environments, and SHA-256 verified artifacts.',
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
      subMeta: 'Zero PyTorch · ONNX DirectML GPU',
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
            'Python ai-worker runs htdemucs_6s (ONNX, 258 MB) for guitar/no-guitar/vocal stem separation and Basic Pitch (ONNX) for polyphonic guitar & vocal transcription, accelerated on consumer GPUs via DirectML (~2 min CPU fallback). music_dsp.py computes Ellis DP beat tracking, tuning-aware chromagrams, and HMM/Viterbi chord detection (including power chords and 7ths).',
          modules: ['htdemucs_6s ONNX', 'Basic Pitch ONNX', 'DirectML GPU', 'HMM / Viterbi DSP'],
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
          'Desktop and browser studio for recording guitar covers (with optional vocals) on Windows, pairing a lock-free native Rust WASAPI/ASIO engine with PyTorch-free ONNX stem separation and music transcription accelerated on consumer GPUs via DirectML.',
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
          '6-stem separation takes ~2 minutes on CPU (~6 GB RAM in WSL) and offloads to consumer GPU VRAM on Windows via ONNX DirectML (benchmarked on a mid-range RX 6600) without bundling PyTorch. Vocal melody is transcribed from the separated vocal stem via Basic Pitch and displayed directly as single-line guitar tab plus MIDI export.',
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
        nextLabel: 'Next: Clip Studio Case Study',
      },
    },
    clips: {
      title: 'CLIP STUDIO',
      fullTitle: 'Programmatic Video-to-Shorts Studio',
      status: 'Live Web App · Open Source',
      summaryPrefix:
        'Zero-backend browser studio (React + ONNX Runtime Web WASM YuNet + MediaRecorder export) paired with a 100% local Python + FFmpeg + Vulkan CLI & workbench (',
      summarySuffix:
        ') featuring autopilot highlights, magnetic word-snapped timeline, and editable subtitle dictionaries.',
      liveApp: 'Open Live App',
      viewGithub: 'GitHub',
      openCase: 'Open Case Study',
      subMeta: 'Live Browser ONNX · 8 Framing Engines',
      throughputTitle: 'Measured Throughput',
      throughputSub: 'Vulkan GPU · small',
      throughputNote:
        '100% local execution via whisper.cpp + Vulkan across AMD, NVIDIA, and Intel GPUs (benchmarked on a mid-range RX 6600) with automatic CPU Faster-Whisper fallback.',
      benchmarks: [
        { label: 'whisper.cpp + Vulkan (GPU)', speed: '~8× realtime', ratio: 100 },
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
        { label: 'Execution', value: '100% Local · Browser ONNX WASM + Python' },
        { label: 'GPU Throughput', value: '~8× Realtime Vulkan GPU vs ~3× CPU' },
        { label: 'Computer Vision', value: 'YuNet ONNX Face Tracking (Web + Python)' },
        { label: 'Surfaces', value: 'Live Web App · Python CLI · FastAPI :8765' },
      ],
      caseStudy: {
        intro:
          'Dual-runtime video-to-shorts studio: try it live in the browser with self-hosted ONNX Runtime Web (WASM) YuNet face tracking and client-side MP4/WebM export, or run the 100% local Python + FFmpeg + whisper.cpp Vulkan GPU engine for ~8× realtime batch clipping.',
        gpuHeading: 'Local GPU Transcription & Automatic Fallback',
        speedupBadge: '~2.6× Speedup',
        gpuNote:
          'Configured via engines.yaml using whisper.cpp + Vulkan (AMD, NVIDIA, Intel) with automatic GGML download and transparent CPU fallback.',
        guiTitle: 'Live Browser ONNX Studio & Local FastAPI (:8765)',
        guiBody:
          'Runs client-side at clip-studio-lac.vercel.app with onnxruntime-web WASM YuNet face tracking, live 16:9/9:16 monitors, CV reticle, TikTok/Reels/Shorts safe zones, bundled demos or drag-and-drop MP4/WebM, real-time Canvas + MediaRecorder export, .ass download, and seamless local FastAPI (:8765) rendering.',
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
          subtitle: 'Full-Stack E-Commerce · Clean Architecture',
          description:
            'Full-stack cosmetics & skincare monorepo built with Next.js 15, NestJS 11, Prisma 7, and PostgreSQL—featuring SKU shade variants, HttpOnly sessions, optimistic cart, admin CMS, and Wompi payments.',
          stack: ['Next.js 15', 'NestJS 11', 'Prisma', 'PostgreSQL', 'Wompi'],
          liveUrl: 'https://dear-nana.alexf6.stream/',
          imageKey: 'nana-beauty',
        },
      ],
    },
    experience: {
      heading: 'EXPERIENCE & EDUCATION',
      availability: 'Full-Stack @ PEDBOX · Medellín',
      timelineHint: 'Scroll through timeline',
      workLabel: 'Work Experience',
      educationLabel: 'Education',
      stackLabel: 'Technical Capabilities',
      entries: [
        {
          year: '2026',
          period: '2026 — Present',
          kind: 'work',
          title: 'Full-Stack Software Engineer',
          organization: 'PEDBOX',
          summary:
            'Full-stack software engineering combined with applied AI: LLM integrations, agentic workflows, custom MCP servers, reusable skills, automated testing pipelines, and local ONNX inference models.',
          stack: ['TypeScript', 'React', 'LLMs & Agents', 'Custom MCP', 'Skills', 'ONNX', 'Test Automation'],
        },
        {
          year: '2026',
          period: '2026 — Present',
          kind: 'education',
          title: 'Systems Engineering (In progress)',
          organization: 'Instituto Tecnológico Metropolitano de Medellín (ITM)',
        },
        {
          year: '2025',
          period: '2025',
          kind: 'work',
          title: 'Full-Stack Developer',
          organization: 'ABA Tech',
          summary:
            'Engineered end-to-end features for production e-commerce platforms with React, TypeScript, REST APIs, and relational SQL databases. Built reusable Material UI component systems, media upload pipelines, and Dockerized team workflows.',
          stack: ['React', 'TypeScript', 'REST APIs', 'SQL', 'Material UI', 'Docker'],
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
          domain: 'AI Agents, LLMs & Local Inference',
          items: [
            'AI Agents & Orchestration',
            'Custom MCP Servers',
            'Skills & Prompt Tooling',
            'LLM Integration',
            'ONNX Runtime',
            'DirectML / Vulkan GPU',
            'whisper.cpp',
            'OpenCV / YuNet',
          ],
        },
        {
          domain: 'Backend & Systems',
          items: [
            'Python',
            'FastAPI',
            'Rust',
            'Tauri v2',
            'Node.js',
            'REST APIs',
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
          domain: 'Testing & Delivery',
          items: ['Automated Testing', 'Agentic QA Workflows', 'Docker', 'Git / GitHub', 'Vite', 'FFmpeg'],
        },
      ],
    },
    motto: {
      eyebrow: 'ENGINEERING PHILOSOPHY',
      line1: 'Great engineering',
      line2Highlight: 'feels effortless.',
      honestLine1: "Mostly because you didn't see",
      honestLine2: 'the 3 AM console.logs.',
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
          headline: 'Full-stack systems, wired for AI.',
          body: 'From custom MCP servers and agentic workflows to GPU-accelerated local models.',
          shape: 'ring',
        },
        {
          num: '01',
          tag: '2022 → NOW · MEDELLÍN, COLOMBIA',
          headline: 'It started in Medellín.',
          body: 'Full-Stack Software Engineer at PEDBOX and Systems Engineering at ITM — shipping production React, TypeScript, Python, and AI agent systems.',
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
          body: '100% local whisper.cpp Vulkan GPU acceleration plus YuNet ONNX speaker tracking across 9:16, 4:5, and 1:1.',
          shape: 'hourglass',
          actionType: 'clips',
          actionLabel: 'Open Clip Studio Case Study',
        },
        {
          num: '04',
          tag: 'SELECTED BUILDS',
          headline: 'Tools & interfaces people feel.',
          body: 'Cover Studio · Clip Studio · SPOT-AI (Astro + Three.js) · NANA Beauty.',
          shape: 'planets',
          actionType: 'planets',
          actionLabel: 'Pick a project to open',
        },
        {
          num: '05',
          tag: 'THE ARCHITECTURE',
          headline: 'Agents, MCP & GPU pipelines.',
          body: 'Custom MCP servers, reusable skills, automated testing, and ONNX/Vulkan runtimes tested end-to-end.',
          shape: 'experience',
        },
        {
          num: '06',
          tag: 'PHILOSOPHY',
          headline: 'Great engineering feels effortless.',
          body: "Mostly because you didn't see the 3 AM console.logs.",
          shape: 'monolith',
          actionType: 'shatter',
          actionLabel: 'Shatter particles',
        },
        {
          num: '07',
          tag: 'HELLO',
          headline: "I'm Alexsander.",
          body: 'Full-Stack Software Engineer in Medellín building web products, AI agent workflows, and GPU-accelerated tools.',
          shape: 'contact',
          actionType: 'finish',
          actionLabel: 'Enter the full site',
        },
      ],
    },
    contact: {
      heading: "Let's build something real.",
      body: 'Want to talk engineering, AI agent tooling, MCP architecture, or a technical idea? Reach out directly or explore my repositories below.',
      sendEmail: 'Send Email',
      copyEmail: 'Copy Email',
      downloadCv: 'Download CV',
      location: 'Medellín, Colombia · Remote',
      circleCta: "Let's talk",
      steps: [
        { num: '01', title: 'Share the idea or technical challenge', sub: 'By email or LinkedIn' },
        { num: '02', title: 'Direct reply from me', sub: 'Honest technical context & feedback' },
        { num: '03', title: 'Walk through the architecture', sub: 'Live demo of Cover Studio, Clip Studio & tooling' },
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
      homeTitle: 'Alexsander González — Ingeniero de Software Full-Stack · IA Aplicada',
      homeDescription:
        'Ingeniero de Software Full-Stack en Medellín. Sistemas web, agentes de IA, servidores MCP propios, skills, integración de LLMs y pipelines locales ONNX/Vulkan en GPU.',
      coverStudioTitle: 'Caso de estudio: Cover Studio — Alexsander González',
      coverStudioDescription:
        'Caso de estudio técnico de Cover Studio: motor nativo Rust WASAPI/ASIO, Tauri v2, Web AudioWorklet y separación de 6 stems en ONNX DirectML sin PyTorch.',
      clipsTitle: 'Caso de estudio: Clip Studio — Alexsander González',
      clipsDescription:
        'Caso de estudio técnico de Clip Studio: estudio web en vivo con ONNX WebAssembly en el navegador más motor 100 % local con Python, FFmpeg, whisper.cpp Vulkan (~8× tiempo real) y seguimiento facial YuNet ONNX.',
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
      role: 'Ingeniero de Software Full-Stack · IA Aplicada',
      headline: 'Sistemas full-stack, agentes de IA y herramientas en GPU.',
      tagline: 'Plataformas web, servidores MCP propios, flujos con LLMs y pipelines locales ONNX/Vulkan hechos para producción.',
      ctaWork: 'VER CASOS DE ESTUDIO',
      ctaCv: 'DESCARGAR CV',
      cta3d: 'EXPLORAR EN 3D',
      availability: 'Full-Stack en PEDBOX',
      copyEmail: 'COPIAR EMAIL',
      copied: 'COPIADO',
      coverCardCopy: 'Estudio de práctica de guitarra · separación 6 stems IA · motor Rust',
      clipsCardPrefix: 'Vídeo largo a shorts 9:16 · ',
      clipsCardSuffix: ' transcripción local en tiempo real',
      proof: [
        { value: '~8×', label: 'tiempo real en transcripción local en GPU' },
        { value: '6', label: 'stems separados en tu dispositivo' },
        { value: '0', label: 'dependencias de nube en pipelines locales' },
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
      statementLead: 'Desarrollo software full-stack de punta a punta con IA: desde ',
      statementBold1: 'integración de LLMs, servidores MCP propios y testing agéntico,',
      statementMid: ' hasta ',
      statementBold2: 'inferencia local ONNX en GPU e interfaces rápidas',
      statementEnd: ' diseñadas para producción diaria.',
      lensReveal:
        'Full-Stack en PEDBOX · Servidores MCP propios y Skills · Automatización de testing · Integración de LLMs · ONNX DirectML y Vulkan GPU · Rust core-audio.',
      proofRow: [
        { value: '~8×', label: 'Velocidad Whisper Vulkan GPU' },
        { value: 'MCP', label: 'Servidores propios, skills y testing' },
        { value: '3', label: 'Runtimes con tests (Rust · Py · TS)' },
        { value: 'ONNX', label: 'Inferencia local acelerada en GPU' },
      ],
      capabilitiesHeading: 'Desde plataformas full-stack y agentes de IA hasta la GPU.',
      capabilitiesSub: 'QUÉ CONSTRUYO',
      capabilities: [
        {
          num: '01',
          title: 'Sistemas Full-Stack',
          desc: 'Plataformas web en producción, APIs REST escalables, bases de datos SQL relacionales y arquitecturas modulares en TypeScript, React, Python (FastAPI) y Node.js.',
        },
        {
          num: '02',
          title: 'Agentes IA, MCP y Skills',
          desc: 'Integración de LLMs, servidores MCP propios, skills reutilizables y flujos de automatización con agentes, especialmente para testing.',
        },
        {
          num: '03',
          title: 'Inferencia local en GPU',
          desc: 'Pipelines ONNX Runtime (DirectML) y Vulkan sin PyTorch (htdemucs_6s, Basic Pitch, whisper.cpp, YuNet) en GPUs de consumo.',
        },
        {
          num: '04',
          title: 'Audio y vídeo en tiempo real',
          desc: 'Motores nativos Rust WASAPI/ASIO lock-free (cpal, rtrb), Web AudioWorklet y estudios programáticos con FFmpeg y OpenCV.',
        },
        {
          num: '05',
          title: 'Frontend creativo',
          desc: 'Interfaces rápidas y cuidadas con React, Astro, Tailwind, shaders GLSL en Three.js y rendimiento sin CLS.',
        },
        {
          num: '06',
          title: 'Testing y entrega',
          desc: 'Pruebas automatizadas en Rust, Python y TypeScript, entornos en Docker y artefactos verificados con SHA-256.',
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
      subMeta: 'Sin PyTorch · ONNX DirectML GPU',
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
            'ai-worker en Python ejecuta htdemucs_6s (ONNX, 258 MB) para separar stems y Basic Pitch (ONNX) para transcripción polifónica de guitarra y voz, acelerado en GPU de consumo vía DirectML (fallback CPU ~2 min). music_dsp.py calcula pulsos con Ellis DP, cromagramas y acordes con HMM/Viterbi.',
          modules: ['htdemucs_6s ONNX', 'Basic Pitch ONNX', 'DirectML GPU', 'HMM / Viterbi DSP'],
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
          'Estudio de escritorio y navegador para grabar covers de guitarra (con voz opcional) en Windows, combinando un motor nativo lock-free en Rust (WASAPI/ASIO) con separación de stems y transcripción en ONNX DirectML acelerada en GPU.',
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
          'La separación en 6 stems toma ~2 minutos en CPU (~6 GB RAM en WSL) y se acelera en la VRAM de GPUs de consumo en Windows vía ONNX DirectML (medido en una RX 6600 de gama media) sin empaquetar PyTorch. La melodía vocal se transcribe desde el stem de voz con Basic Pitch y se muestra como tablatura de guitarra además de exportar a MIDI.',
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
        nextLabel: 'Siguiente: Caso de estudio Clip Studio',
      },
    },
    clips: {
      title: 'CLIP STUDIO',
      fullTitle: 'Estudio programático de vídeo a shorts',
      status: 'App web en vivo · Código abierto',
      summaryPrefix:
        'Estudio web sin backend (React + ONNX Runtime Web WASM YuNet + exportación MediaRecorder) acompañado del motor 100 % local en Python + FFmpeg + Vulkan (',
      summarySuffix:
        ') con piloto automático de mejores momentos, timeline magnético por palabras y diccionario editable de subtítulos.',
      liveApp: 'Abrir app en vivo',
      viewGithub: 'GitHub',
      openCase: 'Abrir caso de estudio',
      subMeta: 'ONNX en navegador · 8 motores de encuadre',
      throughputTitle: 'Benchmark medido',
      throughputSub: 'Vulkan GPU · modelo small',
      throughputNote:
        'Ejecución 100 % local con whisper.cpp + Vulkan en GPUs AMD, NVIDIA e Intel (medido en una RX 6600 de gama media) con fallback automático a Faster-Whisper en CPU.',
      benchmarks: [
        { label: 'whisper.cpp + Vulkan (GPU)', speed: '~8× tiempo real', ratio: 100 },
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
        { label: 'Ejecución', value: '100 % local · ONNX WASM web + Python' },
        { label: 'Velocidad GPU', value: '~8× tiempo real Vulkan GPU vs ~3× CPU' },
        { label: 'Visión por computador', value: 'Seguimiento facial YuNet ONNX (Web + Python)' },
        { label: 'Superficies', value: 'App web en vivo · CLI Python · FastAPI :8765' },
      ],
      caseStudy: {
        intro:
          'Estudio dual de vídeo a shorts: pruébalo en vivo en el navegador con seguimiento facial YuNet en ONNX Runtime Web (WASM) y exportación MP4/WebM local en cliente, o usa el motor 100 % local en Python + FFmpeg + whisper.cpp Vulkan GPU (~8× tiempo real).',
        gpuHeading: 'Transcripción local por GPU y fallback automático',
        speedupBadge: '~2.6× más rápido',
        gpuNote:
          'Configurado con engines.yaml usando whisper.cpp + Vulkan (AMD, NVIDIA, Intel), descarga automática de modelos GGML y retorno transparente a CPU si la GPU falla.',
        guiTitle: 'Estudio Web ONNX en vivo y FastAPI local (:8765)',
        guiBody:
          'Corre 100 % en cliente en clip-studio-lac.vercel.app con YuNet en onnxruntime-web WASM, monitores 16:9/9:16 en vivo, retícula CV, zonas seguras de TikTok/Reels/Shorts, demos incluidos o subida por arrastre, exportación real con Canvas + MediaRecorder, descarga .ass y modo local FastAPI (:8765).',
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
          subtitle: 'E-Commerce Full-Stack · Clean Architecture',
          description:
            'Monorepo full-stack de cosméticos y skincare con Next.js 15, NestJS 11, Prisma 7 y PostgreSQL: variantes por tono/SKU, sesiones HttpOnly, carrito optimista, panel /admin y pagos Wompi.',
          stack: ['Next.js 15', 'NestJS 11', 'Prisma', 'PostgreSQL', 'Wompi'],
          liveUrl: 'https://dear-nana.alexf6.stream/',
          imageKey: 'nana-beauty',
        },
      ],
    },
    experience: {
      heading: 'TRAYECTORIA Y STACK',
      availability: 'Full-Stack en PEDBOX · Medellín',
      timelineHint: 'Recorre la línea de tiempo',
      workLabel: 'Experiencia',
      educationLabel: 'Formación',
      stackLabel: 'Capacidades técnicas',
      entries: [
        {
          year: '2026',
          period: '2026 — Presente',
          kind: 'work',
          title: 'Ingeniero de Software Full-Stack',
          organization: 'PEDBOX',
          summary:
            'Ingeniería de software full-stack combinada con IA aplicada: integración de LLMs, flujos con agentes, servidores MCP propios, skills reutilizables, automatización de testing y modelos de inferencia local ONNX.',
          stack: ['TypeScript', 'React', 'LLMs y Agentes', 'MCP propios', 'Skills', 'ONNX', 'Testing automatizado'],
        },
        {
          year: '2026',
          period: '2026 — Presente',
          kind: 'education',
          title: 'Ingeniería de Sistemas (En curso)',
          organization: 'Instituto Tecnológico Metropolitano de Medellín (ITM)',
        },
        {
          year: '2025',
          period: '2025',
          kind: 'work',
          title: 'Desarrollador Full-Stack',
          organization: 'ABA Tech',
          summary:
            'Desarrollo end-to-end de funcionalidades para plataformas e-commerce en producción con React, TypeScript, APIs REST y bases de datos SQL. Diseño de componentes reutilizables en Material UI, pipelines de carga multimedia y flujos contenerizados en Docker.',
          stack: ['React', 'TypeScript', 'APIs REST', 'SQL', 'Material UI', 'Docker'],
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
          domain: 'Agentes IA, LLMs e Inferencia Local',
          items: [
            'Agentes IA y Orquestación',
            'Servidores MCP propios',
            'Skills y Tooling',
            'Integración de LLMs',
            'ONNX Runtime',
            'DirectML / Vulkan GPU',
            'whisper.cpp',
            'OpenCV / YuNet',
          ],
        },
        {
          domain: 'Backend y Sistemas',
          items: [
            'Python',
            'FastAPI',
            'Rust',
            'Tauri v2',
            'Node.js',
            'REST APIs',
            '.NET',
            'PostgreSQL',
            'MySQL / SQLite',
          ],
        },
        {
          domain: 'Frontend y UI',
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
          domain: 'Testing y entrega',
          items: ['Testing automatizado', 'QA con agentes', 'Docker', 'Git / GitHub', 'Vite', 'FFmpeg'],
        },
      ],
    },
    motto: {
      eyebrow: 'FILOSOFÍA DE INGENIERÍA',
      line1: 'La buena ingeniería',
      line2Highlight: 'se siente invisible.',
      honestLine1: 'Más que nada porque no viste',
      honestLine2: 'los console.log de las 3 AM.',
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
          headline: 'Sistemas full-stack con IA real.',
          body: 'Desde servidores MCP propios y flujos con agentes hasta modelos locales en GPU.',
          shape: 'ring',
        },
        {
          num: '01',
          tag: '2022 → HOY · MEDELLÍN, COLOMBIA',
          headline: 'Todo empezó en Medellín.',
          body: 'Ingeniero de Software Full-Stack en PEDBOX e Ingeniería de Sistemas en el ITM — construyendo sistemas en producción con React, TypeScript, Python y agentes de IA.',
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
          body: 'whisper.cpp con Vulkan en GPU 100 % local más seguimiento facial YuNet ONNX en 9:16, 4:5 y 1:1.',
          shape: 'hourglass',
          actionType: 'clips',
          actionLabel: 'Abrir caso de estudio Clip Studio',
        },
        {
          num: '04',
          tag: 'PROYECTOS SELECCIONADOS',
          headline: 'Herramientas que se sienten vivas.',
          body: 'Cover Studio · Clip Studio · SPOT-AI (Astro + Three.js) · NANA Beauty.',
          shape: 'planets',
          actionType: 'planets',
          actionLabel: 'Elige un proyecto para abrir',
        },
        {
          num: '05',
          tag: 'LA ARQUITECTURA',
          headline: 'Agentes, MCP y pipelines GPU.',
          body: 'Servidores MCP propios, skills reutilizables, automatización de testing y runtimes ONNX/Vulkan probados de punta a punta.',
          shape: 'experience',
        },
        {
          num: '06',
          tag: 'FILOSOFÍA',
          headline: 'La buena ingeniería es invisible.',
          body: 'Más que nada porque no viste los console.log de las 3 AM.',
          shape: 'monolith',
          actionType: 'shatter',
          actionLabel: 'Dispersar partículas',
        },
        {
          num: '07',
          tag: 'HOLA',
          headline: 'Soy Alexsander.',
          body: 'Ingeniero de Software Full-Stack en Medellín construyendo productos web, flujos con agentes y herramientas aceleradas por GPU.',
          shape: 'contact',
          actionType: 'finish',
          actionLabel: 'Entrar al sitio completo',
        },
      ],
    },
    contact: {
      heading: 'Construyamos algo real.',
      body: '¿Quieres conversar sobre arquitectura, agentes de IA, servidores MCP o una idea técnica? Escríbeme directamente o revisa mis repositorios abajo.',
      sendEmail: 'Enviar email',
      copyEmail: 'Copiar email',
      downloadCv: 'Descargar CV',
      location: 'Medellín, Colombia · Remoto',
      circleCta: 'Hablemos',
      steps: [
        { num: '01', title: 'Cuéntame la idea o reto técnico', sub: 'Por email o LinkedIn' },
        { num: '02', title: 'Respuesta directa mía', sub: 'Contexto técnico claro y sin rodeos' },
        { num: '03', title: 'Recorramos la arquitectura', sub: 'Demo en vivo de Cover Studio, Clip Studio y tooling' },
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
