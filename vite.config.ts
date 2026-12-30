import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/** Serves /sitemap.xml in development; the production build writes it to dist/. */
function sitemapDevPlugin(): Plugin {
  return {
    name: "vk-gold-sitemap",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/sitemap.xml", (_req, res, next) => {
        server
          .ssrLoadModule("/src/seo/site-files.ts")
          .then((mod) => {
            res.setHeader("Content-Type", "application/xml; charset=utf-8");
            res.end(mod.renderSitemap());
          })
          .catch(next);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), sitemapDevPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/framer-motion")) {
            return "vendor-motion";
          }
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router")
          ) {
            return "vendor-react";
          }
          return undefined;
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
