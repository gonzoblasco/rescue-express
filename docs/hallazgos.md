# Hallazgos sobre la base heredada (convoy-breaker 44933f3)

- 2026-12-08 · Ramales: las rutas de `branches` en `LEVELS` no empalman con la vía principal
  (huecos de 36 a 134 m en L2–L6) y las piezas se ocultan en interiores. El GDD §6.j los da
  por existentes: como juego, no existen.
- 2026-12-08 · L2: los drops de esos ramales aparecían apilados sobre un mismo punto de la vía.
- 2026-12-08 · L2: el cartel "TRAIN CLOSING!" queda tapado por la ayuda del boost.

## Prototipo gris (T-G), paso 1
- L2 tiene un atajo real (sale en s=200, vuelve en s=342; 93 m contra 142 m). El tren sigue
  la elección del camión; sin elección va por el largo.
- Los cinco obstáculos del tramo largo se corrieron a s=222, 242, 262, 281 y 300.
- Pendiente: el atajo todavía no cobra precio (paso 2); el minimapa no lo muestra.
- El GDD §6.j pide atajo 10–15 % más corto; este tramo es 35 % más corto.
