# Rückfragen und Mitteilungen

Was ein KI-Assistent nur mit Rückfrage ändern darf, wartet, bis du selbst Ja sagst. Der Assistent kann nicht für dich antworten: Er bekommt keinen Code und erfährt nur, dass CustosHome auf dich wartet.

![Eine Rückfrage: wer fragt, was geändert wird und warum](shot:approvals)

## So läuft es ab

1. Der Assistent will etwas ändern. CustosHome hält den Aufruf an und schickt dir eine Mitteilung.
2. Du tippst darauf und siehst, wer aus welchem Chat fragt, worum es geht und welche Rechte er dafür braucht. Die Buchstaben sind dieselben wie unter [Berechtigungen](rights.de.md): C Anlegen, R Lesen, U Ändern, D Löschen, X Ausführen. Unter **Details** steht, was der Assistent genau schickt.
3. **Zulassen** führt die Änderung aus, **Ablehnen** verwirft sie.

**Rückfragen** steht in [Mein Bereich](my-area.de.md): in der Mitte die Liste, daneben die gewählte Anfrage. Am Smartphone siehst du zuerst die Liste, dann eine Anfrage nach der anderen; „Anfrage 1 von 3“ steht oben, und die Pfeile führen zu den anderen. Du hast 10 Minuten Zeit. Wartet der Assistent inzwischen nicht mehr, sag ihm kurz, dass es weitergehen kann; dein Ja gilt 5 Minuten und nur für genau diesen Aufruf.

Den Chat, den Grund und den Zweck eines Plans gibt der Assistent selbst an. CustosHome kann das nicht prüfen.

## Der farbige Hinweis

Jede Anfrage sagt, was im selben Chat in den letzten 24 Stunden war. Tippst du darauf, siehst du die Zahlen und die letzten Anfragen.

- **Rot:** Du hast in diesem Chat etwas abgelehnt.
- **Gelb:** Es ist die erste Anfrage in 24 Stunden, der Assistent nennt keinen Chat, oder du hast dieselbe Aktion in einem anderen Chat abgelehnt.
- **Grün:** Der Chat ist bekannt, mit mindestens drei Zusagen und keiner Ablehnung. Anfragen, die löschen, werden nie grün.

Das ist nur ein Hinweis. CustosHome geht nach dem Chatnamen, den der Assistent nennt, und ein anderer Chat könnte denselben nennen.

## Die Liste

Die Liste beginnt immer mit dem Filter **Offen**: Du siehst nur, was auf dich wartet. Das bleibt ganz oben, egal welchen Filter du wählst. Unter **Alle** folgt darunter, was gerade ohne Rückfrage läuft, und dann nach Tagen, was erledigt ist. So filterst du weiter:

- **Läuft:** Pläne und Freigaben, die noch gelten.
- **Zugelassen** und **Abgelehnt:** deine Antworten.
- **Fehlgeschlagen:** Du hast es zugelassen, aber es hat nicht geklappt, oder etwas davon nicht.
- **Abgelaufen:** Niemand hat rechtzeitig geantwortet.

Zusätzlich filterst du nach Chat oder suchst nach einem Wort.

## Was aus einer Anfrage wurde

Öffnest du eine erledigte Anfrage, siehst du, wann und über welches Gerät du geantwortet hast und was der Assistent damit getan hat. Führt eine Mitteilung zu einer Anfrage, die schon weg ist, etwa weil du am Computer geantwortet hast, öffnet sie sich genauso. Was in einem Plan erlaubt war, aber nicht in den geplanten Schritten stand, ist markiert. Anfragen bleiben drei Tage stehen.

## Nach dem Nein: mehr stoppen

Lehnst du eine Anfrage ab, ist sie sofort abgelehnt. Danach fragt die Seite, ob das reicht:

- **Nur diese Anfrage:** Der Assistent darf weiter fragen.
- **Zugang sperren:** Dieser Assistent steht mit allen deinen Chats still. Seine Pläne, Freigaben und wartenden Anfragen enden. Verbunden bleibt er: Mit **Wieder freigeben** oben in der Liste geht es weiter.
- **Wartungsmodus einschalten** (nur für Admins): Kein KI-Assistent und kein API-Schlüssel kommt mehr durch, und alle anderen Personen werden abgemeldet. Er bleibt an, bis du **Wartung beenden** wählst, auch nach einem Neustart. Die Systeme in deinem Zuhause laufen normal weiter.

Was schon ausgeführt wurde, bleibt bestehen, und ein Aufruf, der gerade läuft, wird noch fertig.

## Größere Arbeiten

