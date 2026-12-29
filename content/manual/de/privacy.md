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

Schaltest du [Mitteilungen](../approvals/) ein, schickt CustosHome sie verschlüsselt über den Push-Dienst deines Browser-Herstellers. Er erfährt, dass und wann eine kommt und von welcher Adresse, aber nicht den Text.

## Pakete

Pakete kommen aus einem signierten Katalog. Ihr Code läuft in einer abgeschotteten WebAssembly-Umgebung ohne Dateizugriff und erreicht nur die Adressen aus seinen Einstellungen. Was ein Paket darf, zeigt die Vorschau vor dem Installieren.

## Der Container

- CustosHome läuft als normaler Benutzer ohne Root-Rechte. Root braucht nur der erste Augenblick des Starts, um Datenordner und Docker-Socket zu übernehmen.
- Das Dateisystem des Containers ist schreibgeschützt; Daten liegen nur im Datenordner.
- Den Docker-Socket reicht CustosHome nur mit einer festen Liste lesender Anfragen weiter.

> **Sei dir im Klaren darüber:** Wer den Docker-Socket öffnen kann, ist Root auf dem Host. Die Leseliste von CustosHome ist die Wache. Ohne Docker in CustosHome lässt du die Zeile mit dem Socket weg.

## Sicherheitslücken melden

Bitte nicht öffentlich, sondern wie in [SECURITY.md](https://github.com/motom001/custoshome/blob/main/SECURITY.md) beschrieben.
