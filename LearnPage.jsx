import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/auth": "http://localhost:4000",
      "/ideas": "http://localhost:4000",
      "/finance": "http://localhost:4000",
      "/marketplace": "http://localhost:4000",
      "/mentor": "http://localhost:4000",
      "/branding": "http://localhost:4000",
      "/uploads": "http://localhost:4000",
    },
  },
});
