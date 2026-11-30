# ADR-0002 · Firebase identity and resource authorization

[Deutsch](ADR-0002-firebase-authorization.de.md)

Accepted · 2026-11-30

## Context

trackdb needs independently assignable moderator and administrator roles and track-specific editing rights. Some privileged actions require trusted enforcement and administrative safeguards.

## Decision

Use Firebase Authentication and stable UIDs for identities, Custom Claims for global roles and Firestore for resource permissions. Enforce database access with least-privilege Firestore Security Rules. Use trusted server logic when the rules cannot safely enforce an operation. Apply the approved email-verification, MFA and reauthentication requirements.

## Consequences

The authorization design must support multiple editors or none, while preserving former records in a migration. The permission schema, MFA implementation and administrative recovery remain to be specified.

Approval source · “06 · System Architecture”, §§ 9.4–9.5 (`DB-07`, `SEC-01`–`SEC-10`).

[System architecture](../architecture/overview.md) · [Decision register](decision-register.md#dec-0026)
