import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    target: "ES2020",
    minify: false,
    sourcemap: "hidden",
  },
});
