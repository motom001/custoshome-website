# Verbindungen

Eine Verbindung ist ein Gerät oder Dienst, den ein Paket erreicht: dein Docker-Host, dein Home Assistant, ein Drucker. Jede hat einen eigenen Namen, eine eigene Adresse und eigene Zugangsdaten. Hast du zwei NAS, sind das zwei Verbindungen desselben Pakets.

![Der Bereich „Verbindungen“](shot:connections)

## Eine Verbindung anlegen

1. Öffne **Werkbank → Verbindungen** und wähle **+ Verbindung**.
2. Wähle das Paket und gib der Verbindung einen Namen, zum Beispiel den Raum.
3. Auf der nächsten Seite trägst du Adresse und Zugangsdaten ein – das Paket sagt, was es braucht.

Schneller geht es über [Gefunden](../overview/#gefunden): Was CustosHome im Heimnetz erkannt hat, richtest du dort mit **Verbindung einrichten** ein, inklusive Paket und Adresse.

![Eine neue Verbindung](shot:connection)

## Eine Verbindung vorübergehend deaktivieren

Soll ein Gerät eine Weile in Ruhe gelassen werden, öffne seine Verbindung und wähle oben neben dem Zustand **Deaktivieren**. In der Liste steht sie dann grau als „deaktiviert“. Kein Assistent sieht ihre Werkzeuge, und CustosHome fragt das Gerät nicht mehr. Adresse, Zugangsdaten, Berechtigungen und Verlauf bleiben. **Wieder aktivieren** an derselben Stelle holt sie zurück.

Steht dort „abgeschaltet“ in Rot, warst das nicht du: Das Gerät hat die Zugangsdaten zu oft abgelehnt, und CustosHome hat selbst aufgehört zu fragen. Prüfe die Zugangsdaten und wähle **Wieder einschalten**.

## Zugangsdaten

Tokens und Passwörter werden mit dem Schlüssel deines Servers versiegelt gespeichert. Sie erreichen nie den KI-Assistenten und stehen nie im Log. Lege für CustosHome am besten einen eigenen Benutzer mit nur den Rechten an, die der Assistent braucht – in Home Assistant etwa einen eigenen Benutzer mit einem langlebigen Zugriffstoken.

## Im Werkzeug

Der Assistent sieht jedes Werkzeug einmal und wählt die Verbindung mit `instance`, zum Beispiel `docker.@nas.containers.list`. Unter [Berechtigungen](../rights/) kannst du einzelne Verbindungen erlauben und andere nicht.
