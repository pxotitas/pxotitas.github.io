import { resolve } from "node:path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { sharedHead } from "./vite/shared-head";
import { pages } from "./vite/pages";

export default defineConfig({
  plugins: [vue(), sharedHead()],
  base: "/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(pages.map((page) => [page, resolve(__dirname, page === "home" ? "index.html" : `${page}/index.html`)])),
    },
  },
  server: { host: "0.0.0.0" },
});
