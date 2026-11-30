---
name: Alexsander González — Portfolio (Spatial Cinema Stage)
description: Dark widescreen Three.js WebGL2 portfolio pairing a live morphing orbital torus lattice, 1px architectural HUD framing, and interactive developer X-Ray inspection.
colors:
  bg-obsidian: "#060708"
  bg-stage: "#0b0d10"
  bg-elevated: "#111418"
  ink-bone: "#f5f5f2"
  ink-silver: "#a1a8b3"
  ink-muted: "#828a96"
  border-hairline: "rgba(245, 245, 242, 0.16)"
  border-hairline-strong: "rgba(245, 245, 242, 0.34)"
  border-subtle: "rgba(245, 245, 242, 0.09)"
  accent-amber: "#e8b949"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "5.85rem"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "2.85rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  mono-hud:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0.05em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  pill: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "48px"
components:
  pill-primary:
    backgroundColor: "{colors.ink-bone}"
    textColor: "{colors.bg-obsidian}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  pill-ghost:
    backgroundColor: "{colors.bg-obsidian}"
    textColor: "{colors.ink-bone}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  flank-card:
    backgroundColor: "{colors.bg-obsidian}"
    textColor: "{colors.ink-bone}"
    rounded: "{rounded.none}"
    padding: "20px"
  cinema-frame:
    backgroundColor: "{colors.bg-stage}"
    textColor: "{colors.ink-bone}"
    rounded: "{rounded.none}"
    padding: "40px"
---

## Overview

**Creative North Star: "The Spatial Cinema Stage"**

This portfolio combines Awwwards-grade interactive Three.js WebGL2 craft with unmistakable systems-engineering honesty. A 1px architectural cinema frame encloses a live wireframe-and-point-cloud orbital torus lattice behind monumental bone-white typography, flanked directly by interactive Cover Studio and Clips cards that morph the 3D shader field in real time.

**Key Characteristics:**
- Pitch obsidian (`#060708`) and stark bone-white (`#f5f5f2`) monochrome cinematography with zero neon purple/cyan clutter.
- Real-time Three.js WebGL2 centerpiece (wireframe torus + 4,800 custom GLSL morphing particles + sweeping orbital rings) with interactive **Enter 3D Experience** drag-orbit mode and live project-hover morphing.
- **`[ SHOW CODE ]` Developer X-Ray Mode** revealing live viewport/DPR/WebGL telemetry and section blueprint overlays.
- Restrained warm amber-gold (`#e8b949`) reserved strictly for live telemetry (`60 FPS`, `~8×`), active states, and availability status.

## Colors

### Primary & Telemetry Accent
- `accent-amber` (`#e8b949`): Hardware/performance telemetry (`~8× Realtime Vulkan`, `60 FPS`), availability indicator dot, active architecture nodes, and `[ SHOW CODE ]` X-Ray overlays (11.1:1 AAA contrast on `#060708`).

### Neutral Surfaces & Ink
- **Grounds:** `bg-obsidian` (`#060708`) for viewport, 3D stage, and deep inner plates; `bg-stage` (`#0b0d10`) for framed showcase sections; `bg-elevated` (`#111418`) for recessed meter tracks.
- **Ink:** `ink-bone` (`#f5f5f2`) for monumental display and primary copy; `ink-silver` (`#a1a8b3`) for body prose and HUD descriptors; `ink-muted` (`#828a96`) for structural numerals and metadata.
- **Borders:** `border-hairline` (`rgba(245, 245, 242, 0.16)`) for 1px cinema frames and cards; `border-hairline-strong` (`rgba(245, 245, 242, 0.34)`) for hover and ghost pills.

**The Single-Telemetry Rule.** Warm amber-gold never fills large panels or decorative glows; it marks live signals, verified speedup numbers, and active X-Ray inspection states.

## Typography

- **Display & Body (`Archivo`):** Weights `400`–`900`. Centerpiece hero lockup reaches `clamp(2.55rem, 7vw, 5.85rem)` at `0.94` line-height and `-0.03em` tracking; section headlines sit at `2.85rem`.
- **HUD & Telemetry (`JetBrains Mono`):** Uppercase `0.72rem`–`0.78rem` with `tabular-nums` for FPS counters, WebGL status, `[ SHOW CODE ]`, CLI commands, and benchmark callouts.

## Layout

- **Framed Cinema Architecture:** Sticky 48px monochrome HUD top bar above `1px`-bordered full-width stage frames (`12px`–`20px` outer gutter).
- **Opening Stage:** Sized (`calc(100svh - 8.75rem)`) so the `01 COVER STUDIO` showcase strip peeks cleanly at the lower fold on desktop while flanking `01 / COVER STUDIO` and `02 / CLIPS` cards sit inside the frame at mid-height on `lg+` (reflowing cleanly into a 2-column strip below the stage on mobile/tablet).

## Elevation & Depth

**The Optical Depth Rule.** Real 3D depth lives exclusively in the Three.js WebGL2 orbital scene; DOM surfaces remain flat and separated by razor-sharp `1px` hairlines and subtle obsidian/stage value shifts, without soft box shadows or neon edge halos.

## Shapes

- **Structural Containers & Cards:** Strictly `0px` sharp corners (`cinema-frame`, `flank-card`, `arch-node`, `mode-chip`).
- **Primary & Secondary Action Pills:** `9999px` pill geometry (`pill-bone`, `pill-ghost`) providing unmistakable visual contrast against the rectangular architectural frames.

## Components

### Buttons (Action Pills)
- **Primary (`pill-bone`):** `#f5f5f2` fill, `#060708` bold `JetBrains Mono` uppercase text, `9999px` radius, `12px 24px` padding, subtle `-1px` lift on hover.
- **Secondary (`pill-ghost`):** Translucent obsidian fill with `1px solid rgba(245,245,242,0.34)`, brightening to `#f5f5f2` border on hover.

### Flanking Monograph Cards (`flank-card`)
- Sharp `0px` dark obsidian panels (`rgba(6,7,8,0.76)`) anchored left/right inside the 3D hero stage; hovering triggers live GPU particle morphing in Three.js (`cover-studio` harmonic wave / `clips` 9:16 tracking prism).

### Orbital WebGL Stage & `[ SHOW CODE ]` HUD (Signature Components)
- Three.js WebGL2 scene (`src/scripts/orbitalStage.ts`) combining wireframe torus, two precessing orbital rings, and 4,800 custom GLSL morphing particles; automatically pauses off-screen via `IntersectionObserver` and degrades to a crisp static render under `prefers-reduced-motion`.
- `[ SHOW CODE ]` toggles `body.show-code`, overlaying live viewport/DPR/WebGL telemetry and amber architectural annotations across every framed section.

## Do's and Don'ts

### Do:
- **Do** keep the obsidian/bone monochrome contrast pure and reserve `#e8b949` strictly for live telemetry, benchmarks, and active X-Ray states.
- **Do** pause WebGL rendering when off-screen or hidden and cap DPR at `2` to sustain 60fps.
- **Do** pair sharp `0px` structural frames with `9999px` pill actions so interactive CTAs read immediately over dark scenes.

### Don't:
- **Don't** introduce purple/cyan neon gradients, blurry glassmorphic blobs, or fake DAW knobs.
- **Don't** run unbounded WebGL animation when `prefers-reduced-motion: reduce` is enabled.
- **Don't** invent fake screenshots, unverified benchmarks, or public links to private repositories.
