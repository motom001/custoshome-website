/**
 * Writes the header and footer as ready files for the package catalogue, which is built in custoshome-registry:
 *
 *   npm run frame -- ../custoshome-registry/frame
 *
 * `basis-registry website` (`website.frame` in registry.yaml) fills in `{{ROOT}}` (way to the root of its site),
 * `{{DE}}` and `{{EN}}` (the page in each language) and `{{EXTRA}}` (links of its own in the footer).
 */
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ADDRESS, SITE } from "./site.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const NOTE = "<!-- Written by custoshome-website (npm run frame); change it there. -->\n";
const PART = { de: "Pakete", en: "Packages" };

// The styles of the family count inside "ba-site"; the box itself takes no part in the layout of the catalogue.
const framed = (html) =>
  `${NOTE}<div class="ba-site" style="display: contents">${html.replaceAll(`${ADDRESS}assets/logo.svg`, "{{ROOT}}frame/logo.svg")}</div>\n`;

export function frameFiles() {
  const files = {};
  for (const lang of ["de", "en"]) {
    files[`header.${lang}.html`] = framed(
      SITE.header({
        lang,
        base: ADDRESS,
        current: "packages",
        part: PART[lang],
        languages: { de: "{{DE}}", en: "{{EN}}" },
      }),
    );
    files[`footer.${lang}.html`] = framed(SITE.footer({ lang, base: ADDRESS, extra: "{{EXTRA}}" }));
  }
  const read = (file) => readFileSync(file, "utf8");
  files["frame.css"] = [
    read(fileURLToPath(import.meta.resolve("@basis-app/ui/tokens.css"))),
    read(fileURLToPath(import.meta.resolve("@basis-app/ui/web.css"))),
    read(join(ROOT, "assets/site.css")),
  ].join("\n");
  return files;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = process.argv[2];
  if (!out) throw new Error("Usage: npm run frame -- <folder>");
  mkdirSync(out, { recursive: true });
  for (const [name, text] of Object.entries(frameFiles())) writeFileSync(join(out, name), text);
  cpSync(join(ROOT, "docs/logo/app-icon.svg"), join(out, "logo.svg"));
  console.log(`frame: written to ${out}`);
}
