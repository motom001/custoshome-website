/**
 * Builds the website of CustosHome into dist/: the start page and the manual, in German and English.
 *
 *   node scripts/build.mjs [out]      default out: dist
 *
 *   /                         chooses the language of the browser (German without JavaScript)
 *   /de/  /en/                start page: what CustosHome does
 *   /de/manual/<page>/        manual (content/manual/<lang>/<page>.md, order in content/manual.mjs)
 *   /assets/                  style, logo, icons, screenshots (assets/screenshots/<lang>/<name>.png)
 *
 * Screenshots come from scripts/screenshots.mjs, taken of the newest CustosHome once a week by the workflow
 * "Pages". In Markdown `![text](shot:packages)` shows assets/screenshots/<lang>/packages.png, else the other
 * language's, else a note that the picture comes with the next run. Nothing here needs the network.
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import { HOME, SYSTEMS } from "../content/home.mjs";
import { MANUAL } from "../content/manual.mjs";
import { LINKS, footer, header } from "./frame.mjs";
import { portrait, stage } from "./stage.mjs";
import { crudx, phone, planCard, rightsDemo, visual } from "./visuals.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const LANGS = ["de", "en"];
const T = {
  de: {
    lang: "Deutsch",
    manual: "Handbuch",
    contents: "Inhalt",
    onThisPage: "Auf dieser Seite",
    prev: "Zurück",
    next: "Weiter",
    edit: "Diese Seite auf GitHub verbessern",
    missing: "Das Bild kommt mit dem nächsten wöchentlichen Lauf.",
    shotNote:
      "Bildschirmfotos zeigen die aktuelle Version mit erfundenen Daten und werden jede Woche neu aufgenommen.",
    otherLang: "Bild in englischer Oberfläche",
    menu: "Menü",
    skip: "Zum Inhalt",
  },
  en: {
    lang: "English",
    manual: "Manual",
    contents: "Contents",
    onThisPage: "On this page",
    prev: "Back",
    next: "Next",
    edit: "Improve this page on GitHub",
    missing: "The picture comes with the next weekly run.",
    shotNote:
      "Screenshots show the current version with made-up data and are taken anew every week.",
    otherLang: "Picture of the German interface",
    menu: "Menu",
    skip: "Skip to content",
  },
};

const e = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (all, k) => v[k] ?? all);

let icons;
/** A Lucide icon from assets/icons, inline (ISC licence, assets/icons/LICENSE). */
export function icon(name) {
  icons ??= new Map(
    readdirSync(join(ROOT, "assets/icons"))
      .filter((f) => f.endsWith(".svg"))
      .map((f) => [f.slice(0, -4), readFileSync(join(ROOT, "assets/icons", f), "utf8").trim()]),
  );
  const svg = icons.get(name);
  if (!svg) throw new Error(`icon ${name} is not in assets/icons`);
  return svg.replace("<svg ", '<svg aria-hidden="true" focusable="false" ');
}

/** Address of a screenshot for a language, the other language's as fallback, or null. */
export function shot(name, lang, root = ROOT) {
  for (const l of [lang, ...LANGS.filter((x) => x !== lang)]) {
    if (existsSync(join(root, "assets/screenshots", l, `${name}.png`)))
      return { src: `/assets/screenshots/${l}/${name}.png`, lang: l };
  }
  return null;
}

