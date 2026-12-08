# Rescue Express — GDD v2.1

> Versión 2.1 · 2026-12-08 · Parte del GDD v2, que queda como histórico. Dirección: **C + B fundidas** —
> «El cuarto de los juguetes, la noche del rescate» (premis C) + «La ruta cobra, el rescate paga» (economía B).
> Este documento NO es biblia: es el contrato de diseño vigente de la fase redo.
> Los parámetros medidos citan la verdad medida de los turnos 122–131 (runbook de compuertas).
> El owner aprobó las propuestas de La Fábrica el 2026-12-08. **[ESTIMADO]** = cifra de arranque sin medir.
> GDD v1 (`gdd.md`) queda como histórico: no se edita.

---

## 1. Concepto

Un tren de juguete —el **Rescue Express**— cruza de noche la casa de un niño para entregar el último paquete. Cada nivel es un cuarto de la casa (escala 1:20, diorama). Los juguetes se portaron mal y taparon la vía; el jugador es el camión demolidor que limpia el camino delante del tren, que no espera. El cuarto lo recuerda: cada derribo queda registrado y al final del nivel el cuarto arrasado sigue ahí, a la vista.

El riesgo/recompensa vive en la **ruta** y no solo en el score: hay rescates en camino que roban tiempo y pagan bien, ramales cortos que no reparten drops y ramal largos que sí, contratos opcionales por cuarto, y un punto débil del tren jugable a demanda.

- **Género:** puzzle-acción de demolición a contrarreloj (arquetipo: Blast Corps).
- **Plataforma:** web en computadora, teclado y mouse; sin móvil por ahora.
- **Dimensión:** 3D, diorama isométrico-orbital con cámara sigue-carril.
- **Destino:** juego propio. Sin reglas Revelo: multi-archivo permitido, assets permitidos (con compuertas), QA local sin reloj externo, texto del juego en inglés, documentación en español.

## 2. Premisa: la noche del rescate

1. **El marco es un cuento.** Una sola frase lo narra: «El Rescue Express lleva el último paquete a través de la casa, y la casa se portó mal». Todo el arte, los menús, el HUD y el audio cuentan esa noche.
2. **Cuartos = niveles.** Seis cuartos en orden: Bedroom → Playroom → Kitchen → Study → Basement → Garden. De L1 a L5 cada cuarto introduce una regla y retira una muleta; L6 las combina (§9); nunca dos niveles con la misma tesis.
3. **Juguetes malportados = obstáculos.** Las cinco clases de obstáculo (§6.d) se presentan como juguetes con conducta propia; nada es "barricada abstracta".
4. **La casa registra tu paso.** El estado del cuarto al terminar (derribos, cascadas, tambores) es el fondo del HUD de resultados. El cuarto del nivel siguiente muestra los rastros de que algo pasó ahí la noche anterior: la progresión se lee como una sola casa, no como seis pantallas.
5. **El paquete se siembra y su efecto cierra el cuento.** Lo que viaja en el tren se insinúa en L1 (un indicio visible en el dormitorio) y en el final del Garden se ve su efecto. El paquete nunca se muestra ni se nombra (§16.1).
6. **Re-narrado por mecanismo:**
   - **Boost = el resorte.** Encajado en el parachoques; drena y se recarga con drops.
   - **Strain = el reventado.** Chocar mal "revienta" al camión: se para, pierde tiempo, se repara con el kit de strain.
   - **Rescates = los despertados.** Los juguetes varados fuera de la vía se despiertan y se suben al tren; silenciarlos a propósito (ignorarlos) es una opción, no una falla.

## 3. Mecánica central

Un camión demolidor se adelanta a un tren imparable por una vía fija en cada cuarto. Conduciendo, ramando, girando la bola y soltando cargas se despeja la vía antes de que el tren llegue al próximo obstáculo en pie — en ese instante el nivel falla («THE TRAIN WAS STOPPED»). El score premia demoler pronto, encadenar derribos y usar la herramienta correcta; los contratos y los rescates dan al nivel una segunda versión jugable. El clear base es el tutorial; el nivel real es el segundo pase.

## 4. Bucle central (checklist)

