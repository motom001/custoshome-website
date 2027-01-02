/**
 * Builds the website of CustosHome into dist/: the start page and the manual, in German and English.
 *
 *   node scripts/build.mjs [out]      default out: dist
 *
 *   /                         chooses the language of the browser (German without JavaScript)
 *   /de/  /en/                start page: what CustosHome does
 *   /de/manual/               start page of the manual: search and areas
 *   /de/manual/<page>/        a page (content/manual/<page>.de.md, order and areas in content/manual.mjs)
 *   /de/manual/search/search_index.json    the same search for the Workbench of CustosHome
 *   /assets/                  style, icons, pictures of the start page
 *
 * Header, footer, manual and its search come from @basis-app/tooling/website, the same for every app of the family.
 *
 * Screenshots come from scripts/screenshots.mjs, taken of the newest CustosHome once a week by the workflow
 * "Pages". In Markdown `![text](shot:packages)` shows assets/screenshots/<lang>/packages.png, else the other
 * language's, else a note that the picture comes with the next run. Nothing here needs the network.
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LEGAL, buildManual, entriesOf } from "@basis-app/tooling/website";
import { HOME, SYSTEMS } from "../content/home.mjs";
import { MANUAL, START } from "../content/manual.mjs";
import { CATALOGUE, HOME_AT, MANUAL_AT, REPOSITORY, SITE, SOURCE } from "./site.mjs";
import { portrait, stage } from "./stage.mjs";
import { crudx, phone, planCard, rightsDemo, visual } from "./visuals.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const LANGS = ["de", "en"];
const SHOT_NOTE = {
  de: "Bildschirmfotos zeigen die aktuelle Version mit erfundenen Daten und werden jede Woche neu aufgenommen.",
  en: "Screenshots show the current version with made-up data and are taken anew every week.",
};
const SHOT_MISSING = {
  de: "Das Bild kommt mit dem nächsten wöchentlichen Lauf.",
  en: "The picture comes with the next weekly run.",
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
    catalogue: `${CATALOGUE}${lang === "de" ? "" : "en/"}`,
    source: SOURCE,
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
      <p class="quiet small">${e(SHOT_NOTE[lang])}</p>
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
      <pre class="terminal" aria-hidden="true"><span class="typed">$ docker compose up -d</span>\n<span class="reply">✔ Container custoshome  Started</span></pre>
      <ol class="steps">${h.install.steps.map((s) => `<li>${fill(s, links)}</li>`).join("")}</ol>
      <p><a class="button primary" href="${links.manual}install/">${e(h.install.more)}</a></p>
    </section>`;
  return SITE.page({
    lang,
    path: `${lang}/`,
    languages: HOME_AT,
    current: "start",
    title: h.title,
    description: h.description,
    main: `<div class="home">\n${body}\n</div>`,
    extra: `Icons: <a href="${base}assets/icons/LICENSE">Lucide (ISC)</a>`,
    styles: ["assets/style.css"],
    head: `<script>document.documentElement.classList.add("js")</script>\n<script type="module" src="${base}assets/home.js"></script>\n`,
  });
}

/**
 * The Markdown of the manual with its screenshots, in a folder of its own: `shot:packages` becomes the picture of the
 * page's language. A picture that is not taken yet is a drawing that says so.
 */
