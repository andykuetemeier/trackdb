# Technical guide

[Deutsch](technical-guide.de.md)

The local instructions and implementation notes describe the committed repository baseline. The production records below preserve earlier observations and deployment commands.

## Local development

trackdb is a static Firebase Hosting application built with HTML, CSS, and
browser JavaScript modules. There is no frontend build step. npm dependencies
are used for the Firestore rules tests. The local toolchain was checked with
Node.js 26, npm 11, Firebase CLI 15.37, and Java 21.

From the repository root, install the test dependencies and start the preview.
Use the existing preview if these ports are already in use.

```sh
npm ci
firebase emulators:start --only auth,firestore,hosting --project demo-trackdb-dev
```

`npm ci` installs the versions in `package-lock.json`. The `demo-` project ID
keeps the preview on the emulators. The `--only` flag starts Hosting, Auth,
and Firestore together.

| Service | Local address |
| --- | --- |
| Hosting and Directory | [127.0.0.1:5005](http://127.0.0.1:5005/) |
| Emulator UI | [127.0.0.1:4000](http://127.0.0.1:4000/) |
| Firestore | `127.0.0.1:8080` |
| Authentication | `127.0.0.1:9099` |

Use `demo-trackdb-dev` for local development. The Firebase client uses this
project ID on localhost and connects to the two emulated services. The browser
still downloads the Firebase SDK from `www.gstatic.com`. The Authentication
Emulator provides local email/password accounts and a simulated Google sign-in
flow. The sign-in state follows navigation within the current browser tab and
ends when that tab is closed. [Firebase Emulator Suite](https://firebase.google.com/docs/emulator-suite/install_and_configure) ·
[Authentication Emulator](https://firebase.google.com/docs/emulator-suite/connect_auth)

### Local track data

If a Firestore emulator export already exists at `.firebase/firestore-dev`, start
the preview with `--import` to load that snapshot.

```sh
firebase emulators:start --only auth,firestore,hosting --project demo-trackdb-dev \
  --import=.firebase/firestore-dev
```

The export is local to the workstation and is ignored by Git. A fresh preview
starts with an empty Directory. To add a sample, open **Firestore** in the
Emulator UI, create the `tracks` collection, and add the document `example-track`.
Enter each field below as a string.

| Field | Value |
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

### Local Google Maps

Open [Map](http://127.0.0.1:5005/map) and run this in the JavaScript console of
the same tab. Use the hostname allowed by your demo key's website restrictions.

```js
(() => {
  const key = prompt('Google Maps API key')?.trim();
  if (!key) return;

  sessionStorage.setItem('trackdb.mapsDemoKey', key);
  location.reload();
})();
```

The key lives in tab session storage. Keep it out of the repository. The map
decodes full Plus Codes locally, shows the full track card in a marker popup,
and requests browser location after **Show my location** is selected. Distances
and radius filtering run in the browser. A real Maps API key can incur usage
even from localhost. [Cost control](../operations/cost-control.md)

## Application structure

| Path | Responsibility |
| --- | --- |
| [`public/index.html`](../../public/index.html), [`public/tracks.js`](../../public/tracks.js) | `/` and `/directory` show all published track details, grouped by the first two postal-code characters. Search and filters run in the browser. |
| [`public/map.js`](../../public/map.js), [`public/geo-distance.js`](../../public/geo-distance.js) | `/map` handles map initialization, markers, popups, location, and distance. |
| [`public/track-card.html`](../../public/track-card.html), [`public/track-card.js`](../../public/track-card.js) | Shared track markup and rendering for Directory and Map. The report link opens `/report?track=<UID>`. |
| [`public/firebase.js`](../../public/firebase.js), [`public/track-data.js`](../../public/track-data.js) | Firebase Web SDK configuration and the one-time query for published tracks. On the hosted site Firebase serves the config at `/__/firebase/init.json`. |
| [`public/auth.js`](../../public/auth.js), [`public/track-submission.js`](../../public/track-submission.js), [`public/report.js`](../../public/report.js) | Sign-in, shared Add/Edit form, and track reports. |
| [`public/moderation.js`](../../public/moderation.js), [`public/admin.js`](../../public/admin.js) | Review proposals and reports, and separately manage track edit access. |
| [`firebase.json`](../../firebase.json), [`.firebaserc`](../../.firebaserc) | Hosting routes and headers, emulator ports, Firestore configuration, and the default Firebase project. |

## Firestore model and access

| Collection | Records and access |
| --- | --- |
| `tracks/{trackId}` | Public track data. `UID` equals `trackId`. `PLUSCODE`, `POSTALCODE`, `CITY`, `NAME`, `TYPE`, `ENVIRONMENT`, `SURFACE`, `ORGANISATION`, and `MAIL` are required. `STREET`, `WEB`, `FACEBOOK`, `INSTAGRAM`, `THREADS`, and `WHATSAPP` are optional. Keep postal codes as strings to preserve leading zeroes. |
| `trackOwnership/{trackId}` | One private `ownerUid` per published track. The assigned user, moderators, and administrators may read it. Administrators can grant, transfer, or revoke access. |
| `trackSubmissions/{submissionId}` | Pending `create` or `update` proposal with `submittedBy`, `submittedAt`, `proposedTrack`, and `status`. Proposals omit `UID` inside `proposedTrack`. An update includes `trackId` and requires edit access. The submitter and moderators can read it. |
| `trackReports/{reportId}` | `trackId`, `reason`, `reportedAt`, `status`, and optional `details`. A signed-in account can report a published track. Moderators can read reports and mark them resolved or dismissed. |

Allowed values are `Onroad` or `Offroad` for `TYPE`, `Indoor` or `Outdoor` for
`ENVIRONMENT`, and `Asphalt`, `Carpet`, `Artificial turf`, or `Clay` for `SURFACE`.
Use a full Plus Code for tracks that should appear on the map.

The `moderator: true` and `admin: true` custom claims are independent. Set claims
through a trusted Firebase Admin SDK environment. Refresh the user's token by
signing out and back in after changing claims. Approving a new track creates
the published document and initial ownership and updates the proposal in the
same transaction. The moderation queues use the status and timestamp indexes
in [`firestore.indexes.json`](../../firestore.indexes.json). Access and validation
are enforced by [`firestore.rules`](../../firestore.rules).
[Firebase custom claims](https://firebase.google.com/docs/auth/admin/custom-claims)

## Verification

With port 8080 available, run the Firestore rules suite from the repository root.
It uses a disposable demo project with test fixtures.

```sh
npm run test:rules
```

To leave a running preview available on port 8080, run the same suite on port
18080 with a temporary Firebase configuration.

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

For a local browser check, open Directory and apply and reset a filter. Sign in
with an emulator account and test Add, Edit, and Report. Use accounts with the
appropriate claims to verify approval, report resolution, and the grant or
revocation of track edit access. With a demo key, verify marker popups, location
permission handling, and radius filtering. Try Tab and Enter and a narrow
viewport for the public pages and forms.

## Historical release handoff

The rollout and checks below are historical records. The project and domain match the configured repository baseline, and the live release revision and settings require fresh verification before a deployment. Follow the [production approval and verification requirements](../../AGENTS.md#14-production-infrastructure) before running any production command.

`trackdb-app` is the configured Firebase project and `trackdb.org` is the
public domain. A read-only release check on 28 November 2026 found the following.

- Both `trackdb.org` and `trackdb-app.web.app` serve the Firebase Hosting default
  page. The domain serves the Firebase Web configuration for `trackdb-app`.
- The production Firestore database is Standard edition in `europe-west3`.
  The four application collections were empty before the Firestore rollout.
- `trackdb.org` is an authorized Auth domain. Google sign-in was enabled
  before the authentication rollout.
- The application changes are still in the local working tree. GitHub `main`
  points to `3665021`, and the checkout contains no GitHub Actions workflow file.

The rollout below records the production rules, sign-in configuration, initial
track records, and first live Hosting version.

### Firestore rollout

The previous active rules were backed up under `.firebase/` before deployment.
The [rules](../../firestore.rules) passed all 17 local tests. The command deployed
only Firestore rules and indexes to the existing Standard database.

```sh
firebase deploy --project trackdb-app --only firestore:rules,firestore:indexes --non-interactive
```

The active rules match the local file. A production query without an account
can read `tracks`. The three private collections reject guest reads. Cloud
billing remains disabled. All five composite indexes from
[`firestore.indexes.json`](../../firestore.indexes.json) reached `READY`.
[Firebase Firestore index deployment](https://firebase.google.com/docs/firestore/query-data/indexing)

### Authentication rollout

Email/password and Google are enabled in `trackdb-app`. The change was limited
to the email/password provider. The authorized domains and billing status
were verified afterward. In Firebase Console, the settings are under
**Authentication → Sign-in method** and **Authentication → Settings → Authorized domains**.
The production test covered registration, sign-out, sign-in, and rejection of
an incorrect password. The temporary account was deleted and subsequent sign-in
was denied. The Google Auth handler is reachable. A live Google popup
test through the trackdb UI is part of Hosting release verification.
[Firebase password authentication](https://firebase.google.com/docs/auth/web/password-auth)

The first administrator was assigned `admin: true` after a verified Google
sign-in. Firebase includes the claim in newly issued tokens.
[Firebase custom claims](https://firebase.google.com/docs/auth/admin/custom-claims)

The client uses `trackdb.org` as the Auth domain when served there for
`trackdb-app`. The same-domain Firebase handler and iframe respond on HTTPS.
The Google web OAuth client authorizes `https://trackdb.org/__/auth/handler`.
A browser check verified that Google accepts that URI and displays `trackdb.org`
in the sign-in dialog. The check stopped before account selection.
[Firebase custom redirect domains](https://firebase.google.com/docs/auth/web/google-signin)

### Initial track records

RC-Arena Bünde and Kaiserring are the first production records. Both records
passed an isolated emulator check with the release rules, including the guest
Directory query. Their street and club contact details match the source review.
Both have full Plus Codes and retain their existing document IDs.

After approval, the two `tracks` documents were created in one production batch
with create-only preconditions. A guest query in `trackdb-app` returned exactly
the two reviewed records with matching data.
[Track contact sources](../operations/privacy-review.md#source-check-for-the-initial-track-records) ·
[Firestore batched writes](https://firebase.google.com/docs/firestore/manage-data/transactions#batched-writes)

### Live Hosting release

The first trackdb web release is live at `https://trackdb.org/`. Firebase Hosting
version `90231b192159c0f7` was deployed from this workspace on 28 November 2026.
The release excludes the old `trackdb-mockup.html` prototype through
[`firebase.json`](../../firebase.json). The deployed source revision is still
local and has no matching GitHub commit.

```sh
firebase deploy --project trackdb-app --only hosting --non-interactive
```

The production smoke test covered the Directory and both Firestore records,
search and reset, the Privacy Policy link, the local-preview Map notice,
404s, and the frame protection headers. Email registration, tab persistence,
sign-out, and ordinary-user restrictions passed with a temporary account that
was deleted afterward. The Google popup from the deployed UI displayed
`trackdb.org`. The test stopped before selecting a Google account.

The previous Hosting version, `103bd8661c0d21dd`, remains available in
Firebase Console under **Hosting → Release history** for rollback.
[Firebase Hosting rollback](https://firebase.google.com/docs/hosting/manage-hosting-resources#roll-back-to-a-previous-version-of-your-site)

### Maps and preview channels

The public map went live on 28 November 2026 in Firebase Hosting version
`df4a40aed71b47cb`. Version `90231b192159c0f7` is the preceding version for
rollback. The map initializes Google Maps on `https://trackdb.org` after the
visitor selects **Load map**. Local development still uses the tab's demo key.
The production Chromium check verified no initial Maps request, both Firestore
markers and their full track cards, the close button, location and the radius
filter with a simulated position, and **Unload map**.

For a production Hosting deployment, put the restricted `trackdb-web` browser
key from `trackdb-maps` in `public/maps-production.js` as
`export const mapsApiKey = 'YOUR_RESTRICTED_BROWSER_KEY';`. The module is ignored
by Git and served by Hosting. Visitors can read the deployed browser key, so
keep its website and API restrictions in place.

See the [privacy review](../operations/privacy-review.md) and [cost control review](../operations/cost-control.md)
before deployment. Firebase Hosting preview channels are accessible by URL and
use the project's actual backend. The production map does not load on preview URLs.
[Firebase Hosting preview and release guide](https://firebase.google.com/docs/hosting/test-preview-deploy)
