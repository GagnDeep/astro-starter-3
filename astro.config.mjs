import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwind from "@tailwindcss/vite";
import cloudcannon from "@cloudcannon/editable-regions/astro";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://worldaischool.com",
  integrations: [mdx(), react(), sitemap(), cloudcannon()],
  vite: {
    plugins: [tailwind()],
  },
});
