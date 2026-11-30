# Systemarchitektur

[English (maßgeblich)](overview.md)

| Status | Version | Zuletzt aktualisiert | Sprache |
| --- | --- | --- | --- |
| Angenommen | 1.0 | 2026-11-30 | Deutsch (de) |

Phase 9 behandelt das RC-Streckenverzeichnis als Kern eines kleinen Open-Source-Projekts, das eine Person pflegt. Die bestehende Anwendung wird weiterentwickelt. Zusätzliche Abhängigkeiten und Infrastruktur brauchen eine Begründung. Künftige Funktionen werden bei Bedarf umgesetzt. Die [funktionalen Anforderungen](../requirements/functional.de.md) und [nichtfunktionalen Anforderungen](../requirements/non-functional.de.md) gelten für die Umsetzung. Dieses Dokument hält die freigegebene Zielarchitektur fest. Den Stand der Implementierung beschreibt der [technische Leitfaden](../development/technical-guide.de.md).

## Systemüberblick

Firebase Hosting stellt die clientseitige Webanwendung bereit. Der Browser nutzt das Firebase SDK für die Anmeldung und erlaubte Firestore-Vorgänge. Firestore Security Rules setzen Datenbankzugriffe durch. Vertrauenswürdige serverseitige Vorgänge können bei Bedarf Cloud Functions nutzen. Google Maps stellt die Karte beim Öffnen dar. GA4 ist geplant und setzt die freigegebenen Einwilligungsregeln voraus. Siehe [Architekturentscheidungen](../decisions/README.de.md#architekturentscheidungen).

## Freigegebene Entscheidungen

Die Kennungen entsprechen den Freigaben in „06 · System Architecture“, §§ 9.1–9.10. Abschnitt 9.0 definiert den oben beschriebenen Umfang. Abschnitt 9.11 gibt die Konsolidierung frei.

### 9.1 Architekturprinzipien

| ID | Entscheidung |
| --- | --- |
| `AP-01` | Bevorzuge die einfachste geeignete technische Lösung. |
| `AP-02` | Entwickle die bestehende Architektur weiter und ersetze Komponenten nur bei begründetem Bedarf. |
| `AP-03` | Halte Entwicklung, Betrieb und Wartung durch eine einzelne Person machbar. |
| `AP-04` | Bevorzuge verwaltete Dienste gegenüber selbst betriebener Infrastruktur. |
| `AP-05` | Trenne Verantwortlichkeiten innerhalb der Anwendung und führe Abstraktionen nur bei Bedarf ein. |
| `AP-06` | Berücksichtige und begrenze Entwicklungs-, Betriebs- und Wartungskosten. |
| `AP-07` | Ermögliche bedarfsgerechtes Wachstum und stelle die Umsetzung künftiger Anforderungen zurück. |
| `AP-08` | Bevorzuge offene Standards und etablierte Technologien. |
| `AP-09` | Integriere Sicherheit und Datenschutz von Anfang an in die Architektur. |
| `AP-10` | Halte den technischen und organisatorischen Aufwand im Verhältnis zum tatsächlichen Nutzen. |

### 9.2 Systemarchitektur und Technologie-Stack

| ID | Entscheidung |
| --- | --- |
| `SA-01` | Nutze Firebase weiterhin als zentrale Anwendungsinfrastruktur. |
| `SA-02` | Nutze native Webtechnologien als Grundlage des Frontends. |
| `SA-03` | Stelle zusätzliche Frontend-Frameworks und Build-Systeme zurück. |
| `SA-04` | Greife über das Firebase SDK direkt auf Firebase-Dienste zu, soweit dies sicher möglich ist. |
| `SA-05` | Setze Cloud Functions for Firebase nur für Vorgänge ein, die vertrauenswürdige serverseitige Verarbeitung benötigen. |
| `SA-06` | Stelle eine allgemeine REST- oder GraphQL-API zurück. |
| `SA-07` | Nutze die verwaltete Anwendungsarchitektur ohne eigene Server, Container oder Microservices. |
| `SA-08` | Binde externe Dienste bedarfsgerecht ein. |

### 9.3 Frontend-Architektur

| ID | Entscheidung |
| --- | --- |
| `FE-01` | Nutze HTML für die semantische Struktur. |
| `FE-02` | Nutze CSS für Gestaltung, Layout und responsive Darstellung. |
| `FE-03` | Nutze JavaScript-ES-Module für Anwendungslogik und Interaktion. |
| `FE-04` | Trenne Darstellung, Anwendungslogik und Datenzugriff nach ihren Verantwortlichkeiten. |
| `FE-05` | Setze wiederkehrende UI-Elemente als wiederverwendbare Komponenten um. |
| `FE-06` | Verwende Google Material Design 3 als verbindliche Grundlage der Benutzeroberfläche. |
| `FE-07` | Entwickle die Oberfläche nach dem Mobile-first-Prinzip. |
| `FE-08` | Lade Ressourcen, die nicht unmittelbar benötigt werden, bedarfsgerecht. |
| `FE-09` | Stelle zusätzliche UI-Frameworks, Routing-Bibliotheken und State-Management-Frameworks zurück. |

### 9.4 Backend- und Datenbankarchitektur

| ID | Entscheidung |
| --- | --- |
| `DB-01` | Verwende Cloud Firestore als zentrale persistente Datenbank. |
| `DB-02` | Behalte die bestehende Datenbankregion `europe-west3` (Frankfurt) bei. |
| `DB-03` | Organisiere Datensätze nach fachlicher Zuständigkeit in Collections und Dokumenten. |
| `DB-04` | Vergib eindeutige, dauerhaft stabile Kennungen für Datensätze. |
| `DB-05` | Setze Datenredundanz nur ein, wenn sie einen konkreten Vorteil bietet. |
| `DB-06` | Entwickle Abfragen und Indizes anhand tatsächlicher Anwendungsfälle. |
| `DB-07` | Setze Validierung und Zugriffskontrolle mit Firestore Security Rules und bei Bedarf mit serverseitiger Logik durch. |
| `DB-08` | Sichere zusammengehörige Änderungen bei Bedarf durch Transaktionen oder atomare Schreibvorgänge ab. |
| `DB-09` | Dokumentiere Änderungen am Datenmodell und berücksichtige vorhandene Daten bei Migrationen. |

### 9.5 Authentifizierung, Autorisierung und Sicherheit

| ID | Entscheidung |
| --- | --- |
| `SEC-01` | Nutze Firebase Authentication für Identität und Authentifizierung. |
| `SEC-02` | Referenziere Accounts über ihre eindeutige Firebase User ID (UID). |
| `SEC-03` | Nutze Firestore Security Rules als zentrale Zugriffskontrolle auf Datenbankebene. |
| `SEC-04` | Vergib nur erforderliche Rechte und verweigere Zugriffe standardmäßig. |
| `SEC-05` | Verwalte globale Moderations- und Administrationsrechte über Firebase Custom Claims. |
| `SEC-06` | Speichere ressourcenspezifische Verwaltungs- und Bearbeitungsrechte in Firestore. |
| `SEC-07` | Setze E-Mail-Verifizierung und Mehrfaktor-Authentifizierung gemäß den freigegebenen Anforderungen um. |
| `SEC-08` | Setze Sicherheitsentscheidungen durch vertrauenswürdige Kontrollen außerhalb des Clients durch. |
| `SEC-09` | Führe privilegierte Vorgänge serverseitig aus, wenn Firestore Security Rules sie nicht sicher durchsetzen können. |
| `SEC-10` | Halte Geheimnisse und private Zugangsdaten aus Frontend und GitHub-Repository heraus. |

### 9.6 Geografische Architektur

| ID | Entscheidung |
| --- | --- |
| `GEO-01` | Speichere geografische Koordinaten in WGS 84 (EPSG:4326). |
| `GEO-02` | Speichere Breitengrad und Längengrad mit mindestens sechs Dezimalstellen. |
| `GEO-03` | Unterstütze Google Plus Codes als ergänzende Standortreferenz. |
| `GEO-04` | Nutze Geohashes für geografisch begrenzte Firestore-Abfragen. |
| `GEO-05` | Berechne die Entfernung zwischen Koordinaten mit der Haversine-Formel. |
| `GEO-06` | Nutze die Geolocation API des Browsers nach entsprechender Zustimmung. |
| `GEO-07` | Verwende initial einen Suchradius von 100 km. |
| `GEO-08` | Nutze geografisch begrenzte Datenbankabfragen für Karte und Streckenverzeichnis. |
| `GEO-09` | Nutze Google Maps Platform für die Kartendarstellung. |
| `GEO-10` | Identifiziere Länder durch ISO 3166-1 Alpha-2-Codes. |

### 9.7 Externe Dienste und Integrationen

| ID | Entscheidung |
| --- | --- |
| `INT-01` | Nutze Google Maps Platform für Karten und bei Bedarf für weitere geografische Funktionen. |
| `INT-02` | Plane die Integration von Google Analytics 4 gemäß den freigegebenen Datenschutzanforderungen. |
| `INT-03` | Bevorzuge offiziell dokumentierte APIs und SDKs für externe Dienste. |
| `INT-04` | Verwalte private API-Schlüssel und Zugangsdaten ausschließlich serverseitig und beschränke Schlüssel für öffentliche Clients angemessen. |
| `INT-05` | Halte Kernfunktionen bei Ausfällen optionaler externer Dienste verfügbar. |
| `INT-06` | Prüfe Kosten, Nutzungsbedingungen, Datenschutz und Wartungsaufwand vor der Einbindung eines Dienstes. |
| `INT-07` | Hole für neue Integrationen eine gesonderte Freigabe ein. |

### 9.8 Internationalisierung und Lokalisierung

| ID | Entscheidung |
| --- | --- |
| `I18N-01` | Verwende dieselbe Anwendung und Datenbank für alle Sprachen. |
| `I18N-02` | Verwende Englisch als Standardsprache und Rückfallsprache. |
| `I18N-03` | Unterstütze Deutsch als erste zusätzliche Sprache. |
| `I18N-04` | Verwalte übersetzbare Oberflächentexte zentral in sprachspezifischen JSON-Dateien. |
| `I18N-05` | Verwende BCP-47-Sprachkennungen mit ISO-639-1-Sprachcodes, soweit verfügbar. |
| `I18N-06` | Lokalisiere Datumsangaben, Zahlen und Maßeinheiten mit der nativen JavaScript-API `Intl`. |
| `I18N-07` | Behandle Sprache und geografische Region unabhängig voneinander. |
| `I18N-08` | Speichere Kategorien und Eigenschaften sprachunabhängig und übersetze sie für die Anzeige. |
| `I18N-09` | Übernimm Eigennamen, Adressen und nutzergenerierte Freitexte ohne automatische Übersetzung. |
| `I18N-10` | Ermögliche zusätzliche Sprachen ohne grundlegende Architekturänderungen. |

### 9.9 Infrastruktur und Betrieb

| ID | Entscheidung |
| --- | --- |
| `INF-01` | Nutze das bestehende Firebase-Projekt `trackdb-app` für die Produktion. |
| `INF-02` | Stelle die Webanwendung unter `trackdb.org` über Firebase Hosting bereit. |
| `INF-03` | Nutze die von Firebase Hosting verwalteten HTTPS-Zertifikate. |
| `INF-04` | Nutze die Firebase Emulator Suite für die lokale Entwicklungs- und Testumgebung. |
| `INF-05` | Richte eine separate cloudbasierte Staging-Umgebung erst bei konkretem Bedarf ein. |
| `INF-06` | Verwende zunächst die integrierten Firebase- und Google-Cloud-Werkzeuge für Monitoring, Protokollierung und Fehleranalyse. |
| `INF-07` | Setze Datensicherung und Wiederherstellung gemäß den freigegebenen nichtfunktionalen Anforderungen um. |
| `INF-08` | Überwache Betriebskosten mit den integrierten Abrechnungsfunktionen und Budgetbenachrichtigungen. |
| `INF-09` | Richte zusätzliche Infrastruktur nur bei nachgewiesenem Bedarf ein. |

### 9.10 Entwicklung, Tests und Bereitstellung

| ID | Entscheidung |
| --- | --- |
| `DEV-01` | Nutze GitHub als zentrale Plattform für Quellcode, technische Dokumentation und Entwicklungsorganisation. |
| `DEV-02` | Halte den freigegebenen Entwicklungsstand auf `main`. |
| `DEV-03` | Entwickle Änderungen in separaten Branches und integriere sie über Pull Requests. |
| `DEV-04` | Verwalte Entwicklungs- und Testabhängigkeiten mit npm. |
| `DEV-05` | Nutze die Firebase Emulator Suite für Entwicklung und lokale Tests. |
| `DEV-06` | Teste kritische Anwendungslogik, Datenvalidierung und Firestore Security Rules automatisiert. |
| `DEV-07` | Ergänze automatisierte Tests um manuelle Prüfungen der Oberfläche, Bedienbarkeit und responsiven Darstellung. |
| `DEV-08` | Verlange vor dem Merge bestandene relevante Tests und eine Freigabe. |
| `DEV-09` | Führe Produktionsdeployments zunächst manuell über die Firebase CLI und mit ausdrücklicher Freigabe durch. |
| `DEV-10` | Automatisiere wiederkehrende Entwicklungs- und Testaufgaben bei Bedarf durch npm-Skripte. |
| `DEV-11` | Führe weitergehende CI/CD-Automatisierung erst bei konkretem Bedarf ein. |

## Anforderungen und Implementierungsstand

| Bereich | Freigegebenes Verhalten und Implementierungsstand |
| --- | --- |
| Geografische Suche | Beginne, soweit verfügbar, mit einer ungefähren Position, einem Luftlinienradius von 100 km und einer manuellen Alternative. Frage den präzisen Browserstandort nach ausdrücklicher Aktion und Erlaubnis ab. Der Mechanismus für die ungefähre Position ist offen. Karte und Liste teilen sich denselben Suchursprung. Die Suche geht ohne feste Trefferobergrenze über Ländergrenzen hinweg. Das Verschieben der Karte ändert den Suchursprung erst nach ausdrücklicher Übernahme. Geohash-Abfragen wählen Kandidaten aus, Haversine filtert Treffer außerhalb des Radius. Der Plus Code ist für Streckeneinträge Pflicht. Die gemeinsame Abfrage lädt derzeit die gesamte Strecken-Collection. Die Karte löst Plus Codes lokal auf. Haversine ist bereits implementiert. [FR-0018](../requirements/functional.de.md#fr-0018), [FR-0021](../requirements/functional.de.md#fr-0021), [FR-0044–0048](../requirements/functional.de.md#fr-0044), [Streckenabfrage](../../public/track-data.js) |
| Streckenrechte und Kontosicherheit | Eine Strecke kann keine oder mehrere gleichberechtigte bearbeitungsberechtigte Personen haben. Das aktuelle Berechtigungsdokument speichert eine UID. Moderation und Administration sind getrennte Rollen. Geschützte Beiträge erfordern E-Mail-Verifizierung, beide privilegierten Rollen MFA. Sicherheitskritische administrative Vorgänge erfordern zusätzlich eine erneute Authentifizierung. Für den regulären Betrieb aller Moderationsfunktionen sind nach RC-0003 mindestens zwei unabhängige moderierende Personen erforderlich. [DEC-0026–0028](../decisions/decision-register.de.md#dec-0026), [RC-0003](../decisions/decision-register.de.md#rc-0003), [Regeln](../../firestore.rules) |
| Lokalisierung | Die Reihenfolge lautet explizite Sprach-URL, Kontoeinstellung, lokale Einstellung, Browsersprachen und Englisch als Rückfallsprache. Das Öffnen einer Sprach-URL ändert keine gespeicherte Einstellung. Die Pfade der JSON-Dateien werden bei der Umsetzung festgelegt. [RC-0002](../decisions/decision-register.de.md#rc-0002), [Nichtfunktionale Anforderungen](../requirements/non-functional.de.md) |
| Externe Dienste | Das Verzeichnis bleibt bei einem Maps-Ausfall nutzbar. GA4 setzt Basic Consent Mode und eine ausdrückliche Einwilligung vor dem Laden voraus. MyRCM, RC Car Online und MYLAPS Speedhive kommen für eine gesonderte Prüfung infrage. [DEC-0029](../decisions/decision-register.de.md#dec-0029), [Nichtfunktionale Anforderungen](../requirements/non-functional.de.md) |
| Betrieb und Prüfung | Die Plattformwerkzeuge sind der Ausgangspunkt für die automatische Verfügbarkeitsüberwachung und Wiederherstellung. Die freigegebenen Vorgaben zu Verfügbarkeit, Kapazität, Browserabdeckung, Sicherheitsprüfung und Wiederherstellung gelten. Budgetbenachrichtigungen helfen bei der Überwachung und setzen keine Kostengrenze durch. [Nichtfunktionale Anforderungen](../requirements/non-functional.de.md), [Lokale Entwicklung und Tests](../development/technical-guide.de.md) |

## Offene Detailkonzeption

- Collections, Felder, Indizes und Migrationen für geografische Daten, sprachneutrale Kategorien und Streckenrechte spezifizieren. Die ungefähre Standortbestimmung und die manuelle Ortssuche festlegen und Datenschutz, Suchgrenzen, Vollständigkeit und Kosten prüfen.
- Privilegierte Abläufe, MFA, Rollenverwaltung und Wiederherstellung des administrativen Zugriffs spezifizieren. Cloud Functions und einen gegebenenfalls kostenpflichtigen Firebase-Tarif vor Einsatz für den konkreten Vorgang bewerten.
- Monitoring und Datensicherung konfigurieren und die Wiederherstellung anhand der freigegebenen Ziele prüfen. Kostenpflichtige Dienste gesondert bewerten.
- Komponenten-, Navigations- und Lokalisierungsdateistrukturen bei der Umsetzung festlegen. Rennsportintegrationen und die Architektur eines möglichen sozialen Netzwerks prüfen, sobald der jeweilige Umfang freigegeben ist.
