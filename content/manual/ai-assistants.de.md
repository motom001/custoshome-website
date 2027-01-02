# KI-Assistenten anbinden

Ein KI-Assistent wie Claude arbeitet mit CustosHome im Namen der Person, die ihn zugelassen hat. Er bekommt nie mehr, als diese Person darf – und ein neuer darf zuerst nur lesen.

![Der Bereich „KI-Assistenten“ mit der Adresse und den Schritten für Claude](shot:ai-assistants)

## Die Adresse

Unter **Werkbank → KI-Assistenten** steht die einzige Adresse, die ein Assistent braucht, zum Beispiel `https://custoshome.example.org/mcp`. Kopiert wird weder ein Schlüssel noch ein Passwort: Der Assistent bittet dich, dich bei CustosHome anzumelden und ihn zuzulassen (OAuth).

> Claude im Browser, in der Desktop- und der Handy-App verbindet sich aus dem Internet. Dafür muss CustosHome über https von außen erreichbar sein, zum Beispiel über deinen Reverse Proxy. Claude Code auf einem Rechner in deinem Netz geht auch ohne.

## Einen neuen zulassen

Wähle **+ KI-Assistent** und dann **Neuen KI-Assistenten 2 Minuten lang zulassen**. Lass ihn in dieser Zeit mit den Schritten unten zu. Sonst nimmt CustosHome keinen neuen an; die schon zugelassenen verbinden sich weiter.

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

## Ein KI-Assistent für eine andere Person

Ein KI-Assistent gehört zu der Person, die ihn mit ihrem Konto zulässt. Nur sie bekommt seine Rückfragen und Mitteilungen, sonst niemand, auch kein Admin. So kann jeder im Haus einen eigenen haben:

1. Leg unter **Werkbank → Benutzer** ein Benutzerkonto für die andere Person an.
2. Wähle **+ KI-Assistent** und lass zwei Minuten lang einen neuen zu.
3. Die andere Person verbindet CustosHome in ihrem eigenen KI-Assistenten und meldet sich **mit ihrem eigenen Konto** an, am besten in ihrem eigenen Browser. Ist dort noch jemand anderes angemeldet, hilft **Anderes Konto verwenden**.
4. Auf ihrem Handy schaltet sie unter **Mein Konto** die Mitteilungen ein.

Ein KI-Assistent lässt sich nicht auf eine andere Person umstellen. Trenne ihn und lass ihn von der anderen Person zu.

## Zugelassene KI-Assistenten

In der Liste steht jeder Assistent, der gerade handeln darf: für wen, wann zuletzt genutzt, ob er nur liest. Auf seiner Seite steht, wer **verantwortlich** ist und seit wann er verbunden ist. **Trennen** beendet ihn sofort; er lässt sich später wieder verbinden. Was er im Einzelnen darf, stellst du unter [Berechtigungen](rights.de.md) ein.
