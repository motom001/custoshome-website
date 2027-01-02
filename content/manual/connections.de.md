# Verbindungen

Eine Verbindung ist ein Gerät oder Dienst, den ein Paket erreicht: dein Docker-Host, dein Home Assistant, ein Drucker. Jede hat einen eigenen Namen, eine eigene Adresse und eigene Zugangsdaten. Hast du zwei NAS, sind das zwei Verbindungen desselben Pakets.

![Der Bereich „Verbindungen“](shot:connections)

## Eine Verbindung anlegen

1. Öffne **Werkbank → Verbindungen** und wähle **+ Verbindung**.
2. Wähle das Paket und gib der Verbindung einen Namen, zum Beispiel den Raum.
3. Auf der nächsten Seite trägst du Adresse und Zugangsdaten ein – das Paket sagt, was es braucht.

Schneller geht es über [Gefunden](overview.de.md#gefunden): Was CustosHome im Heimnetz erkannt hat, richtest du dort mit **Verbindung einrichten** ein, inklusive Paket und Adresse.

![Eine neue Verbindung](shot:connection)

## Eine Verbindung testen

Auf der Seite jeder Verbindung gibt es den Abschnitt **Testen**. Dort siehst du selbst, was ein Werkzeug zurückgibt, ohne einen Assistenten zu fragen:

1. Wähle ein Werkzeug. Oben stehen die, die nur lesen, darunter die, die etwas ändern.
2. Fülle aus, was es braucht, und wähle **Aufrufen**. Die Antwort steht gleich darunter.

Es ist ein echter Aufruf. Steht „Nach Bestätigung“ am Werkzeug, siehst du zuerst, was sich ändern würde, und erst mit **Bestätigen und ausführen** passiert es. Bei „Schreiben“ ändert es sofort.

## Eine Verbindung vorübergehend deaktivieren

Soll ein Gerät eine Weile in Ruhe gelassen werden, öffne seine Verbindung und schalte oben neben dem Zustand **Aktiv** aus. In der Liste steht sie dann grau als „deaktiviert“. Kein Assistent sieht ihre Werkzeuge, und CustosHome fragt das Gerät nicht mehr. Adresse, Zugangsdaten, Berechtigungen und Verlauf bleiben. Derselbe Schalter holt sie zurück.

Steht dort „abgeschaltet“ in Rot, warst das nicht du: Das Gerät hat die Zugangsdaten zu oft abgelehnt, und CustosHome hat selbst aufgehört zu fragen. Prüfe die Zugangsdaten und wähle **Wieder einschalten**.

## Zugangsdaten

Tokens und Passwörter werden mit dem Schlüssel deines Servers versiegelt gespeichert. Sie erreichen nie den KI-Assistenten und stehen nie im Log. Lege für CustosHome am besten einen eigenen Benutzer mit nur den Rechten an, die der Assistent braucht – in Home Assistant etwa einen eigenen Benutzer mit einem langlebigen Zugriffstoken.

## Im Werkzeug

Der Assistent sieht jedes Werkzeug einmal und wählt die Verbindung mit `instance`, zum Beispiel `docker.@nas.containers.list`. Unter [Berechtigungen](rights.de.md) kannst du einzelne Verbindungen erlauben und andere nicht.
