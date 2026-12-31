/**
 * Writes the shared head and foot as ready files for the package catalogue, which is built in custoshome-registry:
 *
 *   npm run frame -- ../custoshome-registry/frame
 *
 * `basis-registry website` (`website.frame` in registry.yaml) fills in `{{ROOT}}` (way to the root of its site), `{{DE}}` and `{{EN}}`
 * (the page in each language) and `{{EXTRA}}` (links of its own in the foot).
 */
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { footer, header } from "./frame.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://motom001.github.io/custoshome-website/";
const NOTE = "<!-- Written by custoshome-website (npm run frame); change it there. -->\n";

export function frameFiles() {
  const files = {};
  for (const lang of ["de", "en"]) {
    const where = { lang, site: SITE, assets: "{{ROOT}}frame/" };
    files[`header.${lang}.html`] =
      `${NOTE}${header({ ...where, current: "packages", languages: { de: "{{DE}}", en: "{{EN}}" } })}\n`;
    files[`footer.${lang}.html`] = `${NOTE}${footer({ ...where, extra: "{{EXTRA}}" })}\n`;
  }
  return files;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = process.argv[2];
  if (!out) throw new Error("Usage: npm run frame -- <folder>");
  mkdirSync(out, { recursive: true });
  for (const [name, text] of Object.entries(frameFiles())) writeFileSync(join(out, name), text);
  cpSync(join(ROOT, "assets/frame.css"), join(out, "frame.css"));
  for (const f of ["logo-wordmark.svg", "logo-wordmark-dark.svg"])
    cpSync(join(ROOT, "docs/logo", f), join(out, f));
  console.log(`frame: written to ${out}`);
}
