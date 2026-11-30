# ADR-0001 · Native web application on Firebase

[Deutsch](ADR-0001-native-web-and-firebase.de.md)

Accepted · 2026-11-30

## Context

trackdb already serves HTML, CSS and ES modules through Firebase Hosting. The application must remain maintainable by one person and meet the approved Material Design 3 requirements.

## Decision

Retain the client-side web architecture and Firebase. Use native HTML, CSS and JavaScript modules, with direct Firebase SDK calls when safe. Defer a frontend framework, build pipeline and general REST or GraphQL layer. Reserve Cloud Functions for operations that need trusted server-side processing.

## Consequences

Firebase Hosting continues to serve the web app. The project can retain its current delivery workflow. Privileged workflows can add small server-side entry points after concrete need, cost and approval have been assessed.

Approval source · “06 · System Architecture”, §§ 9.2–9.3 (`SA-01`–`SA-08`, `FE-01`–`FE-09`).

[System architecture](../architecture/overview.md) · [Decision register](decision-register.md#dec-0006)
