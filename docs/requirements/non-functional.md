# Non-functional requirements

[Deutsch](non-functional.de.md)

Accepted · 30 November 2026 · Authoritative English version

Each imperative states an approved requirement. “Should”, “prefer” and “target” preserve qualified goals. Implementation, paid services and production releases require separate approval. Detailed acceptance values and measurement conditions remain those in the approved source sections referenced by the traceability matrix pending explicit revision.

The Phase 8 review package is in the project’s Google Drive folder `Projects/trackdb.org/trackdb-phase-8-review/`. Consult `traceability.csv` for source sections, detailed criteria and their requirement IDs. `relocation-register.csv` records the proposed destinations for 212 details, and `consolidation-report.md` explains the mapping and its limitations. The package requires access to the project’s Drive.

## 8.1 Performance

- **NFR-C01-01** At p75, LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1.
- **NFR-C01-02** At p75, show the initial directory within 2 s and updated search results or track details within 1 s.
- **NFR-C01-03** At p75, show the map with its track markers within 3 s.
- **NFR-C01-04** Avoid redundant reads and writes. Reuse current results without omitting matching tracks.
- **NFR-C01-05** Load resources and external services on demand, minimize bytes transferred and keep the interface responsive during long operations.
- **NFR-C01-06** Reuse cached resources only while they meet their freshness requirements.
- **NFR-C01-07** Optimization must preserve all matching search results and their correctness.

Measure at p75 on a mid-range smartphone, current supported browser, cold cache, representative stage data, 10 Mbit/s down, 2 Mbit/s up and 100 ms latency.

## 8.2 Scalability

- **NFR-C02-01** Add countries without redesigning the data model. Query only relevant geographic records and preserve complete results as the dataset grows.
- **NFR-C02-02** Meet performance targets initially at 1,000 tracks, 10,000 accounts, 1,000 daily and 100 concurrent users. Support growth by a factor of 100 across these measures without fundamental redesign.
- **NFR-C02-03** Verify peak and concurrent load at approved capacity levels, including data integrity, provider quotas and cost limits.
- **NFR-C02-04** Process large result sets progressively without a fixed cap that drops eligible tracks.

## 8.3 Availability

- **NFR-C03-01** Target at least 99.9% monthly availability of public core functions. Monitor automatically and count planned and unplanned downtime.
- **NFR-C03-02** Keep the public directory usable when Maps or sign-in fails, and indicate which dependent functions are unavailable.
- **NFR-C03-03** Minimize deployment interruptions. Announce planned downtime preferably 24 hours ahead, permit urgent security updates and support rollback.

## 8.4 Reliability

- **NFR-C04-01** Isolate component failures, give actionable errors and preserve unaffected functions. Acceptance tests must produce no unhandled application-wide failures.
- **NFR-C04-02** Achieve at least 99.9% successful valid reads and writes respectively per month. Exclude legitimate rejections. Lose no acknowledged changes in normal operation.
- **NFR-C04-03** Resume after interruption with a valid session, safely resolve partial operations and prevent retry duplicates.
- **NFR-C04-04** Bound retries after network interruptions and make repeated requests safe against duplicate writes.
- **NFR-C04-05** Apply related writes atomically where consistency requires it and report success only after confirmation.

## 8.5 Security

- **NFR-C05-01** Verify applicable OWASP ASVS Level 2 controls, defense in depth, least privilege and deny-by-default access.
- **NFR-C05-02** Use approved authentication, protect passwords, resist automated login and require verified email for protected contributions.
- **NFR-C05-03** Require MFA for moderation and administration and reauthentication for sensitive actions. Recovery must preserve safeguards, including loss of all administrative access.
- **NFR-C05-04** Enforce each protected operation at the trusted backend. Test global roles, per-track permissions, revocation and unauthorized privilege changes and audit sensitive grants.
- **NFR-C05-05** Protect session tokens in storage and transit, reject invalid or revoked tokens and support secure sign-out.
- **NFR-C05-06** Use HTTPS with TLS 1.2 or newer, prefer TLS 1.3, protect stored data and restrict, rotate and revoke credentials according to their purpose.
- **NFR-C05-07** Validate untrusted inputs at trust boundaries. Enforce browser and content protections and keep confidential data out of errors.
- **NFR-C05-08** Limit abusive automation and its costs while permitting legitimate use and licensed reuse. Record security-relevant events.
- **NFR-C05-09** Use traceable, reviewed dependencies and protect release integrity. Isolate development and test from production credentials.
- **NFR-C05-10** Provide confidential reporting, prioritize vulnerabilities by severity and actual risk and document mitigation deadlines and approved exceptions.
- **NFR-C05-11** Test allowed and denied backend operations and recheck material changes. Block releases with known high or critical vulnerabilities lacking effective mitigation.
- **NFR-C05-12** Require email verification before an account can use protected contribution features.
- **NFR-C05-13** Where technically supported, ordinary accounts should be offered optional MFA.
- **NFR-C05-14** Document and protect a recovery path for loss of all administrative access.
- **NFR-C05-15** Keep global roles distinct from track-specific grants. Revocation must affect subsequent operations and sensitive changes must be traceable.
- **NFR-C05-16** Keep privileged credentials out of public artifacts. Restrict public API keys to their intended use and support rotation and revocation.
- **NFR-C05-17** Enforce a restrictive Content Security Policy and explicitly limit cross-origin access.
- **NFR-C05-18** Separate development, test and production access and prevent unauthorized changes to the deployment chain.

