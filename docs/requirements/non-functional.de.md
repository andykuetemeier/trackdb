# Nicht-funktionale Anforderungen

[English](non-functional.md)

Freigegeben · 30. November 2026 · Maßgeblich ist die englische Fassung.

Imperative bezeichnen freigegebene Anforderungen. „Soll“, „bevorzugen“ und „anstreben“ kennzeichnen abgestufte Ziele. Umsetzung, kostenpflichtige Dienste und produktive Releases benötigen eine gesonderte Freigabe. Für detaillierte Abnahmewerte und Messbedingungen gelten bis zu einer ausdrücklichen Änderung die in der Zuordnungsmatrix referenzierten freigegebenen Quellabschnitte.

Das Prüfpaket für Phase 8 liegt im Google-Drive-Projektordner `Projects/trackdb.org/trackdb-phase-8-review/`. `traceability.csv` enthält die Quellabschnitte, Detailkriterien und zugehörigen Anforderungskennungen. `relocation-register.csv` nennt vorgeschlagene Ablageorte für 212 Detailvorgaben. `consolidation-report.md` erläutert die Zuordnung und ihre Grenzen. Das Prüfpaket erfordert Zugriff auf den Projektordner.

## 8.1 Performance

- **NFR-C01-01** Am 75. Perzentil gelten LCP ≤2,5 s, INP ≤200 ms und CLS ≤0,1.
- **NFR-C01-02** Am 75. Perzentil erscheinen das Verzeichnis binnen 2 s, Suchergebnisse und Streckendetails binnen 1 s.
- **NFR-C01-03** Am 75. Perzentil ist die Karte einschließlich Streckenmarkierungen binnen 3 s geladen.
- **NFR-C01-04** Redundante Lese- und Schreibzugriffe vermeiden. Aktuelle Ergebnisse wiederverwenden und alle passenden Strecken berücksichtigen.
- **NFR-C01-05** Ressourcen und externe Dienste bedarfsgerecht laden, Übertragungsvolumen minimieren und die Bedienbarkeit bei längeren Vorgängen erhalten.
- **NFR-C01-06** Zwischengespeicherte Ressourcen nur verwenden, solange sie die Aktualitätsanforderungen erfüllen.
- **NFR-C01-07** Optimierungen müssen sämtliche passenden Treffer und deren fachliche Richtigkeit erhalten.

Messung am 75. Perzentil auf einem Mittelklasse-Smartphone mit aktuellem unterstütztem Browser, leerem Cache, repräsentativen Daten der Ausbaustufe, 10 Mbit/s Download, 2 Mbit/s Upload und 100 ms Latenz.

## 8.2 Skalierbarkeit

- **NFR-C02-01** Länder ohne Umbau des Datenmodells ergänzen. Geografisch selektiv abfragen und bei wachsenden Beständen vollständige Ergebnisse liefern.
- **NFR-C02-02** Performanceziele zunächst bei 1.000 Strecken, 10.000 Accounts, 1.000 täglich und 100 gleichzeitig aktiven Personen erfüllen. Ein Wachstum um Faktor 100 in allen vier Größen ohne grundlegende Neuentwicklung ermöglichen.
- **NFR-C02-03** Lastspitzen und gleichzeitige Zugriffe auf den freigegebenen Kapazitätsstufen einschließlich Datenintegrität, Anbieterkontingenten und Kostenlimits prüfen.
- **NFR-C02-04** Große Ergebnismengen schrittweise verarbeiten, ohne passende Strecken durch eine feste Obergrenze auszuschließen.

## 8.3 Verfügbarkeit

- **NFR-C03-01** Für öffentliche Kernfunktionen mindestens 99,9 % monatliche Verfügbarkeit anstreben. Automatisiert messen und geplante sowie ungeplante Ausfälle einbeziehen.
- **NFR-C03-02** Das öffentliche Verzeichnis beim Ausfall von Karte oder Anmeldung nutzbar halten und betroffene Funktionen kenntlich machen.
- **NFR-C03-03** Unterbrechungen beim Deployment minimieren. Geplante Ausfälle möglichst 24 Stunden vorher ankündigen, dringende Sicherheitsupdates ermöglichen und eine Rückkehr zum letzten Stand unterstützen.

