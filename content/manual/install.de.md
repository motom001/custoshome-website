# Installieren

CustosHome läuft als ein Container. Du brauchst einen Rechner im Heimnetz mit Docker – einen Server, ein NAS oder einen Raspberry Pi – und für Claude im Browser oder in der App eine https-Adresse über deinen Reverse Proxy.

## 1. Container starten

1. Lade die [`docker-compose.yml`](https://github.com/motom001/custoshome/blob/main/docker-compose.yml) auf deinen Server.
2. Starte CustosHome:

   ```sh
   docker compose up -d
   ```

Einzustellen ist nichts. CustosHome findet den Docker-Socket selbst, legt seinen Datenordner an und läuft danach als normaler Benutzer ohne Root-Rechte.

> Der Port ist nur an `127.0.0.1:3000` gebunden. Dein Reverse Proxy (Nginx Proxy Manager, Caddy, Traefik …) leitet einen Hostnamen mit https dorthin, zum Beispiel `https://custoshome.example.org`.

<a id="einrichten"></a>

## 2. Einrichten

Öffne CustosHome gleich nach dem Start im Browser, über deinen Reverse Proxy oder auf dem Server selbst. Ein Assistent führt dich durch vier Schritte:

1. **Sprache:** in welcher CustosHome mit dir spricht.
2. **Dein Konto:** Name, E-Mail-Adresse und Passwort. Mit ihm verwaltest du CustosHome.
3. **Öffentliche Adresse:** die Adresse, unter der dein KI-Assistent CustosHome erreicht. Eingetragen ist die, unter der du die Seite geöffnet hast.
4. **Zusammenfassung:** Erst mit **Jetzt einrichten** wird etwas angelegt. Danach bist du angemeldet.

![Der Assistent beim ersten Start](shot:setup)

> Wer ein frisches CustosHome zuerst öffnet, richtet es ein und wird sein Admin. Mach es deshalb gleich nach dem Start. Danach ist der Assistent für immer geschlossen.

![Die Zusammenfassung vor dem Einrichten](shot:setup-summary)

## 3. Weiter geht's

- [Einen KI-Assistenten anbinden](ai-assistants.de.md) – mit der Adresse aus der Werkbank.
- [Pakete installieren](packages.de.md) – für jedes System deines Zuhauses eines.

## Einstellungen

Keine ist nötig; jede überschreibt nur. Alle beginnen mit `CUSTOSHOME_`:

| Variable                   | Was                                                     |
| -------------------------- | ------------------------------------------------------- |
| `CUSTOSHOME_PUBLIC_URL`    | die https-Adresse, unter der Claude CustosHome erreicht |
| `CUSTOSHOME_DOCKER_SOCKET` | ein anderer Pfad, oder `off` für kein Docker            |
| `CUSTOSHOME_PORT`          | Port im Container, Standard `3000`                      |
| `CUSTOSHOME_DATA_DIR`      | Datenordner, Standard `/data`                           |

Mehr dazu, zum Docker-Socket und zum Datenordner auf einem NAS: [docs/deploy.de.md](https://github.com/motom001/custoshome/blob/main/docs/deploy.de.md).
