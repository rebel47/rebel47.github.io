/**
 * Concatenates the CSS partials into a single /css/main.css (one request, no @import waterfall).
 * Order matters for the cascade: tokens first, then base, components, layout, sections.
 * To add a stylesheet, create the file and list it here.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const FILES = [
  "tokens.css",
  "base.css",
  "components/buttons.css",
  "components/badges.css",
  "layout/header.css",
  "layout/section.css",
  "sections/hero.css",
  "sections/metrics.css",
  "sections/projects.css",
  "sections/project-previews.css",
  "sections/archive.css",
  "sections/experience.css",
  "sections/skills.css",
  "sections/education.css",
  "sections/contact.css",
  "layout/footer.css",
];

export const data = {
  permalink: "/css/main.css",
  eleventyExcludeFromCollections: true,
};

export function render() {
  return FILES.map((file) => {
    const css = readFileSync(fileURLToPath(new URL(file, import.meta.url)), "utf8");
    return `/* --- ${file} --- */\n${css.trim()}\n`;
  }).join("\n");
}
