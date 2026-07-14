// Deterministic 2D value noise + fbm, shared by terrain, trees and camera path
// so everything sits on the same ground surface.

function hash(x: number, y: number): number {
  let h = x * 374761393 + y * 668265263;
  h = (h ^ (h >> 13)) * 1274126177;
  h = h ^ (h >> 16);
  return (h >>> 0) / 4294967295;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

export function valueNoise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = smoothstep(xf);
  const v = smoothstep(yf);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function fbm(x: number, y: number, octaves = 4): number {
  let value = 0;
  let amplitude = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * valueNoise(x * freq, y * freq);
    amplitude *= 0.5;
    freq *= 2;
  }
  return value;
}

/** World-space terrain height used by every element in the scene. */
export function terrainHeight(x: number, z: number): number {
  // gentle rolling hills, flatter near the center path corridor
  const base = fbm(x * 0.035 + 10, z * 0.035 + 10, 4) * 9 - 4.2;
  const valley = Math.exp(-Math.pow(x * 0.05, 2)) * 2.2;
  return base - valley;
}
