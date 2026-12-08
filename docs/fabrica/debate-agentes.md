# Acta

## Ronda 1 (resumen de cada informe)
### Arquitectura
- §15 sin etapa de migración ni de mecánicas. Orden propuesto: migrar sin cambiar conducta; mecánicas en greybox de a una; escala; un cuarto Blender; resto; menús; QA. LEVELS como datos puros separados de las mallas.
- Separar invariantes de conducta de invariantes de escena (props de Blender invalidan 11/11 y ~738 meshes). Miniaturas después de los cuartos.
- Cerrar antes formato de fork, contrato y guardado.
### Abogado del diablo
- Nada prueba que divierta: probar en gris un rescate y un ramal con cinco personas.
- Seis cuartos Blender pueden comerse el proyecto: medir uno entero.
- Recortar weakpoint, menús 3D, rastros de la noche anterior y L5-L6; salir con tres cuartos.
### Rendimiento
- Viabilidad sin medir. Cargar un cuarto por vez. Hasta ~2200 draw calls (estimación). Outline solo en lo jugable.
- Presupuestos de partida a validar: 60 FPS, <=500 draw calls, <=300k triángulos, <=8 MB por cuarto, primera partida <=5 s. Headless no sirve para medir FPS.
### Diseño de juego
- Medallas no cierran: dos objetivos fijos e independientes por nivel.
- Ramales: si el tren toma el atajo, es opción dominada.
- Rescates y weakpoint incalculables sin cifras; ¿cómo alcanza la bola al tren si el camión va adelante?
- La bola parece siempre mejor que ramar (+25 %, sin reventado). Prototipo gris antes de Blender.

## Ronda 2 (resumen de cada informe)
### Abogado del diablo
- Nadie había dicho qué resultado frena algo. Dos pruebas separadas: diversión (gris) y costo (un cuarto Blender, horas anotadas).
- Prueba: L3 en gris sobre el build, un ramal y un rescate, 5 personas ajenas, 2 partidas cada una. Freno: si menos de 3 reintentan solas, o menos de 3 cambian de ruta/rescate explicando por qué, no se modela; rediseñar y repetir una vez; segundo fallo, parar.
- Voto: gris → cuarto Blender → migración → mecánicas → cuartos → menús/QA. Weakpoint fuera de v1; L5-L6 diferidos (si no se mueve el final, queda L6 y cae L5).
### Rendimiento
- Sonda: Kitchen completo, horas y métricas en navegador con GPU. Presupuestos a validar: p95 <=16,7 ms, <=500 draw calls, <=300k triángulos, <=8 MB, primera partida <=5 s. Tope de horas previo; una ronda de optimización.
- Voto: migrar → sonda y gris en paralelo → escala → mecánicas → cuartos → menús → QA. No recortar ahora.
### Arquitectura
- Migración mínima (game/ y physics/) antes del gris, con plazo; si no cierra, gris donde está.
- 500 draw calls puede ser incompatible con ~738 meshes con outline (supuesto): no fijar hasta medir. Re-basar invariantes de escena.
- Voto: definiciones → migración mínima → gris (5 personas) → cuarto L1 → L2-L3 → L4-L6 → identidad → QA. No borrar weakpoint ni L5-L6; condicionarlos.
### Diseño de juego
- Victoria: el tren llega al final de la ruta elegida. Ramal: elige el camión, el tren lo sigue; sin elección, el largo. Atajo 12 % más corto, 2 obstáculos extra, sin drops, derribos x1,5; desvío largo con 2 drops.
- Rescate: frenar 1,5 s. Bronce = clear sin piso. Dos objetivos A y B. Ramar roadblock: instantáneo, recarga resorte; bola: 0,8 s de carga a media velocidad.
- Voto: reglas → gris → migrar → T2-T3 → cuarto Blender → resto. Aplazar weakpoint; no recortar L5-L6.
