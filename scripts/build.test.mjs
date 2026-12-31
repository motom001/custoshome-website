import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { MANUAL } from "../content/manual.mjs";
import { frameFiles } from "./frame-files.mjs";
import { LANGS, build, renderManual, slugify } from "./build.mjs";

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
        expect(existsSync(join(ROOT, "content/manual", lang, `${entry.slug || "index"}.md`))).toBe(
          true,
        );
        const page = join(out, lang, "manual", entry.slug, "index.html");
        expect(existsSync(page), page).toBe(true);
      }
    }
  });

  it("keeps the slugs CustosHome links to from its ? icons", () => {
    const slugs = MANUAL.map((x) => x.slug);
    for (const s of ["packages", "connections", "rights", "ai-assistants", "backup", "versions"])
      expect(slugs).toContain(s);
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

  it("has the same foot and the same links in the head on every page of a language", () => {
    const part = (file, tag) =>
      new RegExp(`<${tag} class="ch-.*?</${tag}>`, "s")
        .exec(readFileSync(file, "utf8"))[0]
        .replace(/ aria-current="true"/g, "")
        .replace(/<div class="ch-lang".*?<\/div>/s, "")
        .replace(/"(\.\.\/)+/g, '"/');
    for (const lang of LANGS)
      for (const tag of ["header", "footer"])
        expect(part(join(out, lang, "manual/rights/index.html"), tag)).toBe(
          part(join(out, lang, "index.html"), tag),
        );
  });

  it("links the legal notice and the privacy policy from every page, and has them in both languages", () => {
    for (const lang of LANGS) {
      const foot = readFileSync(join(out, lang, "manual/rights/index.html"), "utf8");
      for (const slug of ["imprint", "privacy"]) {
        expect(foot).toContain(`href="../../../${lang}/${slug}/"`);
        expect(frameFiles()[`footer.${lang}.html`]).toContain(
          `href="https://motom001.github.io/custoshome-website/${lang}/${slug}/"`,
        );
        const html = readFileSync(join(out, lang, slug, "index.html"), "utf8");
        expect(html).toContain("Pirnaer Str.");
        expect(html).toMatch(/href="mailto:\w+@ablago\.app"/);
      }
    }
  });

  it("hands the package catalogue a head and foot with every gap it fills in", () => {
    const files = frameFiles();
    for (const lang of LANGS) {
      expect(files[`header.${lang}.html`]).toContain("{{ROOT}}frame/logo-wordmark.svg");
      expect(files[`header.${lang}.html`]).toContain(lang === "de" ? "{{EN}}" : "{{DE}}");
      expect(files[`footer.${lang}.html`]).toContain("{{EXTRA}}");
    }
  });

  it("asks only for screenshots the screenshot script takes", () => {
    const script = readFileSync(join(ROOT, "scripts/screenshots.mjs"), "utf8");
    const taken = new Set(
      [...script.matchAll(/snap\(\w+, (?:lang|"(?:de|en)"), "([\w-]+)"/g)].map((m) => m[1]),
    );
    for (const lang of LANGS)
      for (const entry of MANUAL) {
        const md = readFileSync(
          join(ROOT, "content/manual", lang, `${entry.slug || "index"}.md`),
          "utf8",
        );
        for (const [, name] of md.matchAll(/\(shot:([\w-]+)\)/g))
          expect(taken, name).toContain(name);
      }
  });
});

describe("renderManual", () => {
  it("gives headings ids and a table of contents, and shows a placeholder for a missing screenshot", () => {
    const md =
      "# Title\n\n## First step\n\n## Set up {#setup}\n\n![A picture](shot:does-not-exist)\n";
    const { title, body, toc } = renderManual(md, "en", "../", join(tmpdir(), "nothing-here"));
    expect(title).toBe("Title");
    expect(toc.map((x) => x.id)).toEqual(["first-step", "setup"]);
    expect(body).toContain('id="setup"');
    expect(body).not.toContain("{#setup}");
    expect(body).toContain("A picture");
  });

  it("makes ids from German words", () => {
    expect(slugify("Bestätigung vor dem Ändern")).toMatch(/^[a-z0-9-]+$/);
  });
});
