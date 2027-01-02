# custoshome-website

[English](README.md) · **Deutsch**

[![Lizenz](https://img.shields.io/badge/Lizenz-Apache--2.0-blue)](LICENSE)
[![Projekt unterstützen](https://img.shields.io/badge/Unterst%C3%BCtzen-GitHub_Sponsors-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/motom001)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo/logo-wordmark-dark.svg">
  <img src="docs/logo/logo-wordmark.svg" alt="CustosHome" width="300">
</picture>

Die Webseite von [CustosHome](https://github.com/motom001/custoshome) auf GitHub Pages ([motom001.github.io/custoshome-website](https://motom001.github.io/custoshome-website/); später custoshome.de): was CustosHome ist, wie man es installiert und welche Pakete es gibt.

## Stand

Startseite und Handbuch (Deutsch und Englisch) entstehen aus `content/` und werden vom Workflow `Pages` bei jedem Push auf main und einmal pro Woche veröffentlicht. Die Bildschirmfotos des Handbuchs entstehen jede Woche neu aus dem neuesten CustosHome-Image (`next`) mit erfundenen Daten; sie liegen nicht im Repository.

## Selbst bauen

```sh
npm ci
npm run build          # dist/, ohne Bildschirmfotos: das Handbuch zeigt Platzhalter
npm run screenshots    # braucht ein laufendes, frisches CustosHome: CUSTOSHOME_URL
npm run check          # Format, Tests, Bauen
```

- Texte der Startseite: `content/home.mjs`. Handbuch: `content/manual/<seite>.de.md` und `<seite>.md`, Reihenfolge, Bereiche und Namen in `content/manual.mjs`.
- Die Pfade des Handbuchs sind die, auf die CustosHome mit seinen **?**-Symbolen verlinkt (`/{lang}/manual/<slug>/`); nicht umbenennen.
- Ein Bildschirmfoto in einer Handbuchseite: `![Bildunterschrift](shot:name)`, aufgenommen von `scripts/screenshots.mjs`.
- Der Wächter und die Bühne: `scripts/stage.mjs`, seine Fragen in `content/home.mjs`, die Bewegung in `assets/home.js` und `assets/style.css`. Wer weniger Bewegung eingestellt hat, sieht ein stehendes Bild; das Handbuch bewegt sich nicht.
- Kopf- und Fußzeile, das Aussehen des Handbuchs und seine Suche kommen aus [`@basis-app/tooling/website`](https://github.com/motom001/basis-app/blob/main/packages/tooling/README.de.md), die Adressen aus `scripts/site.mjs`, die Farben aus `assets/site.css`. Der Paketkatalog nutzt eine Kopie von Kopf- und Fußzeile: nach einer Änderung `npm run frame -- ../custoshome-registry/frame` ausführen und dort einen Pull Request öffnen.
- Auch die Werkbank von CustosHome durchsucht das Handbuch: Sie liest `<sprache>/manual/search/search_index.json`, das der Build schreibt.
- Impressum und Datenschutz stehen auf [basis-app.de](https://basis-app.de/) für die ganze Familie. `imprint/` und `privacy/` leiten dorthin weiter.
- Das Bild der Berechtigungen auf der Startseite (`assets/images/`) zeigt CustosHome mit erfundenen Daten, ausgeschnitten aus `docs/screenshots/workbench-rights-{de,en}.png` von [custoshome](https://github.com/motom001/custoshome); bei einer Änderung der Tabelle erneuern.
- Schrift der Überschriften: [Outfit](https://github.com/Outfitio/Outfit-Fonts) (OFL 1.1), in `assets/fonts/`.
- Symbole: [Lucide](https://lucide.dev) (ISC), in `assets/icons/`.

## Regeln

- Jede Seite gibt es auf Englisch und Deutsch, vollständig.
- Niemals persönliche Daten: Bildschirmfotos und Beispiele nutzen ein erfundenes Zuhause.
- Wie wir arbeiten: [AGENTS.de.md](AGENTS.de.md).

## Lizenz

[Apache-2.0](LICENSE)
