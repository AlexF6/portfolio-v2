export type MorphTarget =
  | 'ring'
  | 'orbital'
  | 'globe'
  | 'silicon'
  | 'cover-studio'
  | 'clips'
  | 'hourglass'
  | 'planets'
  | 'web-craft'
  | 'cube'
  | 'experience'
  | 'monolith'
  | 'contact';

export type HeroShape = 'terrain' | 'ribbon';

export const TERRAIN_X = 3.5;
export const TERRAIN_Z = 2.7;

const RIBBON_RADIUS = 2.15;
const RIBBON_WIDTH = 1.08;
const PHI = 0.61803398875;
const PSI = 0.7548776662;

const frac = (n: number) => n - Math.floor(n);

function hash01(n: number): number {
  const s = Math.sin(n) * 43758.5453123;
  return s - Math.floor(s);
}

export function ribbonAt(u: number, w: number, out: Float32Array, i3: number) {
  const width = RIBBON_WIDTH * (0.8 + 0.2 * Math.sin(5 * u + 0.6));
  const half = u * 0.5;
  const r = RIBBON_RADIUS + width * w * Math.cos(half);
  out[i3] = r * Math.cos(u);
  out[i3 + 1] = r * Math.sin(u);
  out[i3 + 2] = width * w * Math.sin(half) + 0.09 * Math.sin(7 * u);
}

export function terrainHeight(x: number, z: number): number {
  const peak = Math.exp(-(x * x) / 3.1);
  const n =
    0.5 * Math.sin(3.1 * x + 1.7 * z) +
    0.3 * Math.sin(6.3 * x - 2.3 * z + 1.0) +
    0.2 * Math.sin(11.7 * x + 0.9 * z);
  const depthFade = 1 - 0.3 * (Math.abs(z) / TERRAIN_Z);
  return (0.12 + peak * 1.75 * (0.5 + 0.5 * n)) * depthFade - 0.85;
}

export function fillTerrain(i: number, jitter: number, out: Float32Array, i3: number) {
  const x = (frac(i * PHI) * 2 - 1) * TERRAIN_X;
  const rows = 34;
  const z =
    i % 2 === 0
      ? -TERRAIN_Z + (2 * TERRAIN_Z * Math.floor(frac(i * PSI) * rows)) / (rows - 1)
      : (frac(i * PSI) * 2 - 1) * TERRAIN_Z;
  out[i3] = x;
  out[i3 + 1] = terrainHeight(x, z) + jitter * 0.5;
  out[i3 + 2] = z;
}

export function fillRibbon(i: number, jitter: number, out: Float32Array, i3: number) {
  const u = frac(i * PHI) * Math.PI * 2;
  const onEdge = i % 3 === 0;
  const w = onEdge ? (Math.floor(i / 3) % 2 === 0 ? 1 : -1) : frac(i * PSI) * 2 - 1;
  ribbonAt(u, w, out, i3);
  out[i3] += jitter * 0.6;
  out[i3 + 1] += jitter * 0.6;
  out[i3 + 2] += jitter * 0.6;
}

/**
 * Pure-math particle formation generator (DOM-free so it can run inside a Web Worker
 * with zero-copy Transferable ArrayBuffers or synchronously on the main thread).
 */
