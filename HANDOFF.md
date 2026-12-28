# HANDOFF · Rescue Express
Última actualización: 28/12/2026 (Argentina)

**Proyecto guardado y pausado.** Todo lo necesario para retomar está en este repo.

## Estado actual
- Prototipo gris de un nivel (Three.js, TypeScript, Vite): camión, tren, una bifurcación, ganar, perder y reiniciar.
- El [PR 1](https://github.com/gonzoblasco/rescue-express/pull/1) está fusionado: una partida limpia da 800 puntos por el atajo y 600 por el largo.
- Pasan las 7 pruebas y compila. Lo jugado en el navegador para verificar fue con bots.

## Cómo retomar
`git clone https://github.com/gonzoblasco/rescue-express && cd rescue-express && npm ci && npm run dev`, y abrir `http://127.0.0.1:8765/`. Sin instalar nada: `docs/archivo-proyecto/prototipo-gris.html`.

Leer: este archivo, `docs/archivo-proyecto/notas.md`, `MEMORY.md` y `docs/gdd-v2.1.md`.

## Pendientes abiertos
1. **Tramo corto con gráficos.** Próximo paso: proponerle a Gonzalo opciones de estética para camión, tren y escenario, construir un tramo y medir peso, carga y fps.
2. **Dificultad y atajo.** Próximo paso: después del tramo con gráficos, jugar los dos caminos; si el atajo se elige siempre, subirle el riesgo.
3. **Prueba con 3 personas.** Espera a que el juego tenga aspecto de juego.
4. **Sin hacer del GDD:** rescates, contratos, medallas y escenarios propios en Blender.

## Por confirmar
- Si GitHub Pages sigue activado y desde qué rama publica. El código fuente de `main` no se juega servido tal cual: haría falta publicar el build.
- La comparación con el juego del otro agente (OpenClaw con GLM): si sigue en pie y si recibió el GDD v2.1.

## Historial de sesiones
- 28/12/2026: documentos y notas archivados en `docs/archivo-proyecto/`, agregado `npm run build:single`, proyecto pausado.
- 25/12/2026: PR 1 fusionado; se descarta por ahora la prueba con 3 personas.
- 24/12/2026: puntos del atajo corregidos, PR 1 abierto, repo público confirmado.
- 18/12/2026: repo local conectado con GitHub.
- 14/12/2026: base nueva desde cero.

## Resumen de cierre (28/12/2026)
- **Qué se hizo en total:** se separó el juego de Convoy Breaker, se escribió una base nueva, se armó un nivel gris con bifurcación y se corrigieron los puntos para que el atajo pague más.
- **Dónde quedó:** jugable, pero sin gráficos. Todavía no hay evidencia de que elegir camino divierta.
- **Ojo:** lo que haya sin subir en la copia local (`~/lab/rescue-express`) no está acá.
