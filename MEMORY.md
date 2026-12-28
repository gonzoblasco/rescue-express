# MEMORY · Rescue Express

## Resumen
Juego web 3D de demolición a contrarreloj: el camión despeja la vía antes de que llegue el tren. Contrato de diseño: `docs/gdd-v2.1.md`.

## Stack
Three.js, TypeScript, Vite y Vitest. `src/route.ts` y `src/sim.ts` son reglas puras, `src/level.ts` tiene los datos y valores, y `src/main.ts` dibuja.

## Decisiones vigentes
- **Código desde cero**, para no heredar las decisiones ni los errores de Convoy Breaker.
- **El camión elige el camino y el tren lo sigue**; sin elección, va por el largo. Si no, el atajo no sería una decisión real.
- **Ahora un tramo con gráficos** (25/12/2026, reemplaza a "primero gris"): con solo bloques nadie puede juzgar si divierte. Después dificultad, luego el resto.
- **Repo público**: no hay nada que ocultar.

- **Los cambios de diseño los decide Gonzalo**; se le presentan opciones y una recomendación.

## Convenciones
- Los valores sin probar con personas se marcan `[ESTIMADO]`.
- El servidor local usa el puerto 8765.
- Al informar, separar lo probado por bots de lo jugado por personas.
- Reglas y notas completas: `docs/archivo-proyecto/notas.md`.

## Trampas conocidas
- El puerto 8734 es de Convoy Breaker: abrirlo muestra el otro juego.
- Las rutas del GDD §6.j "ya existentes" no funcionaban como juego en la base heredada.
- Vitest no mostró los `console.log` de una simulación que pasó: conviene escribir el resultado a un archivo.
