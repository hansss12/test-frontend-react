import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@components": path.resolve(__dirname, "src/components"),
      "@assets": path.resolve(__dirname, "src/assets"),
      "@services": path.resolve(__dirname, "src/services"),
      "@interfaces": path.resolve(__dirname, "src/interfaces"),
      "@data": path.resolve(__dirname, "src/data"),
      "@constant": path.resolve(__dirname, "src/constant"),
      "@pages": path.resolve(__dirname, "src/pages"),
      "@section": path.resolve(__dirname, "src/section"),
    },
  },
});
