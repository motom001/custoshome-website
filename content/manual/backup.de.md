# Sicherung

CustosHome sichert sich jede Nacht selbst, verschlüsselt. Eine Sicherung enthält Konten, Verbindungen mit ihren Zugangsdaten, Berechtigungen, Einstellungen, das Protokoll und die installierten Pakete. Du findest sie unter **Werkbank → Sicherung**.

![Die Sicherungen](shot:backup)

<a id="emergency-sheet"></a>

## Zuerst das Notfallblatt herunterladen

Öffne **Werkbank → Verschlüsselung** und wähle **Notfallblatt herunterladen**. Auf dem PDF stehen:

- der **Schlüssel**. Ohne ihn kann niemand eine Sicherung öffnen, auch du nicht.
- ein **Notfallcode**. Mit ihm setzt du ein neues Passwort, wenn sich niemand mehr anmelden kann: Öffne dafür aus dem Heimnetz `/emergency` an der Adresse deines CustosHome.

Druck das Blatt aus oder leg es in deinen Passwortmanager, nicht neben die Sicherungen. Jedes Herunterladen erzeugt einen neuen Notfallcode, und der davor gilt nicht mehr.

Mit dem ersten Notfallblatt schaltet sich die nächtliche Sicherung ein, und die erste Sicherung entsteht sofort.

## Was von selbst passiert

- **Jede Nacht um 02:00 Uhr** entsteht eine Sicherung. Das gilt in der Zeitzone unter **Werkbank → Region** ([Aussehen und Region](look.de.md)).
- Die neuesten 7 täglichen, 4 wöchentlichen und 3 monatlichen Sicherungen bleiben. Von Hand angelegte bleiben, bis du sie löschst.
- **Jeden Sonntag** stellt CustosHome die neueste Sicherung zur Probe wieder her, ohne deine Daten anzufassen.
- Die **Übersicht** sagt dir, wenn eine Sicherung fehlgeschlagen ist oder die letzte älter als zwei Tage ist.

## Die Sicherungen woanders ablegen

Ohne weiteres Zutun liegen die Sicherungen im Datenordner, auf derselben Platte wie die Daten. Geht die Platte kaputt, ist beides weg. Zwei Wege helfen:

- **Eine andere Platte oder ein NAS:** Mounte in der Compose-Datei einen Ordner unter `/backups`. CustosHome benutzt ihn von selbst.
- **Außer Haus:** Trag unten auf der Seite einen WebDAV-Ordner ein, zum Beispiel von einer Nextcloud. Jede Sicherung wird dann dorthin kopiert. Der Schlüssel geht nie mit.

## Wiederherstellen

1. Wähle die Sicherung unter **Wiederherstellen** und sieh dir den Abgleich an.
2. Bestätige. CustosHome sichert zuerst den jetzigen Stand und spielt dann die Sicherung ein.
3. CustosHome startet neu. Lade die Seite nach einem Moment neu.

Was du nach der Sicherung geändert hast, ist weg: Ein seitdem geändertes Passwort ist wieder das alte, und ein seitdem verbundener KI-Assistent muss neu verbunden werden. Ein seitdem abgemeldetes Gerät kann wieder angemeldet sein; beende es unter **Benutzer**.

## Auf einem neuen Gerät

[Installiere](install.de.md) CustosHome wie gewohnt, wähle **Sicherung hochladen** und stell sie mit dem Schlüssel vom Notfallblatt wieder her. Hat sich die öffentliche Adresse geändert, setz `CUSTOSHOME_PUBLIC_URL`.