- [ ] 1. Level start: cámara presenta el cuarto, tren arranca por la vía (trazada visible), contrato del cuarto aparece arriba.
- [ ] 2. Camión arrancando adelante del tren, con margen medido por la cámara (dist 11.5, height 6.2, FOV 50, lookAhead 15).
- [ ] 3. El jugador elige: ruta directa o ramal con precio; demoler el cluster junto (daño de área) o de a uno (tiempo); rescatar o no rescatar.
- [ ] 4. El tren avanza solo, con warnings a dos niveles (caución ~14 s, peligro ~6 s) y surges de velocidad (+8 % a +15 %, aviso ~2 s).
- [ ] 5. El jugador administra tres recursos: resorte (boost), reventado (strain), cargas de demolición.
- [ ] 6. Oculares de riesgo: tambores con radio de explosión 9 vs radio de daño 6; surge-weakpoint golpeable una vez; ramales que cobran o pagan.
- [ ] 7. Fin del nivel: el tren llega al final de la ruta elegida (victoria) o toca un obstáculo en pie (derrota instantánea).
- [ ] 8. Resultados: el cuarto arrasado tras el HUD, contratos y rescates comprobados, medalla, score y best guardado.
- [ ] 9. Re-intento inmediato o siguiente cuarto. Sin cargas: reinicio corto siempre disponible.
- [ ] 10. Al terminar el Garden: el final del cuento (el efecto del paquete, sin mostrarlo) y créditos como páginas del libro.

## 5. Controles

### Movimiento
- **W / ↑**: acelerar adelante · **S / ↓**: reversa · **A / ←**: girar izquierda · **D / →**: girar derecha.
- La conducción responde siempre al primer frame (mismo estándar de respuesta vigente).

### La bola (herramienta)
- **Mouse**: apunta la dirección de la bola. **Clic izq**: golpe de bola.
- Un golpe fallado deja al camión brevemente comprometido; el tren sigue llegando.
- La bola nunca entra al casco: regla de casco vigente (radio de casco = 2.6 m + radio de pieza, restitución 0.4, en juego y en todas las escenas cinemáticas).

### El resorte, las cargas y el sistema
- **Espacio**: boost (el resorte) — ráfaga de conducción/ramado; drena el tanque; se recarga con drops.
- **E**: carga de demolición — despeja el área alrededor del camión; gastarla en suelo vacío la desperdicia.
- **R**: reinicio rápido del nivel.
- **Esc**: pausa (congela todo: timers, tren, física, música) / volver una pantalla en menús. Pausa = nada avanza.

## 6. Mecánicas y reglas por ítem

### 6.a El tren (Rescue Express)
- Corre solo por la vía visible; en cada fork **sigue la ruta que eligió el camión**. Nunca se detiene ni ralentiza por obstáculos.
- Si alcanza un obstáculo en pie, el nivel falla al instante; el jugador no negocia con el reloj.
- Warning de caución a ~14 s de distancia y de peligro a ~6 s; el HUD muestra la presión en todo momento.
- Surge: +8 % a +15 % de velocidad con ~2 s de aviso (audio + HUD).
- **Surge-weakpoint (nuevo, economía B):** en cada surge, un punto débil marcado queda expuesto en el tren; un golpe de bola (o carga de área, reutilizando la lógica de tambores: radio + harm) sobre él ralentiza al tren por unos segundos. Golpeable **una sola vez** por surge. Ir a buscarlo cobra la limpieza que se abandona; la recompensa es medible (segundos de aliento).
- El weakpoint queda fuera del primer prototipo hasta definir cómo la bola del camión, que va adelante, alcanza al tren.

### 6.b Conducción y ramado
- Obstáculos ligeros: se derriban ramando.
- Ramar un roadblock es instantáneo, conserva velocidad y recarga un poco de resorte; la bola paga +25 % pero pide 0,8 s de carga a media velocidad. **[ESTIMADO]**
- Muebles reforzados/estanterías: el ramado rebota, quita impulso y suma reventado.

### 6.c La bola de demolición
- Aporta el +25 % de palanca de score (palanca vigente medida). Derriba cualquier clase; es la respuesta correcta para barrier, widewall y tambores de lejos.
- El arco del swing completo (wind-up → hook) respeta la regla de casco en juego y en cinemáticas.

### 6.d Obstáculos (cinco clases, cada una con su verbo)
1. **Roadblock** (juguetes apilados en fila): se limpian ramando.
2. **Barrier** (muebles o construcciones reforzadas): exigen bola.
3. **Blockade** (bloqueo por capas, cascada): cae por etapas — derribar la clave desmorona el resto; la cadena se ve encadenándose.
4. **Drums / tambores** (bidones de juguete o pompas): daño de área con radio 9 y radio de daño 6 — pegarles de cerca cobra reventado y empuje: es la única unidad donde un propio acto se vuelve contra el jugador, y se mantiene.
5. **Widewall** (estantería de secciones): ocupa secciones de vía; se abre por columnas con la bola.

