# Pakete

Ein Paket bringt CustosHome ein System deines Zuhauses bei – Docker, Home Assistant, dein NAS, das Netzwerk – und bringt die Werkzeuge mit, die der Assistent dafür nutzen kann. Installiere nur, was du hast.

![Der Bereich „Pakete“ mit dem installierten Docker-Paket](shot:packages)

## Aus dem Katalog installieren

1. Öffne **Werkbank → Pakete** und wähle **Katalog abrufen**.
2. Unter **Verfügbar** stehen alle Pakete des [signierten Katalogs](https://motom001.github.io/custoshome-registry/).
3. Wähle ein Paket. Die **Vorschau** zeigt, was es mitbringt und was sein Code darf: welche Werkzeuge, welche Adressen es erreicht.
4. Bestätige mit **Installieren**.

Danach legt CustosHome für das Paket eine [Verbindung](connections.de.md) an oder fragt nach Adresse und Zugangsdaten.

![Die Vorschau vor dem Installieren](shot:package-preview)

## Aus einer Datei installieren

Ohne Internet: Unter **Paketdatei hochladen** nimmst du eine einzelne Paketdatei (`.zip`) oder eine Sammeldatei, die du auf der Katalog-Webseite unter „Pakete herunterladen“ zusammenstellst. Beide werden so streng geprüft wie der Katalog. Steht die Prüfsumme der Datei im offiziellen Katalog, gilt sie als offiziell; bei jeder anderen bestätigst du die Herkunft.

## Ein installiertes Paket

Wählst du ein Paket in der Liste, siehst du Version, Herkunft, was sein Code darf, ob er läuft und wie oft er aufgerufen wurde. Unter **Verlauf** steht, wann es installiert und aktualisiert wurde. **Entfernen** nimmt es samt Verbindungen wieder heraus.

![Das Docker-Paket, geöffnet](shot:package)

## Neue Versionen

**Katalog abrufen** nennt auch neuere Versionen installierter Pakete. Sie stehen unter **Neue Versionen**; **Alle aktualisieren** holt sie auf einmal, wieder mit Vorschau.

## Was ein Paket darf

- Sein Code läuft abgeschottet in einer WebAssembly-Umgebung auf deinem Server, ohne Zugriff auf Dateien.
- Er erreicht nur die Adressen, die du in seinen Einstellungen einträgst.
- Jedes Paket startet lesend. Werkzeuge, die etwas ändern, bleiben verborgen, bis du sie unter [Berechtigungen](rights.de.md) erlaubst.
