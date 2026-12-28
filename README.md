# Rescue Express

Juego web 3D de demolición a contrarreloj. Contrato de diseño: `docs/gdd-v2.1.md`.

Para retomar: `HANDOFF.md`. Notas y documentos archivados: `docs/archivo-proyecto/`.

## Correr
```
npm install
npm run dev      # http://127.0.0.1:8765/  (el 8734 lo usa el otro repo)
npm test         # reglas del juego, sin pantalla
npm run build
npm run build:single   # un solo HTML en dist/rescue-express.html
```
Código nuevo (Three.js + TypeScript + Vite). `src/route.ts` y `src/sim.ts` son reglas puras y se prueban sin gráficos; `src/main.ts` solo dibuja.
El juego se escribió desde cero. El código heredado de Convoy Breaker se quitó y sigue en el historial de git (commit 89587c5).