function prepared(root) {
  const folder = mkdtempSync(join(tmpdir(), "custoshome-manual-"));
  const at = (...path) => join(folder, "content/manual", ...path);
  mkdirSync(at("shots"), { recursive: true });
  for (const lang of LANGS) {
    writeFileSync(
      at("shots", `missing-${lang}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="120" viewBox="0 0 640 120"><rect x="1" y="1" width="638" height="118" rx="10" fill="#eef2f6" stroke="#8a97a5" stroke-dasharray="6 5"/><text x="320" y="66" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#3b4855">${SHOT_MISSING[lang]}</text></svg>\n`,
    );
    for (const { slug } of MANUAL) {
      const file = `${slug}${lang === "de" ? ".de" : ""}.md`;
      const text = readFileSync(join(root, "content/manual", file), "utf8");
      writeFileSync(
        at(file),
        text.replace(/\(shot:([\w-]+)\)/g, (_, name) => {
          const found = shot(name, lang, root);
          if (!found) return `(shots/missing-${lang}.svg)`;
          const own = `${name}-${found.lang}.png`;
          cpSync(join(root, found.src), at("shots", own));
          return `(shots/${own})`;
        }),
      );
    }
  }
  return folder;
}

/** The search of the manual in the form of mkdocs: that is what the Workbench of CustosHome reads. */
const searchIndex = (pages, lang) =>
  JSON.stringify({
    config: { lang: [lang] },
    docs: pages
      .filter((page) => page.lang === lang && page.file)
      .flatMap((page) =>
        entriesOf(page.html, 0).map(([, anchor, heading, text]) => ({
          location: `${page.path.slice(MANUAL_AT[lang].length)}${anchor && `#${anchor}`}`,
          title: heading || page.title,
          text,
        })),
      ),
  });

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

/** Legal notice and privacy policy stand on basis-app.de for the whole family; the old addresses lead there. */
const moved = (lang, to) => `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex">
  <title>CustosHome</title>
  <meta http-equiv="refresh" content="0; url=${to}">
</head>
<body><p><a href="${to}">${to}</a></p></body>
</html>
`;

/** Builds the whole site into `out`. Returns the list of written files (relative). */
export function build(out = join(ROOT, "dist"), root = ROOT) {
  rmSync(out, { recursive: true, force: true });
  const files = [];
  const write = (rel, content) => {
    const file = rel === "" || rel.endsWith("/") ? `${rel}index.html` : rel;
    mkdirSync(dirname(join(out, file)), { recursive: true });
    writeFileSync(join(out, file), content);
    files.push(file);
  };
  write("index.html", chooser);
  write("404.html", chooser.replace("location.hash", '""'));
  write(".nojekyll", "");
  const folder = prepared(root);
  const manual = buildManual({
    root: folder,
    repository: REPOSITORY,
    images: "assets/manual/",
    start: { path: MANUAL_AT, ...START },
    pages: MANUAL.map(({ slug, area, ...name }) => ({
      id: slug,
      source: `content/manual/${slug}`,
      area,
      name,
      path: { de: `${MANUAL_AT.de}${slug}/`, en: `${MANUAL_AT.en}${slug}/` },
    })),
  });
  for (const lang of LANGS) {
    write(HOME_AT[lang], homePage(lang, "../"));
    write(`${lang}/imprint/`, moved(lang, LEGAL.notice[lang]));
    write(`${lang}/privacy/`, moved(lang, LEGAL.privacy[lang]));
    write(`${MANUAL_AT[lang]}search/search_index.json`, searchIndex(manual.pages, lang));
  }
  for (const page of manual.pages)
    write(
      page.path,
      SITE.page({
        ...page,
        current: "manual",
        title: page.file ? `${page.title} – CustosHome` : `CustosHome: ${page.title}`,
      }),
    );
  for (const { path, content } of manual.files) write(path, content);
  cpSync(join(root, "assets"), join(out, "assets"), { recursive: true });
  for (const { from, to } of manual.pictures) cpSync(join(folder, from), join(out, to));
  rmSync(folder, { recursive: true });
  for (const [from, to] of [
    ["@basis-app/ui/tokens.css", "tokens.css"],
    ["@basis-app/ui/web.css", "web.css"],
    ["@basis-app/tooling/website/manual.css", "manual.css"],
  ])
    cpSync(fileURLToPath(import.meta.resolve(from)), join(out, "assets", to));
  cpSync(join(root, "docs/logo/favicon.svg"), join(out, "assets/favicon.svg"));
  cpSync(join(root, "docs/logo/app-icon.svg"), join(out, "assets/logo.svg"));
  return files;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = process.argv[2] ?? join(ROOT, "dist");
  const files = build(out);
  console.log(`website: ${files.length} files in ${out}`);
}