## 8.4 Zuverlässigkeit

- **NFR-C04-01** Komponentenfehler eingrenzen, handlungsorientierte Fehlermeldungen geben und unabhängige Funktionen erhalten. In Abnahmetests dürfen unbehandelte Fehler keinen Gesamtausfall auslösen.
- **NFR-C04-02** Monatlich jeweils mindestens 99,9 % erfolgreiche gültige Lese- und Schreiboperationen erreichen. Berechtigte Ablehnungen ausnehmen. Bestätigte Änderungen im regulären Betrieb vollständig erhalten.
- **NFR-C04-03** Nach Unterbrechungen mit gültiger Sitzung fortfahren, Teiloperationen konsistent auflösen und Duplikate bei Wiederholungen verhindern.
- **NFR-C04-04** Wiederholungen nach Netzunterbrechungen begrenzen und doppelte Schreibvorgänge bei wiederholten Anfragen verhindern.
- **NFR-C04-05** Zusammengehörige Änderungen bei erforderlicher Konsistenz atomar anwenden und Erfolg erst nach Bestätigung melden.

## 8.5 Sicherheit

- **NFR-C05-01** Anwendbare Kontrollen des OWASP ASVS Level 2, gestaffelte Schutzmaßnahmen, minimale Rechte und standardmäßige Zugriffsverweigerung nachweisen.
- **NFR-C05-02** Freigegebene Authentifizierung einsetzen, Passwörter schützen, automatisierte Anmeldeversuche begrenzen und für geschützte Beiträge eine verifizierte E-Mail-Adresse voraussetzen.
- **NFR-C05-03** MFA für Moderation und Administration sowie erneute Authentifizierung für sensible Aktionen verlangen. Auch bei Verlust aller administrativen Zugänge müssen Schutzmaßnahmen bei der Wiederherstellung greifen.
- **NFR-C05-04** Jede geschützte Operation im vertrauenswürdigen Backend prüfen. Globale Rollen, Streckenrechte, Entzug und unbefugte Rechteänderungen testen und sensible Vergaben protokollieren.
- **NFR-C05-05** Sitzungstokens bei Speicherung und Übertragung schützen, ungültige oder widerrufene Tokens zurückweisen und eine sichere Abmeldung ermöglichen.
- **NFR-C05-06** HTTPS mit mindestens TLS 1.2 nutzen, TLS 1.3 bevorzugen, gespeicherte Daten schützen und Zugangsdaten zweckgebunden beschränken, wechseln und widerrufen können.
- **NFR-C05-07** Nicht vertrauenswürdige Eingaben an Vertrauensgrenzen prüfen. Browser- und Inhaltsschutz durchsetzen und vertrauliche Daten aus Fehlermeldungen heraushalten.
- **NFR-C05-08** Missbräuchliche Automatisierung und deren Kosten begrenzen, legitime Nutzung und lizenzkonforme Weiterverwendung zulassen und Sicherheitsereignisse erfassen.
- **NFR-C05-09** Nachvollziehbare, geprüfte Abhängigkeiten verwenden und die Integrität von Releases schützen. Entwicklung und Tests von produktiven Zugangsdaten trennen.
- **NFR-C05-10** Vertrauliche Meldungen ermöglichen, Schwachstellen nach Schweregrad und tatsächlichem Risiko priorisieren und Behebungsfristen sowie freigegebene Ausnahmen dokumentieren.
- **NFR-C05-11** Erlaubte und verweigerte Backend-Operationen testen und wesentliche Änderungen erneut prüfen. Releases mit bekannten hohen oder kritischen Schwachstellen ohne wirksame Eindämmung sperren.
- **NFR-C05-12** Vor Nutzung geschützter Beitragsfunktionen eine verifizierte E-Mail-Adresse voraussetzen.
- **NFR-C05-13** Für reguläre Konten soll optionale MFA verfügbar sein, soweit technisch unterstützt.
- **NFR-C05-14** Einen abgesicherten, dokumentierten Wiederherstellungsweg für den Verlust aller administrativen Zugänge vorsehen.
- **NFR-C05-15** Globale Rollen von streckenbezogenen Rechten trennen. Entzug muss bei nachfolgenden Operationen wirksam werden und sensible Änderungen müssen nachvollziehbar sein.
- **NFR-C05-16** Privilegierte Zugangsdaten aus öffentlichen Artefakten ausschließen. Öffentliche API-Schlüssel zweckgebunden beschränken und Wechsel sowie Widerruf ermöglichen.
- **NFR-C05-17** Restriktive Content Security Policy durchsetzen und ursprungsübergreifende Zugriffe ausdrücklich begrenzen.
- **NFR-C05-18** Zugänge für Entwicklung, Test und Produktion trennen und unbefugte Änderungen am Deploymentprozess verhindern.

