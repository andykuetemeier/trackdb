# Cost control

[Deutsch](cost-control.de.md)

This historical cost review records the observations, plan limits, and prices available to the reviewer at the time. Verify current billing, quotas, and prices before relying on them for a release.

Phase 5, step 6. Checked on 28 November 2026. A read-only Cloud Billing API
request returned `billingEnabled: false` for the Firebase project `trackdb-app`.
The Maps demo key's project, usage, and quotas were outside this check.

## Firebase limits

| Service | No-cost quota relevant to trackdb | Where to monitor |
| --- | --- | --- |
| Cloud Firestore | One free database per project. 50,000 document reads, 20,000 writes, and 20,000 deletes per day. 1 GiB stored and 10 GiB outbound transfer per month. | Firebase Console → Firestore Database → Usage |
| Firebase Hosting | 10 GB of stored content and 10 GB of transfer per month. On Spark, reaching the transfer allowance can suspend Hosting until the next month after a short grace period. | Firebase Console → Hosting → Usage |
| Firebase Authentication | Email/password and Google sign-in use different limits from SMS or the optional Identity Platform upgrade. Spark allows 150 password reset emails per day. | Firebase Console → Authentication and project Usage and billing |

The free allowances and the plan are separate. Linking a Cloud Billing account
automatically upgrades a Firebase project to Blaze. An alerts-only budget sends
notifications. Charges can continue after an alert.

## What drives usage

Directory and the Map preview each make one one-time query for all published
tracks per load. Firestore counts reads per returned document, with a minimum of
one read for an empty query. A visitor opening both pages with 100 published
tracks uses about 200 document reads. Search, filters, marker popups, and radius
changes reuse the records already loaded on the respective page. This was
checked against the local emulator with two published tracks and a simulated
Maps API.

| Published tracks | Document reads per full list load | Full list loads per day at 50,000 reads |
| ---: | ---: | ---: |
| 2 | 2 | 25,000 |
| 50 | 50 | 1,000 |
| 100 | 100 | 500 |
| 500 | 500 | 100 |

These loads are examples with the full read allowance assigned to list queries.
They exclude other clients and workflows, retries, and reads performed by
Security Rules. Moderation loads up to 20 proposals and 20 reports per refresh,
plus distinct referenced tracks. Administration loads track pages of 25. Add,
Edit, and Report incur document writes when a form is saved. Moderation approvals
can write multiple documents in one transaction.

## Google Maps

The separate Google Cloud project `trackdb-maps` (Trackdb Maps) is linked to an
active Cloud Billing account. Billing is enabled for `trackdb-maps` and remains
disabled for the Firebase project `trackdb-app`.

The Maps JavaScript API is enabled in `trackdb-maps`. The `trackdb-web`
browser key is restricted to `https://trackdb.org/*` and the Maps JavaScript API.

The public site initializes Google Maps after the visitor selects **Load map**.
Google's Maps Demo Key is intended for testing and prototyping, uses separate
demo quotas, and requires no billing. A standard API key can incur usage charges
even on localhost.
Creating the 2D map uses the Dynamic Maps SKU. Standard global pricing includes
10,000 no-cost loads per month, followed by USD 7 per 1,000 additional loads in
the first paid tier. The Maps JavaScript API requires billing to be enabled on
its project. Browser geolocation and the radius calculation use no separate
Google Geolocation or Routes API call in this implementation.

The project-wide daily **Map loads** quota is set to 300 in `trackdb-maps` and
resets at midnight Pacific time. When the limit is reached, new map loads are
rejected until it resets. At 300 per day, up to 9,300 loads are allowed in a
31-day month, below the current Dynamic Maps free usage cap of 10,000. The
unused **3D Map loads** and **Maps Grounding Widget** daily quotas are set to zero.
No other project currently has active billing on the same account. Google
aggregates usage across projects on the account, so review the allowance if
that changes. These are usage quotas. Cloud Billing budget alerts do not cap spending.

## Official sources

- [Firestore free quotas](https://firebase.google.com/docs/firestore/quotas) and
  [Firestore billing](https://firebase.google.com/docs/firestore/pricing)
- [Firebase Hosting usage and quotas](https://firebase.google.com/docs/hosting/usage-quotas-pricing)
- [Firebase Authentication limits](https://firebase.google.com/docs/auth/limits)
- [Firebase pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) and
  [Cloud Billing budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets)
- [Maps Demo Key](https://developers.google.com/maps/documentation/javascript/demo-key),
  [Maps usage and billing](https://developers.google.com/maps/documentation/javascript/usage-and-billing),
  [Maps pricing](https://developers.google.com/maps/billing-and-pricing/pricing),
  [Maps cost management](https://developers.google.com/maps/billing-and-pricing/manage-costs), and
  [API key restrictions](https://developers.google.com/maps/api-security-best-practices)
