// Geometría de rutas: puro, sin gráficos. Coordenadas (x, z); rumbo h: adelante = (sin h, cos h).
export type V2 = [number, number];
export interface Route { pts: V2[]; cum: number[]; length: number }

export function makeRoute(pts: V2[]): Route {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  return { pts, cum, length: cum[cum.length - 1] };
}

export function at(r: Route, s: number): { x: number; z: number; h: number } {
  const c = Math.max(0, Math.min(r.length, s));
  let i = 1;
  while (i < r.cum.length - 1 && r.cum[i] < c) i++;
  const [x0, z0] = r.pts[i - 1], [x1, z1] = r.pts[i];
  const seg = r.cum[i] - r.cum[i - 1] || 1;
  const t = (c - r.cum[i - 1]) / seg;
  return { x: x0 + (x1 - x0) * t, z: z0 + (z1 - z0) * t, h: Math.atan2(x1 - x0, z1 - z0) };
}

/** s del punto de la ruta más cercano a (x,z), buscando en [from,to]. */
export function nearestS(r: Route, x: number, z: number, from = 0, to = r.length): number {
  let best = from, bd = Infinity;
  for (let s = Math.max(0, from); s <= Math.min(r.length, to); s += 0.5) {
    const p = at(r, s), d = Math.hypot(p.x - x, p.z - z);
    if (d < bd) { bd = d; best = s; }
  }
  return best;
}

export function distTo(r: Route, x: number, z: number, from: number, to: number): number {
  const p = at(r, nearestS(r, x, z, from, to));
  return Math.hypot(p.x - x, p.z - z);
}