/** Turns headings into anchors the way GitHub does, so links like #trusted keep working. */
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Markdown of a manual page to HTML, with screenshots, heading anchors and the table of contents. */
export function renderManual(md, lang, base, root = ROOT) {
  const t = T[lang];
  const toc = [];
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth, text }) {
        const html = this.parser.parseInline(tokens);
        const explicit = /\s*\{#([a-z0-9-]+)\}\s*$/.exec(text);
        const id = explicit ? explicit[1] : slugify(text);
        const shown = explicit ? html.replace(/\s*\{#[a-z0-9-]+\}\s*$/, "") : html;
        if (depth === 2) toc.push({ id, html: shown });
        return `<h${depth} id="${id}">${shown} <a class="anchor" href="#${id}" aria-hidden="true">#</a></h${depth}>\n`;
      },
      image({ href, text }) {
        if (!href.startsWith("shot:")) return `<img src="${e(href)}" alt="${e(text)}">`;
        const name = href.slice(5);
        const found = shot(name, lang, root);
        if (!found)
          return `<figure class="shot missing"><div class="placeholder">${e(t.missing)}</div><figcaption>${e(text)}</figcaption></figure>`;
        const other = found.lang !== lang ? ` <span class="quiet">(${e(t.otherLang)})</span>` : "";
        return `<figure class="shot"><a href="${base}${found.src.slice(1)}"><img src="${base}${found.src.slice(1)}" alt="${e(text)}" loading="lazy"></a><figcaption>${e(text)}${other}</figcaption></figure>`;
      },
      link({ href, tokens }) {
        const inner = this.parser.parseInline(tokens);
        // Links between manual pages: "packages/" stays relative; outside links open as usual.
        return `<a href="${e(href)}">${inner}</a>`;
      },
    },
  });
  const body = marked.parse(md.replace(/^\s*# [^\n]*\n/, ""));
  const title = /^\s*# ([^\n]*)/.exec(md)?.[1]?.trim() ?? "";
  return { title, body, toc };
}

function page({ lang, base, title, description, body, here, current, cls = "", script = "" }) {
  const t = T[lang];
  const frame = {
    lang,
    site: base,
    assets: `${base}assets/`,
    current: current ?? (here.startsWith("manual/") ? "manual" : "home"),
    languages: Object.fromEntries(LANGS.map((l) => [l, `${base}${l}/${here}`])),
  };
  const alternates = LANGS.map(
    (l) => `\n  <link rel="alternate" hreflang="${l}" href="${base}${l}/${here}">`,
  ).join("");
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(title)}</title>
  <meta name="description" content="${e(description)}">${alternates}
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}assets/style.css">
  <link rel="stylesheet" href="${base}assets/frame.css">
  <meta name="theme-color" content="#163a5c">${script ? `\n  <script>document.documentElement.classList.add("js")</script>\n  <script type="module" src="${base}assets/${script}"></script>` : ""}
</head>
<body class="${cls}">
  <a class="skip" href="#main">${e(t.skip)}</a>
  ${header(frame)}
  <main id="main">
${body}
  </main>
  ${footer({ ...frame, extra: `Icons: <a href="${base}assets/icons/LICENSE">Lucide (ISC)</a>` })}
