# KI-Assistenten anbinden

Ein KI-Assistent wie Claude arbeitet mit CustosHome im Namen der Person, die ihn zugelassen hat. Er bekommt nie mehr, als diese Person darf – und ein neuer darf zuerst nur lesen.

![Der Bereich „KI-Assistenten“ mit der Adresse und den Schritten für Claude](shot:ai-assistants)

## Die Adresse

Unter **Werkbank → KI-Assistenten** steht die einzige Adresse, die ein Assistent braucht, zum Beispiel `https://custoshome.example.org/mcp`. Kopiert wird weder ein Schlüssel noch ein Passwort: Der Assistent bittet dich, dich bei CustosHome anzumelden und ihn zuzulassen (OAuth).

> Claude im Browser, in der Desktop- und der Handy-App verbindet sich aus dem Internet. Dafür muss CustosHome über https von außen erreichbar sein, zum Beispiel über deinen Reverse Proxy. Claude Code auf einem Rechner in deinem Netz geht auch ohne.

## Claude

1. Öffne in Claude die Konnektoren: [claude.ai/customize/connectors](https://claude.ai/customize/connectors).
2. Wähle „Hinzufügen“ und dann „Benutzerdefinierten Konnektor hinzufügen“.
3. Trag „CustosHome“ als Namen und die Adresse ein und bestätige.
4. Wähle „Verbinden“. Die Anmeldeseite von CustosHome öffnet sich: Melde dich an und lass Claude zu.
5. Schalte CustosHome in einem Chat im Werkzeug-Menü (+) ein.

Einmal hinzugefügt, ist der Konnektor im Browser, in der Desktop- und in der Handy-App da. Installierst du später ein Paket, sagt CustosHome den verbundenen Assistenten Bescheid; in Claude lässt sich die Werkzeugliste im Menü des Konnektors (⋯) sofort aktualisieren.

## Claude Code

```sh
claude mcp add --transport http custoshome https://custoshome.example.org/mcp
```

Starte Claude Code, tippe `/mcp`, wähle `custoshome` und melde dich an. Der Browser öffnet die Anmeldeseite von CustosHome: Melde dich an und lass Claude Code zu. Die Zeile mit deiner Adresse steht fertig zum Kopieren in der Werkbank.

## Andere Assistenten

Jeder Assistent, der sich über HTTP mit Anmeldung (OAuth) mit einem MCP-Server verbindet, funktioniert. Trag die Adresse ein, wähle OAuth, lass Client-ID und Secret leer und melde dich an, wenn er dich darum bittet.

## Zugelassene KI-Assistenten

Unten auf der Seite steht jeder Assistent, der gerade handeln darf: für wen, seit wann, wann zuletzt genutzt, ob er nur liest. **Trennen** beendet ihn sofort; er lässt sich später wieder verbinden. Was er im Einzelnen darf, stellst du unter [Berechtigungen](../rights/) ein.
