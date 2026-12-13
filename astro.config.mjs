// @ts-check
import { defineConfig } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Address of the live site. Used for canonical URLs, link-preview tags and the sitemap.
  site: "https://joshua-chau.github.io",

  markdown: {
    // Keep quotes and dashes exactly as written in the Markdown files (Astro's default
    // would turn straight quotes like it's into curly ones like it’s).
    smartypants: false,
  },

  // Defaults kept on purpose:
  // - build.format "directory" builds professions/index.html, so /professions/ keeps its address.
  // - outDir "dist" is the folder .github/workflows/deploy.yml uploads.
});
