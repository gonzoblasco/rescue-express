import * as THREE from "three";
import { at } from "./route";
import { DROPS, OBSTACLES, ROUTES, TUNING, type RouteId } from "./level";
import { newSim, step, type Sim } from "./sim";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2b2e33);
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 500);
scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1.1));
const sun = new THREE.DirectionalLight(0xffffff, 1.2); sun.position.set(30, 60, -20); scene.add(sun);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x4a4e55 }));
ground.rotation.x = -Math.PI / 2; scene.add(ground);
scene.add(new THREE.GridHelper(400, 80, 0x666a72, 0x5a5e66));

// Vías: camino largo en claro, atajo en gris oscuro (el atajo es "la vía gris").
function drawRoute(id: RouteId, color: number) {
  const r = ROUTES[id];
  for (let s = 0; s < r.length; s += 2) {
    const p = at(r, s);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 0.8), new THREE.MeshStandardMaterial({ color }));
    tie.position.set(p.x, 0.06, p.z); tie.rotation.y = p.h; scene.add(tie);
  }
}
drawRoute("long", 0x9aa0a8);
drawRoute("short", 0x2a2c30);

// Marcador de bifurcación
const forkP = at(ROUTES.long, TUNING.forkS);
const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 5), new THREE.MeshStandardMaterial({ color: 0xffd23f }));
pole.position.set(forkP.x, 2.5, forkP.z); scene.add(pole);

const obMesh: Record<string, THREE.Mesh> = {};
for (const o of OBSTACLES) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.4, 2.4), new THREE.MeshStandardMaterial({ color: o.routes.length === 1 && o.routes[0] === "short" ? 0xd9783a : 0xd94a3a }));
  m.position.set(o.x, 1.2, o.z); scene.add(m); obMesh[o.id] = m;
}
const dropMesh: Record<string, THREE.Mesh> = {};
for (const d of DROPS) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0x665000 }));
  m.position.set(d.x, 1.2, d.z); scene.add(m); dropMesh[d.id] = m;
}

const truck = new THREE.Group();
const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 4), new THREE.MeshStandardMaterial({ color: 0x3aa0d9 }));
body.position.y = 1; truck.add(body);
const cab = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 1.6), new THREE.MeshStandardMaterial({ color: 0xe8e8e8 }));
cab.position.set(0, 2, 0.8); truck.add(cab);
scene.add(truck);

const cars: THREE.Mesh[] = [];
for (let i = 0; i < 4; i++) {
  const c = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2, 4), new THREE.MeshStandardMaterial({ color: i === 0 ? 0xd9a23a : 0x6fa86f }));
  scene.add(c); cars.push(c);
}

let sim: Sim = newSim();
(window as any).__sim = () => sim; // para pruebas

const keys = new Set<string>();
addEventListener("keydown", e => {
  keys.add(e.code);
  if (e.code === "KeyR") sim = newSim();
  if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
});
addEventListener("keyup", e => keys.delete(e.code));
addEventListener("resize", () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
});

const hud = document.getElementById("hud")!, msg = document.getElementById("msg")!;
let last = performance.now();
function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const k = (c: string) => keys.has(c);
  step(sim, {
    steer: (k("ArrowRight") || k("KeyD") ? 1 : 0) - (k("ArrowLeft") || k("KeyA") ? 1 : 0),
    throttle: (k("ArrowUp") || k("KeyW") ? 1 : 0) - (k("ArrowDown") || k("KeyS") ? 1 : 0),
    boost: k("Space"),
  }, dt);

  const t = sim.truck;
  truck.position.set(t.x, 0, t.z); truck.rotation.y = t.h;
  const fx = Math.sin(t.h), fz = Math.cos(t.h);
  camera.position.set(t.x - fx * 13, 8, t.z - fz * 13);
  camera.lookAt(t.x + fx * 6, 1, t.z + fz * 6);

  const rid: RouteId = sim.route ?? "long";
  cars.forEach((c, i) => {
    const p = at(ROUTES[rid], sim.trainS - i * 4.6);
    c.position.set(p.x, 1.1, p.z); c.rotation.y = p.h;
  });
  for (const o of OBSTACLES) obMesh[o.id].visible = sim.standing[o.id];
  for (const d of DROPS) dropMesh[d.id].visible = !sim.taken[d.id];

  hud.textContent = `Puntos ${sim.score}   ·   Turbo ${Math.round(t.boost)}%\n` +
    (sim.route ? sim.forkNote : "Elegí: la vía clara es larga (recarga turbo), la oscura es el atajo (más puntos)");
  hud.style.whiteSpace = "pre-line";
  msg.textContent = sim.status === "won" ? `¡El tren llegó!\n${sim.score} puntos · R para reintentar`
    : sim.status === "lost" ? "El tren chocó con un obstáculo\nR para reintentar" : "";
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
