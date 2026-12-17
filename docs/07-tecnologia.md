# 07. Tecnología

## Qué usamos y por qué

El prototipo se hizo en Figma Make, que genera una aplicación en React con TypeScript, Tailwind y Vite. Seguimos con ese mismo código y lo publicamos en GitHub Pages. Para los últimos cambios usamos Claude.

- **Ventaja:** la app publicada sale del mismo código que el prototipo, así que se ve casi igual.
- **Limitación:** para cambiar algo hay que tener Node y compilar. Tampoco hay servidor: cada solicitud queda solo en el navegador de quien la hizo.

## Cómo se ejecuta

Se necesita [Node](https://nodejs.org) 22.12 o más reciente.

```
cd app
npm install
npm run dev
```

La terminal muestra una dirección local para abrir en el navegador. Abrir `index.html` con doble clic no funciona.

## Cómo se publica

GitHub Pages desde la rama `main` y la carpeta raíz: *Settings → Pages → Deploy from a branch → main → /(root)*.

URL: https://sebastianborito.github.io/rediseno-gates-n-fences/

Para publicar un cambio:

1. Editar los archivos de `app/src/`.
2. Ejecutar `npm run build` dentro de `app/`. Esto actualiza `index.html` y `assets/` en la raíz. El aviso sobre `outDir` es normal.
3. Subir todo a `main`. Se publica en uno o dos minutos.

## Qué tendría que saber otra persona para seguir

- `app/src/App.tsx` tiene las pantallas y los datos. Al inicio están los productos (`catalog`), sus textos (`productDetails`) y los precios de ejemplo (`quotePricing`).
- Dentro del mismo archivo, `Catalog`, `ProductPage` y `QuotePage` son las pantallas, y `App` es el inicio y decide cuál se ve.
- `app/src/storage.ts` guarda y lee en `localStorage`: `gnf-quotes` para las solicitudes y `gnf-easy-reading` para la lectura fácil.
- `app/src/index.css` tiene los estilos. Lo que agregamos al prototipo está al final, separado por un comentario.
- `index.html` y `assets/` de la raíz se generan solos. Si se editan a mano, la siguiente compilación borra el cambio.
- Las fotos y las tipografías se cargan de internet.

El repositorio no usa claves, tokens ni contraseñas.
