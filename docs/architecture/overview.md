# System architecture

[Deutsch](overview.de.md)

| Status | Version | Last updated | Language |
| --- | --- | --- | --- |
| Accepted | 1.0 | 2026-11-30 | English (en), authoritative |

Phase 9 covers the RC track directory as the core of a small open-source project maintained by one person. Evolve the existing application, justify additional dependencies and infrastructure, and defer future features until needed. The [functional requirements](../requirements/functional.md) and [non-functional requirements](../requirements/non-functional.md) govern delivery. This document records the approved target architecture. See the [technical guide](../development/technical-guide.md) for the committed implementation.

## System at a glance

Firebase Hosting serves the client-side web application. The browser uses the Firebase SDK for authentication and permitted Firestore operations. Firestore Security Rules enforce database access, while trusted server-side operations can use Cloud Functions where needed. Google Maps renders the map when opened. GA4 is planned and depends on the approved opt-in safeguards. See the [architecture decision records](../decisions/README.md#architecture-decisions).

## Accepted decisions

The identifiers below preserve the decisions approved in “06 · System Architecture”, §§ 9.1–9.10. Section 9.0 defines the scope above. Section 9.11 authorizes consolidation.

### 9.1 Architectural principles

| ID | Decision |
| --- | --- |
| `AP-01` | Prefer the simplest suitable technical solution. |
| `AP-02` | Evolve the existing architecture and replace components only when there is a justified need. |
| `AP-03` | Keep development, operation and maintenance feasible for one person. |
| `AP-04` | Prefer managed services to self-hosted infrastructure. |
| `AP-05` | Separate responsibilities within the application and introduce abstractions only when needed. |
| `AP-06` | Consider and minimize development, operating and maintenance costs. |
| `AP-07` | Support growth as demand warrants and defer implementation of future requirements. |
| `AP-08` | Prefer open standards and established technologies. |
| `AP-09` | Integrate security and privacy into the architecture from the start. |
| `AP-10` | Keep technical and organizational effort proportionate to actual benefit. |

### 9.2 System architecture and technology stack

| ID | Decision |
| --- | --- |
| `SA-01` | Keep Firebase as the central application infrastructure. |
| `SA-02` | Base the frontend on native web technologies. |
| `SA-03` | Defer additional frontend frameworks and build systems. |
| `SA-04` | Use the Firebase SDK for direct access to Firebase services where it is safe to do so. |
| `SA-05` | Use Cloud Functions for Firebase only for operations that require trusted server-side processing. |
| `SA-06` | Defer a general-purpose REST or GraphQL API. |
| `SA-07` | Use the managed application architecture without self-hosted servers, containers or microservices. |
| `SA-08` | Add external services as needed. |

### 9.3 Frontend architecture

| ID | Decision |
| --- | --- |
| `FE-01` | Use HTML for semantic structure. |
| `FE-02` | Use CSS for visual styling, layout and responsive presentation. |
| `FE-03` | Use JavaScript ES modules for application logic and interaction. |
| `FE-04` | Separate presentation, application logic and data access along their responsibilities. |
| `FE-05` | Implement recurring interface elements as reusable components. |
| `FE-06` | Use Google Material Design 3 as the binding interface design system. |
| `FE-07` | Design and develop mobile first. |
| `FE-08` | Load resources that are not immediately needed on demand. |
| `FE-09` | Defer additional UI frameworks, routing libraries and state management frameworks. |

### 9.4 Backend and database architecture

| ID | Decision |
| --- | --- |
| `DB-01` | Use Cloud Firestore as the central persistent database. |
| `DB-02` | Keep the existing database region, `europe-west3` (Frankfurt). |
| `DB-03` | Organize records into collections and documents according to their domain responsibilities. |
| `DB-04` | Give records unique and permanently stable identifiers. |
| `DB-05` | Duplicate data only where it provides a concrete benefit. |
| `DB-06` | Design queries and indexes around actual use cases. |
| `DB-07` | Enforce validation and access control with Firestore Security Rules and server-side logic where required. |
| `DB-08` | Protect related changes with transactions or atomic writes where needed. |
| `DB-09` | Document schema changes and account for existing data in migrations. |

### 9.5 Authentication, authorization and security

| ID | Decision |
| --- | --- |
| `SEC-01` | Use Firebase Authentication for identity and authentication. |
| `SEC-02` | Reference accounts by their unique Firebase User ID (UID). |
| `SEC-03` | Use Firestore Security Rules as the central database access control. |
| `SEC-04` | Grant the least privilege and deny access by default. |
| `SEC-05` | Represent global moderation and administration rights with Firebase Custom Claims. |
| `SEC-06` | Store resource-specific management and editing rights in Firestore. |
| `SEC-07` | Implement email verification and multifactor authentication according to the approved requirements. |
| `SEC-08` | Enforce security decisions using trusted controls beyond the client. |
| `SEC-09` | Use server-side processing for privileged operations that Firestore Security Rules cannot enforce safely. |
| `SEC-10` | Keep secrets and private credentials out of the frontend and GitHub repository. |

### 9.6 Geospatial architecture

| ID | Decision |
| --- | --- |
| `GEO-01` | Store geographic coordinates in WGS 84 (EPSG:4326). |
| `GEO-02` | Store latitude and longitude to at least six decimal places. |
| `GEO-03` | Support Google Plus Codes as a complementary location reference. |
| `GEO-04` | Use geohashes for geographically bounded Firestore queries. |
| `GEO-05` | Calculate distance between coordinates with the Haversine formula. |
| `GEO-06` | Use the browser Geolocation API after the applicable consent. |
| `GEO-07` | Use 100 km as the initial search radius. |
| `GEO-08` | Use geographically bounded database queries for both the map and the directory. |
| `GEO-09` | Use Google Maps Platform to render the map. |
| `GEO-10` | Identify countries by ISO 3166-1 alpha-2 codes. |

### 9.7 External services and integrations

| ID | Decision |
| --- | --- |
| `INT-01` | Use Google Maps Platform for maps and additional geographic features as needed. |
| `INT-02` | Plan to integrate Google Analytics 4 under the approved privacy requirements. |
| `INT-03` | Prefer officially documented APIs and SDKs for external services. |
| `INT-04` | Manage private API keys and credentials exclusively server-side and appropriately restrict keys intended for public clients. |
| `INT-05` | Keep core functions available when optional external services fail. |
| `INT-06` | Evaluate cost, terms of use, privacy and maintenance effort before adding a service. |
| `INT-07` | Obtain separate approval for new integrations. |

### 9.8 Internationalization and localization

| ID | Decision |
| --- | --- |
| `I18N-01` | Use one application and database for all languages. |
| `I18N-02` | Use English as the default and fallback language. |
| `I18N-03` | Support German as the first additional language. |
| `I18N-04` | Manage translatable interface text centrally in language-specific JSON files. |
| `I18N-05` | Use BCP 47 language tags with ISO 639-1 language codes where available. |
| `I18N-06` | Use JavaScript’s native `Intl` API for date, number and unit localization. |
| `I18N-07` | Handle language and geographic region independently. |
| `I18N-08` | Store language-neutral category and property values and translate them for display. |
| `I18N-09` | Preserve proper names, addresses and user-generated free text without automatic translation. |
| `I18N-10` | Allow additional languages without fundamental architecture changes. |

### 9.9 Infrastructure and operations

| ID | Decision |
| --- | --- |
| `INF-01` | Use the existing Firebase project `trackdb-app` for production. |
| `INF-02` | Serve the web application at `trackdb.org` through Firebase Hosting. |
| `INF-03` | Use Firebase Hosting’s managed HTTPS certificates. |
| `INF-04` | Use the Firebase Emulator Suite for the local development and test environment. |
| `INF-05` | Add a separate cloud staging environment only when a concrete need arises. |
| `INF-06` | Start with built-in Firebase and Google Cloud tools for monitoring, logging and troubleshooting. |
| `INF-07` | Follow the approved non-functional requirements for backup and recovery. |
| `INF-08` | Monitor operating costs through built-in billing and budget alerts. |
| `INF-09` | Add infrastructure only where a need has been demonstrated. |

### 9.10 Development, testing and deployment

| ID | Decision |
| --- | --- |
| `DEV-01` | Use GitHub as the central platform for code, technical documentation and development coordination. |
| `DEV-02` | Keep the approved development state on `main`. |
| `DEV-03` | Develop changes on separate branches and integrate them through pull requests. |
| `DEV-04` | Use npm for development and test dependencies. |
| `DEV-05` | Use the Firebase Emulator Suite for development and local tests. |
| `DEV-06` | Automate tests for critical application logic, validation and Firestore Security Rules. |
| `DEV-07` | Supplement automated tests with manual checks of the interface, usability and responsive layouts. |
| `DEV-08` | Require relevant tests to pass and obtain approval before merging changes. |
| `DEV-09` | Initially deploy to production manually through the Firebase CLI with explicit approval. |
| `DEV-10` | Use npm scripts where needed for recurring development or testing tasks. |
| `DEV-11` | Add further CI/CD automation only when there is a concrete need. |

## Requirements and implementation

| Area | Approved behavior and implementation status |
| --- | --- |
| Geographic search | Start with an approximate origin where available, a 100 km straight-line radius and a manual fallback. Request precise browser location after explicit action and permission. The approximation method is open. Use a shared origin across list and map, preserve cross-border results without a fixed count cap and keep panning separate from changing the origin. Query geohash ranges for candidates and exclude out-of-radius candidates with Haversine. Plus Code remains required for track records. The current shared loader queries the full track collection and the map decodes Plus Codes locally. Haversine calculation is already implemented. [FR-0018](../requirements/functional.md#fr-0018), [FR-0021](../requirements/functional.md#fr-0021), [FR-0044–0048](../requirements/functional.md#fr-0044), [track loading](../../public/track-data.js) |
| Track permissions and account safeguards | Track records may have zero or multiple equal editors. The current ownership document stores one UID. Moderation and administration are separate roles. Verify email for protected contributions and require MFA for both privileged roles. Critical administrative actions also require reauthentication. Regular operation of all moderation functions requires at least two independent moderators under RC-0003. [DEC-0026–0028](../decisions/decision-register.md#dec-0026), [RC-0003](../decisions/decision-register.md#rc-0003), [rules](../../firestore.rules) |
| Localization | The precedence is explicit language URL, account preference, local preference, browser languages and English fallback. Opening a language URL does not change stored preferences. The JSON file paths are implementation details. [RC-0002](../decisions/decision-register.md#rc-0002), [Non-functional requirements](../requirements/non-functional.md) |
| External services | The directory stays usable if Maps fails. GA4 requires Basic Consent Mode and explicit opt-in before loading. MyRCM, RC Car Online and MYLAPS Speedhive remain candidates for separate evaluation. [DEC-0029](../decisions/decision-register.md#dec-0029), [non-functional requirements](../requirements/non-functional.md) |
| Operations and verification | Platform tooling is the starting point for automatic availability monitoring and recovery. The approved availability, capacity, browser coverage, security verification and recovery requirements apply. Budget alerts support monitoring and do not impose a spending cap. [Non-functional requirements](../requirements/non-functional.md), [local development and tests](../development/technical-guide.md) |

## Open design work

- Specify collections, fields, indexes and migrations for geographic data, language-neutral categories and track permissions. Define the approximate-location and manual-place lookup mechanisms and verify privacy, search boundaries, completeness and costs.
- Specify privileged workflows, MFA, role administration and administrative recovery. Evaluate Cloud Functions and any paid Firebase plan against the concrete operation before adoption.
- Choose monitoring and backup configurations and verify restoration against the approved targets. Evaluate any paid services separately.
- Define component, navigation and localization file layouts during implementation. Evaluate racing service integrations and any social-network architecture when their scope is approved.
