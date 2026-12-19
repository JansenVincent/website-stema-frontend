import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Vite config for the Stella Maris parish frontend.
 * @returns {import("vite").UserConfig} Dev server and build settings.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