</body>
</html>
`;
}

/** Direct access, a simple proxy and CustosHome side by side; the mark is said in words too. */
function compare({ methods, rows, marks, note, topic, explain, hint }, manual) {
  const mark = { yes: "M5 12.5l4.5 4.5L19 7.5", no: "M7 7l10 10M17 7L7 17", some: "M6 12h12" };
  const cell = ([state, text], i) =>
    `<td class="${state}${i === 2 ? " ours" : ""}" data-l="${e(methods[i][0])}"><svg viewBox="0 0 24 24" role="img" aria-label="${e(marks[state])}"><circle cx="12" cy="12" r="12"/><path d="${mark[state]}"/></svg><span>${e(text)}</span></td>`;
  return `<p class="quiet hint">${e(hint)}</p>
      <table class="compare">
        <thead><tr><th scope="col">${e(topic)}</th>${methods.map(([name, text], i) => `<th scope="col"${i === 2 ? ' class="ours"' : ""}>${e(name)}<small>${e(text)}</small></th>`).join("")}</tr></thead>
        <tbody>${rows
          .map(([name, ...rest], i) => {
            const about = rest.pop();
            const link = about.page
              ? ` <a href="${manual}${about.page}/">${e(about.link)} →</a>`
              : "";
            return `<tr class="row"><th scope="row">${e(name)}<button type="button" aria-expanded="false" aria-controls="why-${i}">${e(explain)}</button></th>${rest.map(cell).join("")}</tr><tr class="why" id="why-${i}"><td colspan="4"><div>${about.text}${link}</div></td></tr>`;
          })
          .join("")}</tbody>
      </table>
      <p class="quiet small">${e(note)}</p>`;
}

function homePage(lang, base) {
  const h = HOME[lang];
  const links = {
    manual: `${base}${lang}/manual/`,
    catalogue: `${LINKS.catalogue}${lang === "de" ? "" : "en/"}`,
    source: LINKS.source,
  };
  const table = `${base}assets/images/rights-table-${lang}.png`;
  const shots = h.shots.items
    .map(([name, caption]) => {
      const found = shot(name, lang);
      return found
        ? `<figure class="shot"><img src="${base}${found.src.slice(1)}" alt="${e(caption)}" loading="lazy"><figcaption>${e(caption)}</figcaption></figure>`
        : "";
    })
    .join("");
  const body = `    <section class="hero">
      <div class="hero-text">
        <div>
          <p class="kicker">${e(h.hero.kicker)}</p>
          <h1>${e(h.hero.title)}</h1>
        </div>
        <div>
          <p class="lead">${e(h.hero.lead)}</p>
          <p class="buttons"><a class="button primary" href="${links.manual}install/">${e(h.hero.start)}</a> <a class="button" href="${links.catalogue}">${e(h.hero.packages)}</a></p>
        </div>
      </div>
      ${stage(lang, h.stage, { icon, e })}
    </section>
    <section class="name">
      ${portrait}
      <div>
        <h2>${e(h.name.title)}</h2>
        <dl><div><dt lang="la">custos</dt><dd>${e(h.name.custos)}</dd></div><div><dt lang="en">home</dt><dd>${e(h.name.home)}</dd></div></dl>
        <p class="lead">${h.name.quote}</p>
      </div>
    </section>
    <section class="plan band">
      <div>
        <h2>${e(h.plan.title)}</h2>
        <p class="lead">${e(h.plan.text)}</p>
        <h3>${e(h.plan.whyTitle)}</h3>
        <p>${e(h.plan.why)}</p>
        <p class="quiet small">${e(h.plan.caution)} <a href="${links.manual}approvals/">${e(h.plan.link)} →</a></p>
      </div>
      ${planCard(h.plan, e)}
    </section>
    <section class="fine">
      <h2>${e(h.fine.title)}</h2>
      <p class="lead narrow">${e(h.fine.text)}</p>
      <h3>${e(h.fine.rightsTitle)}</h3>
      <p class="narrow">${e(h.fine.rightsText)}</p>
      ${crudx(h.fine, e)}
      <figure class="shot"><a href="${table}"><img src="${table}" alt="${e(h.fine.shot)}" loading="lazy"></a><figcaption>${e(h.fine.shot)}</figcaption></figure>
      <h3>${e(h.fine.tryTitle)}</h3>
      <p>${e(h.fine.tryText)}</p>
      ${rightsDemo(h.fine, e)}
      <p class="quiet small narrow">${e(h.fine.note)} <a href="${links.manual}rights/">${e(h.fine.link)} →</a></p>
    </section>
    <section class="gather">
      <h2>${e(h.star.title)}</h2>
      <p class="lead narrow">${e(h.star.text)}</p>
    </section>
    <section>
      <h2>${e(h.more.title)}</h2>
      <p class="lead narrow">${e(h.more.text)}</p>
      ${compare(h.more, links.manual)}
    </section>
    <section id="features">
      <h2>${e(h.features.title)}</h2>
      <div class="cards">${h.features.items
        .map(
          ([picture, title, text]) =>
            `<div class="card">${visual(picture)}<h3>${e(title)}</h3><p>${e(text)}</p></div>`,
        )
        .join("")}</div>
    </section>
    <section class="phone band">
      ${phone(h.phone)}
      <div>
        <h2>${e(h.phone.title)}</h2>
        <p class="lead">${e(h.phone.text)}</p>
        <ol class="steps">${h.phone.steps.map((x) => `<li>${x}</li>`).join("")}</ol>
        <p class="quiet small">${e(h.phone.note)} <a href="${links.manual}approvals/">${e(h.phone.link)} →</a></p>
      </div>
    </section>${
      shots
        ? `
    <section>
      <h2>${e(h.shots.title)}</h2>
      <div class="shots">${shots}</div>
      <p class="quiet small">${e(T[lang].shotNote)}</p>
    </section>`
        : ""
    }
    <section>
      <h2>${e(h.systems.title)}</h2>
      <p class="lead narrow">${e(h.systems.text)}</p>
      <div class="systems">${SYSTEMS.map(([id, name, ic]) => {
        const n = typeof name === "string" ? name : name[lang];
        return `<a class="system" href="${links.catalogue}package/${id}/index.html"><span class="icon small">${icon(ic)}</span>${e(n)}</a>`;
      }).join("")}</div>
      <p><a href="${links.catalogue}">${e(h.systems.all)} →</a></p>
    </section>
    <section class="band">
      <h2>${e(h.install.title)}</h2>
      <pre class="terminal" aria-hidden="true"><span class="typed">$ docker compose up -d</span>\n<span class="reply">Setup code for CustosHome:  ABCD-1234</span></pre>
      <ol class="steps">${h.install.steps.map((s) => `<li>${fill(s, links)}</li>`).join("")}</ol>
      <p><a class="button primary" href="${links.manual}install/">${e(h.install.more)}</a></p>
    </section>`;
  return page({
    lang,
    base,
    title: h.title,
    description: h.description,
    body,
    here: "",
    cls: "home",
    script: "home.js",
  });
}

function manualPage(lang, index, root) {
  const t = T[lang];
  const entry = MANUAL[index];
  const depth = entry.slug ? 3 : 2;
  const base = "../".repeat(depth);
  const file = join(root, "content/manual", lang, `${entry.slug || "index"}.md`);
  const md = readFileSync(file, "utf8");
  const { title, body, toc } = renderManual(md, lang, base, root);
  const here = `manual/${entry.slug ? `${entry.slug}/` : ""}`;
  const href = (x) => `${base}${lang}/manual/${x.slug ? `${x.slug}/` : ""}`;
  const prev = MANUAL[index - 1];
  const next = MANUAL[index + 1];
  const nav = `<nav class="side" aria-label="${e(t.contents)}"><p class="side-title"><a href="${base}${lang}/manual/">${e(t.manual)}</a></p><ol>${MANUAL.map(
    (x, i) =>
      `<li><a href="${href(x)}"${i === index ? ' aria-current="page"' : ""}>${e(x[lang])}</a></li>`,
  ).join("")}</ol></nav>`;
  const onPage =
    toc.length > 1
      ? `<nav class="toc" aria-label="${e(t.onThisPage)}"><p>${e(t.onThisPage)}</p><ul>${toc.map((x) => `<li><a href="#${x.id}">${x.html}</a></li>`).join("")}</ul></nav>`
      : "";
  const article = `    <div class="manual">
      ${nav}
      <article class="doc">
        <p class="crumb"><a href="${base}${lang}/manual/">${e(t.manual)}</a></p>
        <h1>${e(title)}</h1>
        ${onPage}
        ${body}
        <nav class="pager">${prev ? `<a href="${href(prev)}">← ${e(prev[lang])}</a>` : "<span></span>"}${next ? `<a href="${href(next)}">${e(next[lang])} →</a>` : ""}</nav>
        <p class="quiet small"><a href="${LINKS.website}/edit/main/content/manual/${lang}/${entry.slug || "index"}.md">${e(t.edit)}</a> · ${e(t.shotNote)}</p>
      </article>
    </div>`;
  return page({
    lang,
    base,
    title: `${title} – CustosHome ${t.manual}`,
    description: HOME[lang].description,
    body: article,
    here,
    cls: "doc-page",
  });
}

/** Legal notice and privacy policy, also for the package catalogue (content/legal). */
const LEGAL = ["imprint", "privacy"];

function legalPage(lang, slug, root) {
  const base = "../../";
  const md = readFileSync(join(root, "content/legal", lang, `${slug}.md`), "utf8");
  const { title, body } = renderManual(md, lang, base, root);
  return page({
    lang,
    base,
    title: `${title} – CustosHome`,
    description: `${title} – CustosHome`,
    body: `    <article class="doc legal">
      <h1>${e(title)}</h1>
      ${body}
    </article>`,
    here: `${slug}/`,
    current: slug,
    cls: "doc-page",
  });
}

const chooser = `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CustosHome</title>
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="alternate" hreflang="de" href="de/">
  <link rel="alternate" hreflang="en" href="en/">
  <script>location.replace((/^de\\b/i.test(navigator.language || "") ? "de/" : "en/") + location.hash);</script>
  <noscript><meta http-equiv="refresh" content="0; url=de/"></noscript>
