# Versionen und Updates

Unter **Werkbank → Versionen** steht, welche Version von CustosHome läuft, aus welchem Commit, auf welchem Node.js und Betriebssystem, und welche Pakete installiert sind.

![Versionen und Bestandteile](shot:versions)

## Nach neueren Versionen suchen

**Nach neueren Versionen suchen** fragt GitHub nach dem neuesten Image auf deinem Kanal – nur, wenn du den Knopf drückst. Über deine Installation wird dabei nichts gesendet.

## Aktualisieren

CustosHome aktualisierst du wie jeden Container:

```sh
docker compose pull
docker compose up -d
```

Die Kanäle: `next` bekommt jede Änderung, `beta` einmal pro Woche, `latest` nach mindestens sieben Tagen ohne kritischen Fehler.

## Für den Support

**Für den Support kopieren** legt alle Angaben dieser Seite als Text in die Zwischenablage – zum Einfügen in ein Issue. Persönliche Daten stehen nicht darin.
