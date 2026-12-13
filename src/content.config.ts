/**
 * Content collections: one Markdown file per Journal entry and per project card.
 * The schemas below check every file's frontmatter at build time, so a missing or
 * misspelled field stops the build instead of showing a broken entry or card.
 */
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { ICON_NAMES } from "./components/icon-names";

/**
 * Journal entries: src/content/journal/<date>-<short-name>.md
 * The Markdown body is the entry text.
 */
const journal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journal" }),
  schema: z.object({
    /** Shown after the date: "October 25, 2025 — <title>". */
    title: z.string(),
    /** Written as 2025-10-25. Read as midnight UTC, so format it with timeZone "UTC". */
    date: z.coerce.date(),
  }),
});

/**
 * Colour category of a tech tag on a project card (CSS class "tech-tag <kind>").
 * These are the categories the cards used before the migration. Only js, python and
 * c-lang have a colour in resume.css; data, tool and hw show the default tag style.
 */
export const TECH_TAG_KINDS = ["js", "python", "c-lang", "data", "tool", "hw"] as const;

/**
 * Project cards on the Experience page: src/content/projects/<name>.md
 * The Markdown body is the card's description.
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    /** Card heading, e.g. "CirKit — Item-Sharing Web App". The part before " — " names the project in link labels. */
    title: z.string(),
    /** Icon from the sprite (see src/components/icon-names.ts). */
    icon: z.enum(ICON_NAMES),
    /** Line under the heading, e.g. "Course Project". */
    type: z.string(),
    /** Dates as shown, e.g. "Sep 2026 – Present". */
    dates: z.string(),
    /** Badge next to the dates; leave out for none. */
    status: z.enum(["In Progress"]).optional(),
    /** Tech tags, in order. */
    tags: z.array(z.object({ label: z.string(), kind: z.enum(TECH_TAG_KINDS) })),
    /** Source code link; shows a "Repo" button. */
    repo: z.url().optional(),
    /** Live demo link; shows a "Demo" button. */
    demo: z.url().optional(),
    /** Position on the page: lower comes first. */
    order: z.number().int(),
  }),
});

export const collections = { journal, projects };
