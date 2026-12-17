---
version: alpha
name: Gates N Fences
description: Elegante y sobria, como un estudio de arquitectura.
colors:
  primary: "#17221c"
  on-primary: "#ffffff"
  accent: "#e9bd69"
  accent-on-dark: "#efc878"
  accent-on-light: "#8a5e18"
  surface: "#f5f3ee"
  surface-alt: "#ffffff"
  on-surface: "#17221c"
  on-surface-muted: "#526057"
  line: "#c9c8c1"
  error: "#b3261e"
  focus: "#b07a1f"
typography:
  display:
    fontFamily: Libre Caslon Display
    fontSize: 42px a 80px según la pantalla
    lineHeight: 0.96
  body:
    fontFamily: DM Sans
    fontSize: 14px a 18px
    lineHeight: 1.75
  label:
    fontFamily: DM Sans
    fontSize: 11px
    fontWeight: 700
rounded:
  md: 0px
spacing:
  touch-target: 44px
components:
  button-gold:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-surface}"
    height: 50px
  button-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    height: 50px
---

# DESIGN.md

Sistema visual de la app. Los valores salen del código del prototipo de Figma Make y están en `app/src/index.css` y `app/src/App.tsx`.

## Overview

Verde muy oscuro, crema y dorado, con títulos grandes en serifa y fotos amplias. Todo con esquinas rectas. TODO: relacionarlo con su persona en una frase.

## Colors

- **Verde oscuro (`primary`):** texto, secciones oscuras y botón de enviar.
- **Dorado (`accent`):** botón principal y franjas de llamada a la acción, siempre con texto oscuro encima.
- **Dorado oscuro (`accent-on-light`):** etiquetas pequeñas sobre fondo crema.
- **Crema (`surface`):** fondo general. El blanco es para tarjetas y formulario.

## Typography

Libre Caslon Display para títulos y DM Sans para el resto, las dos de Google Fonts. Las etiquetas del prototipo miden entre 8 y 11 px, menos de los 16 px que recomienda el curso. Se conservaron por fidelidad, y "Easy reading" sube todo el texto a 18 px o más.

## Layout

**Vista:** `todas`. En celular es una columna. En computador, las categorías van en 3 columnas, el catálogo en 4 y el estimado pone la selección al costado.

## Components

- **Botón:** 50 px de alto, dorado, oscuro o solo con borde.
- **Pestaña:** 44 px de alto. La activa tiene fondo oscuro.
- **Tarjeta de producto:** foto, tipo, nombre y "View products".
- **Opción del estimado:** la elegida tiene borde dorado y el círculo lleno.
- **Campo:** 50 px de alto, con borde dorado al escribir.
- **Barra inferior:** aviso del proyecto y botón "Easy reading".

## Do's and Don'ts

- Sí: texto oscuro sobre dorado.
- Sí: objetivos táctiles de 44 px o más.
- No: comunicar algo solo con color.
- No: esquinas redondeadas.