## 8.6 Privacy

- **NFR-C06-01** For each processing purpose, document the legal basis and minimize data by design and by default.
- **NFR-C06-02** Explain processing before collection. Obtain, record and honor consent wherever required, including withdrawal and non-essential local storage.
- **NFR-C06-03** Require explicit action and permission for precise location. Provide a manual alternative and prevent continuous tracking.
- **NFR-C06-04** Support applicable data subject rights, verify request authority and record timely completion.
- **NFR-C06-05** Define retention by purpose, test deletion and prevent restoration from silently reviving deleted personal data.
- **NFR-C06-06** Review external processors, contractual safeguards and international transfers before activation and after material changes. Prohibit sale of personal data.
- **NFR-C06-07** Detect, assess and document privacy incidents and meet applicable notification deadlines.
- **NFR-C06-08** Maintain a record of flows and risks, review material changes and minimize personal data in testing and logs.
- **NFR-C06-09** For future GA4 statistics, use Basic Consent Mode and load Analytics only after explicit opt-in. Refusal and withdrawal must preserve functionality.
- **NFR-C06-10** Exclude Ads, Signals, personalized advertising and remarketing. Never transmit direct identifiers or precise locations to GA4 and minimize analytics retention.
- **NFR-C06-11** Exclude location-based advertising, cross-site or cross-device ad tracking and fingerprinting for tracking or profiling.
- **NFR-C06-12** Use synthetic or effectively anonymized data by default in test environments. Keep logs limited to their operational purpose.

## 8.7 Data integrity

- **NFR-C07-01** Validate writes against the authoritative schema, field constraints and stable identifiers. Protect system-managed fields.
- **NFR-C07-02** Preserve references and uniqueness during changes, deletion and duplicate resolution while allowing distinct tracks at one site.
- **NFR-C07-03** Validate coordinates, country and geographic relationships before publishing or importing tracks.
- **NFR-C07-04** Retain provenance, revision history and moderation accountability so an authorized reviewer can reconstruct relevant changes.
- **NFR-C07-05** Verify migrations and integrity constraints on representative data, detect violations and recover a consistent state.
- **NFR-C07-06** Require human confirmation to merge duplicates. Preserve data, relationships, traceability and the reference to the surviving track.
- **NFR-C07-07** Use WGS 84 (EPSG:4326), at least six decimal places for coordinate resolution, and ISO 3166-1 alpha-2 country codes.
- **NFR-C07-08** Distinguish unknown and unverified information, allow corrections and never infer closure solely from record age.
- **NFR-C07-09** Record restored attribute values as a new revision, protect history against tampering and allow legally required erasure or anonymization.

## 8.8 Usability

- **NFR-C08-01** Keep navigation, orientation and track information understandable across list, map and detail views.
- **NFR-C08-02** Show active search criteria, matching results and an actionable empty state. Allow filters to be reset.
- **NFR-C08-03** Label inputs, show progress and outcomes, explain corrections and protect users from accidental destructive actions.
- **NFR-C08-04** Support mobile and desktop tasks with contextual help. Moderators must be able to compare changes and distinguish sensitive actions.
- **NFR-C08-05** Evaluate representative tasks against approved completion targets, including at least 95% unassisted public tasks and 90% contribution tasks.

## 8.9 Accessibility

- **NFR-C09-01** Meet WCAG 2.2 AA across supported workflows with semantic structure, names and meaningful reading order.
- **NFR-C09-02** Preserve content and controls under zoom and reflow. Verify contrast, non-color cues and accessible pointer targets.
- **NFR-C09-03** Complete core workflows by keyboard and screen reader with visible, predictable focus and announced state changes.
- **NFR-C09-04** Provide understandable language, accessible authentication and alternatives to unnecessary cognitive demands.
- **NFR-C09-05** Expose track and geographic information through an accessible alternative to the map, including when an external component is inaccessible.
- **NFR-C09-06** Verify complete tasks with manual assistive-technology checks alongside automation and document outstanding barriers.
- **NFR-C09-07** Consider applicable EN 301 549 provisions and ISO 9241-171 guidance in acceptance. Pursue feasible AAA improvements beyond mandatory WCAG AA.
- **NFR-C09-08** Provide non-color indicators and verify at least 4.5:1 contrast for normal text and 3:1 for large text and relevant controls where applicable.