- Derribado deja escombro: se atraviesa más lento que suelo limpio.
- Se gana cuando el tren llega al final de la ruta elegida; los obstáculos de un ramal no tomado no cuentan.

### 6.e El resorte (boost)
- Ráfaga de conducción y de ramado; drena el tanque; se recarga con drops de demolición.
- Gastarlo en suelo limpio o en barreras reforzadas roba radio de acción para los obstáculos lejanos.

### 6.f El reventado (strain)
- Ramar muebles reforzados de frente suma reventado; llenado deja al camión parado (stall) hasta que se limpia — tiempo que el tren no devuelve.
- Derribos limpios con bola no suman reventado.
- El kit de strain repara; tiene cooldown y stall vigente, cifras se afinan por nivel sin cambiar la regla.

### 6.g Cargas de demolición
- Drops incluyen: recargas de resorte, kits de reventado, cargas.
- **E** detona la carga retenida: despeja el radio alrededor del camión.
- Activarla donde hay pocos obstáculos desperdicia el clear potencial (la tesis de L1 se enseña así: cluster de 4 obstáculos dentro del radio de una carga).

### 6.h Rescates en ruta (nuevo, economía B)
- Se rescata frenando 1,5 s junto al juguete; paga un drop fijo y score, y el juguete se ve subido al tren. **[ESTIMADO]**
- 2–3 objetivos rescatables por nivel ("los despertados"): juguetes o mascotas varadas fuera de la vía.
- Rescatar cobra **tiempo de adelantamiento** (el tren no espera) pero paga drops y score; ignorarlos llega "seco" y es válido.
- La contramedida es una decisión de ruta, no un pickup decorativo: van a un costado y a un alto, con entrada y salida explícitas de la vía.

### 6.i Contratos por cuarto (nuevo, economía B)
- Cada nivel declara un contrato visible al empezar, con **dos objetivos A y B**, independientes y compatibles en una misma partida. El texto del juego va en inglés y se lista en la ficha del nivel.
- Cumplir A o B → plata; cumplir ambos en el mismo intento → oro. El contrato es interfaz desde L1 y no cuenta como regla nueva.

### 6.j Ramales con precio (nuevo, economía B)
- 1–4 forks por nivel desde L2 (los datos de branch ya existen en `LEVELS`).
- **Shortcut:** ~10–15 % más corto, sin drops, con 1–2 obstáculos extra.
- **Detour:** más largo, reparte drops, regreso a la vía más lento.
- **Elección (owner, v2.1):** el camión elige y el tren lo sigue.
- La elección se fija cuando el camión cruza la marca del desvío; sin elección, el tren va por el largo.
- Arranque: atajo 12 % más corto, 2 obstáculos extra, sin drops, derribos ×1,5; desvío con 2 drops. **[ESTIMADO]**
- Riesgo a probar: que el desvío sea siempre mejor para quien no busca puntaje.
- Coste ≠ 0 y beneficio distinto por ramal: ya no es decorado optativo, es decisión.

### 6.k Score y medallas: tres palancas y contrato
- Palancas multiplicativas vigentes: herramienta (+25 % con bola), distancia (hasta +100 % demoler muy adelantado), cadena (×1.5 a ×3 dentro de una ventana de 3 s).
- Cada derribo suma; las cadenas en ventanas de 3 s escalan la suma.
- Score y medalla se guardan como best por nivel, visibles junto al nuevo resultado.

## 7. Pilares de experiencia

### P1 — El reloj que no negocia (posición)
- El tren es la úntica presión real de la partida: presión imparcial, legible, sin tutorial.
- Cada retraso se convierte en riesgo; el fracaso es instantáneo y se entiende en un frame.

### P2 — Precio por acción, precio por camino
- Cada jugada buena cobra algo: resorte, reventado, radio de área, minutos de adelantamiento frente al tren.
- El riesgo/recompensa vive en la ruta (ramales, rescates, weakpoints), no solo en el marcador.

### P3 — Onboarding con tesis por cuarto
- De L1 a L5 cada nivel introduce una regla y retira una muleta, L6 las combina; nunca dos niveles con la misma tesis (§9).
- Boost, cargas, rescates, contratos, ramal y weakpoint aparecen la primera vez que el jugador los necesita.

