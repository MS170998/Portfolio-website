import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  assetsInclude: ["**/*.glb"],
  build: {
    // The Three.js chunk (~214 kB gzipped) is lazy-loaded after the page is idle,
    // so it never blocks first paint.
    chunkSizeWarningLimit: 900,
  },
});
