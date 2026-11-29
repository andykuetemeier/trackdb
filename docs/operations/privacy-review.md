# Privacy review

[Deutsch](privacy-review.de.md)

This historical review preserves release-era observations, controller decisions, and the operating procedure recorded at the time. Verify current practices and provider terms before relying on it for a release. The complete privacy concept remains open.

Phase 5, step 4. Reviewed on 28 November 2026 using the application source,
the local Firebase emulators, and a fresh WebKit browser session. Production
provider settings, logs, and contracts require separate verification.

## Data flows

| Feature | Data and recipients |
| --- | --- |
| Hosting and Directory | Firebase Hosting serves the production site. Directory loads the Firebase Web SDK from `www.gstatic.com` and reads published tracks from Firestore. Search and filters run in the browser. Fonts and templates are served with the site. |
| Public track records | Firestore makes published documents publicly readable. They can include an organisation or individual contact, an email address, a street address, a Plus Code, and external profiles. The Directory shows those details publicly. Website and social links are ordinary links with no embedded widgets. |
| Sign-in | Firebase Authentication handles email and password, password reset, and optional Google sign-in. The Google sign-in popup opens after the user selects it. The original summary named default persistence. The browser sign-in storage section below records the approved session persistence, which is configured in the committed source. Firebase documents that Authentication processes data in the United States. |
| Contributions and reports | Proposals store the submitter's account UID, timestamp, status, and proposed track details. The submitter and moderators can read the proposal. Ownership records link tracks to user UIDs and are visible to the account holder, admins, and moderators. Reports store the track ID, reason, timestamp, status, and optional free text. The report document contains no reporter UID. Moderators can read reports. |
| Maps and location | The live site loads the Google Maps JavaScript API after **Load map** at `https://trackdb.org`. **Unload map** reloads the page without the SDK and clears the current page's choice and position. The developer preview loads immediately with a demo key in tab session storage. Browser geolocation starts after **Show my location**, subject to separate browser permission. The app keeps coordinates in page memory and computes distances and radius matches in the browser. It passes the position or derived bounds to the Google Maps SDK to display the area. Map requests may therefore reveal the area being viewed. The app has no Firestore write for visitor coordinates. |

The local WebKit check observed `www.gstatic.com` on Directory and Add before
sign-in, plus the local Firestore emulator on Directory. Help and Map without a
demo key loaded only from the local Hosting origin. The source review found no
analytics integration or embedded social widgets.

## Retention and deletion requests

The controller accepts account and personal data deletion requests by email.
Trackdb completes the deletion steps it controls within 90 days of receipt, with
earlier action when required. Google documents up to 180 days after deletion is
initiated to remove Firebase Authentication data from its systems. The initial
response deadline under GDPR is normally one month.
There is no fixed retention schedule. Apply necessity-based retention to
accounts, ownership records, proposals, reports, and support emails.

### Manual deletion procedure

1. The controller records when the email arrived and what the requester wants
   erased. Confirm identity if there is reasonable doubt, using only the
   information needed to resolve it. Inform the requester of the action taken
   within one month, or explain any permitted extension within that month.
2. In Firebase Console, select the intended project. In **Authentication →
   Users**, find the account by email and make a temporary note of its UID for
   the Firestore lookup. For an account deletion, check the matching account
   before selecting **Delete account** from its row menu. Keep the UID
   available until the related data has been checked.
3. Open **Firestore Database → Data → Query builder** and check the locations
   below. Use **Add to query** to apply each relevant equality filter. Review
   individual results and any lawful retention requirement before applying a
   change. In the **Panel view**, open a matching document and use its details
   menu for **Delete document**, or edit the specific fields that must change.
4. Check any matching support messages, including attachments and known copies
   in email or WhatsApp if used for the case. Verify the live changes and reply
   by email with what was deleted and anything that must be retained. Retain
   only the minimum record needed to demonstrate how the request was handled.