export function buildMathFormation(
  target: Exclude<MorphTarget, 'contact'>,
  count: number,
  shape: HeroShape
): Float32Array {
  const out = new Float32Array(count * 3);

  switch (target) {
    case 'orbital': {
      const fill = shape === 'ribbon' ? fillRibbon : fillTerrain;
      for (let i = 0; i < count; i++) {
        const jitter = (((i * 19.7) % 1) - 0.5) * 0.14;
        fill(i, jitter, out, i * 3);
      }
      return out;
    }

    case 'silicon': {
      const pkgHalf = 1.68;
      const pkgH = 0.16;
      const dieHalf = 0.82;
      const dieTop = 0.36;
      const tracesPerSide = 11;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);

        if (i < count * 0.24) {
          const edge = i % 12;
          const tE = sA * 2 - 1;
          let x = 0;
          let y = 0;
          let z = 0;
          if (edge < 4) {
            const topY = edge < 2 ? pkgH : -pkgH;
            const side = edge % 2 === 0 ? 1 : -1;
            x = tE * pkgHalf;
            y = topY;
            z = side * pkgHalf;
          } else if (edge < 8) {
            const topY = edge < 6 ? pkgH : -pkgH;
            const side = edge % 2 === 0 ? 1 : -1;
            x = side * pkgHalf;
            y = topY;
            z = tE * pkgHalf;
          } else {
            const sx = edge === 8 || edge === 10 ? 1 : -1;
            const sz = edge === 8 || edge === 9 ? 1 : -1;
            x = sx * pkgHalf;
            y = tE * pkgH;
            z = sz * pkgHalf;
          }
          out[i3] = x + (sB - 0.5) * 0.035;
          out[i3 + 1] = y + (sC - 0.5) * 0.025;
          out[i3 + 2] = z + (sB - 0.5) * 0.035;
        } else if (i < count * 0.58) {
          if (i < count * 0.42) {
            const edge = i % 12;
            const tE = sA * 2 - 1;
            const y0 = pkgH;
            const y1 = dieTop;
            let x = 0;
            let y = 0;
            let z = 0;
            if (edge < 4) {
              const py = edge < 2 ? y1 : y0;
              const side = edge % 2 === 0 ? 1 : -1;
              x = tE * dieHalf;
              y = py;
              z = side * dieHalf;
            } else if (edge < 8) {
              const py = edge < 6 ? y1 : y0;
              const side = edge % 2 === 0 ? 1 : -1;
              x = side * dieHalf;
              y = py;
              z = tE * dieHalf;
            } else {
              const sx = edge === 8 || edge === 10 ? 1 : -1;
              const sz = edge === 8 || edge === 9 ? 1 : -1;
              x = sx * dieHalf;
              y = y0 + sA * (y1 - y0);
              z = sz * dieHalf;
            }
            out[i3] = x + (sB - 0.5) * 0.028;
            out[i3 + 1] = y + (sC - 0.5) * 0.02;
            out[i3 + 2] = z + (sB - 0.5) * 0.028;
          } else {
            const lineIdx = i % 10;
            const isX = lineIdx < 5;
            const slot = ((lineIdx % 5) / 4) * 2 - 1;
            const span = (sA * 2 - 1) * (dieHalf * 0.92);
            const pos = slot * (dieHalf * 0.78);
            out[i3] = (isX ? span : pos) + (sB - 0.5) * 0.022;
            out[i3 + 1] = dieTop + (sC - 0.5) * 0.018;
            out[i3 + 2] = (isX ? pos : span) + (sB - 0.5) * 0.022;
          }
        } else if (i < count * 0.82) {
          const side = i % 4;
          const traceIdx = Math.floor(sB * tracesPerSide);
          const u = ((traceIdx + 0.5) / tracesPerSide) * 2 - 1;
          const along = dieHalf + 0.06 + sA * (pkgHalf - dieHalf - 0.04);
          const lateral = u * (dieHalf * 0.82 + (along - dieHalf) * 0.62);
          const pinDrop = sA > 0.92 ? -0.14 * ((sA - 0.92) / 0.08) : 0;
          let x = 0;
          let z = 0;
          if (side === 0) {
            x = along;
            z = lateral;
          } else if (side === 1) {
            x = -along;
            z = lateral;
          } else if (side === 2) {
            x = lateral;
            z = along;
          } else {
            x = lateral;
            z = -along;
          }
          out[i3] = x + (sC - 0.5) * 0.016;
          out[i3 + 1] = pkgH + 0.015 + pinDrop + (sC - 0.5) * 0.014;
          out[i3 + 2] = z + (sC - 0.5) * 0.016;
        } else {
          if (i < count * 0.91) {
            const ang = sA * Math.PI * 2;
            const r = 1.18 + (sB - 0.5) * 0.06;
            const rx = Math.cos(ang) * r;
            const rz = Math.sin(ang) * r;
            const tilt = 0.28;
            out[i3] = rx;
            out[i3 + 1] = 0.96 + rz * Math.sin(tilt) + (sC - 0.5) * 0.03;
            out[i3 + 2] = rz * Math.cos(tilt);
          } else {
            const phi = Math.acos(1 - 2 * sA);
            const theta = sB * Math.PI * 2;
            const r = 0.36 + (sC - 0.5) * 0.03;
            const sx = Math.sin(phi) * Math.cos(theta);
            const sy = Math.cos(phi);
            const sz = Math.sin(phi) * Math.sin(theta);
            const l1 = Math.max(0.65, Math.abs(sx) + Math.abs(sy) + Math.abs(sz));
            out[i3] = (sx / l1) * r * 1.32;
            out[i3 + 1] = 0.96 + (sy / l1) * r * 1.32;
            out[i3 + 2] = (sz / l1) * r * 1.32;
          }
        }
      }
      return out;
    }

    case 'cover-studio': {
      const moons = [
        { x: 2.58, y: 0.28, z: 1.18, r: 0.24 },
        { x: -2.28, y: -0.22, z: -1.08, r: 0.16 },
      ];
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);

        if (i < count * 0.46) {
          const phi = Math.acos(1 - 2 * sA);
          const theta = sB * Math.PI * 2;
          const band = 1.0 + Math.sin(phi * 10.0) * 0.015;
          const r = 1.24 * band + (sC - 0.5) * 0.03;
          out[i3] = r * Math.sin(phi) * Math.cos(theta);
          out[i3 + 1] = r * 0.92 * Math.cos(phi);
          out[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        } else if (i < count * 0.92) {
          const ang = sA * Math.PI * 2;
          const inOuterRing = i >= count * 0.72;
          const r = inOuterRing ? 2.34 + sB * 0.52 : 1.62 + sB * 0.56;
          out[i3] = Math.cos(ang) * r;
          out[i3 + 1] = (sC - 0.5) * 0.045;
          out[i3 + 2] = Math.sin(ang) * r;
        } else {
          const m = moons[i % moons.length];
          const phi = Math.acos(1 - 2 * sA);
          const theta = sB * Math.PI * 2;
          const r = m.r * (0.94 + sC * 0.08);
          out[i3] = m.x + r * Math.sin(phi) * Math.cos(theta);
          out[i3 + 1] = m.y + r * Math.cos(phi);
          out[i3 + 2] = m.z + r * Math.sin(phi) * Math.sin(theta);
        }
      }
      return out;
    }

    case 'clips': {
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.66) {
          const edge = i % 12;
          const w = 1.38;
          const h = 2.38;
          const d = 0.36;
          const tE = sA * 2 - 1;
          const j1 = (sB - 0.5) * 0.055;
          const j2 = (sC - 0.5) * 0.055;
          const zSign = edge % 2 === 0 ? 1 : -1;
          if (edge < 4) {
            const ySign = edge < 2 ? 1 : -1;
            out[i3] = tE * w;
            out[i3 + 1] = ySign * h + j1;
            out[i3 + 2] = zSign * d + j2;
          } else if (edge < 8) {
            const xSign = edge < 6 ? 1 : -1;
            out[i3] = xSign * w + j1;
            out[i3 + 1] = tE * h;
            out[i3 + 2] = zSign * d + j2;
          } else {
            const corner = edge - 8;
            out[i3] = (corner % 2 === 0 ? 1 : -1) * w + j1;
            out[i3 + 1] = (corner < 2 ? 1 : -1) * h + j2;
            out[i3 + 2] = tE * d;
          }
        } else {
          if (i < count * 0.88) {
            const phi = Math.acos(1 - 2 * sA);
            const theta = sB * Math.PI * 2;
            const rad = 0.78 + (sC - 0.5) * 0.05;
            out[i3] = rad * Math.sin(phi) * Math.cos(theta);
            out[i3 + 1] = rad * Math.cos(phi) + 0.24;
            out[i3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
          } else {
            const a = sA * Math.PI * 2;
            const r = 1.06 + (sB - 0.5) * 0.04;
            out[i3] = Math.cos(a) * r;
            out[i3 + 1] = 0.24 + (sC - 0.5) * 0.04;
            out[i3 + 2] = Math.sin(a) * r;
          }
        }
      }
      return out;
    }

    case 'web-craft': {
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.24) {
          const ringIdx = i % 3;
          const a = sA * Math.PI * 2;
          const r = 2.38 + (sB - 0.5) * 0.05;
          const j = (sC - 0.5) * 0.04;
          if (ringIdx === 0) {
            out[i3] = Math.cos(a) * r;
            out[i3 + 1] = j;
            out[i3 + 2] = Math.sin(a) * r;
          } else if (ringIdx === 1) {
            out[i3] = Math.cos(a) * r;
            out[i3 + 1] = Math.sin(a) * r;
            out[i3 + 2] = j;
          } else {
            out[i3] = j;
            out[i3 + 1] = Math.cos(a) * r;
            out[i3 + 2] = Math.sin(a) * r;
          }
        } else if (i < count * 0.78) {
          const phi2 = Math.acos(1 - 2 * ((i + 0.5) / count));
          const theta2 = Math.PI * (1 + Math.sqrt(5)) * i;
          const rad2 = 1.98 + (sC - 0.5) * 0.04;
          out[i3] = rad2 * Math.sin(phi2) * Math.cos(theta2);
          out[i3 + 1] = rad2 * Math.cos(phi2);
          out[i3 + 2] = rad2 * Math.sin(phi2) * Math.sin(theta2);
        } else {
          const phiIn = Math.acos(1 - 2 * sA);
          const thetaIn = sB * Math.PI * 2;
          const radIn = 0.88 + (sC - 0.5) * 0.04;
          out[i3] = radIn * Math.sin(phiIn) * Math.cos(thetaIn);
          out[i3 + 1] = radIn * Math.cos(phiIn);
          out[i3 + 2] = radIn * Math.sin(phiIn) * Math.sin(thetaIn);
        }
      }
      return out;
    }

    case 'experience': {
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const jitter = (((i * 19.7) % 1) - 0.5) * 0.14;
        const hNorm = (i / count) * 2 - 1;
        const turns = 3.2;
        const angle = hNorm * Math.PI * 2 * turns;
        const helixR = 1.32 + jitter * 0.5;
        const yPos = hNorm * 3.15;
        if (i % 7 === 0) {
          const rungT = ((i * 0.317) % 1) * 2 - 1;
          out[i3] = Math.cos(angle) * helixR * rungT;
          out[i3 + 1] = yPos;
          out[i3 + 2] = Math.sin(angle) * helixR * rungT;
        } else {
          const strandOffset = i % 2 === 0 ? 0 : Math.PI;
          out[i3] = Math.cos(angle + strandOffset) * helixR;
          out[i3 + 1] = yPos + jitter * 0.4;
          out[i3 + 2] = Math.sin(angle + strandOffset) * helixR;
        }
      }
      return out;
    }

    case 'ring': {
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        const ringAng = (i / count) * Math.PI * 2 + (sA - 0.5) * 0.08;
        const ringBand = (sB - 0.5) * 0.62 + Math.sin(ringAng * 5.0) * 0.06;
        const ringR = 2.48 + ringBand;
        out[i3] = Math.cos(ringAng) * ringR;
        out[i3 + 1] = Math.sin(ringAng) * ringR;
        out[i3 + 2] = (sC - 0.5) * 0.55;
      }
      return out;
    }

    case 'globe': {
      const medLat = (6.25 * Math.PI) / 180;
      const medLon = (-75.56 * Math.PI) / 180;
      const nx = Math.cos(medLat) * Math.cos(medLon);
      const ny = Math.sin(medLat);
      const nz = Math.cos(medLat) * Math.sin(medLon);
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.05) {
          const rad = 2.18 + sA * 0.52;
          const jx = (sB - 0.5) * 0.05;
          const jy = (sC - 0.5) * 0.05;
          const jz = (hash01(i * 51.13 + 3.1) - 0.5) * 0.05;
          out[i3] = nx * rad + jx;
          out[i3 + 1] = ny * rad + jy;
          out[i3 + 2] = nz * rad + jz;
        } else if (i < count * 0.18) {
          const oa = (i / (count * 0.13)) * Math.PI * 2;
          const orad = 2.92 + (sB - 0.5) * 0.09;
          out[i3] = Math.cos(oa) * orad;
          out[i3 + 1] = Math.sin(oa) * 0.42 + (sC - 0.5) * 0.04;
          out[i3 + 2] = Math.sin(oa) * orad;
        } else if (i < count * 0.34) {
          const gr = 2.17;
          if (i % 2 === 0) {
            const latIdx = (i % 5) - 2;
            const lat = latIdx * 0.46;
            const lon = sA * Math.PI * 2;
            out[i3] = gr * Math.cos(lat) * Math.cos(lon);
            out[i3 + 1] = gr * Math.sin(lat);
            out[i3 + 2] = gr * Math.cos(lat) * Math.sin(lon);
          } else {
            const lonIdx = i % 6;
            const lon = (lonIdx / 6) * Math.PI * 2;
            const phi = sA * Math.PI;
            out[i3] = gr * Math.sin(phi) * Math.cos(lon);
            out[i3 + 1] = gr * Math.cos(phi);
            out[i3 + 2] = gr * Math.sin(phi) * Math.sin(lon);
          }
        } else {
          const phiG = Math.acos(1 - 2 * sA);
          const thetaG = sB * Math.PI * 2;
          const continentBump =
            Math.sin(phiG * 4.2 + 0.6) * Math.cos(thetaG * 3.1) > 0.12 ? 0.08 : 0.0;
          const gr = 2.15 + continentBump + (sC - 0.5) * 0.035;
          out[i3] = gr * Math.sin(phiG) * Math.cos(thetaG);
          out[i3 + 1] = gr * Math.cos(phiG);
          out[i3 + 2] = gr * Math.sin(phiG) * Math.sin(thetaG);
        }
      }
      return out;
    }

    case 'hourglass': {
      const halfH = 2.15;
      const capY = 2.22;
      const capR = 1.38;
      const bulbRadius = (absY: number) => {
        const u = Math.min(1, absY / halfH);
        return 0.12 + 1.18 * Math.pow(Math.sin(u * Math.PI * 0.64), 1.32);
      };

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);

        if (i < count * 0.46) {
          const sign = i % 2 === 0 ? 1 : -1;
          const u = Math.pow(sA, 0.92);
          const absY = u * halfH;
          const r = bulbRadius(absY) + (sC - 0.5) * 0.032;
          const ang = sB * Math.PI * 2;
          out[i3] = Math.cos(ang) * r;
          out[i3 + 1] = sign * absY;
          out[i3 + 2] = Math.sin(ang) * r;
        } else if (i < count * 0.68) {
          if (i < count * 0.60) {
            const sign = i % 2 === 0 ? 1 : -1;
            const ang = sA * Math.PI * 2;
            const isRim = sB > 0.35;
            const r = isRim ? capR + (sC - 0.5) * 0.045 : Math.sqrt(sB / 0.35) * capR;
            const thickness = (sC - 0.5) * 0.12;
            out[i3] = Math.cos(ang) * r;
            out[i3 + 1] = sign * capY + thickness;
            out[i3 + 2] = Math.sin(ang) * r;
          } else {
            const col = i % 3;
            const colAng = (col / 3) * Math.PI * 2 + Math.PI / 6;
            const colR = capR - 0.08;
            out[i3] = Math.cos(colAng) * colR + (sB - 0.5) * 0.035;
            out[i3 + 1] = (sA * 2 - 1) * capY;
            out[i3 + 2] = Math.sin(colAng) * colR + (sC - 0.5) * 0.035;
          }
        } else if (i < count * 0.80) {
          const absY = 0.22 + Math.pow(sA, 0.72) * 0.95;
          const maxR = Math.max(0.06, bulbRadius(absY) - 0.07);
          const rad = Math.sqrt(sB) * maxR;
          const ang = sC * Math.PI * 2;
          const dip = absY > 0.92 ? (1 - rad / Math.max(0.08, maxR)) * 0.16 : 0;
          out[i3] = Math.cos(ang) * rad;
          out[i3 + 1] = absY - dip;
          out[i3 + 2] = Math.sin(ang) * rad;
        } else if (i < count * 0.86) {
          const y = -1.18 + sA * 1.42;
          const streamR = (0.022 + (1 - Math.abs(y) / 1.4) * 0.028) * Math.sqrt(sB);
          const ang = sC * Math.PI * 2;
          out[i3] = Math.cos(ang) * streamR;
          out[i3 + 1] = y;
          out[i3 + 2] = Math.sin(ang) * streamR;
        } else {
          const hNorm = Math.pow(sA, 0.85);
          const y = -2.10 + hNorm * 1.02;
          const coneR = Math.min(bulbRadius(Math.abs(y)) - 0.06, (1 - hNorm) * 1.08);
          const rad = Math.sqrt(sB) * Math.max(0.03, coneR);
          const ang = sC * Math.PI * 2;
          out[i3] = Math.cos(ang) * rad;
          out[i3 + 1] = y;
          out[i3 + 2] = Math.sin(ang) * rad;
        }
      }
      return out;
    }

    case 'planets': {
      const planetCenters = [
        { x: -1.75, y: 0.72, z: 0.35, r: 0.66 },
        { x: 1.65, y: 0.52, z: -0.45, r: 0.58 },
        { x: -0.65, y: -1.32, z: 0.55, r: 0.48 },
        { x: 1.12, y: -1.18, z: -0.25, r: 0.44 },
      ];
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.2) {
          const trackIdx = i % 2;
          const ta = sA * Math.PI * 2;
          const tr = trackIdx === 0 ? 1.95 : 2.85;
          out[i3] = Math.cos(ta) * tr;
          out[i3 + 1] = (sB - 0.5) * 0.06;
          out[i3 + 2] = Math.sin(ta) * tr;
        } else {
          const p = planetCenters[i % planetCenters.length];
          const phiP = Math.acos(1 - 2 * sA);
          const thetaP = sB * Math.PI * 2;
          const pr = p.r * (0.94 + sC * 0.1);
          out[i3] = p.x + pr * Math.sin(phiP) * Math.cos(thetaP);
          out[i3 + 1] = p.y + pr * Math.cos(phiP);
          out[i3 + 2] = p.z + pr * Math.sin(phiP) * Math.sin(thetaP);
        }
      }
      return out;
    }

    case 'cube': {
      const halfC = 1.82;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.42) {
          const edge = i % 12;
          const tE = sA * 2 - 1;
          const eJit = (sB - 0.5) * 0.06;
          const eJit2 = (sC - 0.5) * 0.06;
          const s1 = edge % 2 === 0 ? -1 : 1;
          const s2 = Math.floor(edge / 2) % 2 === 0 ? -1 : 1;
          if (edge < 4) {
            out[i3] = tE * halfC;
            out[i3 + 1] = s1 * halfC + eJit;
            out[i3 + 2] = s2 * halfC + eJit2;
          } else if (edge < 8) {
            out[i3] = s1 * halfC + eJit;
            out[i3 + 1] = tE * halfC;
            out[i3 + 2] = s2 * halfC + eJit2;
          } else {
            out[i3] = s1 * halfC + eJit;
            out[i3 + 1] = s2 * halfC + eJit2;
            out[i3 + 2] = tE * halfC;
          }
        } else if (i < count * 0.8) {
          const face = i % 6;
          const uF = (sA * 2 - 1) * halfC;
          const vF = (sB * 2 - 1) * halfC;
          const signF = face % 2 === 0 ? 1 : -1;
          if (face < 2) {
            out[i3] = signF * halfC;
            out[i3 + 1] = uF;
            out[i3 + 2] = vF;
          } else if (face < 4) {
            out[i3] = uF;
            out[i3 + 1] = signF * halfC;
            out[i3 + 2] = vF;
          } else {
            out[i3] = uF;
            out[i3 + 1] = vF;
            out[i3 + 2] = signF * halfC;
          }
        } else {
          const phiC = Math.acos(1 - 2 * sA);
          const thetaC = sB * Math.PI * 2;
          const rc = 0.72 + (sC - 0.5) * 0.08;
          out[i3] = rc * Math.sin(phiC) * Math.cos(thetaC);
          out[i3 + 1] = rc * Math.cos(phiC);
          out[i3 + 2] = rc * Math.sin(phiC) * Math.sin(thetaC);
        }
      }
      return out;
    }

    case 'monolith': {
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        const uM = sA * 2 - 1;
        const vM = sB * 2 - 1;
        const wM = sC * 2 - 1;
        const l1 = Math.abs(uM) + Math.abs(vM) + Math.abs(wM) + 0.0001;
        const scaleM = 2.45;
        out[i3] = (uM / l1) * scaleM * 0.92;
        out[i3 + 1] = (vM / l1) * scaleM * 1.28;
        out[i3 + 2] = (wM / l1) * scaleM * 0.92;
      }
      return out;
    }
  }
}
