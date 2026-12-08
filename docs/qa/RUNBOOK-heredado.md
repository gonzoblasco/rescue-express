# QA completo Convoy Breaker — runbook (turnos 121-130 line)

Corre sobre UN build (game-turn-NNN.html). NODE_PATH=projects/preflight/node_modules
(Playwright). Servir por http://127.0.0.1:8733 (file:// bloqueado).

## Compuertas (en orden, cada una con evidencia cruda)
1. **Estático de dictados** — grep de cada valor prometido en los últimos turnos:
   relocate (relocateEndingProps, __endingRelocateDetail), outline (progOutline,
   __outlineCount/__outlinePx), hull (hullReflect si aplica), exposure 0.9 (cuando
   aplique el 130), camera 11.5/6.2/50/15/1.6, sunDir [-8,-10,-6].
2. **Humo 6 niveles** — los 6 niveles arrancan sin pageerror/NaN (0 errores por nivel).
3. **Puertas** — pausa congela (timers/enemigos/física/música); victoria lleva a
   resultados con medalla; derrota ofrece reintento.
4. **Esc** — en juego pausa y reanuda; en menús vuelve una pantalla; en pausa nada avanza.
5. **Dos tamaños** — 1280x720 y 700x360: HUD sin solapes, teachHint legible,
   controles claros, sin errores.
6. **Menús** — INTRO, MAIN_MENU, HOW_TO_PLAY, SETTINGS, LEVEL_SELECT: render,
   sin cubrimientos, navegación completa.
7. **Fuentes** — html-gate.js --no-font-files sin fallas.
8. **Audio sweep** — 15 s de juego: 0 pageerror (gate del turno 119; el AudioParam
   finito no puede volver).
9. **Relocación 126** — ending: __endingRelocated>0, __endingRelocateError null,
   dist mínima ojo-superficie >= 6 m, restauración al menú.
10. **Outline 128** — __outlineCount>400, __outlinePx≈2.5, rims en camión/vagón/
    obstáculo/mueble (capturas con zoom), exclusiones limpias.
11. **Hull 129** — sweep intro (con swing) + ending: distancias >= radio de casco
    por pieza y por frame; shots del momento de demolición.
12. **Exposición 130** — exposure 0.9 y nada más movido; A/B de luma congelado.
13. **Regresión visual** — capturas de los inicios de los 6 niveles; diff de píxeles
    solo donde los prompts tocaron.

## Roles (subagentes)
- A (run): ejecuta compuertas 1-13 sobre el build, pega salida cruda por compuerta,
  NO interpreta.
- B (critic): revisa evidencia contra este runbook; hallazgos con compuerta+valor+esperado.
- Auditor: veredicto final PASS/FAIL por compuerta; lo que no se corrió se declara
  "sin correr", jamás como verde.
- Lo visual de "mirada" (composición, look) lo evalúa el owner en el preview;
  las compuertas miden, no opinan.