## 8.6 Datenschutz

- **NFR-C06-01** Für jeden Verarbeitungszweck die Rechtsgrundlage dokumentieren und Daten durch Technikgestaltung und Voreinstellungen minimieren.
- **NFR-C06-02** Vor der Erhebung über die Verarbeitung informieren. Erforderliche Einwilligungen einholen und nachweisen, Widerrufe beachten und nicht erforderliche lokale Speicherung einbeziehen.
- **NFR-C06-03** Für präzise Standortdaten ausdrückliche Aktion und Berechtigung verlangen, eine manuelle Alternative anbieten und kontinuierliches Tracking ausschließen.
- **NFR-C06-04** Anwendbare Betroffenenrechte unterstützen, Berechtigung prüfen und fristgerechte Bearbeitung dokumentieren.
- **NFR-C06-05** Aufbewahrung zweckbezogen festlegen, Löschung prüfen und die unbeabsichtigte Wiederherstellung gelöschter personenbezogener Daten verhindern.
- **NFR-C06-06** Externe Datenverarbeitung, vertragliche Garantien und internationale Übermittlungen vor Aktivierung und bei wesentlichen Änderungen prüfen. Verkauf personenbezogener Daten ausschließen.
- **NFR-C06-07** Datenschutzvorfälle erkennen, bewerten und dokumentieren und anwendbare Benachrichtigungsfristen einhalten.
- **NFR-C06-08** Datenflüsse und Risiken dokumentieren, wesentliche Änderungen prüfen und personenbezogene Daten in Tests und Protokollen minimieren.
- **NFR-C06-09** Für künftige GA4-Statistiken Basic Consent Mode einsetzen und Analytics erst nach ausdrücklicher Einwilligung laden. Ablehnung und Widerruf müssen die Funktionalität erhalten.
- **NFR-C06-10** Ads, Signals, personalisierte Werbung und Remarketing ausschließen. Keine direkten Kennungen oder präzisen Standortdaten an GA4 übermitteln und die Aufbewahrungsdauer minimieren.
- **NFR-C06-11** Standortbezogene Werbung, website- oder geräteübergreifendes Werbetracking und Fingerprinting zu Tracking- oder Profilbildungszwecken ausschließen.
- **NFR-C06-12** In Testumgebungen grundsätzlich synthetische oder wirksam anonymisierte Daten verwenden. Protokolle auf ihren betrieblichen Zweck begrenzen.

## 8.7 Datenintegrität