## 8.10 Design consistency

- **NFR-C10-01** Use Material Design 3 components, color roles and type scales consistently across supported themes and views.
- **NFR-C10-02** Apply consistent layout, spacing, shape, icons and motion across viewport sizes, respecting accessibility preferences.
- **NFR-C10-03** Make component states recognizable and use approved branding and consistent terms in both languages.
- **NFR-C10-04** Document shared patterns and verify representative screens, states and themes against the design guidelines.
- **NFR-C10-05** Support light, dark and system themes, allow manual override and retain the current task when switching.

## 8.11 Compatibility

- **NFR-C11-01** Publish and verify the approved rolling browser matrix across supported engines, including Firefox ESR.
- **NFR-C11-02** Keep core functions usable on supported operating systems, screen sizes, input types and zoom levels.
- **NFR-C11-03** Degrade gracefully when optional APIs, storage, third-party services or a stable network are unavailable.
- **NFR-C11-04** Check existing data, links and representative workflows after browser or application changes.
- **NFR-C11-05** Verify Chrome, Edge, Firefox, Safari, Samsung Internet, Opera and Brave under the approved version policy, plus all supported Firefox ESR releases.

## 8.12 Internationalization

- **NFR-C12-01** Support complete English and German interfaces, with English authoritative. Keep translatable resources separate and support adding languages.
- **NFR-C12-02** Honor explicit language choices, retain preferences and provide a defined fallback when translations are missing.
- **NFR-C12-03** Format dates, times, numbers and units for the selected locale while preserving unambiguous underlying values.
- **NFR-C12-04** Support country-specific address structures, Unicode names, changing text lengths and relevant writing directions.
- **NFR-C12-05** Use language-neutral identifiers and data values, and predictable locale-aware search and sorting.
- **NFR-C12-06** Keep translations in sync and verify both languages, including fallback, third-party content boundaries and regional formats.

## 8.13 Interoperability

- **NFR-C13-01** Document and version approved exchange interfaces, including compatibility, validation and failure behavior. Public APIs require separate scope approval.
- **NFR-C13-02** Use documented machine-readable formats, stable identifiers and explicit geographic coordinate conventions.
- **NFR-C13-03** Validate imports and support complete authorized exports with documented field meanings, encoding and applicable licenses.
- **NFR-C13-04** Isolate provider-specific processing, trace provenance and attribution and reconcile repeated or conflicting updates safely.
- **NFR-C13-05** Enforce permission boundaries for integrations, isolate provider failures and document replacement constraints.
- **NFR-C13-06** Verify representative exchanges, including malformed inputs, round trips, failures and unauthorized access.

## 8.14 Maintainability

- **NFR-C14-01** Keep components cohesive and interfaces explicit so common changes can be made and reviewed locally.
- **NFR-C14-02** Record required dependencies and environment configuration and verify reproducible installation without embedded secrets.
- **NFR-C14-03** Trace each release and material change to version control, review and owner decisions. Record significant architectural choices in ADRs.
- **NFR-C14-04** Keep development and operating instructions sufficient for another contributor to reproduce, test and maintain the application.
- **NFR-C14-05** Track material technical debt and verify fixes and migrations against known regressions and existing data.
- **NFR-C14-06** Preserve decisions, ownership and verification evidence outside individual chats so maintenance can resume after a handover.

## 8.15 Testability

- **NFR-C15-01** Give each binding requirement a reproducible verification method, expected outcome and risk-based scope.
- **NFR-C15-02** Test business rules, service boundaries and end-to-end core tasks at the appropriate level. Repeat regression checks after relevant changes.
- **NFR-C15-03** Exercise permission grants and denials, privacy defaults, consent and revocation using isolated test identities.
- **NFR-C15-04** Reproduce representative load, partial failure and recovery scenarios and evaluate them against agreed targets.
- **NFR-C15-05** Verify representative accessible, bilingual workflows across supported devices and external interface boundaries.
- **NFR-C15-06** Run repeatable tests in isolated environments with controlled dependencies and synthetic or appropriately anonymized data.
- **NFR-C15-07** Link requirements, test results, exceptions and release decisions. Record untested scenarios explicitly and block release on unmet mandatory gates.

## 8.16 Portability

- **NFR-C16-01** Keep the web interface and business logic portable by isolating provider dependencies and documenting unavoidable coupling.
- **NFR-C16-02** Support authorized migration of track, account and geographic data with stable identities, permissions, provenance and documented export limits.
- **NFR-C16-03** Enable rebuilding the application and transferring hosting, DNS, repository and documentation from independently accessible records.
- **NFR-C16-04** Maintain and test a proportionate exit plan covering provider restrictions, migration verification and rollback.

