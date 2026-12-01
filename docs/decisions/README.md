# Decision management

[Deutsch](README.de.md)

| Status | Version | Last updated | Language |
| --- | --- | --- | --- |
| Accepted | 1.1 | 2026-11-30 | English (en), authoritative |

Record general project decisions in the [decision register](decision-register.md) and significant architecture decisions as Architecture Decision Records (ADRs). Link related decisions, requirements, GitHub Issues, and implementation.

| Identifier | Use |
| --- | --- |
| `DEC-XXXX` | General project decision |
| `ADR-XXXX` | Architecture Decision Record |
| `FR-XXXX` | Functional requirement |
| `NFR-XXXX` | Non-functional requirement |
| GitHub Issue number | Development task |

| Status | Meaning |
| --- | --- |
| Draft | Work in progress |
| Proposed | Awaiting approval |
| Accepted | Approved and binding |
| Rejected | Explicitly rejected |
| Superseded | Replaced by a subsequent decision |
| Deprecated | No longer intended for continued use |

Only accepted decisions constitute binding project requirements. Apply the [information hierarchy](../governance/project-organization.md#information-hierarchy) when sources disagree and ask the project owner to resolve substantive conflicts.

## Architecture decisions

- [ADR-0001 · Native web application on Firebase](ADR-0001-native-web-and-firebase.md)
- [ADR-0002 · Firebase identity and resource authorization](ADR-0002-firebase-authorization.md)
- [ADR-0003 · Geohash queries for geographic track search](ADR-0003-geographic-track-search.md)
- [ADR-0004 · Shared application with locale JSON resources](ADR-0004-localization-resources.md)

The complete Phase 9 decisions are in the [system architecture](../architecture/overview.md).

## Open decisions

The following topics remain subject to specification and approval.

- Long-term product vision.
- Final wordmark and brand symbol artwork. [Brand identity](../product/brand.md)
- Complete functional scope.
- Final data model.
- Material Design 3 component implementation.
- External racing platform integrations.
- Complete privacy concept.
- File layout for localization resources.
- Social network integration or separation.
- Coding standards.
- Further CI/CD automation when a concrete need arises.
- Application versioning.
