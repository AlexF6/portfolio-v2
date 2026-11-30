# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary audience:** Technical recruiters, hiring managers, and engineering teams hiring for **Full-Stack**, **Product Engineer**, or **Applied AI / AI Product Engineer** roles.
- **Situation and job:** Screening a candidate's portfolio quickly—between resumes, GitHub, and LinkedIn—to verify real engineering depth across full-stack software, applied/local AI systems, and UI/UX execution, then deciding whether to inspect repositories/demos, download the resume, or start an interview conversation.

## Product Purpose

Showcase Alexsander González's flagship engineering work—spanning full-stack web apps, native desktop/real-time audio software, and local GPU-accelerated AI pipelines—so technical teams immediately see production-grade capability and take the next step (inspecting projects, grabbing the resume, or reaching out).

## Positioning

**Full-Stack & Applied AI Engineer** with strong UX/UI craft: builds complete end-to-end products that combine local ML inference and multimedia/systems engineering (ONNX Runtime + DirectML, `whisper.cpp` + Vulkan, `htdemucs_6s`, Basic Pitch, OpenCV/YuNet, DSP, Rust/Tauri, Python/FastAPI, Ruby on Rails, Docker) with thoughtful, responsive interfaces (TypeScript, React, Astro, Angular, Tailwind CSS, Three.js, Web Audio)—shipping real tools rather than API wrappers or surface-only demos.

## Operating Context

- Evaluated primarily on desktop browsers during hiring screening and on mobile browsers when opened from LinkedIn, email, or messaging links.
- Core evaluation path: examine flagship projects (architecture, real benchmarks/capabilities, live demos or repos), scan professional experience, education, and stack, download the resume PDF, or contact via email/LinkedIn/GitHub.
- Built and run locally with `pnpm dev` (`astro dev`, default port `4321`) and deployed as a static Astro site (`pnpm build`).

## Capabilities and Constraints

- **Codebase boundary:** Lives in `portfolio-v2/` using the existing Astro 5 + Tailwind CSS v4 + TypeScript setup.
- **Core capabilities:** Feature flagship and supporting projects (including private-repo case studies where appropriate), present work experience and education, communicate technical stack, provide resume download, and offer direct contact (email copy + `mailto:` + GitHub + LinkedIn).
- **Language:** Existing copy is in English (`lang="en"`); localization to Spanish or bilingual support is currently undecided.
- **Confirmed contact & profile links:**
  - GitHub: `https://github.com/AlexF6`
  - Email: `contact-portfolioxzx.economy604@aleeas.com`
  - LinkedIn: currently listed with two variants in code (`https://www.linkedin.com/in/alexsander-gonzález-farrayans-149a18267` in Hero and `https://linkedin.com/in/alexsander-149a18267` in Contact) — canonical URL to be confirmed before shipping.
- **Open decisions / unconfirmed items:**
  - Whether `cover-studio` and `clips` will be made public on GitHub or presented as private-repo case studies (without broken public GitHub links).
  - Whether `public/models/bmo.glb` stays or is retired during redesign (not a mandatory brand commitment).

## Brand Commitments

- **Name:** Alexsander González (`AlexF6` on GitHub).
- **Target role positioning:** Full-Stack & Applied AI Engineer (open to Full-Stack, Product, and Applied AI roles).
- **No binding visual or mascot commitments** were locked during `init`; the upcoming redesign may replace the existing visual identity completely while preserving factual product truth.

## Evidence on Hand

- **Professional experience:**
  - **Full-Stack Developer Apprentice — ABA Tech (2025):** Built full-stack e-commerce applications using Ruby on Rails, React, TypeScript, SQL databases, RESTful APIs, Material UI, Active Storage, Docker, and Git workflows.
- **Education:**
  - **Technology in Software Development (2022–2026)** — Instituto Tecnológico Metropolitano de Medellín (ITM).
  - **Systems Engineering (2026–Present)** — Instituto Tecnológico Metropolitano de Medellín (ITM).
