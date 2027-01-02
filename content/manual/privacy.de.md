# Deine Daten und Sicherheit

CustosHome ist dafür gebaut, dass du die Kontrolle behältst: über deine Systeme, deine Zugangsdaten und darüber, was ein KI-Assistent erfährt.

## Was wo bleibt

| Was                         | Wo                                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| Zugangsdaten deiner Systeme | nur bei dir, mit dem Serverschlüssel versiegelt; nie beim Assistenten, nie im Log          |
| Daten deiner Systeme        | bleiben in den Systemen; CustosHome liest sie nur, wenn der Assistent ein Werkzeug aufruft |
| Antworten auf Werkzeuge     | gehen an den Assistenten, der gefragt hat – genau das, was das Werkzeug zurückgibt         |
| Protokoll                   | in der Datenbank von CustosHome, bei dir                                                   |

## Das Protokoll

Jeder Aufruf wird aufgeschrieben: welcher Assistent, für welche Person, wann, welches Werkzeug, mit welchen Angaben, und ob er erlaubt, abgelehnt oder bestätigt wurde. Die Einträge sind verkettet und lassen sich nur ergänzen; ein geänderter Eintrag fällt bei der Prüfung der Kette auf. Ein Admin darf alte Einträge kürzen – auch das wird protokolliert.

## Mitteilungen

Schaltest du [Mitteilungen](approvals.de.md) ein, schickt CustosHome sie verschlüsselt über den Push-Dienst deines Browser-Herstellers. Er erfährt, dass und wann eine kommt und von welcher Adresse, aber nicht den Text.

## Was das Haus verlässt

| Was                                | Wohin                                         | Wann                                                                           |
| ---------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------ |
| Antworten deiner Werkzeuge         | an den KI-Assistenten, den du zugelassen hast | wenn er eines aufruft                                                          |
| Abruf des Paketkatalogs            | GitHub                                        | wenn du Pakete ansiehst oder aktualisierst                                     |
| Frage nach einer neuen Version     | GitHub                                        | wenn du die Übersicht oder **Versionen** öffnest, höchstens alle sechs Stunden |
| Abruf des Handbuchs für die Suche  | GitHub                                        | wenn du in der Werkbank suchst, höchstens einmal am Tag                        |
| Mitteilungen, verschlüsselt        | Push-Dienst deines Browser-Herstellers        | nur, wenn du sie einschaltest                                                  |
| Kopie der Sicherung, verschlüsselt | dein WebDAV-Ordner                            | nur, wenn du einen einträgst                                                   |
| Protokoll                          | dein Log-Server                               | nur, wenn du einen einträgst                                                   |

GitHub erfährt bei einem Abruf deine IP-Adresse. Wonach du suchst und was bei dir installiert ist, schickt CustosHome nicht mit. Pakete erreichen außerdem die Adressen, die in ihren Einstellungen stehen.

## Sicher betreiben

- **Zugriff von außen:** Veröffentliche CustosHome nur mit https über deinen Reverse Proxy. Der Port in der Compose-Datei ist nur auf dem Server selbst offen; lass das so, wenn der Proxy auf demselben Server läuft. CustosHome behandelt jede Anfrage so, als käme sie aus dem Internet.
- **Anmeldung:** Nimm einen Passkey oder einen zweiten Faktor, mindestens für jeden, der etwas verwaltet. Unter [Anmeldeschutz](sign-in-protection.de.md) machst du das zur Pflicht.
- **Berechtigungen:** Erlaube einem KI-Assistenten nur, was er braucht, und lass Änderungen auf Rückfrage. Was ein Assistent liest, kann ihm fremde Anweisungen unterschieben.
- **Updates:** Halte CustosHome und die Pakete [aktuell](versions.de.md). Die Übersicht sagt dir, wenn es etwas Neues gibt.
- **Sicherung:** Lade das [Notfallblatt](backup.de.md#emergency-sheet) herunter und leg die Sicherungen zusätzlich an einen anderen Ort, am besten außer Haus.

![Die Übersicht sagt, was zu tun ist](shot:overview)

## Pakete

Pakete kommen aus einem signierten Katalog. Ihr Code läuft in einer abgeschotteten WebAssembly-Umgebung ohne Dateizugriff und erreicht nur die Adressen aus seinen Einstellungen. Was ein Paket darf, zeigt die Vorschau vor dem Installieren.

## Der Container

- CustosHome läuft als normaler Benutzer ohne Root-Rechte. Root braucht nur der erste Augenblick des Starts, um Datenordner und Docker-Socket zu übernehmen.
- Das Dateisystem des Containers ist schreibgeschützt; Daten liegen nur im Datenordner.
- Den Docker-Socket reicht CustosHome nur mit einer festen Liste lesender Anfragen weiter.

> **Sei dir im Klaren darüber:** Wer den Docker-Socket öffnen kann, ist Root auf dem Host. Die Leseliste von CustosHome ist die Wache. Ohne Docker in CustosHome lässt du die Zeile mit dem Socket weg.

## Sicherheitslücken melden

Bitte nicht öffentlich, sondern wie in [SECURITY.md](https://github.com/motom001/custoshome/blob/main/SECURITY.md) beschrieben.
