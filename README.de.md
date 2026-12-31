# custoshome-website

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo/logo-wordmark-dark.svg">
  <img src="docs/logo/logo-wordmark.svg" alt="CustosHome" width="300">
</picture>

Die Webseite von [CustosHome](https://github.com/motom001/custoshome) auf GitHub Pages ([motom001.github.io/custoshome-website](https://motom001.github.io/custoshome-website/); später custoshome.de): was CustosHome ist, wie man es installiert und welche Pakete es gibt.

[English](README.md) · **Deutsch**

## Stand

Startseite und Handbuch (Deutsch und Englisch) entstehen aus `content/` und werden vom Workflow `Pages` bei jedem Push auf main und einmal pro Woche veröffentlicht. Die Bildschirmfotos des Handbuchs entstehen jede Woche neu aus dem neuesten CustosHome-Image (`next`) mit erfundenen Daten; sie liegen nicht im Repository.

## Selbst bauen

```sh
npm ci
npm run build          # dist/, ohne Bildschirmfotos: das Handbuch zeigt Platzhalter
npm run screenshots    # braucht ein laufendes, frisches CustosHome: CUSTOSHOME_URL, CUSTOSHOME_SETUP_CODE
npm run check          # Format, Tests, Bauen
```

- Texte der Startseite: `content/home.mjs`. Handbuch: `content/manual/<lang>/*.md`, Reihenfolge und Titel in `content/manual.mjs`.
- Die Pfade des Handbuchs sind die, auf die CustosHome mit seinen **?**-Symbolen verlinkt (`/{lang}/manual/<slug>/`); nicht umbenennen.
- Ein Bildschirmfoto in einer Handbuchseite: `![Bildunterschrift](shot:name)`, aufgenommen von `scripts/screenshots.mjs`.
- Der Wächter und die Bühne: `scripts/stage.mjs`, seine Fragen in `content/home.mjs`, die Bewegung in `assets/home.js` und `assets/style.css`. Wer weniger Bewegung eingestellt hat, sieht ein stehendes Bild; das Handbuch bewegt sich nicht.
- Kopf- und Fußzeile aller Seiten: `scripts/frame.mjs` und `assets/frame.css`. Der Paketkatalog nutzt eine Kopie: nach einer Änderung `npm run frame -- ../custoshome-registry/frame` ausführen und dort einen Pull Request öffnen.
- Impressum und Datenschutz: `content/legal/{de,en}/`, verlinkt im Fuß jeder Seite und des Paketkatalogs. Sie nennen mit Absicht eine echte Person. Speichert oder lädt eine Seite etwas Neues, ändere die Datenschutzerklärung mit.
- Das Bild der Berechtigungen auf der Startseite (`assets/images/`) zeigt CustosHome mit erfundenen Daten, ausgeschnitten aus `docs/screenshots/workbench-rights-{de,en}.png` von [custoshome](https://github.com/motom001/custoshome); bei einer Änderung der Tabelle erneuern.
- Schrift der Überschriften: [Outfit](https://github.com/Outfitio/Outfit-Fonts) (OFL 1.1), in `assets/fonts/`.
- Symbole: [Lucide](https://lucide.dev) (ISC), in `assets/icons/`.

## Regeln

- Jede Seite gibt es auf Englisch und Deutsch, vollständig.
- Niemals persönliche Daten: Bildschirmfotos und Beispiele nutzen ein erfundenes Zuhause.
- Wie wir arbeiten: [AGENTS.de.md](AGENTS.de.md).

## Lizenz

[Apache-2.0](LICENSE)