- **NFR-C07-01** Schreibvorgänge gegen das maßgebliche Schema, Feldregeln und stabile Kennungen prüfen. Systemverwaltete Felder schützen.
- **NFR-C07-02** Referenzen und Eindeutigkeit bei Änderungen, Löschung und Dublettenbereinigung erhalten. Eigenständige Strecken am selben Standort zulassen.
- **NFR-C07-03** Koordinaten, Land und geografische Beziehungen vor Veröffentlichung oder Import prüfen.
- **NFR-C07-04** Herkunft, Versionsgeschichte und Moderationsverantwortung so erhalten, dass befugte Personen relevante Änderungen nachvollziehen können.
- **NFR-C07-05** Migrationen und Integritätsbedingungen mit repräsentativen Daten prüfen, Verstöße erkennen und einen konsistenten Stand wiederherstellen.
- **NFR-C07-06** Dubletten nur nach fachlicher Bestätigung zusammenführen. Daten, Beziehungen, Nachvollziehbarkeit und Verweis auf die verbleibende Strecke erhalten.
- **NFR-C07-07** WGS 84 (EPSG:4326), eine Koordinatenauflösung von mindestens sechs Nachkommastellen und Ländercodes nach ISO 3166-1 Alpha-2 verwenden.
- **NFR-C07-08** Unbekannte und unbestätigte Angaben unterscheiden, Korrekturen ermöglichen und eine Schließung niemals allein aus dem Alter des Datensatzes ableiten.
- **NFR-C07-09** Wiederhergestellte Attributwerte als neue Revision erfassen, Historie vor Manipulation schützen und rechtlich erforderliche Löschung oder Anonymisierung ermöglichen.

## 8.8 Gebrauchstauglichkeit

- **NFR-C08-01** Navigation, Orientierung und Streckeninformationen in Liste, Karte und Detailansichten verständlich gestalten.
- **NFR-C08-02** Aktive Suchkriterien, Treffer und eine hilfreiche Rückmeldung bei leeren Ergebnissen anzeigen. Filter zurücksetzen können.
- **NFR-C08-03** Eingaben beschriften, Fortschritt und Ergebnis anzeigen, Korrekturen erklären und vor versehentlich destruktiven Aktionen schützen.
- **NFR-C08-04** Mobile und Desktop-Aufgaben mit kontextbezogener Hilfe unterstützen. In der Moderation Änderungen vergleichbar und sensible Aktionen erkennbar machen.
- **NFR-C08-05** Repräsentative Aufgaben anhand der freigegebenen Erfolgsziele prüfen, darunter mindestens 95 % selbstständig erledigte öffentliche Aufgaben und 90 % Beitragsaufgaben.

## 8.9 Barrierefreiheit

- **NFR-C09-01** In unterstützten Abläufen WCAG 2.2 AA erfüllen, mit semantischer Struktur, zugänglichen Namen und sinnvoller Lesereihenfolge.
- **NFR-C09-02** Inhalte und Bedienung bei Zoom und Umbruch erhalten. Kontraste, farbunabhängige Hinweise und zugängliche Zeigerziele prüfen.
- **NFR-C09-03** Kernabläufe mit Tastatur und Screenreader ermöglichen, mit sichtbarem, vorhersehbarem Fokus und wahrnehmbaren Zustandsänderungen.
- **NFR-C09-04** Verständliche Sprache, zugängliche Authentifizierung und Alternativen zu unnötigen kognitiven Anforderungen anbieten.
- **NFR-C09-05** Strecken- und Geoinformationen über eine zugängliche Alternative zur Karte bereitstellen, auch bei unzugänglichen Drittkomponenten.
- **NFR-C09-06** Vollständige Aufgaben zusätzlich zu automatisierten Tests mit assistiven Technologien manuell prüfen und verbleibende Barrieren dokumentieren.
- **NFR-C09-07** Anwendbare Bestimmungen der EN 301 549 und Empfehlungen der ISO 9241-171 bei der Abnahme berücksichtigen. Machbare AAA-Verbesserungen über das verbindliche WCAG-AA-Niveau hinaus anstreben.
- **NFR-C09-08** Farbunabhängige Hinweise bereitstellen und, soweit anwendbar, mindestens 4,5:1 Kontrast für normalen Text sowie 3:1 für große Schrift und relevante Bedienelemente prüfen.

