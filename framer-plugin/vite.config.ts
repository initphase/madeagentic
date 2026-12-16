import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import framer from "vite-plugin-framer";

export default defineConfig({
  plugins: [react(), framer()],
  build: {
    target: "ES2022",
    minify: false,
  },
});
