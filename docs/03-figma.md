# 03. Prototipo de Figma

- **Enlace al archivo** (Figma Make, "Arreglar página web"): https://www.figma.com/make/UNmv2JlCEPWPKGS6mEi5R4/Arreglar-p%C3%A1gina-web
- **Flujo principal:** Inicio → Catálogo → Producto → Estimado → Solicitud final → Solicitud guardada

Los textos están en inglés porque el sitio original y sus clientes son de Estados Unidos.

## Pantallas

### Pantalla 1: Inicio

![Inicio](figma/01-inicio.png)

- **Para qué sirve:** presenta la empresa y lleva a las tres categorías.
- **Textos exactos:** "Gates made to stand apart.", "Explore our work", "Start your project", "One source. Every detail.", "Driveway Gates", "Gate Automation", "Fences & Railings", "View collection", "Request a quote".
- **Qué pasa al tocar cada botón:** "Explore our work" baja a las categorías. "View collection" abre el Catálogo en esa categoría. "Start your project", "Request a quote", "Discuss your project" y "View prices & quote" abren el Estimado.

### Pantalla 2: Catálogo

TODO: captura del Figma en `figma/02-catalogo.png`

- **Para qué sirve:** comparar los productos de una categoría y cambiar de categoría.
- **Textos exactos:** "Product catalog", "A gate for every entrance.", "Gates", "Openers", "Fences & Railings", "View products", "Need a custom design?", "Request a quote".
- **Qué pasa al tocar cada botón:** las pestañas cambian de categoría. "View products" abre el Producto. La X vuelve al Inicio.

### Pantalla 3: Producto

TODO: captura del Figma en `figma/03-producto.png`

- **Para qué sirve:** ver la descripción, las características y los usos de un producto.
- **Textos exactos:** "Back to Gates" (cambia según la categoría), "Request a quote", "Call 305 696 0419", "Product details", "Ideal for", "Ready to plan your project?", "Build my estimate".
- **Qué pasa al tocar cada botón:** "Back to..." regresa al Catálogo. "Request a quote" y "Build my estimate" abren el Estimado con ese producto ya elegido.

### Pantalla 4: Estimado

TODO: captura del Figma en `figma/04-estimado.png`

- **Para qué sirve:** elegir un producto y ver su rango de precio y los descuentos.
- **Textos exactos:** "Build your estimate.", "Select a product", "Your selection", "Estimated range", "Request final quote", "More value for complete projects.".
- **Qué pasa al tocar cada botón:** tocar un producto actualiza el rango. "Request final quote" baja al formulario.

### Pantalla 5: Solicitud final

TODO: captura del Figma en `figma/05-solicitud.png`

- **Para qué sirve:** dejar los datos de contacto y del proyecto.
- **Textos exactos:** "Tell us about your project.", "Full name *", "Email address *", "Phone number *", "Project ZIP code *", "Approximate dimensions", "How should we contact you?", "Project details", "Send quote request".
- **Qué pasa al tocar cada botón:** "Send quote request" guarda la solicitud y muestra "Request saved". Si falta un campo obligatorio, el navegador señala cuál.

La confirmación "Request saved" y la lista "Your requests" no están en el Figma. Ver [05-sprints.md](05-sprints.md).

## Cambios del P2 respecto a la interfaz original

| Cambio | Dato que lo justifica (con su n) | Pantalla |
|---|---|---|
| Tres categorías visibles en el inicio | TODO | Inicio |
| Catálogo con pestañas por categoría | TODO | Catálogo |
| Página propia para cada producto | TODO | Producto |
| Rango de precio antes de pedir la cotización | TODO | Estimado |
| Formulario en lugar de solo un correo | TODO | Solicitud final |
