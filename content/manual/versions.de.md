# Versionen und Updates

Unter **Werkbank → Versionen** steht, welche Version von CustosHome läuft, aus welchem Commit, auf welchem Node.js und Betriebssystem, und welche Pakete installiert sind.

![Versionen und Bestandteile](shot:versions)

## Nach neueren Versionen suchen

Öffnest du die Übersicht der Werkbank, fragt CustosHome bei GitHub nach dem neuesten Image auf deinem Kanal und merkt sich die Antwort sechs Stunden. **Nach neueren Versionen suchen** fragt sofort. GitHub erfährt dabei deine IP-Adresse, aber nichts über deine Installation.

## Aktualisieren

CustosHome aktualisierst du wie jeden Container:

```sh
docker compose pull
docker compose up -d
```

Die Kanäle: `next` bekommt jede Änderung, `beta` einmal pro Woche, `latest` nach mindestens sieben Tagen ohne kritischen Fehler. `beta` und `latest` gibt es, sobald die erste Version auf ihnen erschienen ist; bis dahin nimm `next`.

## Für den Support

**Für den Support kopieren** legt alle Angaben dieser Seite als Text in die Zwischenablage – zum Einfügen in ein Issue. Persönliche Daten stehen nicht darin.
