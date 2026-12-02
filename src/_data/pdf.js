/**
 * Page counts read from the PDFs at build time, so labels like
 * "Portfolio PDF (6 Pages)" stay correct when the files are replaced.
 * Returns null for a file it can't parse; templates then omit the count.
 */
import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

function countPages(path) {
  let raw;
  try {
    raw = readFileSync(new URL(`../assets/${path}`, import.meta.url)).toString("latin1");
  } catch {
    return null;
  }

  // Page objects may sit in plain text or inside compressed object streams.
  const chunks = [raw];
  for (const m of raw.matchAll(/stream\r?\n([\s\S]*?)\r?\nendstream/g)) {
    try {
      chunks.push(inflateSync(Buffer.from(m[1], "latin1")).toString("latin1"));
    } catch {
      // not a Flate stream (e.g. an image); skip
    }
  }

  const pages = chunks.reduce((n, text) => n + (text.match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length, 0);
  return pages || null;
}

export default {
  cvPages: countPages("CV.pdf"),
  portfolioPages: countPages("Portfolio.pdf"),
};
