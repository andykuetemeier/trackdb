# trackdb

[Deutsch](README.de.md)

A community-maintained directory of RC race tracks with an interactive map
and a search for tracks near you.

## Project documentation

See the [documentation index](docs/README.md), [contribution guide](CONTRIBUTING.md),
and [repository agent instructions](AGENTS.md). The [decision register](docs/decisions/decision-register.md)
records approved project decisions.

## Technical guide

The [technical guide](docs/development/technical-guide.md) covers the Firebase emulators,
the local Maps preview, the Firestore model, tests, and release preparation.

## Historical verification notes

These results describe the earlier repository checks. See the technical guide for
the historical rollout and the steps for repeating local checks.

### Security checks

- The Firestore Emulator test suite checks public reads, ownership, moderation,
  administrator permissions, and validation of submissions and reports.
- Firebase Hosting sends `Content-Security-Policy: frame-ancestors 'none'` and
  `X-Frame-Options: DENY` on application pages. The reserved Firebase Auth path
  is outside this rule.
- The local security check passed all 17 Firestore rules tests. Both email and
  Google sign-in passed in WebKit using the Auth Emulator. `npm audit` reported
  no known vulnerabilities.

### Loading performance

The map starts the Firestore track query alongside Google Maps initialization.
The basemap can appear while the tracks are loading. Radius filtering reuses the
loaded tracks.

In a local WebKit comparison with two Firestore records and a simulated one-second
Google Maps delay, median marker readiness improved from 1.97 s to 1.09 s over
three runs per version. Each successful map load made one Firestore query.
Directory preloading was tested and removed after it failed to improve directory
readiness in the local comparison.

### Privacy review

The [privacy review](docs/operations/privacy-review.md) records release-era data flows, local
browser observations, and the decisions pending before public release.

### Accessibility checks

- The first Tab reveals **Skip to main content**. Enter moves focus past the
  shared navigation. This was verified at 320 CSS pixels on all nine pages.
  [W3C skip-link technique](https://www.w3.org/WAI/WCAG22/Techniques/general/G1)
- Status regions stay available when empty, and changing a Directory filter
  updates the result count without moving focus. Signing in moves focus from
  the sign-in form to the account summary. Signing out returns it to the email
  field. [W3C status-message technique](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22)
- The local Chromium audit reported no axe-core violations on the nine pages
  tested, the signed-in Add form, or the simulated map with an open track
  popup. At 320 CSS pixels these views had no horizontal page overflow. Keyboard
  checks also covered search and reset, required-field validation, and opening
  a track article from a map marker. WebKit checks covered authentication,
  Directory, and map radius controls. Screen reader speech and the live Google
  Maps controls remain to be tested.

Changed files for this step include
[`public/styles.css`](public/styles.css),
[`public/404.html`](public/404.html), [`public/index.html`](public/index.html),
[`public/map.html`](public/map.html), [`public/help.html`](public/help.html),
[`public/add.html`](public/add.html), [`public/edit.html`](public/edit.html),
[`public/report.html`](public/report.html),
[`public/moderation.html`](public/moderation.html),
[`public/admin.html`](public/admin.html), [`public/auth.js`](public/auth.js),
[`public/tracks.js`](public/tracks.js), [`public/map.js`](public/map.js),
[`public/report.js`](public/report.js),
[`public/track-submission.js`](public/track-submission.js),
[`public/moderation.js`](public/moderation.js), and
[`public/admin.js`](public/admin.js).

### Cost control

The [cost review](docs/operations/cost-control.md) records the Firebase billing
status observed during the earlier review, usage limits, and how Directory and Map consume their quotas.

## Licensing

See the [licensing policy](docs/product/licensing.md) and [license files](LICENSES/README.md).

| Project material | License |
| --- | --- |
| Application source code | [GNU AGPL v3.0 only](LICENSE) (`AGPL-3.0-only`) |
| Racing track database (track data cleared for publication) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Documentation and standalone editorial texts | CC BY-SA 4.0 |
| Original graphics and icons | CC BY-NC-SA 4.0 |
| IBM Plex Sans | [SIL Open Font License 1.1](public/fonts/ibm-plex-sans-OFL.txt) |
| [Open Location Code](https://github.com/google/open-location-code/tree/83986da0156bbf51fba33d0327d8ca4b7f955c89/js) | [Apache License 2.0](public/vendor/open-location-code-LICENSE.txt) |
| Project name and logo | All rights reserved |
