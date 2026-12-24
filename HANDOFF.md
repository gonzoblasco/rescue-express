# HANDOFF · Rescue Express
Última actualización: 24/12/2026 11:22 (Argentina)

## Estado actual
- Prototipo gris de un nivel (Three.js, TypeScript, Vite): camión, tren, una bifurcación, ganar, perder y reiniciar.
- En la rama `claude/puntos-atajo` ([PR 1](https://github.com/gonzoblasco/rescue-express/pull/1), en borrador), una partida limpia da 800 puntos por el atajo y 600 por el largo. `main` sigue en `d112049`, con 800 y 900.
- Pasan las 7 pruebas y un bot ganó por los dos caminos en el navegador. Ninguna persona jugó esta versión todavía.

## Pendientes abiertos
1. **Jugar los dos caminos.** Próximo paso: Gonzalo juega unas 3 veces cada uno y cuenta cuál elegiría la cuarta vez, y por qué.
   `cd ~/lab/rescue-express && git fetch && git switch claude/puntos-atajo && npm install && npm run dev`, y abrir `http://127.0.0.1:8765/`.
2. **Decidir sobre el PR 1.** Próximo paso: según el punto 1, fusionarlo o ajustar los valores.
3. **Riesgo del atajo sin demostrar.** Próximo paso: si se lo elige siempre, hacerlo más difícil en vez de bajarle los puntos.
4. **Prueba con 3 personas** (GDD §15). Próximo paso: hacerla cuando se cierre el punto 2.
5. **Sin hacer del GDD:** rescates, contratos, medallas y escenarios propios en Blender. Van después de validar el prototipo gris.

## Por confirmar
- Desde qué rama publica GitHub Pages. Está activado; si es `main`, fusionar actualiza la página.
- La comparación con el juego del otro agente (OpenClaw con GLM): si sigue en pie y si recibió el GDD v2.1.

## Historial de sesiones
- 24/12/2026: puntos del atajo corregidos, PR 1 abierto, repo público confirmado.
- 18/12/2026: repo local conectado con GitHub.
- 14/12/2026: base nueva desde cero.
