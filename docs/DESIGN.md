---
version: alpha
name: TODO nombre de la app
description: TODO una frase sobre cómo debe sentirse la interfaz (por ejemplo, "clara y tranquila, para estudiantes con prisa").
colors:
  primary: "#8f0000"
  on-primary: "#ffffff"
  surface: "#ffffff"
  surface-alt: "#f6f1f1"
  on-surface: "#222222"
  on-surface-muted: "#555555"
  line: "#cccccc"
  success: "#2e7d32"
  error: "#c62828"
  focus: "#1565c0"
  frame: "#222222"
  backdrop: "#e6e6e6"
typography:
  title:
    fontFamily: Arial
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: Arial
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Arial
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.3
rounded:
  sm: 4px
  md: 8px
  frame: 44px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  touch-target: 44px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
  phone-frame:
    backgroundColor: "{colors.backdrop}"
    borderColor: "{colors.frame}"
    rounded: "{rounded.frame}"
    width: 390px
    height: 844px
    border: 12px
---

# DESIGN.md

Sistema visual de la app, en el formato [DESIGN.md](https://github.com/google-labs-code/design.md). El agente lo lee antes de escribir CSS. Los valores del encabezado son los normativos y deben coincidir con `css/tokens.css`.

TODO: reemplacen los valores de ejemplo del encabezado por los de su Figma (en Figma: seleccionar un elemento → panel derecho → Fill, Text y Auto layout). Los de ejemplo son los colores de la UDLA.

## Overview

TODO: cómo debe sentirse la interfaz y para quién (de su persona).

## Colors

TODO: para qué se usa cada color (por ejemplo, "primary solo para el botón principal de cada pantalla"). Revisen el contraste del texto con [WebAIM](https://webaim.org/resources/contrastchecker/): 4,5:1 como mínimo.

## Typography

TODO: qué tipografía usa su Figma y en qué tamaños. Si es de Google Fonts, el agente la carga desde `index.html`; si no, usen Arial.

## Layout

Celular primero (390 px de ancho), una columna.

**Vista:** TODO: elijan una y borren la otra.

- `todas`: su Figma tiene versión de computador o la app debe verse bien en los dos. Describan cómo cambia en escritorio.
- `celular`: su Figma es solo de teléfono. No se diseña versión de escritorio: en el computador la app se ve dentro de un marco de celular (`phone-frame`). Se activa con `data-vista="celular"` en la etiqueta `<html>` de `index.html`.

## Components

TODO: botones, tarjetas, campos y mensajes de su Figma, con sus estados (normal, presionado, desactivado, error).

## Do's and Don'ts

- Sí: un solo botón principal por pantalla.
- Sí: objetivos táctiles de 44 px o más y letra de 16 px o más.
- No: comunicar algo solo con color (agregar texto o ícono).
- TODO: sus propias reglas.