- **Flagship projects (currently private repositories — high technical signal):**
  - **Cover Studio** (private repo `github.com/AlexF6/cover-studio`): Guitar cover recording & practice studio for Windows and web. Three modes: *Prepare* (song analysis, stems mix, interface/level, string tuner, latency calibration), *Play* (music-stand mode readable at 1–2 m with live/next chord diagrams, chord lane, count-in, vocal melody guitar tab), and *Studio* (multi-take timeline, drag-looping, comping, stem/mix export).
    - **Architecture & AI/DSP:** Shared `StudioEngine` interface across Web Audio + AudioWorklet (`webEngine.ts`) and a native Rust engine (`core-audio/` with `cpal`, lock-free `rtrb` queues, sample-accurate mixer, YIN tuner, calibration, ASIO/WASAPI) hosted via Tauri v2 + React/TypeScript (Vite). PyTorch-free Python sidecar (`ai-worker/`) running `htdemucs_6s` (ONNX) 6-stem separation and Basic Pitch (ONNX) note/vocal transcription with DirectML acceleration on AMD RX 6600; DSP pipeline (`music_dsp.py`) with Ellis DP beat tracking, tuning-aware chromagram, HMM/Viterbi chord detection (including power chords & 7ths), key estimation, MIDI export, and SHA-256 pinned model downloads (`models.lock.json`). Tested across Rust (`cargo test`), Python (`unittest`), and TypeScript (`node --test`).
  - **Estudio Programático de Clips (`clips`)** (private repo): 100% local programmatic video-to-shorts studio (CLI + Web GUI) turning long-form horizontal/vertical video into 9:16, 4:5, or 1:1 clips with word-level dynamic subtitles (Hormozi/TikTok/minimal presets), automatic highlight detection, waveform + word-snapped timeline, inline subtitle editing with custom dictionary (`corrections.yaml`), and render queue.
    - **Architecture & AI/CV:** Python + FFmpeg + OpenCV + Faster-Whisper (CPU) and optional `whisper.cpp` + Vulkan GPU acceleration (benchmarked ~8× realtime on AMD Radeon RX 6600 vs ~3× CPU, with automatic CPU fallback and GGML models). Local YuNet ONNX face detection (`face_detection_yunet.onnx`) driving smooth vertical `smart_crop` tracking, plus `blur_bg`, `split_screen`, `center_crop`, `manual_crop`, `fit_color`, `stack`, and `pip` framing modes. Zero API keys or cloud dependencies.
- **Supporting web projects (screenshots already in `src/assets/images/projects/`):**
  - **SPOT-AI** (`proj4.webp`): Curated generative-AI gallery focused on immersive UI — Astro, TypeScript, CSS, Three.js. Live: `https://ux-design-peach.vercel.app`, Repo: `https://github.com/AlexF6/ux-design`.
  - **NANA Beauty** (`proj2.webp`): Makeup store landing page with a punk/goth aesthetic inspired by NANA — Astro, TypeScript, Tailwind. Live: `https://nana-makeup.vercel.app`, Repo: `https://github.com/AlexF6/nana-makeup`.
  *(Explicitly retired from portfolio scope: `Moontube` and `Elysium`.)*
- **Technical skills evidenced across repositories:**
  - **Frontend & UI:** TypeScript, JavaScript, React, Astro, Angular, Tailwind CSS, HTML/CSS, Three.js, Web Audio / AudioWorklet.
  - **Backend & Systems:** Python, FastAPI, Rust, Tauri v2, Ruby on Rails, Node.js, .NET, PostgreSQL, MySQL, SQLite.
  - **Applied AI & Media:** ONNX Runtime, DirectML, `whisper.cpp` (Vulkan), Faster-Whisper, `htdemucs_6s`, Basic Pitch, OpenCV / YuNet, FFmpeg, Audio DSP (YIN, HMM/Viterbi).
  - **Tooling:** Docker, Git, GitHub, pnpm/npm.
- **Other assets on hand:** `public/favicon.svg`, `public/models/bmo.glb`, and navigation preview images in `src/assets/images/projects/` (`home.webp`, `exp.webp`, `skills.webp`, `projects.webp`, `contact.webp`).
- **Known absences (do not fabricate):**
  - Screenshots or short video demos for **Cover Studio** and **Clips** are not yet in `portfolio-v2/` — must be supplied by the user (or represented honestly via real architecture/data diagrams rather than invented UI screenshots).
  - `public/Alexsander-Gonzalez-CV.pdf` is linked in the current Hero but is missing from `public/` — must be supplied by the user before enabling a download CTA.
  - No third-party testimonials, client logos, or unverified metrics exist; use only confirmed benchmarks (e.g., ~8× vs ~3× realtime on RX 6600 for `clips`, ~2 min CPU / DirectML VRAM for `cover-studio`).

## Product Principles

1. **Lead with real engineering depth:** Put **Cover Studio** and **Clips** front and center with concrete technical truth—architecture, local AI pipelines, real benchmarks—supported by **SPOT-AI** and **NANA Beauty** to demonstrate UI/UX range.
2. **Equal weight to systems/AI and craft:** Show that backend/ML/systems rigor and polished, usable interfaces come from the same person.
3. **Zero friction to the next step:** Make inspecting work, reaching GitHub/LinkedIn, grabbing the resume, and sending an email effortless on desktop and mobile.
4. **Honesty over filler:** Never link to private repos as broken public buttons, never fabricate screenshots or metrics, and never keep dead demo URLs.
