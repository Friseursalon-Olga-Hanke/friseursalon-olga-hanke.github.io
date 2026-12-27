// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import newsPhotos from "./src/integrations/newsPhotos.ts";

export default defineConfig({
  site: "https://friseursalon-olga-hanke.github.io",
  integrations: [newsPhotos()],
  vite: {
    plugins: [tailwindcss()],
  },
});