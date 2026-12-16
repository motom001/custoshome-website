# Sicherheit

[English](SECURITY.md) · **Deutsch**

## Eine Sicherheitslücke melden

Bitte **kein öffentliches Issue** für Sicherheitslücken. Melde sie vertraulich über GitHub: **Security → Report a vulnerability** in diesem Repository ([Private Vulnerability Reporting](https://github.com/motom001/custoshome-website/security/advisories/new)). Meldungen auf Deutsch oder Englisch sind willkommen.

Hilfreich sind: betroffene Version, Schritte zum Nachstellen und was jemand damit erreichen kann. Wir bestätigen eine Meldung innerhalb von **3 Tagen**, beheben sie und sagen es, sobald die Korrektur draußen ist.

**Keine Belohnungen.** Dieses Projekt pflegt eine Person in ihrer Freizeit; es gibt kein Bug-Bounty-Programm. Für Meldungen gibt es kein Geld und keine Sachleistungen. Wer möchte, wird mit Einverständnis in den Release-Notes bzw. im Advisory genannt. Anfragen, die eine Zahlung zur Bedingung machen, beantworten wir nicht.

Hast du versehentlich ein Geheimnis oder personenbezogene Daten eingecheckt, sag es sofort: zuerst das Geheimnis austauschen, das Entfernen aus der Historie kommt danach.

## Unterstützte Versionen

Die Website zeigt immer den Stand von `main`; Korrekturen gehen dort hinein.

## Was automatisch geprüft wird

| Was                              | Womit                           | Wann       |
| -------------------------------- | ------------------------------- | ---------- |
| Geheimnisse (Tokens, Passwörter) | Secret Scanning mit Push-Schutz | jeder Push |

Die Funde stehen unter **Security** in diesem Repository (sichtbar für Personen mit Schreibrecht).