## 8.10 Gestaltungskonsistenz

- **NFR-C10-01** Komponenten, Farbrollen und Schriftskalen von Material Design 3 über unterstützte Ansichten und Designs hinweg konsistent verwenden.
- **NFR-C10-02** Layout, Abstände, Formen, Symbole und Bewegung über Ansichtsgrößen hinweg konsistent gestalten und Zugänglichkeitspräferenzen beachten.
- **NFR-C10-03** Komponentenzustände erkennbar machen und freigegebenes Branding sowie konsistente Begriffe in beiden Sprachen verwenden.
- **NFR-C10-04** Gemeinsame Muster dokumentieren und repräsentative Ansichten, Zustände und Designs gegen die Gestaltungsrichtlinien prüfen.
- **NFR-C10-05** Helles, dunkles und systemabhängiges Design mit manueller Auswahl unterstützen und den Aufgabenkontext beim Wechsel erhalten.

## 8.11 Kompatibilität

- **NFR-C11-01** Die freigegebene fortlaufend aktualisierte Browsermatrix über die unterstützten Engines einschließlich Firefox ESR veröffentlichen und prüfen.
- **NFR-C11-02** Kernfunktionen auf unterstützten Betriebssystemen, Bildschirmgrößen, Eingabearten und Zoomstufen bedienbar halten.
- **NFR-C11-03** Bei fehlenden optionalen APIs, Speicherung, Drittdiensten oder stabiler Verbindung die unabhängigen Funktionen erhalten.
- **NFR-C11-04** Bestehende Daten, Links und repräsentative Abläufe nach Browser- oder Anwendungsänderungen prüfen.
- **NFR-C11-05** Chrome, Edge, Firefox, Safari, Samsung Internet, Opera und Brave gemäß freigegebener Versionsstrategie sowie alle unterstützten Firefox-ESR-Versionen prüfen.

## 8.12 Internationalisierung

- **NFR-C12-01** Vollständige englische und deutsche Oberflächen bereitstellen. Englisch ist maßgeblich. Übersetzbare Ressourcen trennen und weitere Sprachen ermöglichen.
- **NFR-C12-02** Explizite Sprachwahl beachten, Präferenzen erhalten und bei fehlenden Übersetzungen einen definierten Rückfall vorsehen.
- **NFR-C12-03** Datum, Uhrzeit, Zahlen und Einheiten lokalgerecht darstellen und eindeutige zugrunde liegende Werte erhalten.
- **NFR-C12-04** Landesspezifische Adressen, Unicode-Namen, unterschiedliche Textlängen und relevante Schreibrichtungen unterstützen.
- **NFR-C12-05** Sprachneutrale Kennungen und Datenwerte verwenden und Suche sowie Sortierung lokalgerecht und vorhersehbar gestalten.
- **NFR-C12-06** Übersetzungen synchron halten und beide Sprachen einschließlich Rückfall, Drittinhaltsgrenzen und regionalen Formaten prüfen.

## 8.13 Interoperabilität

- **NFR-C13-01** Freigegebene Austauschschnittstellen einschließlich Kompatibilität, Validierung und Fehlerverhalten dokumentieren und versionieren. Öffentliche APIs bedürfen eigener Freigabe.
- **NFR-C13-02** Dokumentierte maschinenlesbare Formate, stabile Kennungen und eindeutige geografische Koordinatenkonventionen verwenden.
- **NFR-C13-03** Importe validieren und vollständige autorisierte Exporte mit dokumentierter Feldbedeutung, Kodierung und Lizenz ermöglichen.
- **NFR-C13-04** Anbieterspezifische Verarbeitung trennen, Herkunft und Namensnennung nachweisen und wiederholte oder widersprüchliche Aktualisierungen sicher abgleichen.
- **NFR-C13-05** Berechtigungsgrenzen für Integrationen durchsetzen, Anbieterausfälle eingrenzen und Bedingungen für einen Anbieterwechsel dokumentieren.
- **NFR-C13-06** Repräsentativen Austausch einschließlich ungültiger Eingaben, Hin- und Rückübertragung, Ausfällen und unberechtigten Zugriffen prüfen.

