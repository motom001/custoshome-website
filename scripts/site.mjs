/** Where everything of CustosHome stands on the web, and the header and footer of the family for it. */
import { website } from "@basis-app/tooling/website";

export const ADDRESS = "https://motom001.github.io/custoshome-website/";
export const CATALOGUE = "https://motom001.github.io/custoshome-registry/";
export const SOURCE = "https://github.com/motom001/custoshome";
export const REPOSITORY = "https://github.com/motom001/custoshome-website";

/** The start page and the manual in each language, as paths below the root. */
export const HOME_AT = { de: "de/", en: "en/" };
export const MANUAL_AT = { de: "de/manual/", en: "en/manual/" };

const SECURITY = { de: "Sicherheitslücke melden", en: "Report a vulnerability" };

export const SITE = website({
  app: { id: "custoshome", name: "CustosHome" },
  address: ADDRESS,
  repository: SOURCE,
  home: HOME_AT,
  manual: MANUAL_AT,
  logo: "assets/logo.svg",
  styles: ["assets/tokens.css", "assets/web.css", "assets/manual.css", "assets/site.css"],
  navigation: (lang) => [
    {
      id: "packages",
      href: `${CATALOGUE}${lang === "de" ? "" : "en/"}`,
      text: lang === "de" ? "Pakete" : "Packages",
    },
  ],
  links: (lang) => [
    { href: `${MANUAL_AT[lang]}install/`, text: lang === "de" ? "Installieren" : "Install" },
    {
      href: `${SOURCE}/blob/main/SECURITY${lang === "de" ? ".de" : ""}.md`,
      text: SECURITY[lang],
    },
  ],
});
