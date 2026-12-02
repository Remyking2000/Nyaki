import { defineConfig } from "vite";
export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "laces-n-heels/index.html",
        "remy-events/index.html",
        "wholesale-supply/index.html",
      ],
    },
  },
});
