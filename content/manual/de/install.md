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

## 2. Einrichten {#einrichten}

Beim ersten Start schreibt CustosHome einen **Einrichtungscode** ins Log und in die Datei `SETUP_CODE` im Datenordner:

```sh
docker compose logs custoshome
```

Öffne CustosHome im Browser. Die Seite fragt nach dem Code, der E-Mail-Adresse des Admins und der öffentlichen Adresse (vorausgefüllt mit der Adresse, unter der du die Seite geöffnet hast).

![Die Seite „CustosHome einrichten“](shot:setup)

Auf der nächsten Seite legst du dein Passwort fest. Danach meldest du dich mit E-Mail-Adresse und Passwort an.

![Passwort festlegen](shot:password)

## 3. Weiter geht's

- [Einen KI-Assistenten anbinden](../ai-assistants/) – mit der Adresse aus der Werkbank.
- [Pakete installieren](../packages/) – für jedes System deines Zuhauses eines.

## Einstellungen

Keine ist nötig; jede überschreibt nur. Alle beginnen mit `CUSTOSHOME_`:

| Variable                   | Was                                                                      |
| -------------------------- | ------------------------------------------------------------------------ |
| `CUSTOSHOME_PUBLIC_URL`    | die https-Adresse, unter der Claude CustosHome erreicht                  |
| `CUSTOSHOME_ADMIN_EMAIL`   | der erste Admin; mit öffentlicher Adresse entfällt die Einrichtungsseite |
| `CUSTOSHOME_DOCKER_SOCKET` | ein anderer Pfad, oder `off` für kein Docker                             |
| `CUSTOSHOME_PORT`          | Port im Container, Standard `3000`                                       |
| `CUSTOSHOME_DATA_DIR`      | Datenordner, Standard `/data`                                            |

Mehr dazu, zum Docker-Socket und zum Datenordner auf einem NAS: [docs/deploy.de.md](https://github.com/motom001/custoshome/blob/main/docs/deploy.de.md).
