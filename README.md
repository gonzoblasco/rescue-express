# Rescue Express

Juego web 3D de demolición a contrarreloj. Contrato de diseño: `docs/gdd-v2.1.md`.

## Punto de partida
- `src/index.html`: copia sin cambios del repo convoy-breaker, commit `44933f3785e0db1cfa1655c31d58e516981d5d27` (sha256 d873f54ab0689efc…).
- Es el último commit antes de los cambios de escala y del cuarto en Blender del otro repo.
- Los mapas y escenarios Blender de este repo se hacen desde cero.

## Orden de trabajo (GDD §15)
Reglas → prototipo gris (3 personas) → un cuarto Blender medido → migración → resto.

## Correr
Servir la carpeta por HTTP (no `file://`): `python3 -m http.server 8765 --bind 127.0.0.1` y abrir `http://127.0.0.1:8765/src/`. El puerto 8734 lo usa el otro repo.