## 8.14 Wartbarkeit

- **NFR-C14-01** Zusammengehörige Funktionen bündeln und Schnittstellen offenlegen, sodass übliche Änderungen lokal möglich und prüfbar sind.
- **NFR-C14-02** Erforderliche Abhängigkeiten und Umgebungskonfiguration dokumentieren und reproduzierbare Installation ohne eingebettete Geheimnisse prüfen.
- **NFR-C14-03** Releases und wesentliche Änderungen auf Versionsverwaltung, Prüfung und Projektentscheidungen zurückführen. Bedeutende Architekturentscheidungen in ADRs festhalten.
- **NFR-C14-04** Entwicklungs- und Betriebsanleitungen so pflegen, dass andere Mitwirkende die Anwendung reproduzieren, testen und warten können.
- **NFR-C14-05** Wesentliche technische Schulden nachverfolgen und Korrekturen sowie Migrationen gegen bekannte Regressionen und vorhandene Daten prüfen.
- **NFR-C14-06** Entscheidungen, Verantwortung und Prüfnachweise außerhalb einzelner Chats sichern, damit die Wartung nach einer Übergabe fortgesetzt werden kann.

## 8.15 Testbarkeit

- **NFR-C15-01** Jeder verbindlichen Anforderung ein reproduzierbares Prüfverfahren, ein erwartetes Ergebnis und einen risikogerechten Umfang zuordnen.
- **NFR-C15-02** Fachregeln, Dienstgrenzen und vollständige Kernaufgaben auf geeigneter Ebene testen. Nach relevanten Änderungen Regressionen prüfen.
- **NFR-C15-03** Erlaubte und verweigerte Zugriffe, Datenschutzvoreinstellungen, Einwilligung und Widerruf mit isolierten Testidentitäten prüfen.
- **NFR-C15-04** Repräsentative Last-, Teilausfall- und Wiederherstellungsszenarien reproduzieren und an den vereinbarten Zielen messen.
- **NFR-C15-05** Repräsentative barrierefreie und zweisprachige Abläufe auf unterstützten Geräten und über externe Schnittstellen prüfen.
- **NFR-C15-06** Wiederholbare Tests mit kontrollierten Abhängigkeiten und synthetischen oder angemessen anonymisierten Daten in isolierten Umgebungen durchführen.
- **NFR-C15-07** Anforderungen, Testergebnisse, Ausnahmen und Releaseentscheidungen verknüpfen. Ungeprüftes kennzeichnen und Releases bei verfehlten verbindlichen Freigabekriterien sperren.

## 8.16 Portabilität

- **NFR-C16-01** Weboberfläche und Fachlogik durch Kapselung von Anbieterabhängigkeiten portierbar halten und unvermeidbare Bindungen dokumentieren.
- **NFR-C16-02** Befugte Migration von Strecken-, Konto- und Geodaten mit stabilen Identitäten, Rechten, Herkunft und dokumentierten Exportgrenzen ermöglichen.
- **NFR-C16-03** Neuaufbau und Übertragung von Hosting, DNS, Repository und Dokumentation aus unabhängig zugänglichen Unterlagen ermöglichen.
- **NFR-C16-04** Einen verhältnismäßigen Ausstiegsplan mit Anbieterbeschränkungen, Migrationsprüfung und Rückkehrmöglichkeit pflegen und testen.

## 8.17 Beobachtbarkeit

