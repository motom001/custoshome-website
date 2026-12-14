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

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const LANGS = ["de", "en"];
export const LINKS = {
  source: "https://github.com/motom001/custoshome",
  catalogue: "https://motom001.github.io/custoshome-registry/",
  website: "https://github.com/motom001/custoshome-website",
};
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

function page({ lang, base, title, description, body, here, cls = "" }) {
  const t = T[lang];
  const h = HOME[lang];
  const other = LANGS.filter((l) => l !== lang);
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
  <meta name="theme-color" content="#163a5c">
</head>
<body class="${cls}">
  <a class="skip" href="#main">${e(t.skip)}</a>
  <header class="top">
    <a class="brand" href="${base}${lang}/"><img class="light-only" src="${base}assets/logo-wordmark.svg" alt="CustosHome" width="180" height="40"><img class="dark-only" src="${base}assets/logo-wordmark-dark.svg" alt="CustosHome" width="180" height="40"></a>
    <nav aria-label="${e(t.menu)}">
      <a href="${base}${lang}/#features">${e(h.nav.features)}</a>
      <a href="${base}${lang}/manual/">${e(h.nav.manual)}</a>
      <a href="${LINKS.catalogue}${lang === "de" ? "" : "en/"}">${e(h.nav.packages)}</a>
      <a href="${LINKS.source}">${e(h.nav.source)}</a>
      ${other.map((l) => `<a class="lang" href="${base}${l}/${here}" hreflang="${l}" lang="${l}">${e(T[l].lang)}</a>`).join("")}
    </nav>
  </header>
  <main id="main">
${body}
  </main>
  <footer>
    <p><img src="${base}assets/favicon.svg" alt="" width="20" height="20"> CustosHome · ${e(h.footer.licence)} · <a href="${LINKS.source}">GitHub</a> · <a href="${base}${lang}/manual/">${e(t.manual)}</a> · <a href="${LINKS.catalogue}${lang === "de" ? "" : "en/"}">${e(h.nav.packages)}</a></p>
    <p class="quiet">${e(h.footer.madeWith)} Icons: <a href="${base}assets/icons/LICENSE">Lucide (ISC)</a>.</p>
  </footer>
</body>
</html>
`;
}

/** The star: systems of the home on the left, CustosHome in the middle, AI assistants on the right. */
function star(lang) {
  const s = HOME[lang].star;
  // Each line names what the package really speaks: CustosHome is more than an MCP proxy (#4).
  const de = lang === "de";
  const left = [
    ["container", "Docker", de ? "Docker-API (Socket)" : "Docker API (socket)"],
    ["house", "Home Assistant", "REST + WebSocket"],
    ["lightbulb", "Hue", "CLIP API v2"],
    ["network", "Omada", "Open API (REST)"],
    ["hard-drive", "NAS", de ? "HTTP-API (UGOS)" : "HTTP API (UGOS)"],
    ["shield", "AdGuard", "HTTP API"],
    ["tv", "TVHeadend", "HTTP API"],
    ["router", "FRITZ!Box", "TR-064 (SOAP)"],
    ["radio", "Zigbee2MQTT", "MQTT / WebSocket"],
    ["box", "DomusVox", de ? "MCP, durchgereicht" : "MCP, passed through"],
  ];
  const right = [
    ["sparkles", "Claude", "MCP"],
    ["code", "Claude Code", "MCP"],
    ["message-square", de ? "andere" : "others", "MCP"],
    ["terminal", de ? "Skripte" : "Scripts", "REST API"],
  ];
  const W = 860;
  const H = 480;
  const hub = { x: W / 2, y: H / 2 };
  const ly = (i, n) => 30 + (i * (H - 60)) / (n - 1);
  const ry = (i, n) => 110 + (i * (H - 220)) / (n - 1);
  const node = (x, y, ic, label, cls) =>
    `<g class="node ${cls}" transform="translate(${x} ${y})"><rect x="-70" y="-17" width="140" height="34" rx="17"/><g transform="translate(-60 -9) scale(0.75)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon(
      ic,
    )
      .replace(/<svg[^>]*>/, "")
      .replace("</svg>", "")}</g><text x="-36" y="5">${e(label)}</text></g>`;
  const lines = [
    ...left.map(
      (_, i) =>
        `<path class="edge in" d="M ${130 + 70} ${ly(i, left.length)} C ${W / 2 - 120} ${ly(i, left.length)}, ${W / 2 - 150} ${hub.y}, ${hub.x - 90} ${hub.y}"/>`,
    ),
    ...right.map(
      (_, i) =>
        `<path class="edge out" d="M ${hub.x + 90} ${hub.y} C ${W / 2 + 150} ${hub.y}, ${W / 2 + 120} ${ry(i, right.length)}, ${W - 130 - 70} ${ry(i, right.length)}"/>`,
    ),
  ].join("");
  // The protocol on each line, just beside its system or assistant.
  const protocols = [
    ...left.map(
      ([, , p], i) =>
        `<text class="protocol" x="${130 + 78}" y="${ly(i, left.length) - 7}">${e(p)}</text>`,
    ),
    ...right.map(
      ([, , p], i) =>
        `<text class="protocol end" x="${W - 130 - 78}" y="${ry(i, right.length) - 7}">${e(p)}</text>`,
    ),
  ].join("");
  return `<figure class="star">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="star-title">
        <title id="star-title">${e(`${s.home} → ${s.hub} → ${s.assistants}`)}</title>
        ${lines}
        ${protocols}
        ${left.map(([ic, l], i) => node(130, ly(i, left.length), ic, l, "system")).join("")}
        ${right.map(([ic, l], i) => node(W - 130, ry(i, right.length), ic, l, "assistant")).join("")}
        <g class="hub" transform="translate(${hub.x} ${hub.y})"><rect x="-90" y="-52" width="180" height="104" rx="22"/><image href="ASSETS/logo-mark-dark.svg" x="-18" y="-44" width="36" height="36"/><text y="14" class="hub-name">${e(s.hub)}</text><text y="34" class="hub-sub">${e(s.hubSub)}</text></g>
      </svg>
      <figcaption><span>${e(s.home)}</span><span>${e(s.assistants)}</span></figcaption>
    </figure>`;
}

function homePage(lang, base) {
  const h = HOME[lang];
  const links = {
    manual: `${base}${lang}/manual/`,
    catalogue: `${LINKS.catalogue}${lang === "de" ? "" : "en/"}`,
    source: LINKS.source,
  };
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
        <p class="kicker">${e(h.hero.kicker)}</p>
        <h1>${e(h.hero.title)}</h1>
        <p class="lead">${e(h.hero.lead)}</p>
        <p class="buttons"><a class="button primary" href="${links.manual}install/">${e(h.hero.start)}</a> <a class="button" href="${links.catalogue}">${e(h.hero.packages)}</a></p>
      </div>
      <img class="hero-mark" src="${base}assets/app-icon.svg" alt="" width="200" height="200">
    </section>
    <section class="band">
      <h2>${e(h.star.title)}</h2>
      <p class="lead narrow">${e(h.star.text)}</p>
      ${star(lang).replace("ASSETS/", `${base}assets/`)}
    </section>
    <section>
      <h2>${e(h.more.title)}</h2>
      <p class="lead narrow">${e(h.more.text)}</p>
      <ul class="points">${h.more.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    </section>
    <section id="features">
      <h2>${e(h.features.title)}</h2>
      <div class="cards">${h.features.items
        .map(
          ([ic, title, text]) =>
            `<div class="card"><span class="icon">${icon(ic)}</span><h3>${e(title)}</h3><p>${e(text)}</p></div>`,
        )
        .join("")}</div>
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
