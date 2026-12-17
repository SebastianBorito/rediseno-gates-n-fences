import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// El código fuente vive en app/ y el resultado se escribe en la raíz del
// repositorio, porque GitHub Pages publica lo que hay ahí (rama main, /root).
export default defineConfig({
  base: "./", // rutas relativas: funciona en usuario.github.io/cualquier-nombre/
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "..",
    emptyOutDir: false, // no borrar docs/ ni README.md
    rollupOptions: {
      output: {
        // nombres fijos: cada compilación reemplaza a la anterior
        entryFileNames: "assets/app.js",
        chunkFileNames: "assets/[name].js",
        assetFileNames: "assets/app[extname]",
      },
    },
  },
});