Wiederholt der Assistent dieselbe Änderung oft, zum Beispiel beim Löschen vieler Einträge, öffne an der Anfrage **Nicht jedes Mal fragen …** und tippe auf **15 Min. alles dieser Art zulassen**. Dann läuft nur diese eine Aktion mit demselben Werkzeug im selben System ohne Rückfrage, und nur für diesen Assistenten. Tippst du es bei einer Anfrage an, die löscht, wird so lange auch ohne Rückfrage gelöscht. Alles andere fragt weiter.

Ebenfalls dort, unter **Mehr erlauben**, darf der Assistent 15 oder 60 Minuten lang ein ganzes System ändern, ohne jedes Mal zu fragen. Vor dem Löschen wirst du bei dieser Freigabe trotzdem jedes Mal gefragt, auch bei Werkzeugen, deren Paket nicht sagt, was sie tun.

Was gerade ohne Rückfrage läuft, steht in der Liste unter **Gerade ohne Rückfrage**. Öffne es, um zu sehen, welche Änderungen durchgelaufen sind. Beenden kannst du es jederzeit. Solange ein Plan wartet oder läuft, bietet CustosHome keine neuen Freigaben an. Frühere gelten weiter, aber nie für etwas, das von einem Plan abweicht.

## Pläne: viele Schritte, ein Ja

Für mehrere Änderungen soll der Assistent zuerst einen Plan einreichen. CustosHome sagt ihm das beim Verbinden und noch einmal, wenn er kurz nacheinander einzelne Änderungen schickt. Tut er es trotzdem nicht, bitte ihn: „Reich mir zuerst einen Plan ein.“ Eine einzelne Änderung bleibt eine einzelne Rückfrage.

1. Du siehst, welche Aktionen der Assistent braucht und was er dort darf, zum Beispiel Bereiche ändern und löschen. Die geplanten Schritte klappst du bei Bedarf auf.
2. Mit **Zulassen** erlaubst du diese Aktionen: in beliebiger Reihenfolge, so oft wie nötig und für jeden Eintrag, auch beim Löschen. Lesen in denselben Systemen gehört dazu, außer du hast es auf Rückfrage gestellt und der Plan nennt es nicht.
3. Will der Assistent eine andere Aktion, etwa Lichter statt Bereiche, oder ein weiteres Recht, fragt dich CustosHome: **Nicht im zugelassenen Plan**. Das neue Recht steht neben dem, was der Plan schon erlaubt. Lehnst du ab, endet der ganze Plan.

Steht an einem Schritt **Noch offen**, kennt der Assistent diese Angaben noch nicht, zum Beispiel die Antworten auf ein Formular, das erst später erscheint. Er setzt sie später ein, ohne dich noch einmal zu fragen. Welche Aktion es ist, steht trotzdem fest.

Eine Abweichung kann harmlos sein. Sie kann aber auch bedeuten, dass ein gelesener Text, zum Beispiel ein Brief oder ein Log, dem Assistenten Anweisungen untergeschoben hat. Lass sie nur zu, wenn du sie dir erklären kannst.

Jeder Chat hat seinen eigenen Plan, mehrere können gleichzeitig laufen. Sie stehen unter **Rückfragen**, dort beendest du sie mit **Jetzt beenden**. Von selbst endet ein Plan 15 Minuten nach seinem letzten Aufruf.

> Lies einen Plan, bevor du ihn zulässt, vor allem, was er löscht. CustosHome erkennt nicht, ob der Assistent innerhalb einer erlaubten Aktion den richtigen Eintrag nimmt. Hat der Assistent schon vorher einen fremden Text gelesen, kann ein Angriff bereits im Plan stehen.

<a id="iphone"></a>

## Mitteilungen auf dem iPhone oder iPad

Du brauchst iOS 16.4 oder neuer. Apple erlaubt Mitteilungen nur für Seiten auf dem Home-Bildschirm.

1. Öffne CustosHome in Safari und melde dich an.
2. Wähle **Teilen** und dann **Zum Home-Bildschirm**.
3. Öffne CustosHome über das neue Symbol und melde dich dort noch einmal an, wenn du gefragt wirst.
4. Tippe oben rechts auf deinen Namen, öffne **Mein Konto → Mitteilungen** und tippe bei **Dieses Gerät** auf **Einschalten**. Erlaube die Mitteilungen.
5. **Test schicken** zeigt, ob sie ankommen.

## Mitteilungen auf anderen Geräten

Öffne im Browser **Mein Konto → Mitteilungen** und tippe bei **Dieses Gerät** auf **Einschalten**. Jedes Gerät schaltest du einzeln ein.

## Unterwegs antworten

Lässt dein Reverse-Proxy die Weboberfläche nicht von außen erreichen, kommt die Mitteilung auch unterwegs an, antworten kannst du dann aber nur über dein VPN.

> Mitteilungen laufen verschlüsselt über den Push-Dienst des Browser-Herstellers, zum Beispiel Apple oder Google. Er kann den Text nicht lesen. CustosHome braucht dafür einen Weg ins Internet.
