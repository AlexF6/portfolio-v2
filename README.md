# Portfolio

Personal portfolio of **Alexsander González**, Full-Stack & Applied AI Engineer based in Medellín, Colombia.

The site is a single scroll-driven page backed by one WebGL scene: a particle field that changes shape as you move through the sections (spectrogram → audio waveform → 9:16 prism → constellation → helix → name). Two flagship case studies cover local, API-free AI tooling: a guitar practice studio with an on-device 6-stem separation pipeline, and a video-to-shorts studio.

## Highlights

- **One persistent Three.js scene** (WebGL2, custom GLSL, ~9,500 morphing particles) driven by section changes with `IntersectionObserver`.
- **Bilingual** English / Spanish with Astro's native i18n routing and `hreflang`.
- **Editorial dark / sand rhythm** with opaque bands that sit behind the canvas, so the 3D layer stays crisp everywhere.
- **Performance and accessibility first:** self-hosted variable fonts with metric-matched fallbacks, SVG fallback when WebGL is unavailable, `prefers-reduced-motion` support, skip link, focus-visible styles.
- **Live metrics** (`[ SHOW CODE ]`): LCP, CLS, DOM time and WebGL FPS measured in your own browser.
- **SEO ready:** canonical URLs, Open Graph / Twitter cards, JSON-LD `Person`.

## Stack

Astro 5 · TypeScript · Tailwind CSS 4 · Three.js · Lenis · pnpm

## Getting started

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static output in dist/
pnpm preview    # serve the production build
```

Requires Node.js 20+ and pnpm.

## Configuration

| What | How |
| --- | --- |
| Canonical and Open Graph URLs | Build with `SITE_URL=https://your-domain.com pnpm build`. Without it those tags are omitted. |
| Résumé download | Place a PDF at `public/Alexsander-Gonzalez-CV.pdf`. The CV buttons only render when the file exists. |
| Copy, links and projects | `src/data/portfolio.ts` and `src/data/i18n.ts` |
| Hero shape | `?shape=terrain` (default) or `?shape=ribbon`, defined in `src/scripts/orbitalStage.ts` |

## Project structure

```text
src/
├── components/   Sections of the home page and case studies
├── data/         Profile data, translations, résumé check
├── layouts/      Page shell, SEO metadata, global canvas layer
├── pages/        Routes: / , /projects/*, and the /es/ mirror
├── scripts/      WebGL scene (orbitalStage.ts) and scroll motion
└── styles/       Design tokens and global styles
```

## Credits

The idea of a single particle field that reshapes itself per section, and the alternating dark / light rhythm, are inspired by [inacionakiti.com](https://inacionakiti.com). The implementation, copy and shapes in this repository are my own. Fonts: Archivo and JetBrains Mono via [Fontsource](https://fontsource.org) (SIL Open Font License).

The two flagship projects are private repositories; their case studies on the site describe the architecture and measured results.
