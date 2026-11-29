# Technischer Leitfaden

[English (maßgeblich)](technical-guide.md)

Die lokalen Anleitungen und Hinweise zur Implementierung beschreiben den eingecheckten Stand des Repositorys. Die Produktionsprotokolle weiter unten bewahren frühere Beobachtungen und Bereitstellungsbefehle.

## Lokale Entwicklung

trackdb ist eine statische Anwendung auf Firebase Hosting mit HTML, CSS und JavaScript-Modulen im Browser. Es gibt keinen Frontend-Build-Schritt. Die npm-Abhängigkeiten dienen den Firestore-Regeltests. Die lokale Werkzeugkette wurde mit Node.js 26, npm 11, Firebase CLI 15.37 und Java 21 geprüft.

Installiere die Testabhängigkeiten im Repository-Stammverzeichnis und starte die Vorschau. Wenn die Ports bereits belegt sind, nutze die vorhandene Vorschau.

```sh
npm ci
firebase emulators:start --only auth,firestore,hosting --project demo-trackdb-dev
```

`npm ci` installiert die in `package-lock.json` festgeschriebenen Versionen. Die Projekt-ID mit `demo-` hält die Vorschau auf den Emulatoren. `--only` startet Hosting, Auth und Firestore gemeinsam.

| Dienst | Lokale Adresse |
| --- | --- |
| Hosting und Verzeichnis | [127.0.0.1:5005](http://127.0.0.1:5005/) |
| Emulator-Oberfläche | [127.0.0.1:4000](http://127.0.0.1:4000/) |
| Firestore | `127.0.0.1:8080` |
| Authentication | `127.0.0.1:9099` |

Nutze `demo-trackdb-dev` für lokale Entwicklung. Der Firebase-Client verwendet diese Projekt-ID auf localhost und verbindet sich mit den beiden emulierten Diensten. Der Browser lädt das Firebase SDK weiterhin von `www.gstatic.com`. Der Authentication-Emulator stellt lokale E-Mail/Passwort-Konten und eine simulierte Google-Anmeldung bereit. Die Anmeldung bleibt beim Navigieren im aktuellen Tab erhalten und endet, wenn der Tab geschlossen wird. [Firebase Emulator Suite](https://firebase.google.com/docs/emulator-suite/install_and_configure) · [Authentication-Emulator](https://firebase.google.com/docs/emulator-suite/connect_auth)

### Lokale Streckendaten

Wenn unter `.firebase/firestore-dev` bereits ein Firestore-Emulator-Export liegt, starte die Vorschau mit `--import`, um den Snapshot zu laden.

```sh
firebase emulators:start --only auth,firestore,hosting --project demo-trackdb-dev \
  --import=.firebase/firestore-dev
```

Der Export bleibt lokal und wird von Git ignoriert. Eine frische Vorschau startet mit einem leeren Verzeichnis. Öffne für einen Beispieldatensatz **Firestore** in der Emulator-Oberfläche, lege die Collection `tracks` und darin das Dokument `example-track` an. Lege alle folgenden Felder als Zeichenketten an.

| Feld | Wert |
| --- | --- |
| `UID` | `example-track` |
| `PLUSCODE` | `9F4MGCC4+22` |
| `POSTALCODE` | `10178` |
| `CITY` | `Berlin` |
| `NAME` | `Example Raceway` |
| `TYPE` | `Offroad` |
| `ENVIRONMENT` | `Outdoor` |
| `SURFACE` | `Clay` |
| `ORGANISATION` | `Example RC Club` |
| `MAIL` | `contact@example.org` |

### Google Maps lokal

Öffne die [Karte](http://127.0.0.1:5005/map) und führe Folgendes in der JavaScript-Konsole desselben Tabs aus. Nutze den Hostnamen, den die Websitebeschränkungen deines Demoschlüssels zulassen.

```js
(() => {
  const key = prompt('Google Maps API key')?.trim();
  if (!key) return;

  sessionStorage.setItem('trackdb.mapsDemoKey', key);
  location.reload();
})();
```

Der Schlüssel liegt im Sitzungsspeicher des Tabs und gehört nicht ins Repository. Die Karte dekodiert vollständige Plus Codes lokal und zeigt die vollständige Streckenkarte in einem Markierungs-Pop-up. Sie fragt den Browserstandort nach Auswahl von **Show my location** ab. Entfernung und Radiusfilter werden im Browser berechnet. Ein regulärer Maps-API-Schlüssel kann auch auf localhost Kosten verursachen. [Kostenkontrolle](../operations/cost-control.de.md)

## Anwendungsstruktur

| Pfad | Zuständigkeit |
| --- | --- |
| [`public/index.html`](../../public/index.html), [`public/tracks.js`](../../public/tracks.js) | `/` und `/directory` zeigen alle veröffentlichten Streckendaten, gruppiert nach den ersten zwei Zeichen der Postleitzahl. Suche und Filter laufen im Browser. |
| [`public/map.js`](../../public/map.js), [`public/geo-distance.js`](../../public/geo-distance.js) | `/map` verwaltet Karteninitialisierung, Markierungen, Pop-ups, Standort und Entfernung. |
| [`public/track-card.html`](../../public/track-card.html), [`public/track-card.js`](../../public/track-card.js) | Gemeinsames Markup und Rendering für Streckenkarten in Verzeichnis und Karte. Der Meldelink öffnet `/report?track=<UID>`. |
| [`public/firebase.js`](../../public/firebase.js), [`public/track-data.js`](../../public/track-data.js) | Firebase-Web-SDK-Konfiguration und einmalige Abfrage veröffentlichter Strecken. Auf der gehosteten Website liefert Firebase die Konfiguration unter `/__/firebase/init.json`. |
| [`public/auth.js`](../../public/auth.js), [`public/track-submission.js`](../../public/track-submission.js), [`public/report.js`](../../public/report.js) | Anmeldung, gemeinsames Formular zum Anlegen und Bearbeiten sowie Streckenmeldungen. |
| [`public/moderation.js`](../../public/moderation.js), [`public/admin.js`](../../public/admin.js) | Vorschläge und Meldungen prüfen sowie getrennt davon Bearbeitungsrechte verwalten. |
| [`firebase.json`](../../firebase.json), [`.firebaserc`](../../.firebaserc) | Hosting-Routen und -Header, Emulator-Ports, Firestore-Konfiguration und Standard-Firebase-Projekt. |

## Firestore-Modell und Zugriff

| Collection | Datensätze und Zugriff |
| --- | --- |
| `tracks/{trackId}` | Öffentliche Streckendaten. `UID` entspricht `trackId`. `PLUSCODE`, `POSTALCODE`, `CITY`, `NAME`, `TYPE`, `ENVIRONMENT`, `SURFACE`, `ORGANISATION` und `MAIL` sind Pflichtfelder. `STREET`, `WEB`, `FACEBOOK`, `INSTAGRAM`, `THREADS` und `WHATSAPP` sind optional. Postleitzahlen bleiben Zeichenketten, damit führende Nullen erhalten bleiben. |
| `trackOwnership/{trackId}` | Eine private `ownerUid` pro veröffentlichter Strecke. Zugewiesene Person, Moderation und Administration dürfen sie lesen. Die Administration kann Rechte erteilen, übertragen oder entziehen. |
| `trackSubmissions/{submissionId}` | Ausstehender `create`- oder `update`-Vorschlag mit `submittedBy`, `submittedAt`, `proposedTrack` und `status`. `proposedTrack` enthält keine `UID`. Ein Update enthält `trackId` und setzt Bearbeitungsrechte voraus. Die einreichende Person und die Moderation dürfen den Vorschlag lesen. |
| `trackReports/{reportId}` | `trackId`, `reason`, `reportedAt`, `status` und optional `details`. Ein angemeldetes Konto kann eine veröffentlichte Strecke melden. Die Moderation darf Meldungen lesen und als erledigt oder abgewiesen markieren. |

Für `TYPE` sind `Onroad` und `Offroad` zulässig, für `ENVIRONMENT` `Indoor` und `Outdoor`, für `SURFACE` `Asphalt`, `Carpet`, `Artificial turf` und `Clay`. Verwende einen vollständigen Plus Code für Strecken, die auf der Karte erscheinen sollen.

Die benutzerdefinierten Claims `moderator: true` und `admin: true` sind unabhängig. Setze sie in einer vertrauenswürdigen Firebase-Admin-SDK-Umgebung. Erneuere nach Änderungen das Token durch Ab- und erneutes Anmelden. Beim Genehmigen einer neuen Strecke werden das veröffentlichte Dokument und die ursprüngliche Zuordnung erstellt und der Vorschlag in derselben Transaktion aktualisiert. Die Moderationswarteschlangen verwenden die Status- und Zeitstempelindizes in [`firestore.indexes.json`](../../firestore.indexes.json). [`firestore.rules`](../../firestore.rules) setzt Zugriff und Validierung durch. [Firebase Custom Claims](https://firebase.google.com/docs/auth/admin/custom-claims)

## Überprüfung

Führe die Firestore-Regeltests im Repository-Stammverzeichnis aus, wenn Port 8080 verfügbar ist. Sie verwenden ein temporäres Demo-Projekt mit Testdaten.

```sh
npm run test:rules
```

Um eine bereits laufende Vorschau auf Port 8080 weiter zu nutzen, führe dieselben Tests mit einer temporären Firebase-Konfiguration auf Port 18080 aus.

```sh
rule_dir=$(mktemp -d)
cp firestore.rules firestore.indexes.json "$rule_dir/"
cat > "$rule_dir/firebase.json" <<'JSON'
{
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  },
  "emulators": {
    "firestore": { "port": 18080 },
    "ui": { "enabled": false }
  }
}
JSON
export TRACKDB_TEST_WORKSPACE="$PWD"
firebase emulators:exec --only firestore --project demo-trackdb-rules \
  --config "$rule_dir/firebase.json" \
  'cd "$TRACKDB_TEST_WORKSPACE" && node --test tests/firestore.rules.test.mjs'
```

Öffne für einen lokalen Browsertest das Verzeichnis, wende einen Filter an und setze ihn zurück. Melde dich mit einem Emulator-Konto an und prüfe Anlegen, Bearbeiten und Melden. Prüfe mit Konten mit passenden Claims das Genehmigen, das Erledigen von Meldungen sowie das Erteilen und Entziehen von Bearbeitungsrechten. Prüfe mit einem Demoschlüssel Markierungs-Pop-ups, Standortberechtigungen und Radiusfilter. Teste Tabulator- und Eingabetaste sowie ein schmales Browserfenster für öffentliche Seiten und Formulare.

## Historische Release-Übergabe

Die folgenden Rollouts und Prüfungen sind historische Aufzeichnungen. Projekt und Domain entsprechen der Konfiguration im Repository. Live-Releasestand und Einstellungen müssen vor einer Bereitstellung erneut geprüft werden. Befolge vor jedem Produktionsbefehl die [Anforderungen an Produktionsfreigabe und Überprüfung](../../AGENTS.de.md#14-produktionsinfrastruktur).

`trackdb-app` ist das konfigurierte Firebase-Projekt und `trackdb.org` die öffentliche Domain. Eine schreibgeschützte Release-Prüfung am 28. November 2026 ergab Folgendes.

- `trackdb.org` und `trackdb-app.web.app` lieferten die Standardseite von Firebase Hosting. Die Domain lieferte die Firebase-Web-Konfiguration für `trackdb-app`.
- Die produktive Firestore-Datenbank verwendet die Standard-Edition in `europe-west3`. Die vier Anwendungs-Collections waren vor dem Firestore-Rollout leer.
- `trackdb.org` war eine autorisierte Auth-Domain. Die Google-Anmeldung war vor dem Authentifizierungs-Rollout aktiviert.
- Die Anwendungsänderungen lagen noch im lokalen Arbeitsverzeichnis. GitHub `main` zeigte auf `3665021`, und der Checkout enthielt keine GitHub-Actions-Workflow-Datei.

Der folgende Rollout dokumentiert die produktiven Regeln, die Anmeldekonfiguration, die ersten Streckendatensätze und die erste Live-Hosting-Version.

### Firestore-Rollout

Vor der Bereitstellung wurde eine Sicherung der zuvor aktiven Regeln unter `.firebase/` angelegt. Die [Regeln](../../firestore.rules) bestanden alle 17 lokalen Tests. Der Befehl stellte ausschließlich Firestore-Regeln und -Indizes für die vorhandene Standard-Datenbank bereit.

```sh
firebase deploy --project trackdb-app --only firestore:rules,firestore:indexes --non-interactive
```

Die aktiven Regeln entsprachen der lokalen Datei. Eine Abfrage in Produktion konnte `tracks` ohne Konto lesen. Die drei privaten Collections lehnten Gastzugriffe ab. Die Cloud-Abrechnung blieb deaktiviert. Alle fünf zusammengesetzten Indizes aus [`firestore.indexes.json`](../../firestore.indexes.json) erreichten `READY`. [Bereitstellung von Firestore-Indizes](https://firebase.google.com/docs/firestore/query-data/indexing)

### Authentifizierungs-Rollout

E-Mail/Passwort und Google waren in `trackdb-app` aktiviert. Die Änderung betraf nur den E-Mail/Passwort-Anbieter. Autorisierte Domains und Abrechnungsstatus wurden anschließend geprüft. In der Firebase Console stehen die Einstellungen unter **Authentication → Sign-in method** und **Authentication → Settings → Authorized domains**. Der Produktionstest umfasste Registrierung, Abmeldung, Anmeldung und die Ablehnung eines falschen Passworts. Nach Löschung des temporären Kontos wurde eine weitere Anmeldung abgelehnt. Der Google-Auth-Handler war erreichbar. Ein Live-Test des Google-Pop-ups über die trackdb-Oberfläche gehörte zur Überprüfung des Hosting-Releases. [Firebase-Passwortauthentifizierung](https://firebase.google.com/docs/auth/web/password-auth)

Dem ersten Administrator wurde `admin: true` nach einer geprüften Google-Anmeldung zugewiesen. Firebase nimmt den Claim in neu ausgestellte Tokens auf. [Firebase Custom Claims](https://firebase.google.com/docs/auth/admin/custom-claims)

Der Client verwendet `trackdb.org` als Auth-Domain, wenn er dort für `trackdb-app` bereitgestellt wird. Der Firebase-Handler und der Iframe derselben Domain antworteten über HTTPS. Der Google-Web-OAuth-Client autorisiert `https://trackdb.org/__/auth/handler`. Ein Browsertest bestätigte, dass Google die URI akzeptierte und `trackdb.org` im Anmeldedialog anzeigte. Die Prüfung endete vor der Kontoauswahl. [Benutzerdefinierte Firebase-Weiterleitungsdomains](https://firebase.google.com/docs/auth/web/google-signin)

### Erste Streckendatensätze

RC-Arena Bünde und Kaiserring waren die ersten produktiven Datensätze. Beide bestanden mit den Release-Regeln einen isolierten Emulatortest, einschließlich der Verzeichnisabfrage als Gast. Anschriften und Vereinskontakte stimmten mit der Quellenprüfung überein. Beide haben vollständige Plus Codes und behielten ihre Dokument-IDs.

Nach Freigabe wurden die zwei `tracks`-Dokumente in einer produktiven Batch-Operation unter der Vorbedingung angelegt, dass sie noch nicht existierten. Eine Gastabfrage in `trackdb-app` lieferte genau die beiden geprüften Datensätze mit übereinstimmenden Daten. [Quellen für Streckenkontakte](../operations/privacy-review.de.md#quellenprüfung-für-die-ersten-streckendatensätze) · [Firestore-Batch-Schreibvorgänge](https://firebase.google.com/docs/firestore/manage-data/transactions#batched-writes)

### Live-Hosting-Release

Das erste trackdb-Webrelease ging unter `https://trackdb.org/` live. Die Firebase-Hosting-Version `90231b192159c0f7` wurde am 28. November 2026 aus diesem Arbeitsverzeichnis bereitgestellt. Der alte Prototyp `trackdb-mockup.html` war durch [`firebase.json`](../../firebase.json) ausgeschlossen. Zum Zeitpunkt der Aufzeichnung lag die bereitgestellte Quellrevision lokal und hatte keinen entsprechenden GitHub-Commit.

```sh
firebase deploy --project trackdb-app --only hosting --non-interactive
```

Der Produktions-Smoke-Test umfasste das Verzeichnis und beide Firestore-Datensätze, Suche und Zurücksetzen, den Link zur Datenschutzerklärung, den Hinweis auf die lokale Kartenvorschau, 404-Seiten und die Header zum Schutz vor Einbettung. E-Mail-Registrierung, Sitzungspersistenz im Tab, Abmeldung und Einschränkungen für normale Konten bestanden mit einem temporären Konto, das danach gelöscht wurde. Das Google-Pop-up der bereitgestellten Oberfläche zeigte `trackdb.org` an. Der Test endete vor der Auswahl eines Google-Kontos.

Die vorherige Hosting-Version `103bd8661c0d21dd` stand in der Firebase Console unter **Hosting → Release history** für ein Rollback zur Verfügung. [Firebase-Hosting-Rollback](https://firebase.google.com/docs/hosting/manage-hosting-resources#roll-back-to-a-previous-version-of-your-site)

### Karten und Vorschaukanäle

Die öffentliche Karte ging am 28. November 2026 in Firebase-Hosting-Version `df4a40aed71b47cb` live. Die Vorgängerversion für ein Rollback war `90231b192159c0f7`. Die Karte initialisierte Google Maps auf `https://trackdb.org` nach Auswahl von **Load map**. Die lokale Entwicklung nutzte weiterhin den Demoschlüssel des Tabs. Die Chromium-Prüfung in Produktion bestätigte, dass anfangs keine Maps-Anfrage gesendet wurde. Sie prüfte beide Firestore-Markierungen und ihre vollständigen Streckenkarten, die Schaltfläche zum Schließen, Standort und Radiusfilter mit simulierter Position sowie **Unload map**.

Für eine Produktionsbereitstellung von Hosting sieht die Anleitung vor, den eingeschränkten Browserschlüssel `trackdb-web` aus `trackdb-maps` als `export const mapsApiKey = 'YOUR_RESTRICTED_BROWSER_KEY';` in `public/maps-production.js` abzulegen. Git ignoriert das Modul, Firebase Hosting liefert es aus. Besucher können den bereitgestellten Browserschlüssel lesen. Behalte deshalb seine Website- und API-Beschränkungen bei.

Prüfe vor der Bereitstellung die [Datenschutzprüfung](../operations/privacy-review.de.md) und die [Kostenkontrolle](../operations/cost-control.de.md). Firebase-Hosting-Vorschaukanäle sind per URL erreichbar und verwenden das tatsächliche Projekt-Backend. Die Produktionskarte lädt auf Vorschau-URLs nicht. [Firebase-Leitfaden zu Hosting-Vorschau und -Releases](https://firebase.google.com/docs/hosting/test-preview-deploy)
