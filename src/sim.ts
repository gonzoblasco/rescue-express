import { at, distTo } from "./route";
import { DROPS, OBSTACLES, ROUTES, TUNING, branchRange, obstacleS, type RouteId } from "./level";

export interface Input { steer: number; throttle: number; boost: boolean } // steer +1 = derecha

export interface Sim {
  t: number;
  truck: { x: number; z: number; h: number; v: number; boost: number };
  trainS: number;
  route: RouteId | null;       // camino elegido (null hasta decidir)
  forkNote: string;            // por qué se eligió
  standing: Record<string, boolean>;
  taken: Record<string, boolean>;
  score: number;
  status: "run" | "won" | "lost";
  lostBy: string | null;
}

export function newSim(): Sim {
  const p = at(ROUTES.long, 12);
  const standing: Record<string, boolean> = {};
  OBSTACLES.forEach(o => (standing[o.id] = true));
  return {
    t: 0, truck: { x: p.x, z: p.z, h: p.h, v: 0, boost: 100 },
    trainS: 0, route: null, forkNote: "", standing, taken: {}, score: 0, status: "run", lostBy: null,
  };
}

function updateTruck(s: Sim, inp: Input, dt: number) {
  const tr = s.truck;
  const boosting = inp.boost && tr.boost > 0 && inp.throttle > 0;
  tr.boost = Math.max(0, Math.min(100, tr.boost + (boosting ? -40 : 15) * dt));
  const maxV = boosting ? TUNING.truckBoostMax : TUNING.truckMax;
  if (inp.throttle !== 0) tr.v += inp.throttle * (boosting ? 30 : 18) * dt;
  else tr.v *= 1 - Math.min(1, 2 * dt);
  if (tr.v > maxV) tr.v = Math.max(maxV, tr.v - 30 * dt);
  tr.v = Math.max(-5, tr.v);
  tr.h -= inp.steer * 1.8 * dt * Math.max(-1, Math.min(1, tr.v / 8));
  tr.x += Math.sin(tr.h) * tr.v * dt;
  tr.z += Math.cos(tr.h) * tr.v * dt;
}

function updateFork(s: Sim) {
  if (s.route) return;
  const tr = s.truck;
  const [a, b] = branchRange("short"), [c, d] = branchRange("long");
  const dShort = distTo(ROUTES.short, tr.x, tr.z, a, b);
  const dLong = distTo(ROUTES.long, tr.x, tr.z, c, d);
  if (dShort < TUNING.commitNear && dLong > TUNING.commitFar) { s.route = "short"; s.forkNote = "Atajo: el tren te sigue"; }
  else if (dLong < TUNING.commitNear && dShort > TUNING.commitFar) { s.route = "long"; s.forkNote = "Camino largo: el tren te sigue"; }
  else if (s.trainS + 3 >= TUNING.forkS) { s.route = "long"; s.forkNote = "Sin elegir: camino largo"; }
}

export function step(s: Sim, inp: Input, dt: number) {
  if (s.status !== "run") return;
  s.t += dt;
  updateTruck(s, inp, dt);
  updateFork(s);

  const rid: RouteId = s.route ?? "long";
  const tr = s.truck;

  for (const o of OBSTACLES) {
    if (!s.standing[o.id]) continue;
    if (s.route && !o.routes.includes(s.route)) continue;
    if (Math.hypot(o.x - tr.x, o.z - tr.z) < TUNING.smashRadius) {
      s.standing[o.id] = false;
      s.score += TUNING.obstaclePoints * o.mult;
    }
  }
  for (const d of DROPS) {
    if (s.taken[d.id]) continue;
    if (Math.hypot(d.x - tr.x, d.z - tr.z) < TUNING.dropRadius) {
      s.taken[d.id] = true;
      s.score += TUNING.dropPoints;
      tr.boost = Math.min(100, tr.boost + TUNING.dropBoost);
    }
  }

  if (s.t >= TUNING.departureHold) s.trainS += TUNING.trainSpeed * dt;

  // Perder: la cabeza del tren llega a un obstáculo de SU camino que sigue en pie.
  for (const o of OBSTACLES) {
    if (!s.standing[o.id] || !o.routes.includes(rid)) continue;
    if (s.route === null && s.trainS + 3 < TUNING.forkS) {
      // antes de decidir sólo cuentan los obstáculos del tramo común
      if (!(o.routes.length === 2 && obstacleS(o, "long") <= TUNING.forkS)) continue;
    }
    if (obstacleS(o, rid) <= s.trainS + 3) { s.status = "lost"; s.lostBy = o.id; return; }
  }
  if (s.trainS >= ROUTES[rid].length - 1) s.status = "won";
}
