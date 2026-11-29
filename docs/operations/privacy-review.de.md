# Datenschutzprüfung

[English (maßgeblich)](privacy-review.md)

Diese historische Prüfung bewahrt Beobachtungen aus der Release-Phase, Entscheidungen des Verantwortlichen und das damals dokumentierte Betriebsverfahren. Prüfe vor einem Release die aktuellen Abläufe und Anbieterbedingungen. Das vollständige Datenschutzkonzept ist offen.

Phase 5, Schritt 4. Geprüft am 28. November 2026 anhand des Anwendungsquellcodes, der lokalen Firebase-Emulatoren und einer neuen WebKit-Sitzung. Einstellungen der Produktionsanbieter, Protokolle und Verträge erfordern eine gesonderte Prüfung.

## Datenflüsse

| Funktion | Daten und Empfänger |
| --- | --- |
| Hosting und Verzeichnis | Firebase Hosting stellt die Produktionswebsite bereit. Das Verzeichnis lädt das Firebase Web SDK von `www.gstatic.com` und liest veröffentlichte Strecken aus Firestore. Suche und Filter laufen im Browser. Schriften und Vorlagen werden mit der Website ausgeliefert. |
| Öffentliche Streckendatensätze | Firestore macht veröffentlichte Dokumente öffentlich lesbar. Sie können eine Organisation oder Einzelperson als Kontakt, eine E-Mail-Adresse, eine Straßenanschrift, einen Plus Code und externe Profile enthalten. Das Verzeichnis zeigt diese Angaben öffentlich an. Website- und Social-Media-Links werden ohne eingebettete Widgets als gewöhnliche Links angezeigt. |
| Anmeldung | Firebase Authentication verarbeitet E-Mail und Passwort, das Zurücksetzen des Passworts und die optionale Google-Anmeldung. Das Google-Anmelde-Pop-up öffnet sich nach Auswahl. Die ursprüngliche Zusammenfassung nannte die Standardpersistenz. Der Abschnitt zur Anmeldespeicherung unten dokumentiert die genehmigte und im eingecheckten Quellcode konfigurierte Sitzungspersistenz. Laut Firebase verarbeitet Authentication Daten in den Vereinigten Staaten. |
| Beiträge und Meldungen | Vorschläge speichern die Konto-UID der einreichenden Person, den Zeitstempel, den Status und die vorgeschlagenen Streckendaten. Die einreichende Person und die Moderation können den Vorschlag lesen. Inhaberschaftsdatensätze verknüpfen Strecken mit Benutzer-UIDs und sind für die Kontoinhaber, Administration und Moderation sichtbar. Meldungen speichern Strecken-ID, Grund, Zeitstempel, Status und optionalen Freitext. Das Meldedokument enthält keine UID der meldenden Person. Die Moderation kann Meldungen lesen. |
| Karten und Standort | Die Live-Website lädt die Google Maps JavaScript API auf `https://trackdb.org` nach Auswahl von **Load map**. **Unload map** lädt die Seite ohne SDK neu und löscht die Auswahl und Position der aktuellen Seite. Die Entwicklervorschau lädt mit einem Demoschlüssel im Sitzungsspeicher des Tabs sofort. Die Browser-Geolokalisierung beginnt nach **Show my location** und erfordert eine eigene Browserberechtigung. Die App hält Koordinaten im Seitenspeicher und berechnet Entfernungen und Radiustreffer im Browser. Sie übergibt dem Google Maps SDK die Position oder daraus ermittelte Kartengrenzen, damit das Gebiet angezeigt wird. Kartenanfragen können daher das betrachtete Gebiet offenlegen. Die App schreibt Besucherkoordinaten nicht in Firestore. |

Bei der lokalen WebKit-Prüfung wurde `www.gstatic.com` im Verzeichnis und auf der Seite zum Anlegen einer Strecke vor Anmeldung beobachtet, im Verzeichnis zusätzlich der lokale Firestore-Emulator. Hilfe und Karte ohne Demoschlüssel luden ausschließlich vom lokalen Hosting-Ursprung. Die Quellcodeprüfung fand weder eine Analytics-Integration noch eingebettete Social-Media-Widgets.

## Aufbewahrung und Löschanfragen

Der Verantwortliche nimmt Anfragen zur Konto- und Datenlöschung per E-Mail entgegen. trackdb erledigt die von ihm kontrollierten Löschschritte innerhalb von 90 Tagen nach Eingang und bei Bedarf früher. Google nennt ab Einleitung der Löschung bis zu 180 Tage für die Entfernung von Firebase-Authentication-Daten aus seinen Systemen. Die erste Antwortfrist nach der DSGVO beträgt in der Regel einen Monat. Es gibt keinen festen Aufbewahrungsplan. Bewahre Konten, Inhaberschaftsdatensätze, Vorschläge, Meldungen und Support-E-Mails nur nach Erforderlichkeit auf.

