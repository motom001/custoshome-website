# Berechtigungen

Hier legst du fest, wer was mit welchem Paket darf. Die Spalten sind die zugelassenen KI-Assistenten, die Rollen und auf Wunsch die Personen; die Zeilen sind die Pakete mit ihren Gruppen und Werkzeugen.

![Die Berechtigungen: Assistenten in den Spalten, Pakete und Werkzeuge in den Zeilen](shot:rights)

## Die Stufen

| Stufe                      | Bedeutung                                                                         |
| -------------------------- | --------------------------------------------------------------------------------- |
| Keins                      | der Assistent sieht das Werkzeug nicht                                            |
| Lesen                      | er darf lesende Werkzeuge aufrufen                                                |
| Schreiben nach Bestätigung | ändernde Werkzeuge zeigen erst eine Vorschau; ausgeführt wird erst nach deinem Ja |
| Schreiben                  | ändernde Werkzeuge laufen ohne Rückfrage                                          |
| Standard des Werkzeugs     | was das Paket für das Werkzeug vorsieht                                           |

Eine Stufe an einem Paket gilt für alles darunter, solange eine Gruppe oder ein Werkzeug keine eigene setzt. **Alle setzen …** setzt eine ganze Zeile oder Spalte auf einmal. Gespeichert wird erst mit **Berechtigungen speichern**.

## Neue KI-Assistenten

Die Spalte **Neue KI-Assistenten** sagt, was ein Assistent gleich nach dem Zulassen darf, bis du seine eigene Spalte setzt. Ab Werk ist das **Lesen**.

## Bestätigung vor dem Ändern {#bestaetigung}

Steht ein Werkzeug auf „Schreiben nach Bestätigung“, gibt es beim ersten Aufruf nur eine Vorschau zurück: was sich ändern würde. Der Assistent zeigt sie dir; erst wenn du zustimmst, ruft er das Werkzeug mit einem Bestätigungsschlüssel erneut auf. Der Schlüssel gilt fünf Minuten, nur einmal und nur für genau diese Angaben. Beide Schritte stehen im Protokoll.

## Die Obergrenze

Ein Assistent bekommt nie mehr als die Person, für die er handelt, und nie mehr, als die Person beim Zulassen zugestimmt hat. Hat sie nur Lesen zugestimmt, steht das in seiner Spalte.
