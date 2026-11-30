# ADR-0004 · Gemeinsame Anwendung mit JSON-Sprachressourcen

[English (maßgeblich)](ADR-0004-localization-resources.md)

Angenommen · 2026-11-30

## Kontext

trackdb unterstützt Englisch und Deutsch und kann bei Bedarf weitere Sprachen ergänzen. Streckendaten und Spracheinstellung müssen unabhängig von der geografischen Region bleiben.

## Entscheidung

Nutze eine gemeinsame Anwendung und Datenbank, sprachspezifische JSON-Ressourcen, BCP-47-Kennungen und die native JavaScript-API Intl. Verwende Englisch als Standard und Rückfallsprache. Speichere sprachneutrale Kennungen und Werte für Kategorien und Eigenschaften und lokalisiere sie bei der Darstellung.

## Auswirkungen

Für weitere Sprachen werden Übersetzungsressourcen sowie Prüfungen von Gebietsschema und Rückfallverhalten benötigt. Übernimm Eigennamen, Adressen und nutzergenerierte Freitexte unverändert. Lege genaue Dateipfade bei der Umsetzung fest und beachte die freigegebene Reihenfolge der Spracheinstellungen.

Freigabequelle · “06 · System Architecture”, § 9.8 (`I18N-01`–`I18N-10`).

[Systemarchitektur](../architecture/overview.de.md) · [Entscheidungsregister](decision-register.de.md#rc-0002)
