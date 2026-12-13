# Übersicht und Gefunden

Die **Übersicht** ist der Anfang der Werkbank. Sie sagt, was in dieser Installation gerade zu tun ist, zeigt die laufende Version und darunter alles, was CustosHome in deinem Zuhause gefunden hat.

![Die Übersicht](shot:overview)

## Hinweise

Gibt es etwas zu tun – eine neuere Version, eine Verbindung, die nicht antwortet –, steht es unter **Hinweise**. Ist alles eingerichtet, sagt sie das. **Neu laden** prüft sofort.

## Gefunden {#gefunden}

CustosHome sucht im Heimnetz und in Docker nach Systemen, für die es ein Paket gibt: am Docker-Socket, an laufenden Containern, an bekannten Namen und Antworten im Netz. Jeder Fund nennt, woran er erkannt wurde und wie sicher das ist („eindeutig erkannt“ oder „nur Hinweis“).

- **Verbindung einrichten** installiert das passende Paket, falls es noch fehlt, und legt die Verbindung mit der gefundenen Adresse an.
- **Nicht jetzt** blendet den Fund aus.
- **Erneut suchen** sucht sofort; sonst sucht CustosHome wieder, wenn du ein Paket installierst oder ein Container dazukommt.

Eingerichtete Funde verschwinden, neue kommen dazu, bis nichts Neues mehr da ist.

![Die Übersicht gleich nach der Einrichtung: CustosHome hat den Docker-Socket gefunden](shot:overview-first)
