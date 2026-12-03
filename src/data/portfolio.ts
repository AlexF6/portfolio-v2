export interface ProjectLink {
  label: string;
  href: string;
}

export interface SupportingProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  liveUrl: string;
  repoUrl?: string;
  imageKey: 'spot-ai' | 'nana-beauty';
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
  stack: string[];
}

export interface EducationItem {
  period: string;
  program: string;
  institution: string;
}

export interface StackDomain {
  domain: string;
  items: string[];
}

export const PROFILE = {
  name: 'Alexsander González',
  shortName: 'ALEXSANDER GONZÁLEZ',
  role: 'Full-Stack Software Engineer · Applied AI',
  headline: 'Full-stack systems, AI agents, and GPU-accelerated tools.',
  tagline: 'Web platforms, custom MCP servers, LLM workflows, and local ONNX/Vulkan pipelines built for real production.',
  resumeUrl: '/Alexsander-Gonzalez-CV.pdf',
  location: 'Medellín, Colombia · Remote',
  availability: 'Full-Stack @ PEDBOX',
  email: 'contact-portfolioxzx.economy604@aleeas.com',
  githubUrl: 'https://github.com/AlexF6',
  linkedinUrl: 'https://www.linkedin.com/in/alexsander-gonzález-farrayans-149a18267',
};

// Verifiable figures from the two flagship projects (see their case studies).
export const HERO_PROOF = [
  { value: '~8×', label: 'realtime local transcription on a mid-range GPU' },
  { value: '6', label: 'stems separated on-device' },
  { value: '0', label: 'API keys or cloud calls' },
];

export const COVER_STUDIO = {
  index: '01',
  slug: 'cover-studio',
  title: 'COVER STUDIO',
  tagline: 'Guitar cover recording & practice studio for Windows and web',
  status: 'Live Web App · Open Source',
  href: '/projects/cover-studio',
  liveUrl: 'https://cover-studio-xi.vercel.app/',
  repoUrl: 'https://github.com/AlexF6/cover-studio',
  stackHeadline: 'Rust core-audio + Web AudioWorklet · ONNX DirectML',
  stackSubline: 'htdemucs_6s + Basic Pitch · SHA-256 Model Lock',
  specs: [
    { label: 'Audio Engine', value: 'Rust (WASAPI / ASIO) + Web AudioWorklet' },
    { label: 'ML Runtime', value: 'ONNX Runtime + DirectML · Zero PyTorch' },
    { label: 'Models', value: 'htdemucs_6s (6-stem) + Basic Pitch' },
    { label: 'Verification', value: 'SHA-256 models.lock.json · 3 Test Suites' },
  ],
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
};

export const CLIPS_STUDIO = {
  index: '02',
  slug: 'clips',
  title: 'CLIP STUDIO',
  fullTitle: 'Programmatic Video-to-Shorts Studio',
  status: 'Live Web App · Open Source',
  href: '/projects/clips',
  liveUrl: 'https://clip-studio-lac.vercel.app/',
  repoUrl: 'https://github.com/AlexF6/clip-studio',
  highlightMetric: '~8× Realtime',
  highlightDetail: 'Browser ONNX WASM · Vulkan GPU · YuNet Smart Crop · FFmpeg',
  aspectRatios: ['9:16', '4:5', '1:1'],
  benchmarks: [
    { label: 'whisper.cpp + Vulkan (GPU)', speed: '~8× realtime', ratio: 100 },
    { label: 'Faster-Whisper CPU fallback', speed: '~3× realtime', ratio: 37.5 },
  ],
  specs: [
    { label: 'Execution', value: '100% Local · Browser ONNX WASM + Python' },
    { label: 'GPU Throughput', value: '~8× Realtime Vulkan GPU vs ~3× CPU' },
    { label: 'Computer Vision', value: 'YuNet ONNX Face Tracking (Web + Python)' },
    { label: 'Surfaces', value: 'Live Web App · Python CLI · FastAPI :8765' },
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
};

export const SUPPORTING_PROJECTS: SupportingProject[] = [
  {
    id: 'spot-ai',
    index: '03.A',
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
    index: '03.B',
    title: 'NANA Beauty',
    subtitle: 'Full-Stack E-Commerce · Clean Architecture',
    description:
      'Full-stack cosmetics & skincare monorepo built with Next.js 15, NestJS 11, Prisma 7, and PostgreSQL—featuring SKU shade variants, HttpOnly sessions, optimistic cart, admin CMS, and Wompi payments.',
    stack: ['Next.js 15', 'NestJS 11', 'Prisma', 'PostgreSQL', 'Wompi'],
    liveUrl: 'https://dear-nana.alexf6.stream/',
    imageKey: 'nana-beauty',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2026 — Present',
    role: 'Full-Stack Software Engineer',
    organization: 'PEDBOX',
    summary:
      'Full-stack web engineering combined with applied AI: LLM integrations, agentic workflows, custom MCP servers, reusable skills, automated testing pipelines, and local ONNX inference models.',
    stack: ['TypeScript', 'React', 'LLMs & Agents', 'Custom MCP', 'Skills', 'ONNX', 'Test Automation'],
  },
  {
    period: '2025',
    role: 'Full-Stack Developer',
    organization: 'ABA Tech',
    summary:
      'Engineered end-to-end features for production e-commerce platforms with React, TypeScript, REST APIs, and relational SQL databases. Built reusable Material UI component systems, media upload pipelines, and Dockerized team workflows.',
    stack: ['React', 'TypeScript', 'REST APIs', 'SQL', 'Material UI', 'Docker'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2026 — Present',
    program: 'Systems Engineering (In progress)',
    institution: 'Instituto Tecnológico Metropolitano de Medellín (ITM)',
  },
  {
    period: '2022 — 2026',
    program: 'Technology in Software Development',
    institution: 'Instituto Tecnológico Metropolitano de Medellín (ITM)',
  },
];

export const STACK_DOMAINS: StackDomain[] = [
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
];
