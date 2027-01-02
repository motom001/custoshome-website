# Anmeldeschutz

Unter **Werkbank → Anmeldeschutz** legst du fest, wie Anmeldungen geschützt sind, für alle mit einem Konto. Du brauchst die Seite, wenn CustosHome aus dem Internet erreichbar ist, wenn mehrere Personen ein Konto haben oder wenn sich jemand ausgesperrt hat.

![Anmeldeschutz](shot:sign-in-protection)

## Fehlversuche

Nach zu vielen falschen Passwörtern oder Codes sperrt CustosHome die Anmeldung für eine Weile: je Person und Adresse, und je Adresse über alle Personen. Unter **Nie sperren** trägst du Adressen ein, die davon ausgenommen sind, zum Beispiel dein Heimnetz. Das Passwort wird dort trotzdem verlangt.

## Zwei-Faktor-Anmeldung und Passkeys

Ein Passwort allein lässt sich erraten oder stehlen. Hier verlangst du einen zweiten Schritt: einen Code aus einer Authenticator-App oder einen Passkey. Jede Person richtet ihn selbst unter [Mein Konto](account.de.md) ein.

## Anmeldung über einen Anbieter

Hast du schon einen Dienst, der Konten verwaltet, etwa Authentik oder Keycloak, können sich alle darüber anmelden (OpenID Connect). Solange du nichts einträgst, ist das aus.

1. Lege beim Anbieter eine Anwendung für CustosHome an.
2. Trage dort die **Weiterleitungs-URI** ein, die CustosHome auf der Seite zeigt.
3. Gib in CustosHome die Adresse des Anbieters, die Client-ID und das Client-Geheimnis ein.

Auf der Anmeldeseite steht danach ein Knopf für den Anbieter.

## Gesperrte Anmeldungen

Hat sich jemand ausgesperrt, steht die Sperre unten auf der Seite, mit Person, Adresse und Ende. **Freigeben** hebt sie sofort auf.
