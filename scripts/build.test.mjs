import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { LEGAL } from "@basis-app/tooling/website";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { MANUAL } from "../content/manual.mjs";
import { frameFiles } from "./frame-files.mjs";
import { LANGS, build } from "./build.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let out;

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return htmlFiles(p);
    return p.endsWith(".html") ? [p] : [];
  });
}

beforeAll(() => {
  out = mkdtempSync(join(tmpdir(), "custoshome-website-"));
  build(out);
});
afterAll(() => rmSync(out, { recursive: true, force: true }));

describe("the website", () => {
  it("has every manual page in every language", () => {
    for (const lang of LANGS) {
      expect(existsSync(join(out, lang, "index.html"))).toBe(true);
      for (const entry of MANUAL) {
        const page = join(out, lang, "manual", entry.slug, "index.html");
        expect(existsSync(page), page).toBe(true);
      }
    }
  });

  it("keeps the slugs CustosHome links to from its ? icons", () => {
    const slugs = MANUAL.map((x) => x.slug);
    for (const s of [
      "packages",
      "connections",
      "rights",
      "ai-assistants",
      "sign-in-protection",
      "backup",
      "look",
      "log",
      "health",
      "versions",
    ])
      expect(slugs).toContain(s);
    for (const lang of LANGS) {
      const page = (slug) => readFileSync(join(out, lang, "manual", slug, "index.html"), "utf8");
      expect(page("backup")).toContain('id="emergency-sheet"');
      expect(page("log")).toContain('id="errors"');
      for (const id of ["region", "languages", "designs"])
        expect(page("look")).toContain(`id="${id}"`);
    }
  });

  it("links only to pages and anchors that exist", () => {
    const broken = [];
    for (const file of htmlFiles(out)) {
      const html = readFileSync(file, "utf8");
      for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        if (/^(https?:|mailto:|data:|ASSETS)/.test(href)) continue;
        const [path, anchor] = href.replace(/\?.*$/, "").split("#");
        let target = path ? resolve(dirname(file), path) : file;
        if (existsSync(target) && statSync(target).isDirectory())
          target = join(target, "index.html");
        if (!existsSync(target)) {
          broken.push(`${file.slice(out.length)} → ${href}`);
          continue;
        }
        if (
          anchor &&
          target.endsWith(".html") &&
          !readFileSync(target, "utf8").includes(`id="${anchor}"`)
        )
          broken.push(`${file.slice(out.length)} → #${anchor}`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("shows the watchman in every language and loads nothing from another server", () => {
    for (const lang of LANGS) {
      const html = readFileSync(join(out, lang, "index.html"), "utf8");
      const { scenes } = JSON.parse(/data-scenes>(.*?)<\/script>/s.exec(html)[1]);
      expect(scenes).toHaveLength(4);
      for (const id of scenes.flatMap((x) => x.systems ?? []))
        expect(html, id).toContain(`data-edge="${id}"`);
      expect(html).not.toMatch(/<(?:script|img|iframe)[^>]+src="https?:/);
      expect(html).not.toMatch(/<link rel="stylesheet" href="https?:/);
      expect(readFileSync(join(out, lang, "manual", "index.html"), "utf8")).not.toContain(
        "home.js",
      );
    }
    expect(readFileSync(join(out, "assets/style.css"), "utf8")).not.toMatch(/url\("?https?:/);
  });

  it("has the header and footer of the family, and its legal pages, on every page", () => {
    for (const lang of LANGS)
      for (const page of ["", "manual/", "manual/rights/"]) {
        const html = readFileSync(join(out, lang, page, "index.html"), "utf8");
        expect(html).toContain('<header class="ba-site-header">');
        expect(html).toContain(`https://basis-app.de/social/custoshome-${lang}.png`);
        for (const pages of Object.values(LEGAL)) expect(html).toContain(`href="${pages[lang]}"`);
      }
  });

  it("leads from the old legal pages to those of the family", () => {
    for (const lang of LANGS) {
      const at = (slug) => readFileSync(join(out, lang, slug, "index.html"), "utf8");
      expect(at("imprint")).toContain(LEGAL.notice[lang]);
      expect(at("privacy")).toContain(LEGAL.privacy[lang]);
    }
  });

  it("gives the Workbench a search index whose places exist", () => {
    for (const lang of LANGS) {
      const root = join(out, lang, "manual");
      const { docs } = JSON.parse(readFileSync(join(root, "search/search_index.json"), "utf8"));
      expect(docs.filter((x) => !x.location.includes("#"))).toHaveLength(MANUAL.length);
      for (const { location, title, text } of docs) {
        const [path, anchor] = location.split("#");
        const html = readFileSync(join(root, path, "index.html"), "utf8");
        if (anchor) expect(html, location).toContain(`id="${anchor}"`);
        expect(title, location).not.toBe("");
        expect(text, location).not.toMatch(/<[a-z]/);
      }
    }
  });

  it("hands the package catalogue a header and footer with every gap it fills in", () => {
    const files = frameFiles();
    for (const lang of LANGS) {
      expect(files[`header.${lang}.html`]).toContain("{{ROOT}}frame/logo.svg");
      expect(files[`header.${lang}.html`]).toContain(lang === "de" ? "{{EN}}" : "{{DE}}");
      expect(files[`footer.${lang}.html`]).toContain("{{EXTRA}}");
      expect(files[`footer.${lang}.html`]).toContain(LEGAL.notice[lang]);
    }
    expect(files["frame.css"]).toContain(".ba-site-header");
  });

  it("asks only for screenshots the screenshot script takes", () => {
    const script = readFileSync(join(ROOT, "scripts/screenshots.mjs"), "utf8");
    const taken = new Set(
      [...script.matchAll(/snap\(\w+, (?:lang|"(?:de|en)"), "([\w-]+)"/g)].map((m) => m[1]),
    );
    for (const lang of LANGS)
      for (const entry of MANUAL) {
        const md = readFileSync(
          join(ROOT, "content/manual", `${entry.slug}${lang === "de" ? ".de" : ""}.md`),
          "utf8",
        );
        for (const [, name] of md.matchAll(/\(shot:([\w-]+)\)/g))
          expect(taken, name).toContain(name);
      }
  });
});