- **NFR-C17-01** Diagnose- und Auditereignisse so erfassen, dass Fehler und privilegierte Änderungen nachvollziehbar sind. Personenbezogene Daten minimieren und Geheimnisse ausschließen.
- **NFR-C17-02** Öffentliche Verfügbarkeit, Performance und Erfolg gültiger Operationen an ihren Zielen messen und ausgeschöpfte Fehlerbudgets nachverfolgen.
- **NFR-C17-03** Infrastruktur, Abhängigkeiten, Anbieterausfälle, Kontingente und Kostenrisiken in einem dem Betrieb angemessenen Umfang überwachen.
- **NFR-C17-04** Betriebsdiagnose unabhängig von optionaler Analytics-Einwilligung halten. Datenschutz und Kosten vor Aktivierung von Tracing oder Real User Monitoring prüfen.
- **NFR-C17-05** Handlungsrelevante Warnungen nach Schweregrad zustellen und Vorfälle, Auswirkungen, Abhilfe und erforderliche Kommunikation dokumentieren.
- **NFR-C17-06** Zugriff und Aufbewahrung von Telemetrie begrenzen und Überwachung sowie Warnzustellung bei repräsentativen Ausfällen prüfen.

## 8.18 Notfallwiederherstellung

- **NFR-C18-01** Wiederherstellbare Bestände nach Auswirkungen priorisieren und plausible Schadensfälle, Zuständigkeiten und Abhängigkeiten dokumentieren.
- **NFR-C18-02** Streckendaten binnen 4 h mit höchstens 24 h Datenrückstand, öffentliche Oberfläche binnen 2 h auf dem letzten freigegebenen Release und Konten sowie Rollen binnen 8 h mit höchstens 24 h Rückstand wiederherstellen. Für weitere Bestände gilt die freigegebene Wiederherstellungstabelle.
- **NFR-C18-03** Unabhängige geschützte Sicherungen im Takt der jeweiligen Wiederherstellungsziele erstellen. Ausfälle und Aufbewahrung verfolgen. Kostenpflichtige Wiederherstellungsfunktionen durch die Projektleitung freigeben lassen.
- **NFR-C18-04** Konten, administrative Zugänge, Repository, Bereitstellung, DNS und Dokumentation ohne unfreigegebene Änderungen an Identitäten, Rechten oder Konfiguration wiederherstellen.
- **NFR-C18-05** Vertraulichkeit und Integrität von Sicherungen schützen, Wiederherstellungsrechte begrenzen und Löschpflichten nach Wiederherstellung beachten.
- **NFR-C18-06** Wiederherstellung isoliert auf Zeit, Datenstand, Integrität und Rechte prüfen. Ergebnisse dokumentieren und wesentliche Vorfälle kommunizieren.

## 8.19 Kosteneffizienz

- **NFR-C19-01** Kostenlose Tarife bevorzugen und 0 € zusätzliche Infrastrukturkosten anstreben. Bestehende Kosten getrennt ausweisen. Neue Ausgaben und Abrechnungsänderungen ausdrücklich durch die Projektleitung freigeben lassen.
- **NFR-C19-02** Vor Firebase-Tarifänderungen aktuelle Kontingente, Kostenrisiken, Alternativen und Freigabe der Projektleitung prüfen.
- **NFR-C19-03** Kosten je Verzeichnis- und Kartenablauf abschätzen. Lesezugriffe auf relevante Gebiete beschränken, aktuelle Daten wiederverwenden und kostenrelevante Kartenressourcen bedarfsgerecht laden.
- **NFR-C19-04** Kosten für Authentifizierung, Rechenleistung, Speicher, Überwachung, Sicherung, Analytics, Integrationen und Tests vor Aktivierung oder Ausbau abschätzen.
- **NFR-C19-05** Abrechnung und Kontingente überwachen, Warnungen von durchsetzbaren Grenzen unterscheiden und bei Missbrauch oder Erschöpfung kontrolliert einschränken.
- **NFR-C19-06** Nutzung, Stück- und Gesamtkosten am tatsächlichen Bedarf prüfen und Wachstum vor Freigabe weiterer Kapazität modellieren.
- **NFR-C19-07** Monetarisierung als eigene Produktentscheidung behandeln und die Freigabe kostenpflichtiger Dienste und tatsächlicher Ausgaben nachweisen.
- **NFR-C19-08** Bei einem im Budget nicht erreichbaren verbindlichen Qualitätsziel den Finanzierungskonflikt dokumentieren. Über zusätzliche Finanzierung oder eine Anpassung entscheidet die Projektleitung.