### Manuelles Löschverfahren

1. Der Verantwortliche hält den Eingang der E-Mail und den gewünschten Löschumfang fest. Prüfe bei begründeten Zweifeln die Identität anhand der dafür erforderlichen Informationen. Informiere die anfragende Person innerhalb eines Monats über die Maßnahmen oder begründe eine zulässige Fristverlängerung innerhalb dieses Monats.
2. Wähle in der Firebase Console das vorgesehene Projekt. Suche unter **Authentication → Users** per E-Mail nach dem Konto und notiere seine UID vorübergehend für die Firestore-Abfrage. Prüfe bei einer Kontolöschung den passenden Eintrag, bevor du im Zeilenmenü **Delete account** auswählst. Halte die UID vor, bis die zugehörigen Daten geprüft sind.
3. Öffne **Firestore Database → Data → Query builder** und prüfe die unten aufgeführten Stellen. Verwende **Add to query** für jeden einschlägigen Gleichheitsfilter. Prüfe einzelne Ergebnisse und rechtmäßige Aufbewahrungspflichten vor einer Änderung. Öffne in **Panel view** ein passendes Dokument und wähle im Detailmenü **Delete document** oder bearbeite nur die betroffenen Felder.
4. Prüfe zugehörige Support-Nachrichten, einschließlich Anhängen und bekannter Kopien in E-Mail oder WhatsApp, sofern für den Fall verwendet. Kontrolliere die Änderungen im Live-System und antworte per E-Mail, welche Daten gelöscht wurden und welche aufzubewahren sind. Bewahre nur den Mindestnachweis über die Bearbeitung auf.

| Stelle | Zu prüfen |
| --- | --- |
| `trackOwnership` | Filtere `ownerUid` nach der Konto-UID. Entziehe die betroffenen Bearbeitungsrechte oder übertrage sie, wenn eine neue zuständige Person gesondert autorisiert wurde. |
| `trackSubmissions` | Filtere `submittedBy` nach der UID. Prüfe auch `proposedTrack.MAIL` und weitere bekannte Angaben, wenn die Anfrage einen Kontakt betrifft, der den Vorschlag nicht eingereicht hat. Prüfe ausstehende und erledigte Vorschläge. |
| `tracks` | Filtere `MAIL` nach der bekannten Kontaktadresse und prüfe betroffene Strecken auf identifizierende Angaben. `tracks.UID` identifiziert eine Strecke. Wenn die Strecke gelistet bleiben kann, verwende einen geprüften Vereinskontakt und entferne nur die von der Anfrage erfassten personenbezogenen Angaben. |
| `trackReports` | Prüfe bekannte Strecke, ungefähres Datum und mit der Anfrage mitgeteilte identifizierende Angaben. Die Collection enthält keine UID der meldenden Person. Ändere nur Meldungen, die eindeutig der Anfrage zugeordnet werden können. |
| Lokale Exporte und Arbeitskopien | Prüfe Kopien auf dieselben personenbezogenen Daten. Eine Kontolöschung in Firebase lässt diese Kopien und Firestore-Dokumente bestehen. |

