import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Para GitHub Pages: cambia "REPOSITORIO" por el nombre de tu repo.
// Ejemplo: si tu repo es https://github.com/usuario/mbk-site,
//   base debe ser "/mbk-site/"
// Si despliegas en la raíz (usuario.github.io), deja base: "/".
export default defineConfig({
    plugins: [react()],
    base: "./",
});
