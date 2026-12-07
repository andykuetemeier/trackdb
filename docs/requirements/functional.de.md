# Funktionale Anforderungen

[English (maßgeblich)](functional.md)

| Status | Version | Zuletzt aktualisiert | Sprache |
| --- | --- | --- | --- |
| Angenommen | 2.0 | 2026-11-30 | Deutsch (de) |

Diese Spezifikation konsolidiert alle 233 funktionalen Anforderungen des freigegebenen Gesprächs „04 · Requirements“. Die 16 Funktionsbereiche wurden in §7.4–7.19 einzeln freigegeben, die acht Präzisierungen in §7.20 und die Konsolidierung in §7.21. Seitenangaben beziehen sich auf das Projektarchiv des Gesprächs. Die anschließende Bestätigung zur Umkreisliste wendet den Standardstatusfilter bereits beim Erstaufruf an.

Die Anforderungen und diese konsolidierte Fassung sind angenommen. Die Abnahmeszenarien beschreiben die spätere Überprüfung der Umsetzung. Der einzelne Implementierungsstand ist für die aktuelle Version noch nicht verifiziert. Historische Issues verweisen auf ihren ursprünglichen Umfang. Abhängigkeiten beschreiben fachliche Beziehungen, die bei gemeinsam genutzten Regeln wechselseitig sein können. Sie legen keine Implementierungsreihenfolge fest.

