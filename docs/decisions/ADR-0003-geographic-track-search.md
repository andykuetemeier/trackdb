# ADR-0003 · Geohash queries for geographic track search

[Deutsch](ADR-0003-geographic-track-search.de.md)

Accepted · 2026-11-30

## Context

The shared search must retrieve complete nearby results across borders. The current loader queries all published tracks, and the map derives coordinates from Plus Codes.

## Decision

Store WGS 84 coordinates with at least six decimal places and ISO 3166-1 alpha-2 country codes. Retain the required Plus Code. Use Firestore geohash range queries for candidates and Haversine distance for exact radius filtering in list and map. Use Google Maps for rendering.

## Consequences

Queries and indexes need to support all applicable matches, including overlaps and country boundaries. Existing track records need a migration plan. The initial radius is 100 km. Approximate and manual lookup mechanisms remain open, and the browser geolocation permission applies to explicit precise lookup.

Approval source · “06 · System Architecture”, § 9.6 (`GEO-01`–`GEO-10`).

[System architecture](../architecture/overview.md) · [Decision register](decision-register.md#dec-0023)
