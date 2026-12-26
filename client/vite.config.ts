import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const clientPort = 8001;

export default defineConfig({
  plugins: [react()],
  server: {
    port: clientPort,
    strictPort: true,
    proxy: {
      "/api": {
        target: "http://localhost:8002",
        changeOrigin: true,
      },
      "/uploads": {
        target: "http://localhost:8002",
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: clientPort,
  },
});
