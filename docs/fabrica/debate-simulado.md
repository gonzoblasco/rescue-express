# La Fábrica — Rescue Express, GDD v2 (2026-12-08)

Modo: **simulado** (un solo Claude interpreta los roles; no son opiniones independientes). 5 rondas, 75 intervenciones.
Evidencia leída: GDD v2, ficha de ítems, historial del proyecto. **No se vio el build, el RUNBOOK ni PLAN-131-138**: las cifras "medidas" del GDD se citan, no se verificaron.

## Ronda 1 — Diagnóstico (15)
1. Dirección: la fusión C+B tiene una idea clara: el precio vive en la ruta, no en el marcador.
2. Producción: §15 va de T2 a T8 y no hay etapa para rescates, contratos, ramales con precio, weakpoint ni medallas.
3. Producto: lo nuevo y diferencial es justo lo que no está planificado.
4. Diseño de juego: no está definido si en un ramal va solo el camión o también el tren.
5. Narrativa: §2.5, §4.10 y L6 revelan el paquete; §16.1 dice que nunca se muestra.
6. Datos: faltan cifras para frenado del weakpoint, valor y costo del rescate, piso de bronce, tanque, strain y radio de carga.
7. UX: L3 introduce widewall, surges, rescate y contrato a la vez, y L1/L2 ya tienen contrato.
8. UI: el HUD de §8 suma siete lecturas simultáneas; no hay jerarquía declarada entre ellas.
9. Accesibilidad: caución, peligro y surge necesitan un canal además del color y el audio.
10. Arquitectura: §13 exige migrar a multi-archivo y ninguna etapa del roadmap lo hace.
11. Programación: §4.7 gana cuando el tren llega al final; §6.d gana al limpiar todos los obstáculos. Son dos condiciones.
12. Rendimiento: seis cuartos en Blender no tienen presupuesto de peso, triángulos, draw calls ni fps.
13. QA: la ficha subida es de un GDD anterior (§16 abierta) y no cubre los niveles ni el roadmap.
14. Seguridad y legal: la lista de licencias de §14.3 también tiene que aplicarse al modelo que use Draw Things.
15. Marketing: "Rescue Express" suena a juguete; una búsqueda rápida mostró juguetes con nombres parecidos y no es un chequeo de marca.

## Ronda 2 — Propuestas (15)
16. Dirección: escribir GDD v2.1 antes de tocar código.
17. Producción: agregar T-0 (contradicciones), T-M (migración) y T-E (economía B).
18. Producto: un corte vertical en un cuarto con ramal, rescate, contrato y medalla.
19. Diseño de juego: el tren sigue su vía; el ramal es solo del camión y cambia qué obstáculos y drops encuentra y cuándo vuelve.
20. Narrativa: ganar §16.1; el final muestra el efecto del paquete, no el paquete.
21. Datos: tabla de parámetros por nivel en `LEVELS`, con valor inicial y marca "estimado".
22. UX: una regla nueva por nivel; contrato desde L1 como interfaz, sin contarlo como regla.
23. UI: presión del tren en primer nivel; recursos en segundo; contrato colapsado tras unos segundos.
24. Accesibilidad: icono y forma distintos para cada nivel de alerta.
25. Arquitectura: migrar primero, sin cambiar conducta, con la línea de regresión de §13.
26. Programación: contratos como predicados sobre eventos de partida (stall, cadena, rescate, ramal, weakpoint).
27. Rendimiento: un cuarto de prueba en Blender y medir antes de fijar presupuesto.
28. QA: ficha regenerada con filas manuales para §3, §9 y §15.
29. Seguridad y legal: registrar en ASSETS.md también modelo y versión usados para generar.
30. Marketing: el gancho para quien mira es el cuarto arrasado en resultados.

