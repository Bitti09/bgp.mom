// @ts-check
import { execFileSync } from "node:child_process";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";

// Regenerate derived files before dev/build. This runs as an Astro hook so
// `cf build` / `cf deploy` (which delegate straight to `astro build`) also
// pick up provider-data changes.
const generatedAssets = {
  name: "bgpmom:generated-assets",
  hooks: {
    "astro:config:setup": () => {
      for (const script of [
        "scripts/generate-changelog.mjs",
        "scripts/generate-flag-css.mjs",
      ]) {
        execFileSync(process.execPath, [script], { stdio: "inherit" });
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: "https://bgp.mom",
  output: "static",
  session: false,

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: cloudflare({ imageService: "compile" }),
  integrations: [generatedAssets, sitemap()],
});
