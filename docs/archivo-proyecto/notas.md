# Notas del proyecto

## Reglas
- Rescue Express es un juego nuevo, no una mejora de Convoy Breaker. No reutilizar su código, niveles ni gráficos. Convoy Breaker es solo referencia de lectura.
- Las reglas del juego salen del GDD v2.1 (`docs/gdd-v2.1.md`). Lo marcado `[ESTIMADO]` se ajusta jugando.
- El plan de migrar el código viejo quedó descartado, aunque el GDD todavía lo mencione.
- Stack: Three.js, TypeScript y Vite.
- Orden de trabajo (reemplaza al del GDD §15):
  1. Un tramo corto con gráficos de verdad (camión, tren y escenario), midiendo peso, carga y fps.
  2. Ajustar la dificultad jugando.
  3. El resto.
- La prueba con 3 personas espera a que el juego tenga aspecto de juego.
- Los cambios de diseño los decide Gonzalo: presentar opciones, una recomendación y el porqué.
- Al informar, separar lo probado por bots o tests de lo que jugó una persona.
- Antes de pasar una dirección local, comprobar que muestre Rescue Express y no Convoy Breaker.

## Decisiones de Gonzalo
| Fecha | Decisión |
|---|---|
| 23/12/2026 | Aprobó las reglas del proyecto. Sin tareas programadas. |
| 24/12/2026 | El repo es público: no hay nada que ocultar. |
| 24/12/2026 | Pausa para seguir con otro proyecto. |
| 25/12/2026 | Fusionó el PR 1 (puntos del atajo). |
| 25/12/2026 | Sin prueba con 3 personas por ahora: el juego está muy crudo, "una seguidilla de bloques". No volver a pedirla hasta que parezca un juego. |
| 28/12/2026 | Guardar y cerrar el proyecto antes de borrar el espacio de trabajo. |

## Forma de trabajo
- Responder en español rioplatense y explicar el porqué.
- Cerrar cada respuesta con fecha y hora de Argentina.
- "Directo" significa avanzar sin preguntar y aclarar qué se supuso.

## Estado del prototipo
- Un nivel gris: camión, tren, una bifurcación, ganar, perder y reiniciar.
- Partida limpia: 800 puntos por el atajo y 600 por el largo (botín: 100 puntos y turbo lleno). Valores elegidos por Claude, `[ESTIMADO]`.
- Probado por tests y bots. No hay registro de qué camino preferiría una persona: esa pregunta quedó abierta.
- El bot no mostró que el atajo sea claramente más difícil (`docs/hallazgos.md`). Si las personas eligen casi siempre el atajo, subirle el riesgo, no bajarle los puntos.

## Cosas útiles al programar
- Vitest 5 no mostró los `console.log` de una simulación larga que pasó: escribir el resultado a un archivo.
- El puerto 8765 es el de este juego; el 8734 era el de Convoy Breaker.

## Enlace jugable
<https://claude.ai/artifact/B3HYqzWZnkDGW1Lp23yCEC>. Puede no sobrevivir al borrado del espacio de trabajo. Para regenerarlo desde el repo:

```
npm ci
npm run build:single   # deja dist/rescue-express.html
```

Ese archivo se abre con doble clic o se publica donde se quiera. `prototipo-gris.html`, en esta carpeta, es la copia de la versión publicada.