### P4 — El diorama como argumento
- La casa a escala 1:20, el cuento del rescue, los menús como páginas ilustradas y el audio-narrador son parte del diseño, no estilo decorativo.
- Cada obstáculo en pie se lee como amenaza (drama), no solo como deber (obligación): la fantasía de rescate es mejor que la de destrucción para este gameplay.

### P5 — Legibilidad de primer vistazo
- Qué importa, qué pasa y a qué escala: jerarquía de un vistazo en HUD y menús (mismo outline/ink del diorama).
- La escala 1:20 se afirma con referencias humanas sutiles en cada cuarto (el lápiz, el zapatillo).

## 8. UI / HUD

- **HUD legible de un vistazo:** presión del tren (caución ~14 s / peligro ~6 s / surge), score + cadena, tanque de resorte, kit de reventado, cargas retenidas, contador de rescates, contrato del cuarto.
- **Contrato del cuarto:** visible al iniciar, con los 2 objetivos del nivel; en resultados se marca cumplido / no cumplido.
- **Resultados:** cuarto arrasado de fondo (la casa registra el paso), medalla ganada, best de score y medalla, contratos, score de rescates; botones Next / Retry / Menu.
- **Derrota:** «THE TRAIN WAS STOPPED» + Retry inmediato / Menu. Sin casteo adicional.
- **Menús como páginas del cuento:** intro, título, how to play, settings, stage select en 3D con miniaturas fotografíadas del mundo real (T6). Nada de menús "planos" grises: cada pantalla es una página ilustrada. El logo sigue la identidad juguete-cuento (T5).
- **How to play** queda como referencia; los controles se repiten en la pausa.
- **Textos del juego en inglés** (convención vigente y verificada en T4); documentación y comentarios en español.

## 9. Niveles (seis cuartos, seis tesis)

| # | Cuarto | Tesis (qué introduce) | Retira (qué saca del estandarte) | Contrato (ejemplo de ficha del nivel) |
|---|---|---|---|---|
| L1 | Bedroom | Tutorial: ram, bola, cargas (cluster de 4 obstáculos dentro del radio de una carga, filas 5–8). Se siembra el indicio del paquete. | — | Sin stall; cadena ×2 en el cluster |
| L2 | Playroom | Primer ramal con precio (shortcut corto y pobre; detour largo y rico). | La vía única "segura" | A: tomar el atajo; B: sin stall |
| L3 | Kitchen | Widewall (secciones) + surges + primer rescate ("los despertados"). | El camino sin peaje | Rescatá 2; widewall sin ramar |
| L4 | Study | Surge-weakpoint jugable + velocidad pura (speed ~9.3). | El margen de tiempo sobrante | 2 weakpoints golpeados; 0 stall |
| L5 | Basement | Lectura de mapa: ramal doble + rescates conscientes ignorados vs rescatados (speed ~9.5). | El score como único registro | Rescatá 3 y terminá por el shortcut |
| L6 | Garden | Síntesis final al aire libre: cielo de día, las 5 clases + cluster final + weakpoints + rescates (speed ~9.6). El final muestra el efecto del paquete, no el paquete. | Todas las muletas juntas (lo que el cuento cierra) | A: cadena ×3; B: 3 rescates |

- Regla rectora: **de L1 a L5 cada nivel introduce una regla nueva y retira una muleta, L6 las combina; nunca dos niveles con el mismo "qué aprendo acá"**. Los speeds 9.3/9.5/9.6 de L4/L5/L6 son la cifra actual medida; se afina sin cambiar la tesis.
- Re-juego barato: niveles cortos y diorama + contratos como segunda versión del nivel (lección Angry Birds/Blast Corps).

## 10. Estilo visual

- **Identidad vigente (verdad medida, 2026-12-08):**
  - Diorama juguete 1:20, muebles/cuarto como escenografía, camión y tren como juguetes.
  - Paleta v16 con roles por superficie: sand #E8A861, cream #FFF1D6, teal #175E63/#1F7A7A, train blue #2B6FD6, obstacle amber #F2A33C, hazard #E8502A, ink #2A1608, accent #FFD23E.
  - Luz: sunDir [-8,-10,-6], exposure 0.9, shadowMap 2048, contact shadows. T1 aplicado: luz suave (menos contraste direccional) + cielo de día para Garden con nubes simples estilo diorama; interiores conservan clima cálido. **Ningún ajuste de exposición adicional** (lección T130: el próximo regulador de imagen es saturación, no exposición).
  - Outline: inverted hull post-lit, ink, 2.5 px @ 720p (escala con alto del buffer), ~738 meshes elegidos por construcción; se excluyen piso pintado, rug, cielo, paredes, long slabs, dust, confetti y UI.
  - Cámara: dist 11.5, height 6.2, FOV 50, lookAhead 15, lateral 1.6; 3 modos + sidestep guard.
  - Relocación de props sobredimensionados en cinemáticas: 11/11 candidatos, restauración exacta, distancia ojo-superficie ≥ 6 m (medida de mínimo 20.7 m durante el ending).
  - Regla de casco en juego y cinemáticas: 2.6 m + radio de pieza, restitución 0.4.
