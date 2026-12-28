| Id | Sección | Ítem del GDD | Tipo | Cifras a verificar | Estado | Evidencia | Turno |
|---|---|---|---|---|---|---|---|
| G01 | 1. Concepto | **Género:** puzzle-acción de demolición a contrarreloj (arquetipo: Blast Corps). | ? | — | | | |
| G02 | 1. Concepto | **Dimensión:** 3D, diorama isométrico-orbital con cámara sigue-carril. | ? | — | | | |
| G03 | 1. Concepto | **Destino:** juego propio. | ? | — | | | |
| G04 | 1. Concepto | Sin reglas Revelo: multi-archivo permitido, assets permitidos (con compuertas), QA local sin reloj externo, texto del juego en inglés, documentación en español. | ? | — | | | |
| G05 | 2. Premisa: la noche del rescate | **El marco es un cuento.** Una sola frase lo narra: «El Rescue Express lleva el último paquete a través de la casa, y la casa se portó mal». | ? | — | | | |
| G06 | 2. Premisa: la noche del rescate | Todo el arte, los menús, el HUD y el audio cuentan esa noche. | presentación | — | | | |
| G07 | 2. Premisa: la noche del rescate | **Cuartos = niveles.** Seis cuartos en orden: Bedroom → Playroom → Kitchen → Study → Basement → Garden. | ? | — | | | |
| G08 | 2. Premisa: la noche del rescate | Cada cuarto introduce una regla y retira una muleta (§9); nunca dos niveles con la misma tesis. | ? | 9 | | | |
| G09 | 2. Premisa: la noche del rescate | **Juguetes malportados = obstáculos.** Las cinco clases de obstáculo (§6.d) se presentan como juguetes con conducta propia; nada es "barricada abstracta". | ? | 6 | | | |
| G10 | 2. Premisa: la noche del rescate | **La casa registra tu paso.** El estado del cuarto al terminar (derribos, cascadas, tambores) es el fondo del HUD de resultados. | HUD | — | | | |
| G11 | 2. Premisa: la noche del rescate | El cuarto del nivel siguiente muestra los rastros de que algo pasó ahí la noche anterior: la progresión se lee como una sola casa, no como seis pantallas. | ? | — | | | |
| G12 | 2. Premisa: la noche del rescate | **El paquete se siembra y se revela.** Lo que viaja en el tren se insinúa en L1 (un indicio visible en el dormitorio) y se muestra en el final del Garden. | ? | — | | | |
| G13 | 2. Premisa: la noche del rescate | El paquete mismo es una decisión abierta (§16.1). | ? | 16.1 | | | |
| G14 | 2. Premisa: la noche del rescate | **Re-narrado por mecanismo:** | ? | — | | | |
| G15 | 2. Premisa: la noche del rescate | **Boost = el resorte.** Encajado en el parachoques; drena y se recarga con drops. | ? | — | | | |
| G16 | 2. Premisa: la noche del rescate | **Strain = el reventado.** Chocar mal "revienta" al camión: se para, pierde tiempo, se repara con el kit de strain. | ? | — | | | |
| G17 | 2. Premisa: la noche del rescate | **Rescates = los despertados.** Los juguetes varados fuera de la vía se despiertan y se suben al tren; silenciarlos a propósito (ignorarlos) es una opción, no una falla. | ? | — | | | |
| G18 | 4. Bucle central (checklist) | Level start: cámara presenta el cuarto, tren arranca por la vía (trazada visible), contrato del cuarto aparece arriba. | loop | — | | | |
| G19 | 4. Bucle central (checklist) | Camión arrancando adelante del tren, con margen medido por la cámara (dist 11.5, height 6.2, FOV 50, lookAhead 15). | ? | 11.5, 6.2, 50, 15 | | | |
| G20 | 4. Bucle central (checklist) | El jugador elige: ruta directa o ramal con precio; demoler el cluster junto (daño de área) o de a uno (tiempo); rescatar o no rescatar. | ? | — | | | |
| G21 | 4. Bucle central (checklist) | El tren avanza solo, con warnings a dos niveles (caución ~14 s, peligro ~6 s) y surges de velocidad (+8 % a +15 %, aviso ~2 s). | ? | 14, 6, 8, 15, 2 | | | |
| G22 | 4. Bucle central (checklist) | El jugador administra tres recursos: resorte (boost), reventado (strain), cargas de demolición. | ? | — | | | |
| G23 | 4. Bucle central (checklist) | Oculares de riesgo: tambores con radio de explosión 9 vs radio de daño 6; surge-weakpoint golpeable una vez; ramales que cobran o pagan. | ? | 9, 6 | | | |
| G24 | 4. Bucle central (checklist) | Fin del nivel: el tren llega al final del carril (victoria) o toca un obstáculo en pie (derrota instantánea). | ? | — | | | |
| G25 | 4. Bucle central (checklist) | Resultados: el cuarto arrasado tras el HUD, contratos y rescates comprobados, medalla, score y best guardado. | HUD | — | | | |
| G26 | 4. Bucle central (checklist) | Re-intento inmediato o siguiente cuarto. | ? | — | | | |
| G27 | 4. Bucle central (checklist) | Sin cargas: reinicio corto siempre disponible. | ? | — | | | |
| G28 | 4. Bucle central (checklist) | Al terminar el Garden: el final del cuento (revelación del paquete) y créditos como páginas del libro. | ? | — | | | |
| G29 | Movimiento | **W / ↑**: acelerar adelante · **S / ↓**: reversa · **A / ←**: girar izquierda · **D / →**: girar derecha. | ? | — | | | |
| G30 | Movimiento | La conducción responde siempre al primer frame (mismo estándar de respuesta vigente). | ? | — | | | |
| G31 | La bola (herramienta) | **Mouse**: apunta la dirección de la bola. **Clic izq**: golpe de bola. | control | — | | | |
| G32 | La bola (herramienta) | Un golpe fallado deja al camión brevemente comprometido; el tren sigue llegando. | ? | — | | | |
| G33 | La bola (herramienta) | La bola nunca entra al casco: regla de casco vigente (radio de casco = 2.6 m + radio de pieza, restitución 0.4, en juego y en todas las escenas cinemáticas). | ? | 2.6, 0.4 | | | |
| G34 | El resorte, las cargas y el sistema | **Espacio**: boost (el resorte) — ráfaga de conducción/ramado; drena el tanque; se recarga con drops. | ? | — | | | |
| G35 | El resorte, las cargas y el sistema | **E**: carga de demolición — despeja el área alrededor del camión; gastarla en suelo vacío la desperdicia. | ? | — | | | |
| G36 | El resorte, las cargas y el sistema | **Esc**: pausa (congela todo: timers, tren, física, música) / volver una pantalla en menús. | ? | — | | | |
| G37 | El resorte, las cargas y el sistema | Pausa = nada avanza. | ? | — | | | |
| G38 | 6.a El tren (Rescue Express) | Corre solo por la vía fijada y visible; nunca se detiene ni ralentiza por obstáculos. | ? | — | | | |
| G39 | 6.a El tren (Rescue Express) | Si alcanza un obstáculo en pie, el nivel falla al instante; el jugador no negocia con el reloj. | ? | — | | | |
| G40 | 6.a El tren (Rescue Express) | Warning de caución a ~14 s de distancia y de peligro a ~6 s; el HUD muestra la presión en todo momento. | HUD | 14, 6 | | | |
| G41 | 6.a El tren (Rescue Express) | Surge: +8 % a +15 % de velocidad con ~2 s de aviso (audio + HUD). | presentación | 8, 15, 2 | | | |
| G42 | 6.a El tren (Rescue Express) | **Surge-weakpoint (nuevo, economía B):** en cada surge, un punto débil marcado queda expuesto en el tren; un golpe de bola (o carga de área, reutilizando la lógica de tambores: radio + harm) sobre él ralentiza al tren por unos segundos. | ? | — | | | |
| G43 | 6.a El tren (Rescue Express) | Golpeable **una sola vez** por surge. | ? | — | | | |
| G44 | 6.a El tren (Rescue Express) | Ir a buscarlo cobra la limpieza que se abandona; la recompensa es medible (segundos de aliento). | ? | — | | | |
| G45 | 6.b Conducción y ramado | Obstáculos ligeros: se derriban ramando. | ? | — | | | |
| G46 | 6.b Conducción y ramado | Muebles reforzados/estanterías: el ramado rebota, quita impulso y suma reventado. | ? | — | | | |
| G47 | 6.c La bola de demolición | Aporta el +25 % de palanca de score (palanca vigente medida). | HUD | 25 | | | |
| G48 | 6.c La bola de demolición | Derriba cualquier clase; es la respuesta correcta para barrier, widewall y tambores de lejos. | ? | — | | | |
| G49 | 6.c La bola de demolición | El arco del swing completo (wind-up → hook) respeta la regla de casco en juego y en cinemáticas. | ? | — | | | |
| G50 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Roadblock** (juguetes apilados en fila): se limpian ramando. | ? | — | | | |
| G51 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Barrier** (muebles o construcciones reforzadas): exigen bola. | ? | — | | | |
| G52 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Blockade** (bloqueo por capas, cascada): cae por etapas — derribar la clave desmorona el resto; la cadena se ve encadenándose. | ? | — | | | |
| G53 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Drums / tambores** (bidones de juguete o pompas): daño de área con radio 9 y radio de daño 6 — pegarles de cerca cobra reventado y empuje: es la única unidad donde un propio acto se vuelve contra el jugador, y se mantiene. | ? | 9, 6 | | | |
| G54 | 6.d Obstáculos (cinco clases, cada una con su verbo) | **Widewall** (estantería de secciones): ocupa secciones de vía; se abre por columnas con la bola. | ? | — | | | |
| G55 | 6.d Obstáculos (cinco clases, cada una con su verbo) | Derribado deja escombro: se atraviesa más lento que suelo limpio. | ? | — | | | |
| G56 | 6.d Obstáculos (cinco clases, cada una con su verbo) | El clear de todo obstáculo de la vía gana el nivel. | ? | — | | | |
| G57 | 6.e El resorte (boost) | Ráfaga de conducción y de ramado; drena el tanque; se recarga con drops de demolición. | ? | — | | | |
| G58 | 6.e El resorte (boost) | Gastarlo en suelo limpio o en barreras reforzadas roba radio de acción para los obstáculos lejanos. | ? | — | | | |
| G59 | 6.f El reventado (strain) | Ramar muebles reforzados de frente suma reventado; llenado deja al camión parado (stall) hasta que se limpia — tiempo que el tren no devuelve. | ? | — | | | |
| G60 | 6.f El reventado (strain) | Derribos limpios con bola no suman reventado. | ? | — | | | |
| G61 | 6.f El reventado (strain) | El kit de strain repara; tiene cooldown y stall vigente, cifras se afinan por nivel sin cambiar la regla. | ? | — | | | |
| G62 | 6.g Cargas de demolición | Drops incluyen: recargas de resorte, kits de reventado, cargas. | ? | — | | | |
| G63 | 6.g Cargas de demolición | **E** detona la carga retenida: despeja el radio alrededor del camión. | ? | — | | | |
| G64 | 6.g Cargas de demolición | Activarla donde hay pocos obstáculos desperdicia el clear potencial (la tesis de L1 se enseña así: cluster de 4 obstáculos dentro del radio de una carga). | ? | 4 | | | |
| G65 | 6.h Rescates en ruta (nuevo, economía B) | 2–3 objetivos rescatables por nivel ("los despertados"): juguetes o mascotas varadas fuera de la vía. | ? | 2, 3 | | | |
| G66 | 6.h Rescates en ruta (nuevo, economía B) | Rescatar cobra **tiempo de adelantamiento** (el tren no espera) pero paga drops y score; ignorarlos llega "seco" y es válido. | HUD | — | | | |
| G67 | 6.h Rescates en ruta (nuevo, economía B) | La contramedida es una decisión de ruta, no un pickup decorativo: van a un costado y a un alto, con entrada y salida explícitas de la vía. | ? | — | | | |
| G68 | 6.i Contratos por cuarto (nuevo, economía B) | Cada nivel declara un contrato opcional visible al empezar (ej.: «rescatá 3», «oro con cadena ×3 en el puente», «sin boost»). | ? | 3, 3 | | | |
| G69 | 6.i Contratos por cuarto (nuevo, economía B) | El contrato en inglés, en inglés del juego; el texto se enlista en la fiche del nivel. | ? | — | | | |
| G70 | 6.i Contratos por cuarto (nuevo, economía B) | Cumplir 1 → plata; cumplir 2 → oro. | ? | 1, 2 | | | |
| G71 | 6.i Contratos por cuarto (nuevo, economía B) | El score deja de ser un registro paralelo y pasa a ser la segunda versión del nivel. | HUD | — | | | |
| G72 | 6.j Ramales con precio (nuevo, economía B) | 1–4 forks por nivel desde L2 (los datos de branch ya existen en `LEVELS`). | ? | 1, 4 | | | |
| G73 | 6.j Ramales con precio (nuevo, economía B) | **Shortcut:** ~10–15 % más corto, sin drops, con 1–2 obstáculos extra. | ? | 10, 15, 1, 2 | | | |
| G74 | 6.j Ramales con precio (nuevo, economía B) | **Detour:** más largo, reparte drops, regreso a la vía más lento. | ? | — | | | |
| G75 | 6.j Ramales con precio (nuevo, economía B) | Coste ≠ 0 y beneficio distinto por ramal: ya no es decorado optativo, es decisión. | ? | 0 | | | |
| G76 | 6.k Score y medallas: tres palancas y contrato | Palancas multiplicativas vigentes: herramienta (+25 % con bola), distancia (hasta +100 % demoler muy adelantado), cadena (×1.5 a ×3 dentro de una ventana de 3 s). | HUD | 25, 100, 1.5, 3, 3 | | | |
| G77 | 6.k Score y medallas: tres palancas y contrato | Cada derribo suma; las cadenas en ventanas de 3 s escalan la suma. | HUD | 3 | | | |
| G78 | 6.k Score y medallas: tres palancas y contrato | Score y medalla se guardan como best por nivel, visibles junto al nuevo resultado. | HUD | — | | | |
| G79 | P1 — El reloj que no negocia (posición) | El tren es la úntica presión real de la partida: presión imparcial, legible, sin tutorial. | pantalla | — | | | |
| G80 | P1 — El reloj que no negocia (posición) | Cada retraso se convierte en riesgo; el fracaso es instantáneo y se entiende en un frame. | ? | — | | | |
| G81 | P2 — Precio por acción, precio por camino | Cada jugada buena cobra algo: resorte, reventado, radio de área, minutos de adelantamiento frente al tren. | ? | — | | | |
| G82 | P2 — Precio por acción, precio por camino | El riesgo/recompensa vive en la ruta (ramales, rescates, weakpoints), no solo en el marcador. | ? | — | | | |
| G83 | P3 — Onboarding con tesis por cuarto | Cada nivel introduce una regla y retira una muleta; nunca dos niveles con la misma tesis (§9). | ? | 9 | | | |
| G84 | P3 — Onboarding con tesis por cuarto | Boost, cargas, rescates, contratos, ramal y weakpoint aparecen la primera vez que el jugador los necesita. | ? | — | | | |
| G85 | P4 — El diorama como argumento | La casa a escala 1:20, el cuento del rescue, los menús como páginas ilustradas y el audio-narrador son parte del diseño, no estilo decorativo. | presentación | 1, 20 | | | |
| G86 | P4 — El diorama como argumento | Cada obstáculo en pie se lee como amenaza (drama), no solo como deber (obligación): la fantasía de rescate es mejor que la de destrucción para este gameplay. | ? | — | | | |
| G87 | P5 — Legibilidad de primer vistazo | Qué importa, qué pasa y a qué escala: jerarquía de un vistazo en HUD y menús (mismo outline/ink del diorama). | HUD | — | | | |
| G88 | P5 — Legibilidad de primer vistazo | La escala 1:20 se afirma con referencias humanas sutiles en cada cuarto (el lápiz, el zapatillo). | ? | 1, 20 | | | |
| G89 | 8. UI / HUD | **HUD legible de un vistazo:** presión del tren (caución ~14 s / peligro ~6 s / surge), score + cadena, tanque de resorte, kit de reventado, cargas retenidas, contador de rescates, contrato del cuarto. | HUD | 14, 6 | | | |
| G90 | 8. UI / HUD | **Contrato del cuarto:** visible al iniciar, con los 2 objetivos del nivel; en resultados se marca cumplido / no cumplido. | HUD | 2 | | | |
| G91 | 8. UI / HUD | **Resultados:** cuarto arrasado de fondo (la casa registra el paso), medalla ganada, best de score y medalla, contratos, score de rescates; botones Next / Retry / Menu. | pantalla | — | | | |
| G92 | 8. UI / HUD | **Derrota:** «THE TRAIN WAS STOPPED» + Retry inmediato / Menu. | pantalla | — | | | |
| G93 | 8. UI / HUD | Sin casteo adicional. | HUD | — | | | |
| G94 | 8. UI / HUD | **Menús como páginas del cuento:** intro, título, how to play, settings, stage select en 3D con miniaturas fotografíadas del mundo real (T6). | pantalla | — | | | |
| G95 | 8. UI / HUD | Nada de menús "planos" grises: cada pantalla es una página ilustrada. | HUD | — | | | |
| G96 | 8. UI / HUD | El logo sigue la identidad juguete-cuento (T5). | HUD | — | | | |
| G97 | 8. UI / HUD | **How to play** queda como referencia; los controles se repiten en la pausa. | pantalla | — | | | |
| G98 | 8. UI / HUD | **Textos del juego en inglés** (convención vigente y verificada en T4); documentación y comentarios en español. | HUD | — | | | |
| G99 | 9. Niveles (seis cuartos, seis tesis) | Regla rectora: **cada nivel introduce una regla nueva y retira una muleta; nunca dos niveles con el mismo "qué aprendo acá"**. | ? | — | | | |
| G100 | 9. Niveles (seis cuartos, seis tesis) | Los speeds 9.3/9.5/9.6 de L4/L5/L6 son la cifra actual medida; se afina sin cambiar la tesis. | ? | 9.3, 9.5, 9.6 | | | |
| G101 | 9. Niveles (seis cuartos, seis tesis) | Re-juego barato: niveles cortos y diorama + contratos como segunda versión del nivel (lección Angry Birds/Blast Corps). | ? | — | | | |
| G102 | 10. Estilo visual | **Identidad vigente (verdad medida, 2026-12-08):** | presentación | 2026, 12, 08 | | | |
| G103 | 10. Estilo visual | Diorama juguete 1:20, muebles/cuarto como escenografía, camión y tren como juguetes. | presentación | 1, 20 | | | |
| G104 | 10. Estilo visual | Paleta v16 con roles por superficie: sand #E8A861, cream #FFF1D6, teal #175E63/#1F7A7A, train blue #2B6FD6, obstacle amber #F2A33C, hazard #E8502A, ink #2A1608, accent #FFD23E. | presentación | — | | | |
| G105 | 10. Estilo visual | Luz: sunDir [-8,-10,-6], exposure 0.9, shadowMap 2048, contact shadows. | presentación | 8, 10, 6, 0.9, 2048 | | | |
| G106 | 10. Estilo visual | T1 aplicado: luz suave (menos contraste direccional) + cielo de día para Garden con nubes simples estilo diorama; interiores conservan clima cálido. **Ningún ajuste de exposición adicional** (lección T130: el próximo regulador de imagen es saturación, no exposición). | presentación | — | | | |
| G107 | 10. Estilo visual | Outline: inverted hull post-lit, ink, 2.5 px @ 720p (escala con alto del buffer), ~738 meshes elegidos por construcción; se excluyen piso pintado, rug, cielo, paredes, long slabs, dust, confetti y UI. | presentación | 2.5, 738 | | | |
| G108 | 10. Estilo visual | Cámara: dist 11.5, height 6.2, FOV 50, lookAhead 15, lateral 1.6; 3 modos + sidestep guard. | presentación | 11.5, 6.2, 50, 15, 1.6, 3 | | | |
| G109 | 10. Estilo visual | Relocación de props sobredimensionados en cinemáticas: 11/11 candidatos, restauración exacta, distancia ojo-superficie ≥ 6 m (medida de mínimo 20.7 m durante el ending). | pantalla | 11, 11, 6, 20.7 | | | |
| G110 | 10. Estilo visual | Regla de casco en juego y cinemáticas: 2.6 m + radio de pieza, restitución 0.4. | presentación | 2.6, 0.4 | | | |
| G111 | 10. Estilo visual | **El outline y la paleta son primer plano, no detalle:** la escala 1:20 se *afirma* con referencias humanas sutiles en cada cuarto (el lápiz grande, el zapatillo, la taza), nunca al pie de página. | presentación | 1, 20 | | | |
| G112 | 10. Estilo visual | **Menús y logo:** páginas del cuento ilustradas con el pipeline de assets (§15); el logo habla en vocabulario de rescue/resorte, nunca en vocabulario militar. | presentación | 15 | | | |
| G113 | 10. Estilo visual | **Rubro de iluminación nocturna:** la premisa es «la noche del rescate», pero la lectura en pantalla manda: los seis cuartos conservan la exposición 0.9 y la legibilidad vigilada; la noche vive en el encuadre narrativo (menús, transiciones, audio), no en oscurecer el diorama. | presentación | 0.9 | | | |
| G114 | 11. Audio | **Vigente:** 100 % generado, 5 estados (menu / play / danger / win / ending) + sfx. | pantalla | 100, 5 | | | |
| G115 | 11. Audio | Sin archivos externos. | presentación | — | | | |
| G116 | 11. Audio | **Re-balanceo del rediseño:** no solo "menos agresivo" — **caracterización de tren juguete** (T7): silbato, claxon de juguete, caja de música al ganar; agudos fuera, balance, reverb/chorus suaves. | presentación | — | | | |
| G117 | 11. Audio | Los 5 estados narran: menu = portada del libro, play = presión legible sin susto, danger = urgencia de juguete (no de sirena), win = caja de música, ending = cierre del cuento. | pantalla | 5 | | | |
| G118 | 11. Audio | **Respuestas (responses):** cada input responde con sonido: golpe limpio ≠ golpe fallado ≠ rebota ≠ resorte gastado en vacío. | presentación | — | | | |
| G119 | 12. Medallas | **Bronce:** clear del nivel (piso ≥ 1: ya no es bronce = 0; la banda baja de la habilidad tiene un objetivo real) con score sobre el piso declarado por nivel. | HUD | 1, 0 | | | |
| G120 | 12. Medallas | **Plata:** clear + 1 contrato del cuarto cumplido. | ? | 1 | | | |
| G121 | 12. Medallas | **Oro:** clear + 2 contratos del cuarto cumplidos. | ? | 2 | | | |
| G122 | 12. Medallas | El score y la medalla guardan best por nivel y se muestran junto al nuevo resultado. | HUD | — | | | |
| G123 | 12. Medallas | La medalla es la segunda versión del nivel, no un registro paralelo. | ? | — | | | |
| G124 | 13. Arquitectura técnica | **Multi-archivo (rompe el single-HTML):** módulos reales bajo `src/` con separación de responsabilidades, integrados por un build local (bundler mínimo o ES modules servidos por el server local `http://127.0.0.1:8733` — nunca `file://`). | ? | 127.0, 0.1, 8733 | | | |
| G125 | 13. Arquitectura técnica | `src/shading/` — luz (sunDir, exposure, sombras, fill de T1), outline inverted hull, color/luma. | ? | — | | | |
| G126 | 13. Arquitectura técnica | `src/scene/` — cuartos, props, relocation de cinemáticas, sky de día, miniaturas 3D del stage select. | loop | — | | | |
| G127 | 13. Arquitectura técnica | `src/physics/` — tren, camión, bola y arco, hull rule, escombro, weakpoints. | ? | — | | | |
| G128 | 13. Arquitectura técnica | `src/audio/` — motor de 5 estados + sfx, caracterización juguete. | presentación | 5 | | | |
| G129 | 13. Arquitectura técnica | `src/ui/` — HUD, menús, contrato, resultados, logo. | HUD | — | | | |
| G130 | 13. Arquitectura técnica | `src/game/` — `LEVELS` (vía, obstáculos, forks, drops, rescates, contratos, speeds), scoring, estados de partida. | ? | — | | | |
| G131 | 13. Arquitectura técnica | **Los invariantes medidos no se tocan al migrar** (línea de regresión): exposure 0.9, outline 2.5 px @ 720p con contador, hull 2.6 + radio, relocation con restauración exacta, cámara 11.5/6.2/50/15/1.6, staging ring 62–86 m, 5 de 5 estados de audio con 0 errores en 15 s de juego a 1280×720. | presentación | 0.9, 2.5, 2.6 +, 11.5, 6.2, 50, 15, 1.6, 62, 86, 5, 5, 0, 15, 1280, 720 | | | |
| G132 | 13. Arquitectura técnica | **QA local:** los 13 compuertas del RUNBOOK (`convoy-qa/RUNBOOK.md`) siguen siendo el estándar de verificación por turno; sin reloj externo ni rúbrica de terceros. | ? | 13 | | | |
| G133 | 13. Arquitectura técnica | El agente local ve (capturas) y corre (playwright) cada pieza antes de declarar Done. | ? | — | | | |
| G134 | 14. Pipeline de assets (nuevo) | **Blender — modelos y bakes:** | ? | — | | | |
| G135 | 14. Pipeline de assets (nuevo) | Modelos low-poly 1:20: muebles, juguetes obstáculo, rescates despertados, props de la casa que registra el paso. | ? | 1, 20 | | | |
| G136 | 14. Pipeline de assets (nuevo) | Bakes de siluetas (AO/normal para outline-compatible: geometría con normales limpias donde el hull lo pida) y texturas flat en la paleta v16 (roles por superficie). | ? | — | | | |
| G137 | 14. Pipeline de assets (nuevo) | Exporta a formato del build (GLB/binario o geometría embebida según lo que el módulo `src/scene/` consuma); cada asset sale con recuento de bytes y polybudget. | ? | — | | | |
| G138 | 14. Pipeline de assets (nuevo) | **Draw Things — pintura y emoción del look:** | ? | — | | | |
| G139 | 14. Pipeline de assets (nuevo) | Referencias/pintura de la emoción del look: páginas del cuento para menús (§8), cielo de día con nubes, cartas de transición, logo y variantes. | ? | 8 | | | |
| G140 | 14. Pipeline de assets (nuevo) | No alimenta texturas 3D directas; alimenta 2D (UI/branding) y especificación de color que el modelo 3D ejecuta. | ? | — | | | |
| G141 | 14. Pipeline de assets (nuevo) | **Compuertas de integración (política-assets):** | ? | — | | | |
| G142 | 14. Pipeline de assets (nuevo) | Registro en `ASSETS.md` (una fila por asset: fuente, autor, licencia, fecha, dónde se usa); los generados localmente también se registran. | ? | — | | | |
| G143 | 14. Pipeline de assets (nuevo) | Licencias permitidas solo (CC0, MIT, Apache-2.0, BSD, OFL); servicios de generación con términos leídos antes de gastar. | ? | 2.0 | | | |
| G144 | 14. Pipeline de assets (nuevo) | Un asset entra al build solo si no rompe las invariantes de §13 (outline, hull, relocation, exposure, tamaño de buffer) — verificado por runbook, no por confianza. | ? | 13 | | | |
| G145 | 14. Pipeline de assets (nuevo) | Sin assets de terceros sin licencia; nada de nombres/diseños de terceros. | ? | — | | | |
| G146 | 16. Decisiones cerradas (owner, 2026-12-08) | **Fantasía del paquete: SOLO SILUETA.** El tren lleva algo cuya forma se insinúa (silueta, reflejos) pero nunca se muestra ni se nombra. | ? | — | | | |
| G147 | 16. Decisiones cerradas (owner, 2026-12-08) | Siembra en L1: el paquete se ve una vez, de perfil. | ? | — | | | |
| G148 | 16. Decisiones cerradas (owner, 2026-12-08) | **Tono del final: AGRIDULCE.** El cuarto destrozado permanece; el paquete lo resarce. | ? | — | | | |
| G149 | 16. Decisiones cerradas (owner, 2026-12-08) | Caja de música tenue sobre la destrucción, cero texto. | ? | — | | | |
| G150 | 16. Decisiones cerradas (owner, 2026-12-08) | **Dificultad: BRONCE Y CRECIENDO.** Piso de bronce accesible; los contratos por cuarto son el desafío superior (re-juego). | ? | — | | | |
| G151 | 16. Decisiones cerradas (owner, 2026-12-08) | **Nombre comercial: RESCUE EXPRESS.** El build sigue llamándose Convoy Breaker internamente (histórico de repo); la marca del juego es Rescue Express. | ? | — | | | |
| G152 | 16. Decisiones cerradas (owner, 2026-12-08) | **T-assets: LO MÁS ESTÉTICO POSIBLE — cuartos completos en Blender, recorrido interactivo.** Cada habitación modelada en Blender (1:20, low-poly v16 palette, texturas pintadas), exportada para web (GLTF o equivalente embebido), con el recorrido del tren/jugador interactivo dentro del cuarto real. | presentación | 1, 20 | | | |
| G153 | 16. Decisiones cerradas (owner, 2026-12-08) | Corre en web: assets web-loadables, sin instancias pesadas. | ? | — | | | |
| G154 | 3. Mecánica central | Un camión demolidor se adelanta a un tren imparable por una vía fija en cada cuarto. | mecánica | — | | | |
| G155 | 3. Mecánica central | Conduciendo, ramando, girando la bola y soltando cargas se despeja la vía antes de que el tren llegue al próximo obstáculo en pie — en ese instante el nivel falla («THE TRAIN WAS STOPPED»). | mecánica | — | | | |
| G156 | 3. Mecánica central | El score premia demoler pronto, encadenar derribos y usar la herramienta correcta; los contratos y los rescates dan al nivel una segunda versión jugable. | mecánica | — | | | |
| G157 | 3. Mecánica central | El clear base es el tutorial; el nivel real es el segundo pase. | mecánica | — | | | |
| G158 | 9. L1 Bedroom | Tesis: Tutorial: ram, bola, cargas (cluster de 4 obstáculos dentro del radio de una carga, filas 5–8). Se siembra el indicio del paquete. | loop | — | | | |
| G159 | 9. L1 Bedroom | Contrato: Sin stall; cadena ×2 en el cluster | loop | — | | | |
| G160 | 9. L2 Playroom | Tesis: Primer ramal con precio (shortcut corto y pobre; detour largo y rico). | loop | — | | | |
| G161 | 9. L2 Playroom | Retira: La vía única "segura" | loop | — | | | |
| G162 | 9. L2 Playroom | Contrato: Dos fork recorridos en la misma partida | loop | — | | | |
| G163 | 9. L3 Kitchen | Tesis: Widewall (secciones) + surges + primer rescate ("los despertados") + contrato. | loop | — | | | |
| G164 | 9. L3 Kitchen | Retira: El camino sin peaje | loop | — | | | |
| G165 | 9. L3 Kitchen | Contrato: Rescatá 2; widewall sin ramar | loop | — | | | |
| G166 | 9. L4 Study | Tesis: Surge-weakpoint jugable + velocidad pura (speed ~9.3). | loop | — | | | |
| G167 | 9. L4 Study | Retira: El margen de tiempo sobrante | loop | — | | | |
| G168 | 9. L4 Study | Contrato: 2 weakpoints golpeados; 0 stall | loop | — | | | |
| G169 | 9. L5 Basement | Tesis: Lectura de mapa: ramal doble + rescates conscientes ignorados vs rescatados (speed ~9.5). | loop | — | | | |
| G170 | 9. L5 Basement | Retira: El score como único registro | loop | — | | | |
| G171 | 9. L5 Basement | Contrato: Rescatá 3 y terminá por el shortcut | loop | — | | | |
| G172 | 9. L6 Garden | Tesis: Síntesis final al aire libre: cielo de día, las 6 clases + cluster final + weakpoints + rescates (speed ~9.6). El paquete se revela. | loop | — | | | |
| G173 | 9. L6 Garden | Retira: Todas las muletas juntas (lo que el cuento cierra) | loop | — | | | |
| G174 | 9. L6 Garden | Contrato: Oro con cadena ×3 y 3 rescates | loop | — | | | |
| G175 | 15. Roadmap T2 · Escala | Escala 1:20 consistente (cama vs locomotora/camión) via transform de nodo, no rebuild — Done: Encuadre re-medido con cámara vigente; staging ring 62–86 m intacto; outline 2.5 px sin tocar (valor de regresión, no target) | etapa | — | | | |
| G176 | 15. Roadmap T3 · Camión y bola | Camión des-enterrado, bola fuera del piso/scenery, arco completo del swing — Done: Hull 2.6 + radio verificado una vez sobre la escala final; relocation re-ensayada (11/11 props, restauración exacta); 15 s de juego 0 errores | etapa | — | | | |
| G177 | 15. Roadmap T-A · Assets | Pipeline Blender/Draw Things (§14) montado y verificado en paralelo desde que T3 cierra; abastece T5/T6 — Done: `ASSETS.md` con filas completas; 1 modelo y 1 pintura integrados sin romper outline/hull/relocation/exposure (runbook, no fe) | etapa | — | | | |
| G178 | 15. Roadmap T4 · Inglés | Sweep transversal de textos al inglés (prompts/notas ya nacen en inglés) — Done: 0 strings de juego en idioma distinto de inglés; 0 regresiones de UI detectadas en el sweep | etapa | — | | | |
| G179 | 15. Roadmap T5 · Logo + HUD | Logo y HUD con identidad juguete-cuento (labels en inglés) — Done: HUD jerárquico de un vistazo en 1280×720 y 700×360 sin solapes; logo usa vocabulario rescue, no militar | etapa | — | | | |
| G180 | 15. Roadmap T6 · Menús 3D | How to Play y stage select 3D con miniaturas (fijar layout heading/Back en vista chica primero) — Done: Miniaturas fotografíadas del mundo (T1–T3 cerrados); navegación completa INTRO→…→LEVEL_SELECT sin cubrimientos a los dos tamaños | etapa | — | | | |
| G181 | 15. Roadmap T7 · Audio suave | Caracterización juguete (silbato, claxon, caja de música); agudos fuera, balance, reverb/chorus — Done: Se verifica oyendo + gate 8 (15 s, 0 errores) + wheelTick re-verificado | etapa | — | | | |
| G182 | 15. Roadmap T8 · QA full-run | Reveal full-run (13 compuertas RUNBOOK) + video nuevo + envío — Done: Todas las compuertas PASS con evidencia cruda; regresión de: exposure 0.9, outline 2.5 px, cámara 11.5/6.2/50/15/1.6, hull 2.6, staging 62–86, relocation 11 | etapa | — | | | |
