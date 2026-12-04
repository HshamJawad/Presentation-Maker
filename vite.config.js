import { defineConfig } from "vite";

export default defineConfig({
  // Relative asset paths support GitHub Pages project sites.
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true
  }
});