## 8.17 Observability

- **NFR-C17-01** Capture diagnostic and audit events sufficient to trace failures and privileged changes. Minimize personal data and exclude secrets.
- **NFR-C17-02** Measure public availability, performance and valid operation success against their targets and track consumed error budgets.
- **NFR-C17-03** Monitor infrastructure, dependencies, provider failures, quotas and cost exposure at a scale proportionate to operation.
- **NFR-C17-04** Keep service diagnostics independent of optional analytics consent. Review privacy and costs before enabling tracing or real-user monitoring.
- **NFR-C17-05** Route actionable alerts by severity and document incidents, user impact, corrective actions and required communication.
- **NFR-C17-06** Restrict telemetry access and retention and test that monitoring and alert delivery work during representative failures.

## 8.18 Disaster recovery

- **NFR-C18-01** Prioritize recoverable assets by user impact and document credible failure scenarios, responsibility and dependencies.
- **NFR-C18-02** Recover track data within 4 h with a maximum 24 h recovery point, public UI within 2 h at the last approved release, and accounts and roles within 8 h with a 24 h recovery point. Apply the approved recovery table to other assets.
- **NFR-C18-03** Keep independent, protected backups on schedules meeting each recovery point. Track failures and retention. Paid recovery features require owner approval.
- **NFR-C18-04** Restore accounts, administrative access, repository, deployment, DNS and documentation without unapproved changes to identities, rights or configuration.
- **NFR-C18-05** Protect backup confidentiality and integrity, constrain restore privileges and honor deletion obligations after recovery.
- **NFR-C18-06** Test restoration in isolation against time, recovery point, data integrity and permissions. Document results and communicate material incidents.

## 8.19 Cost efficiency

- **NFR-C19-01** Prefer free tiers and target €0 additional infrastructure cost. Document existing costs separately. Obtain explicit owner approval before new expenses or billing changes.
- **NFR-C19-02** Before changing Firebase plans, verify current quotas, billing exposure, alternatives and the owner's approval.
- **NFR-C19-03** Estimate cost per directory and map workflow. Limit reads to relevant areas, reuse current data and initialize paid map resources only on demand.
- **NFR-C19-04** Estimate authentication, compute, storage, monitoring, backup, analytics, integration and testing costs before enabling or expanding services.
- **NFR-C19-05** Monitor billing and quotas, distinguish alerts from enforceable limits, and degrade safely under abuse or quota exhaustion.
- **NFR-C19-06** Review usage, per-unit and total cost against actual demand and model growth before approving increased capacity.
- **NFR-C19-07** Keep monetization a separate product decision and demonstrate that paid services and actual spending were approved.
- **NFR-C19-08** Record an unresolved funding conflict if a binding quality target cannot be met within budget. The owner decides any funding or scope change.

## 8.20 Sustainability

- **NFR-C20-01** Develop and operate the application efficiently in its use of resources.
- **NFR-C20-02** Avoid unnecessary computation, data transfers and storage use.
- **NFR-C20-03** The application should support long-term use of existing devices within approved compatibility and security requirements.
- **NFR-C20-04** Consider environmental impacts in material architecture and infrastructure decisions where reliable information is available.
- **NFR-C20-05** Public sustainability claims must be traceable and supported by evidence.

## 8.21 Legal compliance

- **NFR-C21-01** trackdb must comply with applicable laws.
- **NFR-C21-02** Legally required provider details, privacy notices and other mandatory information must be easy to access.
- **NFR-C21-03** Processing of personal data must comply with approved privacy requirements and applicable data protection law.
- **NFR-C21-04** Comply with the approved project licensing terms.
- **NFR-C21-05** Respect third-party rights, particularly copyright, trademark rights and database rights.
- **NFR-C21-06** Use external services, software components and data sources only under their applicable licenses and terms.
- **NFR-C21-07** Provide appropriate reporting and handling procedures for illegal content and rights infringements in accordance with legal obligations.
- **NFR-C21-08** Meet statutory accessibility obligations independently of additional approved accessibility requirements.
- **NFR-C21-09** Review additional legal requirements before geographic expansion or material functional changes.
- **NFR-C21-10** Account for relevant changes in the law and document the resulting adjustments so they can be traced.

Reference framework: GDPR, BDSG, TDDDG, DDG, DSA, UrhG, BFSG/BFSGV and EAA. Assess applicability based on functionality, operating model and countries served. Application source code: AGPL-3.0-only. Database, documentation, editorial content and original graphics/icons: CC BY-NC-SA 4.0. Project name and logo: all rights reserved. Notices, terms, moderation procedures and licensing notices belong in their respective operational documents. No formal compliance certification or separate compliance organization is required.
