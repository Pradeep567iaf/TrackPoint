import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const outputDirectory = fileURLToPath(new URL("../tracking/static/dashboard", import.meta.url));

export default defineConfig({
  base: "/static/dashboard/",
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: outputDirectory,
    emptyOutDir: true,
    lib: {
      entry: fileURLToPath(new URL("./src/main.jsx", import.meta.url)),
      formats: ["es"],
      fileName: "app",
      cssFileName: "app",
    },
  },
});
