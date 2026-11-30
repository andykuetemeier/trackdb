# ADR-0004 · Shared application with locale JSON resources

[Deutsch](ADR-0004-localization-resources.de.md)

Accepted · 2026-11-30

## Context

trackdb supports English and German and will add languages as needed. Track data and language preference must remain independent of geographic region.

## Decision

Use one application and database, language-specific JSON resources, BCP 47 tags, and the native JavaScript Intl API. Use English as default and fallback. Store language-neutral identifiers and values for categories and attributes and localize them when rendering.

## Consequences

Adding languages requires translation resources and verification of locale and fallback behavior. Preserve proper names, addresses and user-generated free text. Define exact file paths during implementation and retain the approved language preference order.

Approval source · “06 · System Architecture”, § 9.8 (`I18N-01`–`I18N-10`).

[System architecture](../architecture/overview.md) · [Decision register](decision-register.md#rc-0002)
