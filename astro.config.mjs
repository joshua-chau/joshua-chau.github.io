// @ts-check
import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Address of the live site. Used for canonical URLs, link-preview tags and the sitemap.
  site: "https://joshua-chau.github.io",

  markdown: {
    // Keep quotes and dashes exactly as written in the Markdown files (Astro's default
    // would turn straight quotes like it's into curly ones like it’s). Other Markdown
    // features, such as GitHub-style tables, stay at Astro's defaults.
    processor: satteri({ features: { smartPunctuation: false } }),
  },

  // Remove only whitespace that can't change how the page looks. Astro 7's default ("jsx")
  // drops the line break between a word and a tag that starts the next line, so text written
  //   in an
  //   <strong>Agile environment</strong>
  // would show as "in anAgile environment".
  compressHTML: true,

  // sitemap-index.xml and sitemap-0.xml, listing every page (not the 404 page);
  // public/robots.txt points search engines to it.
  integrations: [sitemap()],

  // Tailwind CSS v4 (set up in src/styles/global.css).
  vite: {
    plugins: [tailwindcss()],
  },

  // Defaults kept on purpose:
  // - build.format "directory" builds professions/index.html, so /professions/ keeps its address.
  // - outDir "dist" is the folder .github/workflows/deploy.yml uploads.
});
