# Handbuch

CustosHome ist ein Tor zwischen deinem KI-Assistenten und den Systemen deines Zuhauses. Es läuft als ein Container bei dir, bündelt Docker, Netzwerk, NAS, Smart Home und mehr zu einem einzigen MCP-Server und entscheidet bei jedem Aufruf, ob der Assistent ihn machen darf.

![Die Übersicht der Werkbank mit dem, was CustosHome gefunden hat](shot:overview)

## So ist das Handbuch aufgebaut

1. [Installieren](install/): Container starten und im Browser einrichten.
2. [KI-Assistenten anbinden](ai-assistants/): Claude, Claude Code und andere mit einer Adresse verbinden.
3. [Pakete](packages/): je System ein Paket installieren, aktualisieren, entfernen.
4. [Verbindungen](connections/): je Gerät oder Dienst eine Verbindung mit Adresse und Zugangsdaten.
5. [Berechtigungen](rights/): festlegen, welcher Assistent welches Werkzeug nutzen darf.
6. [Mein Bereich](my-area/): Rückfragen beantworten und sehen, was der Assistent für dich getan hat.
7. [Übersicht und Gefunden](overview/): was zu tun ist und was CustosHome im Heimnetz erkannt hat.
8. [Anmeldeschutz](sign-in-protection/): Fehlversuche, zweiter Faktor und Anmeldung über einen Anbieter.
9. [Sicherung](backup/): CustosHome sichern und wiederherstellen.
10. [Protokoll](log/): nachsehen, was CustosHome getan hat und was schiefging.
11. [Versionen und Updates](versions/), [Mein Konto](account/) und [Deine Daten und Sicherheit](privacy/).

## Mein Bereich und die Werkbank

In [Mein Bereich](my-area/) beantwortest du die Rückfragen deines KI-Assistenten und siehst, was er für dich getan hat. Jeder mit einem Konto hat ihn.

In der **Werkbank** wird CustosHome eingerichtet. Nach der Anmeldung landest du dort, wenn du etwas verwaltest, sonst in Mein Bereich. Links stehen die Bereiche, in der Mitte die Liste des Bereichs, rechts das, was du gerade bearbeitest. Hinter jeder Überschrift steht ein kleines **?** – es öffnet die passende Seite dieses Handbuchs.

| Bereich         | Wofür                                                        |
| --------------- | ------------------------------------------------------------ |
| Übersicht       | Hinweise, die Version und alles, was CustosHome gefunden hat |
| Pakete          | Pakete aus dem Katalog oder aus einer Datei installieren     |
| Verbindungen    | je Gerät eine Verbindung mit Namen, Adresse und Anmeldung    |
| Berechtigungen  | wer was mit welchem Werkzeug darf                            |
| KI-Assistenten  | die Adresse für Assistenten und die zugelassenen Assistenten |
| Anmeldeschutz   | Fehlversuche, zweiter Faktor, Anmeldung über einen Anbieter  |
| Sicherung       | CustosHome jede Nacht sichern und wiederherstellen           |
| Verschlüsselung | das Notfallblatt mit dem Schlüssel                           |
| Protokollierung | wie viel CustosHome aufschreibt, wo und wie lange            |
| Protokoll       | was CustosHome getan hat, mit Suche und Debug-Modus          |
| Versionen       | welche Version läuft, ob es eine neuere gibt, Bestandteile   |

## Wörter, die oft vorkommen

- **Paket:** bringt CustosHome ein System bei, zum Beispiel Docker oder Home Assistant, mit seinen Werkzeugen.
- **Werkzeug:** eine Sache, die der Assistent aufrufen kann, etwa „Container auflisten“. Es **liest** oder **ändert**.
- **Verbindung:** ein Gerät oder Dienst, den ein Paket erreicht, mit eigener Adresse und eigenen Zugangsdaten.
- **Zugelassener KI-Assistent:** ein Assistent, den eine Person bei CustosHome angemeldet und zugelassen hat. Er handelt in ihrem Namen.
