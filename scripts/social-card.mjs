/**
 * Generates the social share image (src/assets/social-preview.jpg, 1200x630)
 * from src/_data/site.yml and hero.yml, in the site's dark theme.
 *
 *   npm run social-card
 *
 * Re-run after changing your name, role, summary, or photo. Uses your installed
 * Google Chrome via playwright-core (no browser download).
 */
import { readFileSync } from "node:fs";
import { load as parseYaml } from "js-yaml";
import { chromium } from "playwright-core";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root));
const site = parseYaml(read("src/_data/site.yml").toString());
const hero = parseYaml(read("src/_data/hero.yml").toString());
const mime = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp" }[site.portrait.split(".").pop()];
const photo = `data:${mime};base64,${read(`src${site.portrait}`).toString("base64")}`;
const OUT = new URL("src/assets/social-preview.jpg", root);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const html = `<!DOCTYPE html>
<html><head>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;800&family=JetBrains+Mono:wght@500&display=block" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    font-family: Inter, sans-serif; color: #f8fafc;
    background:
      radial-gradient(circle at 92% 8%, rgba(56, 189, 248, 0.16), transparent 42%),
      radial-gradient(circle at 0% 100%, rgba(52, 211, 153, 0.08), transparent 40%),
      #090d16;
    display: flex; align-items: center; gap: 56px; padding: 0 72px;
  }
  .text { flex: 1; display: flex; flex-direction: column; }
  .pill {
    align-self: flex-start; display: flex; align-items: center; gap: 10px;
    font-size: 18px; font-weight: 500; color: #cbd5e1;
    padding: 8px 16px; border-radius: 999px;
    background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.25);
    margin-bottom: 30px;
  }
  .pill i { width: 10px; height: 10px; border-radius: 50%; background: #34d399; }
  h1 { text-wrap: balance; font-size: 66px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.05; margin-bottom: 14px; }
  .role { font-size: 31px; font-weight: 600; color: #38bdf8; letter-spacing: -0.01em; margin-bottom: 22px; }
  .nw { white-space: nowrap; }
  .summary { text-wrap: pretty; font-size: 23px; line-height: 1.45; color: #cbd5e1; max-width: 640px; margin-bottom: 40px; }
  .foot { display: flex; flex-direction: column; gap: 10px; padding-top: 22px; border-top: 1px solid rgba(255, 255, 255, 0.1); }
  .orgs { font-size: 18px; font-weight: 600; color: #e2e8f0; }
  .orgs span { color: #475569; padding: 0 8px; }
  .url { font-family: "JetBrains Mono", monospace; font-size: 18px; color: #38bdf8; }
  .photo {
    width: 330px; height: 420px; flex-shrink: 0; border-radius: 22px; overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.12); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5); background: #0b0f17;
  }
  .photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 25%; }
</style></head>
<body>
  <div class="text">
    <div class="pill"><i></i>${esc(site.location)}</div>
    <h1>${esc(site.name)}</h1>
    <div class="role">${esc(site.role)}</div>
    <p class="summary">${esc(site.meta.twitterDescription).replace(/(\S+-\S+)/g, '<span class="nw">$1</span>')}</p>
    <div class="foot">
      <div class="orgs">${hero.organizations.map((o) => esc(o.replace(/\s*\(.*\)$/, ""))).join("<span>·</span>")}</div>
      <div class="url">${esc(site.url.replace(/^https?:\/\//, ""))}</div>
    </div>
  </div>
  <div class="photo"><img src="${photo}" alt=""></div>
</body></html>`;

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: OUT.pathname, type: "jpeg", quality: 88 });
  console.log(`Wrote ${OUT.pathname}`);
} finally {
  await browser.close();
}