</head>
<body><p><a href="de/">Deutsch</a> · <a href="en/">English</a></p></body>
</html>
`;

/** Builds the whole site into `out`. Returns the list of written files (relative). */
export function build(out = join(ROOT, "dist"), root = ROOT) {
  rmSync(out, { recursive: true, force: true });
  const files = [];
  const write = (rel, content) => {
    mkdirSync(dirname(join(out, rel)), { recursive: true });
    writeFileSync(join(out, rel), content);
    files.push(rel);
  };
  write("index.html", chooser);
  write("404.html", chooser.replace("location.hash", '""'));
  write(".nojekyll", "");
  for (const lang of LANGS) {
    write(`${lang}/index.html`, homePage(lang, "../"));
    for (const slug of LEGAL) write(`${lang}/${slug}/index.html`, legalPage(lang, slug, root));
    MANUAL.forEach((entry, i) =>
      write(
        `${lang}/manual/${entry.slug ? `${entry.slug}/` : ""}index.html`,
        manualPage(lang, i, root),
      ),
    );
  }
  cpSync(join(root, "assets"), join(out, "assets"), { recursive: true });
  for (const f of [
    "logo-wordmark.svg",
    "logo-wordmark-dark.svg",
    "logo-mark.svg",
    "logo-mark-dark.svg",
    "app-icon.svg",
    "favicon.svg",
  ])
    cpSync(join(root, "docs/logo", f), join(out, "assets", f));
  return files;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = process.argv[2] ?? join(ROOT, "dist");
  const files = build(out);
  console.log(`website: ${files.length} pages in ${out}`);
}
