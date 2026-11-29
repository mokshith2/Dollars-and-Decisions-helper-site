import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Dollars-and-Decisions-helper-site/",
  build: { outDir: "dist" },
});
