# Protokoll

CustosHome schreibt auf, was es tut: Start und Ende, Anmeldungen, Änderungen, Aufrufe von Werkzeugen und Störungen. Du brauchst das Protokoll, wenn etwas nicht klappt oder wenn du wissen willst, wer etwas geändert hat.

![Das Protokoll](shot:log)

Die Einträge nennen, wer was getan hat und wie es ausging. Passwörter, Schlüssel und Antworten deiner Systeme stehen nie darin. Was genau ein KI-Assistent aufgerufen hat, mit den Einzelheiten, steht in der Werkbank unter **Aufrufe**; deine eigenen Aufrufe findest du in [Mein Bereich](my-area.de.md).

## Etwas finden

Unter **Werkbank → Protokoll** filterst du nach Stufe, Modul und Person oder suchst im Text. Ein Klick auf einen Eintrag zeigt rechts die Einzelheiten.

Reicht das nicht, schalte den **Debug-Modus** ein und wiederhole, was nicht klappt. CustosHome schreibt dann auch die einzelnen Schritte auf, höchstens 24 Stunden lang.

**Für den Support** kopiert die gezeigten Einträge als Text, zum Beispiel für ein Issue. Lies sie vorher durch: Namen und Adressen deiner Geräte können darin stehen.

<a id="errors"></a>

## Gemeldete Fehler

Klappt etwas nicht, wählt jeder im Menü unter dem eigenen Namen **Fehler melden** und schreibt dazu, was passiert ist. Vor dem Senden steht da, was mitgeht. Die Meldung bleibt in deinem CustosHome.

Wer CustosHome verwaltet, findet sie unter **Werkbank → Gemeldete Fehler**, zusammen mit Fehlern, die CustosHome selbst bemerkt hat.

![Gemeldete Fehler](shot:errors)

## Wie viel, wo und wie lange

![Protokollierung](shot:logging)

Unter **Werkbank → Protokollierung** wählst du:

- **was geschrieben wird:** alles, was passiert, nur Warnungen und Fehler, oder nur Fehler;
- **wo es liegt:** im Arbeitsspeicher, dann ist es nach einem Neustart weg, oder auf dem Datenträger im Datenordner;
- **wie lange** es bleibt;
- ob es auch an einen **Log-Server** geht.

Dieselben Zeilen stehen in der Ausgabe des Containers: `docker compose logs custoshome`.