- **El outline y la paleta son primer plano, no detalle:** la escala 1:20 se *afirma* con referencias humanas sutiles en cada cuarto (el lápiz grande, el zapatillo, la taza), nunca al pie de página.
- **Menús y logo:** páginas del cuento ilustradas con el pipeline de assets (§14); el logo habla en vocabulario de rescue/resorte, nunca en vocabulario militar.
- **Rubro de iluminación nocturna:** la premisa es «la noche del rescate», pero la lectura en pantalla manda: los seis cuartos conservan la exposición 0.9 y la legibilidad vigilada; la noche vive en el encuadre narrativo (menús, transiciones, audio), no en oscurecer el diorama.

## 11. Audio

- **Vigente:** 100 % generado, 5 estados (menu / play / danger / win / ending) + sfx. Sin archivos externos.
- **Re-balanceo del rediseño:** no solo "menos agresivo" — **caracterización de tren juguete** (T7): silbato, claxon de juguete, caja de música al ganar; agudos fuera, balance, reverb/chorus suaves.
- Los 5 estados narran: menu = portada del libro, play = presión legible sin susto, danger = urgencia de juguete (no de sirena), win = caja de música, ending = cierre del cuento.
- **Respuestas (responses):** cada input responde con sonido: golpe limpio ≠ golpe fallado ≠ rebota ≠ resorte gastado en vacío.

## 12. Medallas

- **Bronce:** terminar el nivel, sin puntaje mínimo (owner, v2.1).
- **Plata:** clear + 1 contrato del cuarto cumplido.
- **Oro:** clear + 2 contratos del cuarto cumplidos.
- El score y la medalla guardan best por nivel y se muestran junto al nuevo resultado. La medalla es la segunda versión del nivel, no un registro paralelo.

## 13. Arquitectura técnica

- **Multi-archivo (rompe el single-HTML):** módulos reales bajo `src/` con separación de responsabilidades, integrados por un build local (bundler mínimo o ES modules servidos por el server local `http://127.0.0.1:8733` — nunca `file://`).
  - `src/shading/` — luz (sunDir, exposure, sombras, fill de T1), outline inverted hull, color/luma.
  - `src/scene/` — cuartos, props, relocation de cinemáticas, sky de día, miniaturas 3D del stage select.
  - `src/physics/` — tren, camión, bola y arco, hull rule, escombro, weakpoints.
  - `src/audio/` — motor de 5 estados + sfx, caracterización juguete.
  - `src/ui/` — HUD, menús, contrato, resultados, logo.
  - `src/game/` — `LEVELS` (vía, obstáculos, forks, drops, rescates, contratos, speeds), scoring, estados de partida.
- **Los invariantes medidos no se tocan al migrar** (línea de regresión): exposure 0.9, outline 2.5 px @ 720p con contador, hull 2.6 + radio, relocation con restauración exacta, cámara 11.5/6.2/50/15/1.6, staging ring 62–86 m, 5 de 5 estados de audio con 0 errores en 15 s de juego a 1280×720.
- **QA local:** los 13 compuertas del RUNBOOK (`convoy-qa/RUNBOOK.md`) siguen siendo el estándar de verificación por turno; sin reloj externo ni rúbrica de terceros. El agente local ve (capturas) y corre (playwright) cada pieza antes de declarar Done.

## 14. Pipeline de assets (nuevo)

Dos fuentes de producción, con compuertas antes de integrar:

1. **Blender — modelos y bakes:**
   - Modelos low-poly 1:20: muebles, juguetes obstáculo, rescates despertados, props de la casa que registra el paso.
   - Bakes de siluetas (AO/normal para outline-compatible: geometría con normales limpias donde el hull lo pida) y texturas pintadas en la paleta v16 (roles por superficie), según §16.5.
   - Exporta a formato del build (GLB/binario o geometría embebida según lo que el módulo `src/scene/` consuma); cada asset sale con recuento de bytes y polybudget.
