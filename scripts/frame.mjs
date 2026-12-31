/**
 * The head and foot every page of CustosHome shares: start page, manual and package catalogue. One place for the
 * links and the language switch, with its own style (assets/frame.css, prefix `ch-`), so that it looks the same
 * whatever else a page loads.
 */
export const LINKS = {
  source: "https://github.com/motom001/custoshome",
  catalogue: "https://motom001.github.io/custoshome-registry/",
  website: "https://github.com/motom001/custoshome-website",
};

const T = {
  de: {
    nav: "CustosHome-Seiten",
    home: "Startseite",
    manual: "Handbuch",
    packages: "Pakete",
    language: "Sprache",
    claim: "Der Wächter zwischen deinem KI-Assistenten und deinem Zuhause.",
    features: "Was es kann",
    install: "Installieren",
    project: "Projekt",
    source: "Quellcode",
    help: "Mitmachen",
    security: "Sicherheitslücke melden",
    legal: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutz",
    familyText: "CustosHome gehört zur basis-app-Familie, wie Ablago und DomusVox.",
    licence: "Code: Apache-2.0, Open Source",
    suffix: ".de",
  },
  en: {
    nav: "CustosHome pages",
    home: "Start page",
    manual: "Manual",
    packages: "Packages",
    language: "Language",
    claim: "The watchman between your AI assistant and your home.",
    features: "What it does",
    install: "Install",
    project: "Project",
    source: "Source code",
    help: "Contribute",
    security: "Report a vulnerability",
    legal: "Legal",
    imprint: "Legal notice",
    privacy: "Privacy",
    familyText: "CustosHome belongs to the basis-app family, like Ablago and DomusVox.",
    licence: "Code: Apache-2.0, open source",
    suffix: "",
  },
};
const NAMES = { de: "Deutsch", en: "English" };

/**
 * `site` is the address of the website's root and `assets` of its assets, both relative or absolute;
 * `current` is home, manual or packages (another page marks no link); `languages` maps each language to this page's address in it.
 */
function parts({ lang, site, assets, catalogue }) {
  const t = T[lang];
  const home = `${site}${lang}/`;
  const packages = catalogue ?? `${LINKS.catalogue}${lang === "de" ? "" : "en/"}`;
  const brand = `<a class="ch-brand" href="${home}"><picture><source media="(prefers-color-scheme: dark)" srcset="${assets}logo-wordmark-dark.svg"><img src="${assets}logo-wordmark.svg" alt="CustosHome" width="162" height="36"></picture></a>`;
  return { t, home, packages, brand };
}

export function header({ lang, current, languages, ...where }) {
  const { t, home, packages, brand } = parts({ lang, ...where });
  const links = [
    ["home", home, t.home],
    ["manual", `${home}manual/`, t.manual],
    ["packages", packages, t.packages],
    ["source", LINKS.source, "GitHub"],
  ]
    .map(
      ([id, href, text]) =>
        `<li><a href="${href}"${id === current ? ' aria-current="true"' : ""}>${text}</a></li>`,
    )
    .join("");
  const switcher = Object.keys(T)
    .map((l) =>
      l === lang
        ? `<span aria-current="true">${l.toUpperCase()}</span>`
        : `<a href="${languages[l]}" hreflang="${l}" lang="${l}" title="${NAMES[l]}">${l.toUpperCase()}</a>`,
    )
    .join("");
  return `<header class="ch-head">
    <nav class="ch-in" aria-label="${t.nav}">
      ${brand}
      <ul class="ch-links">${links}</ul>
      <div class="ch-lang" role="group" aria-label="${t.language}">${switcher}</div>
    </nav>
  </header>`;
}

/** `extra` is HTML of the page's own, such as the licence of its icons. */
export function footer({ lang, extra = "", ...where }) {
  const { t, home, packages, brand } = parts({ lang, ...where });
  const list = (items) =>
    `<ul>${items.map(([href, text]) => `<li><a href="${href}">${text}</a></li>`).join("")}</ul>`;
  return `<footer class="ch-foot">
    <div class="ch-in">
      <div class="ch-cols">
        <div>${brand}<p>${t.claim}</p><p>${t.familyText}</p></div>
        <div><h2>CustosHome</h2>${list([
          [`${home}#features`, t.features],
          [`${home}manual/install/`, t.install],
          [`${home}manual/`, t.manual],
          [packages, t.packages],
        ])}</div>
        <div><h2>${t.project}</h2>${list([
          [LINKS.source, t.source],
          [`${LINKS.source}/blob/main/CONTRIBUTING${t.suffix}.md`, t.help],
          [`${LINKS.source}/blob/main/SECURITY${t.suffix}.md`, t.security],
        ])}</div>
        <div><h2>${t.legal}</h2>${list([
          [`${home}imprint/`, t.imprint],
          [`${home}privacy/`, t.privacy],
        ])}</div>
      </div>
      <p class="ch-extra">${t.licence}${extra ? ` · ${extra}` : ""}</p>
    </div>
  </footer>`;
}
