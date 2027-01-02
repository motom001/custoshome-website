# custoshome-website

**English** · [Deutsch](README.de.md)

[![Licence](https://img.shields.io/badge/Licence-Apache--2.0-blue)](LICENSE)
[![Support the project](https://img.shields.io/badge/Support-GitHub_Sponsors-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/motom001)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo/logo-wordmark-dark.svg">
  <img src="docs/logo/logo-wordmark.svg" alt="CustosHome" width="300">
</picture>

The website of [CustosHome](https://github.com/motom001/custoshome) on GitHub Pages ([motom001.github.io/custoshome-website](https://motom001.github.io/custoshome-website/); later custoshome.de): what CustosHome is, how to install it, and which packages there are.

## Status

The start page and the manual (German and English) are built from `content/` and published by the workflow `Pages` on every push to main and once a week. The screenshots of the manual are taken each week from the newest CustosHome image (`next`) with made-up data; they are not stored in the repository.

## Build it yourself

```sh
npm ci
npm run build          # dist/, without screenshots: the manual shows placeholders
npm run screenshots    # needs a running, fresh CustosHome: CUSTOSHOME_URL
npm run check          # format, tests, build
```

- Start page texts: `content/home.mjs`. Manual: `content/manual/<page>.md` and `<page>.de.md`, order, areas and names in `content/manual.mjs`.
- The slugs of the manual are the ones CustosHome links from its **?** icons (`/{lang}/manual/<slug>/`); do not rename them.
- A screenshot in a manual page: `![Caption](shot:name)`, taken by `scripts/screenshots.mjs`.
- The watchman and the stage: `scripts/stage.mjs`, its questions in `content/home.mjs`, the movement in `assets/home.js` and `assets/style.css`. It stands still for people who reduce motion; the manual has none.
- Header, footer, the look of the manual and its search come from [`@basis-app/tooling/website`](https://github.com/motom001/basis-app/blob/main/packages/tooling/README.md#website-with-manual), the addresses from `scripts/site.mjs`, the colours from `assets/site.css`. The package catalogue uses a copy of header and footer: after a change run `npm run frame -- ../custoshome-registry/frame` and open a pull request there.
- The Workbench of CustosHome searches the manual too: it reads `<lang>/manual/search/search_index.json`, which the build writes.
- Legal notice and privacy policy stand on [basis-app.de](https://basis-app.de/en/) for the whole family. `imprint/` and `privacy/` lead there.
- The picture of the rights on the start page (`assets/images/`) shows CustosHome with made-up data, cut from `docs/screenshots/workbench-rights-{de,en}.png` of [custoshome](https://github.com/motom001/custoshome); renew it when the table changes.
- Heading font: [Outfit](https://github.com/Outfitio/Outfit-Fonts) (OFL 1.1), in `assets/fonts/`.
- Icons: [Lucide](https://lucide.dev) (ISC), in `assets/icons/`.

## Rules

- Every page exists in English and German, complete.
- No personal data, ever: screenshots and examples use a made-up home.
- How we work: [AGENTS.md](AGENTS.md).

## Licence

[Apache-2.0](LICENSE)
