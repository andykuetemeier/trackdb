# trackdb

[English (maßgeblich)](README.md)

Ein gemeinschaftlich gepflegtes Verzeichnis für RC-Rennstrecken mit interaktiver Karte und Suche nach Strecken in der Nähe.

## Projektdokumentation

Siehe das [Dokumentationsverzeichnis](docs/README.de.md), den [Beitragsleitfaden](CONTRIBUTING.de.md) und die [Anweisungen für Repository-Agenten](AGENTS.de.md). Das [Entscheidungsregister](docs/decisions/decision-register.de.md) dokumentiert die genehmigten Projektentscheidungen.

## Technischer Leitfaden

Der [technische Leitfaden](docs/development/technical-guide.de.md) behandelt Firebase-Emulatoren, die lokale Kartenvorschau, das Firestore-Modell, Tests und die Release-Vorbereitung.

## Frühere Prüfungen

Die Ergebnisse stammen aus früheren Prüfungen des Repositorys. Der technische Leitfaden enthält das historische Bereitstellungsprotokoll und die Schritte zur Wiederholung der lokalen Tests.

### Sicherheitsprüfungen

- Die Tests im Firestore-Emulator prüfen öffentliche Lesezugriffe, Inhaberschaft, Moderation, Administratorrechte und die Validierung von Vorschlägen und Meldungen.
- Firebase Hosting sendet auf Anwendungsseiten `Content-Security-Policy: frame-ancestors 'none'` und `X-Frame-Options: DENY`. Der reservierte Firebase-Auth-Pfad fällt nicht unter diese Regel.
- Bei der lokalen Sicherheitsprüfung bestanden alle 17 Firestore-Regeltests. Die Anmeldung per E-Mail und Google funktionierte in WebKit mit dem Auth-Emulator. `npm audit` meldete keine bekannten Schwachstellen.

### Ladeleistung

Die Karte startet die Firestore-Abfrage parallel zur Initialisierung von Google Maps. Die Grundkarte kann bereits erscheinen, während die Strecken geladen werden. Der Radiusfilter verwendet die bereits geladenen Strecken.

Bei einem lokalen WebKit-Vergleich mit zwei Firestore-Datensätzen und einer simulierten Verzögerung von einer Sekunde bei Google Maps sank die Zeit bis zur Anzeige der Markierungen im Median von 1,97 s auf 1,09 s. Je Version gab es drei Durchläufe. Jeder erfolgreiche Kartenaufruf erzeugte eine Firestore-Abfrage. Das Vorladen des Verzeichnisses wurde nach einem lokalen Vergleich ohne messbare Verbesserung der Ladezeit wieder entfernt.

### Datenschutzprüfung

Die [Datenschutzprüfung](docs/operations/privacy-review.de.md) dokumentiert die Datenflüsse zur Zeit des Releases, lokale Browserbeobachtungen und die vor der öffentlichen Veröffentlichung offenen Entscheidungen.

### Barrierefreiheitsprüfungen

- Der erste Druck auf die Tabulatortaste zeigt **Skip to main content**. Die Eingabetaste verschiebt den Fokus hinter die gemeinsame Navigation. Das wurde bei 320 CSS-Pixeln auf allen neun Seiten geprüft. [W3C-Technik für Sprunglinks](https://www.w3.org/WAI/WCAG22/Techniques/general/G1)
- Statusbereiche bleiben auch ohne Inhalt verfügbar. Eine Filteränderung im Verzeichnis aktualisiert die Ergebniszahl, ohne den Fokus zu verschieben. Beim Anmelden wechselt der Fokus vom Formular zur Kontoübersicht, beim Abmelden zurück zum E-Mail-Feld. [W3C-Technik für Statusmeldungen](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22)
- Die lokale Chromium-Prüfung meldete keine axe-core-Verstöße auf den neun getesteten Seiten, im Formular zum Anlegen einer Strecke nach Anmeldung und in der simulierten Karte mit geöffnetem Strecken-Pop-up. Bei 320 CSS-Pixeln gab es in diesen Ansichten keinen horizontalen Seitenüberlauf. Mit der Tastatur wurden auch Suche, Zurücksetzen, Pflichtfeldvalidierung und das Öffnen eines Streckeneintrags von einer Kartenmarkierung aus geprüft. In WebKit wurden Anmeldung, Verzeichnis und Radiussteuerung geprüft. Die Sprachausgabe eines Screenreaders und die Live-Bedienelemente von Google Maps standen noch zur Prüfung aus.

Zu den damals geänderten Dateien gehören
[`public/styles.css`](public/styles.css),
[`public/404.html`](public/404.html), [`public/index.html`](public/index.html),
[`public/map.html`](public/map.html), [`public/help.html`](public/help.html),
[`public/add.html`](public/add.html), [`public/edit.html`](public/edit.html),
[`public/report.html`](public/report.html), [`public/moderation.html`](public/moderation.html),
[`public/admin.html`](public/admin.html), [`public/auth.js`](public/auth.js),
[`public/tracks.js`](public/tracks.js), [`public/map.js`](public/map.js),
[`public/report.js`](public/report.js),
[`public/track-submission.js`](public/track-submission.js),
[`public/moderation.js`](public/moderation.js) und [`public/admin.js`](public/admin.js).

### Kostenkontrolle

Die [Kostenkontrolle](docs/operations/cost-control.de.md) dokumentiert den bei der früheren Prüfung beobachteten Firebase-Abrechnungsstatus, Nutzungslimits und den Kontingentverbrauch von Verzeichnis und Karte.

## Lizenzierung

Siehe die [Lizenzrichtlinie](docs/product/licensing.de.md) und die [Lizenztexte](LICENSES/README.de.md).

| Projektmaterial | Lizenz |
| --- | --- |
| Anwendungsquellcode | [GNU AGPL ausschließlich in Version 3.0](LICENSE) (`AGPL-3.0-only`) |
| Rennstreckendatenbank (zur Veröffentlichung freigegebene Streckendaten) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Dokumentation und eigenständige redaktionelle Texte | CC BY-SA 4.0 |
| Eigene Grafiken und Symbole | CC BY-NC-SA 4.0 |
| IBM Plex Sans | [SIL Open Font License 1.1](public/fonts/ibm-plex-sans-OFL.txt) |
| [Open Location Code](https://github.com/google/open-location-code/tree/83986da0156bbf51fba33d0327d8ca4b7f955c89/js) | [Apache License 2.0](public/vendor/open-location-code-LICENSE.txt) |
| Projektname und Logo | Alle Rechte vorbehalten |
