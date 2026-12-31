# custoshome-website

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo/logo-wordmark-dark.svg">
  <img src="docs/logo/logo-wordmark.svg" alt="CustosHome" width="300">
</picture>

The website of [CustosHome](https://github.com/motom001/custoshome) on GitHub Pages ([motom001.github.io/custoshome-website](https://motom001.github.io/custoshome-website/); later custoshome.de): what CustosHome is, how to install it, and which packages there are.

**English** · [Deutsch](README.de.md)

## Status

The start page and the manual (German and English) are built from `content/` and published by the workflow `Pages` on every push to main and once a week. The screenshots of the manual are taken each week from the newest CustosHome image (`next`) with made-up data; they are not stored in the repository.

## Build it yourself

```sh
npm ci
npm run build          # dist/, without screenshots: the manual shows placeholders
npm run screenshots    # needs a running, fresh CustosHome: CUSTOSHOME_URL, CUSTOSHOME_SETUP_CODE
npm run check          # format, tests, build
```

- Start page texts: `content/home.mjs`. Manual: `content/manual/<lang>/*.md`, order and titles in `content/manual.mjs`.
- The slugs of the manual are the ones CustosHome links from its **?** icons (`/{lang}/manual/<slug>/`); do not rename them.
- A screenshot in a manual page: `![Caption](shot:name)`, taken by `scripts/screenshots.mjs`.
- The watchman and the stage: `scripts/stage.mjs`, its questions in `content/home.mjs`, the movement in `assets/home.js` and `assets/style.css`. It stands still for people who reduce motion; the manual has none.
- Head and foot of every page: `scripts/frame.mjs` and `assets/frame.css`. The package catalogue uses a copy: after a change run `npm run frame -- ../custoshome-registry/frame` and open a pull request there.
- Legal notice and privacy policy: `content/legal/{de,en}/`, linked in the foot of every page and of the package catalogue. They name a real person on purpose. When a page starts to store or load something new, change the privacy policy with it.
- The picture of the rights on the start page (`assets/images/`) shows CustosHome with made-up data, cut from `docs/screenshots/workbench-rights-{de,en}.png` of [custoshome](https://github.com/motom001/custoshome); renew it when the table changes.
- Heading font: [Outfit](https://github.com/Outfitio/Outfit-Fonts) (OFL 1.1), in `assets/fonts/`.
- Icons: [Lucide](https://lucide.dev) (ISC), in `assets/icons/`.

## Rules

- Every page exists in English and German, complete.
- No personal data, ever: screenshots and examples use a made-up home.
- How we work: [AGENTS.md](AGENTS.md).

## Licence

[Apache-2.0](LICENSE)
