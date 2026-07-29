import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  resolve: {
    alias: {
      // Maps "@" to your physical "src" directory
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      // Maps "@features" to your "src/features" directory
      "@features": fileURLToPath(new URL("./src/features", import.meta.url)),
    },
  },
});
