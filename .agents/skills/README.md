# Skills de diseño

Dos skills (instrucciones que el agente carga cuando las necesita) para diseñar y evaluar la interfaz con el mismo método del curso:

| Skill | Para qué | Cuándo |
|---|---|---|
| [interface-design](interface-design/SKILL.md) | Decidir qué va en cada pantalla a partir de la persona, con la razón de cada decisión (patrones de Tidwell) | Antes de construir una pantalla que el Figma no resuelve o cuando quieren cambiar una |
| [interface-evaluation](interface-evaluation/SKILL.md) | Evaluación heurística con las 10 de Nielsen, gravedad de cada problema y qué corregir primero | Al revisar antes de publicar (`prompts/03-revisar.md`) y antes de las pruebas de la semana 15 |

Están en `.agents/skills/`, la carpeta común de skills: la leen solos GitHub Copilot (VS Code y Codespaces), Cursor y Codex. Para Claude Code, que solo mira `.claude/skills/`, ahí hay un enlace a cada una (no las copien: se editan aquí). Con otro agente o un chat, péguenle el `SKILL.md` y pídanle que lo siga. Están en inglés; el agente responde en español (`AGENTS.md`).

Fuente: [ux-compass](https://github.com/AndSanG/ux-compass), licencia CC BY 4.0. No las cambien: si algo no calza con su proyecto, díganlo en clase.
