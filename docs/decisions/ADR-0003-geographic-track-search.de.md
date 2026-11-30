# ADR-0003 · Geohash-Abfragen für die geografische Streckensuche

[English (maßgeblich)](ADR-0003-geographic-track-search.md)

Angenommen · 2026-11-30

## Kontext

Die gemeinsame Suche muss vollständige Treffer im Umkreis über Ländergrenzen hinweg laden. Der aktuelle Ladepfad fragt alle veröffentlichten Strecken ab. Die Karte leitet Koordinaten aus Plus Codes ab.

## Entscheidung

Speichere WGS-84-Koordinaten mit mindestens sechs Dezimalstellen und Ländercodes nach ISO 3166-1 Alpha-2. Behalte den vorgeschriebenen Plus Code bei. Ermittle Kandidaten mit Geohash-Bereichsabfragen in Firestore und filtere Liste und Karte anhand der Haversine-Entfernung exakt nach dem Radius. Verwende Google Maps für die Kartendarstellung.

## Auswirkungen

Abfragen und Indizes müssen alle zutreffenden Ergebnisse einschließlich Überlappungen und Ländergrenzen berücksichtigen. Vorhandene Streckeneinträge benötigen einen Migrationsplan. Der initiale Radius beträgt 100 km. Die Mechanismen für die ungefähre Position und manuelle Ortssuche sind offen. Die Browserfreigabe gilt für die ausdrücklich angeforderte präzise Standortbestimmung.

Freigabequelle · “06 · System Architecture”, § 9.6 (`GEO-01`–`GEO-10`).

[Systemarchitektur](../architecture/overview.de.md) · [Entscheidungsregister](decision-register.de.md#dec-0023)
