# Entscheidungsregister

[English (maßgeblich)](decision-register.md)

| Status | Version | Zuletzt aktualisiert | Sprache |
| --- | --- | --- | --- |
| Angenommen | 2.0 | 2026-11-30 | Deutsch (de) |

Das Register dokumentiert die Entscheidungen des Projekteigentümers. `DEC-0018` bleibt als abgelöste Entscheidung nachvollziehbar. Die Datumsangabe oben bezieht sich auf das Dokument. [Entscheidungsmanagement und offene Entscheidungen](README.de.md)

| ID | Entscheidung | Status | Dokumentation |
| --- | --- | --- | --- |
| <a id="dec-0001"></a>`DEC-0001` | Projektname: trackdb | Angenommen | [Referenz](../governance/project-organization.de.md) |
| <a id="dec-0002"></a>`DEC-0002` | Domain: trackdb.org | Angenommen | [Referenz](../governance/project-organization.de.md) |
| <a id="dec-0003"></a>`DEC-0003` | Gemeinschaftlich gepflegtes Verzeichnis für RC-Rennstrecken | Angenommen | [Referenz](../governance/project-organization.de.md) |
| <a id="dec-0004"></a>`DEC-0004` | GitHub als einzige maßgebliche Quelle | Angenommen | [Referenz](../governance/project-organization.de.md) |
| <a id="dec-0005"></a>`DEC-0005` | Google Drive für ergänzende Projektmaterialien | Angenommen | [Referenz](../governance/project-organization.de.md) |
| <a id="dec-0006"></a>`DEC-0006` | Firebase als Anwendungsinfrastruktur | Angenommen | [Referenz](../governance/project-organization.de.md) |
| <a id="dec-0007"></a>`DEC-0007` | Ursprüngliches Lizenzmodell des Projekts | Ersetzt durch `DEC-0034` | [Nachfolgebeschluss](#dec-0034) |
| <a id="dec-0008"></a>`DEC-0008` | Google Material Design 3 | Angenommen | [Referenz](../design/guidelines.de.md) |
| <a id="dec-0009"></a>`DEC-0009` | Englisch als Standardsprache | Angenommen | [Referenz](../governance/language-policy.de.md) |
| <a id="dec-0010"></a>`DEC-0010` | Deutsch als zweite Projektsprache | Angenommen | [Referenz](../governance/language-policy.de.md) |
| <a id="dec-0011"></a>`DEC-0011` | Zweisprachige Projektdokumentation | Angenommen | [Referenz](../governance/language-policy.de.md) |
| <a id="dec-0012"></a>`DEC-0012` | Ausschließlich englischsprachige Entwicklungskommunikation und -artefakte gemäß Sprachrichtlinie | Angenommen | [Referenz](../governance/language-policy.de.md) |
| <a id="dec-0013"></a>`DEC-0013` | Informationshierarchie | Angenommen | [Referenz](../governance/project-organization.de.md#informationshierarchie) |
| <a id="dec-0014"></a>`DEC-0014` | Entscheidungsmanagement | Angenommen | [Referenz](README.de.md) |
| <a id="dec-0015"></a>`DEC-0015` | Entwicklungsablauf | Angenommen | [Referenz](../governance/project-instructions.de.md#entwicklungsablauf) |
| <a id="dec-0016"></a>`DEC-0016` | ChatGPT-Projektanweisungen | Angenommen | [Referenz](../governance/project-instructions.de.md) |
| <a id="dec-0017"></a>`DEC-0017` | Chat-Organisation | Angenommen | [Referenz](../governance/project-instructions.de.md#chats-im-chatgpt-projekt) |
| <a id="dec-0018"></a>`DEC-0018` | IBM Plex als verbindliche Projektschrift | Abgelöst | [Referenz](../design/guidelines.de.md) |
| <a id="dec-0019"></a>`DEC-0019` | Dokumentationsstruktur | Angenommen | [Referenz](../README.de.md) |
| <a id="dec-0020"></a>`DEC-0020` | Anweisungen für Repository-Agenten | Angenommen | [Referenz](../../AGENTS.de.md) |
| <a id="dec-0021"></a>`DEC-0021` | Gesprächsarchivierung in nativen Google-Dokumenten | Angenommen | [Referenz](../governance/project-instructions.de.md#gesprächsarchivierung) |

## Entscheidungen zu funktionalen Anforderungen

Die folgenden Entscheidungen wurden in „04 · Requirements“ angenommen. Die Bestätigung zur anfänglichen Statusfilterung erfolgte bei der Konsolidierung.

<a id="dec-0022"></a>
### DEC-0022 · Internationaler Ausbau

**Status** Angenommen  
**Quelle** §7.5, §7.16

Die Anwendung unterstützt internationale Strecken von Anfang an. Der Datenbestand wächst in der Reihenfolge Deutschland, Westeuropa, USA, weltweit.

**Anforderungen** [FR-0010](../requirements/functional.de.md#fr-0010), [FR-0155](../requirements/functional.de.md#fr-0155)

<a id="dec-0023"></a>
### DEC-0023 · Anfängliche Umkreisergebnisse

**Status** Angenommen  
**Quelle** §7.5, §7.7 und Bestätigung bei der Konsolidierung

Der anfängliche Umkreis umfasst 100 km Luftlinie grenzüberschreitend um einen ungefähren Standort, mit manueller Alternative und ohne feste Trefferhöchstzahl. Der Standardfilter gilt ab dem ersten Aufruf: Aktive und vorübergehend geschlossene Strecken erscheinen. Dauerhaft geschlossene Strecken benötigen ausdrückliche Filterauswahl und bleiben über Direktlinks erreichbar.

**Anforderungen** [FR-0016](../requirements/functional.de.md#fr-0016), [FR-0018](../requirements/functional.de.md#fr-0018), [FR-0019](../requirements/functional.de.md#fr-0019), [FR-0029](../requirements/functional.de.md#fr-0029), [FR-0031](../requirements/functional.de.md#fr-0031), [FR-0034](../requirements/functional.de.md#fr-0034)

<a id="dec-0024"></a>
### DEC-0024 · Eigenständige veröffentlichte Datensätze

**Status** Angenommen  
**Quelle** §7.5–7.8

Jede eigenständige Strecke erhält auch an einem gemeinsamen Standort einen eigenen stabilen Datensatz. Verzeichnis und Karte verwenden dieselben veröffentlichten Daten. Die vollständigen öffentlichen Informationen erscheinen direkt in der Liste und bei Auswahl einer Kartenmarkierung.

**Anforderungen** [FR-0014](../requirements/functional.de.md#fr-0014), [FR-0015](../requirements/functional.de.md#fr-0015), [FR-0020](../requirements/functional.de.md#fr-0020), [FR-0028](../requirements/functional.de.md#fr-0028), [FR-0043](../requirements/functional.de.md#fr-0043)

<a id="dec-0025"></a>
### DEC-0025 · Streckeneigenschaften und Felder

**Status** Angenommen  
**Quelle** §7.6–7.7

Genau ein Typ, genau eine Umgebung und mindestens ein Belag sind Pflicht. Maßstab und Antrieb sind optional. Beläge, Maßstäbe und Antriebe erlauben mehrere Werte. Länge und Breite sind optional. Bilder, Öffnungszeiten und Nutzungsgebühren bleiben zurückgestellt.

**Anforderungen** [FR-0022](../requirements/functional.de.md#fr-0022), [FR-0027](../requirements/functional.de.md#fr-0027), [FR-0032](../requirements/functional.de.md#fr-0032)

<a id="dec-0026"></a>
### DEC-0026 · Bearbeitung und Erstvergabe

**Status** Angenommen  
**Quelle** §7.4, §7.10–7.12

Mehrere gleichberechtigte Konten oder ein Eintrag ohne zugewiesene Verantwortliche sind zulässig. Bei Veröffentlichung erhält die einreichende Person automatisch Bearbeitungsrechte. Änderungen von Streckenverantwortlichen werden moderiert. Außer automatischer Erstvergabe und freiwilliger Abgabe erfolgen Vergabe, Übertragung und Entzug durch die Administration.

**Anforderungen** [FR-0003](../requirements/functional.de.md#fr-0003), [FR-0007](../requirements/functional.de.md#fr-0007), [FR-0072](../requirements/functional.de.md#fr-0072), [FR-0080](../requirements/functional.de.md#fr-0080), [FR-0087](../requirements/functional.de.md#fr-0087), [FR-0093](../requirements/functional.de.md#fr-0093), [FR-0094](../requirements/functional.de.md#fr-0094), [FR-0095](../requirements/functional.de.md#fr-0095), [FR-0096](../requirements/functional.de.md#fr-0096)

<a id="dec-0027"></a>
### DEC-0027 · Verifizierung und Mehrfaktor-Authentifizierung

**Status** Angenommen  
**Quelle** §7.9, §7.15

Geschützte Beiträge erfordern eine verifizierte E-Mail-Adresse. Moderation und Administration benötigen Mehrfaktor-Authentifizierung. Für reguläre Konten ist sie optional, soweit unterstützt. Details bleiben dem Sicherheits- und Architekturkonzept vorbehalten.

**Anforderungen** [FR-0053](../requirements/functional.de.md#fr-0053), [FR-0062](../requirements/functional.de.md#fr-0062), [FR-0133](../requirements/functional.de.md#fr-0133)

<a id="dec-0028"></a>
### DEC-0028 · Moderation und Administration

**Status** Angenommen  
**Quelle** §7.13–7.15, §7.20

Moderations- und Administrationsrechte bleiben unabhängig zuweisbar. Einreichungen und Meldungen werden nachvollziehbar geprüft. Administration verwaltet Konten, Rollen und Streckenrechte und bietet gesondert autorisierte Ausnahme- und Datenschutzlöschvorgänge.

**Anforderungen** [FR-0008](../requirements/functional.de.md#fr-0008), [FR-0110](../requirements/functional.de.md#fr-0110), [FR-0113](../requirements/functional.de.md#fr-0113), [FR-0126](../requirements/functional.de.md#fr-0126), [FR-0130](../requirements/functional.de.md#fr-0130), [FR-0133](../requirements/functional.de.md#fr-0133), [FR-0135](../requirements/functional.de.md#fr-0135), [FR-0139](../requirements/functional.de.md#fr-0139)

<a id="dec-0029"></a>
### DEC-0029 · Karte und Standort

**Status** Angenommen  
**Quelle** §7.8

Google Maps bleibt vorbehaltlich Datenschutzprüfung der anfängliche Dienst. Die Karte lädt nach ausdrücklichem Aufruf. Bei Ausfall bleibt das Verzeichnis nutzbar. Präziser Standort erfordert ausdrückliche Aktion und Freigabe. Kontinuierliche Verfolgung ist ausgeschlossen.

**Anforderungen** [FR-0040](../requirements/functional.de.md#fr-0040), [FR-0044](../requirements/functional.de.md#fr-0044), [FR-0045](../requirements/functional.de.md#fr-0045), [FR-0048](../requirements/functional.de.md#fr-0048), [FR-0050](../requirements/functional.de.md#fr-0050)

<a id="dec-0030"></a>
### DEC-0030 · Sprache und regionale Präferenzen

**Status** Angenommen  
**Quelle** §7.16

Englisch und Deutsch werden anfänglich unterstützt. Sprache, regionale Formatierung und Maßeinheiten sind unabhängig. Intern gelten metrische Werte. Regulär erscheinen vollständig übersetzte Sprachen und bei einzelnen fehlenden Texten greift Englisch.

**Anforderungen** [FR-0148](../requirements/functional.de.md#fr-0148), [FR-0152](../requirements/functional.de.md#fr-0152), [FR-0158](../requirements/functional.de.md#fr-0158), [FR-0161](../requirements/functional.de.md#fr-0161), [FR-0163](../requirements/functional.de.md#fr-0163)

<a id="dec-0031"></a>
### DEC-0031 · Externe Quellen und Zugriffsgrenzen

**Status** Angenommen  
**Quelle** §7.18

Für Streckendaten und Rechte bleibt trackdb maßgeblich. Externe Änderungen erfordern Validierung und Moderation. Öffentliche API und Exporte, Anbieterauswahl sowie externe Einreichungsschnittstellen erfordern gesonderte Freigabe. Externe Anwendungen schreiben nicht direkt in veröffentlichte Datensätze.

**Anforderungen** [FR-0184](../requirements/functional.de.md#fr-0184), [FR-0189](../requirements/functional.de.md#fr-0189), [FR-0191](../requirements/functional.de.md#fr-0191), [FR-0193](../requirements/functional.de.md#fr-0193), [FR-0194](../requirements/functional.de.md#fr-0194), [FR-0196](../requirements/functional.de.md#fr-0196), [FR-0199](../requirements/functional.de.md#fr-0199), [FR-0200](../requirements/functional.de.md#fr-0200)

<a id="dec-0032"></a>
### DEC-0032 · Soziale Teilnahme und Rennanmeldung

**Status** Angenommen  
**Quelle** §7.19–7.20

Öffentliche Fahrer*innenprofile sind freiwillig und das Verzeichnis bleibt unabhängig nutzbar. Rennen verweisen auf vorhandene Strecken. Teilnahmeangaben sind von verbindlicher Anmeldung getrennt. Saison- und Serienteilnahme werden unter Beachtung ihrer Sichtbarkeit aus ausgewählten Rennen abgeleitet.

**Anforderungen** [FR-0201](../requirements/functional.de.md#fr-0201), [FR-0202](../requirements/functional.de.md#fr-0202), [FR-0217](../requirements/functional.de.md#fr-0217), [FR-0218](../requirements/functional.de.md#fr-0218), [FR-0220](../requirements/functional.de.md#fr-0220), [FR-0221](../requirements/functional.de.md#fr-0221), [FR-0222](../requirements/functional.de.md#fr-0222), [FR-0232](../requirements/functional.de.md#fr-0232), [FR-0233](../requirements/functional.de.md#fr-0233)

<a id="dec-0033"></a>
### DEC-0033 · Kernumfang und Erweiterungen

**Status** Angenommen  
**Quelle** §7.3, §7.18–7.19

Das gemeinschaftlich gepflegte Verzeichnis einschließlich Verwaltung und öffentlicher Informationen ist das Kernprodukt. Externe Rennsportintegrationen und das soziale Netzwerk sind spätere Erweiterungen mit gesonderter Implementierungsfreigabe. Die eigenständige oder integrierte Bereitstellung des Netzwerks bleibt offen.

**Anforderungen** [FR-0010](../requirements/functional.de.md#fr-0010), [FR-0184](../requirements/functional.de.md#fr-0184), [FR-0201](../requirements/functional.de.md#fr-0201), [FR-0233](../requirements/functional.de.md#fr-0233)

## Angenommene Präzisierungen

Abschnitt 7.20 wurde mit allen acht Präzisierungen freigegeben. Sie ergänzen bestehende Anforderungen und erhalten eigene RC-Kennungen.

<a id="rc-0001"></a>
### RC-0001 · Kontosperrung und Streckeninhaberschaft

**Status** Angenommen

Ein aktives Konto kann zugewiesene Rechte ausüben. Sperrung setzt die Rechte vorübergehend außer Kraft. Reaktivierung stellt sie wieder her, sofern sie nicht separat entzogen wurden. Löschung entzieht sie dauerhaft.

**Anforderungen** [FR-0059](../requirements/functional.de.md#fr-0059), [FR-0060](../requirements/functional.de.md#fr-0060), [FR-0095](../requirements/functional.de.md#fr-0095), [FR-0134](../requirements/functional.de.md#fr-0134)

<a id="rc-0002"></a>
### RC-0002 · Rangfolge der Sprachpräferenzen

**Status** Angenommen

Es gelten in dieser Reihenfolge die ausdrücklich aufgerufene Sprach-URL, Kontopräferenz, lokale Präferenz, Browsersprache und Englisch als Rückfall. Aufruf einer Sprach-URL ändert gespeicherte Präferenzen nicht.

**Anforderungen** [FR-0149](../requirements/functional.de.md#fr-0149), [FR-0150](../requirements/functional.de.md#fr-0150), [FR-0151](../requirements/functional.de.md#fr-0151), [FR-0165](../requirements/functional.de.md#fr-0165)

<a id="rc-0003"></a>
### RC-0003 · Interessenkonflikte in der Moderation

**Status** Angenommen

Selbstfreigabe bleibt uneingeschränkt untersagt. Für den regulären Betrieb aller Moderationsfunktionen sind mindestens zwei unabhängige Personen mit Moderationsrechten notwendig. Es gibt keine Umgehung.

**Anforderungen** [FR-0121](../requirements/functional.de.md#fr-0121), [FR-0126](../requirements/functional.de.md#fr-0126)

<a id="rc-0004"></a>
### RC-0004 · Endgültige Löschung und dauerhafte URLs

**Status** Angenommen

Aktive URLs zeigen den Eintrag, vorübergehend geschlossene den Eintrag mit Status und dauerhaft geschlossene den Archiveintrag. Zusammengeführte URLs leiten zum maßgeblichen Datensatz weiter. Entfernte oder gelöschte URLs zeigen allgemeine Nichtverfügbarkeit ohne entfernte Informationen oder zu löschende personenbezogene Daten.

**Anforderungen** [FR-0016](../requirements/functional.de.md#fr-0016), [FR-0029](../requirements/functional.de.md#fr-0029), [FR-0122](../requirements/functional.de.md#fr-0122), [FR-0123](../requirements/functional.de.md#fr-0123), [FR-0124](../requirements/functional.de.md#fr-0124), [FR-0139](../requirements/functional.de.md#fr-0139)

<a id="rc-0005"></a>
### RC-0005 · Rennserien und Saisons

**Status** Angenommen

Dauerhafte Serie, einzelne Saisons und Rennen sind getrennt. Teilnahme an einem ausgewählten Rennen begründet Teilnahme an dessen Saison und übergeordneter Serie. Weitere Rennen oder Saisons erhalten dadurch keine Teilnahme.

**Anforderungen** [FR-0218](../requirements/functional.de.md#fr-0218), [FR-0219](../requirements/functional.de.md#fr-0219), [FR-0220](../requirements/functional.de.md#fr-0220), [FR-0221](../requirements/functional.de.md#fr-0221), [FR-0226](../requirements/functional.de.md#fr-0226)

<a id="rc-0006"></a>
### RC-0006 · Streckenbetrieb und Streckeninhaberschaft

**Status** Angenommen

Tatsächlicher Betrieb, individuelle Datenpflegeberechtigung, Clubverknüpfung und organisationsbezogene Datenpflege sind getrennt. Eine Clubverknüpfung verleiht keine Bearbeitungsrechte. Rechte allein begründen keinen Betrieb und kein rechtliches Eigentum.

**Anforderungen** [FR-0023](../requirements/functional.de.md#fr-0023), [FR-0087](../requirements/functional.de.md#fr-0087), [FR-0211](../requirements/functional.de.md#fr-0211), [FR-0212](../requirements/functional.de.md#fr-0212)

<a id="rc-0007"></a>
### RC-0007 · Datenschutz bei Teilnahmen

**Status** Angenommen

Abgeleitete Saison- und Serienteilnahme folgt der zulässigen Sichtbarkeit der zugrunde liegenden Rennteilnahme. Öffentlich sichtbare Ableitungen dürfen private Teilnahme nicht offenlegen.

**Anforderungen** [FR-0203](../requirements/functional.de.md#fr-0203), [FR-0216](../requirements/functional.de.md#fr-0216), [FR-0221](../requirements/functional.de.md#fr-0221), [FR-0223](../requirements/functional.de.md#fr-0223), [FR-0226](../requirements/functional.de.md#fr-0226)

<a id="rc-0008"></a>
### RC-0008 · Administrativer Datenzugriff

**Status** Angenommen

Datenschutz- und administrative Löschvorgänge verwenden gesondert autorisierte Funktionen. Daraus entsteht kein allgemeiner Zugriff auf vertrauliche Moderationsinhalte.

**Anforderungen** [FR-0110](../requirements/functional.de.md#fr-0110), [FR-0135](../requirements/functional.de.md#fr-0135), [FR-0139](../requirements/functional.de.md#fr-0139), [FR-0140](../requirements/functional.de.md#fr-0140)

<a id="dec-0034"></a>
### DEC-0034 · Kommerzielle Nachnutzung von Streckendaten und Texten

**Status** Angenommen  
**Freigabe** 2026-12-02

CC BY-SA 4.0 ersetzt CC BY-NC-SA 4.0 für die zur Veröffentlichung freigegebenen Rennstreckendaten, Dokumentation und eigenständigen redaktionellen Texte. Die übrigen Lizenzzuordnungen aus `DEC-0007` gelten weiter. [Lizenzrichtlinie](../product/licensing.de.md)