2. **Draw Things — pintura y emoción del look:**
   - Referencias/pintura de la emoción del look: páginas del cuento para menús (§8), cielo de día con nubes, cartas de transición, logo y variantes.
   - No alimenta texturas 3D directas; alimenta 2D (UI/branding) y especificación de color que el modelo 3D ejecuta.
3. **Compuertas de integración (política-assets):**
   - Registro en `ASSETS.md` (una fila por asset: fuente, autor, licencia, fecha, dónde se usa); los generados localmente también se registran.
   - Licencias permitidas solo (CC0, MIT, Apache-2.0, BSD, OFL); servicios de generación con términos leídos antes de gastar.
   - Un asset entra al build solo si no rompe las invariantes de §13 (outline, hull, relocation, exposure, tamaño de buffer) — verificado por runbook, no por confianza.
   - Sin assets de terceros sin licencia; nada de nombres/diseños de terceros.

## 15. Roadmap v2.1

Primero se prueba si divierte y cuánto cuesta el arte; después se construye. La línea de regresión de conducta es la de §13; las cifras atadas a la escena (11 props, ~738 meshes) se vuelven a medir con los cuartos nuevos.

| Etapa | Qué hace | Done medible |
|---|---|---|
| T-0 · Reglas | Aprobar las reglas (hecho el 2026-12-08) | Ninguna contradicción; ficha regenerada |
| T-G · Prototipo gris | Descartable, sobre el build actual: un ramal y un rescate. 3 personas, 2 partidas cada una, sin explicación | Al menos 2 de 3 reintentan sin que se lo pidan y al menos 2 de 3 cambian de ruta o de rescate explicando por qué. Si falla: rediseñar y probar una vez más; segundo fallo: frenar |
| T-B · Un cuarto Blender | Un cuarto completo, con tope de horas fijado antes | Horas, peso, carga, draw calls y fps medidos en navegador con GPU |
| T-M · Migración | Multi-archivo (§13), `LEVELS` como datos separados de las mallas | Misma conducta; línea de regresión en verde |
| T2 · Escala, camión y bola | Escala 1:20 y arco del swing sobre la escena definitiva | Hull 2.6 + radio verificado; encuadre re-medido |
| T-E · Economía | Ramales, rescates, contratos y medallas; weakpoint al final | Cada objetivo se puede cumplir y fallar, comprobado jugando |
| T-C · Cuartos | L1 a L3, después L4 a L6 | Cada cuarto jugable dentro del presupuesto medido en T-B |
| T4 a T7 · Identidad | Inglés, logo y HUD, menús 3D, audio | Criterios de §8, §10 y §11 en 1280×720 y 700×360 |
| T8 · QA completo | Todas las compuertas del RUNBOOK | Todas PASS con evidencia; una partida completa jugada a mano |

## 16. Decisiones cerradas (owner, 2026-12-08)

1. **Fantasía del paquete: SOLO SILUETA.** El tren lleva algo cuya forma se insinúa (silueta, reflejos) pero nunca se muestra ni se nombra. Siembra en L1: el paquete se ve una vez, de perfil.
2. **Tono del final: AGRIDULCE.** El cuarto destrozado permanece; el paquete lo resarce. Caja de música tenue sobre la destrucción, cero texto.
3. **Dificultad: BRONCE Y CRECIENDO.** Piso de bronce accesible; los contratos por cuarto son el desafío superior (re-juego).
4. **Nombre comercial: RESCUE EXPRESS.** El build sigue llamándose Convoy Breaker internamente (histórico de repo); la marca del juego es Rescue Express.
5. **T-assets: LO MÁS ESTÉTICO POSIBLE — cuartos completos en Blender, recorrido interactivo.** Cada habitación modelada en Blender (1:20, low-poly v16 palette, texturas pintadas), exportada para web (GLTF o equivalente embebido), con el recorrido del tren/jugador interactivo dentro del cuarto real. Corre en web: assets web-loadables, sin instancias pesadas. "Recorrido interactivo" = jugar dentro del cuarto, sin paseo libre.
6. **Ramales (v2.1):** el tren sigue la ruta que elige el camión.
7. **Bronce (v2.1):** terminar el nivel, sin puntaje mínimo.
8. **Prueba de juego (v2.1):** 3 personas que no conozcan el juego.
