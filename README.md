# Proyecto del Progreso 3 de HCI (UDLA)

Plantilla para construir, por sprints y con ayuda de la IA, la aplicación web de su proyecto: la misma interfaz que evaluaron en el Progreso 1 y midieron en el Progreso 2, ahora funcionando.

> Ejemplo completo (caso del cubículo de la biblioteca): [hci-proyecto-ejemplo](https://github.com/AndSanG/hci-proyecto-ejemplo), [ver publicado](https://andsang.github.io/hci-proyecto-ejemplo/)

<!-- Al usar la plantilla, cambien el título por el nombre de su app y completen esta línea: -->
**Equipo:** TODO: NRC, número de equipo e integrantes.

**URL:** TODO: su URL publicada

## Qué va dónde

| Qué | Dónde | De dónde lo sacan |
|---|---|---|
| Problema, interfaz original y qué es "funcionando" | [docs/00-proyecto.md](docs/00-proyecto.md) | Progreso 1 |
| Persona, escenario, hallazgos heurísticos | [docs/01-persona.md](docs/01-persona.md) | Progreso 1 |
| Encuesta, entrevistas y métricas (línea base) | [docs/02-investigacion.md](docs/02-investigacion.md) | Progreso 2 |
| Pantallas, textos y capturas del Figma | [docs/03-figma.md](docs/03-figma.md) y [docs/figma/](docs/figma/) | Progreso 2 (Taller de Figma y Funcionamiento) |
| Colores, tipografía y espaciado | [docs/DESIGN.md](docs/DESIGN.md) y [css/tokens.css](css/tokens.css) | Su Figma |
| Historias de usuario y plan de sprints | [docs/04-backlog.md](docs/04-backlog.md) | Taller ágil (semana 11) |
| Lo que pasa en el sprint | [docs/05-sprints.md](docs/05-sprints.md) | Semana 12 (sprint 1) |
| Declaración de uso de IA | [docs/06-ia.md](docs/06-ia.md) | Cada sesión con la IA |
| Tecnología: qué usaron, cómo se ejecuta y cómo se publica | [docs/07-tecnologia.md](docs/07-tecnologia.md) | Su elección (obligatorio) |
| Instrucciones para el agente | [AGENTS.md](AGENTS.md) | Ya está escrito: no lo cambien salvo que el docente lo pida |
| Prompts listos | [prompts/](prompts/) | Para copiar y pegar |
| Skills de diseño y evaluación heurística | [.agents/skills/](.agents/skills/) | Ya están: el agente las usa al diseñar una pantalla y al revisar |
| La aplicación | `index.html`, `css/`, `js/` | La construye el agente, la revisan ustedes |
| Nombre e ícono para instalarla en el celular | `manifest.json` e `img/` | Su Figma (el ícono de la app) |

## Paso 1. Su copia del repositorio

1. Arriba a la derecha: **Use this template → Create a new repository**.
2. Dueño: uno de ustedes. Nombre corto (por ejemplo, `reservas-biblioteca`). **Public** (GitHub Pages gratis necesita repositorio público).
3. En su repositorio: **Settings → Collaborators → Add people** y agreguen a los demás integrantes.

## Paso 2. Dónde trabajar

El proyecto es HTML, CSS y JavaScript sin instalar nada: funciona igual en las tres opciones.

| Opción | Cómo se abre | A favor | Restricciones |
|---|---|---|---|
| **Codespaces** (laboratorio) | En su repositorio: **Code → Codespaces → Create codespace on main** | Todo en el navegador, sin instalar nada; trae Copilot | Cuota gratuita de unas 120 horas-núcleo al mes (unas 60 h con la máquina de 2 núcleos): **deténganlo al terminar** (Codespaces → ⋯ → Stop). Necesita buena conexión |
| **VS Code en su computador** (casa) | Clonen con [GitHub Desktop](https://desktop.github.com) (File → Clone repository) y ábranlo en VS Code | Sin conexión, con cualquier agente (Copilot, Claude Code, Cursor) | Hay que instalar VS Code y git, e iniciar sesión en GitHub. En el laboratorio, cierren sesión al salir |
| **Sin editor** | En su repositorio, tecla `.` (abre github.dev) y un chat de IA aparte | Sirve en cualquier computador | La IA no ve sus archivos: péguenle los docs y el prompt de [prompts/](prompts/) |

Para ver la app mientras trabajan: abran `index.html` en el navegador (doble clic) o, en VS Code y Codespaces, con la extensión **Live Server** (clic derecho en `index.html` → *Open with Live Server*).

**Copilot gratis:** con la cuenta de estudiante de [GitHub Education](https://education.github.com/pack) tienen Copilot Pro sin costo y más cuota de Codespaces.

### Si prefieren otra tecnología

La plantilla es el camino recomendado, pero pueden usar otra con la que se sientan más cómodos. Por ejemplo:

- React, Vite o Svelte;
- Flutter web;
- un generador como Figma Make, Lovable, v0 o Bolt.

También eligen la IA, dónde publicar (GitHub Pages, Netlify, Vercel, Firebase Hosting u otro) y cómo guardar los datos (localStorage, un JSON, Firebase, Supabase o datos simulados).

Lo que no cambia:

1. **El proyecto queda documentado en `docs/`** de este repositorio. Si usan un generador sin código, el repositorio guarda igual los docs, el enlace al proyecto y lo que puedan exportar.
2. **`docs/07-tecnologia.md`** dice qué usaron y por qué, cómo se ejecuta y cómo se publica. El agente lo lee antes de construir.
3. **Nunca suban claves, tokens ni contraseñas** al repositorio.

## Paso 3. Llenen los docs (antes de construir)

El agente construye con lo que ustedes le dan. Si los docs están vacíos, va a inventar, y lo inventado no cuenta como evidencia.

1. Completen cada archivo de `docs/` con lo que ya tienen del P1, del P2 y del Taller ágil. Cada `TODO:` es algo por completar: bórrenlo cuando lo llenen.
2. Exporten de Figma las pantallas del flujo principal (seleccionar el marco → Export → PNG) y súbanlas a `docs/figma/`.
3. Copien los colores y la tipografía de su Figma en `docs/DESIGN.md`.
4. En `docs/DESIGN.md`, sección *Layout*, elijan la **vista** (ver abajo).

### Si su Figma es solo una app de teléfono

No hace falta diseñar una versión para computador. Elijan **Vista: celular** en `docs/DESIGN.md` y el agente pone `data-vista="celular"` en la primera línea de `index.html` (`<html lang="es" data-vista="celular">`). Es el mismo HTML:

- en el celular se ve a pantalla completa, como una app;
- en el computador del laboratorio aparece centrada dentro de un marco de celular de 390 × 844, así se puede abrir y probar en los dos (el punto 1 de "funcionando").

Si su Figma sí tiene versión de computador, o la app se usa en los dos, dejen **Vista: todas**.

Antes de entregar busquen `TODO:` en `docs/`, en `index.html` y en este README (en VS Code: Ctrl o Cmd + Shift + F). No debe quedar ninguno. (`AGENTS.md` y `prompts/` lo nombran a propósito: esos no se tocan.)

## Paso 4. Construyan por sprints con el agente

Cada sprint dura una semana. Por cada historia del sprint:

1. **Pídanla:** abran el chat del agente y peguen [prompts/02-historia.md](prompts/02-historia.md) con el id de la historia (la primera vez, antes, [prompts/01-arrancar.md](prompts/01-arrancar.md)).
2. **Revísenla:** ábranla en el navegador y en el celular y pasen la lista de [prompts/03-revisar.md](prompts/03-revisar.md). Si algo no cumple, pídanle al agente que lo corrija diciendo qué y por qué.
3. **Guarden:** un commit por historia, con el id en el mensaje (`H3: elegir la hora`). En Codespaces o VS Code: panel *Source Control* → mensaje → *Commit* → *Sync*.
4. **Anoten:** el agente actualiza `docs/05-sprints.md` y `docs/06-ia.md`; ustedes revisan que lo escrito sea cierto.

Al cerrar el sprint: [prompts/04-cerrar-sprint.md](prompts/04-cerrar-sprint.md).

Al inicio de cada clase les pregunto **¿cómo van?**: qué hicieron, qué sigue y qué los frena. Tengan la URL abierta.

## Paso 5. Publicar

### GitHub Pages (mínimo, lo que se pide)

1. En su repositorio: **Settings → Pages**.
2. *Source*: **Deploy from a branch**. *Branch*: **main** y **/(root)**. **Save**.
3. Esperen 1 o 2 minutos y recarguen: aparece la URL `https://usuario.github.io/nombre-del-repo/`.
4. Ábranla en el celular. Cada commit que suban a `main` se publica solo en 1 o 2 minutos.

¿Sale 404? Esperen otro minuto y revisen que `index.html` esté en la raíz del repositorio, con ese nombre y en minúsculas.

### Instalarla en el celular (opcional)

Con la URL publicada se puede agregar a la pantalla de inicio y abre sin la barra del navegador, como una app:

- **Android (Chrome):** menú ⋮ → *Agregar a la pantalla principal* (o *Instalar app*).
- **iPhone (Safari):** botón Compartir → *Agregar a inicio*.

Antes, cambien en `manifest.json` el nombre (`name` y `short_name`, el de su app) y el color (`theme_color`, el `--color-primary` de `css/tokens.css`), y reemplacen `img/icono-192.png` e `img/icono-512.png` por el ícono de su app exportado de Figma en PNG cuadrado de 192 y 512 px. Se lo pueden pedir al agente.

### Netlify (opcional)

1. Entren a [app.netlify.com](https://app.netlify.com) con su cuenta de GitHub.
2. **Add new site → Import an existing project → GitHub** y elijan su repositorio.
3. *Build command*: vacío. *Publish directory*: `.` (un punto). **Deploy**.
4. La URL es `https://nombre.netlify.app` (se cambia en *Site configuration → Change site name*). Cada commit a `main` se publica solo.

Sin cuenta de GitHub conectada también sirve arrastrar la carpeta del proyecto a [app.netlify.com/drop](https://app.netlify.com/drop), pero así no se actualiza con los commits.

### Vercel (opcional)

1. Entren a [vercel.com](https://vercel.com) con su cuenta de GitHub.
2. **Add New → Project → Import** su repositorio.
3. *Framework Preset*: **Other**. Sin *Build Command* ni *Output Directory*. **Deploy**.
4. La URL es `https://nombre.vercel.app`. Cada commit a `main` se publica solo.

Ninguna de las tres necesita archivos de configuración. Si usan Netlify o Vercel, pongan esa URL arriba en este README.

## Uso de IA

Se permite y se espera, pero se declara: `docs/06-ia.md` dice qué herramienta usaron, para qué y qué corrigieron ustedes. Antes de entregar revisen que no quede texto de la IA sin editar (respuestas del chat pegadas, "Lorem ipsum", `TODO:`).
