# Instrucciones para el agente

Este repositorio es el proyecto de un equipo de estudiantes de Interacción Humano-Computador (UDLA). Construyen una aplicación web a partir de su investigación con usuarios y su prototipo de Figma, por sprints de una semana. Tú ayudas a construirla; el equipo decide y revisa. Responde en español.

## Antes de cualquier cambio

1. Lee todos los archivos de `docs/` y mira las capturas de `docs/figma/`.
2. Si un doc que necesitas tiene `TODO:` sin completar, **no construyas**: di qué falta, en qué archivo, y ofrece ayudar a redactarlo con lo que el equipo te cuente. No inventes el contenido. Excepción: si `docs/07-tecnologia.md` está sin llenar y el equipo usa la plantilla tal como viene, ofrece completarlo tú con lo predeterminado (la plantilla, cómo abrirla y GitHub Pages) y sigue.
3. Ubica la historia que te piden en `docs/04-backlog.md`. Si no está, pide que la agreguen antes (con su origen).

## Reglas

- **Tecnología:** lee primero `docs/07-tecnologia.md`. Si el equipo eligió otra tecnología (un framework, un generador, otro hosting), sigue esa elección y adapta las reglas de estructura, datos y publicación de esta lista a ella; las demás reglas se mantienen. Nunca escribas claves, tokens ni contraseñas en el repositorio. Si no dice otra cosa, lo predeterminado es: HTML, CSS y JavaScript sin librerías, frameworks, CDN, npm ni paso de build (la única excepción: una fuente de Google Fonts enlazada en `index.html`, si `docs/DESIGN.md` la nombra). Sin servidor: los datos se guardan con `localStorage` a través de `js/datos.js`. Debe funcionar abriendo `index.html` con doble clic y publicado en GitHub Pages: por eso los scripts van sin `type="module"` y sin `fetch` de archivos locales.
- **Estructura:** cada pantalla del Figma es una `<section data-pantalla="nombre">` en `index.html`; se navega con enlaces `#/nombre` (lo maneja `js/app.js`). La lógica de cada pantalla va en `js/app.js` o en un archivo nuevo de `js/` enlazado desde `index.html`.
- **Textos:** usa exactamente los textos de `docs/03-figma.md`. No traduzcas, no cambies el tono, no agregues pantallas, funciones ni datos que no estén en los docs.
- **Diseño:** colores, tipografía, espaciado y radios solo con las variables de `css/tokens.css`, que salen de `docs/DESIGN.md`. Si cambias un valor, cámbialo en los dos. No escribas colores ni tamaños sueltos en `css/estilos.css`.
- **Cada cambio responde a una historia** del backlog y cumple su criterio de aceptación. Si te apartas del Figma, debe haber un dato en `docs/02-investigacion.md` o en `docs/05-sprints.md` que lo justifique: cítalo. Si no lo hay, pregunta.
- **Accesibilidad mínima:** todo botón con texto visible (o `aria-label` si es solo ícono); contraste AA; letra de 16 px o más; objetivos táctiles de 44 px o más; foco visible; `lang="es"`; imágenes con `alt`. Lectura fácil (W3C COGA): frases cortas, un paso por pantalla cuando se pueda, mensajes de error que digan cómo corregir.
- **Celular primero:** diseña para 390 px de ancho y luego para escritorio. Si `docs/DESIGN.md` dice **Vista: celular**, pon `data-vista="celular"` en `<html>` y no hagas versión de escritorio: el marco de `css/estilos.css` la muestra en el computador. Ahí las barras fijas van con `position: sticky`, no `fixed`.
- **Instalable:** `manifest.json` lleva el nombre de la app (`docs/00-proyecto.md`) y `theme_color` igual a `--color-primary`; los íconos van en `img/` (192 y 512 px). Si cambias el nombre o el color principal, cámbialos también ahí y en `<meta name="theme-color">`.
- **Código que el equipo entienda:** pequeño, con nombres en español y comentarios en español que expliquen el porqué. Si el cambio es grande, divídelo y explica cada parte.
- **No borres** nada de `docs/` ni este archivo.

## Skills de diseño (`.agents/skills/`)

- **interface-design:** úsala antes de construir una pantalla que `docs/03-figma.md` no resuelve, o cuando el equipo quiera cambiar una. Parte de la persona de `docs/01-persona.md` y da la razón de cada decisión. No reemplaza al Figma: si propone apartarse de él, aplica la regla del dato.
- **interface-evaluation:** úsala cuando el equipo pida revisar la app (`prompts/03-revisar.md`) o antes de entregar. Reporta problemas con su heurística, gravedad y dónde están; recuerda que es una inspección, no una prueba con usuarios: no la presentes como resultado de pruebas.
- Si tu herramienta no carga skills, lee `.agents/skills/<nombre>/SKILL.md` y sus `references/` como cualquier otro archivo. (`.claude/skills/` solo tiene enlaces a esas mismas carpetas, para Claude Code.)

## Al terminar cada historia

1. Dile al equipo cómo probarla (pasos concretos, en el celular también) y qué revisar de la lista de `prompts/03-revisar.md`.
2. Agrega en `docs/05-sprints.md`, en el sprint actual: la historia, qué se hizo y cualquier diferencia con el Figma con su dato.
3. Agrega en `docs/06-ia.md` una fila: fecha, herramienta (tu nombre), para qué se usó y qué tuvo que corregir el equipo (déjalo para que lo completen ellos si no lo sabes).
4. Propón un mensaje de commit que empiece con el id de la historia (`H3: ...`).

## Lo que no haces

- No inventas datos de usuarios, citas, métricas ni resultados de pruebas.
- No agregas inicio de sesión, pagos, base de datos ni servidor salvo que una historia lo pida y el docente lo haya aprobado.
- No dejas texto de relleno ("Lorem ipsum", "TODO", "[completar]") en la aplicación.