## 8.20 Nachhaltigkeit

- **NFR-C20-01** Die Anwendung muss ressourceneffizient entwickelt und betrieben werden.
- **NFR-C20-02** Unnötige Rechenoperationen, Datentransfers und Speicherbelegungen müssen vermieden werden.
- **NFR-C20-03** Die Anwendung soll die langfristige Nutzung vorhandener Endgeräte innerhalb der freigegebenen Kompatibilitäts- und Sicherheitsanforderungen unterstützen.
- **NFR-C20-04** Ökologische Auswirkungen sollen bei wesentlichen Architektur- und Infrastrukturentscheidungen berücksichtigt werden, soweit belastbare Informationen verfügbar sind.
- **NFR-C20-05** Öffentliche Nachhaltigkeitsaussagen müssen nachvollziehbar und belegbar sein.

## 8.21 Rechtliche Anforderungen

- **NFR-C21-01** trackdb muss die jeweils anwendbaren gesetzlichen Bestimmungen erfüllen.
- **NFR-C21-02** Gesetzlich erforderliche Anbieterinformationen, Datenschutzhinweise und weitere Pflichtinformationen müssen leicht zugänglich sein.
- **NFR-C21-03** Die Verarbeitung personenbezogener Daten muss den freigegebenen Privacy-Anforderungen und den anwendbaren Datenschutzbestimmungen entsprechen.
- **NFR-C21-04** Die freigegebenen Lizenzbestimmungen des Projekts müssen eingehalten werden.
- **NFR-C21-05** Rechte Dritter, insbesondere Urheberrechte, Markenrechte und Datenbankrechte, müssen berücksichtigt werden.
- **NFR-C21-06** Externe Dienste, Softwarekomponenten und Datenquellen dürfen nur im Rahmen ihrer anwendbaren Lizenz- und Nutzungsbedingungen verwendet werden.
- **NFR-C21-07** Für rechtswidrige Inhalte und Rechtsverletzungen müssen angemessene Melde- und Bearbeitungsverfahren entsprechend den gesetzlichen Verpflichtungen vorgesehen werden.
- **NFR-C21-08** Gesetzliche Barrierefreiheitsanforderungen müssen unabhängig von den darüber hinausgehenden freigegebenen Accessibility-Anforderungen erfüllt werden.
- **NFR-C21-09** Vor der geografischen Expansion oder wesentlichen funktionalen Erweiterungen müssen zusätzliche rechtliche Anforderungen geprüft werden.
- **NFR-C21-10** Relevante Änderungen der Rechtslage müssen berücksichtigt und erforderliche Anpassungen nachvollziehbar dokumentiert werden.

Referenzrahmen: DSGVO, BDSG, TDDDG, DDG, DSA, UrhG, BFSG/BFSGV und EAA. Die Anwendbarkeit richtet sich nach Funktionsumfang, Betriebsmodell und Tätigkeitsgebiet. Anwendungsquellcode: AGPL-3.0-only. Datenbank, Dokumentation, redaktionelle Inhalte und eigene Grafiken/Symbole: CC BY-NC-SA 4.0. Projektname und Logo: alle Rechte vorbehalten. Impressum, Datenschutzerklärung, Nutzungsbedingungen, Moderationsrichtlinien und Lizenzhinweise werden gesondert ausgearbeitet. Eine formale Zertifizierung oder eigenständige Compliance-Organisation wird nicht vorausgesetzt.
