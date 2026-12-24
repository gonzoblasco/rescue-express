import { at, makeRoute, nearestS, type Route, type V2 } from "./route";

export type RouteId = "long" | "short";

export interface ObstacleDef { id: string; x: number; z: number; routes: RouteId[]; mult: number }
export interface DropDef { id: string; x: number; z: number; routes: RouteId[] }

export const TUNING = {
  trainSpeed: 10,        // m/s [ESTIMADO, ajustar jugando]
  departureHold: 2.5,    // s antes de que el tren arranque
  truckMax: 14, truckBoostMax: 24,
  smashRadius: 2.4, dropRadius: 2.2,
  obstaclePoints: 100, shortcutMult: 1.5,
  dropPoints: 100, dropBoost: 100, // el botín paga sobre todo en turbo, no en puntos (GDD §6.g) [ESTIMADO]
  forkS: 40,
  commitNear: 4, commitFar: 6,
};

const PRE: V2[] = [[0, 0], [0, 40]];
const POST: V2[] = [[0, 110], [0, 150]];
const LONG_BRANCH: V2[] = [[30, 60], [30, 90]];
const SHORT_BRANCH: V2[] = [[-14, 60], [-14, 90]];

export const ROUTES: Record<RouteId, Route> = {
  long: makeRoute([...PRE, ...LONG_BRANCH, ...POST]),
  short: makeRoute([...PRE, ...SHORT_BRANCH, ...POST]),
};

/** Tramo interior de cada rama (lejos de la bifurcación y del reencuentro) para decidir el camino. */
export function branchRange(id: RouteId): [number, number] {
  const r = ROUTES[id];
  const joinS = r.length - 40; // POST mide 40 m
  return [TUNING.forkS + 6, joinS - 6];
}

function on(id: RouteId, s: number): { x: number; z: number } { const p = at(ROUTES[id], s); return { x: p.x, z: p.z }; }

export const OBSTACLES: ObstacleDef[] = [
  { id: "pre", ...on("long", 28), routes: ["long", "short"], mult: 1 },
  { id: "L1", ...on("long", 75), routes: ["long"], mult: 1 },
  { id: "L2", ...on("long", 108), routes: ["long"], mult: 1 },
  { id: "S1", ...on("short", 58), routes: ["short"], mult: TUNING.shortcutMult },
  { id: "S2", ...on("short", 68), routes: ["short"], mult: TUNING.shortcutMult },
  { id: "S3", ...on("short", 82), routes: ["short"], mult: TUNING.shortcutMult },
  { id: "S4", ...on("short", 96), routes: ["short"], mult: TUNING.shortcutMult },
  { id: "post", x: 0, z: 128, routes: ["long", "short"], mult: 1 },
];

export const DROPS: DropDef[] = [
  { id: "D1", ...on("long", 90), routes: ["long"] },
  { id: "D2", ...on("long", 122), routes: ["long"] },
];

export function obstacleS(o: ObstacleDef, id: RouteId): number {
  return nearestS(ROUTES[id], o.x, o.z);
}
