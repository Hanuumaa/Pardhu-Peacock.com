import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    allowedHosts: ["pardhu-peacock-com.onrender.com"],
    proxy: {
      "/api": {
        target: "https://pardhu-peacock-com.onrender.com",
        changeOrigin: true,
        secure: false,
      },
    },
  },
  define: {
    __SERVICE_URL__: JSON.stringify("https://pardhu-peacock-com.onrender.com"),
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
