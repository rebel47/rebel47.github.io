import { load as parseYaml } from "js-yaml";
import markdownIt from "markdown-it";
import { icon } from "./src/_config/icons.js";

const md = markdownIt({ html: true });

export default function (eleventyConfig) {
  // Content lives in src/_data/*.yml
  eleventyConfig.addDataExtension("yml,yaml", (contents) => parseYaml(contents));

  // Static files are copied as-is. Public URLs (/assets/CV.pdf, /image/...) are
  // linked from outside this site, so keep these output paths stable.
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/image": "image" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });

  // CSS partials are concatenated by src/css/main.css.11ty.js
  eleventyConfig.addWatchTarget("src/css/");

  // {% icon "download" %} or {% icon "github", "social-icon" %}
  eleventyConfig.addShortcode("icon", icon);

  // Inline Markdown for short text fields: "Built with **FastAPI**"
  eleventyConfig.addFilter("md", (text = "") => md.renderInline(String(text)));
}

export const config = {
  dir: {
    input: "src",
    output: "_site",
    includes: "_includes",
    data: "_data",
  },
  templateFormats: ["njk", "11ty.js"],
  htmlTemplateEngine: "njk",
};
