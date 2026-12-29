# Berechtigungen

Hier legst du in einer Tabelle fest, wer was mit welchem Paket darf. Die Spalten sind die KI-Assistenten, die API-Schlüssel und auf Wunsch die Personen; die Zeilen sind die Pakete mit ihren Verbindungen, Gruppen und Werkzeugen. Am Anfang ist alles zugeklappt.

![Die Berechtigungen: Assistenten in den Spalten, Pakete und Werkzeuge in den Zeilen](shot:rights)

## Die fünf Rechte

| Zeichen | Recht     | Beispiel                               |
| ------- | --------- | -------------------------------------- |
| C       | Anlegen   | eine neue Automation                   |
| R       | Lesen     | Geräte auflisten, ein Protokoll zeigen |
| U       | Ändern    | ein Gerät umbenennen                   |
| D       | Löschen   | ein Gerät entfernen                    |
| X       | Ausführen | Licht schalten, neu starten            |

Eine Zeile zeigt nur die Rechte, die ihre Werkzeuge brauchen. `C` heißt erlaubt, wobei CustosHome dich vor jeder Änderung fragt, `C!` erlaubt ohne Rückfrage, `C 1/2` teilweise erlaubt und `−C` nicht erlaubt.

## Ein Klick gilt sofort

Ein Klick auf ein Zeichen erlaubt das Recht oder nimmt es weg, für die Zeile und alles darunter. Speichern musst du nicht. Entziehen und Lesen gehen ohne Rückfrage; bevor ein Assistent etwas ändern darf, nennt CustosHome dir die Werkzeuge und fragt einmal.

Unter **Letzte Änderungen** steht jede Änderung und lässt sich zurücknehmen.

Sagt ein Paket nicht, was ein änderndes Werkzeug tut, braucht es C, U, D und X zusammen. Ein Werkzeug, das ein Paket für KI-Assistenten sperrt, bleibt zu, bis du es in seiner eigenen Zeile erlaubst.

## Wenn ein Update etwas anders einstuft

Ein Update gibt niemandem von selbst mehr Rechte. Sagt es etwas anderes darüber, was ein Werkzeug tut, zählt beides zusammen, bis du es in der Zeile des Werkzeugs mit **Übernehmen** bestätigst. Dort steht je Aktion, was sie bisher brauchte und was sie jetzt braucht.

## Neue KI-Assistenten

Die Spalte **Neue KI-Assistenten** ist die Vorlage für jeden künftigen Assistenten. Ab Werk darf er nur lesen. Ein Klick dort ändert nichts an Assistenten, die schon zugelassen sind.

## Bestätigung vor dem Ändern {#bestaetigung}

Ist eine Änderung mit Rückfrage erlaubt, wartet der Aufruf eines KI-Assistenten, bis du ihn selbst in CustosHome zulässt; eine Mitteilung sagt dir Bescheid. Mehr dazu unter [Rückfragen und Mitteilungen](../approvals/).

Programme mit API-Schlüssel bekommen stattdessen zuerst eine Vorschau und einen Bestätigungsschlüssel. Er gilt fünf Minuten, nur einmal und nur für genau diese Angaben. Alle Schritte stehen im Protokoll.

## Die Obergrenze

Ein Assistent bekommt nie mehr als die Person, für die er handelt, und nie mehr, als die Person beim Zulassen zugestimmt hat. Hat sie nur Lesen zugestimmt, steht das in seiner Spalte.
