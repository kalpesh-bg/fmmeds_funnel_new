import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // base: "/v1/",
  server: {
    host: "::",
    port: 9000,
    allowedHosts: ['app.vod.test', 'lp.landing-site.com', 'pay.fmmeds.test', 'start.fmmeds.test']
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(
    Boolean
  ),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
