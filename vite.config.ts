import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";

/** Serves POST /api/enquiries from the Vite dev server (production uses server/index.ts). */
function enquiryApiDevPlugin(): Plugin {
  return {
    name: "vk-gold-enquiry-api",
    apply: "serve",
    configureServer(server) {
      // Server-only secrets are not exposed to the browser bundle; load them for the API.
      const env = loadEnv(server.config.mode, server.config.root, ["ENQUIRY_", "RESEND_"]);
      for (const [key, value] of Object.entries(env)) {
        process.env[key] ??= value;
      }

      server.middlewares.use("/api/enquiries", (req, res, next) => {
        server
          .ssrLoadModule("/server/node-adapter.ts")
          .then((mod) => mod.handleEnquiryNodeRequest(req, res))
          .catch(next);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), enquiryApiDevPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
