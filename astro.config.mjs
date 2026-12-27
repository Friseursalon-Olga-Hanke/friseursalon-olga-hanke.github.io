// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import heicPhotos from "./src/integrations/heicPhotos.ts";

export default defineConfig({
  site: "https://friseursalon-olga-hanke.github.io",
  integrations: [heicPhotos()],
  vite: {
    plugins: [tailwindcss()],
  },
});