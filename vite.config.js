import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  plugins: [react()],

  define: {
    "import.meta.env.VITE_BUILD_DATE": JSON.stringify(
      command === "build" ? new Date().toISOString() : null
    ),
  },
}));