| Location | What to check |
| --- | --- |
| `trackOwnership` | Filter `ownerUid` by the account UID. Revoke the affected edit grants or transfer them when a replacement owner has separately been authorised. |
| `trackSubmissions` | Filter `submittedBy` by the UID. Also check `proposedTrack.MAIL` and other known details if the request concerns a contact who did not submit the proposal. Review pending and resolved proposals. |
| `tracks` | Filter `MAIL` by the known contact address and check the affected tracks for identifiable details. `tracks.UID` identifies a track. Where the track can remain listed, use a verified club contact and remove only the personal details covered by the request. |
| `trackReports` | Check the known track, approximate date, and any identifying details supplied with the request. The collection has no reporter UID. Only change reports that can be matched to the request. |
| Local exports and working copies | Check for copies containing the same personal data. Account deletion in Firebase leaves these copies and Firestore documents in place. |

Use the [Firebase user management guide](https://firebase.google.com/docs/auth/flutter/manage-users)
and [Firestore console guide](https://firebase.google.com/docs/firestore/using-console)
for the console actions. Deletion removes the account from trackdb's active
workflow. Google documents its separate provider-side deletion timetable.
An isolated emulator check verified Auth account deletion and the separate
Firestore cleanup with synthetic records, including preservation of unrelated
tracks, edit grants, and reports.

## Legal bases and provider terms

| Purpose | Confirmed basis and assessment |
| --- | --- |
| Deliver and secure Directory | Article 6(1)(f) GDPR. The service needs to receive the browser's request and route its response. Google documents use of request IP data to detect abuse. Public browsing requires no trackdb account. Directory searches and filters stay in the browser. Confirm the scope and necessity of any logs retained for security. |
| Manage accounts, edit access, proposals and reports | Article 6(1)(f) GDPR. The interests are attributing proposals to contributors, restricting edits to authorised users, and maintaining accurate track records. An account identifier supports access control and review. The account, proposals and reports stay behind access rules. Reports omit the reporter UID. Assess the need for each item of data and continue to keep account identifiers out of published track documents. |
| Respond to support messages | Article 6(1)(f) GDPR. The sender expects a response. Use contact details and message content for that enquiry and follow the retention policy. |
| Handle statutory privacy requests | Article 6(1)(c) GDPR to the extent required by law. Use identification information only as needed for the request. |
| Publish public club contacts | The initial records provide addresses for the clubs rather than named individuals. Check whether a contact identifies a natural person before classifying it as organisational information. Assess the legal basis and transparency requirements separately for any future publication of personal contact data. |

The controller confirmed the legal bases for these purposes on 28 November 2026.
The privacy notice explains the interests and states the right to object separately.

### Browser sign-in storage

The controller approved `browserSessionPersistence`. The contributor remains
signed in while navigating between trackdb pages in the same tab. Closing that
tab clears the stored session. An independent tab requires its own sign-in.
Firebase Auth falls back to in-memory state if the browser blocks session
storage. The current contribution workflows require sign-in during use. They
provide no separate request to keep the account signed in between visits.
The storage duration is limited to that use under the Section 25 TDDDG review.
A local Chromium check verified same-tab navigation and reloads, isolation of an
independent tab, sign-out after closing the tab, and the in-memory fallback.
WebKit checks passed for email/password and simulated Google sign-in.
[Firebase Auth state persistence](https://firebase.google.com/docs/auth/web/auth-state-persistence) ·
[Section 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html)

## Production providers and integrations

The production Firestore region `europe-west3` was verified in the release
check. Google documents US processing for Firebase Authentication and global
infrastructure for Firebase Hosting. Google lists Firestore and Authentication
under Google Cloud terms. It lists Hosting under the Google APIs Terms of
Service and the Firebase Data Processing and Security Terms. The published
processing terms describe the EU–US Data Privacy Framework for covered
transfers to certified Google entities and standard contractual clauses where
applicable. The standard Google Cloud agreement incorporates the Cloud Data
Processing Addendum. Firebase documents that acceptance of its terms applies
to the Google account and is handled in the Console. The project API does not
report an account's acceptance history. This review uses the standard online
terms. A separately signed agreement can change which terms apply.
[Firebase service terms](https://firebase.google.com/terms) ·
[Firebase terms acceptance FAQ](https://firebase.google.com/support/faq/) ·
[Google Cloud agreement](https://cloud.google.com/terms) ·
[Google Cloud transfer safeguards](https://cloud.google.com/terms/alternative-transfer-solution)

The read-only project check on 28 November 2026 found a linked Google Analytics
property. The trackdb release candidate contains no Analytics SDK import or
tracking calls. Cloud Logging listed no Hosting `webrequests` log, and the
project owner saw no indication of an active export in Firebase Console under
**Project settings → Integrations → Cloud Logging**. Together, these observations
indicate that the optional export is inactive. Google's own Hosting IP data
retention is a separate service practice.
[Hosting request logging](https://firebase.google.com/docs/hosting/web-request-logs-and-metrics)

The privacy notice identifies Gmail and WhatsApp as providers for inbound
messages initiated by the visitor. Review the terms for the accounts used for
support separately from the Firebase project agreement.
[Google Privacy Policy](https://policies.google.com/privacy) ·
[WhatsApp Privacy Policy for the European Region](https://www.whatsapp.com/legal/privacy-policy-eea)

## Source check for the initial track records

- **RC-Arena Bünde**. The club's site confirms the track address at
  Mühlenfeldstraße 136, 32257 Bünde, and lists `vorstand@rc-team.net` as a club
  contact. Both match the local record. [Club contact page](https://rc-team.net/kontakt/)
- **Kaiserring**. The organiser's event listing confirms RC Freunde Vennebeck
  e.V., 32457 Porta Westfalica, the Lohstraße and Geschwister-Scholl-Straße
  intersection, and the club's Facebook page. Andy Kütemeier confirmed that he
  holds representation authority for the club and that `rcfv@web.de` is the
  correct contact. The local record now uses `Lohstr./Geschwister-Scholl-Str.`
  as he specified. [Organiser's event listing](https://rccar-online.de/veranstaltung/4299/pfingsten-am-kaiserring-rc-freunde-vennebeck-ev)

The verified Bünde email address is presented as a club role mailbox. The
Kaiserring email and exact street wording were confirmed by a club representative.

## Privacy notice for the first release

The [privacy notice](../../public/privacy.html) is prepared for the first release
with Directory, contributor accounts, moderation, and the local developer map.
The draft label was removed in the local release candidate. Match the notice to
the actual sign-in providers and deployment features during release checks.

Assess Article 14 if third-party sources are used for future personal track
contact details.

The live map includes a [map-specific notice](../../public/privacy.html#map-privacy)
and [public terms of use](../../public/map.html#map-terms). The notice describes
consent for loading Maps under Article 6(1)(a) GDPR and Section 25(1) TDDDG where
consent is required for device storage or access. The optional location action
uses separate browser permission. A live Chromium test verified that Maps
requests start after **Load map**, **Unload map** returns to the unloaded state,
and location controls activate after **Show my location** with a simulated position.

## Official sources

- [GDPR, including Articles 5, 6, 12–14, 15–22, 28, and 44–49](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [EDPB guidelines on legitimate interest, version 2](https://www.edpb.europa.eu/system/files/2026-11/edpb_guidelines_202401_legitimateinterest_v2_en.pdf)
- [European Commission guidance on data about legal persons](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/application-gdpr_en)
- [Section 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html)
- [Firebase privacy and processing locations](https://firebase.google.com/support/privacy)
- [Firebase terms by service](https://firebase.google.com/terms)
- [Firebase Data Processing and Security Terms](https://firebase.google.com/terms/data-processing-terms/)
- [Google Cloud Data Processing Addendum](https://cloud.google.com/terms/data-processing-addendum)
- [Google LLC Data Privacy Framework listing](https://www.dataprivacyframework.gov/participant/5780-1)
- [Firebase Authentication state persistence](https://firebase.google.com/docs/auth/web/auth-state-persistence)
- [Google Maps JavaScript API policies](https://developers.google.com/maps/documentation/javascript/policies)
- [Google Maps Platform EEA Terms of Service](https://cloud.google.com/terms/maps-platform/eea)
