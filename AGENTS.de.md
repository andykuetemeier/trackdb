# Anweisungen für Repository-Agenten

[English (maßgeblich)](AGENTS.md)

| Status | Version | Zuletzt aktualisiert | Sprache |
| --- | --- | --- | --- |
| Angenommen | 1.2 | 2026-11-30 | Deutsch (de) |

## 1. Projektidentität

trackdb ist ein gemeinschaftlich gepflegtes Verzeichnis für RC-Rennstrecken. Die Domain und das ChatGPT-Projekt heißen `trackdb.org`. Das Google-Drive-Verzeichnis lautet `Projects/trackdb.org/`, das Firebase-Projekt `trackdb-app`. [GitHub-Repository](https://github.com/andykuetemeier/trackdb)

## 2. Projektleitung

Der Projekteigentümer entscheidet über Produkt, Anforderungen, Architektur, Implementierungsfreigabe, Abnahme, Merge und Produktionsbereitstellung. Hole für grundlegende Produkt-, Design- oder Architekturentscheidungen seine ausdrückliche Genehmigung ein. Unterscheide belegte Tatsachen, Annahmen, Empfehlungen, Vorschläge und genehmigte Entscheidungen. Nur angenommene Entscheidungen begründen verbindliche Projektanforderungen. [Projektorganisation](docs/governance/project-organization.de.md)

## 3. Informationshierarchie

Es gilt diese Reihenfolge:

1. Ausdrückliche Entscheidungen des Projekteigentümers.
2. Genehmigte Projektspezifikationen.
3. Angenommene Architecture Decision Records.
4. GitHub Issues.
5. Bestehende Implementierung.
6. Recherche- und Arbeitsdokumente.
7. Frühere Unterhaltungen.
8. KI-generierte Annahmen und Empfehlungen.

Benenne inhaltliche Konflikte und bitte um Klärung. [Entscheidungsmanagement](docs/decisions/README.de.md)

## 4. Projektdokumentation

Prüfe vor umfangreichen Arbeiten die einschlägige genehmigte Dokumentation und die bestehenden Entscheidungen. GitHub ist die maßgebliche Quelle für genehmigte technische Dokumentation und Anwendungscode. Nutze Google Drive für Recherchen, Entwürfe, Arbeitsdokumente, Designmaterialien und ergänzende Unterlagen. Halte Dokumentation und Implementierung konsistent und pflege je Thema eine maßgebliche Spezifikation. Halte wesentliche Architekturentscheidungen als ADRs fest und verknüpfe Entscheidungen, Anforderungen, Issues und Implementierung. [Dokumentationsverzeichnis](docs/README.de.md)

## 5. Sprachrichtlinie

Englisch ist die Standardsprache und für die Dokumentation maßgeblich. Deutsch ist die zweite unterstützte Sprache. Beide werden für Projektkommunikation, Anwendungsoberflächen, Projekt- und Anwendungsdokumentation unterstützt.

Verwende ausschließlich Englisch für Quellcode, Codekommentare, GitHub Issues, Milestones, Pull Requests, Labels und Discussions, Commit-Nachrichten, Branchnamen, Release Notes und Changelogs. Lege Übersetzungen neben die englischen Originale, verwende für sie Sprachsuffixe nach ISO 639-1, verlinke die Fassungen gegenseitig und aktualisiere beide gemeinsam. Englische Dateinamen bleiben ohne Sprachsuffix. [Sprachrichtlinie](docs/governance/language-policy.de.md)

## 6. Entwicklungsablauf

Der Ablauf umfasst Idee, Konzeptentwicklung, bei Bedarf Recherche, Spezifikation, Genehmigung durch den Projekteigentümer, Dokumentation in GitHub, Anlegen oder Aktualisieren von Issues, Implementierung, Tests und Review, Abnahme durch den Projekteigentümer, Merge, Bereitstellungsfreigabe und Bereitstellung. Hole vor der Implementierung neuer Funktionen eine Genehmigung und vor der Produktionsbereitstellung eine ausdrückliche Freigabe ein. [Projektanweisungen](docs/governance/project-instructions.de.md)

## 7. Technischer Ist-Stand

Die aktuelle Implementierung nutzt HTML, CSS, JavaScript-Module im Browser, Firebase Hosting, Firebase Authentication, Cloud Firestore und Google Maps. Firebase Hosting liefert `public/` direkt aus. Das Repository hat keinen Frontend-Build-Schritt. Die [Systemarchitektur](docs/architecture/overview.de.md) hält die freigegebene Zielarchitektur fest. Die aktuelle Implementierung beschreibt der [technische Leitfaden](docs/development/technical-guide.de.md).

## 8. Benutzeroberfläche und Barrierefreiheit

Befolge Material Design 3 und genehmigte Designspezifikationen. Erhalte und verbessere semantisches HTML, Tastaturnavigation, Fokussteuerung, barrierefreie Formulare und Statusmeldungen, Screenreader-Kompatibilität, responsive Layouts und Farbkontraste. Prüfe die Einhaltung, bevor du vollständige Barrierefreiheit oder Designkonformität angibst. [Designrichtlinien](docs/design/guidelines.de.md)

## 9. Internationalisierung

Englisch ist die Standardsprache der Anwendung. Deutsch ist die zweite unterstützte Anwendungssprache. Unterstütze weitere Sprachen und folge der [freigegebenen Lokalisierungsarchitektur](docs/architecture/overview.de.md#98-internationalisierung-und-lokalisierung). [Sprachrichtlinie](docs/governance/language-policy.de.md)

## 10. Lokale Entwicklung

Nutze für die lokale Entwicklung die Firebase Emulator Suite mit dem Projekt `demo-trackdb-dev`. Installiere die festgeschriebenen Abhängigkeiten und starte die Entwicklungsumgebung im Repository-Stammverzeichnis.

```sh
npm ci
firebase emulators:start --only auth,firestore,hosting --project demo-trackdb-dev
```

Führe die Firestore-Regeltests im Repository-Stammverzeichnis aus. Das Skript startet einen eigenen Firestore-Emulator mit `demo-trackdb-rules`. Gib vorher Port 8080 frei oder nutze die Anleitung für einen anderen Port im Leitfaden.

```sh
npm run test:rules
```

Nutze lokale Emulatoren anstelle der Produktionsinfrastruktur. [Technischer Leitfaden](docs/development/technical-guide.de.md)

## 11. Sicherheit und Datenschutz

Setze die Autorisierung durch Backend-Sicherheitskontrollen durch. Clientseitige Berechtigungsprüfungen unterstützen die Oberfläche und dürfen die Autorisierung nicht allein durchsetzen. Schütze personenbezogene Informationen, Zugangsdaten und private Anwendungsdaten. Halte Passwörter, private Zugangsdaten, Dienstkontoschlüssel, Zugriffstoken, uneingeschränkte API-Schlüssel und private Umgebungskonfiguration aus Git heraus. Erhalte bestehende Sicherheitskontrollen, sofern keine genehmigte Änderung eine Anpassung erfordert. Bewerte die Sicherheits- und Datenschutzfolgen von Authentifizierung, Autorisierung, Datenerhebung und externen Integrationen.

## 12. Tests und Überprüfung

Teste relevante Änderungen vor der Abnahme. Prüfe je nach Änderung bestehende und neue Funktionen, Authentifizierung, Autorisierung, Firestore-Sicherheitsregeln, Eingabevalidierung, Fehlerbehandlung, Barrierefreiheit, responsives Verhalten, Lokalisierung und Leistung. Ergänze oder aktualisiere automatisierte Tests, wenn dies angemessen ist. Berichte tatsächliche Ergebnisse, Fehler und ausstehende Prüfungen. Melde einen Test nur dann als bestanden, wenn er ausgeführt und bestanden wurde.

## 13. Git und Repository-Verwaltung

Erhalte bestehende Änderungen und andere laufende Arbeiten. Verwende aussagekräftige englische Branchnamen und Commit-Nachrichten. Halte Änderungen fokussiert und nachvollziehbar, verknüpfe Entwicklungsarbeiten mit den betreffenden GitHub Issues und nutze Pull Requests für Review und Abnahme. Aktualisiere betroffene Dokumentation zusammen mit der Implementierung. Hole vor destruktiven Git-Operationen, dem Umschreiben geteilter Historie oder dem Entfernen bestehender Ressourcen eine ausdrückliche Genehmigung ein. [Beitragsleitfaden](CONTRIBUTING.de.md)

## 14. Produktionsinfrastruktur

Das produktive Firebase-Projekt lautet `trackdb-app`, die Produktionsdomain `trackdb.org`. Änderungen an der Produktionsinfrastruktur und Produktionsbereitstellungen benötigen eine ausdrückliche Genehmigung. Prüfe vor einer genehmigten Bereitstellung die freigegebene Quellrevision, Tests, Sicherheit, Datenschutz, Kosten und Rollback-Verfahren. Prüfe nach der Bereitstellung den tatsächlichen Produktionszustand.

## 15. Lizenzierung

Anwendungsquellcode steht unter `AGPL-3.0-only`. Für die zur Veröffentlichung freigegebenen Rennstreckendaten, die Dokumentation und eigenständige redaktionelle Texte gilt `CC-BY-SA-4.0`. Eigene Grafiken und Symbole stehen unter `CC-BY-NC-SA-4.0`. Für Projektname und Logo bleiben alle Rechte vorbehalten. Erhalte Lizenz- und Namensnennungshinweise Dritter. [Lizenzrichtlinie](docs/product/licensing.de.md)

## 16. KI-Zusammenarbeit und Berichterstattung

Nutze vorhandene Projektinformationen, bevor du bereits bereitgestellte Angaben erfragst. Stütze Anforderungen, Rechercheergebnisse, Implementierungsdetails und Berichte über erledigte Maßnahmen auf verfügbare Nachweise. Überprüfe externe Vorgänge, bevor du Erfolg meldest. Berichte Änderungen, betroffene Dateien, einschlägige GitHub Issues, Tests, Dokumentationsänderungen, Einschränkungen und genehmigungspflichtige Entscheidungen. Halte Projektwissen dauerhaft in GitHub zugänglich, unabhängig von einzelnen Unterhaltungen. [Projektanweisungen](docs/governance/project-instructions.de.md)

## 17. Gesprächsarchivierung

Befolge die genehmigte [Archivierungsrichtlinie](docs/governance/project-instructions.de.md#gesprächsarchivierung) (DEC-0021). Pflege bei verfügbarem Zugriff native Google-Dokumente für Projektunterhaltungen in `Projects/trackdb.org/Conversations/` in Google Drive. Überprüfe Speichervorgänge und benenne unvollständige Verläufe oder fehlgeschlagene Synchronisierungen. Archive ersetzen keine genehmigte GitHub-Dokumentation.