Nutze für die Schritte in der Konsole den [Firebase-Leitfaden zur Benutzerverwaltung](https://firebase.google.com/docs/auth/flutter/manage-users) und den [Leitfaden zur Firestore Console](https://firebase.google.com/docs/firestore/using-console). Die Löschung entfernt das Konto aus den aktiven Abläufen von trackdb. Google dokumentiert eine separate Löschfrist beim Anbieter. Ein isolierter Emulatortest prüfte die Löschung des Auth-Kontos und die separate Firestore-Bereinigung mit synthetischen Datensätzen. Unbeteiligte Strecken, Bearbeitungsrechte und Meldungen blieben erhalten.

## Rechtsgrundlagen und Anbieterbedingungen

| Zweck | Bestätigte Grundlage und Bewertung |
| --- | --- |
| Verzeichnis ausliefern und absichern | Art. 6 Abs. 1 Buchst. f DSGVO. Der Dienst muss die Browseranfrage empfangen und seine Antwort zustellen. Google dokumentiert die Verwendung von IP-Daten aus Anfragen zur Missbrauchserkennung. Öffentliches Browsen erfordert kein trackdb-Konto. Suche und Filter verbleiben im Browser. Bestätige Umfang und Erforderlichkeit etwaiger für Sicherheitszwecke gespeicherter Protokolle. |
| Konten, Bearbeitungsrechte, Vorschläge und Meldungen verwalten | Art. 6 Abs. 1 Buchst. f DSGVO. Berechtigte Interessen sind die Zuordnung von Vorschlägen zu Mitwirkenden, die Beschränkung von Änderungen auf Berechtigte und die Pflege zutreffender Streckendatensätze. Eine Kontokennung unterstützt Zugriffskontrolle und Prüfung. Kontodaten, Vorschläge und Meldungen sind durch Zugriffsregeln geschützt. Meldungen enthalten keine UID der meldenden Person. Prüfe die Erforderlichkeit jeder Angabe und halte Kontokennungen weiterhin aus veröffentlichten Streckendokumenten heraus. |
| Support-Nachrichten beantworten | Art. 6 Abs. 1 Buchst. f DSGVO. Absendende erwarten eine Antwort. Nutze Kontaktdaten und Nachrichteninhalt für dieses Anliegen und beachte die Aufbewahrungsrichtlinie. |
| Gesetzliche Datenschutzanfragen bearbeiten | Art. 6 Abs. 1 Buchst. c DSGVO im gesetzlich erforderlichen Umfang. Nutze Identifizierungsangaben nur, soweit die Anfrage dies erfordert. |
| Öffentliche Vereinskontakte veröffentlichen | Die ersten Datensätze nennen Adressen der Vereine. Prüfe vor Einordnung als Organisationsinformation, ob ein Kontakt eine natürliche Person identifiziert. Prüfe bei einer künftigen Veröffentlichung personenbezogener Kontaktdaten Rechtsgrundlage und Transparenzpflichten gesondert. |

Der Verantwortliche bestätigte die Rechtsgrundlagen für diese Zwecke am 28. November 2026. Die Datenschutzerklärung erläutert die Interessen und nennt das Widerspruchsrecht gesondert.

### Speicherung der Anmeldung im Browser

Der Verantwortliche genehmigte `browserSessionPersistence`. Mitwirkende bleiben beim Navigieren zwischen trackdb-Seiten im selben Tab angemeldet. Beim Schließen dieses Tabs wird die gespeicherte Sitzung gelöscht. Ein unabhängiger Tab benötigt eine eigene Anmeldung. Firebase Auth weicht auf den Arbeitsspeicher aus, wenn der Browser den Sitzungsspeicher blockiert. Die damaligen Beitragsabläufe verlangten während der Nutzung eine Anmeldung und boten keine gesonderte Möglichkeit, zwischen Besuchen angemeldet zu bleiben. Die Speicherdauer ist nach der Prüfung zu § 25 TDDDG auf diese Nutzung begrenzt.

Eine lokale Chromium-Prüfung bestätigte Navigation und Neuladen im selben Tab, die Trennung eines unabhängigen Tabs, die Abmeldung nach Schließen des Tabs und den Rückfall auf den Arbeitsspeicher. In WebKit bestanden die Tests für E-Mail/Passwort und simulierte Google-Anmeldung. [Firebase-Auth-Sitzungspersistenz](https://firebase.google.com/docs/auth/web/auth-state-persistence) · [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html)

## Produktionsanbieter und Integrationen

Bei der Release-Prüfung wurde `europe-west3` als produktive Firestore-Region verifiziert. Google dokumentiert Verarbeitung in den USA für Firebase Authentication und globale Infrastruktur für Firebase Hosting. Google führt Firestore und Authentication unter den Google-Cloud-Bedingungen. Für Hosting nennt Google die Google APIs Terms of Service und die Firebase Data Processing and Security Terms. Die veröffentlichten Verarbeitungsbedingungen beschreiben den EU–US Data Privacy Framework für erfasste Übermittlungen an zertifizierte Google-Gesellschaften sowie gegebenenfalls Standardvertragsklauseln. Der Standardvertrag für Google Cloud enthält das Cloud Data Processing Addendum. Laut Firebase gilt die Annahme der Bedingungen für das Google-Konto und wird in der Console verwaltet. Die Projekt-API meldet den Annahmeverlauf eines Kontos nicht. Diese Prüfung verwendet die Standard-Online-Bedingungen. Separat unterzeichnete Vereinbarungen können die anwendbaren Bedingungen ändern. [Firebase-Dienstbedingungen](https://firebase.google.com/terms) · [FAQ zur Annahme der Firebase-Bedingungen](https://firebase.google.com/support/faq/) · [Google-Cloud-Vertrag](https://cloud.google.com/terms) · [Schutzmaßnahmen für Google-Cloud-Datentransfers](https://cloud.google.com/terms/alternative-transfer-solution)

Die schreibgeschützte Projektprüfung am 28. November 2026 fand eine verknüpfte Google-Analytics-Property. Der trackdb-Release-Kandidat enthielt weder einen Analytics-SDK-Import noch Tracking-Aufrufe. Cloud Logging zeigte kein Hosting-Protokoll `webrequests` an. Der Projekteigentümer sah in der Firebase Console unter **Project settings → Integrations → Cloud Logging** keinen Hinweis auf einen aktiven Export. Zusammengenommen deuteten diese Beobachtungen darauf hin, dass der optionale Export inaktiv war. Die Aufbewahrung von IP-Daten durch den Hosting-Anbieter Google ist davon getrennt. [Protokollierung von Hosting-Anfragen](https://firebase.google.com/docs/hosting/web-request-logs-and-metrics)

Die Datenschutzerklärung nennt Gmail und WhatsApp als Anbieter für Nachrichten, die Besucher selbst initiieren. Prüfe die Bedingungen der für Support verwendeten Konten gesondert vom Firebase-Projektvertrag. [Google-Datenschutzerklärung](https://policies.google.com/privacy) · [WhatsApp-Datenschutzrichtlinie für die Europäische Region](https://www.whatsapp.com/legal/privacy-policy-eea)

## Quellenprüfung für die ersten Streckendatensätze

- **RC-Arena Bünde**. Die Vereinswebsite bestätigt die Streckenanschrift Mühlenfeldstraße 136, 32257 Bünde, und nennt `vorstand@rc-team.net` als Vereinskontakt. Beide Angaben stimmen mit dem lokalen Datensatz überein. [Kontaktseite des Vereins](https://rc-team.net/kontakt/)
- **Kaiserring**. Der Veranstaltungseintrag des Veranstalters bestätigt RC Freunde Vennebeck e.V., 32457 Porta Westfalica, die Kreuzung Lohstraße und Geschwister-Scholl-Straße sowie die Facebook-Seite des Vereins. Andy Kütemeier bestätigte seine Vertretungsbefugnis für den Verein sowie `rcfv@web.de` als korrekte Kontaktadresse. Der lokale Datensatz verwendet wie von ihm angegeben `Lohstr./Geschwister-Scholl-Str.`. [Veranstaltungseintrag](https://rccar-online.de/veranstaltung/4299/pfingsten-am-kaiserring-rc-freunde-vennebeck-ev)

Die geprüfte E-Mail-Adresse in Bünde wird als Funktionspostfach des Vereins angegeben. E-Mail-Adresse und genaue Schreibweise der Straße am Kaiserring wurden durch einen Vereinsvertreter bestätigt.

## Datenschutzerklärung für das erste Release

Die [Datenschutzerklärung](../../public/privacy.html) wurde für das erste Release mit Verzeichnis, Konten für Mitwirkende, Moderation und lokaler Entwicklerkarte vorbereitet. Die Entwurfskennzeichnung wurde im lokalen Release-Kandidaten entfernt. Gleiche die Erklärung bei Release-Prüfungen mit den tatsächlichen Anmeldeanbietern und bereitgestellten Funktionen ab.

Prüfe Art. 14 DSGVO, wenn künftig personenbezogene Streckenkontaktdaten aus Drittquellen verwendet werden.

Die Live-Karte umfasste einen [Datenschutzhinweis zur Karte](../../public/privacy.html#map-privacy) und [öffentliche Nutzungsbedingungen](../../public/map.html#map-terms). Der Hinweis beschreibt die Einwilligung für das Laden von Maps nach Art. 6 Abs. 1 Buchst. a DSGVO und § 25 Abs. 1 TDDDG, soweit für Speicherung auf dem Gerät oder Zugriff darauf eine Einwilligung erforderlich ist. Die optionale Standortfunktion verwendet eine getrennte Browserberechtigung. Ein Live-Test in Chromium bestätigte, dass Maps-Anfragen nach **Load map** begannen, **Unload map** den ungeladenen Zustand wiederherstellte und die Standortsteuerung mit simulierter Position nach **Show my location** aktiv wurde.

## Offizielle Quellen

- [DSGVO, einschließlich Art. 5, 6, 12–14, 15–22, 28 und 44–49](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [EDPB-Leitlinien zum berechtigten Interesse, Version 2](https://www.edpb.europa.eu/system/files/2026-11/edpb_guidelines_202401_legitimateinterest_v2_en.pdf)
- [Hinweise der Europäischen Kommission zu Daten juristischer Personen](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/application-gdpr_en)
- [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html)
- [Firebase-Datenschutz und Verarbeitungsorte](https://firebase.google.com/support/privacy)
- [Firebase-Bedingungen nach Dienst](https://firebase.google.com/terms)
- [Firebase-Bedingungen für Datenverarbeitung und Sicherheit](https://firebase.google.com/terms/data-processing-terms/)
- [Google Cloud Data Processing Addendum](https://cloud.google.com/terms/data-processing-addendum)
- [Google LLC im Data Privacy Framework](https://www.dataprivacyframework.gov/participant/5780-1)
- [Firebase-Authentication-Sitzungspersistenz](https://firebase.google.com/docs/auth/web/auth-state-persistence)
- [Richtlinien für die Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript/policies)
- [Google-Maps-Platform-Nutzungsbedingungen für den EWR](https://cloud.google.com/terms/maps-platform/eea)
