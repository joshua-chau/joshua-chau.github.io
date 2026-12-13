// @ts-check
import { defineConfig } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Address of the live site. Used for canonical URLs, link-preview tags and the sitemap.
  site: "https://joshua-chau.github.io",

  // Defaults kept on purpose:
  // - build.format "directory" builds professions/index.html, so /professions/ keeps its address.
  // - outDir "dist" is the folder .github/workflows/deploy.yml uploads.
});
