import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tanstackRouter({ target: "solid", autoCodeSplitting: true }),
    solid(),
    tailwindcss(),
  ],
  // ui-sdk core must be shared with @ui-sdk/solid, not pre-bundled separately.
  optimizeDeps: { exclude: ["@ui-sdk/core"] },
});
