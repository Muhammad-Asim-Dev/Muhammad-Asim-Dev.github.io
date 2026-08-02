import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  /*
   * Repository is:
   * Muhammad-Asim-Dev.github.io
   *
   * Production URL is the domain root:
   * https://muhammad-asim-dev.github.io/
   */
  base: "/",

  plugins: [
    react(),
    tailwindcss(),
  ],

  build: {
    outDir: "dist",
    assetsDir: "assets",
    emptyOutDir: true,
    sourcemap: false,
  },
});