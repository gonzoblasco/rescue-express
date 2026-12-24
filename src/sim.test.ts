import { describe, expect, it } from "vitest";
import { DROPS, ROUTES } from "./level";
import { at, nearestS } from "./route";
import { newSim, step, type Input, type Sim } from "./sim";
import type { RouteId } from "./level";

function bot(s: Sim, id: RouteId): Input {
  const r = ROUTES[id];
  const here = nearestS(r, s.truck.x, s.truck.z, Math.max(0, 0), r.length);
  const tgt = at(r, Math.min(r.length, here + 9));
  let d = Math.atan2(tgt.x - s.truck.x, tgt.z - s.truck.z) - s.truck.h;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  return { steer: Math.max(-1, Math.min(1, -d * 2)), throttle: 1, boost: false };
}
function play(id: RouteId | "idle", secs = 60): Sim {
  const s = newSim();
  for (let i = 0; i < secs * 60 && s.status === "run"; i++) {
    step(s, id === "idle" ? { steer: 0, throttle: 0, boost: false } : bot(s, id), 1 / 60);
  }
  return s;
}

describe("rutas", () => {
  it("el atajo es ~12% más corto que el camino largo", () => {
    const f = 1 - ROUTES.short.length / ROUTES.long.length;
    expect(f).toBeGreaterThan(0.08);
    expect(f).toBeLessThan(0.16);
  });
});
describe("partida", () => {
  it("quedarse quieto pierde", () => { expect(play("idle").status).toBe("lost"); });
  it("se puede ganar por el camino largo y el tren lo sigue", () => {
    const s = play("long"); expect(s.status).toBe("won"); expect(s.route).toBe("long");
  });
  it("se puede ganar por el atajo y el tren lo sigue", () => {
    const s = play("short"); expect(s.status).toBe("won"); expect(s.route).toBe("short");
  });
  it("una partida limpia paga más por el atajo; el largo junta los dos botines", () => {
    const l = play("long"), c = play("short");
    expect(c.score).toBe(2 * 100 + 4 * 150);          // 800: 2 comunes + 4 del atajo x1.5
    expect(l.score).toBe(4 * 100 + 2 * 100);          // 600: 4 obstáculos + 2 botines
    expect(c.score).toBeGreaterThan(l.score);         // la regla: arriesgar tiene que pagar
    expect(l.taken.D1 && l.taken.D2).toBe(true);
    expect(c.taken.D1).toBeFalsy();
  });
  it("agarrar un botín recarga el turbo", () => {
    const s = newSim(); s.route = "long"; s.truck.boost = 10;
    s.truck.x = DROPS[0].x; s.truck.z = DROPS[0].z;
    step(s, { steer: 0, throttle: 0, boost: false }, 1 / 60);
    expect(s.taken.D1).toBe(true); expect(s.truck.boost).toBe(100);
  });
  it("sin elegir, el tren toma el camino largo", () => {
    const s = newSim(); Object.keys(s.standing).forEach(k => (s.standing[k] = false));
    for (let i = 0; i < 60 * 12 && s.route === null; i++) step(s, { steer: 0, throttle: 0, boost: false }, 1 / 60);
    expect(s.route).toBe("long");
  });
});