Das Rennstreckenverzeichnis und seine Verwaltungs- und Informationsfunktionen bilden den Kern. [Externe Integrationen](#externe-integrationen) und das [soziale Netzwerk](#soziales-netzwerk) sind spätere Erweiterungen mit gesonderter Implementierungsfreigabe. [Entscheidungsregister](../decisions/decision-register.de.md)

Material Design 3 bleibt als eigene Designanforderung verbindlich. [Designrichtlinien](../design/guidelines.de.md)

## Funktionsbereiche

- [Benutzerrollen](#benutzerrollen) (FR-0001–FR-0009)
- [Rennstreckenverzeichnis](#rennstreckenverzeichnis) (FR-0010–FR-0019)
- [Rennstreckeninformationen](#rennstreckeninformationen) (FR-0020–FR-0029)
- [Suche und Filterung](#suche-und-filterung) (FR-0030–FR-0039)
- [Karte und Standort](#karte-und-standort) (FR-0040–FR-0050)
- [Benutzerkonten](#benutzerkonten) (FR-0051–FR-0062)
- [Rennstreckenanlage](#rennstreckenanlage) (FR-0063–FR-0074)
- [Rennstreckenbearbeitung](#rennstreckenbearbeitung) (FR-0075–FR-0086)
- [Streckeninhaberschaft](#streckeninhaberschaft) (FR-0087–FR-0100)
- [Meldesystem](#meldesystem) (FR-0101–FR-0112)
- [Moderation](#moderation) (FR-0113–FR-0129)
- [Administration](#administration) (FR-0130–FR-0147)
- [Internationalisierung](#internationalisierung) (FR-0148–FR-0165)
- [Hilfe und Informationen](#hilfe-und-informationen) (FR-0166–FR-0183)
- [Externe Integrationen](#externe-integrationen) (FR-0184–FR-0200)
- [Soziales Netzwerk](#soziales-netzwerk) (FR-0201–FR-0233)

## Benutzerrollen

Abschnitt 7.4. Freigabe auf Seite 13.

<a id="fr-0001"></a>
### FR-0001 · Gast

**Status** Angenommen  
**Beteiligte** Gast  
**Voraussetzungen** Nutze für die Zugriffsprüfung die jeweilige Rolle oder den abgemeldeten Zustand.

**Beschreibung und funktionale Regeln**

Nicht angemeldete Personen können trackdb ohne Benutzerkonto verwenden.

Berechtigungen:

Rennstreckenverzeichnis aufrufen.

Rennstreckeninformationen einsehen.

Rennstrecken suchen und filtern.

Interaktive Karte verwenden.

Standortbestimmung und Umkreissuche verwenden.

Hilfe und allgemeine Projektinformationen aufrufen.

Für den öffentlichen Informationszugang ist keine Registrierung erforderlich.

**Abnahmekriterium** Öffne abgemeldet eine öffentliche Strecke und die Hilfe. Nutze Filter, Umkreissuche und Karte ohne Anmeldeaufforderung.

**Abhängigkeiten** [FR-0010](#fr-0010), [FR-0030](#fr-0030), [FR-0031](#fr-0031), [FR-0040](#fr-0040), [FR-0166](#fr-0166)  
**Zugehörige Entscheidungen** [DEC-0003](../decisions/decision-register.de.md#dec-0003)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0002"></a>
### FR-0002 · Registriertes Konto

**Status** Angenommen  
**Beteiligte** Registriertes Konto  
**Voraussetzungen** Nutze für die Zugriffsprüfung die jeweilige Rolle oder den abgemeldeten Zustand.

**Beschreibung und funktionale Regeln**

Registrierte und angemeldete Personen verfügen zusätzlich zu den öffentlichen Funktionen über folgende Berechtigungen:

Neue Rennstrecken zur Veröffentlichung einreichen.

Fehlerhafte, doppelte oder geschlossene Rennstrecken melden.

Bearbeitungsrechte für bestehende Rennstrecken beantragen.

Den Status eigener Rennstreckeneinreichungen einsehen.

Die Registrierung allein berechtigt nicht zur Bearbeitung bestehender Rennstreckendatensätze.

**Abnahmekriterium** Melde dich mit einem verifizierten Konto ohne zugewiesene Strecke an. Die genannten Beiträge sind möglich, die Bearbeitung eines bestehenden Eintrags wird abgewiesen.

**Abhängigkeiten** [FR-0001](#fr-0001), [FR-0051](#fr-0051), [FR-0053](#fr-0053)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0003"></a>
### FR-0003 · Streckenverantwortliche

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche  
**Voraussetzungen** Nutze für die Zugriffsprüfung die jeweilige Rolle oder den abgemeldeten Zustand.

**Beschreibung und funktionale Regeln**

Streckenverantwortliche sind registrierte Personen mit zugewiesenen Bearbeitungsrechten für bestimmte Rennstreckendatensätze.

Sie verfügen zusätzlich über folgende Berechtigungen:

Zugewiesene Rennstrecken verwalten.

Änderungen an zugewiesenen Rennstreckendatensätzen einreichen.

Die Eigentümerschaft bezieht sich ausschließlich auf die Verwaltung des Datensatzes innerhalb von trackdb. Sie begründet keine rechtliche Eigentümerschaft an der tatsächlichen Rennstrecke.

**Abnahmekriterium** Weise einem Konto nur Strecke A zu. Es kann Änderungen für A einreichen, aber weder B bearbeiten noch die Änderung direkt veröffentlichen.

**Abhängigkeiten** [FR-0002](#fr-0002), [FR-0007](#fr-0007), [FR-0075](#fr-0075), [FR-0080](#fr-0080)  
**Zugehörige Entscheidungen** [DEC-0026](../decisions/decision-register.de.md#dec-0026)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0004"></a>
### FR-0004 · Moderation

**Status** Angenommen  
**Beteiligte** Moderation  
**Voraussetzungen** Nutze für die Zugriffsprüfung die jeweilige Rolle oder den abgemeldeten Zustand.

**Beschreibung und funktionale Regeln**

Die Moderation ist für die Qualität und Richtigkeit der veröffentlichten Rennstreckendaten verantwortlich.

Berechtigungen:

Neue Rennstreckeneinreichungen prüfen.

Neue Rennstrecken freigeben oder ablehnen.

Eingereichte Änderungen prüfen, freigeben oder ablehnen.

Veröffentlichte Rennstreckendaten korrigieren.

Meldungen prüfen und bearbeiten.

**Abnahmekriterium** Die Moderation kann beide Einreichungsarten prüfen, einen veröffentlichten Datensatz korrigieren und eine Meldung bearbeiten. Die Interessenkonfliktregeln greifen.

**Abhängigkeiten** [FR-0008](#fr-0008), [FR-0009](#fr-0009)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0005"></a>
### FR-0005 · Administration

**Status** Angenommen  
**Beteiligte** Administration  
**Voraussetzungen** Nutze für die Zugriffsprüfung die jeweilige Rolle oder den abgemeldeten Zustand.

**Beschreibung und funktionale Regeln**

Die Administration ist für die Verwaltung der Zugriffsund Bearbeitungsrechte verantwortlich.

Berechtigungen:

Bearbeitungsrechte für Rennstrecken vergeben.

Bearbeitungsrechte übertragen.

Bearbeitungsrechte entziehen.

Anträge auf Bearbeitungsrechte prüfen und entscheiden.

Die Administration verfügt nicht automatisch über Moderationsrechte. Einer Person können jedoch beide Rollen zugewiesen werden.

**Abnahmekriterium** Weise nur Administrationsrechte zu. Rechteanträge sind bearbeitbar, Moderationsentscheidungen werden abgewiesen. Weise zusätzlich Moderationsrechte zu und prüfe beide Bereiche.

**Abhängigkeiten** [FR-0008](#fr-0008), [FR-0009](#fr-0009)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0006"></a>
### FR-0006 · Rollenzuweisung

**Status** Angenommen  
**Beteiligte** Administration und zugewiesenes Konto  
**Voraussetzungen** Nutze für die Zugriffsprüfung die jeweilige Rolle oder den abgemeldeten Zustand.

**Beschreibung und funktionale Regeln**

Einem Benutzerkonto können mehrere Rollen und streckenbezogene Berechtigungen gleichzeitig zugewiesen werden.

**Abnahmekriterium** Weise einem Konto Moderation, Administration und Rechte an einer Strecke zu. Die jeweils berechtigten Aktionen bleiben verfügbar.

**Abhängigkeiten** [FR-0007](#fr-0007), [FR-0008](#fr-0008)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0007"></a>
### FR-0007 · Streckenspezifische Berechtigung

**Status** Angenommen  
**Beteiligte** Administration und Streckenverantwortliche  
**Voraussetzungen** Nutze für die Zugriffsprüfung die jeweilige Rolle oder den abgemeldeten Zustand.

**Beschreibung und funktionale Regeln**

Bearbeitungsrechte werden für einzelne Rennstreckendatensätze vergeben. Eine Person kann mehrere Rennstrecken verwalten.

**Abnahmekriterium** Weise einem Konto zwei Strecken und einem zweiten eine davon zu. Beide können Änderungen für die gemeinsame Strecke einreichen, nur das erste für die andere.

**Abhängigkeiten** [FR-0002](#fr-0002), [FR-0009](#fr-0009)  
**Zugehörige Entscheidungen** [DEC-0026](../decisions/decision-register.de.md#dec-0026)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0008"></a>
### FR-0008 · Trennung der Zuständigkeiten

**Status** Angenommen  
**Beteiligte** Moderation und Administration  
**Voraussetzungen** Nutze für die Zugriffsprüfung die jeweilige Rolle oder den abgemeldeten Zustand.

**Beschreibung und funktionale Regeln**

Moderation und Administration sind voneinander unabhängige Rollen mit unterschiedlichen Verantwortungsbereichen.

**Abnahmekriterium** Prüfe auch per direkter Anfrage, dass Konten mit nur einer Rolle keine exklusiven Aktionen der jeweils anderen Rolle ausführen können.

**Abhängigkeiten** [FR-0009](#fr-0009)  
**Zugehörige Entscheidungen** [DEC-0028](../decisions/decision-register.de.md#dec-0028)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0009"></a>
### FR-0009 · Durchsetzung von Berechtigungen

**Status** Angenommen  
**Beteiligte** Aufrufende geschützter Funktionen und Backend  
**Voraussetzungen** Nutze für die Zugriffsprüfung die jeweilige Rolle oder den abgemeldeten Zustand.

**Beschreibung und funktionale Regeln**

Alle geschützten Funktionen müssen durch serverseitige Berechtigungsprüfungen abgesichert sein. Eine ausschließlich auf der Benutzeroberfläche durchgeführte Berechtigungsprüfung ist unzulässig.

**Abnahmekriterium** Sende dieselbe geschützte Anfrage mit und ohne Berechtigung. Nur die berechtigte Anfrage kann Erfolg haben und die andere ändert keinen Zustand.

**Abhängigkeiten** —  
**Zugehörige Entscheidungen** [DEC-0020](../decisions/decision-register.de.md#dec-0020)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Rennstreckenverzeichnis

Abschnitt 7.5. Freigabe auf Seite 22.

<a id="fr-0010"></a>
### FR-0010 · Öffentliches Rennstreckenverzeichnis

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

trackdb stellt ein öffentlich zugängliches, international ausgerichtetes RC-Rennstreckenverzeichnis ohne Kontopflicht bereit. Öffentlich erscheinen ausschließlich veröffentlichte Datensätze. Die Anwendung unterstützt internationale Daten von Anfang an. Die geografische Abdeckung wächst in der Reihenfolge Deutschland, Westeuropa, USA, weltweit.

**Abnahmekriterium** Lege im selben Gebiet einen veröffentlichten und einen ungeprüften Eintrag an. Ein Gast sieht nur den veröffentlichten Eintrag. Internationale Datensätze sind unabhängig von der Ausbauphase darstellbar.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0021](#fr-0021), [FR-0071](#fr-0071), [FR-0155](#fr-0155)  
**Zugehörige Entscheidungen** [DEC-0033](../decisions/decision-register.de.md#dec-0033), [DEC-0022](../decisions/decision-register.de.md#dec-0022)  
**Zugehörige Issues** [#1](https://github.com/andykuetemeier/trackdb/issues/1), [#3](https://github.com/andykuetemeier/trackdb/issues/3)  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0011"></a>
### FR-0011 · Verzeichnis als Standardansicht

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

Das Rennstreckenverzeichnis ist die Standardansicht von trackdb.org.

Beim Aufrufen der Hauptadresse wird unmittelbar das Rennstreckenverzeichnis angezeigt.

**Abnahmekriterium** Rufe die Hauptadresse in einer neuen Sitzung auf. Das Verzeichnis öffnet sich direkt.

**Abhängigkeiten** [FR-0010](#fr-0010)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als implementiert eingeschätzt.

<a id="fr-0012"></a>
### FR-0012 · Geografische Gruppierung

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

Gruppiere Rennstrecken nach Land, danach nach länderspezifischem Postleitzahlengebiet und schließlich nach Rennstrecke. Wo Postleitzahlengebiete ungeeignet sind, wird eine alternative geografische Gruppierung unterstützt.

**Abnahmekriterium** Öffne Ergebnisse aus zwei Ländern mit unterschiedlichen Systemen. Jede Strecke erscheint unter der passenden Ländergruppe und ggf. einer geografischen Ersatzgruppe.

**Abhängigkeiten** [FR-0021](#fr-0021), [FR-0155](#fr-0155), [FR-0156](#fr-0156)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als teilweise implementiert eingeschätzt.

<a id="fr-0013"></a>
### FR-0013 · Verzeichnissortierung

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

Die Rennstrecken werden innerhalb des Verzeichnisses nach folgenden Kriterien aufsteigend sortiert:

1. Land
2. Postleitzahl
3. Ortsname
4. Rennstreckenname

**Abnahmekriterium** Verwende Datensätze mit Unterschieden auf allen vier Ebenen und prüfe, dass jeweils das nächste Merkmal bei Gleichstand entscheidet.

**Abhängigkeiten** [FR-0012](#fr-0012), [FR-0021](#fr-0021)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** [#1](https://github.com/andykuetemeier/trackdb/issues/1), [#2](https://github.com/andykuetemeier/trackdb/issues/2), [#3](https://github.com/andykuetemeier/trackdb/issues/3)  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0014"></a>
### FR-0014 · Anzeige von Rennstreckeninformationen

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

Jede Strecke erhält einen eigenständigen Eintrag. Alle öffentlichen Angaben, insbesondere Name, Standort, Streckeneigenschaften, Betrieb und vorhandene Kontaktinformationen, sind direkt im Verzeichnis einsehbar. Ein optionales Auswahlfeld für den Gastzugang erfasst „Ohne Voranmeldung“, „Nach Absprache“ oder „Nur zu Gastfahrterminen“. Fehlt die Angabe, erscheint „Unbekannt“. Zeige den Gastzugang unabhängig vom Betriebsstatus an. Beim Aufruf wird nur der geografische Ausschnitt geladen.

**Abnahmekriterium** Lies alle öffentlichen Felder eines vollständigen Beispieldatensatzes direkt im Verzeichnis. Interne Metadaten erscheinen dort nicht. Prüfe in beiden veröffentlichten Sprachen alle drei Werte für den Gastzugang und die Anzeige bei fehlender Angabe in Verzeichnis und Karte, jeweils unabhängig vom Betriebsstatus.

**Abhängigkeiten** [FR-0018](#fr-0018), [FR-0020](#fr-0020), [FR-0021](#fr-0021), [FR-0022](#fr-0022), [FR-0023](#fr-0023), [FR-0024](#fr-0024), [FR-0026](#fr-0026), [FR-0027](#fr-0027)  
**Zugehörige Entscheidungen** [DEC-0024](../decisions/decision-register.de.md#dec-0024)  
**Zugehörige Issues** [#1](https://github.com/andykuetemeier/trackdb/issues/1)  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0015"></a>
### FR-0015 · Konsistente Rennstreckeninformationen

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

Die in der Verzeichnisansicht und der Kartenansicht dargestellten Rennstreckeninformationen basieren auf demselben veröffentlichten Datensatz.

Es dürfen keine widersprüchlichen Informationen zwischen beiden Ansichten entstehen.

**Abnahmekriterium** Veröffentliche eine Änderung und prüfe, dass sie in Liste und Karte zum selben Datensatz erscheint.

**Abhängigkeiten** [FR-0014](#fr-0014), [FR-0040](#fr-0040), [FR-0043](#fr-0043), [FR-0083](#fr-0083)  
**Zugehörige Entscheidungen** [DEC-0024](../decisions/decision-register.de.md#dec-0024)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als implementiert eingeschätzt.

<a id="fr-0016"></a>
### FR-0016 · Direkte Rennstreckenlinks

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

Jede veröffentlichte Rennstrecke erhält eine eindeutige, dauerhaft teilbare URL. Namens- oder Adressänderungen lassen sie unverändert. Aktive, vorübergehend geschlossene und archivierte Strecken bleiben mit dem zutreffenden Status erreichbar. Zusammengeführte Einträge leiten zum maßgeblichen Datensatz weiter. Entfernte und gelöschte Einträge zeigen einen allgemeinen Hinweis ohne die entfernten Informationen.

**Abnahmekriterium** Speichere einen Link und prüfe ihn nach Namens- und Adressänderung, Schließung, Zusammenführung, Entfernung und Löschung. Er zeigt den vorgesehenen Datensatz oder die Weiterleitung bzw. einen allgemeinen Hinweis ohne entfernte Informationen.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0029](#fr-0029), [FR-0122](#fr-0122), [FR-0124](#fr-0124), [FR-0139](#fr-0139)  
**Zugehörige Entscheidungen** [DEC-0023](../decisions/decision-register.de.md#dec-0023), [RC-0004](../decisions/decision-register.de.md#rc-0004)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0017"></a>
### FR-0017 · Verzeichniszustände

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

Das Rennstreckenverzeichnis unterscheidet folgende Anwendungszustände:

Daten werden geladen.

Rennstrecken sind verfügbar.

Das Verzeichnis enthält keine Rennstrecken.

Keine Rennstrecke entspricht den Suchoder Filterkriterien.

Beim Laden ist ein Fehler aufgetreten.

Der jeweilige Zustand muss für Nutzer*innen eindeutig erkennbar sein.

**Abnahmekriterium** Stelle alle fünf Zustände her und prüfe, dass jeder eindeutig erkennbar ist.

**Abhängigkeiten** [FR-0010](#fr-0010), [FR-0038](#fr-0038)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0018"></a>
### FR-0018 · Standortbezogenes Verzeichnis

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

Beim ersten Aufruf bestimmt die Anwendung nach Möglichkeit den ungefähren Standort und zeigt veröffentlichte Treffer innerhalb von 100 km Luftlinie. Die Wahlradien betragen 25, 50, 100, 150, 200 und 500 km. Kilometer und Meilen stehen als Anzeigeeinheiten zur Verfügung. Die Anzeige berücksichtigt Ländergrenzen nicht und hat keine feste Höchstzahl. Standardmäßig erscheinen aktive und vorübergehend geschlossene Strecken. Dauerhaft geschlossene Strecken erscheinen in der Liste erst bei ausdrücklicher Auswahl im Statusfilter. Die geografische Gruppierung und die vollständigen öffentlichen Angaben bleiben erhalten. Radius und Ausgangspunkt sind änderbar. Der präzise Gerätestandort ist optional und erfordert Freigabe. Ohne ungefähren Standort steht eine manuelle Orts- oder Postleitzahleneingabe zur Verfügung. Außerhalb des anfänglichen Ausschnitts liegende Strecken bleiben über die Suche erreichbar.

**Abnahmekriterium** Lege mehr als 20 Strecken unterschiedlichen Status dies- und jenseits einer Grenze innerhalb von 100 km sowie eine außerhalb an. Die Standardliste zeigt alle aktiven und vorübergehend geschlossenen Treffer. Archivierte Treffer erscheinen nach ausdrücklicher Auswahl. Prüfe auch ungefähren und manuellen Standort ohne präzise Freigabe.

**Abhängigkeiten** [FR-0012](#fr-0012), [FR-0014](#fr-0014), [FR-0019](#fr-0019), [FR-0029](#fr-0029), [FR-0031](#fr-0031), [FR-0034](#fr-0034), [FR-0035](#fr-0035), [FR-0044](#fr-0044), [FR-0045](#fr-0045), [FR-0046](#fr-0046), [FR-0158](#fr-0158)  
**Zugehörige Entscheidungen** [DEC-0023](../decisions/decision-register.de.md#dec-0023)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0019"></a>
### FR-0019 · Bedarfsgerechter Datenabruf

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze das öffentliche Verzeichnis mit veröffentlichten Datensätzen oder dem zutreffenden Leer- bzw. Fehlerzustand.

**Beschreibung und funktionale Regeln**

Rennstreckendaten werden bedarfsgerecht geladen.

Eine vollständige Abfrage sämtlicher Rennstreckendatensätze mit anschließender clientseitiger Filterung ist für den regulären Aufruf des Verzeichnisses nicht zulässig.

Ziele sind:

Reduzierung der Firestore-Leseoperationen.

Reduzierung des übertragenen Datenvolumens.

Verkürzung der Ladezeiten.

Skalierbarkeit bei international wachsendem Datenbestand.

**Abnahmekriterium** Öffne das Verzeichnis mit passenden und weit entfernten Datensätzen. Prüfe beim Datenabruf, dass vor der Gebietseingrenzung nicht der gesamte Bestand geladen wird.

**Abhängigkeiten** [FR-0010](#fr-0010)  
**Zugehörige Entscheidungen** [DEC-0023](../decisions/decision-register.de.md#dec-0023)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Rennstreckeninformationen

Abschnitt 7.6. Freigabe auf Seite 31.

<a id="fr-0020"></a>
### FR-0020 · Rennstreckenidentifikation

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

Jede Rennstrecke besitzt eine eindeutige und dauerhafte Kennung.

| Attribut | Englisch | Pflichtfeld |
| --- | --- | --- |
| Eindeutige Kennung | Track ID | Ja |
| Rennstreckenname | Track Name | Ja |

Die Kennung bleibt bei Änderungen des Namens, Standorts oder der Betreiberorganisation unverändert.

**Abnahmekriterium** Lege zwei Strecken an und ändere Name, Standort und Organisation der ersten. Beide behalten ihre unterschiedlichen Kennungen.

**Abhängigkeiten** —  
**Zugehörige Entscheidungen** [DEC-0024](../decisions/decision-register.de.md#dec-0024)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0021"></a>
### FR-0021 · Rennstreckenstandort

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

Der Streckendatensatz erfasst den tatsächlichen Standort getrennt von der postalischen Anschrift der Betreiberorganisation. Land, Ort und Plus Code sind Pflichtfelder. Die Postleitzahl ist Pflicht, wenn das Land ein Postleitzahlensystem nutzt. Straße und Hausnummer sind optional.

**Abnahmekriterium** Prüfe Datensätze in Ländern mit und ohne Postleitzahlensystem sowie mit abweichender Betreiberanschrift. Die Postleitzahl ist nur im zutreffenden Land Pflicht und der Standort bleibt getrennt.

**Abhängigkeiten** [FR-0155](#fr-0155), [FR-0156](#fr-0156)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0022"></a>
### FR-0022 · Rennstreckenklassifizierung

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

Pflichtfelder sind genau ein Streckentyp (Onroad oder Offroad), genau eine Umgebung (Indoor oder Outdoor) und mindestens ein Streckenbelag (Asphalt, Teppich, Kunstrasen, Lehm, Beton, Erde, Schotter, Sand). Fahrzeugmaßstäbe (1:4, 1:5, 1:6, 1:8, 1:10, 1:12, 1:14, 1:16, 1:18, 1:24, 1:27, 1:28, 1:32) und Antriebsarten (Elektro, Verbrenner) sind optional. Beläge, Maßstäbe und Antriebsarten unterstützen Mehrfachauswahl. Alle fünf Attribute sind filterbar.

**Abnahmekriterium** Speichere alle zulässigen Werte, auch mehrere Beläge, Maßstäbe und Antriebe. Fehlende Pflichtangaben oder mehrere Typen bzw. Umgebungen werden abgewiesen. Optionale Angaben dürfen fehlen.

**Abhängigkeiten** —  
**Zugehörige Entscheidungen** [DEC-0025](../decisions/decision-register.de.md#dec-0025)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0023"></a>
### FR-0023 · Betreiberorganisation

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

Die Betreiberorganisation benötigt einen Namen. Land, Postleitzahl, Ort, Straße und Hausnummer sind optional. Tatsächlicher Betrieb, personenbezogene Bearbeitungsrechte, Clubverknüpfung und organisationsbezogene Datenpflege sind getrennte Beziehungen. Die Clubverknüpfung verleiht keine Rechte. Bearbeitungsrechte begründen keine betriebliche oder rechtliche Eigentümerschaft.

**Abnahmekriterium** Weise einem Konto außerhalb der genannten Betreiberorganisation Bearbeitungsrechte zu und verknüpfe einen Club ohne Rechtevergabe. Betreiberfeld und Berechtigungen bleiben unabhängig.

**Abhängigkeiten** [FR-0087](#fr-0087)  
**Zugehörige Entscheidungen** [RC-0006](../decisions/decision-register.de.md#rc-0006)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0024"></a>
### FR-0024 · Kontaktinformationen

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

Die Kontakt-E-Mail-Adresse der Rennstrecke ist Pflicht. Telefonnummer, Website, Facebook, Instagram, Threads und WhatsApp sind optionale öffentliche Kontaktangaben.

**Abnahmekriterium** Akzeptiere einen Datensatz ohne optionale Kontakte. Weise einen sonst gültigen Datensatz ohne E-Mail ab und zeige gültige optionale Kanäle an.

**Abhängigkeiten** —  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0025"></a>
### FR-0025 · Betriebszustände

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

Die Betriebszustände sind Aktiv, Vorübergehend geschlossen und Dauerhaft geschlossen. Der Betriebszustand ist vom Moderations- und Veröffentlichungsstatus unabhängig. Dauerhaft geschlossene Rennstrecken werden archiviert.

**Abnahmekriterium** Ändere den Betriebszustand einer veröffentlichten Strecke. Der Wechsel ersetzt keine Moderationsfreigabe. Eine dauerhafte Schließung führt zur Archivierung.

**Abhängigkeiten** —  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0026"></a>
### FR-0026 · Rennstreckenmetadaten

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

trackdb verwaltet ergänzend interne Informationen über die Rennstreckendatensätze.

| Attribut | Englisch | Öffentlich |
| --- | --- | --- |
| Erstellungszeitpunkt | Created At | Nein |
| Letzte Aktualisierung | Updated At | Ja |
| Einreichende Person | Created By | Nein |
| Streckenverantwortliche | Track Owners | Nein |
| Veröffentlichungsstatus | Publication Status | Nein |

Zeige zusätzlich ein separates, optionales Datum der letzten belegten Bestätigung des Betriebsstatus und der Gastzugangsbedingungen durch die Moderation. Liegt keine solche Bestätigung vor, erscheint „Noch nicht bestätigt“. Gewöhnliche Bearbeitungen setzen das Bestätigungsdatum nicht fort.

**Abnahmekriterium** Prüfe denselben Datensatz öffentlich und berechtigt. Gäste sehen die letzte Aktualisierung ohne interne Referenzen, Erstellungszeit oder Veröffentlichungsstatus. Prüfe, dass bei einer unbestätigten Strecke „Noch nicht bestätigt“ erscheint, eine belegte Bestätigung durch die Moderation das Datum setzt und eine sachfremde Bearbeitung nur den Aktualisierungszeitpunkt ändert.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0061](#fr-0061)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0027"></a>
### FR-0027 · Rennstreckenabmessungen

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

Die geometrischen Abmessungen einer Rennstrecke können optional hinterlegt werden.

| Attribut | Englisch | Einheit | Pflichtfeld |
| --- | --- | --- | --- |
| Streckenlänge | Track Length | m | Nein |
| Streckenbreite | Track Width | m | Nein |

Die Darstellung der Maßeinheiten soll entsprechend den Spracheinstellungen beziehungsweise regionalen Einstellungen erfolgen können.

**Abnahmekriterium** Speichere eine Länge ohne Breite, wechsle metrische und imperiale Anzeige und prüfe, dass der gespeicherte Wert gleich bleibt.

**Abhängigkeiten** [FR-0158](#fr-0158)  
**Zugehörige Entscheidungen** [DEC-0025](../decisions/decision-register.de.md#dec-0025)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0028"></a>
### FR-0028 · Eigenständige Rennstreckendatensätze

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

Jede eigenständige Rennstrecke erhält einen eigenen Datensatz, auch wenn sich mehrere Rennstrecken am selben Standort befinden oder von derselben Organisation betrieben werden.

Beispielsweise erhält ein Verein mit einer Onroadund einer Offroad-Rennstrecke zwei separate Rennstreckendatensätze.

**Abnahmekriterium** Reiche eine Onroad- und eine Offroad-Strecke am selben Standort ein. Beide können eigene Datensätze und Kennungen behalten.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0021](#fr-0021)  
**Zugehörige Entscheidungen** [DEC-0024](../decisions/decision-register.de.md#dec-0024)  
**Zugehörige Issues** [#2](https://github.com/andykuetemeier/trackdb/issues/2)  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0029"></a>
### FR-0029 · Rennstreckenarchivierung

**Status** Angenommen  
**Beteiligte** Beitragende, Moderation und Lesende  
**Voraussetzungen** Verwende den zutreffenden Streckendatensatz oder einen neuen Eintrag in Validierung.

**Beschreibung und funktionale Regeln**

Dauerhaft geschlossene Rennstrecken werden archiviert und sind standardmäßig aus dem aktiven Verzeichnis ausgeschlossen. Der Statusfilter kann sie ausdrücklich einbeziehen. Direktlinks und historische Verknüpfungen bleiben erhalten, der Betriebszustand bleibt erkennbar.

**Abnahmekriterium** Archiviere eine Strecke mit historischer Verknüpfung. Sie fehlt in Standardergebnissen, erscheint nach Filterauswahl und behält Direktlink und Verknüpfung.

**Abhängigkeiten** [FR-0025](#fr-0025)  
**Zugehörige Entscheidungen** [DEC-0023](../decisions/decision-register.de.md#dec-0023), [RC-0004](../decisions/decision-register.de.md#rc-0004)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Suche und Filterung

Abschnitt 7.7. Freigabe auf Seite 36.

<a id="fr-0030"></a>
### FR-0030 · Freitextsuche

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

trackdb stellt eine Freitextsuche über veröffentlichte Rennstreckendatensätze bereit.

Folgende Attribute werden durchsucht:

| Englisch | Deutsch |
| --- | --- |
| Track Name | Rennstreckenname |
| Organisation Name | Betreiberorganisation |
| Country | Land |
| City | Ort |
| Postal Code | Postleitzahl |
| Street Address | Straßenanschrift |

Für die Suche gelten folgende Regeln:

Großund Kleinschreibung werden ignoriert.

Teilübereinstimmungen werden berücksichtigt.

Mehrere Suchbegriffe können kombiniert werden.

Die Suche berücksichtigt länderspezifische Sonderzeichen und Schreibweisen.

**Abnahmekriterium** Finde veröffentlichte Beispieldaten mit Teilbegriffen, unterschiedlicher Groß- und Kleinschreibung, mehreren Begriffen und landesspezifischen Zeichen. Ein unveröffentlichter Eintrag bleibt verborgen.

**Abhängigkeiten** [FR-0010](#fr-0010), [FR-0021](#fr-0021), [FR-0023](#fr-0023), [FR-0033](#fr-0033), [FR-0157](#fr-0157)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0031"></a>
### FR-0031 · Geografische Suche

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

Nutzer*innen können Rennstrecken innerhalb eines geografischen Radius suchen.

Als Ausgangspunkt stehen zur Verfügung:

Ungefährer aktueller Standort.

Präziser aktueller Standort nach Freigabe.

Manuell eingegebener Ort.

Manuell eingegebene Postleitzahl.

Entsprechend den bereits freigegebenen Anforderungen gelten folgende Radien:

| Kilometer | Ungefähr in Meilen |
| --- | --- |
| 25 km | 16 mi |
| 100 km (Standard) | 62 mi |
| 50 km | 31 mi |
| 150 km | 93 mi |
| 200 km | 124 mi |
| 500 km | 311 mi |

Die Suche erfolgt länderübergreifend anhand der Luftlinienentfernung.

**Abnahmekriterium** Wähle jeden Radius und vergleiche Treffer mit bekannten Luftlinienentfernungen einschließlich eines grenzüberschreitenden Treffers. Prüfe alle Ausgangspunkte und die entsprechende Meilenanzeige.

**Abhängigkeiten** [FR-0021](#fr-0021), [FR-0044](#fr-0044), [FR-0045](#fr-0045), [FR-0046](#fr-0046), [FR-0158](#fr-0158)  
**Zugehörige Entscheidungen** [DEC-0023](../decisions/decision-register.de.md#dec-0023)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0032"></a>
### FR-0032 · Klassifizierungsfilter

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

Alle freigegebenen Streckenklassifizierungen stehen als Filter zur Verfügung.

| Filter | Auswahlmöglichkeiten | Mehrfachauswahl |
| --- | --- | --- |
| Track Type | Onroad, Offroad | Ja |
| Track Environment | Indoor, Outdoor | Ja |
| Track Surface | Alle 8 freigegebenen Streckenbeläge | Ja |
| Track Scale | Alle 13 freigegebenen Fahrzeugmaßstäbe | Ja |
| Power Source | Electric, Internal Combustion | Ja |

Die Mehrfachauswahl bei Filtern ist unabhängig davon, ob das entsprechende Attribut eines Rennstreckendatensatzes mehrere Werte enthalten darf.

**Abnahmekriterium** Prüfe alle Werte aus FR-0022 und wähle beide Typen gleichzeitig, obwohl je Strecke nur ein Typ gespeichert wird.

**Abhängigkeiten** [FR-0022](#fr-0022)  
**Zugehörige Entscheidungen** [DEC-0025](../decisions/decision-register.de.md#dec-0025)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0033"></a>
### FR-0033 · Kombinierte Filterung

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

Textsuche, geografische Suche und Klassifizierungsfilter können miteinander kombiniert werden.

Dabei gelten folgende logische Verknüpfungen:

| Kombination | Verknüpfung |
| --- | --- |
| Unterschiedliche Filterkategorien | AND (UND) |
| Mehrere Werte innerhalb einer Filterkategorie | OR (ODER) |
| Mehrere Freitextsuchbegriffe | AND (UND) |
| Textsuche und Filter | AND (UND) |
| Geografische Suche und Filter | AND (UND) |

Beispielsweise könnte eine Suche folgende Kriterien enthalten:

Radius: 100 km Streckentyp: Onroad Umgebung: Indoor oder Outdoor Belag: Asphalt oder Teppich Maßstab: 1:10 Antrieb: Elektro Eine Rennstrecke muss sämtliche ausgewählten Filterkategorien erfüllen, innerhalb einer Kategorie jedoch nur mindestens einem ausgewählten Wert entsprechen.

**Abnahmekriterium** Suche im Radius eine elektrische 1:10-Onroad-Strecke mit Asphalt oder Teppich. Jeder der beiden Beläge genügt nur zusammen mit allen übrigen Kriterien und Textbegriffen.

**Abhängigkeiten** [FR-0030](#fr-0030), [FR-0031](#fr-0031), [FR-0032](#fr-0032)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0034"></a>
### FR-0034 · Betriebszustandsfilter

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

Rennstrecken können anhand ihres Betriebszustands gefiltert werden.

| Betriebszustand | Standardmäßig anzeigen |
| --- | --- |
| Active | Ja |
| Temporarily Closed | Ja |
| Permanently Closed | Nein |

Vorübergehend geschlossene Rennstrecken bleiben sichtbar, werden jedoch entsprechend gekennzeichnet.

Dauerhaft geschlossene Rennstrecken können ausdrücklich in die Suchergebnisse aufgenommen werden.

**Abnahmekriterium** Prüfe je einen Datensatz pro Status. Standardmäßig erscheinen zwei Treffer mit Kennzeichnung der vorübergehenden Schließung. Nach Auswahl erscheinen auch dauerhaft geschlossene Strecken.

**Abhängigkeiten** [FR-0025](#fr-0025), [FR-0029](#fr-0029)  
**Zugehörige Entscheidungen** [DEC-0023](../decisions/decision-register.de.md#dec-0023)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0035"></a>
### FR-0035 · Suchbereich

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

Die Freitextsuche kann unabhängig vom initialen geografischen Ausschnitt verwendet werden.

| Suchbereich | Beschreibung |
| --- | --- |
| Nearby | Rennstrecken innerhalb des ausgewählten Radius |
| Country | Rennstrecken innerhalb eines ausgewählten Landes |
| Worldwide | Weltweite Rennstreckensuche |

Standardmäßig wird der Suchbereich Nearby verwendet.

Auch bei einer weltweiten Suche darf nicht der vollständige Datenbestand zur clientseitigen Filterung geladen werden.

**Abnahmekriterium** Finde eine Strecke außerhalb des Radius im Länderbereich und eine ausländische Strecke im weltweiten Bereich. Dabei wird nicht der vollständige Bestand geladen.

**Abhängigkeiten** [FR-0019](#fr-0019), [FR-0030](#fr-0030), [FR-0031](#fr-0031), [FR-0155](#fr-0155)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0036"></a>
### FR-0036 · Sortierung der Suchergebnisse

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

Nutzer*innen können zwischen unterschiedlichen Sortierungen der Suchergebnisse wählen.

| Englisch | Deutsch |
| --- | --- |
| Geographical | Geografisch nach Land und Postleitzahl |
| Distance | Entfernung zum gewählten Ausgangspunkt |
| Track Name | Alphabetisch nach Rennstreckenname |
| Recently Updated | Zuletzt aktualisiert |

Die geografische Sortierung bleibt die Standardeinstellung.

**Abnahmekriterium** Nutze Datensätze mit unterschiedlicher Reihenfolge nach Entfernung, Name und Aktualisierung. Jede Auswahl sortiert entsprechend, eine neue Ansicht geografisch.

**Abhängigkeiten** [FR-0013](#fr-0013), [FR-0026](#fr-0026), [FR-0031](#fr-0031)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0037"></a>
### FR-0037 · Synchronisierung von Suche und Filtern

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

Die Suchund Filtereinstellungen gelten gleichermaßen für die Verzeichnisund Kartenansicht.

Beim Wechsel zwischen beiden Ansichten bleiben sämtliche aktiven Suchkriterien erhalten.

Beide Ansichten stellen dieselbe Ergebnismenge dar.

**Abnahmekriterium** Setze Text-, Standort- und Klassifizierungsfilter. Wechsle in beide Richtungen und vergleiche Trefferkennungen und Eingaben.

**Abhängigkeiten** [FR-0030](#fr-0030), [FR-0031](#fr-0031), [FR-0032](#fr-0032), [FR-0034](#fr-0034), [FR-0040](#fr-0040)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0038"></a>
### FR-0038 · Suchbedienelemente

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

Nutzer*innen können jederzeit:

Aktive Suchund Filterkriterien erkennen.

Einzelne Filter entfernen.

Sämtliche Filter zurücksetzen.

Den geografischen Suchbereich verändern.

Die Anzahl der gefundenen Rennstrecken einsehen.

**Abnahmekriterium** Setze zwei Filter, entferne einen, ändere den Suchbereich und setze alle Filter zurück. Aktive Kriterien und Trefferzahl entsprechen nach jedem Schritt der Abfrage.

**Abhängigkeiten** [FR-0033](#fr-0033), [FR-0035](#fr-0035)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0039"></a>
### FR-0039 · Fehlende Attribute

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Verwende Verzeichnis- oder Kartenergebnisse mit den jeweiligen Sucheinstellungen.

**Beschreibung und funktionale Regeln**

Rennstrecken mit fehlenden optionalen Attributen bleiben grundsätzlich im Verzeichnis sichtbar.

Wird jedoch ausdrücklich nach einem Attributwert gefiltert, muss dieser Wert im Rennstreckendatensatz vorhanden sein.

Beispielsweise erscheint eine Rennstrecke ohne Angabe zum Fahrzeugmaßstab nicht in den Ergebnissen eines aktiven 1:10-Filters.

**Abnahmekriterium** Eine Strecke ohne Maßstabsangabe erscheint ohne Maßstabsfilter und fehlt bei Auswahl von 1:10.

**Abhängigkeiten** [FR-0022](#fr-0022), [FR-0032](#fr-0032)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Karte und Standort

Abschnitt 7.8. Freigabe auf Seite 41.

<a id="fr-0040"></a>
### FR-0040 · Interaktive Rennstreckenkarte

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

Die interaktive Karte ist ohne Benutzerkonto nutzbar und bietet Straßen- und Satellitenansicht. Nutzer*innen können die Karte verschieben, zoomen, eine Rennstrecke auswählen, die Karte auf einem Standort zentrieren und aktuelle Suchergebnisse abrufen. Google Maps bleibt vorbehaltlich der Datenschutzprüfung der anfängliche Dienst und wird erst bei ausdrücklichem Öffnen der Kartenansicht geladen.

**Abnahmekriterium** Öffne als Gast das Verzeichnis ohne Abruf des Kartendienstes. Öffne dann die Karte und prüfe beide Ansichten, Standortzentrierung und Streckenauswahl.

**Abhängigkeiten** [FR-0010](#fr-0010), [FR-0021](#fr-0021), [FR-0037](#fr-0037)  
**Zugehörige Entscheidungen** [DEC-0008](../decisions/decision-register.de.md#dec-0008), [DEC-0029](../decisions/decision-register.de.md#dec-0029)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als implementiert eingeschätzt.

<a id="fr-0041"></a>
### FR-0041 · Kartenmarkierungen

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

Jede Rennstrecke wird entsprechend ihrem tatsächlichen geografischen Standort durch eine Kartenmarkierung dargestellt.

Die Kartenmarkierungen machen folgende Eigenschaften visuell unterscheidbar:

| Attribut | Differenzierung |
| --- | --- |
| Track Type | Onroad / Offroad |
| Track Environment | Indoor / Outdoor |
| Track Status | Aktiv / Vorübergehend geschlossen / Dauerhaft geschlossen |

Die visuelle Gestaltung der Kartenmarkierungen erfolgt später entsprechend Material Design

3. Die Unterscheidbarkeit darf nicht ausschließlich auf Farben beruhen.

**Abnahmekriterium** Prüfe Markierungen an bekannten Koordinaten und deren Typ, Umgebung und Betriebszustand auch ohne Farbinformation.

**Abhängigkeiten** [FR-0021](#fr-0021), [FR-0022](#fr-0022), [FR-0025](#fr-0025), [FR-0040](#fr-0040)  
**Zugehörige Entscheidungen** [DEC-0008](../decisions/decision-register.de.md#dec-0008)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als teilweise implementiert eingeschätzt.

<a id="fr-0042"></a>
### FR-0042 · Gruppierung von Kartenmarkierungen

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

Bei hoher Streckendichte oder einem großen Kartenausschnitt werden nahe beieinanderliegende Kartenmarkierungen zu Gruppen zusammengefasst.

Eine Gruppe zeigt die Anzahl der enthaltenen Rennstrecken.

Beim Auswählen einer Gruppe wird der entsprechende Kartenausschnitt vergrößert.

Einzelne Rennstrecken bleiben unabhängig von der Gruppierung erreichbar.

Mehrere Rennstrecken mit identischen Koordinaten müssen einzeln auswählbar sein.

**Abnahmekriterium** Öffne eine Gruppe mit zwei Strecken an exakt denselben Koordinaten. Prüfe Anzahl und Zoom und wähle beide Strecken einzeln aus.

**Abhängigkeiten** [FR-0028](#fr-0028), [FR-0041](#fr-0041)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0043"></a>
### FR-0043 · Rennstreckeninformationen auf der Karte

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

Beim Auswählen einer Kartenmarkierung werden die vollständigen öffentlichen Rennstreckeninformationen angezeigt.

Die Darstellung enthält dieselben Informationen wie der entsprechende Eintrag im Rennstreckenverzeichnis.

Zusätzlich kann der dauerhafte Link zur Rennstrecke aufgerufen oder geteilt werden.

**Abnahmekriterium** Wähle eine Markierung und vergleiche alle öffentlichen Angaben und den geteilten Link mit dem Listeneintrag.

**Abhängigkeiten** [FR-0014](#fr-0014), [FR-0016](#fr-0016), [FR-0041](#fr-0041)  
**Zugehörige Entscheidungen** [DEC-0024](../decisions/decision-register.de.md#dec-0024)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als teilweise implementiert eingeschätzt.

<a id="fr-0044"></a>
### FR-0044 · Ungefähre Standortbestimmung

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

trackdb ermittelt beim Aufrufen der Anwendung nach Möglichkeit den ungefähren Standort der Nutzer*innen.

Die ungefähre Standortbestimmung dient ausschließlich der geografischen Vorauswahl des Rennstreckenverzeichnisses und der Kartenansicht.

Dabei gelten folgende Regeln:

Keine zwingende Freigabe des präzisen Gerätestandorts.

Initialer Suchradius von 100 km.

Keine dauerhafte Speicherung des ermittelten Standorts ohne ausdrückliche Zustimmung.

Manuelle Standortauswahl bei nicht verfügbarer Standortbestimmung.

Das konkrete technische Verfahren bleibt offen.

**Abnahmekriterium** Öffne die Anwendung mit verfügbarem und nicht verfügbarem ungefährem Standort, jeweils ohne präzise Freigabe. Prüfe Vorauswahl oder manuelle Alternative und die fehlende dauerhafte Speicherung ohne Zustimmung.

**Abhängigkeiten** [FR-0031](#fr-0031), [FR-0046](#fr-0046)  
**Zugehörige Entscheidungen** [DEC-0029](../decisions/decision-register.de.md#dec-0029)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als nicht implementiert eingeschätzt.

<a id="fr-0045"></a>
### FR-0045 · Präzise Standortbestimmung

**Status** Angenommen  
**Beteiligte** Alle Personen bei Wahl des präzisen Standorts  
**Voraussetzungen** Ausdrückliche Aktion und Geräte- oder Browserfreigabe für eine erfolgreiche präzise Abfrage.

**Beschreibung und funktionale Regeln**

Nutzer*innen können optional ihren präzisen Gerätestandort verwenden.

Die Standortabfrage erfolgt erst nach einer ausdrücklichen Aktion.

Die erforderliche Geräteoder Browserberechtigung muss vorliegen.

Der präzise Standort ersetzt den ungefähren Standort als Ausgangspunkt der Umkreissuche.

Eine verweigerte Standortfreigabe schränkt die übrigen Funktionen nicht ein.

Eine kontinuierliche Standortverfolgung findet nicht statt.

**Abnahmekriterium** Vor einer ausdrücklichen Aktion erfolgt keine präzise Abfrage. Erteile die Freigabe und prüfe den neuen Ausgangspunkt. Verweigere sie in einem zweiten Test und prüfe die manuelle Suche ohne kontinuierliche Verfolgung.

**Abhängigkeiten** [FR-0031](#fr-0031), [FR-0044](#fr-0044)  
**Zugehörige Entscheidungen** [DEC-0029](../decisions/decision-register.de.md#dec-0029)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als teilweise implementiert eingeschätzt.

<a id="fr-0046"></a>
### FR-0046 · Manuelle Standortauswahl

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

Nutzer*innen können den Ausgangspunkt der geografischen Suche unabhängig von ihrem tatsächlichen Standort festlegen.

Unterstützt werden:

Ortsname.

Postleitzahl.

Land zur eindeutigen geografischen Zuordnung.

Auswahl eines Punkts auf der Karte.

Der manuell ausgewählte Standort gilt gleichermaßen für das Rennstreckenverzeichnis und die Kartenansicht.

**Abnahmekriterium** Wähle Land und Postleitzahl und danach einen anderen Kartenpunkt. Liste und Karte verwenden jeweils denselben gewählten Ausgangspunkt.

**Abhängigkeiten** [FR-0021](#fr-0021), [FR-0037](#fr-0037)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als erweiterungsbedürftig eingeschätzt.

<a id="fr-0047"></a>
### FR-0047 · Visualisierung des Suchradius

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

Der ausgewählte Suchradius wird auf der Karte visualisiert.

| Radius | Verfügbar |
| --- | --- |
| 25 km | Ja |
| 50 km | Ja |
| 100 km | Ja – Standard |
| 150 km | Ja |
| 200 km | Ja |
| 500 km | Ja |

Die Darstellung des Radius kann einund ausgeblendet werden, ohne die Suchergebnisse zu verändern.

**Abnahmekriterium** Wähle 25 und 500 km und blende die Darstellung ein und aus. Ihre Geometrie folgt dem Radius, Umschalten ändert die Treffer nicht.

**Abhängigkeiten** [FR-0031](#fr-0031), [FR-0040](#fr-0040)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0048"></a>
### FR-0048 · Verhalten des Kartenausschnitts

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

Das Verschieben oder Zoomen der Karte verändert nicht automatisch den geografischen Suchbereich.

Nutzer*innen können jedoch den Mittelpunkt des sichtbaren Kartenausschnitts ausdrücklich als neuen Ausgangspunkt der Umkreissuche übernehmen.

Dadurch werden unbeabsichtigte Datenbankabfragen beim Navigieren auf der Karte vermieden. Die Synchronisierung zwischen Verzeichnisund Kartenansicht bleibt erhalten.

**Abnahmekriterium** Verschiebe und zoome die Karte. Erst die ausdrückliche Übernahme der Kartenmitte ändert den Ausgangspunkt in beiden Ansichten.

**Abhängigkeiten** [FR-0037](#fr-0037), [FR-0040](#fr-0040), [FR-0046](#fr-0046)  
**Zugehörige Entscheidungen** [DEC-0029](../decisions/decision-register.de.md#dec-0029)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0049"></a>
### FR-0049 · Externe Navigation

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

Für jede Rennstrecke kann eine externe Navigationsanwendung aufgerufen werden.

Die Navigation verwendet den tatsächlichen geografischen Standort der Rennstrecke und nicht die postalische Anschrift der Betreiberorganisation.

trackdb stellt keine eigene Routenberechnung oder Turn-by-Turn-Navigation bereit.

**Abnahmekriterium** Öffne die Navigation für eine Strecke mit abweichender Betreiberanschrift und prüfe den tatsächlichen Standort als Ziel.

**Abhängigkeiten** [FR-0021](#fr-0021), [FR-0023](#fr-0023)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0050"></a>
### FR-0050 · Verfügbarkeit des Kartendienstes

**Status** Angenommen  
**Beteiligte** Alle Personen  
**Voraussetzungen** Nutze Karte oder Standortauswahl, soweit verfügbar. Prüfe gegebenenfalls Ausfall oder verweigerte Freigabe.

**Beschreibung und funktionale Regeln**

Das Rennstreckenverzeichnis bleibt unabhängig von der Verfügbarkeit des Kartendienstes vollständig nutzbar.

Wenn der Kartendienst nicht verfügbar ist oder nicht geladen werden darf, wird ein entsprechender Hinweis angezeigt.

**Abnahmekriterium** Blockiere den Kartendienst und prüfe einen Hinweis bei weiterhin bedienbarer Liste, Suche und Filterung.

**Abhängigkeiten** [FR-0010](#fr-0010), [FR-0040](#fr-0040)  
**Zugehörige Entscheidungen** [DEC-0029](../decisions/decision-register.de.md#dec-0029)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als teilweise implementiert eingeschätzt.

## Benutzerkonten

Abschnitt 7.9. Freigabe auf Seite 47.

<a id="fr-0051"></a>
### FR-0051 · Registrierung

**Status** Angenommen  
**Beteiligte** Registrierende Person  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Nutzer*innen können sich kostenlos per E-Mail und Passwort oder mit einem Google-Konto registrieren. Weitere Anmeldedienste können später ergänzt werden. Registrierung verleiht keine Moderations-, Administrations- oder Bearbeitungsrechte.

**Abnahmekriterium** Registriere je ein Konto über beide Methoden ohne Gebühr. Keines erhält automatisch Moderations-, Administrations- oder Streckenbearbeitungsrechte.

**Abhängigkeiten** [FR-0008](#fr-0008)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0052"></a>
### FR-0052 · Kontoinformationen

**Status** Angenommen  
**Beteiligte** Registrierende, Kontoinhabende und berechtigte Administration  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Jedes Benutzerkonto verfügt über folgende grundlegende Informationen:

| Attribut | Englisch | Pflichtfeld |
| --- | --- | --- |
| Eindeutige Benutzerkennung | User ID | Ja |
| Anzeigename | Display Name | Ja |
| E-Mail-Adresse | Email Address | Ja |
| E-Mail-Verifizierungsstatus | Email Verification Status | Ja |
| Bevorzugte Sprache | Preferred Language | Nein |
| Bevorzugte Maßeinheiten | Preferred Units | Nein |
| Erstellungszeitpunkt | Created At | Ja |
| Kontostatus | Account Status | Ja |

Die Benutzerkennung bleibt bei Änderungen des Anzeigenamens oder der E-Mail-Adresse unverändert.

Benutzerkonten müssen nicht den bürgerlichen Namen der jeweiligen Person enthalten.

**Abnahmekriterium** Registriere ein Konto mit Pseudonym und ohne Präferenzen. Ändere Name und E-Mail und prüfe Pflichtangaben und unveränderte Kennung.

**Abhängigkeiten** [FR-0051](#fr-0051)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0053"></a>
### FR-0053 · E-Mail-Verifizierung

**Status** Angenommen  
**Beteiligte** Beitragende und Anmeldedienst  
**Voraussetzungen** Ein aktives authentifiziertes Konto versucht einen geschützten Beitrag.

**Beschreibung und funktionale Regeln**

Die E-Mail-Adresse eines Benutzerkontos muss verifiziert werden, bevor geschützte Funktionen zur Datenpflege verwendet werden können.

Dies betrifft insbesondere:

Einreichen neuer Rennstrecken.

Einreichen von Änderungen.

Melden von Rennstrecken.

Beantragen von Bearbeitungsrechten.

Bei externen Anmeldediensten kann eine bereits zuverlässig bestätigte E-Mail-Adresse anerkannt werden.

**Abnahmekriterium** Versuche alle vier Aktionen ohne verifizierte E-Mail. Sie werden bis zur Verifizierung oder Anerkennung einer verlässlichen Anbieterbestätigung abgewiesen.

**Abhängigkeiten** [FR-0051](#fr-0051), [FR-0054](#fr-0054)  
**Zugehörige Entscheidungen** [DEC-0027](../decisions/decision-register.de.md#dec-0027)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0054"></a>
### FR-0054 · Authentifizierung

**Status** Angenommen  
**Beteiligte** Registrierende, Kontoinhabende und berechtigte Administration  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Registrierte Personen können sich mit einer unterstützten Anmeldemethode authentifizieren.

Die Anmeldung ermöglicht den Zugriff auf sämtliche dem Benutzerkonto zugewiesenen Rollen und Berechtigungen entsprechend Abschnitt 7.4.

Die Authentifizierung erfolgt über Firebase Authentication.

**Abnahmekriterium** Melde dich mit beiden Methoden an und prüfe Rollen und streckenbezogene Rechte des jeweiligen Kontos.

**Abhängigkeiten** [FR-0006](#fr-0006), [FR-0009](#fr-0009), [FR-0051](#fr-0051)  
**Zugehörige Entscheidungen** [DEC-0006](../decisions/decision-register.de.md#dec-0006)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0055"></a>
### FR-0055 · Sitzungsverwaltung

**Status** Angenommen  
**Beteiligte** Kontoinhabende  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Die Anmeldung gilt standardmäßig für die laufende Browsersitzung. Nutzer*innen können dauerhafte Anmeldung über Sitzungen hinweg auswählen und sich in beiden Modi jederzeit ausdrücklich abmelden.

**Abnahmekriterium** Schließe und öffne den Browser in beiden Modi. Nur die dauerhaft gewählte Anmeldung bleibt bestehen. Ausdrückliche Abmeldung beendet beide Modi.

**Abhängigkeiten** [FR-0054](#fr-0054)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0056"></a>
### FR-0056 · Kontowiederherstellung

**Status** Angenommen  
**Beteiligte** Kontoinhabende und Anmeldedienst  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Nutzer*innen mit einer E-Mailund Passwortanmeldung können bei Verlust ihres Passworts eine Wiederherstellung des Kontozugangs veranlassen.

Bei externen Anmeldediensten erfolgt die Wiederherstellung über den jeweiligen Dienst.

**Abnahmekriterium** Stelle den Zugang eines Passwortkontos wieder her und prüfe, dass die Wiederherstellung bei Google über den Anbieter erfolgt.

**Abhängigkeiten** [FR-0051](#fr-0051), [FR-0054](#fr-0054)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0057"></a>
### FR-0057 · Kontoverwaltung

**Status** Angenommen  
**Beteiligte** Kontoinhabende  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Registrierte Personen können ihre eigenen Kontoinformationen verwalten.

| Funktion | Verfügbar |
| --- | --- |
| Anzeigename ändern | Ja |
| E-Mail-Adresse ändern | Ja |
| Passwort ändern | Ja\* |
| Bevorzugte Sprache ändern | Ja |
| Bevorzugte Maßeinheiten ändern | Ja |
| Benutzerkonto löschen | Ja |
| Eigene Rollen einsehen | Ja |
| Eigene Rollen verändern | Nein |

Bei Verwendung einer E-Mailund Passwortanmeldung.

Sicherheitsrelevante Änderungen können eine erneute Authentifizierung erfordern.

**Abnahmekriterium** Ändere zulässige Werte in einem Passwortkonto, sieh Rollen ein und prüfe, dass eine eigene Rollenzuweisung scheitert. Prüfe die Passwortoption bei rein externer Anmeldung.

**Abhängigkeiten** [FR-0052](#fr-0052), [FR-0054](#fr-0054), [FR-0060](#fr-0060)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0058"></a>
### FR-0058 · Persönlicher Verwaltungsbereich

**Status** Angenommen  
**Beteiligte** Kontoinhabende  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Registrierte Personen erhalten einen persönlichen Verwaltungsbereich.

Dieser enthält:

| Englisch | Deutsch |
| --- | --- |
| My Tracks | Meine Rennstrecken |
| My Submissions | Meine Einreichungen |
| My Ownership Requests | Meine Anträge auf Bearbeitungsrechte |
| My Reports | Meine Meldungen |
| Account Settings | Kontoeinstellungen |

Nutzer*innen können den Bearbeitungsstatus ihrer eigenen Einreichungen, Anträge und Meldungen einsehen.

Der Verwaltungsbereich ist nicht öffentlich zugänglich.

**Abnahmekriterium** Befülle die vier persönlichen Bereiche und prüfe, dass nur das zugehörige angemeldete Konto Verwaltungsbereich und Status sieht.

**Abhängigkeiten** [FR-0054](#fr-0054), [FR-0069](#fr-0069), [FR-0091](#fr-0091), [FR-0105](#fr-0105)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0059"></a>
### FR-0059 · Kontostatus

**Status** Angenommen  
**Beteiligte** Kontoinhabende und Administration  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Benutzerkonten sind aktiv, gesperrt oder gelöscht. Die Administration kann Konten sperren und reaktivieren. Während der Sperrung sind Bearbeitungsrechte unwirksam. Nach Reaktivierung gelten sie wieder, sofern sie nicht separat entzogen wurden. Der öffentliche Gastzugriff bleibt möglich.

**Abnahmekriterium** Sperre ein Konto mit Bearbeitungsrechten und hebe die Sperre auf. Währenddessen scheitern geschützte Änderungen, der Gastzugriff bleibt möglich und nur fortbestehende Rechte werden erneut wirksam.

**Abhängigkeiten** [FR-0054](#fr-0054), [FR-0087](#fr-0087), [FR-0134](#fr-0134)  
**Zugehörige Entscheidungen** [RC-0001](../decisions/decision-register.de.md#rc-0001)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0060"></a>
### FR-0060 · Kontolöschung

**Status** Angenommen  
**Beteiligte** Kontoinhabende, Administration und Moderation nach Bedarf  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Nutzer*innen können die Löschung ihres Benutzerkontos veranlassen.

Dabei gelten folgende funktionale Anforderungen:

Personenbezogene Kontodaten werden entsprechend den geltenden Datenschutzbestimmungen gelöscht.

Zugewiesene Bearbeitungsrechte werden entzogen.

Andere Streckenverantwortliche behalten ihre Berechtigungen.

Veröffentlichte Rennstreckendatensätze bleiben erhalten.

Die verbleibende Datenpflege kann durch die Moderation sichergestellt werden.

Historische personenbezogene Referenzen werden gelöscht oder anonymisiert, sofern keine rechtmäßige Aufbewahrung erforderlich ist.

Das konkrete Löschverfahren und etwaige Aufbewahrungsfristen werden im Datenschutzkonzept definiert.

**Abnahmekriterium** Lösche eines von zwei verantwortlichen Konten. Strecke und Rechte des anderen bleiben erhalten, Rechte des gelöschten Kontos sind dauerhaft entzogen und historische Personenbezüge folgen den Aufbewahrungsvorgaben.

**Abhängigkeiten** [FR-0054](#fr-0054), [FR-0061](#fr-0061), [FR-0087](#fr-0087)  
**Zugehörige Entscheidungen** [RC-0001](../decisions/decision-register.de.md#rc-0001)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0061"></a>
### FR-0061 · Kontodatenschutz

**Status** Angenommen  
**Beteiligte** Registrierende, Kontoinhabende und berechtigte Administration  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Benutzerkonten sind grundsätzlich nicht öffentlich einsehbar.

Insbesondere werden folgende Informationen nicht öffentlich bereitgestellt:

E-Mail-Adresse.

Benutzerkennung.

Zugewiesene Rollen.

Zugewiesene Bearbeitungsrechte.

Persönliche Aktivitäten.

Einreichungsund Meldungshistorie.

Öffentliche Kontaktinformationen einer Rennstrecke sind unabhängig von den persönlichen Kontoinformationen ihrer Streckenverantwortlichen.

**Abnahmekriterium** Rufe einen öffentlichen Datensatz als Gast auf. Streckenkontakte sind sichtbar, Kontodaten und persönliche Historien bleiben unzugänglich.

**Abhängigkeiten** [FR-0024](#fr-0024), [FR-0009](#fr-0009)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0062"></a>
### FR-0062 · Kontosicherheit

**Status** Angenommen  
**Beteiligte** Registrierende, Kontoinhabende und berechtigte Administration  
**Voraussetzungen** Verwende den zutreffenden Registrierungs-, Sitzungs-, Konto- oder Rollenzustand.

**Beschreibung und funktionale Regeln**

Geschützte Funktionen und Benutzerkonten sind vor unberechtigtem Zugriff zu schützen. Mehrfaktor-Authentifizierung (MFA) ist für Moderation und Administration Pflicht. Reguläre Konten können MFA optional nutzen, soweit die Infrastruktur dies unterstützt. Das Sicherheits- und Architekturkonzept legt die konkreten Maßnahmen fest.

**Abnahmekriterium** Versuche eine privilegierte Aktion ohne und mit vorgeschriebener Mehrfaktor-Authentifizierung. Prüfe die freiwillige Aktivierung für reguläre Konten, soweit technisch unterstützt.

**Abhängigkeiten** [FR-0009](#fr-0009), [FR-0054](#fr-0054)  
**Zugehörige Entscheidungen** [DEC-0027](../decisions/decision-register.de.md#dec-0027)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Rennstreckenanlage

Abschnitt 7.10. Freigabe auf Seite 54.

<a id="fr-0063"></a>
### FR-0063 · Formular für neue Rennstrecken

**Status** Angenommen  
**Beteiligte** Beitragende und Moderation  
**Voraussetzungen** Einreichen erfordert ein aktives angemeldetes Konto mit verifizierter E-Mail. Freigaben erfordern berechtigte Moderation.

**Beschreibung und funktionale Regeln**

trackdb stellt ein Formular zur Einreichung neuer Rennstrecken bereit.

Das Formular umfasst sämtliche in Abschnitt 7.6 freigegebenen, durch Nutzer*innen erfassbaren Rennstreckenattribute.

Die Eingabefelder werden in folgende Bereiche gegliedert:

| Englisch | Deutsch |
| --- | --- |
| Identification | Identifikation |
| Location | Standort |
| Classification | Klassifizierung |
| Dimensions | Abmessungen |
| Operator | Betreiberorganisation |
| Contact | Kontaktinformationen |
| Track Status | Betriebszustand |

Systemseitig verwaltete Metadaten können nicht manuell eingegeben werden.

**Abnahmekriterium** Vergleiche die Formularfelder mit FR-0020 bis FR-0027. Systemmetadaten lassen sich nicht als eigene Werte einreichen.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0021](#fr-0021), [FR-0022](#fr-0022), [FR-0023](#fr-0023), [FR-0024](#fr-0024), [FR-0025](#fr-0025), [FR-0026](#fr-0026), [FR-0027](#fr-0027)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0064"></a>
### FR-0064 · Standorteingabe

**Status** Angenommen  
**Beteiligte** Beitragende und Moderation  
**Voraussetzungen** Einreichen erfordert ein aktives angemeldetes Konto mit verifizierter E-Mail. Freigaben erfordern berechtigte Moderation.

**Beschreibung und funktionale Regeln**

Der geografische Standort einer Rennstrecke kann auf unterschiedliche Weise angegeben werden.

| Eingabemethode | Unterstützt |
| --- | --- |
| Postanschrift | Ja |
| Plus Code | Ja |
| Auswahl auf der Karte | Ja |
| Geografische Koordinaten | Ja |
| Aktueller Gerätestandort | Ja |

Der ermittelte Standort kann vor dem Einreichen auf der Karte überprüft und korrigiert werden.

Maßgeblich ist der tatsächliche Standort der Rennstrecke, nicht die Anschrift der Betreiberorganisation.

**Abnahmekriterium** Gib denselben Standort auf fünf Arten an, korrigiere vor dem Einreichen eine Markierung und prüfe den korrigierten Standort getrennt von der Betreiberanschrift.

**Abhängigkeiten** [FR-0021](#fr-0021), [FR-0040](#fr-0040), [FR-0045](#fr-0045), [FR-0063](#fr-0063)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0065"></a>
### FR-0065 · Dateneingabevalidierung

**Status** Angenommen  
**Beteiligte** Beitragende und Moderation  
**Voraussetzungen** Einreichen erfordert ein aktives angemeldetes Konto mit verifizierter E-Mail. Freigaben erfordern berechtigte Moderation.

**Beschreibung und funktionale Regeln**

Vor dem Einreichen werden sämtliche Eingaben auf Vollständigkeit und formale Gültigkeit geprüft.

Insbesondere werden geprüft:

Vollständigkeit der Pflichtfelder.

Gültigkeit der geografischen Angaben.

Zulässigkeit der Klassifizierungswerte.

Format von E-Mail-Adressen und URLs.

Gültigkeit numerischer Angaben.

Übereinstimmung mit dem freigegebenen Datenmodell.

Fehlerhafte Eingaben werden verständlich gekennzeichnet. Bereits eingegebene Informationen bleiben bei Validierungsfehlern erhalten.

Die Validierung erfolgt sowohl clientseitig als auch serverseitig.

**Abnahmekriterium** Reiche pro Kategorie einen ungültigen Wert im Formular und direkt am Backend ein. Ungültige Daten werden abgewiesen und das Formular behält Eingaben samt verständlicher Fehleranzeige.

**Abhängigkeiten** [FR-0063](#fr-0063), [FR-0064](#fr-0064), [FR-0009](#fr-0009)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0066"></a>
### FR-0066 · Duplikaterkennung

**Status** Angenommen  
**Beteiligte** Beitragende und Moderation  
**Voraussetzungen** Ein neuer Streckenentwurf und bestehende Vergleichsdatensätze.

**Beschreibung und funktionale Regeln**

Vor dem Einreichen einer neuen Rennstrecke prüft trackdb, ob möglicherweise bereits ein entsprechender Datensatz existiert.

Dabei werden insbesondere folgende Kriterien berücksichtigt:

Geografische Nähe.

Rennstreckenname.

Betreiberorganisation.

Anschrift.

Streckentyp.

Potenziell übereinstimmende Rennstrecken werden angezeigt.

Eine geografische Übereinstimmung allein verhindert keine Einreichung, da mehrere eigenständige Rennstrecken am selben Standort existieren können.

Die abschließende Entscheidung über mögliche Duplikate liegt bei der Moderation.

**Abnahmekriterium** Reiche verschiedene Strecken am selben Punkt und eine mögliche Dublette ein. Kandidaten werden angezeigt, identische Koordinaten allein blockieren nicht und die Moderation entscheidet.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0021](#fr-0021), [FR-0028](#fr-0028), [FR-0063](#fr-0063)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0067"></a>
### FR-0067 · Vorschau neuer Einreichungen

**Status** Angenommen  
**Beteiligte** Beitragende und Moderation  
**Voraussetzungen** Einreichen erfordert ein aktives angemeldetes Konto mit verifizierter E-Mail. Freigaben erfordern berechtigte Moderation.

**Beschreibung und funktionale Regeln**

Vor dem endgültigen Einreichen können Nutzer*innen eine Vorschau des Rennstreckeneintrags aufrufen.

Die Vorschau entspricht hinsichtlich der dargestellten Informationen dem späteren öffentlichen Rennstreckeneintrag.

Nutzer*innen können zur Bearbeitung zurückkehren, ohne bereits eingegebene Informationen zu verlieren.

**Abnahmekriterium** Erfasse einen vollständigen Datensatz, prüfe die öffentlichen Vorschaufelder und vergleiche nach der Rückkehr alle Eingaben.

**Abhängigkeiten** [FR-0014](#fr-0014), [FR-0063](#fr-0063)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0068"></a>
### FR-0068 · Einreichung neuer Rennstrecken

**Status** Angenommen  
**Beteiligte** Einreichende Person  
**Voraussetzungen** Einreichen erfordert ein aktives angemeldetes Konto mit verifizierter E-Mail. Freigaben erfordern berechtigte Moderation.

**Beschreibung und funktionale Regeln**

Neue Rennstrecken werden zunächst als unveröffentlichte Einreichungen gespeichert.

Für eine Einreichung gelten folgende Voraussetzungen:

Aktives Benutzerkonto.

Erfolgreiche Authentifizierung.

Verifizierte E-Mail-Adresse.

Erfolgreiche Datenvalidierung.

Nach erfolgreicher Einreichung erhalten Nutzer*innen eine Bestätigung.

Die Rennstrecke erscheint erst nach Freigabe durch die Moderation im öffentlichen Verzeichnis.

**Abnahmekriterium** Reiche einen gültigen Datensatz verifiziert ein. Die Bestätigung erscheint und Gäste finden ihn vor Freigabe nicht. Varianten ohne Verifizierung oder mit ungültigen Daten werden abgewiesen.

**Abhängigkeiten** [FR-0053](#fr-0053), [FR-0054](#fr-0054), [FR-0059](#fr-0059), [FR-0065](#fr-0065)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0069"></a>
### FR-0069 · Einreichungsstatus

**Status** Angenommen  
**Beteiligte** Beitragende und Moderation  
**Voraussetzungen** Einreichen erfordert ein aktives angemeldetes Konto mit verifizierter E-Mail. Freigaben erfordern berechtigte Moderation.

**Beschreibung und funktionale Regeln**

Im persönlichen Verwaltungsbereich sind die Status Entwurf, Prüfung ausstehend, Überarbeitung erforderlich, Freigegeben, Abgelehnt und Zurückgezogen für eigene Einreichungen erkennbar. Der Entwurfsstatus bleibt privat. Bei Ablehnung oder angeforderter Überarbeitung ist eine Begründung erforderlich.

**Abnahmekriterium** Prüfe jede Statusanzeige im Verwaltungsbereich. Ablehnung und angeforderte Überarbeitung ohne Begründung werden abgewiesen.

**Abhängigkeiten** [FR-0058](#fr-0058), [FR-0068](#fr-0068), [FR-0074](#fr-0074)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0070"></a>
### FR-0070 · Einreichungsverwaltung

**Status** Angenommen  
**Beteiligte** Beitragende und Moderation  
**Voraussetzungen** Einreichen erfordert ein aktives angemeldetes Konto mit verifizierter E-Mail. Freigaben erfordern berechtigte Moderation.

**Beschreibung und funktionale Regeln**

Nutzer*innen können ihre noch nicht abschließend bearbeiteten Einreichungen verwalten.

| Funktion | Pending | Changes Requested |
| --- | --- | --- |
| Einreichung einsehen | Ja | Ja |
| Einreichung bearbeiten | Ja | Ja |
| Einreichung zurückziehen | Ja | Ja |
| Erneut zur Prüfung einreichen | – | Ja |

Änderungen an einer bereits zur Prüfung eingereichten Rennstrecke müssen für die Moderation erkennbar sein.

**Abnahmekriterium** Ändere einen offenen Vorgang und prüfe die erkennbare Änderung für die Moderation. Fordere Überarbeitung an, reiche erneut ein und prüfe Rückzug aus beiden offenen Zuständen.

**Abhängigkeiten** [FR-0069](#fr-0069)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0071"></a>
### FR-0071 · Rennstreckenveröffentlichung

**Status** Angenommen  
**Beteiligte** Moderation und einreichende Person  
**Voraussetzungen** Berechtigte Moderation gibt eine validierte ausstehende Einreichung frei.

**Beschreibung und funktionale Regeln**

Nach Freigabe durch die Moderation wird die Rennstrecke veröffentlicht.

Dabei werden folgende Aktionen als zusammengehöriger Vorgang ausgeführt:

Erstellung des veröffentlichten Rennstreckendatensatzes.

Zuweisung der dauerhaften Rennstreckenkennung.

Bereitstellung des dauerhaften Rennstreckenlinks.

Aktualisierung des Einreichungsstatus.

Vergabe der Bearbeitungsrechte.

Eine unvollständige Veröffentlichung muss verhindert werden.

**Abnahmekriterium** Gib einen offenen Eintrag frei und prüfe Datensatz, Kennung, URL, Status und Rechte. Bei einem ausgelösten Fehler entsteht keine Teilveröffentlichung.

**Abhängigkeiten** [FR-0016](#fr-0016), [FR-0020](#fr-0020), [FR-0068](#fr-0068), [FR-0072](#fr-0072)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0072"></a>
### FR-0072 · Erstmalige Rechtevergabe

**Status** Angenommen  
**Beteiligte** Einreichende Person und Veröffentlichungsvorgang  
**Voraussetzungen** Eine neue Strecke wurde erfolgreich freigegeben und veröffentlicht.

**Beschreibung und funktionale Regeln**

Entsprechend der bereits freigegebenen Anforderung zur erstmaligen Rechtevergabe erhält die einreichende Person nach erfolgreicher Veröffentlichung automatisch die Bearbeitungsrechte für die Rennstrecke.

Weitere Bearbeitungsrechte können entsprechend den Regelungen zur Streckenverwaltung vergeben werden.

**Abnahmekriterium** Veröffentliche eine Strecke und prüfe die automatische Zuweisung nur für diesen Datensatz. Vor Veröffentlichung besteht die Zuweisung nicht.

**Abhängigkeiten** [FR-0007](#fr-0007), [FR-0068](#fr-0068), [FR-0087](#fr-0087)  
**Zugehörige Entscheidungen** [DEC-0026](../decisions/decision-register.de.md#dec-0026)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0073"></a>
### FR-0073 · Einreichungsbenachrichtigungen

**Status** Angenommen  
**Beteiligte** Beitragende und Moderation  
**Voraussetzungen** Einreichen erfordert ein aktives angemeldetes Konto mit verifizierter E-Mail. Freigaben erfordern berechtigte Moderation.

**Beschreibung und funktionale Regeln**

Nutzer*innen werden über relevante Statusänderungen ihrer Einreichungen informiert.

| Ereignis | Benachrichtigung |
| --- | --- |
| Erfolgreiche Einreichung | Ja |
| Überarbeitung erforderlich | Ja |
| Freigabe | Ja |
| Ablehnung | Ja |
| Veröffentlichung | Ja |

Benachrichtigungen sollen zunächst im persönlichen Verwaltungsbereich und ergänzend per E-Mail bereitgestellt werden.

Die technische Umsetzung des Benachrichtigungssystems bleibt offen.

**Abnahmekriterium** Löse jedes genannte Ereignis aus und prüfe die zugehörige Nachricht im Verwaltungsbereich und per E-Mail.

**Abhängigkeiten** [FR-0058](#fr-0058), [FR-0069](#fr-0069), [FR-0162](#fr-0162)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0074"></a>
### FR-0074 · Entwürfe neuer Einreichungen

**Status** Angenommen  
**Beteiligte** Beitragende und Moderation  
**Voraussetzungen** Einreichen erfordert ein aktives angemeldetes Konto mit verifizierter E-Mail. Freigaben erfordern berechtigte Moderation.

**Beschreibung und funktionale Regeln**

Nutzer*innen können unvollständige Rennstreckeneinträge als private Entwürfe speichern.

Entwürfe sind ausschließlich für die jeweilige Person zugänglich.

Entwürfe können zu einem späteren Zeitpunkt weiterbearbeitet werden.

Entwürfe können gelöscht werden.

Entwürfe unterliegen noch keiner vollständigen Pflichtfeldvalidierung.

Entwürfe erscheinen nicht in der Moderationswarteschlange.

Erst durch ausdrückliches Einreichen beginnt der Moderationsprozess.

Der Status Draft wird entsprechend ergänzt.

**Abnahmekriterium** Speichere einen unvollständigen Entwurf und setze ihn später fort. Ein anderes Konto und die Moderation sehen ihn nicht. Prüfe Löschen und ausdrückliches Einreichen getrennt.

**Abhängigkeiten** [FR-0054](#fr-0054), [FR-0063](#fr-0063)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Rennstreckenbearbeitung

Abschnitt 7.11. Freigabe auf Seite 60.

<a id="fr-0075"></a>
### FR-0075 · Bearbeitungsberechtigung

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche, Moderation und andere Aufrufende  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

Veröffentlichte Rennstreckendatensätze können ausschließlich durch entsprechend berechtigte Benutzerkonten bearbeitet werden.

| Rolle | Bearbeitungsmöglichkeit |
| --- | --- |
| Guest | Keine |
| Registered User | Keine |
| Track Owner | Änderungen an zugewiesenen Rennstrecken einreichen |
| Moderator | Rennstreckendaten unmittelbar korrigieren |
| Administrator | Keine, sofern keine zusätzlichen Bearbeitungsrechte bestehen |

Die Berechtigungen werden für jeden Rennstreckendatensatz individuell geprüft.

**Abnahmekriterium** Prüfe zugewiesene und nicht zugewiesene Konten sowie Gäste, Moderation und reine Administration an derselben Strecke. Nur die jeweils zulässigen Aktionen gelingen.

**Abhängigkeiten** [FR-0007](#fr-0007), [FR-0008](#fr-0008), [FR-0009](#fr-0009), [FR-0087](#fr-0087)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0076"></a>
### FR-0076 · Bearbeitungsformular

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche und Moderation  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

Für die Bearbeitung einer Rennstrecke wird grundsätzlich dasselbe Formular wie für die Anlage einer neuen Rennstrecke verwendet.

Sämtliche bestehenden Informationen werden vorausgefüllt.

Alle durch Nutzer*innen verwaltbaren Attribute können geändert werden.

Pflichtfelder und Validierungsregeln entsprechen denen der Rennstreckenanlage.

Systemseitig verwaltete Attribute sind nicht veränderbar.

Die eindeutige Rennstreckenkennung bleibt unverändert.

**Abnahmekriterium** Öffne einen bestehenden Eintrag und prüfe Vorbelegung und gleiche Regeln wie bei der Anlage. Eine Anfrage zur Kennungsänderung wird abgewiesen.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0063](#fr-0063), [FR-0065](#fr-0065), [FR-0075](#fr-0075)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0077"></a>
### FR-0077 · Änderungsentwürfe

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche und Moderation  
**Voraussetzungen** Das Konto darf die Strecke bearbeiten und möchte einen privaten Vorschlag speichern.

**Beschreibung und funktionale Regeln**

Streckenverantwortliche können Änderungen zunächst als private Entwürfe speichern.

Für Änderungsentwürfe gelten dieselben grundlegenden Regeln wie für Entwürfe neuer Rennstrecken gemäß FR-0074.

Die veröffentlichten Rennstreckeninformationen bleiben unverändert.

**Abnahmekriterium** Speichere einen unvollständigen Änderungsentwurf und setze ihn selbst fort. Veröffentlichte Werte und Moderationswarteschlange bleiben unverändert.

**Abhängigkeiten** [FR-0074](#fr-0074), [FR-0075](#fr-0075)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0078"></a>
### FR-0078 · Änderungsvalidierung

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche und Moderation  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

Änderungen unterliegen denselben Validierungsregeln wie neue Rennstreckeneinreichungen.

Zusätzlich wird geprüft, ob:

Der betreffende Rennstreckendatensatz weiterhin existiert.

Die erforderlichen Bearbeitungsrechte weiterhin bestehen.

Der zugrunde liegende Datensatz zwischenzeitlich verändert wurde.

Tatsächlich mindestens eine Änderung vorgenommen wurde.

Einreichungen ohne Änderungen sind nicht zulässig.

**Abnahmekriterium** Prüfe unveränderte Einreichung, fehlende Strecke, entzogene Rechte und veraltete Ausgangsdaten. Die ersten drei Fälle werden abgewiesen und die geänderte Grundlage wird erkannt.

**Abhängigkeiten** [FR-0065](#fr-0065), [FR-0075](#fr-0075), [FR-0082](#fr-0082)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0079"></a>
### FR-0079 · Änderungsvorschau

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche und Moderation  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

Vor dem Einreichen können Streckenverantwortliche die vorgeschlagenen Änderungen überprüfen.

Dabei stehen zwei Darstellungsformen zur Verfügung:

| Ansicht | Inhalt |
| --- | --- |
| Preview | Vollständiger Rennstreckeneintrag nach Übernahme der Änderungen |
| Changes | Gegenüberstellung der bisherigen und vorgeschlagenen Attributwerte |

Beispiel:

| Attribut | Bisher | Vorgeschlagen |
| --- | --- | --- |
| Track Surface | Asphalt | Asphalt, Carpet |
| Track Scale | 1:10 | 1:10, 1:12 |
| Email | Nicht geändert | Nicht geändert |
| Track Length | 180 m | 195 m |

Geänderte, hinzugefügte und entfernte Informationen müssen eindeutig erkennbar sein.

**Abnahmekriterium** Bereite Änderung, Ergänzung und Entfernung vor. Die Vorschau zeigt das Ergebnis und der Vergleich unterscheidet alle drei Fälle.

**Abhängigkeiten** [FR-0067](#fr-0067), [FR-0076](#fr-0076)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0080"></a>
### FR-0080 · Änderungseinreichung

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche und Moderation  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

Änderungen werden zunächst als unveröffentlichte Änderungseinreichungen gespeichert.

Bis zur Freigabe durch die Moderation gilt:

Der veröffentlichte Datensatz bleibt unverändert.

Die vorgeschlagenen Änderungen sind nicht öffentlich sichtbar.

Die Änderungseinreichung ist für die einreichende Person und die zuständige Moderation zugänglich.

Die Veröffentlichung erfolgt erst nach erfolgreicher Freigabe.

**Abnahmekriterium** Reiche eine Änderung ein und prüfe als einreichende Person, Moderation und Gast. Nur Berechtigte sehen den Vorschlag, Gäste sehen den bisher veröffentlichten Stand.

**Abhängigkeiten** [FR-0075](#fr-0075), [FR-0078](#fr-0078), [FR-0117](#fr-0117)  
**Zugehörige Entscheidungen** [DEC-0026](../decisions/decision-register.de.md#dec-0026)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0081"></a>
### FR-0081 · Status von Änderungseinreichungen

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche und Moderation  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

Für Änderungseinreichungen gelten dieselben Bearbeitungszustände wie für neue Rennstreckeneinreichungen.

| Englisch | Deutsch |
| --- | --- |
| Draft | Entwurf |
| Pending | Prüfung ausstehend |
| Changes Requested | Überarbeitung erforderlich |
| Approved | Freigegeben |
| Rejected | Abgelehnt |
| Withdrawn | Zurückgezogen |

Auch die Anforderungen zur Verwaltung eigener Einreichungen und zu Benachrichtigungen gelten entsprechend.

**Abnahmekriterium** Prüfe die sechs Zustände und vergleiche Verwaltung und Benachrichtigungen mit den entsprechenden neuen Einreichungen.

**Abhängigkeiten** [FR-0069](#fr-0069), [FR-0070](#fr-0070), [FR-0073](#fr-0073), [FR-0077](#fr-0077), [FR-0080](#fr-0080)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0082"></a>
### FR-0082 · Gleichzeitige Bearbeitung

**Status** Angenommen  
**Beteiligte** Mehrere Streckenverantwortliche und Moderation  
**Voraussetzungen** Zwei Vorschläge betreffen denselben veröffentlichten Datensatz oder der Ausgangsstand ändert sich nach Einreichung.

**Beschreibung und funktionale Regeln**

Mehrere Streckenverantwortliche können unabhängig voneinander Änderungen an derselben Rennstrecke vorbereiten und einreichen.

Dabei muss verhindert werden, dass zwischenzeitlich veröffentlichte Änderungen unbeabsichtigt überschrieben werden.

| Situation | Vorgeschlagenes Verhalten |
| --- | --- |
| Unterschiedliche Attribute geändert | Änderungen können unabhängig übernommen werden |
| Dasselbe Attribut geändert | Konflikt muss geprüft und aufgelöst werden |
| Bearbeitungsrechte entzogen Einreichung werden verhindert | Weitere Bearbeitung und Veröffentlichung der betreffenden |
| Rennstrecke zwischenzeitlich | Erneute Prüfung erforderlich |

archiviert Konflikte dürfen nicht automatisch durch das Überschreiben neuerer Informationen aufgelöst werden.

**Abnahmekriterium** Prüfe unabhängige und kollidierende Vorschläge, danach Rechteentzug und zwischenzeitliche Archivierung. Unabhängige Werte bleiben erhalten, Konflikte brauchen Klärung, entzogene Änderungen werden nicht veröffentlicht und archivierte Ziele werden erneut geprüft.

**Abhängigkeiten** [FR-0075](#fr-0075), [FR-0078](#fr-0078), [FR-0087](#fr-0087)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0083"></a>
### FR-0083 · Veröffentlichung von Änderungen

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche und Moderation  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

Nach Freigabe durch die Moderation werden die genehmigten Änderungen in den veröffentlichten Rennstreckendatensatz übernommen.

Dabei bleiben folgende Informationen erhalten:

Eindeutige Rennstreckenkennung.

Dauerhafte Rennstrecken-URL.

Zugewiesene Bearbeitungsrechte.

Ursprünglicher Erstellungszeitpunkt.

Bestehende Verknüpfungen mit anderen Datensätzen.

Der Zeitpunkt der letzten Aktualisierung wird entsprechend angepasst.

Die Aktualisierung des Datensatzes und des Einreichungsstatus muss als zusammengehöriger Vorgang erfolgen.

**Abnahmekriterium** Gib eine Änderung frei und prüfe die zu erhaltenden Angaben, neue Werte, Zeitstempel und Status. Bei Fehler bleibt keine Teiländerung zurück.

**Abhängigkeiten** [FR-0016](#fr-0016), [FR-0020](#fr-0020), [FR-0026](#fr-0026), [FR-0080](#fr-0080), [FR-0082](#fr-0082)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0084"></a>
### FR-0084 · Änderungshistorie

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche und Moderation  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

trackdb führt eine interne Änderungshistorie für veröffentlichte Rennstreckendatensätze.

| Attribut | Englisch |
| --- | --- |
| Änderungszeitpunkt | Revision Timestamp |
| Geänderte Attribute | Changed Attributes |
| Vorherige Werte | Previous Values |
| Neue Werte | New Values |
| Einreichende Person | Submitted By |
| Freigebende Person | Approved By |
| Zugehörige Einreichung | Related Submission |
| Änderungsbegründung | Revision Reason |

Auch unmittelbare Korrekturen durch die Moderation werden protokolliert.

Die vollständige Änderungshistorie ist nicht öffentlich zugänglich. Personenbezogene Referenzen unterliegen dem späteren Datenschutzund Löschkonzept.

**Abnahmekriterium** Vergleiche Historieneinträge einer Freigabe und einer direkten Korrektur. Die zutreffenden Angaben sind vorhanden und Gäste sehen keine vollständige Historie.

**Abhängigkeiten** [FR-0083](#fr-0083), [FR-0121](#fr-0121)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0085"></a>
### FR-0085 · Wiederherstellung früherer Werte

**Status** Angenommen  
**Beteiligte** Moderation  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

Die Moderation kann frühere Attributwerte anhand der Änderungshistorie wiederherstellen.

Eine Wiederherstellung erzeugt einen neuen Änderungseintrag. Die bisherige Änderungshistorie bleibt erhalten.

Dadurch können fehlerhafte Änderungen rückgängig gemacht werden, ohne die Nachvollziehbarkeit der Datenpflege zu beeinträchtigen.

**Abnahmekriterium** Stelle einen alten Wert wieder her und prüfe Datensatz sowie neuen Historieneintrag. Frühere Einträge bleiben erhalten.

**Abhängigkeiten** [FR-0004](#fr-0004), [FR-0084](#fr-0084)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0086"></a>
### FR-0086 · Änderungen des Betriebszustands

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche und Moderation  
**Voraussetzungen** Verwende den betroffenen Datensatz und prüfe jeweils Rolle, streckenbezogene Berechtigung und Einreichungsstatus.

**Beschreibung und funktionale Regeln**

Streckenverantwortliche können Änderungen des Betriebszustands einer Rennstrecke einreichen.

Unterstützt werden die bereits freigegebenen Zustände:

Active Temporarily Closed Permanently Closed Auch Änderungen des Betriebszustands unterliegen der Moderationspflicht.

Eine dauerhaft geschlossene Rennstrecke wird archiviert. Eine archivierte Rennstrecke kann bei Wiedereröffnung erneut aktiviert werden.

Streckenverantwortliche können veröffentlichte Rennstreckendatensätze nicht eigenständig löschen.

**Abnahmekriterium** Reiche als streckenverantwortliche Person eine dauerhafte Schließung ein. Der öffentliche Status ändert sich erst nach Freigabe, Reaktivierung bleibt möglich und direktes Löschen scheitert.

**Abhängigkeiten** [FR-0025](#fr-0025), [FR-0029](#fr-0029), [FR-0075](#fr-0075), [FR-0080](#fr-0080), [FR-0123](#fr-0123)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Streckeninhaberschaft

Abschnitt 7.12. Freigabe auf Seite 69.

<a id="fr-0087"></a>
### FR-0087 · Modell der Streckeninhaberschaft

**Status** Angenommen  
**Beteiligte** Antragstellende, Streckenverantwortliche und Administration  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Bearbeitungsrechte werden einzelnen Benutzerkonten für bestimmte Rennstreckendatensätze zugewiesen.

Entsprechend den bereits freigegebenen Anforderungen gelten folgende Regeln:

Ein Benutzerkonto kann mehrere Rennstrecken verwalten.

Eine Rennstrecke kann mehrere Streckenverantwortliche besitzen.

Eine Rennstrecke kann ohne zugewiesene Streckenverantwortliche existieren.

Alle Streckenverantwortlichen einer Rennstrecke besitzen gleichwertige Bearbeitungsrechte.

Änderungen unterliegen weiterhin der Moderationspflicht.

Eine Betreiberorganisation benötigt zunächst kein eigenständiges Organisationskonto.

Solche Konten bleiben der späteren Erweiterung um Clubprofile vorbehalten.

**Abnahmekriterium** Weise mehrere gleichberechtigte Konten zu, entferne alle und weise einem Konto zwei Strecken zu. Rechte bleiben unabhängig von Betrieb und Clubverknüpfung. Moderation bleibt erforderlich.

**Abhängigkeiten** [FR-0007](#fr-0007), [FR-0023](#fr-0023), [FR-0080](#fr-0080)  
**Zugehörige Entscheidungen** [DEC-0026](../decisions/decision-register.de.md#dec-0026), [RC-0006](../decisions/decision-register.de.md#rc-0006)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0088"></a>
### FR-0088 · Antrag auf Bearbeitungsrechte

**Status** Angenommen  
**Beteiligte** Antragstellende  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Aktive, angemeldete und per E-Mail verifizierte Konten können Bearbeitungsrechte für veröffentlichte Strecken beantragen. Dies gilt auch bei bestehenden Streckenverantwortlichen, deren Zustimmung für den Antrag nicht erforderlich ist.

**Abnahmekriterium** Beantrage Rechte für eine Strecke mit und eine ohne Verantwortliche. Beide gehen ohne Zustimmung bestehender Rechteinhabender an die Administration. Ein nicht verifizierter Antrag scheitert.

**Abhängigkeiten** [FR-0053](#fr-0053), [FR-0059](#fr-0059), [FR-0087](#fr-0087)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0089"></a>
### FR-0089 · Antragsinformationen

**Status** Angenommen  
**Beteiligte** Antragstellende, Streckenverantwortliche und Administration  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Ein Antrag auf Bearbeitungsrechte enthält folgende Informationen:

| Attribut | Englisch | Pflichtfeld |
| --- | --- | --- |
| Rennstreckenkennung | Track ID | Ja |
| Antragstellendes Benutzerkonto | Applicant | Ja |
| Beziehung zur Rennstrecke | Relationship to Track | Ja |
| Begründung | Reason | Ja |
| Nachweis | Supporting Evidence | Nein |
| Antragszeitpunkt | Requested At | Automatisch |
| Antragsstatus | Request Status | Automatisch |

Die folgenden Beziehungen stehen zur Auswahl:

| Englisch | Deutsch |
| --- | --- |
| Track Operator | Streckenbetrieb |
| Club Representative | Vereinsvertretung |
| Club Member | Vereinsmitglied |
| Track Maintainer | Streckenpflege |
| Regular Driver | Regelmäßig fahrende Person |
| Other | Sonstige |

Die Auswahl einer Beziehung begründet keinen automatischen Anspruch auf Bearbeitungsrechte.

**Abnahmekriterium** Reiche für jede Beziehung einen Antrag mit Begründung und ohne Nachweis ein. Metadaten entstehen automatisch und Bearbeitungsrechte erst nach Entscheidung.

**Abhängigkeiten** [FR-0088](#fr-0088)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0090"></a>
### FR-0090 · Prüfung von Rechteanträgen

**Status** Angenommen  
**Beteiligte** Administration und Antragstellende  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Die Administration prüft Anträge auf Bearbeitungsrechte.

Zur Überprüfung können insbesondere folgende Informationen herangezogen werden:

Bestätigung durch die Betreiberorganisation.

Kommunikation über veröffentlichte Kontaktadressen.

Nachweise über eine Vereinsmitgliedschaft oder Vertretungsberechtigung.

Stellungnahmen bestehender Streckenverantwortlicher.

Sonstige nachvollziehbare Informationen.

Die Administration kann zusätzliche Nachweise anfordern.

Nachweise werden nicht öffentlich zugänglich gemacht. Ihre Speicherung und Löschung werden im Datenschutzkonzept geregelt.

**Abnahmekriterium** Fordere weitere Nachweise an und prüfe, dass die antragstellende Person sie einreichen kann und Gäste keinen Zugriff haben. Dokumentiere eine Prüfung anhand einer zulässigen Quelle.

**Abhängigkeiten** [FR-0005](#fr-0005), [FR-0089](#fr-0089)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0091"></a>
### FR-0091 · Status von Rechteanträgen

**Status** Angenommen  
**Beteiligte** Antragstellende, Streckenverantwortliche und Administration  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Anträge auf Bearbeitungsrechte besitzen folgende Bearbeitungszustände:

| Englisch | Deutsch |
| --- | --- |
| Pending | Prüfung ausstehend |
| Additional Information Requested | Weitere Informationen erforderlich |
| Approved | Genehmigt |
| Rejected | Abgelehnt |
| Withdrawn | Zurückgezogen |

Antragstellende können den aktuellen Status im persönlichen Verwaltungsbereich einsehen.

Bei einer Ablehnung oder Anforderung zusätzlicher Informationen muss die Administration eine Begründung hinterlegen.

**Abnahmekriterium** Prüfe alle Zustände aus Sicht der antragstellenden Person. Ablehnung und Rückfrage ohne Begründung werden abgewiesen.

**Abhängigkeiten** [FR-0058](#fr-0058), [FR-0089](#fr-0089), [FR-0090](#fr-0090)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0092"></a>
### FR-0092 · Verwaltung eigener Rechteanträge

**Status** Angenommen  
**Beteiligte** Antragstellende  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Antragstellende können ihre eigenen, noch nicht abschließend bearbeiteten Anträge verwalten.

| Funktion | Verfügbar |
| --- | --- |
| Antrag einsehen | Ja |
| Angaben ergänzen | Ja |
| Nachweise ergänzen | Ja |
| Antrag zurückziehen | Ja |
| Erneut zur Prüfung einreichen | Ja |
| Eigenständig genehmigen | Nein |

Mehrere gleichzeitig offene Anträge desselben Benutzerkontos für dieselbe Rennstrecke sind nicht zulässig.

**Abnahmekriterium** Ergänze einen offenen Antrag und reiche ihn erneut ein. Eigene Genehmigung und ein zweiter gleichzeitig offener Antrag scheitern. Prüfe den Status nach Rückzug.

**Abhängigkeiten** [FR-0089](#fr-0089), [FR-0091](#fr-0091)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0093"></a>
### FR-0093 · Vergabe von Bearbeitungsrechten

**Status** Angenommen  
**Beteiligte** Antragstellende, Streckenverantwortliche und Administration  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Die Administration kann Bearbeitungsrechte erstmals vergeben, ergänzen, übertragen und entziehen. Bei Veröffentlichung einer neuen Strecke bleibt die automatische Erstvergabe bestehen. Streckenverantwortliche können selbst keine Rechte vergeben.

**Abnahmekriterium** Prüfe die vier administrativen Vorgänge und weise dieselben Versuche eines regulären Rechtekontos ab. Bei neuer Veröffentlichung erfolgt die automatische Erstvergabe.

**Abhängigkeiten** [FR-0005](#fr-0005), [FR-0072](#fr-0072), [FR-0087](#fr-0087)  
**Zugehörige Entscheidungen** [DEC-0026](../decisions/decision-register.de.md#dec-0026)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0094"></a>
### FR-0094 · Übertragung von Bearbeitungsrechten

**Status** Angenommen  
**Beteiligte** Administration, bisheriges und neues Rechtekonto  
**Voraussetzungen** Das bisherige Konto besitzt die Rechte. Die Administration ist zur Übertragung berechtigt.

**Beschreibung und funktionale Regeln**

Bearbeitungsrechte können von einem Benutzerkonto auf ein anderes übertragen werden.

Eine Übertragung unterscheidet sich von der ergänzenden Vergabe weiterer Bearbeitungsrechte.

| Benutzerkonto | Ergänzende Vergabe | Übertragung |
| --- | --- | --- |
| Bisher verantwortliches Konto | Behält Rechte | Verliert Rechte |
| Neu verantwortliches Konto | Erhält Rechte | Erhält Rechte |
| Weitere verantwortliche Konten | Unverändert | Unverändert |

Die Übertragung wird durch die Administration durchgeführt.

Der Entzug und die Neuvergabe der betreffenden Berechtigungen müssen als zusammengehöriger Vorgang erfolgen.

**Abnahmekriterium** Beginne mit zwei zugewiesenen Konten. Vergleiche Ergänzung und Übertragung und prüfe die verbleibenden Rechte. Eine fehlgeschlagene Übertragung bleibt ohne Teiländerung.

**Abhängigkeiten** [FR-0087](#fr-0087), [FR-0093](#fr-0093)  
**Zugehörige Entscheidungen** [DEC-0026](../decisions/decision-register.de.md#dec-0026)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0095"></a>
### FR-0095 · Entzug von Bearbeitungsrechten

**Status** Angenommen  
**Beteiligte** Antragstellende, Streckenverantwortliche und Administration  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Die Administration kann einzelne Bearbeitungsrechte begründet und intern dokumentiert entziehen, etwa auf Antrag, beim Ausscheiden aus einer Betreiberorganisation, bei unberechtigter Inanspruchnahme, Missbrauch oder wiederholt nachweislich falschen Angaben. Eine Kontosperrung setzt Rechte vorübergehend außer Kraft. Nach Aufhebung werden fortbestehende Rechte wieder wirksam. Kontolöschung entzieht sie dauerhaft. Andere Berechtigungen bleiben grundsätzlich unberührt.

**Abnahmekriterium** Entziehe eine Zuweisung begründet und prüfe die übrigen Rechte. Vergleiche Sperre und Reaktivierung ohne separaten Entzug mit einer Kontolöschung.

**Abhängigkeiten** [FR-0059](#fr-0059), [FR-0060](#fr-0060), [FR-0087](#fr-0087), [FR-0099](#fr-0099), [FR-0134](#fr-0134)  
**Zugehörige Entscheidungen** [DEC-0026](../decisions/decision-register.de.md#dec-0026), [RC-0001](../decisions/decision-register.de.md#rc-0001)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0096"></a>
### FR-0096 · Freiwillige Abgabe von Bearbeitungsrechten

**Status** Angenommen  
**Beteiligte** Streckenverantwortliche  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Streckenverantwortliche können ihre eigenen Bearbeitungsrechte freiwillig abgeben.

Die Abgabe erfordert eine ausdrückliche Bestätigung.

Andere Streckenverantwortliche behalten ihre Berechtigungen.

Der Rennstreckendatensatz bleibt veröffentlicht.

Offene Änderungseinreichungen der betreffenden Person werden nicht mehr zur Veröffentlichung zugelassen.

Eine freiwillige Abgabe erfordert keine Genehmigung durch die Administration.

**Abnahmekriterium** Gib eine Zuweisung mit offener Änderung bestätigt ab. Öffentlicher Zugriff und weitere Rechte bleiben bestehen, die offene Änderung kann nicht veröffentlicht werden.

**Abhängigkeiten** [FR-0082](#fr-0082), [FR-0087](#fr-0087)  
**Zugehörige Entscheidungen** [DEC-0026](../decisions/decision-register.de.md#dec-0026)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0097"></a>
### FR-0097 · Priorität bei Rechteanträgen

**Status** Angenommen  
**Beteiligte** Antragstellende, Streckenverantwortliche und Administration  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Bei konkurrierenden Ansprüchen auf Bearbeitungsrechte wird die tatsächliche Beziehung zur Rennstrecke berücksichtigt.

Für die Priorisierung gilt:

Priorität Personenkreis 1 Autorisierte Vertretung der Betreiberorganisation 2 Durch die Betreiberorganisation mit der Datenpflege beauftragte Personen 3 Vereinsmitglieder und an der Streckenpflege beteiligte Personen 4 Regelmäßig auf der Rennstrecke fahrende Personen 5 Sonstige Mitglieder der trackdb-Community Eine nachgewiesene Vertretungsberechtigung der Betreiberorganisation soll bei konkurrierenden Ansprüchen grundsätzlich Vorrang besitzen.

Die bloße erstmalige Einreichung einer Rennstrecke begründet keinen dauerhaften Vorrang gegenüber der tatsächlichen Betreiberorganisation.

Die abschließende Entscheidung liegt bei der Administration.

**Abnahmekriterium** Vergleiche Anträge der ursprünglich einreichenden Person und einer nachgewiesenen Betreibervertretung. Prüfe Nachweis und Vorrang in der administrativen Entscheidung.

**Abhängigkeiten** [FR-0023](#fr-0023), [FR-0090](#fr-0090)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0098"></a>
### FR-0098 · Benachrichtigungen zur Streckeninhaberschaft

**Status** Angenommen  
**Beteiligte** Antragstellende, Streckenverantwortliche und Administration  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Betroffene Nutzer*innen werden über relevante Änderungen der Streckeninhaberschaft informiert.

| Ereignis | Benachrichtigung |
| --- | --- |
| Erfolgreiche Antragstellung | Ja |
| Anforderung weiterer Informationen | Ja |
| Genehmigung eines Antrags | Ja |
| Ablehnung eines Antrags | Ja |
| Vergabe weiterer Bearbeitungsrechte für eine verwaltete Strecke | Ja |
| Übertragung eigener Bearbeitungsrechte | Ja |
| Entzug eigener Bearbeitungsrechte | Ja |
| Freiwillige Abgabe eigener Bearbeitungsrechte | Ja |

Benachrichtigungen erfolgen über den persönlichen Verwaltungsbereich und ergänzend per E-Mail.

**Abnahmekriterium** Löse alle genannten Ereignisse aus und prüfe für die jeweils betroffenen Konten Verwaltungsnachricht und E-Mail.

**Abhängigkeiten** [FR-0058](#fr-0058), [FR-0091](#fr-0091), [FR-0093](#fr-0093), [FR-0096](#fr-0096), [FR-0162](#fr-0162)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0099"></a>
### FR-0099 · Rechtehistorie

**Status** Angenommen  
**Beteiligte** Antragstellende, Streckenverantwortliche und Administration  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

trackdb führt eine interne Historie der Vergabe, Übertragung und des Entzugs von Bearbeitungsrechten.

| Attribut | Englisch |
| --- | --- |
| Rennstreckenkennung | Track ID |
| Vorgang | Ownership Action |
| Betroffenes Benutzerkonto | Affected User |
| Verantwortliches Benutzerkonto | Authorized By |
| Zeitpunkt | Timestamp |
| Begründung | Reason |
| Zugehöriger Antrag | Related Request |

Automatisch ausgeführte Vorgänge werden als solche gekennzeichnet.

Die Historie ist nicht öffentlich zugänglich und unterliegt den später festzulegenden Datenschutzund Aufbewahrungsregelungen.

**Abnahmekriterium** Vergleiche automatische Vergabe, Übertragung und Entzug in der Historie. Prüfe zugehörige Felder und fehlenden öffentlichen Zugriff.

**Abhängigkeiten** [FR-0087](#fr-0087), [FR-0093](#fr-0093)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0100"></a>
### FR-0100 · Rennstrecken ohne Verantwortliche

**Status** Angenommen  
**Beteiligte** Antragstellende, Streckenverantwortliche und Administration  
**Voraussetzungen** Verwende eine veröffentlichte Strecke. Anträge erfordern ein aktives, angemeldetes, verifiziertes Konto. Administrative Entscheidungen erfordern die entsprechende Rolle.

**Beschreibung und funktionale Regeln**

Rennstrecken ohne zugewiesene Streckenverantwortliche bleiben Bestandteil des Rennstreckenverzeichnisses.

Veröffentlichte Informationen bleiben zugänglich.

Die Moderation kann weiterhin Korrekturen vornehmen.

Registrierte Nutzer*innen können Bearbeitungsrechte beantragen.

Die Administration kann neue Streckenverantwortliche zuweisen.

Das Fehlen von Streckenverantwortlichen führt weder zur Archivierung noch zur Löschung einer Rennstrecke.

**Abnahmekriterium** Entferne die letzte Zuweisung einer aktiven Strecke. Sie bleibt öffentlich, korrigierbar und für Anträge und Zuweisungen verfügbar.

**Abhängigkeiten** [FR-0010](#fr-0010), [FR-0087](#fr-0087), [FR-0088](#fr-0088), [FR-0093](#fr-0093)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Meldesystem

Abschnitt 7.13. Freigabe auf Seite 76.

<a id="fr-0101"></a>
### FR-0101 · Rennstrecken melden

**Status** Angenommen  
**Beteiligte** Meldende Person  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

Aktive, authentifizierte Konten mit verifizierter E-Mail-Adresse können veröffentlichte und archivierte Rennstrecken aus Verzeichnis und Karte melden. Bearbeitungsrechte sind dafür nicht erforderlich.

**Abnahmekriterium** Melde als verifiziertes Konto ohne Bearbeitungsrechte aus Liste und Karte sowie eine archivierte Strecke. Gäste und unverifizierte Konten können nicht einreichen.

**Abhängigkeiten** [FR-0037](#fr-0037), [FR-0053](#fr-0053), [FR-0054](#fr-0054), [FR-0059](#fr-0059), [FR-0102](#fr-0102)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert. Zuvor als teilweise implementiert eingeschätzt.

<a id="fr-0102"></a>
### FR-0102 · Meldekategorien

**Status** Angenommen  
**Beteiligte** Meldende, Moderation und Administration für Kontovorgänge  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

Standardisierte Meldekategorien sind Fehlerhafte Informationen, Veraltete Informationen, Fehlerhafter Standort, Doppelter Rennstreckeneintrag, Vorübergehend geschlossen, Dauerhaft geschlossen, Wiedereröffnete Rennstrecke, Ungültige Kontaktinformationen, Nicht existierende Rennstrecke, Unangemessene Inhalte und Sonstiges. Auch archivierte Strecken können gemeldet werden.

**Abnahmekriterium** Prüfe sämtliche Kategorien und melde eine archivierte Strecke als wiedereröffnet.

**Abhängigkeiten** [FR-0025](#fr-0025), [FR-0029](#fr-0029)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0103"></a>
### FR-0103 · Meldungsinformationen

**Status** Angenommen  
**Beteiligte** Meldende, Moderation und Administration für Kontovorgänge  
**Voraussetzungen** Wähle eine Meldekategorie für eine veröffentlichte oder archivierte Strecke.

**Beschreibung und funktionale Regeln**

Eine Meldung enthält folgende Informationen:

| Attribut | Englisch | Pflichtfeld |
| --- | --- | --- |
| Meldungskennung | Report ID | Automatisch |
| Rennstreckenkennung | Track ID | Automatisch |
| Meldendes Benutzerkonto | Reported By | Automatisch |
| Meldekategorie | Report Category | Ja |
| Beschreibung | Description | Bedingt |
| Quellenangabe | Source | Nein |
| Erstellungszeitpunkt | Created At | Automatisch |
| Meldungsstatus | Report Status | Automatisch |

Eine ergänzende Beschreibung ist bei der Kategorie Other verpflichtend.

Quellenangaben können beispielsweise Links zu offiziellen Webseiten oder öffentlichen Mitteilungen der Betreiberorganisation enthalten.

**Abnahmekriterium** Reiche Sonstiges ohne und mit Beschreibung sowie eine andere Kategorie ohne Quelle ein. Prüfe Validierung und automatische Felder.

**Abhängigkeiten** [FR-0101](#fr-0101), [FR-0102](#fr-0102)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0104"></a>
### FR-0104 · Einreichen von Meldungen

**Status** Angenommen  
**Beteiligte** Meldende, Moderation und Administration für Kontovorgänge  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

Meldungen werden zur Prüfung durch die Moderation eingereicht.

Dabei gelten folgende Regeln:

Meldungen verändern den veröffentlichten Rennstreckendatensatz nicht unmittelbar.

Meldungen werden nicht öffentlich angezeigt.

Die meldende Person erhält eine Bestätigung.

Die Meldung erscheint in der Moderationswarteschlange.

Der gemeldete Rennstreckendatensatz bleibt bis zu einer ausdrücklichen Moderationsentscheidung unverändert.

Eine Meldung führt nicht automatisch zur Archivierung oder Löschung einer Rennstrecke.

**Abnahmekriterium** Reiche eine Schließungsmeldung ein und prüfe private Bestätigung, Warteschlange und unveränderten öffentlichen Datensatz bis zur Moderationsentscheidung.

**Abhängigkeiten** [FR-0101](#fr-0101), [FR-0103](#fr-0103), [FR-0114](#fr-0114)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0105"></a>
### FR-0105 · Meldungsstatus

**Status** Angenommen  
**Beteiligte** Meldende, Moderation und Administration für Kontovorgänge  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

Meldungen besitzen folgende Bearbeitungszustände:

| Englisch | Deutsch | Bedeutung |
| --- | --- | --- |
| Pending | Prüfung ausstehend | Meldung wurde eingereicht |
| In Review Additional Information Requested Weitere Informationen erforderlich Rückfragen bestehen | In Prüfung | Meldung wird bearbeitet |
| Resolved | Bearbeitet | Sachverhalt wurde geklärt |
| Dismissed | Abgewiesen | Keine Maßnahmen erforderlich |
| Withdrawn | Zurückgezogen | Meldung wurde zurückgezogen |

Bei einer abschließenden Bearbeitung oder Abweisung wird das Ergebnis durch die Moderation dokumentiert.

**Abnahmekriterium** Prüfe jeden Zustand und die Dokumentation des Ergebnisses bei Bearbeitung bzw. Abweisung.

**Abhängigkeiten** [FR-0104](#fr-0104), [FR-0112](#fr-0112)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0106"></a>
### FR-0106 · Verwaltung eigener Meldungen

**Status** Angenommen  
**Beteiligte** Meldende Person  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

Nutzer*innen können ihre eigenen Meldungen im persönlichen Verwaltungsbereich verwalten.

| Funktion | Verfügbar |
| --- | --- |
| Eigene Meldungen einsehen | Ja |
| Bearbeitungsstatus einsehen | Ja |
| Informationen ergänzen | Ja |
| Quellenangaben ergänzen | Ja |
| Offene Meldungen zurückziehen | Ja |
| Bearbeitungsergebnis einsehen | Ja |
| Abgeschlossene Meldungen verändern | Nein |

Abgeschlossene Meldungen können nicht eigenständig wieder geöffnet werden. Bei neuen Erkenntnissen kann eine weitere Meldung eingereicht werden.

**Abnahmekriterium** Ergänze eine offene Meldung und ziehe eine offene Meldung zurück. Abgeschlossene Meldungen bleiben unveränderbar und können durch eine neue Meldung ergänzt werden.

**Abhängigkeiten** [FR-0058](#fr-0058), [FR-0104](#fr-0104), [FR-0105](#fr-0105)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0107"></a>
### FR-0107 · Behandlung mehrfacher Meldungen

**Status** Angenommen  
**Beteiligte** Meldende, Moderation und Administration für Kontovorgänge  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

Mehrere Nutzer*innen können dieselbe Rennstrecke aus demselben Grund melden.

Die Moderation kann zusammengehörige Meldungen gemeinsam bearbeiten.

Dabei bleiben die einzelnen Meldungen und ihre jeweiligen meldenden Benutzerkonten nachvollziehbar.

Mehrere gleichzeitig offene Meldungen desselben Benutzerkontos für dieselbe Rennstrecke und denselben Sachverhalt sollen verhindert werden.

Die Anzahl der Meldungen allein entscheidet nicht über die Richtigkeit eines Sachverhalts.

**Abnahmekriterium** Melde denselben Sachverhalt über zwei Konten und wiederhole über eines. Die Wiederholung wird verhindert, beide ursprünglichen Meldungen bleiben nachvollziehbar und Gruppierung entscheidet den Sachverhalt nicht automatisch.

**Abhängigkeiten** [FR-0104](#fr-0104), [FR-0110](#fr-0110), [FR-0120](#fr-0120)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0108"></a>
### FR-0108 · Bearbeitungsergebnis von Meldungen

**Status** Angenommen  
**Beteiligte** Moderation  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

Die Moderation kann unterschiedliche Maßnahmen zur Bearbeitung einer Meldung ergreifen.

| Englisch | Deutsch |
| --- | --- |
| No Action Required | Keine Maßnahme erforderlich |
| Track Information Correction | Korrektur der Rennstreckeninformationen |
| Track Status Change | Änderung des Betriebszustands |
| Track Archiving | Archivierung |
| Track Reactivation | Reaktivierung |
| Duplicate Resolution | Bereinigung doppelter Datensätze |
| Additional Investigation | Weitere Untersuchung |

Maßnahmen werden entsprechend den bestehenden Berechtigungsregeln ausgeführt und intern dokumentiert.

Die konkrete Behandlung doppelter Rennstreckendatensätze wird in Abschnitt 7.14 definiert.

**Abnahmekriterium** Bearbeite Beispiele per Korrektur, ohne Maßnahme und per Dublettenbereinigung. Prüfe jeweils Berechtigung und interne Dokumentation.

**Abhängigkeiten** [FR-0105](#fr-0105), [FR-0112](#fr-0112), [FR-0121](#fr-0121), [FR-0122](#fr-0122), [FR-0123](#fr-0123)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0109"></a>
### FR-0109 · Meldungsbenachrichtigungen

**Status** Angenommen  
**Beteiligte** Meldende, Moderation und Administration für Kontovorgänge  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

Nutzer*innen werden über relevante Änderungen ihrer Meldungen informiert.

| Ereignis | Benachrichtigung |
| --- | --- |
| Erfolgreiche Einreichung | Ja |
| Anforderung weiterer Informationen | Ja |
| Erfolgreiche Bearbeitung | Ja |
| Abweisung | Ja |
| Zurückziehen | Ja |

Benachrichtigungen erfolgen entsprechend den bereits freigegebenen Anforderungen über den persönlichen Verwaltungsbereich und ergänzend per E-Mail.

**Abnahmekriterium** Löse alle genannten Übergänge aus und prüfe je eine Nachricht in beiden freigegebenen Kanälen.

**Abhängigkeiten** [FR-0058](#fr-0058), [FR-0105](#fr-0105), [FR-0162](#fr-0162)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0110"></a>
### FR-0110 · Vertraulichkeit von Meldungen

**Status** Angenommen  
**Beteiligte** Gast, Meldende, Streckenverantwortliche, Moderation und Administration  
**Voraussetzungen** Eine Meldung existiert und jeder Aufruf verwendet nur die zugewiesene Rolle.

**Beschreibung und funktionale Regeln**

Meldungen und Identitäten sind vertraulich. Gäste sehen keine Meldungen. Registrierte Konten einschließlich Streckenverantwortlicher und reiner Administration sehen nur eigene Meldungen. Moderation erhält im Rahmen ihrer Rolle Zugriff. Streckenverantwortliche erhalten durch die Zuweisung keinen Zugriff auf Meldungen zur Strecke. Die Moderation kann sie kontaktieren, ohne die meldende Person offenzulegen. Die gesonderte Autorisierung von Datenschutzvorgängen eröffnet keinen allgemeinen Zugriff auf Moderationsinhalte.

**Abnahmekriterium** Prüfe Zugriff als Gast, meldendes Konto, anderes zuständiges Konto, Moderation und reine Administration. Ein gesonderter Datenschutzvorgang und die Kontaktaufnahme legen keine fremden Inhalte oder Identitäten offen.

**Abhängigkeiten** [FR-0008](#fr-0008), [FR-0009](#fr-0009), [FR-0061](#fr-0061), [FR-0104](#fr-0104)  
**Zugehörige Entscheidungen** [DEC-0028](../decisions/decision-register.de.md#dec-0028), [RC-0008](../decisions/decision-register.de.md#rc-0008)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0111"></a>
### FR-0111 · Schutz vor Meldungsmissbrauch

**Status** Angenommen  
**Beteiligte** Moderation und Administration  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

Das Meldesystem muss gegen missbräuchliche Verwendung abgesichert werden.

Insbesondere sollen folgende Verhaltensweisen berücksichtigt werden:

Wiederholte identische Meldungen.

Automatisierte Masseneinreichungen.

Vorsätzlich falsche Meldungen.

Belästigung anderer Nutzer*innen oder Betreiberorganisationen.

Bei nachgewiesenem Missbrauch kann die Administration entsprechend den freigegebenen Anforderungen Maßnahmen gegen das betreffende Benutzerkonto ergreifen.

Konkrete technische Begrenzungen und Schutzmaßnahmen werden im Sicherheitskonzept definiert.

**Abnahmekriterium** Prüfe die Behandlung von Wiederholungen und Missbrauch nach den freigegebenen Maßnahmen. Nachgewiesener Missbrauch ermöglicht einen berechtigten Kontovorgang ohne öffentliche Meldungsdaten.

**Abhängigkeiten** [FR-0107](#fr-0107), [FR-0110](#fr-0110), [FR-0134](#fr-0134)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0112"></a>
### FR-0112 · Meldungshistorie

**Status** Angenommen  
**Beteiligte** Meldende, Moderation und Administration für Kontovorgänge  
**Voraussetzungen** Verwende einen veröffentlichten oder archivierten Eintrag. Melden erfordert ein aktives, angemeldetes, verifiziertes Konto.

**Beschreibung und funktionale Regeln**

trackdb führt eine interne Historie der Bearbeitung von Meldungen.

| Attribut | Englisch |
| --- | --- |
| Meldungskennung | Report ID |
| Bearbeitungszeitpunkt | Timestamp |
| Vorheriger Status | Previous Status |
| Neuer Status | New Status |
| Durchgeführte Maßnahme | Action Taken |
| Verantwortliches Benutzerkonto | Processed By |
| Begründung | Reason |
| Zugehörige Datensatzänderung | Related Revision |

Die Historie dient der Nachvollziehbarkeit von Moderationsentscheidungen und ist nicht öffentlich zugänglich.

Aufbewahrungsfristen und personenbezogene Referenzen werden im Datenschutzkonzept geregelt.

**Abnahmekriterium** Bearbeite eine Meldung mit Streckenkorrektur und prüfe den internen Zusammenhang von Zustand, Maßnahme und Änderung ohne öffentliche Freigabe.

**Abhängigkeiten** [FR-0084](#fr-0084), [FR-0105](#fr-0105), [FR-0108](#fr-0108), [FR-0110](#fr-0110)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Moderation

Abschnitt 7.14. Freigabe auf Seite 87.

<a id="fr-0113"></a>
### FR-0113 · Moderationsbereich

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Personen mit Moderationsrechten erhalten Zugang zu einem geschützten Moderationsbereich.

Dieser umfasst folgende Funktionsbereiche:

| Englisch | Deutsch |
| --- | --- |
| Overview | Übersicht |
| New Track Submissions | Neue Rennstreckeneinreichungen |
| Track Update Submissions | Änderungseinreichungen |
| Track Reports | Rennstreckenmeldungen |
| Published Tracks | Veröffentlichte Rennstrecken |
| Archived Tracks | Archivierte Rennstrecken |
| Moderation History | Moderationshistorie |

Anträge auf Bearbeitungsrechte werden ausschließlich im Administrationsbereich bearbeitet.

**Abnahmekriterium** Prüfe die sieben Bereiche als Moderation. Gäste haben keinen Zugriff und reine Moderationskonten können keine Rechteanträge entscheiden.

**Abhängigkeiten** [FR-0004](#fr-0004), [FR-0009](#fr-0009), [FR-0068](#fr-0068), [FR-0080](#fr-0080), [FR-0104](#fr-0104)  
**Zugehörige Entscheidungen** [DEC-0028](../decisions/decision-register.de.md#dec-0028)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0114"></a>
### FR-0114 · Moderationswarteschlange

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Neue Einreichungen, Änderungseinreichungen und Meldungen werden in entsprechenden Moderationswarteschlangen bereitgestellt.

Die Warteschlangen unterstützen folgende Filterund Sortierkriterien:

| Kriterium | Englisch |
| --- | --- |
| Bearbeitungsstatus | Status |
| Einreichungszeitpunkt | Submission Date |
| Letzte Aktualisierung | Last Updated |
| Land | Country |
| Vorgangstyp | Submission Type |
| Priorität | Priority |
| Zuständige Moderation | Assigned Moderator |

Standardmäßig werden offene Vorgänge nach ihrem Einreichungszeitpunkt aufsteigend sortiert.

**Abnahmekriterium** Befülle die Warteschlange mit gemischten Vorgängen und prüfe jede Filter- und Sortieroption sowie die standardmäßige Reihenfolge nach ältestem offenen Vorgang.

**Abhängigkeiten** [FR-0113](#fr-0113), [FR-0125](#fr-0125)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0115"></a>
### FR-0115 · Zuweisung von Moderationsvorgängen

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Moderationsvorgänge können einzelnen Personen mit Moderationsrechten zur Bearbeitung zugewiesen werden.

Vorgänge können selbstständig übernommen werden.

Zuweisungen können aufgehoben oder übertragen werden.

Die aktuelle Zuständigkeit ist innerhalb der Moderation sichtbar.

Nicht zugewiesene Vorgänge bleiben für die gesamte Moderation zugänglich.

Widersprüchliche gleichzeitige Entscheidungen müssen verhindert werden.

Die Zuweisung begründet keine zusätzlichen Berechtigungen außerhalb des jeweiligen Moderationsvorgangs.

**Abnahmekriterium** Übernimm und übertrage einen Vorgang und prüfe konkurrierende Entscheidungen. Nur ein konsistentes Ergebnis bleibt bestehen und Zuweisung erweitert keine Rechte.

**Abhängigkeiten** [FR-0009](#fr-0009), [FR-0114](#fr-0114)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0116"></a>
### FR-0116 · Prüfung neuer Rennstrecken

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Die Moderation kann neue Rennstreckeneinreichungen vollständig prüfen.

Die Prüfung umfasst insbesondere:

Vollständigkeit und Plausibilität der Informationen.

Geografischen Standort.

Streckenklassifizierung.

Betreiberund Kontaktinformationen.

Potenzielle Duplikate.

Einhaltung der Inhaltsrichtlinien und der Aufnahmekriterien aus FR-0169, auch bei importierten Einreichungen. Steht fest, dass eine Strecke privat oder temporär ist, lehnt die Moderation die Einreichung ab.

Folgende Entscheidungen stehen zur Verfügung:

| Englisch | Deutsch |
| --- | --- |
| Approve | Freigeben |
| Reject | Ablehnen |
| Request Changes | Überarbeitung anfordern |

Die Veröffentlichung erfolgt entsprechend FR-0071 und FR-0072.

**Abnahmekriterium** Prüfe einen Vorgang samt aller Prüffelder. Teste alle drei Entscheidungen und prüfe Erstveröffentlichung und Rechte erst nach Freigabe. Prüfe, dass weder eine reine Mitgliederstrecke noch eine temporäre Veranstaltungsstrecke veröffentlicht werden kann und dass eine vorübergehende Schließung allein eine ansonsten zulässige dauerhafte Strecke nicht von der Aufnahme ausschließt.

**Abhängigkeiten** [FR-0065](#fr-0065), [FR-0066](#fr-0066), [FR-0071](#fr-0071), [FR-0072](#fr-0072), [FR-0113](#fr-0113), [FR-0119](#fr-0119), [FR-0126](#fr-0126), [FR-0169](#fr-0169)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0117"></a>
### FR-0117 · Prüfung von Rennstreckenänderungen

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Die Moderation kann vorgeschlagene Änderungen an veröffentlichten Rennstreckendatensätzen prüfen.

Dabei stehen folgende Informationen zur Verfügung:

| Ansicht | Inhalt |
| --- | --- |
| Current Record | Aktuell veröffentlichter Datensatz |
| Proposed Record | Vorgeschlagener Datensatz |
| Changes | Gegenüberstellung der Änderungen |
| Revision History | Bisherige Änderungshistorie |
| Related Reports | Zugehörige Meldungen |

Die Moderation kann Änderungen freigeben, ablehnen oder eine Überarbeitung anfordern.

Zwischenzeitliche Änderungen des veröffentlichten Datensatzes müssen vor der Freigabe berücksichtigt werden.

**Abnahmekriterium** Prüfe eine Änderung nach zwischenzeitlicher Aktualisierung. Alle fünf Informationsansichten sind vorhanden und der Konflikt wird vor Freigabe berücksichtigt.

**Abhängigkeiten** [FR-0079](#fr-0079), [FR-0080](#fr-0080), [FR-0082](#fr-0082), [FR-0084](#fr-0084), [FR-0110](#fr-0110), [FR-0113](#fr-0113), [FR-0119](#fr-0119), [FR-0126](#fr-0126)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0118"></a>
### FR-0118 · Korrektur von Einreichungen

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Die Moderation kann geringfügige formale Fehler innerhalb einer Einreichung unmittelbar korrigieren.

Dazu zählen beispielsweise Rechtschreibfehler, Formatierungsfehler und offensichtlich fehlerhafte Schreibweisen.

Inhaltlich wesentliche Änderungen sollen grundsätzlich durch eine Überarbeitungsanforderung geklärt werden.

Durch die Moderation vorgenommene Änderungen werden protokolliert und bleiben für die einreichende Person nachvollziehbar.

**Abnahmekriterium** Korrigiere einen Tippfehler und prüfe Historie und Sicht der einreichenden Person. Eine wesentliche Änderung geht als Überarbeitungsanforderung zurück.

**Abhängigkeiten** [FR-0116](#fr-0116), [FR-0117](#fr-0117), [FR-0119](#fr-0119), [FR-0127](#fr-0127)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0119"></a>
### FR-0119 · Begründung von Moderationsentscheidungen

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Moderationsentscheidungen können mit standardisierten Begründungen und ergänzenden individuellen Erläuterungen versehen werden.

| Entscheidung | Begründung verpflichtend |
| --- | --- |
| Freigabe ohne Änderungen | Nein |
| Freigabe mit Korrekturen | Ja |
| Ablehnung | Ja |
| Überarbeitung anfordern | Ja |
| Unmittelbare Datensatzkorrektur | Ja |
| Archivierung | Ja |
| Reaktivierung | Ja |
| Zusammenführung von Duplikaten | Ja |

Begründungen müssen für die betroffenen Nutzer*innen verständlich sein.

Interne Moderationsvermerke können getrennt von den mitgeteilten Begründungen hinterlegt werden.

**Abnahmekriterium** Versuche jede Entscheidung ohne und mit Begründung. Nur unveränderte Freigabe gelingt ohne Begründung. Interne Vermerke bleiben von der Mitteilung getrennt.

**Abhängigkeiten** [FR-0069](#fr-0069), [FR-0105](#fr-0105), [FR-0113](#fr-0113)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0120"></a>
### FR-0120 · Prüfung von Meldungen

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Die Moderation kann Rennstreckenmeldungen entsprechend Abschnitt 7.13 bearbeiten.

Dabei stehen der Moderation der gemeldete Rennstreckendatensatz, seine Änderungshistorie sowie weitere zugehörige Meldungen zur Verfügung.

Die Moderation kann zusätzliche Informationen anfordern, Meldungen zusammengefasst bearbeiten und geeignete Maßnahmen durchführen.

**Abnahmekriterium** Öffne eine Meldung mit zugehöriger Änderung und weiterer Meldung. Prüfe den Kontext, fordere Angaben an und bearbeite verknüpfte Meldungen gemeinsam.

**Abhängigkeiten** [FR-0084](#fr-0084), [FR-0104](#fr-0104), [FR-0107](#fr-0107), [FR-0108](#fr-0108), [FR-0110](#fr-0110), [FR-0113](#fr-0113)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0121"></a>
### FR-0121 · Direkte Rennstreckenkorrektur

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Moderation kann veröffentlichte Streckendaten direkt korrigieren. Dabei gelten Validierung, Begründung, Protokollierung, Information bestehender Streckenverantwortlicher und Konfliktprüfung gegen offene Änderungen. Reguläre Korrekturen erfordern keine zweite Freigabe. Korrekturen an selbst verwalteten Strecken laufen über Einreichung und unabhängige Freigabe.

**Abnahmekriterium** Korrigiere eine fremde Strecke mit offener Änderung und prüfe Validierung, Nachricht, Historie und Konfliktprüfung. Bei selbst verwalteter Strecke ist eine unabhängige Freigabe erforderlich.

**Abhängigkeiten** [FR-0065](#fr-0065), [FR-0082](#fr-0082), [FR-0084](#fr-0084), [FR-0119](#fr-0119), [FR-0126](#fr-0126)  
**Zugehörige Entscheidungen** [RC-0003](../decisions/decision-register.de.md#rc-0003)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0122"></a>
### FR-0122 · Zusammenführung doppelter Rennstrecken

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Die Moderation hat bestätigt, dass beide Datensätze dieselbe physische Strecke beschreiben.

**Beschreibung und funktionale Regeln**

Die Moderation kann mehrere Datensätze zusammenführen, wenn diese nachweislich dieselbe Rennstrecke beschreiben.

Dabei gelten folgende Anforderungen:

Ein Datensatz wird als maßgeblicher Rennstreckendatensatz festgelegt.

Relevante Informationen werden geprüft und übernommen.

Bestehende Verknüpfungen werden nach Möglichkeit erhalten.

Dauerhafte Links zusammengeführter Datensätze verweisen auf den maßgeblichen Datensatz.

Zugehörige Meldungen werden entsprechend bearbeitet.

Die Zusammenführung wird intern dokumentiert.

Bestehende Bearbeitungsrechte der zusammengeführten Datensätze werden durch die Administration geprüft. Eine automatische Übertragung von Bearbeitungsrechten durch die Moderation findet nicht statt.

Eigenständige Rennstrecken am selben Standort dürfen nicht allein aufgrund ihrer geografischen Übereinstimmung zusammengeführt werden.

**Abnahmekriterium** Führe bestätigte Dubletten zusammen. Prüfe Weiterleitung, Historie, Behandlung verknüpfter Daten und Meldungen sowie fehlende automatische Rechteübertragung. Eigenständige Strecken am selben Ort bleiben getrennt.

**Abhängigkeiten** [FR-0016](#fr-0016), [FR-0028](#fr-0028), [FR-0107](#fr-0107), [FR-0119](#fr-0119), [FR-0137](#fr-0137)  
**Zugehörige Entscheidungen** [RC-0004](../decisions/decision-register.de.md#rc-0004)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0123"></a>
### FR-0123 · Archivierung und Reaktivierung

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Moderation kann eine dauerhaft geschlossene Strecke archivieren und nach Wiedereröffnung als aktiv reaktivieren. Beide Vorgänge werden begründet und protokolliert. Archivierte Strecken fehlen standardmäßig und sind per Direktlink und ausdrücklicher Filterwahl zugänglich. Direktlinks, Änderungshistorie, Bearbeitungsrechte und historische Beziehungen bleiben bei beiden Vorgängen erhalten.

**Abnahmekriterium** Archiviere eine Strecke und aktiviere sie nach Wiedereröffnung. Prüfe Standardanzeige, unveränderten Link, Historie, Rechte, Verknüpfungen und Begründung beider Vorgänge.

**Abhängigkeiten** [FR-0016](#fr-0016), [FR-0025](#fr-0025), [FR-0029](#fr-0029), [FR-0034](#fr-0034), [FR-0087](#fr-0087), [FR-0119](#fr-0119)  
**Zugehörige Entscheidungen** [RC-0004](../decisions/decision-register.de.md#rc-0004)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0124"></a>
### FR-0124 · Außerordentliche Entfernung

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Moderation kann Datensätze in begründeten Ausnahmefällen aus der öffentlichen Darstellung entfernen, etwa bei nicht existierenden Rennstrecken, Betrug, rechtswidrigen Inhalten oder unzulässig veröffentlichten personenbezogenen Informationen. Entfernte Datensätze erscheinen auch in der erweiterten Suche nicht. Ihre URLs zeigen nur einen allgemeinen Nichtverfügbarkeitshinweis. Interne Nachvollziehbarkeit bleibt erhalten, soweit rechtlich zulässig. Wiederherstellung ist grundsätzlich möglich. Endgültige Löschung ist ein gesonderter administrativer Datenschutzvorgang.

**Abnahmekriterium** Entferne einen Datensatz und vergleiche ihn mit einem archivierten. Er fehlt auch in der erweiterten Suche und der alte Link zeigt keine entfernten Daten. Prüfe den gesonderten Wiederherstellungs- oder Löschvorgang.

**Abhängigkeiten** [FR-0016](#fr-0016), [FR-0029](#fr-0029), [FR-0113](#fr-0113), [FR-0139](#fr-0139)  
**Zugehörige Entscheidungen** [RC-0004](../decisions/decision-register.de.md#rc-0004)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0125"></a>
### FR-0125 · Moderationsprioritäten

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Moderationsvorgänge können nach Dringlichkeit klassifiziert werden.

| Englisch | Deutsch |
| --- | --- |
| Low | Niedrig |
| Normal | Normal |
| High | Hoch |
| Urgent | Dringend |

Reguläre Vorgänge erhalten standardmäßig die Priorität Normal.

Meldungen über rechtswidrige Inhalte oder unzulässig veröffentlichte personenbezogene Informationen können bevorzugt bearbeitet werden.

Die Priorisierung führt nicht automatisch zu einer Freigabe, Ablehnung oder Datensatzänderung.

**Abnahmekriterium** Lege einen regulären Vorgang an und prüfe Normal. Ändere die Priorität und prüfe die Anordnung ohne Freigabe oder Streckenänderung.

**Abhängigkeiten** [FR-0113](#fr-0113), [FR-0114](#fr-0114)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0126"></a>
### FR-0126 · Interessenkonflikte in der Moderation

**Status** Angenommen  
**Beteiligte** Einreichende und unabhängige Moderation  
**Voraussetzungen** Die Moderation bearbeitet eine eigene Einreichung oder Meldung oder eine selbst verwaltete Strecke.

**Beschreibung und funktionale Regeln**

Moderation darf keine eigenen Streckeneinreichungen, Änderungseinreichungen oder Meldungen abschließend bearbeiten. Für Korrekturen an selbst verwalteten Strecken gelten Einreichung und unabhängige Freigabe. Für den regulären Betrieb aller Moderationsfunktionen sind mindestens zwei unabhängige Personen mit Moderationsrechten erforderlich. Es gibt keinen Umgehungsmechanismus.

**Abnahmekriterium** Prüfe als einzige Moderation, dass alle eigenen Abschlussversuche und direkte Korrekturen an selbst verwalteten Strecken scheitern. Prüfe die unabhängige Bearbeitung durch ein zweites Moderationskonto.

**Abhängigkeiten** [FR-0004](#fr-0004), [FR-0009](#fr-0009), [FR-0075](#fr-0075)  
**Zugehörige Entscheidungen** [DEC-0028](../decisions/decision-register.de.md#dec-0028), [RC-0003](../decisions/decision-register.de.md#rc-0003)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0127"></a>
### FR-0127 · Moderationshistorie

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Sämtliche relevanten Moderationsentscheidungen werden intern protokolliert.

| Attribut | Englisch |
| --- | --- |
| Vorgangskennung | Moderation Action ID |
| Vorgangstyp | Action Type |
| Betroffener Datensatz | Related Record |
| Verantwortliches Benutzerkonto | Moderator |
| Zeitpunkt | Timestamp |
| Entscheidung | Decision |
| Begründung | Reason |
| Vorheriger Zustand | Previous State |
| Neuer Zustand | New State |
| Interne Vermerke | Internal Notes |

Bereits protokollierte Entscheidungen dürfen durch die Moderation nicht nachträglich unbemerkt verändert oder gelöscht werden.

Datenschutzrechtlich erforderliche Löschungen und Anonymisierungen bleiben davon unberührt.

**Abnahmekriterium** Prüfe das Protokoll einer Freigabe und versuche es regulär zu überschreiben. Es darf nicht unbemerkt gelingen. Bei Datenschutzpflichten greift das gesonderte Verfahren.

**Abhängigkeiten** [FR-0113](#fr-0113), [FR-0119](#fr-0119)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0128"></a>
### FR-0128 · Moderationsbenachrichtigungen

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Personen mit Moderationsrechten können über relevante Vorgänge informiert werden.

| Ereignis | Benachrichtigung |
| --- | --- |
| Neue Rennstreckeneinreichung | Ja |
| Neue Änderungseinreichung | Ja |
| Neue Meldung | Ja |
| Zugewiesener Moderationsvorgang | Ja |
| Erneute Einreichung nach Überarbeitung | Ja |
| Ergänzung angeforderter Informationen | Ja |
| Dringender Moderationsvorgang | Ja |

Benachrichtigungen werden im Moderationsbereich bereitgestellt. Ergänzende E-Mail- Benachrichtigungen können individuell konfiguriert werden.

**Abnahmekriterium** Löse alle Ereignisse aus und prüfe Nachrichten im Moderationsbereich. E-Mail folgt den individuellen Einstellungen.

**Abhängigkeiten** [FR-0113](#fr-0113), [FR-0114](#fr-0114), [FR-0115](#fr-0115), [FR-0125](#fr-0125), [FR-0162](#fr-0162)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0129"></a>
### FR-0129 · Moderationsstatistik

**Status** Angenommen  
**Beteiligte** Berechtigte Moderation  
**Voraussetzungen** Verwende den zutreffenden Vorgang oder Datensatz und beachte die Interessenkonfliktregeln.

**Beschreibung und funktionale Regeln**

Der Moderationsbereich stellt eine interne Übersicht über die anstehenden und abgeschlossenen Vorgänge bereit.

| Englisch | Deutsch |
| --- | --- |
| Pending Submissions | Offene Einreichungen |
| Pending Updates | Offene Änderungseinreichungen |
| Pending Reports | Offene Meldungen |
| Assigned Tasks | Zugewiesene Vorgänge |
| Unassigned Tasks | Nicht zugewiesene Vorgänge |
| Completed Tasks | Abgeschlossene Vorgänge |
| Average Processing Time | Durchschnittliche Bearbeitungszeit |

Die Statistik dient der Organisation der Moderation und ist nicht öffentlich zugänglich.

**Abnahmekriterium** Befülle Vorgänge bekannter Typen, Zustände und Dauer. Vergleiche Zählwerte und Durchschnitt und prüfe den fehlenden öffentlichen Zugriff.

**Abhängigkeiten** [FR-0113](#fr-0113), [FR-0114](#fr-0114), [FR-0115](#fr-0115), [FR-0127](#fr-0127)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Administration

Abschnitt 7.15. Freigabe auf Seite 99.

<a id="fr-0130"></a>
### FR-0130 · Administrationsbereich

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Personen mit Administrationsrechten erhalten Zugang zu einem geschützten Administrationsbereich.

Dieser umfasst folgende Funktionsbereiche:

| Englisch | Deutsch |
| --- | --- |
| Overview | Übersicht |
| User Management | Benutzerverwaltung |
| Role Management | Rollenverwaltung |
| Track Ownership | Streckeninhaberschaft |
| Ownership Requests | Anträge auf Bearbeitungsrechte |
| System Configuration | Systemkonfiguration |
| Data Management | Datenverwaltung |
| Administration History | Administrationshistorie |
| System Statistics | Systemstatistik |

**Abnahmekriterium** Prüfe alle neun Bereiche als Administration. Reine Moderationskonten und Gäste werden abgewiesen.

**Abhängigkeiten** [FR-0005](#fr-0005), [FR-0009](#fr-0009), [FR-0062](#fr-0062)  
**Zugehörige Entscheidungen** [DEC-0028](../decisions/decision-register.de.md#dec-0028)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0131"></a>
### FR-0131 · Benutzerverwaltung

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Die Administration kann registrierte Benutzerkonten einsehen, suchen und filtern.

Folgende Informationen stehen zur Verfügung:

| Englisch | Deutsch |
| --- | --- |
| User ID | Benutzerkennung |
| Display Name | Anzeigename |
| Email Address | E-Mail-Adresse |
| Email Verification Status | E-Mail-Verifizierungsstatus |
| Account Status | Kontostatus |
| Assigned Roles | Zugewiesene Rollen |
| Track Ownerships | Zugewiesene Rennstrecken |
| Created At | Registrierungszeitpunkt |
| Last Sign-in | Letzte Anmeldung |

Der Zugriff auf personenbezogene Informationen ist auf die für administrative Aufgaben erforderlichen Informationen zu beschränken.

Passwörter und Authentifizierungsgeheimnisse sind für die Administration nicht einsehbar.

**Abnahmekriterium** Finde ein Konto über Suche und Filter, prüfe die zulässigen Felder und vergewissere dich, dass keine Authentifizierungsgeheimnisse abrufbar sind.

**Abhängigkeiten** [FR-0052](#fr-0052), [FR-0061](#fr-0061), [FR-0130](#fr-0130)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0132"></a>
### FR-0132 · Rollenverwaltung

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Die Administration kann globale Benutzerrollen vergeben und entziehen.

| Rolle | Vergabe durch Administration |
| --- | --- |
| Guest | Nicht erforderlich |
| Registered User | Automatisch bei Registrierung |
| Track Owner | Streckenbezogene Rechtevergabe |
| Moderator | Ja |
| Administrator | Ja |

Rollen können unabhängig voneinander vergeben werden.

Änderungen an Rollen und Berechtigungen müssen wirksam werden, ohne dass veraltete Berechtigungen weiterhin für geschützte Aktionen verwendet werden können.

**Abnahmekriterium** Entziehe während einer Sitzung eine von zwei Rollen. Nachfolgende geschützte Aktionen dieser Rolle scheitern, die andere bleibt gültig.

**Abhängigkeiten** [FR-0006](#fr-0006), [FR-0007](#fr-0007), [FR-0008](#fr-0008), [FR-0009](#fr-0009), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0133"></a>
### FR-0133 · Administrative Schutzmaßnahmen

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Die Verwaltung privilegierter Benutzerkonten unterliegt besonderen Sicherheitsanforderungen.

Administrationskonten müssen die freigegebenen MFA-Anforderungen erfüllen.

Sicherheitskritische Aktionen erfordern eine erneute Authentifizierung.

Personen können ihre eigenen Berechtigungen nicht eigenständig erweitern.

Das letzte aktive Administrationskonto darf nicht gesperrt, gelöscht oder seiner Administrationsrechte enthoben werden.

Änderungen privilegierter Rollen werden protokolliert.

Eine Selbstgenehmigung eigener Anträge auf Bearbeitungsrechte ist nicht zulässig.

Die Wiederherstellung des administrativen Zugangs bei Verlust sämtlicher Zugangsmöglichkeiten wird im Sicherheitskonzept geregelt.

**Abnahmekriterium** Prüfe Sperre, Löschung und Rechteentzug des letzten Administrationskontos, eigene Rechteausweitung und Selbstgenehmigung. Zulässige privilegierte Rollenänderung erfordert erneute Anmeldung und Protokollierung.

**Abhängigkeiten** [FR-0062](#fr-0062), [FR-0130](#fr-0130), [FR-0144](#fr-0144)  
**Zugehörige Entscheidungen** [DEC-0027](../decisions/decision-register.de.md#dec-0027), [DEC-0028](../decisions/decision-register.de.md#dec-0028)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0134"></a>
### FR-0134 · Kontosperrung

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Ein berechtigtes Administrationskonto wählt das betroffene Konto und die Sperrdauer.

**Beschreibung und funktionale Regeln**

Die Administration kann Konten befristet oder unbefristet sperren und reaktivieren. Erfasst werden Konto, Begründung, Beginn, bei Befristung das Ende sowie automatisch das verantwortliche Administrationskonto. Gesperrte Konten können keine geschützten Aktionen ausführen. Der öffentliche Gastzugriff und die zugrunde liegenden Bearbeitungszuweisungen bleiben erhalten. Reaktivierung stellt nicht separat entzogene Rechte wieder her.

**Abnahmekriterium** Sperre ein Streckenkonto befristet und unbefristet und prüfe die Pflichtangaben. Geschützte Aktionen scheitern, Gastzugriff bleibt möglich und Reaktivierung stellt separat nicht entzogene Rechte wieder her.

**Abhängigkeiten** [FR-0059](#fr-0059), [FR-0087](#fr-0087), [FR-0095](#fr-0095), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Zugehörige Entscheidungen** [RC-0001](../decisions/decision-register.de.md#rc-0001)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0135"></a>
### FR-0135 · Verwaltung von Kontolöschungen

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Administration bearbeitet begründete Kontolöschungen und datenschutzrechtliche Löschanfragen über gesondert autorisierte Funktionen. Administrative Kontolöschung erfordert dokumentierte Begründung und ausdrückliche Bestätigung. Nach FR-0060 bleiben veröffentlichte Strecken erhalten, während personenbezogene Kontodaten und zugewiesene Rechte entfernt werden. Der Löschvorgang verleiht keinen allgemeinen Zugriff auf vertrauliche Moderationsinhalte.

**Abnahmekriterium** Lösche ein Testkonto nach Begründung und Bestätigung. Rechte entfallen, veröffentlichte Strecken bleiben. Zugriff auf fremde Moderationsinhalte mit derselben Berechtigung wird abgewiesen.

**Abhängigkeiten** [FR-0060](#fr-0060), [FR-0110](#fr-0110), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Zugehörige Entscheidungen** [DEC-0028](../decisions/decision-register.de.md#dec-0028), [RC-0008](../decisions/decision-register.de.md#rc-0008)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0136"></a>
### FR-0136 · Administrative Bearbeitung von Rechteanträgen

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Die Administration kann sämtliche Anträge auf Bearbeitungsrechte entsprechend Abschnitt 7.12 bearbeiten.

Der Administrationsbereich stellt hierzu folgende Informationen bereit:

Antragstellendes Benutzerkonto.

Betroffene Rennstrecke.

Bestehende Streckenverantwortliche.

Beziehung zur Rennstrecke.

Antragsbegründung.

Eingereichte Nachweise.

Bisherige Rechtehistorie.

Weitere Anträge zur betreffenden Rennstrecke.

Die Administration kann Anträge genehmigen, ablehnen oder zusätzliche Informationen anfordern.

**Abnahmekriterium** Prüfe einen strittigen Antrag mit Nachweisen und weiterem Antrag. Prüfe Kontext, Entscheidungen, Berechtigungen und erforderliche Begründungen.

**Abhängigkeiten** [FR-0089](#fr-0089), [FR-0090](#fr-0090), [FR-0091](#fr-0091), [FR-0097](#fr-0097), [FR-0099](#fr-0099), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0137"></a>
### FR-0137 · Administrative Streckenrechteverwaltung

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Die Administration kann die Bearbeitungsrechte sämtlicher Rennstreckendatensätze verwalten.

| Funktion | Verfügbar |
| --- | --- |
| Streckenverantwortliche einsehen | Ja |
| Bearbeitungsrechte vergeben | Ja |
| Weitere Streckenverantwortliche hinzufügen | Ja |
| Bearbeitungsrechte übertragen | Ja |
| Bearbeitungsrechte entziehen | Ja |
| Rennstrecken ohne Verantwortliche identifizieren | Ja |
| Rechtehistorie einsehen | Ja |

Diese Funktionen unterliegen den bereits freigegebenen Anforderungen FR-0087 bis FR-0100.

**Abnahmekriterium** Finde eine Strecke ohne Verantwortliche. Vergib, ergänze, übertrage und entziehe Rechte. Prüfe nach jedem Schritt Zuweisungen und Historie.

**Abhängigkeiten** [FR-0087](#fr-0087), [FR-0093](#fr-0093), [FR-0094](#fr-0094), [FR-0095](#fr-0095), [FR-0099](#fr-0099), [FR-0100](#fr-0100), [FR-0130](#fr-0130)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0138"></a>
### FR-0138 · Administrationswarteschlange

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Offene administrative Vorgänge werden in einer zentralen Warteschlange bereitgestellt.

| Englisch | Deutsch |
| --- | --- |
| Ownership Requests | Anträge auf Bearbeitungsrechte |
| Account-related Requests | Kontobezogene Anfragen |
| Ownership Conflicts | Konflikte um Bearbeitungsrechte |
| Data Protection Requests | Datenschutzanfragen |
| Exceptional Data Removal | Außerordentliche Datenlöschungen |

Vorgänge können priorisiert und einzelnen Personen mit Administrationsrechten zugewiesen werden.

**Abnahmekriterium** Befülle alle fünf Vorgangstypen, ändere Priorität und Zuständigkeit und prüfe die Warteschlange.

**Abhängigkeiten** [FR-0130](#fr-0130), [FR-0135](#fr-0135), [FR-0136](#fr-0136), [FR-0139](#fr-0139)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0139"></a>
### FR-0139 · Endgültige Datensatzlöschung

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Ausnahmegrund, gesondert autorisierter Vorgang, Bestätigung, Prüfung der Verknüpfungen und rechtlichen Pflichten sowie erneute Authentifizierung.

**Beschreibung und funktionale Regeln**

Endgültige Löschung ist eine gesondert autorisierte administrative Ausnahme. Sie erfordert Begründung, ausdrückliche Bestätigung, Prüfung bestehender Verknüpfungen und rechtlicher Aufbewahrungs- und Löschpflichten sowie erneute Authentifizierung. Archivierung und öffentliche Entfernung sind eigene Moderationsvorgänge. Alte URLs zeigen nach Löschung einen allgemeinen Hinweis ohne entfernte Informationen. Die Löschberechtigung verleiht keinen allgemeinen Zugriff auf vertrauliche Moderationsinhalte.

**Abnahmekriterium** Versuche Löschung ohne jede der vorgeschriebenen Prüfungen und als reine Moderation. Lösche dann einen berechtigten Beispieldatensatz und prüfe alten Link und fehlenden Zugriff auf fremde Daten.

**Abhängigkeiten** [FR-0016](#fr-0016), [FR-0110](#fr-0110), [FR-0123](#fr-0123), [FR-0124](#fr-0124), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Zugehörige Entscheidungen** [DEC-0028](../decisions/decision-register.de.md#dec-0028), [RC-0004](../decisions/decision-register.de.md#rc-0004), [RC-0008](../decisions/decision-register.de.md#rc-0008)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0140"></a>
### FR-0140 · Datenexport

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Die Administration kann Rennstreckendaten für berechtigte Zwecke als JSON, CSV und GeoJSON exportieren. Lizenzierung und Zugriffsrechte gelten pro Datenbestand. Öffentliche Exporte enthalten keine versehentlich übernommenen personenbezogenen Daten. Öffentlicher Export und öffentliche API sind gesonderte Erweiterungen. Die Exportfunktion eröffnet keinen allgemeinen Zugriff auf vertrauliche Moderationsdaten.

**Abnahmekriterium** Exportiere denselben lizenzierten Datensatz in allen drei Formaten. Prüfe Streckendaten, Berechtigungsgrenzen und fehlende private oder fremde Moderationsdaten.

**Abhängigkeiten** [FR-0026](#fr-0026), [FR-0061](#fr-0061), [FR-0110](#fr-0110), [FR-0130](#fr-0130)  
**Zugehörige Entscheidungen** [RC-0008](../decisions/decision-register.de.md#rc-0008)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0141"></a>
### FR-0141 · Datenimport

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Die Administration kann größere Rennstreckendatenbestände importieren.

Dies dient insbesondere der geografischen Erweiterung von trackdb.

Für Datenimporte gelten folgende Anforderungen:

Prüfung des Datenformats.

Prüfung der Datenherkunft und Lizenzierung.

Validierung sämtlicher Datensätze.

Erkennung potenzieller Duplikate.

Vorschau der geplanten Importvorgänge.

Ausdrückliche Bestätigung des Imports.

Protokollierung der Ergebnisse.

Nachvollziehbare Behandlung fehlerhafter Datensätze.

Importierte Rennstrecken unterliegen grundsätzlich dem regulären Moderationsverfahren.

Die Administration erhält durch die Importfunktion keine zusätzlichen Veröffentlichungsrechte.

**Abnahmekriterium** Prüfe eine Vorschau mit gültigen, ungültigen und möglicherweise doppelten Datensätzen, bestätige den Import und prüfe Ergebnisse und Moderationsstatus. Keine Strecke wird dadurch direkt veröffentlicht.

**Abhängigkeiten** [FR-0065](#fr-0065), [FR-0066](#fr-0066), [FR-0068](#fr-0068), [FR-0071](#fr-0071), [FR-0130](#fr-0130), [FR-0144](#fr-0144)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0142"></a>
### FR-0142 · Systemkonfiguration

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Die Administration kann ausdrücklich zur Laufzeit konfigurierbare Anwendungseinstellungen verwalten.

Mögliche Einstellungen sind:

| Englisch | Deutsch |
| --- | --- |
| Default Search Radius | Standard-Suchradius |
| Available Search Radii | Verfügbare Suchradien |
| Default Language | Standardsprache |
| Supported Languages | Unterstützte Sprachen |
| Supported Countries | Unterstützte Länder |
| Registration Availability | Verfügbarkeit der Registrierung |
| Maintenance Notices | Wartungshinweise |

Dabei dürfen administrative Konfigurationsänderungen nicht eigenständig verbindliche Projektentscheidungen außer Kraft setzen.

Beispielsweise bleibt der freigegebene Standardradius von 100 km verbindlich, bis eine entsprechende Änderung durch die Projektleitung genehmigt wurde.

**Abnahmekriterium** Ändere eine zugelassene Einstellung. Versuche danach ohne Freigabe den verbindlichen Standardradius zu ändern und prüfe, dass er 100 km bleibt.

**Abhängigkeiten** [FR-0018](#fr-0018), [FR-0051](#fr-0051), [FR-0130](#fr-0130), [FR-0143](#fr-0143), [FR-0148](#fr-0148), [FR-0155](#fr-0155)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0143"></a>
### FR-0143 · Anwendungsmitteilungen

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Die Administration kann allgemeine Anwendungshinweise veröffentlichen.

| Englisch | Deutsch |
| --- | --- |
| Information | Information |
| Maintenance | Wartung |
| Service Disruption | Dienststörung |
| Important Notice | Wichtiger Hinweis |

Hinweise können einen Gültigkeitszeitraum und mehrere Sprachversionen besitzen.

Diese Funktion dient ausschließlich projektund betriebsbezogenen Mitteilungen.

**Abnahmekriterium** Veröffentliche einen zweisprachigen Wartungshinweis mit Gültigkeitszeitraum und prüfe die Anzeige in beiden Sprachen im zutreffenden Zeitraum.

**Abhängigkeiten** [FR-0130](#fr-0130), [FR-0148](#fr-0148)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0144"></a>
### FR-0144 · Administrationshistorie

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Relevante administrative Vorgänge werden intern protokolliert.

| Attribut | Englisch |
| --- | --- |
| Vorgangskennung | Administration Action ID |
| Vorgangstyp | Action Type |
| Verantwortliches Benutzerkonto | Administrator |
| Betroffenes Objekt | Affected Object |
| Zeitpunkt | Timestamp |
| Vorheriger Zustand | Previous State |
| Neuer Zustand | New State |
| Begründung | Reason |

Administrationsprotokolle dürfen nicht nachträglich unbemerkt verändert oder gelöscht werden.

Datenschutzrechtlich erforderliche Löschungen und Anonymisierungen bleiben davon unberührt.

**Abnahmekriterium** Führe eine dokumentierte Rollenänderung durch und prüfe die Protokollfelder. Reguläre Administration kann das Ereignis nicht unbemerkt ändern.

**Abhängigkeiten** [FR-0130](#fr-0130), [FR-0132](#fr-0132)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0145"></a>
### FR-0145 · Systemstatistik

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Der Administrationsbereich stellt aggregierte Informationen über den Zustand und die Entwicklung von trackdb bereit.

| Englisch | Deutsch |
| --- | --- |
| Total Tracks | Rennstrecken insgesamt |
| Active Tracks | Aktive Rennstrecken |
| Temporarily Closed Tracks | Vorübergehend geschlossene Rennstrecken |
| Archived Tracks | Archivierte Rennstrecken |
| Tracks by Country | Rennstrecken nach Land |
| Tracks by Classification | Rennstrecken nach Klassifizierung |
| Assigned Tracks | Rennstrecken mit Verantwortlichen |
| Unassigned Tracks | Rennstrecken ohne Verantwortliche |
| Registered Users | Registrierte Benutzerkonten |
| Active Accounts | Aktive Benutzerkonten |
| Suspended Accounts | Gesperrte Benutzerkonten |
| Pending Ownership Requests | Offene Anträge auf Bearbeitungsrechte |
| Pending Moderation Tasks | Offene Moderationsvorgänge |

Aggregierte Moderationsstatistiken begründen keinen Zugriff auf einzelne vertrauliche Moderationsvorgänge.

Die Statistik erfordert keine personenbezogene Verfolgung des allgemeinen Nutzungsverhaltens.

**Abnahmekriterium** Vergleiche Zählwerte mit bekannten Testdaten und prüfe, dass reine Administration keine vertraulichen Einzelvorgänge öffnen kann.

**Abhängigkeiten** [FR-0025](#fr-0025), [FR-0059](#fr-0059), [FR-0087](#fr-0087), [FR-0110](#fr-0110), [FR-0130](#fr-0130), [FR-0155](#fr-0155)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0146"></a>
### FR-0146 · Administrationsbenachrichtigungen

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Personen mit Administrationsrechten können über relevante administrative Vorgänge informiert werden.

| Ereignis | Benachrichtigung |
| --- | --- |
| Neuer Antrag auf Bearbeitungsrechte | Ja |
| Ergänzung angeforderter Nachweise | Ja |
| Zugewiesener administrativer Vorgang | Ja |
| Datenschutzanfrage | Ja |
| Sicherheitsrelevanter Vorgang | Ja |
| Änderung privilegierter Benutzerrollen | Ja |
| Fehlgeschlagener Datenimport | Ja |

Benachrichtigungen werden im Administrationsbereich bereitgestellt. Ergänzende E-Mail- Benachrichtigungen können individuell konfiguriert werden.

**Abnahmekriterium** Löse jedes Ereignis aus und prüfe administrative Meldungen und das konfigurierte E-Mail-Verhalten.

**Abhängigkeiten** [FR-0130](#fr-0130), [FR-0132](#fr-0132), [FR-0136](#fr-0136), [FR-0138](#fr-0138), [FR-0141](#fr-0141), [FR-0162](#fr-0162)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0147"></a>
### FR-0147 · Trennung von Infrastruktur und Anwendungsverwaltung

**Status** Angenommen  
**Beteiligte** Berechtigte Administration  
**Voraussetzungen** Verwende ein berechtigtes Administrationskonto und erfülle zusätzliche Vorgaben bei sensiblen Vorgängen.

**Beschreibung und funktionale Regeln**

Der Administrationsbereich von trackdb dient der funktionalen Verwaltung der Anwendung und ihrer Daten.

Folgende Aufgaben bleiben außerhalb der Anwendungsadministration:

Verwaltung des Firebase-Projekts.

Verwaltung des Google-Cloud-Projekts.

Verwaltung des GitHub-Repositories.

Produktionsdeployments.

Verwaltung von API-Schlüsseln und Zugangsdaten.

Infrastrukturkonfiguration.

Abrechnung externer Dienste.

Änderung des Anwendungsquellcodes.

Diese Aufgaben unterliegen weiterhin den freigegebenen Projektund Entwicklungsprozessen.

Administrationsrechte innerhalb von trackdb begründen keine Zugriffsrechte auf die zugrunde liegende Infrastruktur.

**Abnahmekriterium** Versuche als reine Anwendungsadministration Anbieter-, Bereitstellungs-, Abrechnungs- und Zugangsdatenverwaltung aufzurufen. Die Anwendungsrolle gewährt keinen solchen Zugriff.

**Abhängigkeiten** [FR-0005](#fr-0005), [FR-0008](#fr-0008), [FR-0130](#fr-0130)  
**Zugehörige Entscheidungen** [DEC-0004](../decisions/decision-register.de.md#dec-0004), [DEC-0006](../decisions/decision-register.de.md#dec-0006), [DEC-0015](../decisions/decision-register.de.md#dec-0015)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Internationalisierung

Abschnitt 7.16. Freigabe auf Seite 111.

<a id="fr-0148"></a>
### FR-0148 · Unterstützte Sprachen

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

trackdb unterstützt zunächst folgende Anwendungssprachen:

| Sprache | Sprachcode | Status |
| --- | --- | --- |
| Englisch | en | Standardsprache |
| Deutsch | de | Unterstützte Sprache |

Englisch ist die maßgebliche Ausgangssprache für sämtliche Übersetzungen.

Die Anwendung muss um weitere Sprachen erweitert werden können.

**Abnahmekriterium** Prüfe beide unterstützten Sprachen in einer vollständig übersetzten Ausgabe. Eine nicht unterstützte Browsersprache ohne höhere Präferenz fällt auf Englisch zurück.

**Abhängigkeiten** [FR-0152](#fr-0152), [FR-0163](#fr-0163)  
**Zugehörige Entscheidungen** [DEC-0009](../decisions/decision-register.de.md#dec-0009), [DEC-0010](../decisions/decision-register.de.md#dec-0010), [DEC-0030](../decisions/decision-register.de.md#dec-0030)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0149"></a>
### FR-0149 · Automatische Sprachauswahl

**Status** Angenommen  
**Beteiligte** Lesende und Sprachauswahl  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Die Sprachauswahl erfolgt in dieser Reihenfolge: ausdrücklich aufgerufene sprachspezifische URL, Sprachpräferenz des Kontos, lokal gespeicherte Präferenz, unterstützte Browsersprache, Englisch. Der geografische Standort bestimmt die Sprache nicht. Der Aufruf einer sprachspezifischen URL ändert keine gespeicherte Präferenz.

**Abnahmekriterium** Setze widersprüchliche Werte für URL, Konto, Browser-Speicher und Browsersprache und entferne sie der Reihe nach. Prüfe Rangfolge, Englisch als Rückfall und unveränderte Präferenzen beim Linkaufruf.

**Abhängigkeiten** [FR-0148](#fr-0148), [FR-0151](#fr-0151), [FR-0165](#fr-0165)  
**Zugehörige Entscheidungen** [RC-0002](../decisions/decision-register.de.md#rc-0002)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0150"></a>
### FR-0150 · Manuelle Sprachauswahl

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Die Sprachauswahl steht auf allen regulären Seiten unabhängig von Standort und Anmeldung zur Verfügung. Ansichten, Such- und Filterkriterien, Suchgebiet, Formulareingaben und Authentifizierung bleiben beim Wechsel erhalten. Ein sprachspezifischer Link wählt die verlinkte Version, ohne allein durch den Aufruf eine Präferenz zu speichern.

**Abnahmekriterium** Wechsle die Sprache in einem teilweise ausgefüllten Formular und bei aktiven Filtern, angemeldet und unangemeldet soweit verfügbar. Prüfe den Erhalt von Eingaben, Ansicht, Kriterien und Sitzung.

**Abhängigkeiten** [FR-0148](#fr-0148), [FR-0149](#fr-0149)  
**Zugehörige Entscheidungen** [RC-0002](../decisions/decision-register.de.md#rc-0002)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0151"></a>
### FR-0151 · Speicherung der Sprachpräferenz

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Eine ausdrücklich gewählte Sprache wird bei Gästen lokal und bei angemeldeten Personen im Konto und lokal gespeichert. Die Kontopräferenz steht auf anderen Geräten zur Verfügung. Die Speicherung ist keine Einwilligung in weitere Nutzungsverfolgung. Der Aufruf einer Sprach-URL ändert sie nicht.

**Abnahmekriterium** Wähle eine Sprache als Gast und danach angemeldet. Prüfe Speicherung auf einem zweiten Gerät und unveränderte Werte nach bloßem Besuch einer Sprach-URL.

**Abhängigkeiten** [FR-0052](#fr-0052), [FR-0148](#fr-0148)  
**Zugehörige Entscheidungen** [RC-0002](../decisions/decision-register.de.md#rc-0002)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0152"></a>
### FR-0152 · Vollständige Lokalisierung der Benutzeroberfläche

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Sämtliche nutzerseitigen Anwendungsbereiche werden vollständig übersetzt.

| Anwendungsbereich | Übersetzung |
| --- | --- |
| Navigation | Ja |
| Rennstreckenverzeichnis | Ja |
| Kartenbedienelemente der Anwendung | Ja |
| Such- und Filterfunktionen | Ja |
| Formulare | Ja |
| Validierungsmeldungen | Ja |
| Fehlermeldungen | Ja |
| Statusbezeichnungen | Ja |
| Benutzerverwaltung | Ja |
| Moderationsbereich | Ja |
| Administrationsbereich | Ja |
| Benachrichtigungen | Ja |
| Hilfeseiten | Ja |
| Rechtliche Informationen | Ja |
| Barrierefreiheitsbezogene Beschriftungen | Ja |

Eine Sprache soll erst dann regulär zur Auswahl angeboten werden, wenn sämtliche relevanten Anwendungsbereiche vollständig übersetzt sind.

Bei extern eingebundenen Diensten ist die jeweilige Sprachunterstützung des Dienstes zu berücksichtigen.

**Abnahmekriterium** Prüfe alle genannten Oberflächen samt Beschriftungen für assistive Technik und Grenzen externer Dienste. Eine unvollständige Sprache wird nicht regulär angeboten.

**Abhängigkeiten** [FR-0148](#fr-0148), [FR-0163](#fr-0163)  
**Zugehörige Entscheidungen** [DEC-0009](../decisions/decision-register.de.md#dec-0009), [DEC-0010](../decisions/decision-register.de.md#dec-0010), [DEC-0030](../decisions/decision-register.de.md#dec-0030)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0153"></a>
### FR-0153 · Sprachunabhängige Daten

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Standardisierte Rennstreckenattribute werden sprachunabhängig gespeichert und entsprechend der ausgewählten Anwendungssprache dargestellt.

Beispiele:

| Sprachunabhängiger Wert\* | Englisch | Deutsch |
| --- | --- | --- |
| onroad | Onroad | Onroad |
| offroad | Offroad | Offroad |
| indoor | Indoor | Halle |
| outdoor | Outdoor | Freigelände |
| asphalt | Asphalt | Asphalt |
| carpet | Carpet | Teppich |
| artificial_turf | Artificial Turf | Kunstrasen |
| temporarily_closed | Temporarily Closed | Vorübergehend geschlossen |

*Die dargestellten technischen Werte dienen der Veranschaulichung. Die endgültigen Bezeichner werden bei der Spezifikation des Datenmodells festgelegt.

Ein Sprachwechsel verändert keine gespeicherten Rennstreckendaten.

**Abnahmekriterium** Wechsle die Sprache für einen Eintrag mit Klassifizierung und Status und vergleiche die unveränderten gespeicherten Werte.

**Abhängigkeiten** [FR-0022](#fr-0022), [FR-0025](#fr-0025), [FR-0148](#fr-0148)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0154"></a>
### FR-0154 · Inhalte in der Originalsprache

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Eigennamen und durch Nutzer*innen bereitgestellte Informationen bleiben grundsätzlich in ihrer ursprünglichen Form erhalten.

Dies betrifft insbesondere:

| Information | Automatische Übersetzung |
| --- | --- |
| Rennstreckenname | Nein |
| Name der Betreiberorganisation | Nein |
| Straßenname | Nein |
| Ortsname | Nein |
| Anzeigename eines Benutzerkontos | Nein |
| Meldungsbeschreibung | Nein |
| Antragsbegründung | Nein |
| Individuelle Moderationsbegründung | Nein |

Standardisierte Länderbezeichnungen, Klassifizierungen und Statusinformationen werden hingegen entsprechend der Anwendungssprache dargestellt.

Eine automatische Übersetzung nutzergenerierter Inhalte ist zunächst nicht vorgesehen.

**Abnahmekriterium** Wechsle die Sprache bei Beispielen mit Eigennamen, Freitext und Standardwerten. Nur standardisierte Beschriftungen ändern sich.

**Abhängigkeiten** [FR-0153](#fr-0153)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0155"></a>
### FR-0155 · Länderunterstützung

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Das Rennstreckenverzeichnis unterstützt unterschiedliche Länder unabhängig von der verfügbaren Anwendungssprache.

Die bereits freigegebene geografische Erweiterung bleibt verbindlich:

Phase Geografischer Umfang 1 Deutschland 2 Westeuropa 3 USA 4 Weltweit Länder werden anhand standardisierter Ländercodes gemäß ISO 3166-1 Alpha-2 eindeutig identifiziert.

| Land | Ländercode |
| --- | --- |
| Deutschland | DE |
| Frankreich | FR |
| Niederlande | NL |
| Vereinigtes Königreich | GB |
| Vereinigte Staaten | US |

Die Aufnahme eines weiteren Landes setzt nicht zwingend die Unterstützung seiner jeweiligen Landessprache voraus.

**Abnahmekriterium** Lade Datensätze mit DE, FR, NL, GB und US ohne deren jeweilige Landessprache vorauszusetzen. Die Kennungen bleiben beim Sprachwechsel gleich.

**Abhängigkeiten** [FR-0148](#fr-0148)  
**Zugehörige Entscheidungen** [DEC-0022](../decisions/decision-register.de.md#dec-0022)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0156"></a>
### FR-0156 · Internationale Anschriftenformate

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

trackdb unterstützt länderspezifische Anschriften und Postleitzahlensysteme.

Beispielsweise:

| Land | Postleitzahlenformat |
| --- | --- |
| Deutschland | 32458 |
| Niederlande | 1234 AB |
| Vereinigtes Königreich | SW1A 1AA |
| USA | 90210 |
| Kanada | K1A 0B1 |

Dabei gelten folgende Anforderungen:

Postleitzahlen können Buchstaben, Ziffern, Leerzeichen und zulässige Sonderzeichen enthalten.

Führende Nullen bleiben erhalten.

Länder ohne Postleitzahlensystem werden unterstützt.

Die Validierung berücksichtigt das jeweilige Land.

Die Darstellung von Anschriften erfolgt entsprechend den landesspezifischen Konventionen.

Die Gruppierung nach Postleitzahlenbereichen berücksichtigt nationale Besonderheiten.

Für Länder ohne geeignetes Postleitzahlensystem muss eine alternative geografische Gruppierung möglich sein.

**Abnahmekriterium** Prüfe niederländische, britische, kanadische und mit Null beginnende Postleitzahlen sowie ein Land ohne Postleitzahlensystem. Darstellung, Validierung und Gruppierung berücksichtigen das Land.

**Abhängigkeiten** [FR-0155](#fr-0155)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0157"></a>
### FR-0157 · Internationale Schriftzeichen

**Status** Angenommen  
**Beteiligte** Nutzende und Datenverarbeitung  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Die Anwendung unterstützt internationale Schriftsysteme und Sonderzeichen.

Dazu zählen insbesondere:

Lateinische Schriftzeichen einschließlich diakritischer Zeichen.

Kyrillische Schriftzeichen.

Griechische Schriftzeichen.

Arabische Schriftzeichen.

Chinesische, japanische und koreanische Schriftzeichen.

Namen, Anschriften und sonstige Texte dürfen durch Speicherung, Suche, Bearbeitung oder Export nicht verfälscht werden.

Die vollständige Unterstützung rechtsläufiger und linksläufiger Benutzeroberflächen muss bei der späteren Erweiterung um entsprechende Anwendungssprachen berücksichtigt werden.

**Abnahmekriterium** Speichere, suche, bearbeite und exportiere Beispiele aller genannten Schriftsysteme. Keine Zeichen ändern sich oder gehen verloren.

**Abhängigkeiten** [FR-0153](#fr-0153)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0158"></a>
### FR-0158 · Maßeinheiten

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Nutzer*innen können zwischen metrischen und imperialen Maßeinheiten wählen.

| Messgröße | Metrisch | Imperial |
| --- | --- | --- |
| Entfernung | km | mi |
| Streckenlänge | m | ft |
| Streckenbreite | m | ft |

Geografische Entfernungen und physische Abmessungen werden intern in einheitlichen metrischen Einheiten gespeichert beziehungsweise verarbeitet.

Die Auswahl der Maßeinheit verändert ausschließlich die Darstellung und Eingabe, nicht die tatsächlichen Werte.

Der freigegebene Standard-Suchradius von 100 km entspricht beispielsweise rund 62,1 mi.

**Abnahmekriterium** Wechsle einen 100-km-Radius und eine Streckenlänge in imperiale Einheiten und zurück. Der Radius erscheint als etwa 62,1 mi, die metrischen Werte bleiben unverändert.

**Abhängigkeiten** [FR-0027](#fr-0027), [FR-0031](#fr-0031)  
**Zugehörige Entscheidungen** [DEC-0030](../decisions/decision-register.de.md#dec-0030)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0159"></a>
### FR-0159 · Lokalisierte Zahlenformate

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Numerische Werte werden entsprechend den regionalen Formatierungseinstellungen dargestellt.

| Wert | Englisch (USA) | Deutsch (Deutschland) |
| --- | --- | --- |
| Dezimalzahl | 12.5 | 12,5 |
| Tausenderzahl | 1,250 | 1.250 |
| Streckenlänge | 125.5 m | 125,5 m |

Numerische Eingabefelder müssen die jeweils unterstützten lokalen Zahlenformate korrekt interpretieren.

Die interne Speicherung bleibt unabhängig vom Darstellungsformat.

**Abnahmekriterium** Erfasse 12.5 für en-US und 12,5 für de-DE. Beide speichern denselben Wert. Prüfe die passenden Tausender- und Dezimaltrennzeichen in der Anzeige.

**Abhängigkeiten** [FR-0161](#fr-0161)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0160"></a>
### FR-0160 · Lokalisierte Datums- und Zeitformate

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Datumsund Zeitangaben werden entsprechend den regionalen Einstellungen dargestellt.

| Format | Englisch (USA) | Deutsch (Deutschland) |
| --- | --- | --- |
| Datum | 11/30/2026 | 30.11.2026 |
| Uhrzeit | 2:30 PM | 14:30 |
| Datum und Uhrzeit | Nov 30, 2026, 2:30 PM | 30.11.2026, 14:30 |

Zeitpunkte werden intern eindeutig und zeitzonenunabhängig gespeichert.

Die Anwendung berücksichtigt bei der Darstellung die jeweils relevante Zeitzone.

Bei einer späteren Erweiterung um Rennveranstaltungen muss zwischen der Zeitzone der Veranstaltung und der lokalen Zeitzone der betrachtenden Person unterschieden werden.

**Abnahmekriterium** Zeige denselben Zeitpunkt für en-US und de-DE sowie in zwei Zonen an. Format und Uhrzeit ändern sich passend, der gespeicherte Zeitpunkt bleibt gleich. Prüfe bei Veranstaltungen getrennte Zonen.

**Abhängigkeiten** [FR-0161](#fr-0161)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0161"></a>
### FR-0161 · Regionale und sprachliche Präferenzen

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Anwendungssprache, regionale Formatierung und Maßeinheiten werden als voneinander unabhängige Präferenzen behandelt.

Beispielsweise sind folgende Kombinationen zulässig:

| Anwendungssprache | Regionale Formatierung | Maßeinheiten |
| --- | --- | --- |
| Englisch | Deutschland | Metrisch |
| Englisch | USA | Imperial |
| Deutsch | Deutschland | Metrisch |
| Deutsch | USA | Imperial |

Standardmäßig werden regionale Formatierung und Maßeinheiten anhand der verfügbaren Browsereinstellungen beziehungsweise der gewählten Region vorbelegt.

Nutzer*innen können diese Einstellungen unabhängig voneinander ändern.

**Abnahmekriterium** Wähle Englisch mit deutscher Formatierung und metrischen Einheiten, dann Deutsch mit US-Formatierung und imperialen Einheiten. Jede einzelne Änderung lässt die anderen Präferenzen bestehen.

**Abhängigkeiten** [FR-0148](#fr-0148), [FR-0150](#fr-0150), [FR-0151](#fr-0151), [FR-0158](#fr-0158)  
**Zugehörige Entscheidungen** [DEC-0030](../decisions/decision-register.de.md#dec-0030)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0162"></a>
### FR-0162 · Lokalisierte Benachrichtigungen

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Systemgenerierte Benachrichtigungen werden in der bevorzugten Anwendungssprache der empfangenden Person bereitgestellt.

Dies gilt insbesondere für Benachrichtigungen über:

Rennstreckeneinreichungen.

Änderungseinreichungen.

Anträge auf Bearbeitungsrechte.

Meldungen.

Kontoverwaltung.

Moderationsvorgänge.

Administrative Vorgänge.

Individuell formulierte Begründungen und Mitteilungen bleiben entsprechend FR-0154 in ihrer ursprünglichen Sprache erhalten.

**Abnahmekriterium** Sende eine Standardnachricht mit individueller Begründung an zwei Konten mit unterschiedlichen Sprachen. Nur der Systemtext wird übersetzt.

**Abhängigkeiten** [FR-0148](#fr-0148), [FR-0151](#fr-0151), [FR-0154](#fr-0154), [FR-0163](#fr-0163)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0163"></a>
### FR-0163 · Rückfall bei fehlender Übersetzung

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Wenn eine einzelne Übersetzung nicht verfügbar ist, verwendet die Anwendung die entsprechende englische Ausgangsfassung.

Fehlende Übersetzungen dürfen nicht dazu führen, dass:

Anwendungsfunktionen nicht mehr verfügbar sind.

Benutzeroberflächen unbrauchbar werden.

Technische Übersetzungsschlüssel angezeigt werden.

Daten nicht mehr verarbeitet werden können.

Fehlende Übersetzungen gelten als zu behebende Qualitätsmängel.

**Abnahmekriterium** Entferne einen übersetzten Beispieltext. Englischer Text erscheint, die Funktion bleibt bedienbar und es wird kein technischer Schlüssel angezeigt.

**Abhängigkeiten** [FR-0148](#fr-0148)  
**Zugehörige Entscheidungen** [DEC-0030](../decisions/decision-register.de.md#dec-0030)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0164"></a>
### FR-0164 · Qualitätssicherung von Übersetzungen

**Status** Angenommen  
**Beteiligte** Übersetzungsverantwortliche und Nutzende  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Übersetzungen müssen bei Änderungen der Anwendung konsistent gepflegt werden.

Die Qualitätssicherung berücksichtigt insbesondere:

Vollständigkeit der Übersetzungen.

Einheitliche Terminologie.

Inhaltliche Übereinstimmung.

Gendergerechte beziehungsweise genderneutrale Formulierungen.

Grammatikalisch korrekte Singularund Pluralformen.

Unterschiedliche Textlängen.

Korrekte Darstellung von Variablen.

Barrierefreiheit.

Übereinstimmung mit Material Design 3.

Neue oder geänderte Anwendungsfunktionen müssen in sämtlichen regulär unterstützten Anwendungssprachen verfügbar sein.

**Abnahmekriterium** Prüfe denselben geänderten Ablauf in beiden Sprachen mit Singular und Plural, Variablen, langen Texten und Beschriftungen für assistive Technik. Vergleiche Verhalten und Terminologie.

**Abhängigkeiten** [FR-0148](#fr-0148), [FR-0152](#fr-0152), [FR-0163](#fr-0163)  
**Zugehörige Entscheidungen** [DEC-0008](../decisions/decision-register.de.md#dec-0008), [DEC-0009](../decisions/decision-register.de.md#dec-0009), [DEC-0010](../decisions/decision-register.de.md#dec-0010)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0165"></a>
### FR-0165 · Sprachspezifische URLs

**Status** Angenommen  
**Beteiligte** Alle Personen und für Lokalisierung Zuständige  
**Voraussetzungen** Verwende die zutreffende unterstützte Sprache, Regionaleinstellung oder Rückfallregel.

**Beschreibung und funktionale Regeln**

Öffentliche Seiten sind sprachspezifisch direkt aufrufbar und teilbar. Streckenkennung und bestehende dauerhafte Links bleiben bei Sprachwechsel gültig. Suchmaschinen können Sprachversionen unterscheiden. Der Linkaufruf ändert die gespeicherte Präferenz nicht. URL-Struktur und technische Umsetzung bleiben offen.

**Abnahmekriterium** Öffne beide Sprachlinks mit abweichender gespeicherter Sprache. Prüfe Link-Sprache, unveränderte Präferenz, stabile Streckenkennung und unterscheidbare öffentliche Links.

**Abhängigkeiten** [FR-0016](#fr-0016), [FR-0148](#fr-0148), [FR-0151](#fr-0151)  
**Zugehörige Entscheidungen** [RC-0002](../decisions/decision-register.de.md#rc-0002)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Hilfe und Informationen

Abschnitt 7.17. Freigabe auf Seite 123.

<a id="fr-0166"></a>
### FR-0166 · Hilfebereich

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt einen zentralen Hilfebereich bereit.

Dieser ist unabhängig vom Anmeldestatus zugänglich und über die reguläre Anwendungsnavigation erreichbar.

Der Hilfebereich umfasst folgende Themen:

| Englisch | Deutsch |
| --- | --- |
| Getting Started | Erste Schritte |
| Track Directory | Rennstreckenverzeichnis |
| Search and Filtering | Suche und Filterung |
| Map and Location | Karte und Standort |
| User Accounts | Benutzerkonten |
| Adding Tracks | Rennstrecken hinzufügen |
| Editing Tracks | Rennstrecken bearbeiten |
| Track Ownership | Streckeninhaberschaft |
| Reporting Tracks | Rennstrecken melden |
| Moderation | Moderation |
| Language and Regional Settings | Sprache und regionale Einstellungen |
| Frequently Asked Questions | Häufig gestellte Fragen |

Die Inhalte entsprechen dem jeweils veröffentlichten Funktionsumfang der Anwendung.

**Abnahmekriterium** Öffne die Hilfe abgemeldet über die reguläre Navigation und prüfe Themenabdeckung und Übereinstimmung mit dem veröffentlichten Funktionsumfang.

**Abhängigkeiten** [FR-0001](#fr-0001), [FR-0152](#fr-0152), [FR-0182](#fr-0182)  
**Zugehörige Entscheidungen** [DEC-0009](../decisions/decision-register.de.md#dec-0009), [DEC-0010](../decisions/decision-register.de.md#dec-0010)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0167"></a>
### FR-0167 · Kontextbezogene Hilfe

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

Anwendungsfunktionen können kontextbezogene Hilfestellungen bereitstellen.

Dies betrifft insbesondere erklärungsbedürftige Eingabefelder, Klassifizierungen, Berechtigungen und Bearbeitungszustände.

| Anwendungsbereich | Beispiel |
| --- | --- |
| Standort | Erklärung des Plus Codes |
| Klassifizierung | Unterschied zwischen Streckentyp und Streckenbelag |
| Streckeninhaberschaft | Bedeutung der Bearbeitungsrechte |
| Einreichungen | Erklärung der Moderationspflicht |
| Geolokalisierung | Verwendung des Gerätestandorts |
| Archivierung | Bedeutung dauerhaft geschlossener Rennstrecken |

Kontextbezogene Hilfestellungen müssen den Anforderungen von Material Design 3 und der Barrierefreiheit entsprechen.

**Abnahmekriterium** Öffne kontextbezogene Hilfe für typische Felder und Zustände per Tastatur. Sie erklärt den Kontext und bleibt erreichbar, ohne Eingaben zu verlieren.

**Abhängigkeiten** [FR-0021](#fr-0021), [FR-0022](#fr-0022), [FR-0029](#fr-0029), [FR-0045](#fr-0045), [FR-0087](#fr-0087), [FR-0166](#fr-0166), [FR-0183](#fr-0183)  
**Zugehörige Entscheidungen** [DEC-0008](../decisions/decision-register.de.md#dec-0008)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0168"></a>
### FR-0168 · Referenz zur Rennstreckenklassifizierung

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt eine öffentliche Referenz sämtlicher standardisierter Rennstreckenklassifizierungen bereit.

| Englisch | Deutsch |
| --- | --- |
| Track Type | Streckentyp |
| Environment | Umgebung |
| Surface | Streckenbelag |
| Scale | Maßstab |
| Power Source | Antriebsart |
| Track Status | Betriebszustand |

Für die jeweiligen Klassifizierungswerte werden Definitionen und gegebenenfalls Anwendungsbeispiele bereitgestellt.

Die Referenz dient insbesondere der einheitlichen Erfassung von Rennstreckendaten.

Sie muss mit dem freigegebenen Datenmodell übereinstimmen.

**Abnahmekriterium** Vergleiche die öffentlichen Definitionen und Auswahlwerte mit freigegebenen Klassifizierungen und Zuständen. Es fehlen keine Werte und es gibt keine Widersprüche.

**Abhängigkeiten** [FR-0022](#fr-0022), [FR-0025](#fr-0025), [FR-0166](#fr-0166)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0169"></a>
### FR-0169 · Richtlinien zur gemeinschaftlichen Datenpflege

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb veröffentlicht Richtlinien für die gemeinschaftliche Pflege des Rennstreckenverzeichnisses.

Diese erläutern insbesondere:

Welche Rennstrecken aufgenommen werden können. Private Clubstrecken mit Zugang ausschließlich für Mitglieder oder persönlich eingeladene Personen sowie temporär eingerichtete Strecken, etwa für einzelne Veranstaltungen, werden nicht aufgenommen. Eine dauerhaft angelegte Strecke, auf der Gäste nach Absprache fahren dürfen, kann auch ohne regelmäßige Betriebszeiten oder veröffentlichte Gastfahrtermine aufgenommen werden. Für vorübergehend geschlossene, ansonsten zulässige Strecken gelten FR-0025 und FR-0034.

Welche Informationen erforderlich sind.

Welche Qualitätsanforderungen gelten.

Wie Informationen überprüft werden sollen.

Welche Quellen verwendet werden dürfen.

Wie doppelte Rennstreckeneinträge vermieden werden.

Wie Änderungen und Meldungen eingereicht werden.

Wie Bearbeitungsrechte beantragt werden können.

Die Richtlinien berücksichtigen die geltenden Lizenzbestimmungen und den Schutz personenbezogener Informationen.

**Abnahmekriterium** Rufe die öffentlichen Richtlinien als neue beitragende Person auf und finde alle genannten Abläufe samt Vorgaben zu Quellen, Lizenzierung und Datenschutz. Prüfe, dass die Richtlinien private und temporäre Strecken von dauerhaft angelegten Strecken mit Gastzugang nach Absprache auch ohne regelmäßige Betriebszeiten und von vorübergehend geschlossenen, ansonsten zulässigen Strecken unterscheiden.

**Abhängigkeiten** [FR-0063](#fr-0063), [FR-0066](#fr-0066), [FR-0075](#fr-0075), [FR-0088](#fr-0088), [FR-0101](#fr-0101), [FR-0166](#fr-0166), [FR-0174](#fr-0174)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0170"></a>
### FR-0170 · Moderationsgrundsätze

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt öffentlich zugängliche Informationen über die Grundsätze der Moderation bereit.

Diese umfassen folgende Themen:

| Englisch | Deutsch |
| --- | --- |
| Submission Review | Prüfung von Einreichungen |
| Approval Criteria | Freigabekriterien |
| Rejection Criteria | Ablehnungskriterien |
| Correction Requests | Überarbeitungsanforderungen |
| Duplicate Handling | Behandlung von Duplikaten |
| Report Handling | Bearbeitung von Meldungen |
| Ownership Decisions | Entscheidungen über Bearbeitungsrechte |
| Conflict of Interest | Interessenkonflikte |

Die Veröffentlichung dieser Grundsätze dient der Transparenz und Nachvollziehbarkeit von Entscheidungen.

Vertrauliche Moderationsinformationen, personenbezogene Daten und sicherheitsrelevante interne Verfahren werden nicht veröffentlicht.

**Abnahmekriterium** Prüfe öffentliche Grundsätze für jede Entscheidungsart und das Fehlen privater Beispieldaten und vertraulicher Verfahren.

**Abhängigkeiten** [FR-0090](#fr-0090), [FR-0110](#fr-0110), [FR-0116](#fr-0116), [FR-0119](#fr-0119), [FR-0122](#fr-0122), [FR-0126](#fr-0126), [FR-0166](#fr-0166)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0171"></a>
### FR-0171 · Häufig gestellte Fragen

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt eine Sammlung häufig gestellter Fragen und Antworten bereit.

Diese soll insbesondere folgende Fragen beantworten:

Was ist trackdb?

Ist die Nutzung kostenlos?

Warum fehlt eine bestimmte Rennstrecke?

Wie kann ich eine Rennstrecke hinzufügen?

Warum muss eine Einreichung geprüft werden?

Wie kann ich fehlerhafte Informationen melden?

Wie kann ich die Bearbeitungsrechte für eine Rennstrecke erhalten?

Warum benötigt trackdb meinen Standort?

Darf ich die Rennstreckendaten weiterverwenden?

Wie kann ich mein Benutzerkonto löschen?

Die Sammlung kann entsprechend den Erfahrungen aus dem laufenden Betrieb erweitert werden.

**Abnahmekriterium** Finde abgemeldet Antworten zu allen zehn freigegebenen Themen und prüfe ihre Übereinstimmung mit verfügbaren Funktionen.

**Abhängigkeiten** [FR-0060](#fr-0060), [FR-0166](#fr-0166), [FR-0174](#fr-0174), [FR-0177](#fr-0177)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0172"></a>
### FR-0172 · Hilfesuche

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

Nutzer*innen können die Inhalte des Hilfebereichs durchsuchen.

Die Suche berücksichtigt:

Seitentitel.

Überschriften.

Inhaltliche Texte.

Relevante Schlagwörter.

Die ausgewählte Anwendungssprache.

Suchergebnisse verweisen unmittelbar auf die entsprechenden Hilfeinhalte.

Die Hilfesuche ist funktional von der Rennstreckensuche getrennt.

**Abnahmekriterium** Finde Hilfeseiten anhand von Titel, Überschrift, Text und Schlagwort in der gewählten Sprache. Treffer führen zur Hilfe und enthalten keine Streckeneinträge.

**Abhängigkeiten** [FR-0030](#fr-0030), [FR-0148](#fr-0148), [FR-0166](#fr-0166)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0173"></a>
### FR-0173 · Über trackdb

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt eine öffentlich zugängliche Projektbeschreibung bereit.

Diese umfasst:

| Englisch | Deutsch |
| --- | --- |
| Project Overview | Projektübersicht |
| Mission | Projektauftrag |
| Project Objectives | Projektziele |
| Community Contributions | Gemeinschaftliche Beteiligung |
| Geographic Coverage | Geografische Abdeckung |
| Open Source | Open Source |
| Licensing | Lizenzierung |
| Project Development | Projektentwicklung |

Die Projektbeschreibung orientiert sich an der freigegebenen Projektidentität und den verbindlichen Projektentscheidungen.

Noch nicht freigegebene Funktionen dürfen nicht als bereits verfügbar dargestellt werden.

**Abnahmekriterium** Prüfe alle acht Themen und dass eine zurückgestellte Funktion nicht als verfügbar dargestellt wird.

**Abhängigkeiten** [FR-0010](#fr-0010), [FR-0155](#fr-0155), [FR-0174](#fr-0174), [FR-0182](#fr-0182)  
**Zugehörige Entscheidungen** [DEC-0001](../decisions/decision-register.de.md#dec-0001), [DEC-0003](../decisions/decision-register.de.md#dec-0003)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0174"></a>
### FR-0174 · Lizenzinformationen

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt die geltenden Lizenzbestimmungen öffentlich und verständlich dar.

Die bereits freigegebene Lizenzierung bleibt unverändert:

| Bestandteil | Lizenz |
| --- | --- |
| Anwendungsquellcode | GNU AGPL-3.0-only |
| Rennstreckendatenbank | CC BY-NC-SA 4.0 |
| Dokumentation | CC BY-NC-SA 4.0 |
| Redaktionelle Inhalte | CC BY-NC-SA 4.0 |
| Eigene Grafiken und Symbole | CC BY-NC-SA 4.0 |
| Projektname | Alle Rechte vorbehalten |
| Projektlogo | Alle Rechte vorbehalten |

Die Lizenzinformationen enthalten Verweise auf die jeweiligen vollständigen Lizenztexte.

Die unterschiedlichen Lizenzierungen müssen eindeutig voneinander abgegrenzt werden.

Lizenzbestimmungen externer Komponenten und Dienste werden gesondert berücksichtigt.

**Abnahmekriterium** Prüfe jede Kategorie und öffne ihre vollständigen Lizenztexte. Bedingungen Dritter sind, soweit zutreffend, separat ersichtlich.

**Abhängigkeiten** [FR-0176](#fr-0176)  
**Zugehörige Entscheidungen** [DEC-0007](../decisions/decision-register.de.md#dec-0007)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0175"></a>
### FR-0175 · Quellcodezugriff

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt einen öffentlich zugänglichen Verweis auf das maßgebliche GitHub-Repository bereit.

github.com/andykuetemeier/trackdb Darüber hinaus werden die entsprechend der GNU AGPL-3.0 erforderlichen Möglichkeiten zum Bezug des korrespondierenden Quellcodes der betriebenen Anwendung bereitgestellt.

Die Bereitstellung des Quellcodes begründet keine Zugriffsrechte auf private Datenbestände oder die Anwendungsinfrastruktur.

**Abnahmekriterium** Öffne als Gast das Repository und den zur betriebenen Fassung gehörigen Quellcode. Private Daten und Infrastruktur bleiben unzugänglich.

**Abhängigkeiten** [FR-0174](#fr-0174), [FR-0147](#fr-0147)  
**Zugehörige Entscheidungen** [DEC-0004](../decisions/decision-register.de.md#dec-0004), [DEC-0007](../decisions/decision-register.de.md#dec-0007)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0176"></a>
### FR-0176 · Rechtliche Informationen

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt die erforderlichen rechtlichen Informationen öffentlich zugänglich bereit.

| Englisch | Deutsch |
| --- | --- |
| Legal Notice | Impressum |
| Privacy Policy | Datenschutzerklärung |
| Terms of Use | Nutzungsbedingungen |
| Licensing Information | Lizenzinformationen |
| Third-party Notices | Hinweise zu Drittanbietern |

Rechtliche Informationen müssen unabhängig vom Anmeldestatus erreichbar sein.

Die konkreten Inhalte werden im Rahmen der rechtlichen und datenschutzrechtlichen Projektkonzeption festgelegt.

**Abnahmekriterium** Öffne alle fünf Rechtsinformationen als Gast und prüfe, dass es die jeweils gültigen Fassungen sind.

**Abhängigkeiten** [FR-0001](#fr-0001), [FR-0152](#fr-0152)  
**Zugehörige Entscheidungen** [DEC-0007](../decisions/decision-register.de.md#dec-0007)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0177"></a>
### FR-0177 · Datenschutz- und Standortinformationen

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb erläutert die Verwendung personenbezogener Informationen und geografischer Standortdaten in verständlicher Form.

Insbesondere wird erläutert:

Welche Standortinformationen verwendet werden.

Zu welchem Zweck Standortinformationen verwendet werden.

Wie eine Standortfreigabe erteilt oder verweigert werden kann.

Wie eine manuelle Standortauswahl vorgenommen werden kann.

Welche Informationen öffentlich sichtbar sind.

Welche Informationen ausschließlich intern verarbeitet werden.

Welche externen Dienste eingebunden werden.

Wie personenbezogene Informationen gelöscht werden können.

Diese Informationen ergänzen die formale Datenschutzerklärung, ersetzen diese jedoch nicht.

**Abnahmekriterium** Finde abgemeldet Angaben zu allen genannten Punkten und prüfe die Erreichbarkeit der gesonderten Datenschutzerklärung.

**Abhängigkeiten** [FR-0044](#fr-0044), [FR-0045](#fr-0045), [FR-0046](#fr-0046), [FR-0060](#fr-0060), [FR-0061](#fr-0061), [FR-0176](#fr-0176)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0178"></a>
### FR-0178 · Kontakt und Unterstützung

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt eine öffentlich zugängliche Kontaktmöglichkeit für projektbezogene Anliegen bereit.

Folgende Anliegen werden unterschieden:

| Englisch | Deutsch |
| --- | --- |
| General Inquiry | Allgemeine Anfrage |
| Technical Support | Technische Unterstützung |
| Account Support | Unterstützung bei Benutzerkonten |
| Moderation Inquiry | Anfrage zur Moderation |
| Privacy Inquiry | Datenschutzanfrage |
| Licensing Inquiry | Lizenzanfrage |
| Security Report | Sicherheitsmeldung |

Die Kontaktaufnahme muss auch ohne Benutzerkonto möglich sein.

Für sicherheitsrelevante und datenschutzrechtliche Anliegen werden geeignete vertrauliche Kommunikationswege bereitgestellt.

Ob die Kontaktaufnahme über E-Mail, ein Kontaktformular oder eine Kombination beider Möglichkeiten erfolgt, bleibt zunächst offen.

**Abnahmekriterium** Finde Kontaktmöglichkeiten ohne Anmeldung. Datenschutz- und Sicherheitsanliegen können vertraulich statt öffentlich gemeldet werden.

**Abhängigkeiten** [FR-0001](#fr-0001), [FR-0176](#fr-0176)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0179"></a>
### FR-0179 · Rückmeldungen und Funktionsvorschläge

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

Nutzer*innen können Verbesserungsvorschläge und technische Fehlermeldungen übermitteln.

Dabei wird zwischen unterschiedlichen Anliegen unterschieden:

| Anliegen | Zuständiger Bereich |
| --- | --- |
| Fehlerhafte Rennstreckeninformationen | Meldesystem |
| Technischer Anwendungsfehler | Projektentwicklung |
| Funktionsvorschlag | Projektentwicklung |
| Verbesserung der Benutzeroberfläche | Projektentwicklung |
| Sicherheitslücke | Vertraulicher Sicherheitskanal |
| Datenschutzanliegen | Datenschutzkontakt |

Für öffentliche technische Fehlermeldungen und Funktionsvorschläge kann auf GitHub Issues verwiesen werden.

Die bereits freigegebene englische Sprachregelung für GitHub Issues bleibt bestehen.

Eine automatische Erstellung von GitHub Issues durch die Anwendung ist zunächst nicht vorgesehen.

**Abnahmekriterium** Prüfe alle vorgesehenen Wege. Vertrauliche und sicherheitsrelevante Anliegen gehen nicht öffentlich ein und die Anwendung erstellt kein GitHub-Issue automatisch.

**Abhängigkeiten** [FR-0101](#fr-0101), [FR-0178](#fr-0178)  
**Zugehörige Entscheidungen** [DEC-0012](../decisions/decision-register.de.md#dec-0012)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0180"></a>
### FR-0180 · Versionsinformationen

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb stellt Informationen über veröffentlichte Anwendungsversionen und relevante funktionale Änderungen bereit.

Diese umfassen insbesondere:

Neu eingeführte Funktionen.

Wesentliche Verbesserungen.

Relevante Fehlerkorrekturen.

Änderungen bestehender Funktionen.

Entfernung bisheriger Funktionen.

Die Informationen müssen dem tatsächlich veröffentlichten Funktionsumfang entsprechen.

Die technischen Release Notes und Changelogs werden weiterhin ausschließlich auf Englisch im GitHub-Repository geführt. Nutzerorientierte Zusammenfassungen können innerhalb der Anwendung auf Englisch und Deutsch bereitgestellt werden.

**Abnahmekriterium** Vergleiche eine Versionsübersicht mit veröffentlichtem Funktionsumfang und Repository. Unveröffentlichte Funktionen fehlen und technische Versionshinweise bleiben englisch.

**Abhängigkeiten** [FR-0148](#fr-0148), [FR-0175](#fr-0175), [FR-0182](#fr-0182)  
**Zugehörige Entscheidungen** [DEC-0012](../decisions/decision-register.de.md#dec-0012)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0181"></a>
### FR-0181 · Betriebsinformationen

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

trackdb kann Informationen über den aktuellen Anwendungsbetrieb bereitstellen.

| Englisch | Deutsch |
| --- | --- |
| Scheduled Maintenance | Geplante Wartung |
| Service Disruption | Dienststörung |
| Limited Availability | Eingeschränkte Verfügbarkeit |
| Service Restoration | Wiederherstellung des Betriebs |

Die Veröffentlichung erfolgt über die in FR-0143 definierten Anwendungshinweise.

Eine eigenständige externe Statusseite ist zunächst nicht Bestandteil des verbindlichen Funktionsumfangs.

**Abnahmekriterium** Veröffentliche jeden Betriebshinweis über die Anwendungsmitteilungen und prüfe die Erreichbarkeit des passenden lokalisierten Textes.

**Abhängigkeiten** [FR-0143](#fr-0143), [FR-0148](#fr-0148)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0182"></a>
### FR-0182 · Konsistenz der Dokumentation

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

Hilfeinhalte, Projektinformationen und Anwendungsdokumentation müssen mit dem veröffentlichten Funktionsumfang übereinstimmen.

Dabei gelten folgende Anforderungen:

Hilfeinhalte werden bei funktionalen Änderungen aktualisiert.

Sämtliche regulär unterstützten Anwendungssprachen werden berücksichtigt.

Veraltete Anleitungen werden korrigiert oder entfernt.

Verweise auf externe Ressourcen werden gepflegt.

Verbindliche Projektdokumentation bleibt im GitHub-Repository maßgeblich.

Widersprüchliche Dokumentationsbestände werden vermieden.

**Abnahmekriterium** Prüfe nach einer veröffentlichten Änderung aktuelle Anleitungen und gültige Verweise in beiden Sprachen. Verbindliche Spezifikationen sind auf GitHub nachvollziehbar.

**Abhängigkeiten** [FR-0152](#fr-0152), [FR-0164](#fr-0164)  
**Zugehörige Entscheidungen** [DEC-0004](../decisions/decision-register.de.md#dec-0004), [DEC-0011](../decisions/decision-register.de.md#dec-0011)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0183"></a>
### FR-0183 · Barrierefreie Informationen

**Status** Angenommen  
**Beteiligte** Alle Personen und Dokumentationsverantwortliche  
**Voraussetzungen** Verwende Informationen für den veröffentlichten Funktionsumfang in der zutreffenden Sprache.

**Beschreibung und funktionale Regeln**

Sämtliche Hilfeund Informationsbereiche müssen barrierefrei zugänglich sein.

Dies umfasst insbesondere:

Semantisch strukturierte Inhalte.

Verständliche Sprache.

Eindeutige Überschriften.

Aussagekräftige Linkbeschriftungen.

Tastaturbedienbarkeit.

Unterstützung assistiver Technologien.

Responsive Darstellung.

Textalternativen für relevante Abbildungen.

Die konkreten überprüfbaren Anforderungen an die Barrierefreiheit werden im Rahmen der nichtfunktionalen Anforderungen festgelegt.

**Abnahmekriterium** Bediene typische Hilfeinhalte per Tastatur und assistiver Technik bei schmaler und breiter Ansicht. Prüfe logische Überschriften, verständliche Links und Bildalternativen.

**Abhängigkeiten** [FR-0166](#fr-0166)  
**Zugehörige Entscheidungen** [DEC-0008](../decisions/decision-register.de.md#dec-0008)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Externe Integrationen

Abschnitt 7.18. Freigabe auf Seite 136.

<a id="fr-0184"></a>
### FR-0184 · Anbindung externer Dienste

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

trackdb soll die Anbindung externer Dienste ermöglichen.

Dabei werden folgende Integrationsbereiche unterschieden:

| Englisch | Deutsch |
| --- | --- |
| Mapping Services | Kartendienste |
| Geocoding Services | Geokodierungsdienste |
| Authentication Services | Authentifizierungsdienste |
| Notification Services | Benachrichtigungsdienste |
| Timing Systems | Zeitnahmesysteme |
| Race Management Systems | Rennmanagementsysteme |
| Registration Platforms | Anmeldeplattformen |
| Results Platforms | Ergebnisplattformen |
| External Track Directories | Externe Rennstreckenverzeichnisse |

Die Auswahl konkreter Dienste erfolgt im Rahmen gesonderter technischer und wirtschaftlicher Bewertungen.

**Abnahmekriterium** Prüfe für jeden vorgeschlagenen Dienst Kategorie und gesondert bewerteten Funktionsumfang vor der Aktivierung.

**Abhängigkeiten** [FR-0147](#fr-0147), [FR-0197](#fr-0197), [FR-0199](#fr-0199), [FR-0200](#fr-0200)  
**Zugehörige Entscheidungen** [DEC-0033](../decisions/decision-register.de.md#dec-0033), [DEC-0031](../decisions/decision-register.de.md#dec-0031)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0185"></a>
### FR-0185 · Externe Rennstreckenreferenzen

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Rennstreckendatensätze können perspektivisch mit entsprechenden Datensätzen externer Plattformen verknüpft werden.

Eine externe Referenz umfasst grundsätzlich:

| Attribut | Englisch |
| --- | --- |
| Externer Anbieter | External Provider |
| Externe Datensatzkennung | External Record ID |
| Externe URL | External URL |
| Verknüpfungstyp | Reference Type |
| Verifizierungsstatus | Verification Status |
| Zeitpunkt der letzten Überprüfung | Last Verified At |

Eine Rennstrecke kann mehrere externe Referenzen besitzen.

Die interne Rennstreckenkennung bleibt unabhängig von sämtlichen externen Kennungen bestehen.

**Abnahmekriterium** Ergänze Verweise zweier Anbieter, aktualisiere einen Prüfzeitpunkt und prüfe die unveränderte interne Kennung.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0191](#fr-0191)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0186"></a>
### FR-0186 · Links auf externe Plattformen

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

trackdb kann relevante Verweise auf externe Plattformen innerhalb eines Rennstreckeneintrags darstellen.

Beispielsweise können folgende Informationen verlinkt werden:

Rennstreckenprofile.

Veranstaltungskalender.

Rennanmeldungen.

Live-Zeitnahme.

Rennergebnisse.

Meisterschaftswertungen.

Externe Verweise werden eindeutig als solche gekennzeichnet.

Die Darstellung eines Verweises setzt keine technische API-Integration voraus.

**Abnahmekriterium** Zeige funktionierende, als extern gekennzeichnete Links eines Beispiels ohne konfigurierte Anbieter-API an.

**Abhängigkeiten** [FR-0014](#fr-0014), [FR-0185](#fr-0185)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0187"></a>
### FR-0187 · Anbindung von Rennmanagementsystemen

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

trackdb soll perspektivisch die Anbindung externer Rennmanagementsysteme unterstützen.

Im Rahmen der bisherigen Projektkonzeption wurden folgende Plattformen als mögliche Integrationskandidaten identifiziert:

| Plattform | Möglicher Integrationsbereich |
| --- | --- |
| MyRCM | Rennveranstaltungen, Anmeldungen und Ergebnisse |
| RCM | Rennmanagement und Zeitnahme |
| RCCar-online | Rennveranstaltungen und Rennanmeldungen |
| MYLAPS Speedhive | Zeitnahme, Live-Ergebnisse und Rennergebnisse |

Diese Plattformen sind ausschließlich Integrationskandidaten. Die tatsächliche Verfügbarkeit geeigneter Schnittstellen, Nutzungsrechte und Datenzugänge muss gesondert untersucht werden.

**Abnahmekriterium** Prüfe bei einem Kandidaten die Bewertung von Schnittstelle, zulässigem Datenzugriff und unterstützten Funktionen vor der Freigabe.

**Abhängigkeiten** [FR-0184](#fr-0184), [FR-0199](#fr-0199)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0188"></a>
### FR-0188 · Externe Veranstaltungsreferenzen

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Rennstrecken können perspektivisch mit extern verwalteten Rennveranstaltungen verknüpft werden.

Eine solche Verknüpfung kann folgende Informationen umfassen:

| Englisch | Deutsch |
| --- | --- |
| Event Name | Veranstaltungsname |
| Event Date | Veranstaltungsdatum |
| Organizer | Veranstaltende Organisation |
| Track Reference | Rennstreckenreferenz |
| External Event ID | Externe Veranstaltungskennung |
| Registration URL | Anmeldelink |
| Live Timing URL | Live-Zeitnahmelink |
| Results URL | Ergebnislink |

Externe Veranstaltungsreferenzen sind von eigenständig innerhalb von trackdb verwalteten Veranstaltungen zu unterscheiden.

Die vollständige Veranstaltungsverwaltung wird in Abschnitt 7.19 behandelt.

**Abnahmekriterium** Verknüpfe eine externe Veranstaltung und zeige ihre verfügbaren Angaben, ohne einen lokal verwalteten Termin anzulegen.

**Abhängigkeiten** [FR-0185](#fr-0185), [FR-0191](#fr-0191)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0189"></a>
### FR-0189 · Externer Datenimport

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

trackdb kann Rennstreckeninformationen aus geeigneten externen Datenquellen importieren.

Dabei gelten die bereits freigegebenen Anforderungen zur Datenverwaltung und Moderation.

Insbesondere müssen folgende Voraussetzungen erfüllt sein:

Nachvollziehbare Datenherkunft.

Zulässige Nutzung und Weiterverarbeitung.

Vereinbarkeit mit der Lizenzierung von trackdb.

Vollständige Datenvalidierung.

Erkennung potenzieller Duplikate.

Prüfung durch die Moderation.

Die öffentliche Zugänglichkeit externer Informationen allein begründet keine Berechtigung zur Übernahme dieser Informationen.

**Abnahmekriterium** Importiere Beispieldaten mit einem ungültigen Datensatz, einer möglichen Dublette und öffentlich sichtbaren Daten ohne Nutzungsrecht. Nur berechtigte Kandidaten gelangen zur Moderation.

**Abhängigkeiten** [FR-0065](#fr-0065), [FR-0066](#fr-0066), [FR-0141](#fr-0141), [FR-0192](#fr-0192)  
**Zugehörige Entscheidungen** [DEC-0007](../decisions/decision-register.de.md#dec-0007), [DEC-0031](../decisions/decision-register.de.md#dec-0031)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0190"></a>
### FR-0190 · Externe Datensynchronisierung

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Für geeignete externe Datenquellen soll perspektivisch eine wiederkehrende Synchronisierung möglich sein.

Dabei werden folgende Synchronisierungsarten unterschieden:

| Englisch | Deutsch |
| --- | --- |
| Manual Synchronization | Manuelle Synchronisierung |
| Scheduled Synchronization | Zeitgesteuerte Synchronisierung |
| Event-driven Synchronization | Ereignisgesteuerte Synchronisierung |

Welche Synchronisierungsarten tatsächlich unterstützt werden, hängt von den jeweiligen Schnittstellen ab.

Extern ermittelte Änderungen an maßgeblichen Rennstreckeninformationen unterliegen weiterhin der Moderationspflicht.

**Abnahmekriterium** Führe jede aktivierte Synchronisierungsart mit geänderten Beispieldaten aus. Die Änderung kann geprüft werden, ohne veröffentlichte Daten automatisch zu verändern.

**Abhängigkeiten** [FR-0189](#fr-0189), [FR-0191](#fr-0191), [FR-0197](#fr-0197), [FR-0198](#fr-0198)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0191"></a>
### FR-0191 · Maßgebliche Datenquellen

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

trackdb bleibt die maßgebliche Datenquelle für die innerhalb von trackdb verwalteten Rennstreckeninformationen.

| Information | Maßgebliche Quelle |
| --- | --- |
| Rennstreckenkennung | trackdb |
| Rennstreckenklassifizierung | trackdb |
| Veröffentlichte Rennstreckeninformationen | trackdb |
| Bearbeitungsrechte | trackdb |
| Externe Veranstaltungskennung | Jeweilige externe Plattform |
| Externe Rennergebnisse | Jeweilige externe Plattform |
| Externe Zeitnahmedaten | Jeweilige externe Plattform |

Widersprüchliche externe Informationen dürfen freigegebene Rennstreckeninformationen nicht automatisch überschreiben.

**Abnahmekriterium** Liefere eine abweichende externe Klassifizierung und externe Zeitnahme. Ihre Herkunft bleibt erkennbar, die veröffentlichte Klassifizierung ändert sich nicht automatisch.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0022](#fr-0022), [FR-0083](#fr-0083), [FR-0087](#fr-0087)  
**Zugehörige Entscheidungen** [DEC-0031](../decisions/decision-register.de.md#dec-0031)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0192"></a>
### FR-0192 · Datenherkunft

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Aus externen Quellen übernommene Informationen müssen hinsichtlich ihrer Herkunft nachvollziehbar bleiben.

Hierzu können folgende Metadaten erfasst werden:

| Englisch | Deutsch |
| --- | --- |
| Source Provider | Datenanbieter |
| Source URL | Quellen-URL |
| External Record ID | Externe Datensatzkennung |
| Retrieved At | Abrufzeitpunkt |
| Last Synchronized At | Letzte Synchronisierung |
| Source License | Quellenlizenz |
| Verification Status | Verifizierungsstatus |

Quellenangaben werden öffentlich dargestellt, sofern dies aufgrund der jeweiligen Lizenzierung erforderlich oder für die Nachvollziehbarkeit sinnvoll ist.

**Abnahmekriterium** Verfolge eine importierte Angabe bis zu Quelle und Lizenz. Prüfe verpflichtende öffentliche Nennung und Nachvollziehbarkeit nach erneuter Synchronisierung.

**Abhängigkeiten** [FR-0189](#fr-0189)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0193"></a>
### FR-0193 · Öffentliche Leseschnittstelle

**Status** Angenommen  
**Beteiligte** Öffentlicher API-Client  
**Voraussetzungen** Gesonderte Freigabe der dokumentierten öffentlichen Schnittstelle.

**Beschreibung und funktionale Regeln**

trackdb soll perspektivisch eine dokumentierte öffentliche Schnittstelle zum Abruf veröffentlichter Rennstreckeninformationen bereitstellen können.

Die Schnittstelle soll insbesondere folgende Abfragen unterstützen:

| Funktion | Unterstützung |
| --- | --- |
| Einzelne Rennstrecke anhand ihrer Kennung | Ja |
| Rennstrecken nach Land | Ja |
| Rennstrecken innerhalb eines geografischen Bereichs | Ja |
| Rennstrecken innerhalb eines Suchradius | Ja |
| Rennstrecken nach Klassifizierung | Ja |
| Rennstrecken nach Betriebszustand | Ja |
| Zuletzt aktualisierte Rennstrecken | Ja |

Die öffentliche Schnittstelle darf ausschließlich dafür freigegebene Informationen bereitstellen.

Private Benutzerkonten, Bearbeitungsrechte, Einreichungen, Meldungen und interne Protokolle sind ausgeschlossen.

Die Einführung einer öffentlichen API erfordert eine gesonderte Freigabe.

**Abnahmekriterium** Prüfe nach separater API-Freigabe sämtliche Abfragen mit öffentlichen und privaten Beispieldaten. Die dokumentierte Antwort enthält nur freigegebene öffentliche Felder.

**Abhängigkeiten** [FR-0019](#fr-0019), [FR-0020](#fr-0020), [FR-0022](#fr-0022), [FR-0025](#fr-0025), [FR-0031](#fr-0031), [FR-0061](#fr-0061), [FR-0195](#fr-0195)  
**Zugehörige Entscheidungen** [DEC-0031](../decisions/decision-register.de.md#dec-0031)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0194"></a>
### FR-0194 · Öffentlicher Datenexport

**Status** Angenommen  
**Beteiligte** Nutzende öffentlicher Daten  
**Voraussetzungen** Gesonderte Freigabe öffentlicher Exporte.

**Beschreibung und funktionale Regeln**

trackdb soll perspektivisch den Export öffentlich zugänglicher Rennstreckendaten ermöglichen.

| Format | Vorgeschlagene Unterstützung |
| --- | --- |
| JSON | Ja |
| CSV | Ja |
| GeoJSON | Ja |

Exportierte Datenbestände müssen Informationen über ihre Herkunft, Lizenzierung und den Zeitpunkt ihrer Erstellung enthalten.

Die Exportfunktion muss mit der freigegebenen Lizenzierung der Rennstreckendatenbank unter CC BY-NC-SA 4.0 vereinbar sein.

Die Einführung öffentlicher Datenexporte erfordert eine gesonderte Freigabe.

**Abnahmekriterium** Erzeuge nach gesonderter Exportfreigabe alle drei Formate und prüfe Herkunft, Lizenz, Zeitpunkt und fehlende nicht öffentliche Daten.

**Abhängigkeiten** [FR-0140](#fr-0140), [FR-0174](#fr-0174), [FR-0192](#fr-0192)  
**Zugehörige Entscheidungen** [DEC-0007](../decisions/decision-register.de.md#dec-0007), [DEC-0031](../decisions/decision-register.de.md#dec-0031)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0195"></a>
### FR-0195 · Verwaltung des Schnittstellenzugriffs

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Externe Schnittstellen müssen gegen missbräuchliche Nutzung und unkontrollierte Betriebskosten abgesichert werden können.

Mögliche Maßnahmen sind:

Begrenzung der Abrufhäufigkeit.

Begrenzung der Ergebnismengen einzelner Abfragen.

API-Schlüssel.

Zugriffskontingente.

Sperrung missbräuchlicher Zugriffe.

Zwischenspeicherung geeigneter Abfrageergebnisse.

Ob öffentliche Schnittstellen grundsätzlich ohne Registrierung oder nur mit API-Schlüssel verwendet werden können, bleibt offen.

**Abnahmekriterium** Sende nach Freigabe der Zugriffspolitik Anfragen über die konfigurierten Grenzen hinaus. Prüfe, dass die vorgesehenen Maßnahmen Missbrauch und Kostenexposition begrenzen.

**Abhängigkeiten** [FR-0184](#fr-0184), [FR-0199](#fr-0199)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0196"></a>
### FR-0196 · Externer Schreibzugriff

**Status** Angenommen  
**Beteiligte** Extern Einreichende und Moderation  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Externe Anwendungen erhalten zunächst keine unmittelbaren Schreibrechte auf die veröffentlichte Rennstreckendatenbank.

Perspektivisch können autorisierte externe Anwendungen Einreichungen über geeignete Schnittstellen übermitteln.

Dabei bleiben sämtliche Anforderungen an Authentifizierung, Autorisierung, Validierung und Moderation verbindlich.

Eine externe Schnittstelle darf bestehende Berechtigungsund Freigabeverfahren nicht umgehen.

**Abnahmekriterium** Prüfe, dass direkte Schreibzugriffe scheitern. Ist externes Einreichen freigegeben und aktiv, gelangen nur berechtigte gültige Anfragen zur Prüfung.

**Abhängigkeiten** [FR-0009](#fr-0009), [FR-0065](#fr-0065), [FR-0068](#fr-0068), [FR-0071](#fr-0071), [FR-0191](#fr-0191)  
**Zugehörige Entscheidungen** [DEC-0031](../decisions/decision-register.de.md#dec-0031)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0197"></a>
### FR-0197 · Verwaltung von Integrationen

**Status** Angenommen  
**Beteiligte** Administration und Integrationsverantwortliche  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Die Administration kann freigegebene externe Integrationen innerhalb ihres vorgesehenen Funktionsumfangs verwalten.

| Englisch | Deutsch |
| --- | --- |
| Integration Status | Integrationsstatus |
| Provider Information | Anbieterinformationen |
| Last Synchronization | Letzte Synchronisierung |
| Synchronization Errors | Synchronisierungsfehler |
| Imported Records | Importierte Datensätze |
| Pending Changes | Ausstehende Änderungen |
| Enable Integration | Integration aktivieren |
| Disable Integration | Integration deaktivieren |

Die Verwaltung von API-Geheimnissen, Infrastrukturzugängen und externen Abrechnungskonten bleibt entsprechend FR-0147 außerhalb der Anwendungsadministration.

**Abnahmekriterium** Deaktiviere eine freigegebene Integration. Status und Betriebsdetails aktualisieren sich, Geheimnisse und Abrechnung sind über die Oberfläche unzugänglich.

**Abhängigkeiten** [FR-0130](#fr-0130), [FR-0147](#fr-0147), [FR-0184](#fr-0184)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0198"></a>
### FR-0198 · Ausfälle externer Dienste

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Der Ausfall eines externen Dienstes darf nicht zum vollständigen Ausfall des Rennstreckenverzeichnisses führen.

| Ausfall | Vorgesehenes Verhalten |
| --- | --- |
| Kartendienst | Rennstreckenverzeichnis bleibt verfügbar |
| Geokodierungsdienst Externe Veranstaltungsplattform Rennstreckeninformationen bleiben verfügbar | Bereits gespeicherte Standorte bleiben nutzbar |
| Zeitnahmedienst | Externe Zeitnahmeinformationen sind vorübergehend nicht verfügbar |
| Synchronisierung | Zuletzt erfolgreich übernommene Daten bleiben erhalten |
| E-Mail-Dienst | Interne Benachrichtigungen bleiben verfügbar |

Bei sicherheitsrelevanten Diensten, insbesondere der Authentifizierung, dürfen Schutzmaßnahmen nicht aufgrund einer Dienststörung umgangen werden.

**Abnahmekriterium** Simuliere jeden Ausfall und prüfe die angegebene Ersatzfunktion. Insbesondere ermöglicht ein ausgefallener Anmeldedienst keinen unberechtigten Zugriff.

**Abhängigkeiten** [FR-0050](#fr-0050), [FR-0054](#fr-0054), [FR-0162](#fr-0162), [FR-0184](#fr-0184), [FR-0190](#fr-0190)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0199"></a>
### FR-0199 · Datenschutz und Sicherheit externer Integrationen

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Externe Integrationen müssen die Datenschutzund Sicherheitsanforderungen von trackdb erfüllen.

Insbesondere gelten folgende Grundsätze:

Datenminimierung.

Zweckgebundene Datenübermittlung.

Keine unautorisierte Weitergabe personenbezogener Informationen.

Sichere Verwaltung von Zugangsdaten.

Nachvollziehbare Zugriffsberechtigungen.

Widerrufbarkeit externer Autorisierungen.

Transparente Information über eingebundene Dienste.

Externe Dienste erhalten ausschließlich Zugriff auf die für ihre jeweilige Funktion erforderlichen Informationen.

**Abnahmekriterium** Prüfe einen freigegebenen Datentransfer und zugehörige Rechte. Nur nötige Felder werden übertragen. Zweck und Anbieter sind dokumentiert und der Widerruf sperrt weiteren Zugriff.

**Abhängigkeiten** [FR-0009](#fr-0009), [FR-0061](#fr-0061), [FR-0147](#fr-0147), [FR-0177](#fr-0177), [FR-0184](#fr-0184)  
**Zugehörige Entscheidungen** [DEC-0031](../decisions/decision-register.de.md#dec-0031)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0200"></a>
### FR-0200 · Unabhängigkeit von Integrationen

**Status** Angenommen  
**Beteiligte** Administration, Integrationsverantwortliche, externe Anwendungen und Lesende je nach Vorgang  
**Voraussetzungen** Verwende freigegebenen Integrationsumfang sowie die zutreffenden Daten- und Berechtigungsgrenzen. Spätere Funktionen erfordern gesonderte Implementierungsfreigabe.

**Beschreibung und funktionale Regeln**

Externe Integrationen dürfen keine unnötige Abhängigkeit des Rennstreckenverzeichnisses von einzelnen Drittanbietern erzeugen.

Insbesondere müssen folgende Eigenschaften erhalten bleiben:

Eigenständige Rennstreckenkennungen.

Eigenständige Verwaltung der Rennstreckendaten.

Eigenständige Verwaltung der Bearbeitungsrechte.

Unabhängige Moderationsverfahren.

Dauerhafte Rennstreckenlinks.

Möglichkeit zur Deaktivierung einzelner Integrationen.

Die konkrete technische Entkopplung wird im Architekturkonzept spezifiziert.

**Abnahmekriterium** Deaktiviere eine Integration und prüfe, dass öffentliche Kennungen und Links sowie Rechteverwaltung und Moderation weiter funktionieren.

**Abhängigkeiten** [FR-0016](#fr-0016), [FR-0020](#fr-0020), [FR-0087](#fr-0087), [FR-0113](#fr-0113), [FR-0197](#fr-0197)  
**Zugehörige Entscheidungen** [DEC-0031](../decisions/decision-register.de.md#dec-0031)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Soziales Netzwerk

Abschnitt 7.19. Freigabe auf Seite 156.

<a id="fr-0201"></a>
### FR-0201 · Unabhängigkeit vom sozialen Netzwerk

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Das Rennstreckenverzeichnis muss unabhängig vom sozialen Netzwerk nutzbar bleiben.

Insbesondere darf die Verwendung folgender Funktionen kein öffentliches Fahrer*innenprofil voraussetzen:

Rennstrecken suchen.

Rennstreckeninformationen einsehen.

Rennstrecken hinzufügen.

Rennstrecken bearbeiten.

Rennstrecken melden.

Bearbeitungsrechte beantragen.

Die Erstellung eines öffentlichen Profils erfolgt freiwillig.

**Abnahmekriterium** Prüfe ohne Fahrer*innenprofil und bei nicht verfügbarem Netzwerk öffentliche Suche und Anzeige sowie Beiträge und Rechteanträge berechtigter Konten.

**Abhängigkeiten** [FR-0010](#fr-0010), [FR-0068](#fr-0068), [FR-0075](#fr-0075), [FR-0088](#fr-0088), [FR-0101](#fr-0101)  
**Zugehörige Entscheidungen** [DEC-0033](../decisions/decision-register.de.md#dec-0033), [DEC-0032](../decisions/decision-register.de.md#dec-0032)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0202"></a>
### FR-0202 · Fahrer*innenprofil

**Status** Angenommen  
**Beteiligte** Registriertes Konto und Fahrer*innen  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Registrierte Nutzer*innen können ein persönliches Fahrer*innenprofil erstellen.

Das Profil umfasst folgende Attribute:

| Englisch | Deutsch | Pflichtfeld |
| --- | --- | --- |
| Driver ID | Fahrer\*innenkennung | Automatisch |
| Display Name | Anzeigename | Ja |
| Profile Image | Profilbild | Nein |
| Biography | Kurzbeschreibung | Nein |
| Country | Land | Nein |
| Region | Region | Nein |
| City | Ort | Nein |
| Website | Webseite | Nein |
| Social Media Links | Social-Media-Verweise | Nein |

Pseudonyme sind entsprechend den bereits freigegebenen Anforderungen an Benutzerkonten zulässig.

Die Fahrer*innenkennung bleibt dauerhaft und unabhängig vom Anzeigenamen bestehen.

**Abnahmekriterium** Lege ein Profil mit Pseudonym ohne optionale Felder an. Benenne es um und prüfe die unveränderte erzeugte Kennung.

**Abhängigkeiten** [FR-0051](#fr-0051), [FR-0052](#fr-0052), [FR-0201](#fr-0201)  
**Zugehörige Entscheidungen** [DEC-0032](../decisions/decision-register.de.md#dec-0032)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0203"></a>
### FR-0203 · Sichtbarkeit von Fahrer*innenprofilen

**Status** Angenommen  
**Beteiligte** Fahrer*innen und Profilbetrachtende  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Profile und ausgewählte Profilfelder unterstützen Öffentlich, Für angemeldete Konten und Privat (nur selbst). E-Mail, Authentifizierungsdaten und interne Rechte werden nicht automatisch veröffentlicht. Mitgliedschaften und Veranstaltungsteilnahmen berücksichtigen eigene Sichtbarkeitsregeln. Abgeleitete Saison- und Serienteilnahme wahrt die Sichtbarkeit der zugrunde liegenden Rennen.

**Abnahmekriterium** Prüfe drei Profilstufen als Gast, fremdes angemeldetes Konto und eigenes Konto. Eine private Rennteilnahme darf nicht über abgeleitete Teilnahme öffentlich sichtbar werden.

**Abhängigkeiten** [FR-0061](#fr-0061), [FR-0202](#fr-0202), [FR-0232](#fr-0232)  
**Zugehörige Entscheidungen** [RC-0007](../decisions/decision-register.de.md#rc-0007)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0204"></a>
### FR-0204 · Interessen von Fahrer*innen

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Fahrer*innen können ihre modellsportbezogenen Interessen im Profil hinterlegen.

Dabei werden insbesondere folgende Informationen unterstützt:

| Englisch | Deutsch |
| --- | --- |
| Track Types | Streckentypen |
| Environments | Streckenumgebungen |
| Surfaces | Streckenbeläge |
| Scales | Maßstäbe |
| Power Sources | Antriebsarten |
| Racing Classes | Rennklassen |

Soweit möglich, werden die bereits definierten Klassifizierungen des Rennstreckenverzeichnisses verwendet.

Rennklassen benötigen eine eigenständige spätere Spezifikation.

**Abnahmekriterium** Wähle bestehende Klassifizierungswerte als Interessen und prüfe die freigegebene Taxonomie. Beurteile Rennklassen anhand ihrer separaten Spezifikation.

**Abhängigkeiten** [FR-0022](#fr-0022), [FR-0202](#fr-0202)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0205"></a>
### FR-0205 · Club erstellen

**Status** Angenommen  
**Beteiligte** Fahrer*innen  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Fahrer*innen können Clubs innerhalb des sozialen Netzwerks erstellen.

Ein Club kann einen eingetragenen Verein, eine informelle Rennsportgemeinschaft oder eine andere modellsportbezogene Organisation repräsentieren.

Die Erstellung eines Clubs innerhalb der Anwendung begründet keine rechtliche Vereinsgründung.

**Abnahmekriterium** Erstelle Beispiele der drei Clubarten und prüfe den Anwendungseintrag ohne Begründung einer rechtlichen Vereinsgründung.

**Abhängigkeiten** [FR-0202](#fr-0202), [FR-0206](#fr-0206)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0206"></a>
### FR-0206 · Clubprofil

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Clubs erhalten ein eigenständiges Profil.

| Englisch | Deutsch | Pflichtfeld |
| --- | --- | --- |
| Club ID | Clubkennung | Automatisch |
| Club Name | Clubname | Ja |
| Club Type | Clubtyp | Ja |
| Logo | Logo | Nein |
| Description | Beschreibung | Nein |
| Country | Land | Ja |
| Region | Region | Nein |
| City | Ort | Nein |
| Address | Anschrift | Nein |
| Email | E-Mail-Adresse | Nein |
| Website | Webseite | Nein |
| Social Media Links | Social-Media-Verweise | Nein |

Ein Clubprofil kann zusätzlich zugehörige Rennstrecken, Mitglieder, Veranstaltungen und Rennserien darstellen.

**Abnahmekriterium** Erstelle ein minimales Profil, prüfe ein fehlendes Pflichtfeld und ergänze danach optionale Informationen und zulässige Verknüpfungen.

**Abhängigkeiten** [FR-0155](#fr-0155), [FR-0205](#fr-0205)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0207"></a>
### FR-0207 · Clubmitgliedschaft

**Status** Angenommen  
**Beteiligte** Fahrer*innen und berechtigte Clubrolle  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Fahrer*innen können Mitglied eines oder mehrerer Clubs sein.

Die Mitgliedschaft hat folgende Zustände:

| Englisch | Deutsch |
| --- | --- |
| Pending | Mitgliedschaft beantragt |
| Active | Aktive Mitgliedschaft |
| Rejected | Mitgliedschaft abgelehnt |
| Withdrawn | Mitgliedschaft beendet |
| Removed | Mitgliedschaft entzogen |

Eine Clubmitgliedschaft innerhalb der Anwendung ist von einer rechtlichen Vereinsmitgliedschaft zu unterscheiden.

Die Mitgliedschaft in mehreren Clubs ist zulässig.

**Abnahmekriterium** Tritt mit einem Profil zwei Clubs bei und prüfe die Zustände einer Mitgliedschaft. Die andere bleibt unverändert und es entsteht keine rechtliche Mitgliedschaft.

**Abhängigkeiten** [FR-0202](#fr-0202), [FR-0206](#fr-0206), [FR-0208](#fr-0208)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0208"></a>
### FR-0208 · Clubrollen

**Status** Angenommen  
**Beteiligte** Clubmitglied, Clubverwaltung und Clubinhabende  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Clubs können unterschiedliche interne Rollen vergeben.

| Rolle | Funktion |
| --- | --- |
| Club Member | Reguläres Clubmitglied |
| Club Manager | Verwaltung des Clubs und seiner Aktivitäten |
| Club Owner | Übergeordnete Verwaltung und Vergabe clubbezogener Rechte |

Clubbezogene Rollen gelten ausschließlich innerhalb des jeweiligen Clubs.

Sie begründen keine globalen Moderationsoder Administrationsrechte innerhalb von trackdb.

**Abnahmekriterium** Vergib jede Rolle in Club A und prüfe zulässige Aktionen in A sowie fehlende Rechte in B und globaler Administration.

**Abhängigkeiten** [FR-0008](#fr-0008), [FR-0009](#fr-0009), [FR-0206](#fr-0206)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0209"></a>
### FR-0209 · Verwaltung von Clubmitgliedschaften

**Status** Angenommen  
**Beteiligte** Berechtigte Clubrolle und Fahrer*innen  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Berechtigte Clubverantwortliche können Mitgliedschaften verwalten.

Unterstützt werden insbesondere die Aufnahme neuer Mitglieder, die Ablehnung von Mitgliedschaftsanträgen, die Vergabe clubbezogener Rollen und die Beendigung von Mitgliedschaften.

Fahrer*innen können ihre Mitgliedschaft freiwillig beenden.

Der Fortbestand eines Clubs muss auch beim Ausscheiden der ursprünglich gründenden Person möglich sein.

**Abnahmekriterium** Bearbeite Anträge und Rollenwechsel. Lass die gründende Person austreten und prüfe die verbleibende Verwaltung durch eine andere berechtigte Person.

**Abhängigkeiten** [FR-0207](#fr-0207), [FR-0208](#fr-0208)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0210"></a>
### FR-0210 · Clubverifizierung

**Status** Angenommen  
**Beteiligte** Club und berechtigte Administration  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Clubs können eine Verifizierung beantragen, um ihre tatsächliche Identität beziehungsweise ihre Vertretungsberechtigung nachzuweisen.

| Status | Bedeutung |
| --- | --- |
| Unverified | Nicht verifiziert |
| Pending | Verifizierung ausstehend |
| Verified | Verifiziert |
| Rejected | Verifizierung abgelehnt |

Die Verifizierung erfolgt durch eine dafür autorisierte Administration.

Eine Verifizierung stellt keine allgemeine Qualitätsbewertung oder Empfehlung des Clubs dar.

**Abnahmekriterium** Reiche eine Verifizierung ein und bearbeite sie. Unberechtigte Konten können nicht entscheiden. Die Kennzeichnung bescheinigt nur Identität oder Vertretungsberechtigung.

**Abhängigkeiten** [FR-0130](#fr-0130), [FR-0206](#fr-0206)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0211"></a>
### FR-0211 · Verknüpfung von Clubs und Rennstrecken

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Verknüpfungen von Clubs und Rennstrecken müssen überprüfbar sein. Ein Club kann keine, eine oder mehrere Strecken betreiben, mehrere Clubs können eine Strecke gemeinsam betreiben und eine Strecke kann ohne Club betrieben werden. Verknüpfungen begründen keine Bearbeitungsrechte und bleiben von tatsächlichem Betrieb und organisatorischer Datenpflege getrennt.

**Abnahmekriterium** Verknüpfe zwei Clubs mit einer Strecke und eine weitere Strecke mit nur einem Club. Unverknüpfte Strecke und unverknüpfter Club bleiben zulässig, die Verknüpfung allein verleiht keine Bearbeitungsrechte.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0023](#fr-0023), [FR-0087](#fr-0087), [FR-0206](#fr-0206)  
**Zugehörige Entscheidungen** [RC-0006](../decisions/decision-register.de.md#rc-0006)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0212"></a>
### FR-0212 · Streckenverwaltung durch Clubs

**Status** Angenommen  
**Beteiligte** Clubvertretung und Moderation  
**Voraussetzungen** Ein freigegebenes organisationsbezogenes Berechtigungsmodell und berechtigte Clubvertretung.

**Beschreibung und funktionale Regeln**

Perspektivisch können Clubs organisationsbezogene Bearbeitungsrechte erhalten, die autorisierte Clubverantwortliche ausüben. Moderationspflicht bleibt bestehen. Rechte erfordern eine gesonderte Spezifikation und Freigabe. Clubverknüpfung und tatsächlicher Betrieb begründen für sich genommen keine Bearbeitungsrechte.

**Abnahmekriterium** Prüfe nach gesonderter Rechtefreigabe, dass autorisierte Vertretung eine Änderung zur Moderation einreichen kann. Einfaches Mitglied und bloß verknüpfter Club können das Recht nicht ausüben.

**Abhängigkeiten** [FR-0023](#fr-0023), [FR-0080](#fr-0080), [FR-0087](#fr-0087), [FR-0208](#fr-0208), [FR-0211](#fr-0211)  
**Zugehörige Entscheidungen** [RC-0006](../decisions/decision-register.de.md#rc-0006)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0213"></a>
### FR-0213 · Veranstaltungen erstellen

**Status** Angenommen  
**Beteiligte** Berechtigte Clubvertretung  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Clubs können Veranstaltungen erstellen und veröffentlichen.

Eine Veranstaltung kann beispielsweise folgenden Zwecken dienen:

| Englisch | Deutsch |
| --- | --- |
| Race | Rennen |
| Practice Session | Training |
| Club Meeting | Clubtreffen |
| Open Day | Tag der offenen Tür |
| Workshop | Workshop |
| Track Maintenance | Streckenpflege |
| Other | Sonstige Veranstaltung |

Nicht jede Veranstaltung muss ein Rennen sein.

**Abnahmekriterium** Lege als berechtigter Club ein Rennen an und veröffentliche ein Training ohne rennspezifische Angaben.

**Abhängigkeiten** [FR-0206](#fr-0206), [FR-0208](#fr-0208), [FR-0214](#fr-0214), [FR-0215](#fr-0215)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0214"></a>
### FR-0214 · Veranstaltungsinformationen

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Veranstaltungen besitzen folgende grundlegende Informationen:

| Englisch | Deutsch | Pflichtfeld |
| --- | --- | --- |
| Event ID | Veranstaltungskennung | Automatisch |
| Event Name | Veranstaltungsname | Ja |
| Event Type | Veranstaltungstyp | Ja |
| Organizer | Veranstaltender Club | Ja |
| Start Date and Time | Beginn | Ja |
| End Date and Time | Ende | Nein |
| Time Zone | Zeitzone | Ja |
| Description | Beschreibung | Nein |
| Location | Veranstaltungsort | Ja |
| Registration URL | Externer Anmeldelink | Nein |
| Website | Veranstaltungswebseite | Nein |
| Contact Information | Kontaktinformationen | Nein |
| Event Status | Veranstaltungsstatus | Ja |

Veranstaltungen erhalten eine dauerhaft gültige Kennung und eine individuelle URL.

**Abnahmekriterium** Veröffentliche mit Pflichtfeldern ohne optionale Angaben. Fehlende Zeitzone wird abgewiesen. Der Veranstaltungseintrag bleibt direkt verlinkbar.

**Abhängigkeiten** [FR-0160](#fr-0160), [FR-0206](#fr-0206), [FR-0215](#fr-0215)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0215"></a>
### FR-0215 · Veranstaltungsstatus

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Veranstaltungen besitzen folgende Zustände:

| Englisch | Deutsch |
| --- | --- |
| Draft | Entwurf |
| Scheduled | Geplant |
| Postponed | Verschoben |
| Cancelled | Abgesagt |
| Completed | Abgeschlossen |

Abgesagte und abgeschlossene Veranstaltungen bleiben grundsätzlich als historische Einträge erhalten.

Entwürfe sind ausschließlich für berechtigte Clubverantwortliche zugänglich.

**Abnahmekriterium** Prüfe die fünf Zustände. Gäste sehen keine Entwürfe. Abgesagte und abgeschlossene Veranstaltungen bleiben nach den Sichtbarkeitsregeln historisch erreichbar.

**Abhängigkeiten** [FR-0208](#fr-0208)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0216"></a>
### FR-0216 · Veranstaltungsteilnahme

**Status** Angenommen  
**Beteiligte** Fahrer*innen und Veranstaltungsbetrachtende  
**Voraussetzungen** Ein berechtigtes Fahrer*innenprofil und eine nach Sichtbarkeitsregeln zugängliche Veranstaltung. Rückzug erfolgt vor Beginn.

**Beschreibung und funktionale Regeln**

Fahrer*innen können Teilnahme angeben und vor Beginn zurückziehen. Die Veranstaltung erscheint im Profil und die Person in der Teilnahmeliste, jeweils nach Sichtbarkeits- und Datenschutzregeln. Abgeleitete Beziehungen dürfen eine private Rennteilnahme nicht offenlegen.

**Abnahmekriterium** Gib Teilnahme an und prüfe die Sichtbarkeit auf beiden Seiten. Ziehe vor Beginn zurück und prüfe beide Ansichten. Private Verknüpfungen bleiben Unberechtigten verborgen.

**Abhängigkeiten** [FR-0203](#fr-0203), [FR-0214](#fr-0214), [FR-0215](#fr-0215), [FR-0232](#fr-0232)  
**Zugehörige Entscheidungen** [RC-0007](../decisions/decision-register.de.md#rc-0007)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0217"></a>
### FR-0217 · Definition von Rennen

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Ein Rennen ist eine Veranstaltung eines Clubs an einer im Verzeichnis erfassten Strecke. Es kann einzeln stattfinden oder einer Saison einer Rennserie angehören. Rennklassen und Teilnehmende werden unterstützt. Externe Anmeldung, Zeitnahme und Ergebnisse sind optional.

**Abnahmekriterium** Lege ein eigenständiges Rennen und einen Saisonlauf an. Beide brauchen eine gültige Strecke und einen veranstaltenden Club, das einzelne Rennen funktioniert ohne Serie.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0213](#fr-0213), [FR-0214](#fr-0214), [FR-0218](#fr-0218)  
**Zugehörige Entscheidungen** [DEC-0032](../decisions/decision-register.de.md#dec-0032)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0218"></a>
### FR-0218 · Rennserien und Saisons

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Eine dauerhaft bestehende Rennserie umfasst Saisons, denen einzelne Rennen zugeordnet sind. Sie hat eine automatisch vergebene Serienkennung, Pflichtangaben zu Name, Organisation, Saison und Status sowie optionale Beschreibung, Reglement und Webseite. Strecken und veranstaltende Clubs können zwischen Läufen wechseln.

**Abnahmekriterium** Lege eine Serie mit zwei Saisons und Läufen verschiedener Strecken und Clubs an. Prüfe die richtige Saison jedes Laufs und die gemeinsame Serienkennung.

**Abhängigkeiten** [FR-0020](#fr-0020), [FR-0206](#fr-0206)  
**Zugehörige Entscheidungen** [DEC-0032](../decisions/decision-register.de.md#dec-0032), [RC-0005](../decisions/decision-register.de.md#rc-0005)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0219"></a>
### FR-0219 · Verwaltung von Rennserien

**Status** Angenommen  
**Beteiligte** Berechtigte Serienorganisation und Rennveranstaltende  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Autorisierte Serienverantwortliche erstellen und bearbeiten Rennserien, verwalten Saisons, ordnen ihnen Rennen zu, verwalten Termine und Laufnummern, definieren Klassen und schließen Serien ab oder sagen sie ab. Die veranstaltenden Clubs einzelner Rennen können von der Serienorganisation abweichen.

**Abnahmekriterium** Plane und weise Läufe zweier Saisons mit unterschiedlichen Clubs zu. Prüfe Laufdetails und dass nur Serienverantwortliche Serie und Status ändern können.

**Abhängigkeiten** [FR-0208](#fr-0208), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Zugehörige Entscheidungen** [RC-0005](../decisions/decision-register.de.md#rc-0005)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0220"></a>
### FR-0220 · Rennteilnahme

**Status** Angenommen  
**Beteiligte** Fahrer*innen  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Fahrer*innen geben Teilnahme für das konkret ausgewählte Rennen an. Bei einem Serienlauf folgt daraus die Teilnahme an der zugehörigen Saison und übergeordneten Serie. Weitere Rennen oder Saisons erhalten dadurch keine Teilnahme.

**Abnahmekriterium** Gib Teilnahme an einem Lauf an. Prüfe nur diesen Lauf und seine übergeordneten Beziehungen, ohne Einträge für andere Läufe oder Saisons.

**Abhängigkeiten** [FR-0216](#fr-0216), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Zugehörige Entscheidungen** [DEC-0032](../decisions/decision-register.de.md#dec-0032), [RC-0005](../decisions/decision-register.de.md#rc-0005)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0221"></a>
### FR-0221 · Abgeleitete Saison- und Serienteilnahme

**Status** Angenommen  
**Beteiligte** Fahrer*innen und Betrachtende der Teilnahme  
**Voraussetzungen** Mindestens ein zugehöriges Saisonrennen ist mit dem Profil verknüpft und seine Teilnahmesichtbarkeit ist bekannt.

**Beschreibung und funktionale Regeln**

Teilnahme an mindestens einem zugehörigen Rennen begründet Saison- und übergeordnete Serienteilnahme. Sie entfällt, wenn nach Rückzug keine zugehörige aktuelle oder historische Teilnahme verbleibt. Abgeleitete Teilnahmen berücksichtigen die jeweils zulässige Sichtbarkeit der Rennteilnahmen. Eine private Rennteilnahme darf mittelbar nicht öffentlich sichtbar werden.

**Abnahmekriterium** Nimm nur an Lauf 2 des P&W Cups 2027 teil. Prüfe Saison und Serie ohne weitere Läufe oder 2028. Prüfe private Sichtbarkeit und Rückzug mit und ohne zugehörige historische Teilnahme.

**Abhängigkeiten** [FR-0203](#fr-0203), [FR-0218](#fr-0218), [FR-0220](#fr-0220), [FR-0232](#fr-0232)  
**Zugehörige Entscheidungen** [DEC-0032](../decisions/decision-register.de.md#dec-0032), [RC-0005](../decisions/decision-register.de.md#rc-0005), [RC-0007](../decisions/decision-register.de.md#rc-0007)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0222"></a>
### FR-0222 · Trennung von Teilnahme und Anmeldung

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Die innerhalb des sozialen Netzwerks angegebene Teilnahme ist von einer verbindlichen Rennanmeldung zu unterscheiden.

| Funktion | Bedeutung |
| --- | --- |
| Social Participation | Teilnahmeangabe innerhalb des sozialen Netzwerks |
| Official Registration | Verbindliche Anmeldung beim Veranstalter |
| Confirmed Entry | Durch den Veranstalter bestätigte Anmeldung |
| Actual Participation | Tatsächliche Teilnahme am Rennen |

Eine Teilnahmeangabe innerhalb von trackdb darf nicht automatisch als bestätigte Rennanmeldung dargestellt werden.

Eine verbindliche Rennanmeldung über trackdb erfordert eine gesonderte funktionale Spezifikation.

**Abnahmekriterium** Gib Teilnahme für ein Rennen mit externem Anmeldelink an. Die Anwendung erzeugt keine bestätigte Nennung und unterscheidet die Zustände.

**Abhängigkeiten** [FR-0217](#fr-0217), [FR-0220](#fr-0220)  
**Zugehörige Entscheidungen** [DEC-0032](../decisions/decision-register.de.md#dec-0032)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0223"></a>
### FR-0223 · Aktivitätsübersicht für Fahrer*innen

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Das Fahrer*innenprofil kann Clubmitgliedschaften, bevorstehende und vergangene Veranstaltungen und Rennen sowie Rennserien anzeigen. Eine vergangene Teilnahmeangabe wird nur mit Bestätigung als tatsächliche Teilnahme dargestellt. Die Übersicht wahrt die Sichtbarkeit der ursprünglichen Rennteilnahme auch bei abgeleiteter Anzeige.

**Abnahmekriterium** Prüfe öffentliche und private Teilnahme sowie ein unbestätigtes früheres Rennen als Profilinhabende und als Gast. Nur freigegebene Angaben sind sichtbar und tatsächliche Teilnahme wird nicht unterstellt.

**Abhängigkeiten** [FR-0203](#fr-0203), [FR-0207](#fr-0207), [FR-0216](#fr-0216), [FR-0221](#fr-0221), [FR-0222](#fr-0222)  
**Zugehörige Entscheidungen** [RC-0007](../decisions/decision-register.de.md#rc-0007)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0224"></a>
### FR-0224 · Aktivitätsübersicht für Rennstrecken

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Rennstreckeneinträge können mit Informationen aus dem sozialen Netzwerk ergänzt werden.

| Englisch | Deutsch |
| --- | --- |
| Operating Clubs | Betreibende Clubs |
| Upcoming Events | Bevorstehende Veranstaltungen |
| Upcoming Races | Bevorstehende Rennen |
| Related Race Series | Zugehörige Rennserien |
| Past Events | Vergangene Veranstaltungen |
| Past Races | Vergangene Rennen |

Die Informationen werden aus den bestehenden Beziehungen zwischen Rennstrecken, Clubs und Veranstaltungen abgeleitet.

Eine doppelte manuelle Pflege dieser Informationen soll vermieden werden.

**Abnahmekriterium** Verknüpfe ein Rennen und einen betreibenden Club und prüfe den Streckeneintrag. Ändere die Quellbeziehung und prüfe die Aktualisierung ohne erneute Streckenpflege.

**Abhängigkeiten** [FR-0014](#fr-0014), [FR-0211](#fr-0211), [FR-0214](#fr-0214), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0225"></a>
### FR-0225 · Aktivitätsübersicht für Clubs

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Clubprofile können eine Übersicht ihrer Aktivitäten darstellen.

| Englisch | Deutsch |
| --- | --- |
| Members | Mitglieder |
| Managed Tracks | Verwaltete Rennstrecken |
| Upcoming Events | Bevorstehende Veranstaltungen |
| Organized Races | Veranstaltete Rennen |
| Organized Series | Organisierte Rennserien |
| Past Events | Vergangene Veranstaltungen |

Die Darstellung berücksichtigt die jeweiligen Sichtbarkeitsund Berechtigungsregeln.

**Abnahmekriterium** Befülle alle sechs Kategorien und öffne das Profil als Gast und berechtigtes Mitglied. Nur zulässige Aktivitäten und Mitgliedschaften werden angezeigt.

**Abhängigkeiten** [FR-0203](#fr-0203), [FR-0206](#fr-0206), [FR-0207](#fr-0207), [FR-0212](#fr-0212), [FR-0214](#fr-0214), [FR-0218](#fr-0218)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0226"></a>
### FR-0226 · Rennserienübersicht

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Eine Rennserie erhält eine eigene Übersicht mit Serieninformationen, Saisons, Organisation, Rennkalender, beteiligten Rennstrecken und Clubs, abgeleiteten Teilnehmenden, Rennklassen, Reglement und externen Ergebnissen. Rennen werden ihrer Saison zugeordnet. Die Anzeige abgeleiteter Teilnehmender wahrt die Sichtbarkeit zugrunde liegender Rennteilnahmen.

**Abnahmekriterium** Öffne eine Serie mit zwei Saisons und öffentlichen sowie privaten Teilnahmen. Prüfe Kalender und Daten je Saison. Ausschließlich private Teilnahmen bleiben in öffentlichen Listen verborgen.

**Abhängigkeiten** [FR-0203](#fr-0203), [FR-0217](#fr-0217), [FR-0218](#fr-0218), [FR-0219](#fr-0219), [FR-0221](#fr-0221)  
**Zugehörige Entscheidungen** [RC-0005](../decisions/decision-register.de.md#rc-0005), [RC-0007](../decisions/decision-register.de.md#rc-0007)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0227"></a>
### FR-0227 · Veranstaltungskalender

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Der öffentliche Veranstaltungskalender unterstützt Suche und Filter nach Zeitraum, Standort und Entfernung, Veranstaltungstyp, Strecke, Club, Serie, Rennklasse und Streckenklassifizierung. Geografische Suchfunktionen werden nach Möglichkeit wiederverwendet.

**Abnahmekriterium** Wende jeden Filter auf einen Kalender mit unterschiedlichen Orten, Clubs, Terminen und Klassen an. Treffer entsprechen den Kriterien und zeigen keine Entwürfe.

**Abhängigkeiten** [FR-0022](#fr-0022), [FR-0031](#fr-0031), [FR-0214](#fr-0214), [FR-0215](#fr-0215), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0228"></a>
### FR-0228 · Persönlicher Veranstaltungskalender

**Status** Angenommen  
**Beteiligte** Fahrer*innen  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Fahrer*innen erhalten einen persönlichen Veranstaltungskalender.

Dieser enthält Veranstaltungen und Rennen, für die sie ihre Teilnahme angegeben haben.

Änderungen von Veranstaltungsterminen, Absagen und zurückgezogene Teilnahmen werden entsprechend berücksichtigt.

Ein Export einzelner Veranstaltungen oder des persönlichen Kalenders im iCalendar-Format (.ics ) soll unterstützt werden.

**Abnahmekriterium** Verschiebe einen Termin, sage einen zweiten ab und ziehe eine dritte Teilnahme zurück. Prüfe den persönlichen Kalender und importiere beide .ics-Exportformen in einer kompatiblen Anwendung.

**Abhängigkeiten** [FR-0214](#fr-0214), [FR-0215](#fr-0215), [FR-0216](#fr-0216), [FR-0220](#fr-0220), [FR-0227](#fr-0227)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0229"></a>
### FR-0229 · Suche im sozialen Netzwerk

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Das soziale Netzwerk ermöglicht die Suche nach seinen öffentlich beziehungsweise für die suchende Person zugänglichen Objekten.

| Objekt | Durchsuchbar |
| --- | --- |
| Fahrer\*innen | Ja |
| Clubs | Ja |
| Rennstrecken | Ja |
| Veranstaltungen | Ja |
| Rennen | Ja |
| Rennserien | Ja |

Private Profile und geschützte Informationen dürfen nicht über Suchergebnisse offengelegt werden.

**Abnahmekriterium** Suche als unterschiedliche Konten nach Beispielen aller Typen. Private Datensätze und geschützte Felder erscheinen Unberechtigten nicht.

**Abhängigkeiten** [FR-0030](#fr-0030), [FR-0203](#fr-0203), [FR-0206](#fr-0206), [FR-0214](#fr-0214), [FR-0217](#fr-0217), [FR-0218](#fr-0218), [FR-0232](#fr-0232)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0230"></a>
### FR-0230 · Benachrichtigungen im sozialen Netzwerk

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Nutzer*innen können über relevante Aktivitäten informiert werden.

| Ereignis | Benachrichtigung |
| --- | --- |
| Mitgliedschaftsantrag | Ja |
| Genehmigung einer Mitgliedschaft | Ja |
| Änderung clubbezogener Rechte | Ja |
| Terminänderung einer Veranstaltung mit eigener Teilnahme | Ja |
| Absage einer Veranstaltung mit eigener Teilnahme | Ja |
| Bevorstehende Veranstaltung mit eigener Teilnahme | Optional |
| Änderung einer relevanten Rennserie | Optional |

Benachrichtigungen erfolgen über den persönlichen Verwaltungsbereich und entsprechend den individuellen Einstellungen ergänzend per E-Mail.

**Abnahmekriterium** Löse alle Pflichtanlässe aus und prüfe Nachrichten im Verwaltungsbereich. Ergänzende E-Mails folgen den individuellen Einstellungen.

**Abhängigkeiten** [FR-0058](#fr-0058), [FR-0162](#fr-0162), [FR-0207](#fr-0207), [FR-0208](#fr-0208), [FR-0215](#fr-0215), [FR-0216](#fr-0216), [FR-0218](#fr-0218)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0231"></a>
### FR-0231 · Moderation des sozialen Netzwerks

**Status** Angenommen  
**Beteiligte** Meldende und berechtigte Moderation für soziale Inhalte  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Das soziale Netzwerk unterliegt eigenen Moderationsund Inhaltsrichtlinien.

Folgende Objekte können gemeldet werden:

| Englisch | Deutsch |
| --- | --- |
| Driver Profile | Fahrer\*innenprofil |
| Club Profile | Clubprofil |
| Event | Veranstaltung |
| Race | Rennen |
| Race Series | Rennserie |

Die bereits definierten Grundsätze zur Vertraulichkeit von Meldungen, Nachvollziehbarkeit von Entscheidungen und Vermeidung von Interessenkonflikten sollen entsprechend angewendet werden.

Die Moderation sozialer Inhalte erfordert eine gesonderte Spezifikation.

**Abnahmekriterium** Melde nach Freigabe der Spezifikation jedes Objekt. Prüfe vertrauliche Bearbeitung, nachvollziehbare Entscheidung und abgewiesene Selbstfreigabe.

**Abhängigkeiten** [FR-0110](#fr-0110), [FR-0126](#fr-0126), [FR-0127](#fr-0127), [FR-0202](#fr-0202), [FR-0206](#fr-0206), [FR-0214](#fr-0214), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Zugehörige Entscheidungen** —  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0232"></a>
### FR-0232 · Datenschutz im sozialen Netzwerk

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Die Erweiterung um soziale Funktionen darf die bestehenden Datenschutzanforderungen des Rennstreckenverzeichnisses nicht abschwächen.

Insbesondere gelten folgende Grundsätze:

Freiwillige Erstellung öffentlicher Profile.

Keine automatische Veröffentlichung privater Kontoinformationen.

Kontrolle über die Sichtbarkeit persönlicher Informationen.

Keine Veröffentlichung präziser persönlicher Aufenthaltsorte.

Keine kontinuierliche Standortverfolgung.

Möglichkeit zur Löschung des öffentlichen Profils.

Möglichkeit zur Beendigung von Mitgliedschaften und Teilnahmeangaben.

Die Verarbeitung historischer Teilnahmen und personenbezogener Rennergebnisse muss gesondert datenschutzrechtlich bewertet werden.

**Abnahmekriterium** Prüfe, dass Registrierung kein Profil und keine privaten Felder veröffentlicht. Setze Sichtbarkeit, ziehe Teilnahme zurück, tritt aus und lösche das öffentliche Profil. Standort wird weder verfolgt noch präzise veröffentlicht.

**Abhängigkeiten** [FR-0045](#fr-0045), [FR-0061](#fr-0061), [FR-0202](#fr-0202), [FR-0203](#fr-0203), [FR-0207](#fr-0207), [FR-0216](#fr-0216)  
**Zugehörige Entscheidungen** [DEC-0032](../decisions/decision-register.de.md#dec-0032)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

<a id="fr-0233"></a>
### FR-0233 · Anbindung des sozialen Netzwerks

**Status** Angenommen  
**Beteiligte** Fahrer*innen, Club- oder Serienrollen, öffentliche Lesende sowie berechtigte Moderation oder Administration je nach Vorgang  
**Voraussetzungen** Verwende das zutreffende Profil oder Organisations-, Strecken-, Veranstaltungs- oder Rennobjekt samt Berechtigung und Sichtbarkeit. Implementierung erfordert gesonderte Freigabe.

**Beschreibung und funktionale Regeln**

Das soziale Netzwerk soll die bestehenden Rennstreckeninformationen von trackdb verwenden.

Dabei gelten folgende Anforderungen unabhängig von der späteren Anwendungsarchitektur:

Keine konkurrierenden Rennstreckendatenbanken.

Einheitliche Rennstreckenkennungen.

Dauerhafte Verknüpfungen zwischen Rennstrecken und Rennen.

Konsistente Rennstreckeninformationen.

Erhaltung bestehender Bearbeitungsrechte.

Keine Umgehung der Moderationsverfahren.

trackdb bleibt die maßgebliche Quelle für Rennstreckeninformationen.

**Abnahmekriterium** Verknüpfe ein Rennen mit einer Strecke und aktualisiere sie über reguläre Moderation. Das Rennen behält den stabilen Link, zeigt freigegebene Werte und umgeht keine Rechte.

**Abhängigkeiten** [FR-0016](#fr-0016), [FR-0020](#fr-0020), [FR-0087](#fr-0087), [FR-0113](#fr-0113), [FR-0201](#fr-0201), [FR-0217](#fr-0217)  
**Zugehörige Entscheidungen** [DEC-0033](../decisions/decision-register.de.md#dec-0033), [DEC-0032](../decisions/decision-register.de.md#dec-0032)  
**Zugehörige Issues** —  
**Implementierungsstand** Aktueller Stand nicht verifiziert.

## Freigegebene Priorität für den nächsten Ausbau des Verzeichnisses

Vervollständige zuerst den Ablauf zur gemeinschaftlichen Pflege des Streckenverzeichnisses. Verwende eine gemeinsame Hilfe mit Hinweisen im jeweiligen Kontext (FR-0166–FR-0171), einfache Arbeitslisten mit getrennten rollenbezogenen Zugriffsrechten und gemeinsame Formulare und Statusanzeigen für neue Strecken und Änderungen (FR-0063–FR-0083). Ziehe Kennzahlen zu offenen Aufgaben vor (FR-0129 und FR-0145). Stelle eine eigene Hilfesuche (FR-0172), detaillierte Statistiken und eine Verwaltungsoberfläche für wiederkehrende Datenimporte (FR-0141) bis zum konkreten Bedarf zurück. Weitere Releaseprioritäten bleiben offen.

## Entscheidungen für spätere Spezifikationen

Offen bleiben das endgültige Datenmodell, Frontend- und Backend-Architektur, geografische Abfragen und Volltextsuche, Authentifizierungs- und MFA-Verfahren, organisationsbezogene Rechte, Datenschutz und Aufbewahrung, Auswahl des Kartendienstes, Lokalisierungs- und Benachrichtigungsinfrastruktur, Produktarchitektur des sozialen Netzwerks, konkrete Integrationen, weitere Entwicklungs- und Releaseprioritäten sowie das Betriebsmodell. Verbindliche Rennanmeldung und soziale Moderation benötigen eigene Spezifikationen. Bei externen Anbietern werden Schnittstelle und Dokumentation, Zugang zu Daten, Authentifizierung, Bedingungen und Lizenzen, Datenschutz, Kosten und Grenzen, Stabilität, Wartung, Anbieterabhängigkeit und Produktnutzen bewertet.

Streckenbilder, Öffnungszeiten und Nutzungsgebühren sind zurückgestellt. Zu den zurückgestellten sozialen Funktionen gehören Freundschaften, Folgen, Aktivitätsfeed, Beiträge, Kommentare, Reaktionen, private Nachrichten, Gruppenchats, Foren, Fahrzeugprofile, Setup-Datenbank, Rennstatistiken, Meisterschaftswertungen, integrierte Zeitnahme, verbindliche Rennanmeldung, Zahlungsabwicklung und Marktplatz.