## Ronda 3 — Choque (20)
31. Abogado del diablo, a Dirección: otro documento no es un juego; GDD v2.1 debe caber en una sesión.
32. Dirección, a Abogado: aceptado; solo cierra contradicciones, no reescribe.
33. Abogado, a Producto: nadie probó que la economía B divierta; todo el arte puede terminar decorando algo aburrido.
34. Producto, a Abogado: por eso el corte vertical va antes que los cuartos.
35. Rendimiento, a §16.5: seis cuartos en Blender pueden romper la carga web.
36. Narrativa, a Rendimiento: sin cuartos ricos "la casa registra tu paso" pierde fuerza.
37. Arquitectura, a Narrativa: el registro del paso es estado de escombros, funciona con o sin Blender.
38. Programación, a Producción: T2 y T3 calibran escala, casco y cámara sobre la escena actual; cuartos importados obligan a recalibrar.
39. QA, a Programación: y el outline (~738 meshes elegidos por construcción) no incluye solo lo que venga de un GLB.
40. Diseño de juego, a Producto: el corte en L3 mezcla demasiado; conviene L2, que aísla el ramal.
41. Producto, a Diseño: L2 solo no prueba el rescate; sumar un rescate de prueba detrás de un interruptor.
42. UX, a Diseño: el contrato de L2 pide dos forks y L2 presenta el primero; además es un solo objetivo.
43. Datos, a UX: L5 mezcla dos objetivos con redacción de uno; escribir cada ficha como A y B.
44. Accesibilidad, a UI: colapsar el contrato oculta información; debe poder verse en pausa.
45. Abogado, a Diseño: "una regla nueva por nivel" es falso en L6, que es síntesis.
46. Diseño, a Abogado: la regla se corrige: L1–L5 introducen, L6 combina. L6 dice 6 clases y hay 5.
47. Seguridad, a §14: "texturas pintadas" (§16.5) choca con "texturas flat" y con que Draw Things no alimente texturas 3D.
48. Marketing, a Producción: T8 todavía dice "envío"; si el destino es propio, definir a quién y dónde.
49. Arquitectura, a Programación: migrar y agregar mecánicas a la vez hace imposible saber qué rompió qué.
50. Abogado, a QA: "0 errores en 15 s" no prueba que se pueda perder, ganar ni cumplir un contrato.

## Ronda 4 — Síntesis (15)
51. QA: acuerdo: compuertas nuevas de victoria, derrota, ramal, rescate y cada contrato.
52. Programación: acuerdo: migrar antes de las mecánicas.
53. Arquitectura: acuerdo: la migración no cambia ningún invariante.
54. Producto: acuerdo: corte vertical antes del arte masivo.
55. Diseño: abierto: quién recorre el ramal (decide el owner).
56. Narrativa: acuerdo: el paquete no se muestra; corregir §2.5, §4.10 y L6.
57. UX: acuerdo: reordenar la introducción de reglas.
58. UI: acuerdo: jerarquía del HUD se decide en el brief gráfico, antes del primer prompt.
59. Rendimiento: acuerdo: un cuarto medido antes de producir seis.
60. Datos: acuerdo: toda cifra nueva nace marcada como estimada.
61. Accesibilidad: acuerdo: alertas con forma, no solo color.
62. Seguridad: abierto: licencia del modelo de imagen (a confirmar antes de generar).
63. Marketing: abierto: dónde se publica.
64. Abogado: disenso: cuartos completos en Blender es el mayor riesgo del proyecto; que tenga un criterio de corte escrito.
65. Dirección: decisión: no empezar T2. Orden: v2.1 → migración → corte vertical → prueba de un cuarto Blender → T2/T3 sobre la escena definitiva → resto. §16.5 se mantiene como meta.

## Ronda 5 — Ejecución (10)
66. Producción: T-0 v2.1. Hecho cuando: las contradicciones tienen una sola respuesta y la ficha se regenera.
67. Arquitectura: T-M migración. Hecho cuando: misma conducta, línea de regresión de §13 en verde.
68. Programación: T-E corte vertical en L2. Hecho cuando: se puede elegir ramal, rescatar, cumplir/fallar dos objetivos y ver medalla y best.
69. Datos: registrar por partida: ramal elegido, margen frente al tren, rescate sí/no, resultado.
70. QA: Gonzalo juega el corte a mano; ningún headless reemplaza eso.
71. UX: preguntar al jugador por qué eligió ese ramal; si no sabe, el precio no se lee.
72. Rendimiento: T-B un cuarto en Blender. Hecho cuando: peso, tiempo de carga, fps y outline medidos.
73. Abogado: criterio de corte: si ese cuarto rompe el presupuesto o el outline, props clave en Blender y casco procedural.
74. Seguridad: ninguna generación de imagen entra al build sin fila en ASSETS.md.
75. Dirección: riesgos: alcance de Blender, balance (speeds 9.3–9.6 medidos sin la economía nueva), HUD saturado.
