# Kostenkontrolle

[English (maßgeblich)](cost-control.md)

Diese historische Kostenprüfung hält die damaligen Beobachtungen, Tarifgrenzen und Preise fest. Prüfe vor einem Release den aktuellen Abrechnungsstatus, die Kontingente und die Preise.

Phase 5, Schritt 6. Geprüft am 28. November 2026. Eine schreibgeschützte Abfrage der Cloud Billing API ergab `billingEnabled: false` für das Firebase-Projekt `trackdb-app`. Das Projekt, die Nutzung und die Kontingente des Maps-Demoschlüssels waren von der Prüfung ausgenommen.

## Firebase-Limits

| Dienst | Für trackdb relevantes kostenloses Kontingent | Überwachung |
| --- | --- | --- |
| Cloud Firestore | Eine kostenlose Datenbank pro Projekt. Pro Tag 50.000 Dokumentlesevorgänge, 20.000 Schreibvorgänge und 20.000 Löschvorgänge. 1 GiB Speicher und 10 GiB ausgehende Datenübertragung pro Monat. | Firebase Console → Firestore Database → Usage |
| Firebase Hosting | 10 GB gespeicherte Inhalte und 10 GB Datenübertragung pro Monat. Im Spark-Tarif kann Hosting nach Überschreiten des Übertragungskontingents und einer kurzen Schonfrist bis zum Folgemonat ausgesetzt werden. | Firebase Console → Hosting → Usage |
| Firebase Authentication | Für E-Mail/Passwort und Google-Anmeldung gelten andere Obergrenzen als für SMS oder das optionale Identity-Platform-Upgrade. Spark erlaubt täglich 150 E-Mails zum Zurücksetzen von Passwörtern. | Firebase Console → Authentication und Nutzung und Abrechnung des Projekts |

Kostenlose Kontingente und Tarif sind getrennt. Das Verknüpfen eines Cloud-Abrechnungskontos stellt ein Firebase-Projekt automatisch auf Blaze um. Ein Budget, das nur Warnungen auslöst, sendet Benachrichtigungen. Nach einer Warnung können weitere Kosten entstehen.

## Ursachen für Verbrauch

Das Verzeichnis und die Kartenvorschau fragen beim Laden jeweils einmal alle veröffentlichten Strecken ab. Firestore zählt einen Lesevorgang je zurückgegebenem Dokument und mindestens einen Lesevorgang bei einer leeren Abfrage. Wer beide Seiten bei 100 veröffentlichten Strecken öffnet, verursacht ungefähr 200 Dokumentlesevorgänge. Suche, Filter, Karten-Pop-ups und Änderungen des Radius verwenden die jeweils bereits geladenen Datensätze. Dies wurde mit zwei veröffentlichten Strecken und einer simulierten Maps API im lokalen Emulator geprüft.

| Veröffentlichte Strecken | Dokumentlesevorgänge pro vollständiger Liste | Vollständige Listen pro Tag bei 50.000 Lesevorgängen |
| ---: | ---: | ---: |
| 2 | 2 | 25.000 |
| 50 | 50 | 1.000 |
| 100 | 100 | 500 |
| 500 | 500 | 100 |

Die Beispiele rechnen das gesamte Lesekontingent den Listenabfragen zu. Andere Clients und Abläufe, Wiederholungsversuche und Lesevorgänge durch Sicherheitsregeln sind ausgenommen. Die Moderation lädt pro Aktualisierung bis zu 20 Vorschläge und 20 Meldungen sowie die jeweils unterschiedlichen referenzierten Strecken. Die Verwaltung lädt Strecken seitenweise zu je 25. Anlegen, Bearbeiten und Melden erzeugen beim Speichern Schreibvorgänge. Genehmigungen in der Moderation können mehrere Dokumente in einer Transaktion schreiben.

## Google Maps

Das separate Google-Cloud-Projekt `trackdb-maps` (Trackdb Maps) war mit einem aktiven Cloud-Abrechnungskonto verknüpft. Die Abrechnung war für `trackdb-maps` aktiviert und blieb für das Firebase-Projekt `trackdb-app` deaktiviert.

Die Maps JavaScript API war in `trackdb-maps` aktiviert. Der Browserschlüssel `trackdb-web` war auf `https://trackdb.org/*` und die Maps JavaScript API beschränkt.

Die öffentliche Website initialisierte Google Maps nach Auswahl von **Load map**. Googles Maps-Demoschlüssel ist für Tests und Prototypen vorgesehen, verwendet eigene Demo-Kontingente und erfordert keine Abrechnung. Ein regulärer API-Schlüssel kann auch bei Nutzung auf localhost Kosten verursachen.

Die 2D-Karte nutzt die SKU Dynamic Maps. Die damalige globale Standardpreisgestaltung umfasste monatlich 10.000 kostenlose Ladevorgänge und anschließend in der ersten kostenpflichtigen Staffel 7 USD je 1.000 weitere Ladevorgänge. Die Maps JavaScript API setzt aktivierte Abrechnung im zugehörigen Projekt voraus. Browser-Geolokalisierung und Radiusberechnung lösen in dieser Implementierung keine separaten Aufrufe an die Google Geolocation API oder Routes API aus.

Das projektweite Tageskontingent **Map loads** war in `trackdb-maps` auf 300 eingestellt und wurde um Mitternacht pazifischer Zeit zurückgesetzt. Bei Erreichen des Limits wurden weitere Kartenaufrufe bis zum Zurücksetzen abgewiesen. Bei 300 pro Tag waren in einem Monat mit 31 Tagen bis zu 9.300 Aufrufe möglich. Das lag unter dem damaligen kostenlosen Dynamic-Maps-Kontingent von 10.000. Die ungenutzten Tageskontingente **3D Map loads** und **Maps Grounding Widget** standen auf null.

Zum Zeitpunkt der Prüfung hatte kein anderes Projekt aktive Abrechnung über dasselbe Konto. Google fasst die Nutzung aller Projekte des Kontos zusammen. Prüfe das verfügbare Kontingent, wenn sich die Zuordnung ändert. Die genannten Grenzen sind Nutzungskontingente. Cloud-Billing-Budgetwarnungen begrenzen die Ausgaben nicht.

## Offizielle Quellen

- [Kostenlose Firestore-Kontingente](https://firebase.google.com/docs/firestore/quotas) und [Firestore-Abrechnung](https://firebase.google.com/docs/firestore/pricing)
- [Firebase-Hosting-Nutzung und -Kontingente](https://firebase.google.com/docs/hosting/usage-quotas-pricing)
- [Grenzen von Firebase Authentication](https://firebase.google.com/docs/auth/limits)
- [Firebase-Tarife](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) und [Cloud-Billing-Budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets)
- [Maps-Demoschlüssel](https://developers.google.com/maps/documentation/javascript/demo-key), [Maps-Nutzung und -Abrechnung](https://developers.google.com/maps/documentation/javascript/usage-and-billing), [Maps-Preise](https://developers.google.com/maps/billing-and-pricing/pricing), [Maps-Kostenverwaltung](https://developers.google.com/maps/billing-and-pricing/manage-costs) und [Beschränkungen für API-Schlüssel](https://developers.google.com/maps/api-security-best-practices)
