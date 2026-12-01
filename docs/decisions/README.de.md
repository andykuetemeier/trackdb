# Entscheidungsmanagement

[English (maßgeblich)](README.md)

| Status | Version | Zuletzt aktualisiert | Sprache |
| --- | --- | --- | --- |
| Angenommen | 1.1 | 2026-11-30 | Deutsch (de) |

Halte allgemeine Projektentscheidungen im [Entscheidungsregister](decision-register.de.md) und wesentliche Architekturentscheidungen als Architecture Decision Records (ADRs) fest. Verknüpfe zugehörige Entscheidungen, Anforderungen, GitHub Issues und Implementierungen.

| Kennung | Verwendung |
| --- | --- |
| `DEC-XXXX` | Allgemeine Projektentscheidung |
| `ADR-XXXX` | Architecture Decision Record |
| `FR-XXXX` | Funktionale Anforderung |
| `NFR-XXXX` | Nichtfunktionale Anforderung |
| GitHub-Issue-Nummer | Entwicklungsaufgabe |

| Status | Bedeutung |
| --- | --- |
| Draft (Entwurf) | In Bearbeitung |
| Proposed (Vorgeschlagen) | Wartet auf Genehmigung |
| Accepted (Angenommen) | Genehmigt und verbindlich |
| Rejected (Abgelehnt) | Ausdrücklich abgelehnt |
| Superseded (Abgelöst) | Durch eine spätere Entscheidung ersetzt |
| Deprecated (Veraltet) | Für die weitere Nutzung nicht mehr vorgesehen |

Nur angenommene Entscheidungen begründen verbindliche Projektanforderungen. Wende bei widersprüchlichen Quellen die [Informationshierarchie](../governance/project-organization.de.md#informationshierarchie) an und bitte den Projekteigentümer, inhaltliche Konflikte zu klären.

## Architekturentscheidungen

- [ADR-0001 · Native Webanwendung auf Firebase](ADR-0001-native-web-and-firebase.de.md)
- [ADR-0002 · Firebase-Identität und ressourcenbezogene Rechte](ADR-0002-firebase-authorization.de.md)
- [ADR-0003 · Geohash-Abfragen für die geografische Streckensuche](ADR-0003-geographic-track-search.de.md)
- [ADR-0004 · Gemeinsame Anwendung mit JSON-Sprachressourcen](ADR-0004-localization-resources.de.md)

Alle Entscheidungen aus Phase 9 stehen in der [Systemarchitektur](../architecture/overview.de.md).

## Offene Entscheidungen

Die folgenden Themen stehen zur Spezifikation und Genehmigung aus.

- Langfristige Produktvision.
- Endgültige Gestaltung von Schriftzug und Bildzeichen. [Markenidentität](../product/brand.de.md)
- Vollständiger funktionaler Umfang.
- Endgültiges Datenmodell.
- Umsetzung der Material-Design-3-Komponenten.
- Integrationen externer Rennsportplattformen.
- Vollständiges Datenschutzkonzept.
- Konkrete Verzeichnisstruktur für Sprachressourcen.
- Integration oder Trennung des sozialen Netzwerks.
- Programmierstandards.
- Weitergehende CI/CD-Automatisierung bei konkretem Bedarf.
- Anwendungsversionierung.
