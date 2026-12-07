# Functional requirements

[Deutsch](functional.de.md)

| Status | Version | Last updated | Language |
| --- | --- | --- | --- |
| Accepted | 2.0 | 2026-11-30 | English (en), authoritative |

This specification consolidates all 233 functional requirements from the approved conversation “04 · Requirements”. Its 16 groups were approved individually in §7.4–7.19, the eight clarifications in §7.20, and consolidation in §7.21. Page references refer to the project archive of that conversation. The subsequent owner confirmation applies the default status filter to the initial nearby results.

The requirements and this consolidated revision are accepted. The acceptance scenarios specify how to verify the implementation later. Individual implementation status remains unverified against the current release. Historical issue links cover their original scope. Dependency links identify functional relationships, including shared contracts that may be mutual. They do not prescribe implementation order.

The track directory and its management and information functions are the core product. [External integrations](#external-integrations) and the [social network](#social-network) describe prospective extensions and require separate implementation approval. [Decision register](../decisions/decision-register.md)

Material Design 3 remains a separate binding design requirement. [Design guidelines](../design/guidelines.md)

## Functional areas

- [User roles](#user-roles) (FR-0001–FR-0009)
- [Track directory](#track-directory) (FR-0010–FR-0019)
- [Track information](#track-information) (FR-0020–FR-0029)
- [Search and filtering](#search-and-filtering) (FR-0030–FR-0039)
- [Map and geolocation](#map-and-geolocation) (FR-0040–FR-0050)
- [User accounts](#user-accounts) (FR-0051–FR-0062)
- [Track creation](#track-creation) (FR-0063–FR-0074)
- [Track editing](#track-editing) (FR-0075–FR-0086)
- [Track ownership](#track-ownership) (FR-0087–FR-0100)
- [Reporting](#reporting) (FR-0101–FR-0112)
- [Moderation](#moderation) (FR-0113–FR-0129)
- [Administration](#administration) (FR-0130–FR-0147)
- [Internationalization](#internationalization) (FR-0148–FR-0165)
- [Help and information](#help-and-information) (FR-0166–FR-0183)
- [External integrations](#external-integrations) (FR-0184–FR-0200)
- [Social network](#social-network) (FR-0201–FR-0233)

## User roles

Section 7.4. Approval on page 13.

<a id="fr-0001"></a>
### FR-0001 · Guest

**Status** Accepted  
**Actors** Guest  
**Preconditions** Use the relevant role or signed-out state for each access check.

**Description and functional rules**

Guests can browse the directory and public track information, search, filter, use the map and location-based search, and read help and project information without an account.

**Acceptance criterion** While signed out, open a public track, apply a filter, use nearby search and the map, and open help without a sign-in prompt.

**Dependencies** [FR-0010](#fr-0010), [FR-0030](#fr-0030), [FR-0031](#fr-0031), [FR-0040](#fr-0040), [FR-0166](#fr-0166)  
**Related decisions** [DEC-0003](../decisions/decision-register.md#dec-0003)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0002"></a>
### FR-0002 · Registered User

**Status** Accepted  
**Actors** Registered user  
**Preconditions** Use the relevant role or signed-out state for each access check.

**Description and functional rules**

Signed-in registered users retain public access and can submit new tracks, report incorrect, duplicate or closed tracks, request editing rights and see their own submission status. Registration alone grants no editing rights on existing tracks.

**Acceptance criterion** Sign in with a verified account that has no assigned tracks, exercise the contribution actions and verify that editing an existing track is refused.

**Dependencies** [FR-0001](#fr-0001), [FR-0051](#fr-0051), [FR-0053](#fr-0053)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0003"></a>
### FR-0003 · Track Owner

**Status** Accepted  
**Actors** Track owner  
**Preconditions** Use the relevant role or signed-out state for each access check.

**Description and functional rules**

Track owners are registered users with track-specific rights. They can manage assigned records and submit changes for moderation. The role concerns record maintenance only and confers no legal ownership of the physical track.

**Acceptance criterion** Give a user rights to track A only. The user can submit an update for A but cannot edit B or publish the update directly.

**Dependencies** [FR-0002](#fr-0002), [FR-0007](#fr-0007), [FR-0075](#fr-0075), [FR-0080](#fr-0080)  
**Related decisions** [DEC-0026](../decisions/decision-register.md#dec-0026)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0004"></a>
### FR-0004 · Moderator

**Status** Accepted  
**Actors** Moderator  
**Preconditions** Use the relevant role or signed-out state for each access check.

**Description and functional rules**

Moderators can review, approve or reject new tracks and updates, correct published records, and review and resolve reports. Their remit is published data quality.

**Acceptance criterion** A moderator can review both kinds of submission, correct a published record and resolve a report, subject to conflict-of-interest rules.

**Dependencies** [FR-0008](#fr-0008), [FR-0009](#fr-0009)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0005"></a>
### FR-0005 · Administrator

**Status** Accepted  
**Actors** Administrator  
**Preconditions** Use the relevant role or signed-out state for each access check.

**Description and functional rules**

Administrators can grant, transfer and revoke track editing rights and decide ownership requests. Moderation is a separately assignable role. A person may hold both roles.

**Acceptance criterion** Assign administration only and verify ownership decisions work while moderation decisions are denied. Grant moderation separately and verify both sets of rights apply.

**Dependencies** [FR-0008](#fr-0008), [FR-0009](#fr-0009)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0006"></a>
### FR-0006 · Role Assignment

**Status** Accepted  
**Actors** Administrator and assigned account  
**Preconditions** Use the relevant role or signed-out state for each access check.

**Description and functional rules**

An account may hold multiple global roles and track-specific permissions concurrently. Authorizations from assigned roles are cumulative.

**Acceptance criterion** Assign moderator and administrator roles and rights on a track to one account. Each authorized action remains available under its own checks.

**Dependencies** [FR-0007](#fr-0007), [FR-0008](#fr-0008)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0007"></a>
### FR-0007 · Track-specific Authorization

**Status** Accepted  
**Actors** Administrator and track owner  
**Preconditions** Use the relevant role or signed-out state for each access check.

**Description and functional rules**

Editing authorization is granted per track record. A user may manage multiple tracks and multiple accounts may manage the same track.

**Acceptance criterion** Assign one account to two tracks and a second account to one of them. Both can submit updates for the shared track while only the first may update the other.

**Dependencies** [FR-0002](#fr-0002), [FR-0009](#fr-0009)  
**Related decisions** [DEC-0026](../decisions/decision-register.md#dec-0026)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0008"></a>
### FR-0008 · Separation of Responsibilities

**Status** Accepted  
**Actors** Moderator and administrator  
**Preconditions** Use the relevant role or signed-out state for each access check.

**Description and functional rules**

Moderation and administration are independent roles with distinct responsibilities.

**Acceptance criterion** Verify that moderator-only and administrator-only accounts cannot perform the other role's exclusive actions, including through direct requests.

**Dependencies** [FR-0009](#fr-0009)  
**Related decisions** [DEC-0028](../decisions/decision-register.md#dec-0028)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0009"></a>
### FR-0009 · Authorization Enforcement

**Status** Accepted  
**Actors** Protected callers and backend  
**Preconditions** Use the relevant role or signed-out state for each access check.

**Description and functional rules**

Every protected function enforces authorization on the backend. User-interface checks alone are insufficient.

**Acceptance criterion** Send the same protected request with and without the required permission. Only the authorized request can succeed and the other produces no state change.

**Dependencies** —  
**Related decisions** [DEC-0020](../decisions/decision-register.md#dec-0020)  
**Related issues** —  
**Implementation status** Current status unverified.

## Track directory

Section 7.5. Approval on page 22.

<a id="fr-0010"></a>
### FR-0010 · Public Track Directory

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

Provide a public RC track directory without requiring an account. Display published records only. The application supports international data from the start. Data coverage expands in order from Germany to Western Europe, the United States and then worldwide.

**Acceptance criterion** With a published record and an unapproved submission in the same area, verify that a guest sees only the published record. Verify that international records are representable independently of the rollout phase.

**Dependencies** [FR-0020](#fr-0020), [FR-0021](#fr-0021), [FR-0071](#fr-0071), [FR-0155](#fr-0155)  
**Related decisions** [DEC-0033](../decisions/decision-register.md#dec-0033), [DEC-0022](../decisions/decision-register.md#dec-0022)  
**Related issues** [#1](https://github.com/andykuetemeier/trackdb/issues/1), [#3](https://github.com/andykuetemeier/trackdb/issues/3)  
**Implementation status** Current status unverified.

<a id="fr-0011"></a>
### FR-0011 · Directory as Default View

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

The track directory is the default view at the main trackdb.org address.

**Acceptance criterion** Open the main address in a fresh session. The directory opens directly.

**Dependencies** [FR-0010](#fr-0010)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as implemented.

<a id="fr-0012"></a>
### FR-0012 · Geographical Grouping

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

Group tracks by country, then by country-specific postal area, then by track. Support alternative geographic grouping where a postal area is unsuitable.

**Acceptance criterion** Open results from two countries with different postal systems. Each track appears under its country's grouping, including an applicable alternative for a country without postal areas.

**Dependencies** [FR-0021](#fr-0021), [FR-0155](#fr-0155), [FR-0156](#fr-0156)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as partially implemented.

<a id="fr-0013"></a>
### FR-0013 · Directory Sorting

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

Sort directory entries ascending by country, postal code, city and track name, in that priority order.

**Acceptance criterion** Use records that differ at each of the four levels and verify that ties are resolved by the next specified level.

**Dependencies** [FR-0012](#fr-0012), [FR-0021](#fr-0021)  
**Related decisions** —  
**Related issues** [#1](https://github.com/andykuetemeier/trackdb/issues/1), [#2](https://github.com/andykuetemeier/trackdb/issues/2), [#3](https://github.com/andykuetemeier/trackdb/issues/3)  
**Implementation status** Current status unverified.

<a id="fr-0014"></a>
### FR-0014 · Track Information Display

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

Each track has its own directory entry showing all public track information directly, including name, location, classification, operator and contact information when supplied. An optional guest access field records one of “No advance booking”, “By arrangement” or “During designated guest sessions”. Show “Unknown” when no value has been recorded. Show guest access independently of the operating status. Opening the directory loads a geographic subset.

**Acceptance criterion** From the directory, read every public field of a complete fixture without navigating to a separate detail page. Verify internal metadata is absent. Check in both released languages that the directory and map display all three guest access values and the missing-value state independently of the operating status.

**Dependencies** [FR-0018](#fr-0018), [FR-0020](#fr-0020), [FR-0021](#fr-0021), [FR-0022](#fr-0022), [FR-0023](#fr-0023), [FR-0024](#fr-0024), [FR-0026](#fr-0026), [FR-0027](#fr-0027)  
**Related decisions** [DEC-0024](../decisions/decision-register.md#dec-0024)  
**Related issues** [#1](https://github.com/andykuetemeier/trackdb/issues/1)  
**Implementation status** Current status unverified.

<a id="fr-0015"></a>
### FR-0015 · Consistent Track Information

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

Directory and map read the same published track record and present consistent information.

**Acceptance criterion** Publish a change to a track and verify both views return the same new value for its identifier.

**Dependencies** [FR-0014](#fr-0014), [FR-0040](#fr-0040), [FR-0043](#fr-0043), [FR-0083](#fr-0083)  
**Related decisions** [DEC-0024](../decisions/decision-register.md#dec-0024)  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as implemented.

<a id="fr-0016"></a>
### FR-0016 · Direct Track Links

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

Every published record has a unique shareable URL that survives a name or address change. Active, temporarily closed and permanently closed entries remain accessible with the applicable status. A merged URL redirects to its canonical record. A removed or deleted URL shows a generic unavailability notice without disclosing removed data.

**Acceptance criterion** Save a link, then rename, relocate, close, merge or remove equivalent fixtures. Verify the link remains valid through ordinary changes, redirects after merging and leaks no data after removal or deletion.

**Dependencies** [FR-0020](#fr-0020), [FR-0029](#fr-0029), [FR-0122](#fr-0122), [FR-0124](#fr-0124), [FR-0139](#fr-0139)  
**Related decisions** [DEC-0023](../decisions/decision-register.md#dec-0023), [RC-0004](../decisions/decision-register.md#rc-0004)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0017"></a>
### FR-0017 · Directory States

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

Show distinguishable directory states for loading, available tracks, an empty directory, no search or filter matches and a load error.

**Acceptance criterion** Exercise all five result conditions and verify each one is communicated independently.

**Dependencies** [FR-0010](#fr-0010), [FR-0038](#fr-0038)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0018"></a>
### FR-0018 · Location-based Directory

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

On initial entry use an approximate location and a 100 km straight-line radius. Offer 25, 50, 100, 150, 200 and 500 km with a choice of km or mi. Include all matching published records across borders without a fixed count cap. The confirmed default status filter includes active and temporarily closed tracks. Permanently closed tracks enter list results only after explicit selection in the status filter. Preserve grouping and full public fields. Support optional precise location, a manually adjustable radius and origin, manual place or postal-code entry if approximate location is unavailable, and searches outside the initial area.

**Acceptance criterion** Place more than 20 records of mixed status on both sides of a border inside 100 km and another outside. The first view has all active and temporarily closed matches, excludes the outside and archived fixtures, and includes archived matches when selected. Deny or omit precise location and verify that approximate and manual use work.

**Dependencies** [FR-0012](#fr-0012), [FR-0014](#fr-0014), [FR-0019](#fr-0019), [FR-0029](#fr-0029), [FR-0031](#fr-0031), [FR-0034](#fr-0034), [FR-0035](#fr-0035), [FR-0044](#fr-0044), [FR-0045](#fr-0045), [FR-0046](#fr-0046), [FR-0158](#fr-0158)  
**Related decisions** [DEC-0023](../decisions/decision-register.md#dec-0023)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0019"></a>
### FR-0019 · Selective Data Loading

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the public directory with published records or the applicable empty or error state.

**Description and functional rules**

Load track records as needed. A routine directory visit may not fetch the entire database for client-side filtering. The goals are fewer Firestore reads, lower transfer volume, faster loading and scalability.

**Acceptance criterion** Open the directory with matching and remote records. Inspect data access and verify it does not load the full dataset before narrowing to the active area.

**Dependencies** [FR-0010](#fr-0010)  
**Related decisions** [DEC-0023](../decisions/decision-register.md#dec-0023)  
**Related issues** —  
**Implementation status** Current status unverified.

## Track information

Section 7.6. Approval on page 31.

<a id="fr-0020"></a>
### FR-0020 · Track Identification

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

Require a permanent unique track ID and a track name. Name, location and operator changes preserve the ID.

**Acceptance criterion** Create two tracks and change the first track's name, location and operator. Their distinct identifiers remain unchanged.

**Dependencies** —  
**Related decisions** [DEC-0024](../decisions/decision-register.md#dec-0024)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0021"></a>
### FR-0021 · Track Location

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

Store the physical track location separately from the operator's mailing address. Require country, city and Plus Code, and a postal code where the country uses a postal system. Street address is optional.

**Acceptance criterion** Validate otherwise identical fixtures with and without a postal system and an operator at another address. Only the applicable postal field is required and the track location stays distinct.

**Dependencies** [FR-0155](#fr-0155), [FR-0156](#fr-0156)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0022"></a>
### FR-0022 · Track Classification

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

Require one type (Onroad or Offroad), one environment (Indoor or Outdoor) and one or more surfaces (Asphalt, Carpet, Artificial Turf, Clay, Concrete, Dirt, Gravel, Sand). Optionally accept multiple scales (1:4, 1:5, 1:6, 1:8, 1:10, 1:12, 1:14, 1:16, 1:18, 1:24, 1:27, 1:28, 1:32) and power sources (Electric, Internal Combustion). All five attributes are filterable.

**Acceptance criterion** Save every allowed value, including multiple surfaces, scales and sources. Reject absent required values and multiple types or environments. Optional omissions do not block saving.

**Dependencies** —  
**Related decisions** [DEC-0025](../decisions/decision-register.md#dec-0025)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0023"></a>
### FR-0023 · Track Operator

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

Require an operator name and allow optional operator country, postal code, city and street address. Actual operation, account-level editing rights, club association and organizational maintenance are distinct. A club association grants no editing rights and editing rights confer no operational or legal ownership.

**Acceptance criterion** Assign editing rights to an account outside the named operator, and link a club without granting rights. The operator field and authorization remain independent.

**Dependencies** [FR-0087](#fr-0087)  
**Related decisions** [RC-0006](../decisions/decision-register.md#rc-0006)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0024"></a>
### FR-0024 · Contact Information

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

A track requires a contact email address. Telephone, website, Facebook, Instagram, Threads and WhatsApp are optional public contact fields.

**Acceptance criterion** Accept a record that omits the optional contacts. Reject an otherwise valid record without email and display provided valid optional channels.

**Dependencies** —  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0025"></a>
### FR-0025 · Track Lifecycle

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

Track operation has three statuses: Active, Temporarily Closed and Permanently Closed. Keep operation distinct from moderation and publication. Permanently closed tracks are archived.

**Acceptance criterion** Change the operating status of a published track and verify that this does not act as moderation approval. Permanent closure triggers archival.

**Dependencies** —  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0026"></a>
### FR-0026 · Track Metadata

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

Manage creation and update timestamps, submitting user, track owners and publication status internally. Only the last update timestamp among these fields is public. Display a separate optional date when moderation last confirmed the operating status and guest access conditions based on documented evidence. If no such confirmation exists, display “Not yet confirmed”. Ordinary edits do not advance the confirmation date.

**Acceptance criterion** Inspect the same published record as a guest and an authorized user. The guest sees the update time without internal references, creation time or publication status. Verify that an unconfirmed track displays “Not yet confirmed”, a moderation confirmation based on evidence sets the date, and an unrelated edit changes only the update timestamp.

**Dependencies** [FR-0020](#fr-0020), [FR-0061](#fr-0061)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0027"></a>
### FR-0027 · Track Dimensions

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

Track length and width are independent optional attributes measured in metres and can be presented in the applicable units.

**Acceptance criterion** Store a length without a width, then switch between metric and imperial display and verify the saved measurement stays the same.

**Dependencies** [FR-0158](#fr-0158)  
**Related decisions** [DEC-0025](../decisions/decision-register.md#dec-0025)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0028"></a>
### FR-0028 · Individual Track Records

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

Every independent track has a separate record even if it shares a site or an operator with another track.

**Acceptance criterion** Submit an Onroad and an Offroad track at the same site. Both can retain independent records and identifiers.

**Dependencies** [FR-0020](#fr-0020), [FR-0021](#fr-0021)  
**Related decisions** [DEC-0024](../decisions/decision-register.md#dec-0024)  
**Related issues** [#2](https://github.com/andykuetemeier/trackdb/issues/2)  
**Implementation status** Current status unverified.

<a id="fr-0029"></a>
### FR-0029 · Track Archiving

**Status** Accepted  
**Actors** Contributors, moderation and directory readers  
**Preconditions** Use the applicable track record or a new entry being validated.

**Description and functional rules**

Archive permanently closed tracks. Exclude them from the active directory by default and retain their historic relationships, direct links and clear operating-state indication. The status filter can explicitly include them.

**Acceptance criterion** Archive a track with a historic link. It vanishes from default results, appears after the corresponding filter selection and retains both its direct link and historic association.

**Dependencies** [FR-0025](#fr-0025)  
**Related decisions** [DEC-0023](../decisions/decision-register.md#dec-0023), [RC-0004](../decisions/decision-register.md#rc-0004)  
**Related issues** —  
**Implementation status** Current status unverified.

## Search and filtering

Section 7.7. Approval on page 36.

<a id="fr-0030"></a>
### FR-0030 · Text Search

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Search published track names, operator names, countries, cities, postal codes and street addresses. Support case-insensitive partial matches, multiple terms and country-specific characters and spellings.

**Acceptance criterion** Find published fixtures using mixed-case, partial and multi-term queries across the specified fields, including localized characters. An equivalent unpublished fixture remains absent.

**Dependencies** [FR-0010](#fr-0010), [FR-0021](#fr-0021), [FR-0023](#fr-0023), [FR-0033](#fr-0033), [FR-0157](#fr-0157)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0031"></a>
### FR-0031 · Geographical Search

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Support cross-border straight-line search from approximate, explicitly permitted precise, or manually entered city or postal-code origins. Radii are 25, 50, 100, 150, 200 and 500 km, with 100 km default and mile display available.

**Acceptance criterion** Select each radius and compare results with known straight-line distances, including a record across a border. Verify all origin choices and equivalent mile display.

**Dependencies** [FR-0021](#fr-0021), [FR-0044](#fr-0044), [FR-0045](#fr-0045), [FR-0046](#fr-0046), [FR-0158](#fr-0158)  
**Related decisions** [DEC-0023](../decisions/decision-register.md#dec-0023)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0032"></a>
### FR-0032 · Classification Filters

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Offer multiple selections in each classification filter: type, environment, the eight surfaces, the thirteen scales and the two power sources. Filter selection cardinality is independent of record cardinality.

**Acceptance criterion** Verify all values from FR-0022 appear, and choose both types together even though each track has one type.

**Dependencies** [FR-0022](#fr-0022)  
**Related decisions** [DEC-0025](../decisions/decision-register.md#dec-0025)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0033"></a>
### FR-0033 · Combined Filtering

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Use AND across filter categories, across text terms, between text and filters, and between geographic search and filters. Use OR across selected values within a category.

**Acceptance criterion** Search for an Onroad, electric 1:10 track within the radius with asphalt or carpet. Either surface qualifies only when all other selected conditions and text terms match.

**Dependencies** [FR-0030](#fr-0030), [FR-0031](#fr-0031), [FR-0032](#fr-0032)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0034"></a>
### FR-0034 · Track Status Filter

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Filter by operating status. Active and temporarily closed tracks appear by default, with temporary closure indicated. Permanently closed tracks require explicit inclusion.

**Acceptance criterion** Use one fixture per status. Verify the two default results and temporary closure label, then enable permanently closed results and find the archived fixture.

**Dependencies** [FR-0025](#fr-0025), [FR-0029](#fr-0029)  
**Related decisions** [DEC-0023](../decisions/decision-register.md#dec-0023)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0035"></a>
### FR-0035 · Search Scope

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Text searches offer Nearby (default, selected radius), Country (selected country) and Worldwide. Even worldwide search may not load the complete dataset to filter it in the browser.

**Acceptance criterion** Find an out-of-radius track in Country and a foreign track in Worldwide. Neither requires downloading the complete data set.

**Dependencies** [FR-0019](#fr-0019), [FR-0030](#fr-0030), [FR-0031](#fr-0031), [FR-0155](#fr-0155)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0036"></a>
### FR-0036 · Search Result Sorting

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Offer geographic (default), distance from selected origin, alphabetical track name and most recently updated sorting.

**Acceptance criterion** Use fixtures whose order differs by distance, name and last update. Each option orders by its respective value and opening a fresh view selects geographic ordering.

**Dependencies** [FR-0013](#fr-0013), [FR-0026](#fr-0026), [FR-0031](#fr-0031)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0037"></a>
### FR-0037 · Search and Filter Synchronization

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Directory and map share all active search and filter settings and show the same result set.

**Acceptance criterion** Apply combined text, location and classification filters. Switch views in both directions and compare matching track IDs and retained inputs.

**Dependencies** [FR-0030](#fr-0030), [FR-0031](#fr-0031), [FR-0032](#fr-0032), [FR-0034](#fr-0034), [FR-0040](#fr-0040)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0038"></a>
### FR-0038 · Search Controls

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Show active search and filter criteria and the result count. Allow removing individual filters, resetting all filters and changing geographic scope.

**Acceptance criterion** Apply two filters, remove one, change scope and reset the filters. At each step the displayed criteria and result count match the actual query.

**Dependencies** [FR-0033](#fr-0033), [FR-0035](#fr-0035)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0039"></a>
### FR-0039 · Missing Attribute Handling

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use directory or map results with applicable search settings.

**Description and functional rules**

Omitting an optional attribute never excludes a record by itself. An active filter for an attribute requires the matching value in the record.

**Acceptance criterion** A track with unknown scale appears when scale is unrestricted and disappears when 1:10 is selected.

**Dependencies** [FR-0022](#fr-0022), [FR-0032](#fr-0032)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

## Map and geolocation

Section 7.8. Approval on page 41.

<a id="fr-0040"></a>
### FR-0040 · Interactive Track Map

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Provide public interactive map access with street and satellite views. Allow panning, zooming, selecting tracks, centering on a location and displaying search results. Google Maps remains the initial service subject to privacy review and is loaded when the map is explicitly opened.

**Acceptance criterion** As a guest, open the directory without loading the map provider, then open the map and exercise both view modes, location centering and track selection.

**Dependencies** [FR-0010](#fr-0010), [FR-0021](#fr-0021), [FR-0037](#fr-0037)  
**Related decisions** [DEC-0008](../decisions/decision-register.md#dec-0008), [DEC-0029](../decisions/decision-register.md#dec-0029)  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as implemented.

<a id="fr-0041"></a>
### FR-0041 · Map Markers

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Place a marker at the actual track location and distinguish type, environment and operating status without relying on color alone. Use Material Design 3 for the design.

**Acceptance criterion** Verify markers at known coordinates and distinguish the three properties with color differences unavailable.

**Dependencies** [FR-0021](#fr-0021), [FR-0022](#fr-0022), [FR-0025](#fr-0025), [FR-0040](#fr-0040)  
**Related decisions** [DEC-0008](../decisions/decision-register.md#dec-0008)  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as partially implemented.

<a id="fr-0042"></a>
### FR-0042 · Map Marker Clustering

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Automatically cluster nearby markers for dense areas or broad viewports. Show the count and zoom into the area when the cluster is selected. Keep every track individually selectable, including tracks sharing coordinates.

**Acceptance criterion** Open a cluster containing two coincident tracks. Verify the count and zoom behavior, then select each track separately.

**Dependencies** [FR-0028](#fr-0028), [FR-0041](#fr-0041)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0043"></a>
### FR-0043 · Map Track Information

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Selecting a marker displays all the same public fields as the corresponding directory entry and lets users open or share its stable link.

**Acceptance criterion** Select a marker and compare every displayed public field and the shared link with the matching list entry.

**Dependencies** [FR-0014](#fr-0014), [FR-0016](#fr-0016), [FR-0041](#fr-0041)  
**Related decisions** [DEC-0024](../decisions/decision-register.md#dec-0024)  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as partially implemented.

<a id="fr-0044"></a>
### FR-0044 · Approximate Geolocation

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Estimate location when possible solely for the initial directory and map area. Default to 100 km without requiring precise-location permission. Offer manual selection if unavailable and do not persist the estimated location without express consent. The mechanism remains open.

**Acceptance criterion** Open with approximate location available, then unavailable, with precise permission denied in both cases. Verify the default area or manual fallback and check that location is not persisted without consent.

**Dependencies** [FR-0031](#fr-0031), [FR-0046](#fr-0046)  
**Related decisions** [DEC-0029](../decisions/decision-register.md#dec-0029)  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as not implemented.

<a id="fr-0045"></a>
### FR-0045 · Precise Geolocation

**Status** Accepted  
**Actors** Anyone choosing precise location  
**Preconditions** Explicit request and device or browser permission for a successful precise lookup.

**Description and functional rules**

After an explicit action and device or browser permission, use precise device location in place of the approximate origin. Denial leaves other features available. Do not continuously track the device.

**Acceptance criterion** Verify no precise request before action. Grant access and check the new origin, then repeat with denial and verify manual search still works and no continuous tracking occurs.

**Dependencies** [FR-0031](#fr-0031), [FR-0044](#fr-0044)  
**Related decisions** [DEC-0029](../decisions/decision-register.md#dec-0029)  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as partially implemented.

<a id="fr-0046"></a>
### FR-0046 · Manual Location Selection

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Let users set a location independent of their real position using a city, postal code, country to disambiguate, or a map point. Apply the same origin to both views.

**Acceptance criterion** Choose an unambiguous country and postal code and then a different map point. Both directory and map use each chosen origin.

**Dependencies** [FR-0021](#fr-0021), [FR-0037](#fr-0037)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as requiring extension.

<a id="fr-0047"></a>
### FR-0047 · Search Radius Visualization

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Visualize the selected radius for all six supported distances. Allow showing or hiding the overlay without changing results.

**Acceptance criterion** Select 25 and 500 km in turn and toggle the overlay. Its geometry changes with distance and toggling leaves the result set untouched.

**Dependencies** [FR-0031](#fr-0031), [FR-0040](#fr-0040)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0048"></a>
### FR-0048 · Map Viewport Behavior

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Panning and zooming do not change the search area or trigger an unintended area query. Users can explicitly adopt the viewport center as a new origin shared by map and directory.

**Acceptance criterion** Pan and zoom while observing the active query. Only the explicit adoption action updates the origin in both views.

**Dependencies** [FR-0037](#fr-0037), [FR-0040](#fr-0040), [FR-0046](#fr-0046)  
**Related decisions** [DEC-0029](../decisions/decision-register.md#dec-0029)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0049"></a>
### FR-0049 · External Navigation

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Open external navigation to the actual track position, not the operator's mailing address. Routing and turn-by-turn directions are external.

**Acceptance criterion** Open navigation for a track whose operator address differs and confirm that the destination is the track location.

**Dependencies** [FR-0021](#fr-0021), [FR-0023](#fr-0023)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0050"></a>
### FR-0050 · Map Service Availability

**Status** Accepted  
**Actors** Anyone  
**Preconditions** Use the map or location selector when available. Exercise provider and permission failure where applicable.

**Description and functional rules**

Keep the directory usable when the map service is unavailable or cannot be loaded. Explain the map limitation.

**Acceptance criterion** Block the map provider and verify a notice appears while normal directory browsing, search and filters still work.

**Dependencies** [FR-0010](#fr-0010), [FR-0040](#fr-0040)  
**Related decisions** [DEC-0029](../decisions/decision-register.md#dec-0029)  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as partially implemented.

## User accounts

Section 7.9. Approval on page 47.

<a id="fr-0051"></a>
### FR-0051 · User Registration

**Status** Accepted  
**Actors** Account applicant  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Offer free registration using email and password or a Google Account. Further methods may be added later. Registration grants no privileged or track-specific permissions.

**Acceptance criterion** Create one account by each supported method without a fee and verify neither account receives moderation, administration or editing rights by default.

**Dependencies** [FR-0008](#fr-0008)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0052"></a>
### FR-0052 · Account Information

**Status** Accepted  
**Actors** Account applicants, account holders and authorized administrators  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Require a stable user ID, display name, email, verification status, creation time and account status. Language and unit preferences are optional. Users may use pseudonyms and changes to name or email preserve the ID.

**Acceptance criterion** Register with a pseudonym and no preferences, change name and email, and verify required account fields remain and the ID is unchanged.

**Dependencies** [FR-0051](#fr-0051)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0053"></a>
### FR-0053 · Email Verification

**Status** Accepted  
**Actors** Contributor and authentication provider  
**Preconditions** An active authenticated account attempting a protected contribution.

**Description and functional rules**

Verify email before protected contributions, including track submissions, updates, reports and ownership requests. Reliably verified external-provider email may be recognized.

**Acceptance criterion** Attempt the four actions without verified email. All are rejected until verification or a reliably verified external assertion is recognized.

**Dependencies** [FR-0051](#fr-0051), [FR-0054](#fr-0054)  
**Related decisions** [DEC-0027](../decisions/decision-register.md#dec-0027)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0054"></a>
### FR-0054 · Authentication

**Status** Accepted  
**Actors** Account applicants, account holders and authorized administrators  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Authenticate registered users through Firebase Authentication with a supported method. Expose only the account's assigned authorizations under the role model.

**Acceptance criterion** Sign in using each supported method and check that the resulting roles and per-track permissions match those assigned to the account.

**Dependencies** [FR-0006](#fr-0006), [FR-0009](#fr-0009), [FR-0051](#fr-0051)  
**Related decisions** [DEC-0006](../decisions/decision-register.md#dec-0006)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0055"></a>
### FR-0055 · Session Management

**Status** Accepted  
**Actors** Account holder  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Offer Session Only as the default and optional Stay Signed In persistence. Allow explicit sign-out in either mode.

**Acceptance criterion** Close and reopen the browser under each choice, check persistence only for Stay Signed In and verify explicit sign-out clears the session.

**Dependencies** [FR-0054](#fr-0054)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0056"></a>
### FR-0056 · Account Recovery

**Status** Accepted  
**Actors** Account holder and authentication provider  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Enable password-account recovery. Recovery for an external sign-in goes through its provider.

**Acceptance criterion** Recover access to a password account and verify a Google sign-in instead follows provider recovery.

**Dependencies** [FR-0051](#fr-0051), [FR-0054](#fr-0054)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0057"></a>
### FR-0057 · Account Management

**Status** Accepted  
**Actors** Account holder  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Users can manage their display name, email, language, unit preference, account deletion and role visibility. Password changes apply to email/password accounts. Users cannot change their own roles. Sensitive changes may require reauthentication.

**Acceptance criterion** Edit the allowed values with a password account, inspect roles, and verify a self-assigned role change is rejected. Check the password option against an external-only account.

**Dependencies** [FR-0052](#fr-0052), [FR-0054](#fr-0054), [FR-0060](#fr-0060)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0058"></a>
### FR-0058 · User Dashboard

**Status** Accepted  
**Actors** Account holder  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Provide a private dashboard for the user's tracks, submissions, ownership requests, reports and account settings, including the current status of the user's own items.

**Acceptance criterion** Populate the four personal collections and verify the dashboard and statuses are visible only to the owning signed-in user.

**Dependencies** [FR-0054](#fr-0054), [FR-0069](#fr-0069), [FR-0091](#fr-0091), [FR-0105](#fr-0105)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0059"></a>
### FR-0059 · Account Status

**Status** Accepted  
**Actors** Account holder and administrator  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Distinguish Active, Suspended and Deleted accounts. Administration can suspend and reinstate accounts. Protected editing rights are ineffective during suspension and recover on reinstatement unless independently revoked. Public guest browsing remains available.

**Acceptance criterion** Suspend and reinstate a track owner. Protected edits fail during suspension, guest browsing remains available and assigned rights work again only if retained.

**Dependencies** [FR-0054](#fr-0054), [FR-0087](#fr-0087), [FR-0134](#fr-0134)  
**Related decisions** [RC-0001](../decisions/decision-register.md#rc-0001)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0060"></a>
### FR-0060 · Account Deletion

**Status** Accepted  
**Actors** Account holder, administration and moderation as required  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Users can request deletion of their account. Delete personal data under the privacy rules, permanently revoke the account's editing rights and remove or anonymize personal historical references except where lawful retention applies. Preserve published tracks and other owners' rights. Moderators can maintain remaining records. Procedure and retention remain for the privacy concept.

**Acceptance criterion** Delete one of two owners of a published track. The track and the other owner's access remain, the deleted account's rights cannot be reused and historic personal references follow retention policy.

**Dependencies** [FR-0054](#fr-0054), [FR-0061](#fr-0061), [FR-0087](#fr-0087)  
**Related decisions** [RC-0001](../decisions/decision-register.md#rc-0001)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0061"></a>
### FR-0061 · Account Privacy

**Status** Accepted  
**Actors** Account applicants, account holders and authorized administrators  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Keep email, user ID, roles, track rights, personal activity and submission and report histories private. Public track contact fields are separate from personal account information.

**Acceptance criterion** Open a public record as a guest. Its track contact fields are visible, while account details and personal histories cannot be retrieved.

**Dependencies** [FR-0024](#fr-0024), [FR-0009](#fr-0009)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0062"></a>
### FR-0062 · Account Security

**Status** Accepted  
**Actors** Account applicants, account holders and authorized administrators  
**Preconditions** Use the relevant registration, session, account or role state.

**Description and functional rules**

Protect accounts and protected functions from unauthorized use. Require multifactor authentication for moderators and administrators and offer it optionally for standard accounts where supported. The mechanism is specified separately in the security and architecture concepts.

**Acceptance criterion** Attempt a privileged action without the required MFA and with it. Verify optional enrollment for standard accounts where the infrastructure supports it.

**Dependencies** [FR-0009](#fr-0009), [FR-0054](#fr-0054)  
**Related decisions** [DEC-0027](../decisions/decision-register.md#dec-0027)  
**Related issues** —  
**Implementation status** Current status unverified.

## Track creation

Section 7.10. Approval on page 54.

<a id="fr-0063"></a>
### FR-0063 · Track Creation Form

**Status** Accepted  
**Actors** Contributors and moderators  
**Preconditions** Submitting requires an active signed-in account with verified email. Approvals require eligible moderation.

**Description and functional rules**

Provide a new-track form for all user-editable track attributes, grouped by identification, location, classification, dimensions, operator, contact and operating status. System metadata is not manually editable.

**Acceptance criterion** Open the form and compare its editable fields against FR-0020 through FR-0027. No system metadata can be submitted as a user-entered field.

**Dependencies** [FR-0020](#fr-0020), [FR-0021](#fr-0021), [FR-0022](#fr-0022), [FR-0023](#fr-0023), [FR-0024](#fr-0024), [FR-0025](#fr-0025), [FR-0026](#fr-0026), [FR-0027](#fr-0027)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0064"></a>
### FR-0064 · Track Location Input

**Status** Accepted  
**Actors** Contributors and moderators  
**Preconditions** Submitting requires an active signed-in account with verified email. Approvals require eligible moderation.

**Description and functional rules**

Accept postal address, Plus Code, map selection, geographic coordinates or current device location as inputs for the physical track location. Allow map verification and correction before submission.

**Acceptance criterion** Enter five equivalent locations using the five methods. Correct one pin before submitting and verify the new location is used independently of the operator address.

**Dependencies** [FR-0021](#fr-0021), [FR-0040](#fr-0040), [FR-0045](#fr-0045), [FR-0063](#fr-0063)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0065"></a>
### FR-0065 · Track Data Validation

**Status** Accepted  
**Actors** Contributors and moderators  
**Preconditions** Submitting requires an active signed-in account with verified email. Approvals require eligible moderation.

**Description and functional rules**

Validate completeness and form of input on client and server, including required fields, location, classification, email, URLs, numbers and conformance with the approved data model. Identify errors clearly and retain input.

**Acceptance criterion** Submit fixtures with an invalid value of each category from the form and directly to the backend. Invalid data is rejected and the form retains entered values and explains the errors.

**Dependencies** [FR-0063](#fr-0063), [FR-0064](#fr-0064), [FR-0009](#fr-0009)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0066"></a>
### FR-0066 · Duplicate Detection

**Status** Accepted  
**Actors** Contributors and moderators  
**Preconditions** A new-track draft and existing records available for comparison.

**Description and functional rules**

Before submission show possible existing duplicates based on geographic proximity, name, operator, address and type. Coincidence alone does not block submission. Moderators make the final determination.

**Acceptance criterion** Submit distinct tracks sharing coordinates and another resembling an existing record. Candidates are shown, shared coordinates alone do not block submission and a moderator decides.

**Dependencies** [FR-0020](#fr-0020), [FR-0021](#fr-0021), [FR-0028](#fr-0028), [FR-0063](#fr-0063)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0067"></a>
### FR-0067 · Track Submission Preview

**Status** Accepted  
**Actors** Contributors and moderators  
**Preconditions** Submitting requires an active signed-in account with verified email. Approvals require eligible moderation.

**Description and functional rules**

Show a preview of the public track entry before submission and preserve all entered details when returning to editing.

**Acceptance criterion** Enter a complete record, preview all public fields, then return to edit and compare the inputs to their previous values.

**Dependencies** [FR-0014](#fr-0014), [FR-0063](#fr-0063)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0068"></a>
### FR-0068 · Track Submission

**Status** Accepted  
**Actors** Submitting user  
**Preconditions** Submitting requires an active signed-in account with verified email. Approvals require eligible moderation.

**Description and functional rules**

Accept a validated new-track submission from an authenticated active account with verified email. Confirm submission and save it as unpublished until moderation approval.

**Acceptance criterion** Submit a valid record from a verified account. The submitter receives confirmation and a guest cannot find the record before approval. Reject the unverified and invalid variants.

**Dependencies** [FR-0053](#fr-0053), [FR-0054](#fr-0054), [FR-0059](#fr-0059), [FR-0065](#fr-0065)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0069"></a>
### FR-0069 · Submission Status

**Status** Accepted  
**Actors** Contributors and moderators  
**Preconditions** Submitting requires an active signed-in account with verified email. Approvals require eligible moderation.

**Description and functional rules**

Show owners of new-track submissions their own statuses: Pending, Changes Requested, Approved, Rejected and Withdrawn. Draft is an additional private state. Rejection and requested changes require a reason.

**Acceptance criterion** Exercise each state and verify its dashboard label. Reject or request changes without a reason and verify the transition is refused.

**Dependencies** [FR-0058](#fr-0058), [FR-0068](#fr-0068), [FR-0074](#fr-0074)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0070"></a>
### FR-0070 · Submission Management

**Status** Accepted  
**Actors** Contributors and moderators  
**Preconditions** Submitting requires an active signed-in account with verified email. Approvals require eligible moderation.

**Description and functional rules**

Allow submitters to view, edit and withdraw their pending or changes-requested submissions. Allow explicit resubmission after changes were requested. Make changes to submissions already awaiting review recognizable to moderators.

**Acceptance criterion** Edit a pending item and verify moderators can distinguish the edit. Request changes, edit and resubmit that item, then test withdrawal from each open state.

**Dependencies** [FR-0069](#fr-0069)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0071"></a>
### FR-0071 · Track Publication

**Status** Accepted  
**Actors** Moderator and submitting user  
**Preconditions** An eligible moderator approves a validated pending submission.

**Description and functional rules**

After moderation approval atomically publish the record with its permanent identifier and URL, update submission status and grant initial editing rights.

**Acceptance criterion** Approve a pending record and verify that public record, ID, URL, status and rights appear consistently. Induce failure and verify no partial publication.

**Dependencies** [FR-0016](#fr-0016), [FR-0020](#fr-0020), [FR-0068](#fr-0068), [FR-0072](#fr-0072)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0072"></a>
### FR-0072 · Initial Track Ownership

**Status** Accepted  
**Actors** Submitting user and publication workflow  
**Preconditions** A new track has been successfully approved and published.

**Description and functional rules**

Automatically give the submitting account track-specific editing rights upon successful publication. Additional rights follow the ownership model.

**Acceptance criterion** Publish a new track and verify the submitter gets rights to that record and no other. Before publication the assignment does not exist.

**Dependencies** [FR-0007](#fr-0007), [FR-0068](#fr-0068), [FR-0087](#fr-0087)  
**Related decisions** [DEC-0026](../decisions/decision-register.md#dec-0026)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0073"></a>
### FR-0073 · Submission Notifications

**Status** Accepted  
**Actors** Contributors and moderators  
**Preconditions** Submitting requires an active signed-in account with verified email. Approvals require eligible moderation.

**Description and functional rules**

Notify the submitter in the personal dashboard and additionally by email when submitted, revision requested, approved, rejected or published. The delivery mechanism remains open.

**Acceptance criterion** Trigger each listed event and verify a corresponding dashboard and email notification for the submitter.

**Dependencies** [FR-0058](#fr-0058), [FR-0069](#fr-0069), [FR-0162](#fr-0162)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0074"></a>
### FR-0074 · Track Submission Drafts

**Status** Accepted  
**Actors** Contributors and moderators  
**Preconditions** Submitting requires an active signed-in account with verified email. Approvals require eligible moderation.

**Description and functional rules**

Store incomplete new entries as private Drafts accessible only to the author. Allow saving without complete required fields, resuming and deleting. Do not queue for moderation before explicit submission.

**Acceptance criterion** Save an incomplete draft and resume it later. A second user and moderation cannot see it in their respective views. Verify deletion or explicit submission starts the appropriate path.

**Dependencies** [FR-0054](#fr-0054), [FR-0063](#fr-0063)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

## Track editing

Section 7.11. Approval on page 60.

<a id="fr-0075"></a>
### FR-0075 · Track Editing Authorization

**Status** Accepted  
**Actors** Track owner, moderator and other callers  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Check editing rights per published record. Assigned owners can submit changes and moderators can correct directly within their remit. Ordinary users, guests and administration alone cannot edit.

**Acceptance criterion** Test assigned and unassigned owners, a guest, a moderator and an administrator without other rights against the same track. Only the allowed operations succeed.

**Dependencies** [FR-0007](#fr-0007), [FR-0008](#fr-0008), [FR-0009](#fr-0009), [FR-0087](#fr-0087)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0076"></a>
### FR-0076 · Track Editing Form

**Status** Accepted  
**Actors** Track owners and moderators  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Reuse the creation form with the existing record prefilled. Allow editing user-managed fields under creation validation rules. Preserve the identifier and other system-managed fields.

**Acceptance criterion** Open an existing track in the edit form, verify prefill and matching creation rules, and reject a request that tries to change its identifier.

**Dependencies** [FR-0020](#fr-0020), [FR-0063](#fr-0063), [FR-0065](#fr-0065), [FR-0075](#fr-0075)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0077"></a>
### FR-0077 · Track Update Drafts

**Status** Accepted  
**Actors** Track owners and moderators  
**Preconditions** The user can edit the target track and wishes to save a private proposal.

**Description and functional rules**

Allow owners to save private update drafts using the new-track draft rules. Published information remains intact.

**Acceptance criterion** Save an incomplete update draft, resume as its author and verify both the published values and moderation queue remain unchanged.

**Dependencies** [FR-0074](#fr-0074), [FR-0075](#fr-0075)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0078"></a>
### FR-0078 · Track Update Validation

**Status** Accepted  
**Actors** Track owners and moderators  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Apply creation validation to updates. Check target existence, continued editing authorization, whether the baseline changed and that at least one edit was made. Empty updates are invalid.

**Acceptance criterion** Try a no-op, a missing track, a revoked authorization and an outdated baseline. Verify no-op, missing and unauthorized requests are rejected and a changed baseline is detected.

**Dependencies** [FR-0065](#fr-0065), [FR-0075](#fr-0075), [FR-0082](#fr-0082)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0079"></a>
### FR-0079 · Track Update Preview

**Status** Accepted  
**Actors** Track owners and moderators  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Before submission show both a full proposed public entry and a comparison of old and proposed values. Distinguish changed, added and removed information.

**Acceptance criterion** Prepare one change, one addition and one removal and check that the preview represents the result and the comparison distinguishes the three cases.

**Dependencies** [FR-0067](#fr-0067), [FR-0076](#fr-0076)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0080"></a>
### FR-0080 · Track Update Submission

**Status** Accepted  
**Actors** Track owners and moderators  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Store updates as unpublished submissions visible only to the submitter and appropriate moderation. Current public data remains unchanged until approval.

**Acceptance criterion** Submit an edit and inspect as the submitter, a moderator and a guest. Only the authorized parties see pending values and the guest sees the current public record.

**Dependencies** [FR-0075](#fr-0075), [FR-0078](#fr-0078), [FR-0117](#fr-0117)  
**Related decisions** [DEC-0026](../decisions/decision-register.md#dec-0026)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0081"></a>
### FR-0081 · Track Update Status

**Status** Accepted  
**Actors** Track owners and moderators  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Apply the same Draft, Pending, Changes Requested, Approved, Rejected and Withdrawn states as for new tracks, including management and notifications.

**Acceptance criterion** Exercise the six states and verify management and notices behave as for corresponding new-track submissions.

**Dependencies** [FR-0069](#fr-0069), [FR-0070](#fr-0070), [FR-0073](#fr-0073), [FR-0077](#fr-0077), [FR-0080](#fr-0080)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0082"></a>
### FR-0082 · Concurrent Track Editing

**Status** Accepted  
**Actors** Multiple track owners and moderator  
**Preconditions** Two proposals target the same published record or the baseline changes after submission.

**Description and functional rules**

Support concurrent proposals by different owners. Nonoverlapping edits may apply independently. Resolve overlapping edits explicitly, prevent further editing and publication after rights are revoked, and recheck after archival. Never silently overwrite newer information.

**Acceptance criterion** Process independent and conflicting proposals against the same record, then test revocation and intervening archive. Independent fields are preserved, conflicts require resolution, revoked changes cannot publish and archived targets undergo review again.

**Dependencies** [FR-0075](#fr-0075), [FR-0078](#fr-0078), [FR-0087](#fr-0087)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0083"></a>
### FR-0083 · Track Update Publication

**Status** Accepted  
**Actors** Track owners and moderators  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Apply approved changes and update submission state as one operation. Preserve record ID, stable URL, rights, creation time and relationships, and update the last-updated timestamp.

**Acceptance criterion** Approve a change and verify all preserved attributes and the new values, timestamp and state. On failure no partial change may persist.

**Dependencies** [FR-0016](#fr-0016), [FR-0020](#fr-0020), [FR-0026](#fr-0026), [FR-0080](#fr-0080), [FR-0082](#fr-0082)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0084"></a>
### FR-0084 · Track Revision History

**Status** Accepted  
**Actors** Track owners and moderators  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Keep an internal revision history with timeline, changed attributes, old and new values, submitter, approver, related submission and reason. Include direct moderation corrections and apply the privacy and deletion concept to personal references.

**Acceptance criterion** Compare audit entries for an approved proposal and a direct correction. The applicable fields are present and a guest cannot retrieve the full history.

**Dependencies** [FR-0083](#fr-0083), [FR-0121](#fr-0121)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0085"></a>
### FR-0085 · Track Revision Restoration

**Status** Accepted  
**Actors** Moderator  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Moderation may restore earlier attribute values from revision history. Restoration creates a new revision and preserves earlier entries.

**Acceptance criterion** Restore an old value and verify that the resulting record and new audit entry match the restoration, with the original entries intact.

**Dependencies** [FR-0004](#fr-0004), [FR-0084](#fr-0084)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0086"></a>
### FR-0086 · Track Status Changes

**Status** Accepted  
**Actors** Track owners and moderators  
**Preconditions** Use the target record and verify role, record-specific permission and submission state where applicable.

**Description and functional rules**

Owners can submit Active, Temporarily Closed, or Permanently Closed status changes for moderation. Archive permanent closures and support reactivation when reopened. Owners cannot delete published records.

**Acceptance criterion** An owner submits a permanent closure. It changes the public state only after moderation, the entry can later be reactivated and direct owner deletion fails.

**Dependencies** [FR-0025](#fr-0025), [FR-0029](#fr-0029), [FR-0075](#fr-0075), [FR-0080](#fr-0080), [FR-0123](#fr-0123)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

## Track ownership

Section 7.12. Approval on page 69.

<a id="fr-0087"></a>
### FR-0087 · Track Ownership Model

**Status** Accepted  
**Actors** Applicants, track owners and administrators  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Assign editing permissions to individual accounts per track, with any number of equal owners, including zero. Accounts can manage multiple tracks. Edits require moderation. The operator need not have an organizational account. Actual operation, club association and future organizational management are separate from individual permissions.

**Acceptance criterion** Assign multiple equal owners, remove all and assign one account to two tracks. Each assignment behaves independently without changing operator or club relationships or bypassing moderation.

**Dependencies** [FR-0007](#fr-0007), [FR-0023](#fr-0023), [FR-0080](#fr-0080)  
**Related decisions** [DEC-0026](../decisions/decision-register.md#dec-0026), [RC-0006](../decisions/decision-register.md#rc-0006)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0088"></a>
### FR-0088 · Ownership Request

**Status** Accepted  
**Actors** Applicant  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Allow authenticated users with active verified accounts to request editing rights to published tracks regardless of existing owners. Existing owners' consent is unnecessary.

**Acceptance criterion** Request ownership for a track with other owners and for an unassigned track. Both go to administration without existing-owner consent. An unverified request fails.

**Dependencies** [FR-0053](#fr-0053), [FR-0059](#fr-0059), [FR-0087](#fr-0087)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0089"></a>
### FR-0089 · Ownership Request Information

**Status** Accepted  
**Actors** Applicants, track owners and administrators  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Capture track ID, applicant, relationship and reason as required, evidence as optional, and time and status automatically. Relationship choices are Track Operator, Club Representative, Club Member, Track Maintainer, Regular Driver and Other. Choice alone grants no rights.

**Acceptance criterion** Submit a request for each supported relationship with reason and no evidence. Verify automatic metadata and absence of editing rights until decision.

**Dependencies** [FR-0088](#fr-0088)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0090"></a>
### FR-0090 · Ownership Verification

**Status** Accepted  
**Actors** Administrator and applicant  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Administrators review requests and may ask for more evidence. They may consider operator confirmation, public contact channels, membership or authority evidence, current owners' statements and other verifiable information. Keep evidence private under the privacy concept.

**Acceptance criterion** Request additional evidence and verify the applicant can provide it while guests cannot retrieve it. Record a verification based on a supported source.

**Dependencies** [FR-0005](#fr-0005), [FR-0089](#fr-0089)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0091"></a>
### FR-0091 · Ownership Request Status

**Status** Accepted  
**Actors** Applicants, track owners and administrators  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Show applicants Pending, Additional Information Requested, Approved, Rejected and Withdrawn states. Rejection and requests for more information require a reason.

**Acceptance criterion** Move fixtures through each state. The applicant sees the current state and a rejection or information request without reason is refused.

**Dependencies** [FR-0058](#fr-0058), [FR-0089](#fr-0089), [FR-0090](#fr-0090)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0092"></a>
### FR-0092 · Ownership Request Management

**Status** Accepted  
**Actors** Applicant  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Applicants can view, add details and evidence, withdraw and resubmit their own unresolved requests. They cannot approve them or have multiple open requests for the same track under the same account.

**Acceptance criterion** Supplement and resubmit an open request, and verify that self-approval and a duplicate open request are rejected. Withdraw it and verify the state.

**Dependencies** [FR-0089](#fr-0089), [FR-0091](#fr-0091)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0093"></a>
### FR-0093 · Ownership Assignment

**Status** Accepted  
**Actors** Applicants, track owners and administrators  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Administrators can perform initial and additional assignment, transfer and revocation. Automatic initial rights at new-track publication still apply. Track owners cannot assign rights themselves.

**Acceptance criterion** Verify administrative test accounts can perform the four operations and ordinary owners cannot. Approving a new record still grants the automatic initial owner.

**Dependencies** [FR-0005](#fr-0005), [FR-0072](#fr-0072), [FR-0087](#fr-0087)  
**Related decisions** [DEC-0026](../decisions/decision-register.md#dec-0026)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0094"></a>
### FR-0094 · Ownership Transfer

**Status** Accepted  
**Actors** Administrator, source and target accounts  
**Preconditions** The source holds the relevant right and the administrator is authorized to transfer it.

**Description and functional rules**

Administration transfers rights by revoking the old grant and assigning the new one together, preserving other grants. Additional assignment instead retains existing grants.

**Acceptance criterion** Start with two owners. Add then transfer to another user in separate cases and verify precisely who retains rights. Failed transfers do not leave a half-completed change.

**Dependencies** [FR-0087](#fr-0087), [FR-0093](#fr-0093)  
**Related decisions** [DEC-0026](../decisions/decision-register.md#dec-0026)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0095"></a>
### FR-0095 · Ownership Revocation

**Status** Accepted  
**Actors** Applicants, track owners and administrators  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Administration can revoke specific editing rights for documented reasons including request, departure from the operator, unjustified claim, abuse or repeated provably false data. Deletion permanently revokes rights. Suspension only disables them temporarily unless independently revoked. Unrelated permissions remain unchanged.

**Acceptance criterion** Revoke a single assignment with a reason and confirm other grants remain. Suspend and reinstate another owner without revoking rights, and compare with deletion.

**Dependencies** [FR-0059](#fr-0059), [FR-0060](#fr-0060), [FR-0087](#fr-0087), [FR-0099](#fr-0099), [FR-0134](#fr-0134)  
**Related decisions** [DEC-0026](../decisions/decision-register.md#dec-0026), [RC-0001](../decisions/decision-register.md#rc-0001)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0096"></a>
### FR-0096 · Ownership Relinquishment

**Status** Accepted  
**Actors** Track owner  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Owners can voluntarily relinquish their own rights after explicit confirmation without administrative approval. Preserve publication and other grants. Their pending updates become ineligible for release.

**Acceptance criterion** Relinquish one assignment with an open update. After confirmation public access and other rights remain, and the former owner's update cannot publish.

**Dependencies** [FR-0082](#fr-0082), [FR-0087](#fr-0087)  
**Related decisions** [DEC-0026](../decisions/decision-register.md#dec-0026)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0097"></a>
### FR-0097 · Ownership Priority

**Status** Accepted  
**Actors** Applicants, track owners and administrators  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Resolve competing claims based on the actual relationship. Prioritize authorized operator representation, operator-appointed maintainers, club members or those involved in maintenance, regular drivers, then other community members. Verified operator representation generally takes precedence. Initial submission gives no lasting priority. Administration decides.

**Acceptance criterion** Compare claims from the initial submitter and a verified operator representative. Verify the evidence and priority are reflected in the administrative decision.

**Dependencies** [FR-0023](#fr-0023), [FR-0090](#fr-0090)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0098"></a>
### FR-0098 · Ownership Notifications

**Status** Accepted  
**Actors** Applicants, track owners and administrators  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Notify affected users in their dashboard and additionally by email when a request is filed, information is requested, a request is approved or rejected, an additional owner is assigned to their track, or own rights are transferred, revoked or relinquished.

**Acceptance criterion** Trigger each listed event and verify that each affected account receives its dashboard notice and email.

**Dependencies** [FR-0058](#fr-0058), [FR-0091](#fr-0091), [FR-0093](#fr-0093), [FR-0096](#fr-0096), [FR-0162](#fr-0162)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0099"></a>
### FR-0099 · Ownership History

**Status** Accepted  
**Actors** Applicants, track owners and administrators  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Keep a private ownership history with track, action, affected account, authorizer, timestamp, reason and related request. Mark automated actions. Apply future privacy and retention rules.

**Acceptance criterion** Compare history for automatic assignment, transfer and revocation. Verify the relevant fields and restricted public access.

**Dependencies** [FR-0087](#fr-0087), [FR-0093](#fr-0093)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0100"></a>
### FR-0100 · Unassigned Tracks

**Status** Accepted  
**Actors** Applicants, track owners and administrators  
**Preconditions** Use a published track. Requests require an active, signed-in, verified account. Administrative decisions require the applicable role.

**Description and functional rules**

Keep published unassigned tracks accessible. Moderation can correct them, registered users can apply and administration can assign owners. Lack of owners alone does not cause archiving or deletion.

**Acceptance criterion** Remove the last owner of an active track. It stays public, can be corrected and retains the request and assignment paths.

**Dependencies** [FR-0010](#fr-0010), [FR-0087](#fr-0087), [FR-0088](#fr-0088), [FR-0093](#fr-0093)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

## Reporting

Section 7.13. Approval on page 76.

<a id="fr-0101"></a>
### FR-0101 · Track Reporting

**Status** Accepted  
**Actors** Reporter  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Allow a verified, active signed-in user to report published tracks from either list or map without track ownership. Archived tracks may also be reported.

**Acceptance criterion** As a verified nonowner, submit reports from both views and for an archived track. A guest and an unverified account cannot submit.

**Dependencies** [FR-0037](#fr-0037), [FR-0053](#fr-0053), [FR-0054](#fr-0054), [FR-0059](#fr-0059), [FR-0102](#fr-0102)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified. Previously assessed as partially implemented.

<a id="fr-0102"></a>
### FR-0102 · Report Categories

**Status** Accepted  
**Actors** Reporters, moderators and administrators for account actions  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Offer standardized categories: Incorrect Information, Outdated Information, Incorrect Location, Duplicate Track, Temporarily Closed, Permanently Closed, Reopened Track, Invalid Contact Information, Nonexistent Track, Inappropriate Content and Other. Archived records are reportable.

**Acceptance criterion** Inspect the category set and file a Reopened Track report for an archived record.

**Dependencies** [FR-0025](#fr-0025), [FR-0029](#fr-0029)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0103"></a>
### FR-0103 · Report Information

**Status** Accepted  
**Actors** Reporters, moderators and administrators for account actions  
**Preconditions** Select a report category for a published or archived track.

**Description and functional rules**

Store report, track and reporter IDs, created time and status automatically. Require category and require a description for Other. Source references are optional, such as official operator links.

**Acceptance criterion** Submit Other without and with a description and another category without a source. Verify the validation and automatic fields.

**Dependencies** [FR-0101](#fr-0101), [FR-0102](#fr-0102)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0104"></a>
### FR-0104 · Report Submission

**Status** Accepted  
**Actors** Reporters, moderators and administrators for account actions  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Confirm a report privately and add it to the moderation queue. Its submission neither publishes the report nor modifies, archives or deletes the track. An explicit authorized decision is required for record changes.

**Acceptance criterion** File a closure report and verify private confirmation, queue presence and unchanged public record until moderation acts.

**Dependencies** [FR-0101](#fr-0101), [FR-0103](#fr-0103), [FR-0114](#fr-0114)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0105"></a>
### FR-0105 · Report Status

**Status** Accepted  
**Actors** Reporters, moderators and administrators for account actions  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Use Pending, In Review, Additional Information Requested, Resolved, Dismissed and Withdrawn. Moderation records the outcome upon resolution or dismissal.

**Acceptance criterion** Exercise each state and verify final resolution and dismissal retain the recorded outcome.

**Dependencies** [FR-0104](#fr-0104), [FR-0112](#fr-0112)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0106"></a>
### FR-0106 · Report Management

**Status** Accepted  
**Actors** Reporter  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Users can view their reports, status and outcome, add details and sources and withdraw open reports. Completed reports cannot be altered or independently reopened. New evidence may be filed as a separate report.

**Acceptance criterion** Add information to an open report, withdraw an open fixture, and verify that a closed fixture cannot be edited or reopened and a new report is possible.

**Dependencies** [FR-0058](#fr-0058), [FR-0104](#fr-0104), [FR-0105](#fr-0105)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0107"></a>
### FR-0107 · Duplicate Report Handling

**Status** Accepted  
**Actors** Reporters, moderators and administrators for account actions  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Moderation can process related reports together while preserving individual reports and reporter attribution. Prevent duplicate open reports from the same user about the same track and matter. Report count alone does not establish truth.

**Acceptance criterion** Send equivalent reports from two accounts, repeat from one account and group the accepted reports. Both original reports are traceable, the repeat is prevented and grouping makes no automatic finding.

**Dependencies** [FR-0104](#fr-0104), [FR-0110](#fr-0110), [FR-0120](#fr-0120)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0108"></a>
### FR-0108 · Report Resolution

**Status** Accepted  
**Actors** Moderator  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Moderation can take no action, correct information, change status, archive, reactivate, resolve duplicates or investigate further. Each action follows permissions and is documented internally.

**Acceptance criterion** Resolve fixtures by correction, no action and duplicate resolution. Verify applicable authorization and an internal record for each outcome.

**Dependencies** [FR-0105](#fr-0105), [FR-0112](#fr-0112), [FR-0121](#fr-0121), [FR-0122](#fr-0122), [FR-0123](#fr-0123)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0109"></a>
### FR-0109 · Report Notifications

**Status** Accepted  
**Actors** Reporters, moderators and administrators for account actions  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Notify dashboard and email recipients of submission, further-information request, resolution, dismissal and withdrawal.

**Acceptance criterion** Trigger every listed transition and verify the reporter receives a notification via both approved channels.

**Dependencies** [FR-0058](#fr-0058), [FR-0105](#fr-0105), [FR-0162](#fr-0162)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0110"></a>
### FR-0110 · Report Privacy

**Status** Accepted  
**Actors** Guest, reporter, track owner, moderator and administrator  
**Preconditions** A report exists and each caller exercises only their assigned role.

**Description and functional rules**

Reports and reporter identities are private. Users including owners and administrator-only accounts see their own reports only. Moderators have appropriate general access. Owners gain no special access to reports about their tracks. Contact owners without exposing the reporter. Separately authorized privacy operations grant no general moderation access.

**Acceptance criterion** Check guest, reporter, another owner, moderator and administrator-only access to one report. Verify that a dedicated privacy operation and a message to the owner do not expose unrelated content or the reporter's identity.

**Dependencies** [FR-0008](#fr-0008), [FR-0009](#fr-0009), [FR-0061](#fr-0061), [FR-0104](#fr-0104)  
**Related decisions** [DEC-0028](../decisions/decision-register.md#dec-0028), [RC-0008](../decisions/decision-register.md#rc-0008)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0111"></a>
### FR-0111 · Report Abuse Prevention

**Status** Accepted  
**Actors** Moderator and administrator  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Protect against repetitive or automated mass submissions, deliberately false reports and harassment. Administration can act on proven abuse, with specific controls defined in the security concept.

**Acceptance criterion** Verify duplicate or abusive test traffic is handled under the applicable approved controls and documented evidence can lead to an authorized account action without disclosing reports publicly.

**Dependencies** [FR-0107](#fr-0107), [FR-0110](#fr-0110), [FR-0134](#fr-0134)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0112"></a>
### FR-0112 · Report History

**Status** Accepted  
**Actors** Reporters, moderators and administrators for account actions  
**Preconditions** Use a published or archived record. Filing requires an active, signed-in, verified account.

**Description and functional rules**

Keep a private report history with report ID, time, old and new status, action, responsible account, reason and related record revision, where applicable. Retention and personal references follow the privacy concept.

**Acceptance criterion** Resolve a report with a resulting track correction and verify audit history links the status, action and revision without exposing them publicly.

**Dependencies** [FR-0084](#fr-0084), [FR-0105](#fr-0105), [FR-0108](#fr-0108), [FR-0110](#fr-0110)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

## Moderation

Section 7.14. Approval on page 87.

<a id="fr-0113"></a>
### FR-0113 · Moderation Dashboard

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Provide a protected moderation dashboard with overview, new submissions, update submissions, reports, published tracks, archived tracks and moderation history. Ownership requests belong to administration only.

**Acceptance criterion** Sign in as moderator and inspect all seven sections. A guest cannot open them and moderator-only users cannot decide ownership requests.

**Dependencies** [FR-0004](#fr-0004), [FR-0009](#fr-0009), [FR-0068](#fr-0068), [FR-0080](#fr-0080), [FR-0104](#fr-0104)  
**Related decisions** [DEC-0028](../decisions/decision-register.md#dec-0028)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0114"></a>
### FR-0114 · Moderation Queue

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Queue new submissions, updates and reports. Filter and sort by status, submission time, last update, country, type, priority and assigned moderator. Default open tasks sort by oldest submission first.

**Acceptance criterion** Populate mixed items and verify each filter and sort, including ascending submission time for the default open queue.

**Dependencies** [FR-0113](#fr-0113), [FR-0125](#fr-0125)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0115"></a>
### FR-0115 · Moderation Assignment

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Allow moderators to claim, assign, reassign and release tasks. Show current assignment to moderation and keep unassigned items accessible to all moderators. Assignment grants no outside permissions. Prevent conflicting simultaneous decisions.

**Acceptance criterion** Claim and transfer a task, then resolve simultaneous competing decisions. Only one consistent outcome persists and neither assignment expands rights.

**Dependencies** [FR-0009](#fr-0009), [FR-0114](#fr-0114)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0116"></a>
### FR-0116 · New Track Review

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Review a new submission for completeness, plausibility, location, classification, operator and contact, possible duplicates and compliance with content guidelines. Apply FR-0169 before approving, including to submissions from imports. Reject a track that is confirmed to be private or temporary. Approve, reject or request changes. Approval publishes and grants initial rights per FR-0071 and FR-0072.

**Acceptance criterion** Review a fixture showing each evidence area. Exercise all three decisions and verify initial publication and rights only after approval. Verify that a members-only club track and a temporary event track cannot be published, and that temporary closure alone does not disqualify an otherwise eligible permanent track.

**Dependencies** [FR-0065](#fr-0065), [FR-0066](#fr-0066), [FR-0071](#fr-0071), [FR-0072](#fr-0072), [FR-0113](#fr-0113), [FR-0119](#fr-0119), [FR-0126](#fr-0126), [FR-0169](#fr-0169)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0117"></a>
### FR-0117 · Track Update Review

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Show current and proposed records, differences, revision history and related reports for update review. Approve, reject or request changes, taking intervening published changes into account.

**Acceptance criterion** Review an update against a record changed after submission. Verify all five information views and handling of the conflict before any approval.

**Dependencies** [FR-0079](#fr-0079), [FR-0080](#fr-0080), [FR-0082](#fr-0082), [FR-0084](#fr-0084), [FR-0110](#fr-0110), [FR-0113](#fr-0113), [FR-0119](#fr-0119), [FR-0126](#fr-0126)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0118"></a>
### FR-0118 · Submission Correction

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Moderation can fix minor spelling, formatting and obvious writing errors directly in a submission. Substantive changes ordinarily require a revision request. Log corrections and make them traceable to the submitter.

**Acceptance criterion** Fix a typo and inspect its history and submitter view. Route a substantive change through a revision request.

**Dependencies** [FR-0116](#fr-0116), [FR-0117](#fr-0117), [FR-0119](#fr-0119), [FR-0127](#fr-0127)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0119"></a>
### FR-0119 · Moderation Decision Reasons

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Support standard reasons with optional individual explanations. Require an understandable reason for approval with corrections, rejection, requested changes, direct correction, archival, reactivation and duplicate merge. Approval unchanged needs no reason. Keep internal notes separate.

**Acceptance criterion** Try each decision without a reason, then with one. Only unchanged approval works without a reason. Internal notes are not included in the communicated explanation.

**Dependencies** [FR-0069](#fr-0069), [FR-0105](#fr-0105), [FR-0113](#fr-0113)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0120"></a>
### FR-0120 · Report Review

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Give moderation access to the reported track, revision history and related reports. Let moderation request more information, process reports together and take permitted action.

**Acceptance criterion** Open a report with a related revision and another report. Verify the context, request details and process the linked reports together.

**Dependencies** [FR-0084](#fr-0084), [FR-0104](#fr-0104), [FR-0107](#fr-0107), [FR-0108](#fr-0108), [FR-0110](#fr-0110), [FR-0113](#fr-0113)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0121"></a>
### FR-0121 · Direct Track Correction

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Moderators may directly correct another track's published record with validation, reason, audit history, notices to existing owners and conflict checks against open updates. Routine corrections need no second approval. Direct correction of a track the moderator manages must use the normal submission process and independent review.

**Acceptance criterion** Correct an unrelated track with a pending update and verify validation, notice, history and conflict checking. Try the same on a personally managed track and verify that independent review is required.

**Dependencies** [FR-0065](#fr-0065), [FR-0082](#fr-0082), [FR-0084](#fr-0084), [FR-0119](#fr-0119), [FR-0126](#fr-0126)  
**Related decisions** [RC-0003](../decisions/decision-register.md#rc-0003)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0122"></a>
### FR-0122 · Duplicate Track Resolution

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Moderation verified that both records describe the same physical track.

**Description and functional rules**

Merge proven duplicates into a canonical record after reviewing relevant data. Preserve relationships where possible, redirect old URLs, handle related reports and record the merge. Administration reviews rights. Moderation does not automatically transfer them. Identical location alone does not justify merging distinct tracks.

**Acceptance criterion** Merge verified duplicates and verify redirect, audit, review of associated data and reports and no automatic right transfer. Confirm co-located independent tracks remain separate.

**Dependencies** [FR-0016](#fr-0016), [FR-0028](#fr-0028), [FR-0107](#fr-0107), [FR-0119](#fr-0119), [FR-0137](#fr-0137)  
**Related decisions** [RC-0004](../decisions/decision-register.md#rc-0004)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0123"></a>
### FR-0123 · Track Archiving and Reactivation

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Moderation can archive a permanently closed track and reactivate it as Active when reopened. Both require a reason and log. The archived entry is excluded from default lists but remains reachable by stable URL and explicit filtering. History, editing rights and historic links survive both transitions.

**Acceptance criterion** Archive and reopen a fixture. Check default visibility for both states, stable link, preserved history, rights and relationships, and an audit reason for both actions.

**Dependencies** [FR-0016](#fr-0016), [FR-0025](#fr-0025), [FR-0029](#fr-0029), [FR-0034](#fr-0034), [FR-0087](#fr-0087), [FR-0119](#fr-0119)  
**Related decisions** [RC-0004](../decisions/decision-register.md#rc-0004)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0124"></a>
### FR-0124 · Exceptional Track Removal

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Moderation can remove a record from public access exceptionally, for example for a nonexistent track, fraud, unlawful content or improperly published personal data. Removed records are excluded even from expanded search. Their old URLs show a generic notice. Preserve internal traceability where lawful and allow restoration in principle. Permanent deletion is a separate administrative operation.

**Acceptance criterion** Remove a fixture and compare it with an archived one. It is absent from expanded search and its old URL discloses no removed content. Verify the distinct authorized restoration or deletion path.

**Dependencies** [FR-0016](#fr-0016), [FR-0029](#fr-0029), [FR-0113](#fr-0113), [FR-0139](#fr-0139)  
**Related decisions** [RC-0004](../decisions/decision-register.md#rc-0004)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0125"></a>
### FR-0125 · Moderation Priorities

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Classify moderation priority as Low, Normal, High or Urgent. Normal is the default. Unlawful content or unauthorized personal-data disclosures may be prioritized. Changing priority does not approve, reject or modify any record.

**Acceptance criterion** Create an ordinary task and verify Normal, then reprioritize and check ordering without any approval or track change.

**Dependencies** [FR-0113](#fr-0113), [FR-0114](#fr-0114)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0126"></a>
### FR-0126 · Moderation Conflict of Interest

**Status** Accepted  
**Actors** Submitting moderator and independent moderator  
**Preconditions** Moderation encounters its own submission or report or a record the moderator manages.

**Description and functional rules**

Prevent moderators from finalizing their own new-track submissions, update submissions or reports. Corrections on personally managed tracks use the normal submission and review path. Regular operation of all moderation features requires at least two independent moderators and provides no self-approval bypass.

**Acceptance criterion** Using one moderator, verify all self-finalization attempts fail, including a direct correction of their managed track. Verify eligible independent review with a second moderator.

**Dependencies** [FR-0004](#fr-0004), [FR-0009](#fr-0009), [FR-0075](#fr-0075)  
**Related decisions** [DEC-0028](../decisions/decision-register.md#dec-0028), [RC-0003](../decisions/decision-register.md#rc-0003)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0127"></a>
### FR-0127 · Moderation History

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Log relevant moderation actions with ID, type, record, moderator, timestamp, decision, reason, previous and new states and internal notes where applicable. Prevent undetected alteration or removal while permitting legally required deletion or anonymization.

**Acceptance criterion** Review the audit for an approved change and test an ordinary history rewrite. It cannot pass undetected. Verify the separate privacy handling applies when required.

**Dependencies** [FR-0113](#fr-0113), [FR-0119](#fr-0119)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0128"></a>
### FR-0128 · Moderation Notifications

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Notify moderation about new tracks, updates and reports, assigned tasks, resubmissions, added requested information and urgent tasks. Show dashboard notifications and allow individual configuration of supplementary email.

**Acceptance criterion** Trigger each event and verify the dashboard notifications. With different preferences, verify email follows each moderator's choice.

**Dependencies** [FR-0113](#fr-0113), [FR-0114](#fr-0114), [FR-0115](#fr-0115), [FR-0125](#fr-0125), [FR-0162](#fr-0162)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0129"></a>
### FR-0129 · Moderation Statistics

**Status** Accepted  
**Actors** Authorized moderation  
**Preconditions** Use the applicable pending task or track record and apply conflict-of-interest rules.

**Description and functional rules**

Provide private moderation counts for pending new tracks, pending updates and reports, assigned, unassigned and completed tasks, plus average processing time.

**Acceptance criterion** Seed tasks with known types, states and durations and compare totals and average with the dashboard. Verify no public statistics access.

**Dependencies** [FR-0113](#fr-0113), [FR-0114](#fr-0114), [FR-0115](#fr-0115), [FR-0127](#fr-0127)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

## Administration

Section 7.15. Approval on page 99.

<a id="fr-0130"></a>
### FR-0130 · Administration Dashboard

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Provide a protected administration dashboard with overview, user and role management, track ownership, requests, configuration, data management, administration history and system statistics.

**Acceptance criterion** Inspect all nine sections as an administrator and verify denial as a moderator-only account or guest.

**Dependencies** [FR-0005](#fr-0005), [FR-0009](#fr-0009), [FR-0062](#fr-0062)  
**Related decisions** [DEC-0028](../decisions/decision-register.md#dec-0028)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0131"></a>
### FR-0131 · User Management

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Allow administration to view, search and filter registered users. Present necessary user ID, display name, email, verification, status, roles, owned tracks, registration and last sign-in data. Never expose passwords or authentication secrets.

**Acceptance criterion** Find a fixture by search and filter, verify the applicable fields and confirm secrets cannot be returned.

**Dependencies** [FR-0052](#fr-0052), [FR-0061](#fr-0061), [FR-0130](#fr-0130)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0132"></a>
### FR-0132 · Role Management

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Support independent grant and removal of global moderator and administrator roles. Guest requires no grant, registered status follows registration and track ownership follows per-track rules. Stale authorizations cannot still be used for protected actions.

**Acceptance criterion** Revoke one of two roles during a session. The revoked role's protected actions fail on subsequent requests while the other role remains valid.

**Dependencies** [FR-0006](#fr-0006), [FR-0007](#fr-0007), [FR-0008](#fr-0008), [FR-0009](#fr-0009), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0133"></a>
### FR-0133 · Administrative Safeguards

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Require MFA and reauthentication for security-critical administrative actions. Block self-escalation, self-approval of ownership claims and suspension, deletion or demotion of the last active administrator. Log privileged changes. Recovery after loss of all administrative access belongs to the security concept.

**Acceptance criterion** Try the three last-admin actions, self-escalation and self-approval. Verify denial, then verify a legitimate privileged role change requires reauthentication and is audited.

**Dependencies** [FR-0062](#fr-0062), [FR-0130](#fr-0130), [FR-0144](#fr-0144)  
**Related decisions** [DEC-0027](../decisions/decision-register.md#dec-0027), [DEC-0028](../decisions/decision-register.md#dec-0028)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0134"></a>
### FR-0134 · Account Suspension

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** An authorized administrator selects the applicable target account and suspension period.

**Description and functional rules**

Allow temporary and indefinite suspension and reinstatement. Record affected account, reason, start, required end for temporary suspension and automatically the acting administrator. Block protected functions during suspension. Public access and underlying editing grants remain. Reactivation restores unrevised grants.

**Acceptance criterion** Suspend an owner temporarily and indefinitely and inspect required audit fields. Protected actions fail, guest browsing continues, and reinstatement restores rights unless separately revoked.

**Dependencies** [FR-0059](#fr-0059), [FR-0087](#fr-0087), [FR-0095](#fr-0095), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Related decisions** [RC-0001](../decisions/decision-register.md#rc-0001)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0135"></a>
### FR-0135 · Account Deletion Management

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Process justified account deletion and privacy requests through specially authorized functions. Administrative account deletion requires documented reason and explicit confirmation. Apply FR-0060 to accounts, rights and published records. This workflow confers no general access to confidential moderation.

**Acceptance criterion** Delete a fixture account after reason and confirmation. Verify its rights are removed and published tracks remain. Try to read unrelated moderation material with the same authorization and verify denial.

**Dependencies** [FR-0060](#fr-0060), [FR-0110](#fr-0110), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Related decisions** [DEC-0028](../decisions/decision-register.md#dec-0028), [RC-0008](../decisions/decision-register.md#rc-0008)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0136"></a>
### FR-0136 · Ownership Request Administration

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Review all ownership requests with applicant, track, current owners, relationship, reason, evidence, ownership history and other claims. Administrators may approve, reject or request further information subject to ownership rules.

**Acceptance criterion** Inspect a contested application with evidence and another open request. Verify context and test each decision with the required authorization and reason.

**Dependencies** [FR-0089](#fr-0089), [FR-0090](#fr-0090), [FR-0091](#fr-0091), [FR-0097](#fr-0097), [FR-0099](#fr-0099), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0137"></a>
### FR-0137 · Track Ownership Administration

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Let administrators view owners and ownership history, grant, add, transfer and revoke rights, and identify unassigned tracks under FR-0087 through FR-0100.

**Acceptance criterion** Find a track without owners, grant rights, add and transfer rights, then revoke them. Verify each resulting assignment and audit entry.

**Dependencies** [FR-0087](#fr-0087), [FR-0093](#fr-0093), [FR-0094](#fr-0094), [FR-0095](#fr-0095), [FR-0099](#fr-0099), [FR-0100](#fr-0100), [FR-0130](#fr-0130)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0138"></a>
### FR-0138 · Administrative Queue

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Maintain a central open administrative queue for ownership requests, account requests, ownership conflicts, privacy requests and exceptional deletion. Allow priority and administrator assignment.

**Acceptance criterion** Populate the five task types, change priority and assign an administrator. Verify the corresponding queue changes.

**Dependencies** [FR-0130](#fr-0130), [FR-0135](#fr-0135), [FR-0136](#fr-0136), [FR-0139](#fr-0139)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0139"></a>
### FR-0139 · Permanent Data Deletion

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** An exceptional reason, specifically authorized operation, confirmation, relationship and legal checks, and reauthentication.

**Description and functional rules**

Permit exceptional permanent deletion only through a specifically authorized administrative workflow with documented reason, explicit confirmation, relationship and legal-retention checks and reauthentication. Archival and public removal are separate moderation actions. Old URLs after deletion show only generic unavailability. The function grants no general confidential moderation access.

**Acceptance criterion** Attempt deletion without each required check and as moderation only. Complete an authorized fixture deletion and verify the old URL and absence of unrelated data access.

**Dependencies** [FR-0016](#fr-0016), [FR-0110](#fr-0110), [FR-0123](#fr-0123), [FR-0124](#fr-0124), [FR-0130](#fr-0130), [FR-0133](#fr-0133)  
**Related decisions** [DEC-0028](../decisions/decision-register.md#dec-0028), [RC-0004](../decisions/decision-register.md#rc-0004), [RC-0008](../decisions/decision-register.md#rc-0008)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0140"></a>
### FR-0140 · Data Export

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Support authorized administrative track exports in JSON, CSV and GeoJSON. Respect dataset licensing and permissions and exclude personal data from public datasets. Public export and API are separate potential features. Export authorization does not grant general moderation access.

**Acceptance criterion** Export the same licensed fixture in all three formats. Inspect requested track data, permission boundaries and absence of private fields or unrelated moderation content.

**Dependencies** [FR-0026](#fr-0026), [FR-0061](#fr-0061), [FR-0110](#fr-0110), [FR-0130](#fr-0130)  
**Related decisions** [RC-0008](../decisions/decision-register.md#rc-0008)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0141"></a>
### FR-0141 · Data Import

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Allow batch imports with format, provenance, licensing, validation and duplicate checks, preview, explicit confirmation, result audit and clear handling of invalid items. Imported records go through ordinary moderation and import gives no publication rights.

**Acceptance criterion** Preview a batch containing valid, invalid and duplicate candidates, confirm it, and inspect per-item outcomes and review state. No track is directly published by the import.

**Dependencies** [FR-0065](#fr-0065), [FR-0066](#fr-0066), [FR-0068](#fr-0068), [FR-0071](#fr-0071), [FR-0130](#fr-0130), [FR-0144](#fr-0144)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0142"></a>
### FR-0142 · System Configuration

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Manage only expressly runtime-configurable settings, such as radius defaults and choices, default and supported languages, supported countries, registration availability and maintenance notices. Administration cannot override approved decisions, including the 100 km default absent owner approval.

**Acceptance criterion** Change an authorized setting and verify it takes effect. Attempt to change the approved default radius without the prerequisite approval and verify it remains 100 km.

**Dependencies** [FR-0018](#fr-0018), [FR-0051](#fr-0051), [FR-0130](#fr-0130), [FR-0143](#fr-0143), [FR-0148](#fr-0148), [FR-0155](#fr-0155)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0143"></a>
### FR-0143 · System Announcements

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Publish project or service announcements of type Information, Maintenance, Service Disruption and Important Notice. Support validity periods and language variants.

**Acceptance criterion** Publish a bilingual maintenance notice with a validity period and verify display in each language only during the applicable period.

**Dependencies** [FR-0130](#fr-0130), [FR-0148](#fr-0148)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0144"></a>
### FR-0144 · Administration History

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Log significant administrative actions internally with ID, type, administrator, affected object, time, previous and new states, and reason. Prevent undetected changes and deletions, subject to necessary privacy deletion and anonymization.

**Acceptance criterion** Perform a documented role change and compare its audit fields. Verify regular administration cannot silently alter the recorded event.

**Dependencies** [FR-0130](#fr-0130), [FR-0132](#fr-0132)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0145"></a>
### FR-0145 · System Statistics

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Provide aggregate statistics for total, active, temporarily closed and archived tracks, track counts by country and classification, assigned and unassigned tracks, registered, active and suspended accounts, pending ownership requests and pending moderation tasks. No general access to individual moderation details or personal tracking is needed.

**Acceptance criterion** Compare dashboard totals with known fixtures and verify that an administrator without moderation rights cannot open confidential underlying tasks.

**Dependencies** [FR-0025](#fr-0025), [FR-0059](#fr-0059), [FR-0087](#fr-0087), [FR-0110](#fr-0110), [FR-0130](#fr-0130), [FR-0155](#fr-0155)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0146"></a>
### FR-0146 · Administrative Notifications

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Show notices for new requests, supplied evidence, assigned administrative tasks, privacy requests, security events, privileged role changes and failed import. Supplementary email is individually configurable.

**Acceptance criterion** Trigger each event and verify administration notices and the configured email behavior.

**Dependencies** [FR-0130](#fr-0130), [FR-0132](#fr-0132), [FR-0136](#fr-0136), [FR-0138](#fr-0138), [FR-0141](#fr-0141), [FR-0162](#fr-0162)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0147"></a>
### FR-0147 · Infrastructure Separation

**Status** Accepted  
**Actors** Authorized administration  
**Preconditions** Use an authorized administrator and meet the additional safeguards for sensitive operations.

**Description and functional rules**

Keep Firebase, Google Cloud, GitHub, production deployment, keys and credentials, infrastructure configuration, billing and application source outside in-app administration. Those operations follow project governance.

**Acceptance criterion** As an application administrator with no separate infrastructure privileges, attempt to open provider, deployment, billing or credential management and verify no access is granted by the role.

**Dependencies** [FR-0005](#fr-0005), [FR-0008](#fr-0008), [FR-0130](#fr-0130)  
**Related decisions** [DEC-0004](../decisions/decision-register.md#dec-0004), [DEC-0006](../decisions/decision-register.md#dec-0006), [DEC-0015](../decisions/decision-register.md#dec-0015)  
**Related issues** —  
**Implementation status** Current status unverified.

## Internationalization

Section 7.16. Approval on page 111.

<a id="fr-0148"></a>
### FR-0148 · Supported Languages

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Support English (en) as the default and authoritative source language and German (de) as a supported language. Allow future additions.

**Acceptance criterion** Verify both supported languages are selectable in a complete release and an unsupported browser preference without a higher preference uses English.

**Dependencies** [FR-0152](#fr-0152), [FR-0163](#fr-0163)  
**Related decisions** [DEC-0009](../decisions/decision-register.md#dec-0009), [DEC-0010](../decisions/decision-register.md#dec-0010), [DEC-0030](../decisions/decision-register.md#dec-0030)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0149"></a>
### FR-0149 · Automatic Language Selection

**Status** Accepted  
**Actors** Reader and language selector  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Resolve initial language in this order: explicit language-specific URL, account preference, local preference, browser preference for a supported language, English fallback. Geographic position does not select language. Visiting a language URL does not persist a new preference.

**Acceptance criterion** Use conflicting URL, account, local and browser values and remove them one by one. Observe each precedence level and unchanged stored values after opening a language URL.

**Dependencies** [FR-0148](#fr-0148), [FR-0151](#fr-0151), [FR-0165](#fr-0165)  
**Related decisions** [RC-0002](../decisions/decision-register.md#rc-0002)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0150"></a>
### FR-0150 · Manual Language Selection

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Provide language selection on all regular pages for any sign-in or location state. Preserve current view, query and filters, area, entered form data and authentication when switching. An explicit language URL selects its version without changing stored preferences by itself.

**Acceptance criterion** Change language on a partially completed form and on filtered results, as guest and signed-in user where available. Verify all applicable session, view and input data survives.

**Dependencies** [FR-0148](#fr-0148), [FR-0149](#fr-0149)  
**Related decisions** [RC-0002](../decisions/decision-register.md#rc-0002)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0151"></a>
### FR-0151 · Language Preference Persistence

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Store deliberate selection locally for guests and both in the account and locally for signed-in users. Account preference is available on other devices. Preference storage is not consent to tracking. A language-specific link does not change saved preferences.

**Acceptance criterion** Set a language as guest, then as a signed-in user and sign in on a second device. Verify persistence and that merely visiting a localized URL changes neither saved value.

**Dependencies** [FR-0052](#fr-0052), [FR-0148](#fr-0148)  
**Related decisions** [RC-0002](../decisions/decision-register.md#rc-0002)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0152"></a>
### FR-0152 · Complete User Interface Localization

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Localize navigation, directory, application map controls, search and filters, forms, validation and error messages, statuses, account, moderation and administration interfaces, notifications, help, legal content and accessibility labels. Release a language only when relevant areas are complete. Account for third-party language support.

**Acceptance criterion** Audit the listed surface areas in each released language, including screen-reader labels and unavailable third-party language support. An incomplete locale is not ordinarily offered.

**Dependencies** [FR-0148](#fr-0148), [FR-0163](#fr-0163)  
**Related decisions** [DEC-0009](../decisions/decision-register.md#dec-0009), [DEC-0010](../decisions/decision-register.md#dec-0010), [DEC-0030](../decisions/decision-register.md#dec-0030)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0153"></a>
### FR-0153 · Language-independent Data Model

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Store standardized track attributes independently of language and localize their display. Changing language does not mutate the record. The final technical identifiers remain part of data-model design.

**Acceptance criterion** Switch a record containing classification and status between both locales and compare stored values before and after.

**Dependencies** [FR-0022](#fr-0022), [FR-0025](#fr-0025), [FR-0148](#fr-0148)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0154"></a>
### FR-0154 · Original-language Content

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Preserve track and operator names, street and local place names, display names, report descriptions, claim reasons and individual moderation reasons in their original form. Localize standardized country, classification and status labels. No automatic translation of user content initially.

**Acceptance criterion** Change language on fixtures containing proper names, free text and standard labels. Only standardized labels change.

**Dependencies** [FR-0153](#fr-0153)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0155"></a>
### FR-0155 · Country Support

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Support international track data independently of interface language and identify each country by ISO 3166-1 Alpha-2. Expand geographic coverage from Germany to Western Europe, the United States and worldwide.

**Acceptance criterion** Load records identified as DE, FR, NL, GB and US without requiring their national languages. Verify country identifiers remain stable when UI language changes.

**Dependencies** [FR-0148](#fr-0148)  
**Related decisions** [DEC-0022](../decisions/decision-register.md#dec-0022)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0156"></a>
### FR-0156 · International Address Formats

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Support country-specific address formats and postal validation, including letters, digits, spaces, allowed special characters and preserved leading zeroes. Support countries without postal codes and alternative geographic groups where postal grouping is unsuitable.

**Acceptance criterion** Validate Dutch, British, Canadian and zero-prefixed postal codes and a country with no postal code system. Verify correct country-dependent display, validation and grouping.

**Dependencies** [FR-0155](#fr-0155)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0157"></a>
### FR-0157 · International Character Support

**Status** Accepted  
**Actors** User and application data processing  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Preserve Latin including diacritics, Cyrillic, Greek, Arabic and Chinese, Japanese and Korean text in storage, search, edits and export. Future locale work must consider both text directions for the interface.

**Acceptance criterion** Round-trip records containing representative text from each script through create, search, edit and export. Verify no characters are changed or lost.

**Dependencies** [FR-0153](#fr-0153)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0158"></a>
### FR-0158 · Measurement Units

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Users can choose metric (km, m) or imperial (mi, ft). Distances, track length and width have a consistent metric internal representation. Switching units changes display and input only, not physical quantities.

**Acceptance criterion** Switch a 100 km radius and a track length to imperial and back. The radius displays approximately 62.1 mi and the persisted metric quantities remain unchanged.

**Dependencies** [FR-0027](#fr-0027), [FR-0031](#fr-0031)  
**Related decisions** [DEC-0030](../decisions/decision-register.md#dec-0030)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0159"></a>
### FR-0159 · Localized Number Formats

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Use regional formats for numbers in display and input with a format-independent stored representation.

**Acceptance criterion** Enter 12.5 in en-US and 12,5 in de-DE. Both save the same value. Display equivalent thousand and decimal separators in each locale.

**Dependencies** [FR-0161](#fr-0161)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0160"></a>
### FR-0160 · Localized Date and Time Formats

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Display dates and times using regional format and applicable time zone. Store unambiguous instants independently of display time zone. Future event views distinguish event and viewer time zones.

**Acceptance criterion** Display one instant in en-US and de-DE and in two zones. The formats and clock time change appropriately while the stored instant is identical. For event views verify event and viewer zones are distinct.

**Dependencies** [FR-0161](#fr-0161)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0161"></a>
### FR-0161 · Locale Preferences

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Application language, region formats and units are independent preferences. Default the latter two from available browser settings or the chosen region. Users may change each independently.

**Acceptance criterion** Use English with German formatting and metric units, then German with US formatting and imperial units. Changing each preference leaves the others unchanged.

**Dependencies** [FR-0148](#fr-0148), [FR-0150](#fr-0150), [FR-0151](#fr-0151), [FR-0158](#fr-0158)  
**Related decisions** [DEC-0030](../decisions/decision-register.md#dec-0030)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0162"></a>
### FR-0162 · Localized Notifications

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Use the recipient's preferred application language for system-generated submission, update, ownership, report, account, moderation and administration notifications. Preserve custom messages and reasons in their original language.

**Acceptance criterion** Send one standardized notification to two recipients with different preferences and attach a custom reason. Only system text is localized.

**Dependencies** [FR-0148](#fr-0148), [FR-0151](#fr-0151), [FR-0154](#fr-0154), [FR-0163](#fr-0163)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0163"></a>
### FR-0163 · Translation Fallback

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Fallback to the English source for an individual missing translation. Do not expose raw keys, break the interface, disable features or prevent data processing. Missing strings are quality defects.

**Acceptance criterion** Remove a localized fixture string and confirm a meaningful English string renders and the underlying action still works without a raw key.

**Dependencies** [FR-0148](#fr-0148)  
**Related decisions** [DEC-0030](../decisions/decision-register.md#dec-0030)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0164"></a>
### FR-0164 · Translation Quality Assurance

**Status** Accepted  
**Actors** Localization maintainers and users  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Keep translations complete and equivalent when the application changes. Verify consistent terminology, inclusive language, grammatical number, variable interpolation, long strings, accessibility and Material Design 3. New and changed functionality must be available in every released language.

**Acceptance criterion** Run the same changed flow in both locales including singular and plural, interpolations, long text and assistive labels. Compare outcomes and terminology to both language versions.

**Dependencies** [FR-0148](#fr-0148), [FR-0152](#fr-0152), [FR-0163](#fr-0163)  
**Related decisions** [DEC-0008](../decisions/decision-register.md#dec-0008), [DEC-0009](../decisions/decision-register.md#dec-0009), [DEC-0010](../decisions/decision-register.md#dec-0010)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0165"></a>
### FR-0165 · Language-specific URLs

**Status** Accepted  
**Actors** Anyone and system operators responsible for localization  
**Preconditions** Use the supported language, regional setting or locale fallback that applies to the action.

**Description and functional rules**

Make public pages shareable through direct links to a supported language. Preserve stable track identity and existing URLs on language changes. Search engines can distinguish supported language versions. URL structure remains open. Opening a language URL does not persist a preference.

**Acceptance criterion** Open each locale link with a conflicting saved preference. Verify the linked language, unchanged saved preference, stable track ID and distinguishable public links.

**Dependencies** [FR-0016](#fr-0016), [FR-0148](#fr-0148), [FR-0151](#fr-0151)  
**Related decisions** [RC-0002](../decisions/decision-register.md#rc-0002)  
**Related issues** —  
**Implementation status** Current status unverified.

## Help and information

Section 7.17. Approval on page 123.

<a id="fr-0166"></a>
### FR-0166 · Help Center

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Provide navigation to a public help center regardless of sign-in. Cover getting started, directory, search and filters, map and location, accounts, adding and editing tracks, ownership, reporting, moderation, language and regional settings, and FAQ. Match the released scope.

**Acceptance criterion** Open help from regular navigation while signed out and verify coverage and accuracy of all listed topics for the released application.

**Dependencies** [FR-0001](#fr-0001), [FR-0152](#fr-0152), [FR-0182](#fr-0182)  
**Related decisions** [DEC-0009](../decisions/decision-register.md#dec-0009), [DEC-0010](../decisions/decision-register.md#dec-0010)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0167"></a>
### FR-0167 · Contextual Help

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Provide contextual help for difficult fields, classifications, permissions and states, such as Plus Codes, type versus surface, ownership rights, moderation, device location and archival. The help follows Material Design 3 and accessibility requirements.

**Acceptance criterion** Open contextual help for representative fields and states by keyboard and verify it explains the current context without losing input or focus access.

**Dependencies** [FR-0021](#fr-0021), [FR-0022](#fr-0022), [FR-0029](#fr-0029), [FR-0045](#fr-0045), [FR-0087](#fr-0087), [FR-0166](#fr-0166), [FR-0183](#fr-0183)  
**Related decisions** [DEC-0008](../decisions/decision-register.md#dec-0008)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0168"></a>
### FR-0168 · Track Classification Reference

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Provide a public reference for type, environment, surface, scale, power source and operating status, with definitions and examples where appropriate. It must match the approved data model.

**Acceptance criterion** Compare each public definition and available value with the approved classifications and operating statuses and identify no missing or conflicting value.

**Dependencies** [FR-0022](#fr-0022), [FR-0025](#fr-0025), [FR-0166](#fr-0166)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0169"></a>
### FR-0169 · Contribution Guidelines

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Publish contribution guidance covering eligible tracks, required fields, quality, verification and permissible sources, duplicate avoidance, changes, reports and ownership requests. Reflect licensing and privacy boundaries. Private club tracks restricted to members or invited guests and temporary tracks, including temporary event layouts, are ineligible. A permanently established track that admits guests by prior arrangement can qualify even without regular operating hours or published guest sessions. Temporary closure of an otherwise eligible track follows FR-0025 and FR-0034.

**Acceptance criterion** Read the public guide as a new contributor and locate every listed workflow and its data sourcing, licensing and privacy constraints. Verify the guidance distinguishes member-only and temporary tracks from permanently established tracks that admit guests by arrangement even without regular operating hours and otherwise eligible tracks that are temporarily closed.

**Dependencies** [FR-0063](#fr-0063), [FR-0066](#fr-0066), [FR-0075](#fr-0075), [FR-0088](#fr-0088), [FR-0101](#fr-0101), [FR-0166](#fr-0166), [FR-0174](#fr-0174)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0170"></a>
### FR-0170 · Moderation Guidelines

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Publish moderation principles for review, approval, rejection, requested corrections, duplicates, reports, ownership decisions and conflicts of interest. Exclude confidential material, personal data and sensitive internal procedures.

**Acceptance criterion** Inspect public guidance for each decision type and check it contains no private example data or confidential internal procedures.

**Dependencies** [FR-0090](#fr-0090), [FR-0110](#fr-0110), [FR-0116](#fr-0116), [FR-0119](#fr-0119), [FR-0122](#fr-0122), [FR-0126](#fr-0126), [FR-0166](#fr-0166)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0171"></a>
### FR-0171 · Frequently Asked Questions

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Provide FAQs covering what trackdb is, cost, missing tracks, adding tracks, moderation, incorrect information, editing rights, location, data reuse and account deletion. Allow future expansion based on experience.

**Acceptance criterion** Find answers to all ten approved topics from the help center without signing in and verify they reflect the available features.

**Dependencies** [FR-0060](#fr-0060), [FR-0166](#fr-0166), [FR-0174](#fr-0174), [FR-0177](#fr-0177)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0172"></a>
### FR-0172 · Help Search

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Search titles, headings, body text and keywords of help content in the selected language. Link results to the relevant help. Keep help search separate from track search.

**Acceptance criterion** Find help by a title, heading, text phrase and keyword in the selected language. Results lead to help pages and do not include track records.

**Dependencies** [FR-0030](#fr-0030), [FR-0148](#fr-0148), [FR-0166](#fr-0166)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0173"></a>
### FR-0173 · About trackdb

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Publish project overview, mission, objectives, community contributions, coverage, open source, licensing and development, consistent with approved decisions. Do not present unapproved features as available.

**Acceptance criterion** Check all eight topics and verify a deferred feature is not described as available.

**Dependencies** [FR-0010](#fr-0010), [FR-0155](#fr-0155), [FR-0174](#fr-0174), [FR-0182](#fr-0182)  
**Related decisions** [DEC-0001](../decisions/decision-register.md#dec-0001), [DEC-0003](../decisions/decision-register.md#dec-0003)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0174"></a>
### FR-0174 · Licensing Information

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Publish clear per-asset licensing with full-text links, including GNU AGPL-3.0-only for source, CC BY-NC-SA 4.0 for database, documentation, editorial content and original graphics and icons, and all rights reserved for project name and logo. Address third-party notices separately.

**Acceptance criterion** Inspect the license notice, compare each asset category and follow the full text links. Third-party terms are shown separately where applicable.

**Dependencies** [FR-0176](#fr-0176)  
**Related decisions** [DEC-0007](../decisions/decision-register.md#dec-0007)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0175"></a>
### FR-0175 · Source Code Access

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Link publicly to andykuetemeier/trackdb and provide access to corresponding source for the running application in accordance with the GNU AGPL. Source access does not grant access to private data or infrastructure.

**Acceptance criterion** As a guest, open the repository and corresponding source for the deployed application and verify private data and infrastructure remain inaccessible.

**Dependencies** [FR-0174](#fr-0174), [FR-0147](#fr-0147)  
**Related decisions** [DEC-0004](../decisions/decision-register.md#dec-0004), [DEC-0007](../decisions/decision-register.md#dec-0007)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0176"></a>
### FR-0176 · Legal Information

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Make the legal notice, privacy policy, terms of use, licensing and third-party notices publicly accessible without sign-in. Content is defined through the legal and privacy planning process.

**Acceptance criterion** Open all five legal areas as a guest and verify they are the applicable published versions.

**Dependencies** [FR-0001](#fr-0001), [FR-0152](#fr-0152)  
**Related decisions** [DEC-0007](../decisions/decision-register.md#dec-0007)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0177"></a>
### FR-0177 · Privacy and Location Information

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Explain types and purposes of location use, permission and denial, manual selection, public and internal information, external services and personal data deletion in plain language. Supplement the formal privacy policy.

**Acceptance criterion** Find answers to each item while signed out and verify that the explanation links or leads to the separate formal privacy policy.

**Dependencies** [FR-0044](#fr-0044), [FR-0045](#fr-0045), [FR-0046](#fr-0046), [FR-0060](#fr-0060), [FR-0061](#fr-0061), [FR-0176](#fr-0176)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0178"></a>
### FR-0178 · Contact and Support

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Provide public contact for general, technical, account, moderation, privacy, licensing and security inquiries. No account is required. Use confidential routes for privacy and security. Email versus form remains open.

**Acceptance criterion** Find contact without signing in and verify that privacy and security reports can be directed to confidential channels rather than public issue posts.

**Dependencies** [FR-0001](#fr-0001), [FR-0176](#fr-0176)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0179"></a>
### FR-0179 · Feedback and Feature Requests

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Route track errors to reporting, technical errors, feature suggestions and UI improvements to development, security issues to a confidential channel and privacy to its contact. Public technical and feature issues may use GitHub in English. No automatic issue creation initially.

**Acceptance criterion** Follow each type of feedback route and verify that no private or safety issue is posted publicly and no GitHub issue is created by the application itself.

**Dependencies** [FR-0101](#fr-0101), [FR-0178](#fr-0178)  
**Related decisions** [DEC-0012](../decisions/decision-register.md#dec-0012)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0180"></a>
### FR-0180 · Release Information

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Describe actual released features, meaningful improvements, fixes, changes and removals. Technical release notes and changelogs are English in GitHub. User-oriented summaries may be English and German in the application.

**Acceptance criterion** Compare a release announcement to the released version and repository notes. The release summary contains no unreleased items and technical notes remain in English.

**Dependencies** [FR-0148](#fr-0148), [FR-0175](#fr-0175), [FR-0182](#fr-0182)  
**Related decisions** [DEC-0012](../decisions/decision-register.md#dec-0012)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0181"></a>
### FR-0181 · Service Information

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Use system announcements for planned maintenance, service disruption, limited availability and restoration. An external status page is outside initial scope.

**Acceptance criterion** Publish each service-notice type through the announcements mechanism and verify the applicable localized notice is reachable.

**Dependencies** [FR-0143](#fr-0143), [FR-0148](#fr-0148)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0182"></a>
### FR-0182 · Documentation Consistency

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Keep help, project information and app documentation consistent with released behavior in all supported languages. Correct or remove stale material, maintain external references and use GitHub for authoritative project documentation.

**Acceptance criterion** After a released functional change, check both locales for current guidance and valid resource links and trace governing specifications to GitHub.

**Dependencies** [FR-0152](#fr-0152), [FR-0164](#fr-0164)  
**Related decisions** [DEC-0004](../decisions/decision-register.md#dec-0004), [DEC-0011](../decisions/decision-register.md#dec-0011)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0183"></a>
### FR-0183 · Accessible Information

**Status** Accepted  
**Actors** Anyone and documentation maintainers  
**Preconditions** Use information for the released feature set and applicable language.

**Description and functional rules**

Make help and information accessible with semantic structure, clear language and headings, descriptive links, keyboard and assistive access, responsive rendering and alternatives for relevant images. Detailed nonfunctional criteria are specified separately.

**Acceptance criterion** Navigate representative help content by keyboard and assistive technology at narrow and wide widths. Verify logical headings, descriptive links and image alternatives.

**Dependencies** [FR-0166](#fr-0166)  
**Related decisions** [DEC-0008](../decisions/decision-register.md#dec-0008)  
**Related issues** —  
**Implementation status** Current status unverified.

## External integrations

Section 7.18. Approval on page 136.

<a id="fr-0184"></a>
### FR-0184 · External Service Integration

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Allow integrations for mapping, geocoding, authentication, notifications, timing, race management, registration, results and external track directories. Evaluate technical and economic suitability separately before approving each service.

**Acceptance criterion** For each proposed service, verify it has a documented category and a separately evaluated scope before activation.

**Dependencies** [FR-0147](#fr-0147), [FR-0197](#fr-0197), [FR-0199](#fr-0199), [FR-0200](#fr-0200)  
**Related decisions** [DEC-0033](../decisions/decision-register.md#dec-0033), [DEC-0031](../decisions/decision-register.md#dec-0031)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0185"></a>
### FR-0185 · External Track References

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Allow multiple external references per track with provider, external record identifier and URL, reference type, verification status and last verified time. Keep the internal track ID independent.

**Acceptance criterion** Add references from two providers to one track, update one verification time and confirm the original track ID does not change.

**Dependencies** [FR-0020](#fr-0020), [FR-0191](#fr-0191)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0186"></a>
### FR-0186 · External Platform Links

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Show clearly labeled external links in track records, including profiles, calendars, entry registration, live timing, results or standings. A link does not require an API integration.

**Acceptance criterion** Display working externally marked links from a fixture without configuring a provider API.

**Dependencies** [FR-0014](#fr-0014), [FR-0185](#fr-0185)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0187"></a>
### FR-0187 · Race Management Integration

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Support prospective race-management integration. Candidates are MyRCM for events, registration and results, RCM for management and timing, RCCar-online for events and registration, and MYLAPS Speedhive for timing and results. Verify interface, usage rights and data access separately before selection.

**Acceptance criterion** Review a candidate evaluation for interface availability, permitted data access and supported functions before the integration is approved.

**Dependencies** [FR-0184](#fr-0184), [FR-0199](#fr-0199)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0188"></a>
### FR-0188 · External Event References

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Support prospective track references to externally managed events. Reference data may include event name and date, organizer, track, external event ID, registration, live timing and results URLs. External references are distinct from locally managed events.

**Acceptance criterion** Link an external event and display its available fields without creating a locally managed event.

**Dependencies** [FR-0185](#fr-0185), [FR-0191](#fr-0191)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0189"></a>
### FR-0189 · External Data Import

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Import suitable external track data under approved data management and moderation rules. Require traceable provenance, permission to use and process, compatible licensing, full validation, duplicate checks and moderation. Public availability alone is insufficient.

**Acceptance criterion** Import licensed test fixtures including an invalid record, a duplicate candidate and a publicly visible source lacking reuse rights. Only eligible candidates proceed to moderation.

**Dependencies** [FR-0065](#fr-0065), [FR-0066](#fr-0066), [FR-0141](#fr-0141), [FR-0192](#fr-0192)  
**Related decisions** [DEC-0007](../decisions/decision-register.md#dec-0007), [DEC-0031](../decisions/decision-register.md#dec-0031)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0190"></a>
### FR-0190 · External Data Synchronization

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Support future recurring synchronization where provider interfaces permit manual, scheduled or event-driven operation. Externally detected changes to canonical track data remain subject to moderation.

**Acceptance criterion** Run each enabled synchronization mode against a changed provider fixture. The change is reviewable without automatically modifying published track values.

**Dependencies** [FR-0189](#fr-0189), [FR-0191](#fr-0191), [FR-0197](#fr-0197), [FR-0198](#fr-0198)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0191"></a>
### FR-0191 · Data Source Authority

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Track IDs, classification, published track data and editing rights are authoritative in trackdb. External platforms are authoritative for their own event IDs, results and timing. Conflicting external values must not automatically overwrite approved data.

**Acceptance criterion** Supply a different external classification and authoritative external timing. The timing keeps its external origin, and the published classification does not change automatically.

**Dependencies** [FR-0020](#fr-0020), [FR-0022](#fr-0022), [FR-0083](#fr-0083), [FR-0087](#fr-0087)  
**Related decisions** [DEC-0031](../decisions/decision-register.md#dec-0031)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0192"></a>
### FR-0192 · Data Provenance

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Retain traceable provenance for imported information, with relevant provider, source URL, external ID, retrieval time, last sync, source license and verification status. Show provenance publicly where license requirements or traceability warrant it.

**Acceptance criterion** Trace an imported field to the source and license. Check that attribution is public when required and remains traceable after resynchronization.

**Dependencies** [FR-0189](#fr-0189)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0193"></a>
### FR-0193 · Public Read API

**Status** Accepted  
**Actors** Public API client  
**Preconditions** Separate approval for the documented public API.

**Description and functional rules**

Plan a documented public read API for approved public track information, with lookups by ID, country, geographic area, radius, classification, status and recent changes. Exclude private accounts, editing grants, submissions, reports and internal logs. API introduction requires separate approval.

**Acceptance criterion** After separate API approval, exercise every query against public and private fixtures. Verify the documented response contains only approved public fields.

**Dependencies** [FR-0019](#fr-0019), [FR-0020](#fr-0020), [FR-0022](#fr-0022), [FR-0025](#fr-0025), [FR-0031](#fr-0031), [FR-0061](#fr-0061), [FR-0195](#fr-0195)  
**Related decisions** [DEC-0031](../decisions/decision-register.md#dec-0031)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0194"></a>
### FR-0194 · Public Data Export

**Status** Accepted  
**Actors** Public data consumer  
**Preconditions** Separate approval for public exports.

**Description and functional rules**

Plan separately approved public JSON, CSV and GeoJSON exports. Include provenance, license and generation time, consistent with CC BY-NC-SA 4.0.

**Acceptance criterion** After separate export approval, generate all three formats and check their origin, license, timestamp and absence of nonpublic information.

**Dependencies** [FR-0140](#fr-0140), [FR-0174](#fr-0174), [FR-0192](#fr-0192)  
**Related decisions** [DEC-0007](../decisions/decision-register.md#dec-0007), [DEC-0031](../decisions/decision-register.md#dec-0031)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0195"></a>
### FR-0195 · API Access Management

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Ensure external APIs can control abuse and cost. Options include rate and result limits, keys, quotas, blocking abusive access and caching appropriate results. Registration and key policy remain open.

**Acceptance criterion** Under the approved access policy, send requests exceeding the configured usage controls and verify that abuse or cost exposure is limited as configured.

**Dependencies** [FR-0184](#fr-0184), [FR-0199](#fr-0199)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0196"></a>
### FR-0196 · External Write Access

**Status** Accepted  
**Actors** External submitter and moderator  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Do not grant direct external writes to published tracks. Future authorized external submissions must observe authentication, authorization, validation and moderation.

**Acceptance criterion** Verify direct published writes are denied. If external submission is approved and enabled, a valid authorized request enters review while unauthorized and invalid ones do not.

**Dependencies** [FR-0009](#fr-0009), [FR-0065](#fr-0065), [FR-0068](#fr-0068), [FR-0071](#fr-0071), [FR-0191](#fr-0191)  
**Related decisions** [DEC-0031](../decisions/decision-register.md#dec-0031)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0197"></a>
### FR-0197 · Integration Administration

**Status** Accepted  
**Actors** Administrator and integration operator  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Let administrators manage approved integrations through status, provider, last sync, errors, imported records, pending changes and enable or disable controls. API secrets, infrastructure access and billing remain outside application administration.

**Acceptance criterion** Disable one approved integration and verify its status and operational details update while secrets and billing remain inaccessible through the interface.

**Dependencies** [FR-0130](#fr-0130), [FR-0147](#fr-0147), [FR-0184](#fr-0184)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0198"></a>
### FR-0198 · Integration Failure Handling

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Keep the directory available despite third-party outages. Map failures preserve the directory, geocoding failures preserve known locations, and event platform failure preserves track information. Indicate unavailable timing, retain last successful sync, and preserve internal notifications during email failure. Never bypass authentication or other protections during outages.

**Acceptance criterion** Simulate each listed outage and verify the applicable fallback, especially that an unavailable identity provider never yields unauthorized access.

**Dependencies** [FR-0050](#fr-0050), [FR-0054](#fr-0054), [FR-0162](#fr-0162), [FR-0184](#fr-0184), [FR-0190](#fr-0190)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0199"></a>
### FR-0199 · Integration Privacy and Security

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Minimize shared information, limit it to the stated purpose, protect credentials, make grants traceable and revocable, prevent unauthorized personal-data transfers and disclose integrated services transparently. Give providers only the access necessary for their purpose.

**Acceptance criterion** Inspect an approved third-party transfer and its grant. Verify necessary fields only, documented purpose and provider, safe credential handling and revocation that prevents future access.

**Dependencies** [FR-0009](#fr-0009), [FR-0061](#fr-0061), [FR-0147](#fr-0147), [FR-0177](#fr-0177), [FR-0184](#fr-0184)  
**Related decisions** [DEC-0031](../decisions/decision-register.md#dec-0031)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0200"></a>
### FR-0200 · Integration Independence

**Status** Accepted  
**Actors** Administrators, integration operators, external clients and directory readers as applicable  
**Preconditions** Use approved integration scope and the applicable data and permission boundary. Prospective functions require separate implementation approval.

**Description and functional rules**

Keep independent IDs, records, ownership, moderation and permanent links. Individual integrations can be turned off and must not generate unnecessary vendor dependency. Technical decoupling remains an architecture decision.

**Acceptance criterion** Disable one integration and verify public track IDs and links, normal ownership and moderation continue to work.

**Dependencies** [FR-0016](#fr-0016), [FR-0020](#fr-0020), [FR-0087](#fr-0087), [FR-0113](#fr-0113), [FR-0197](#fr-0197)  
**Related decisions** [DEC-0031](../decisions/decision-register.md#dec-0031)  
**Related issues** —  
**Implementation status** Current status unverified.

## Social network

Section 7.19. Approval on page 156.

<a id="fr-0201"></a>
### FR-0201 · Social Network Independence

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Keep the directory independent from the social network. Searching, reading, submitting, editing, reporting and claiming tracks require no public driver profile. Public profile creation is voluntary.

**Acceptance criterion** With no driver profile and the network unavailable, verify a guest can read and search and an otherwise authorized account can contribute and request rights.

**Dependencies** [FR-0010](#fr-0010), [FR-0068](#fr-0068), [FR-0075](#fr-0075), [FR-0088](#fr-0088), [FR-0101](#fr-0101)  
**Related decisions** [DEC-0033](../decisions/decision-register.md#dec-0033), [DEC-0032](../decisions/decision-register.md#dec-0032)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0202"></a>
### FR-0202 · Driver Profile

**Status** Accepted  
**Actors** Registered user and driver  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Let registered users voluntarily create a driver profile with a permanent generated driver ID and a required display name that may be pseudonymous. Image, biography, country, region, city, website and social links are optional.

**Acceptance criterion** Create a profile using a pseudonym and no optional fields. Rename it and verify the independent generated driver ID remains stable.

**Dependencies** [FR-0051](#fr-0051), [FR-0052](#fr-0052), [FR-0201](#fr-0201)  
**Related decisions** [DEC-0032](../decisions/decision-register.md#dec-0032)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0203"></a>
### FR-0203 · Driver Profile Visibility

**Status** Accepted  
**Actors** Driver and profile viewers  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Support Public, Registered Users and Private (self-only) visibility for profiles and selected fields. Keep email, authentication data and permissions private. Handle membership and event visibility separately and apply source-race visibility to derived season and series participation.

**Acceptance criterion** Inspect three profiles from guest, signed-in other and owner accounts. Verify visibility and that a private race cannot appear through a publicly derived participation.

**Dependencies** [FR-0061](#fr-0061), [FR-0202](#fr-0202), [FR-0232](#fr-0232)  
**Related decisions** [RC-0007](../decisions/decision-register.md#rc-0007)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0204"></a>
### FR-0204 · Driver Interests

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Store interests in track types, environments, surfaces, scales, power and racing classes. Reuse directory classifications where possible. Detailed racing-class specification remains separate.

**Acceptance criterion** Set representative existing classification interests and verify the profile reads the corresponding approved taxonomy. Assess racing-class behavior only under its separate specification.

**Dependencies** [FR-0022](#fr-0022), [FR-0202](#fr-0202)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0205"></a>
### FR-0205 · Club Creation

**Status** Accepted  
**Actors** Driver  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Allow drivers to create clubs representing registered associations, informal racing communities or other model-sport organizations. A club record does not constitute legal incorporation.

**Acceptance criterion** Create example clubs of the three kinds and verify each has an application record without implying legal formation.

**Dependencies** [FR-0202](#fr-0202), [FR-0206](#fr-0206)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0206"></a>
### FR-0206 · Club Profile

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Generate a club ID and require name, type and country. Logo, description, region, city, address, email, website and social links are optional. A profile can show related tracks, members, events and series.

**Acceptance criterion** Create a minimal profile, reject a missing required field, then add optional information and permitted associations.

**Dependencies** [FR-0155](#fr-0155), [FR-0205](#fr-0205)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0207"></a>
### FR-0207 · Club Membership

**Status** Accepted  
**Actors** Driver and authorized club role  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Allow multiple in-app club memberships. Represent Pending, Active, Rejected, Withdrawn and Removed independently of legal association membership.

**Acceptance criterion** Have one driver join two clubs and exercise each membership state without changing the other membership or asserting legal membership.

**Dependencies** [FR-0202](#fr-0202), [FR-0206](#fr-0206), [FR-0208](#fr-0208)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0208"></a>
### FR-0208 · Club Roles

**Status** Accepted  
**Actors** Club member, manager and owner  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Support Club Member, Club Manager for club and activity management, and Club Owner for overall management and role grants. Club roles are per-club and provide no global moderation or administration.

**Acceptance criterion** Grant each role within club A and verify its approved actions in A and no equivalent rights in club B or global administration.

**Dependencies** [FR-0008](#fr-0008), [FR-0009](#fr-0009), [FR-0206](#fr-0206)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0209"></a>
### FR-0209 · Club Membership Management

**Status** Accepted  
**Actors** Authorized club role and driver  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Authorized club representatives accept or reject applications, assign club roles and end memberships. Drivers can leave voluntarily. Clubs can continue after the founder leaves.

**Acceptance criterion** Process requests and role changes, then have the founder leave while another authorized person retains club management.

**Dependencies** [FR-0207](#fr-0207), [FR-0208](#fr-0208)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0210"></a>
### FR-0210 · Club Verification

**Status** Accepted  
**Actors** Club and authorized administrator  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Support club verification of actual identity or representative authority by authorized administration, with Unverified, Pending, Verified and Rejected states. Verification is not an endorsement or quality rating.

**Acceptance criterion** Submit and process verification. Unauthorized accounts cannot decide and the verified label communicates identity or authority only.

**Dependencies** [FR-0130](#fr-0130), [FR-0206](#fr-0206)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0211"></a>
### FR-0211 · Club Track Association

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Allow verifiable links between directory tracks and clubs, including a club with zero, one or many tracks, a track with no club and shared operation by multiple clubs. A club association grants no editing rights and is distinct from the actual operator and from organizational management.

**Acceptance criterion** Link two clubs to one track and another track to only one club. Verify an unlinked track and club are valid and association alone grants no editing rights.

**Dependencies** [FR-0020](#fr-0020), [FR-0023](#fr-0023), [FR-0087](#fr-0087), [FR-0206](#fr-0206)  
**Related decisions** [RC-0006](../decisions/decision-register.md#rc-0006)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0212"></a>
### FR-0212 · Club Track Management

**Status** Accepted  
**Actors** Club representative and moderator  
**Preconditions** An approved organizational permission model and an authorized club representative.

**Description and functional rules**

Prospectively assign organizational editing rights to a club through specifically authorized club representatives, subject to existing moderation. Separate specification and approval are required. Operational responsibility and track association are distinct and confer no rights by themselves.

**Acceptance criterion** After separate permission approval, show an authorized representative can submit a change subject to moderation, while a club member and a merely associated club cannot exercise the grant.

**Dependencies** [FR-0023](#fr-0023), [FR-0080](#fr-0080), [FR-0087](#fr-0087), [FR-0208](#fr-0208), [FR-0211](#fr-0211)  
**Related decisions** [RC-0006](../decisions/decision-register.md#rc-0006)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0213"></a>
### FR-0213 · Event Creation

**Status** Accepted  
**Actors** Authorized club representatives  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Let clubs create and publish model-sport events, such as races, practice, meetings, open days, workshops, track maintenance and other activities. Events need not be races.

**Acceptance criterion** As an authorized club actor, create a race and publish a non-race practice event without race-only fields.

**Dependencies** [FR-0206](#fr-0206), [FR-0208](#fr-0208), [FR-0214](#fr-0214), [FR-0215](#fr-0215)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0214"></a>
### FR-0214 · Event Information

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Assign a stable event ID and individual URL. Require name, type, organizing club, start date and time, time zone, location and status. End time, description, external registration link, website and contact are optional.

**Acceptance criterion** Publish with all required fields and no optional fields. Reject missing time zone and verify the event can be linked directly by stable ID.

**Dependencies** [FR-0160](#fr-0160), [FR-0206](#fr-0206), [FR-0215](#fr-0215)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0215"></a>
### FR-0215 · Event Status

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Support Draft, Scheduled, Postponed, Cancelled and Completed. Drafts are visible only to authorized club representatives. Generally retain cancelled and completed events historically.

**Acceptance criterion** Move test events through the five states. Verify guest denial for drafts and historic access to cancelled and completed fixtures under applicable visibility rules.

**Dependencies** [FR-0208](#fr-0208)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0216"></a>
### FR-0216 · Event Participation

**Status** Accepted  
**Actors** Driver and event viewers  
**Preconditions** An eligible driver and an event accessible under the applicable visibility rules. Withdrawal is before the start.

**Description and functional rules**

Let drivers indicate and withdraw attendance before the event starts. Link the event into the driver's profile and the driver into the event list according to privacy and visibility. A private race relationship cannot be exposed by derivation.

**Acceptance criterion** Join an event and compare both displays under applicable permissions. Withdraw before start and verify both sides reflect it. A private relationship stays hidden from unauthorized viewers.

**Dependencies** [FR-0203](#fr-0203), [FR-0214](#fr-0214), [FR-0215](#fr-0215), [FR-0232](#fr-0232)  
**Related decisions** [RC-0007](../decisions/decision-register.md#rc-0007)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0217"></a>
### FR-0217 · Race Definition

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

A race is an event organized by a club at a track in the directory. Series membership is optional and known series races belong to their season. Support classes and participating drivers and optional registration, timing and results links.

**Acceptance criterion** Create a standalone race and a race in a season. Both require a valid track and organizer, and the standalone case works without a series.

**Dependencies** [FR-0020](#fr-0020), [FR-0213](#fr-0213), [FR-0214](#fr-0214), [FR-0218](#fr-0218)  
**Related decisions** [DEC-0032](../decisions/decision-register.md#dec-0032)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0218"></a>
### FR-0218 · Race Series

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Distinguish persistent race series, its seasons and individual rounds. Keep automatic series ID, required name, organizer, season and status, optional description, regulations and website. Series spans seasons and can include different tracks and organizing clubs. Each associated race is placed in its season.

**Acceptance criterion** Create one series with two seasons and rounds at different tracks and from different clubs. Verify each round appears under the right season and the series identity remains common.

**Dependencies** [FR-0020](#fr-0020), [FR-0206](#fr-0206)  
**Related decisions** [DEC-0032](../decisions/decision-register.md#dec-0032), [RC-0005](../decisions/decision-register.md#rc-0005)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0219"></a>
### FR-0219 · Race Series Management

**Status** Accepted  
**Actors** Authorized series organizer and race organizers  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Authorized series organizers manage series information, seasons and race assignments, dates, round numbers, classes, completion and cancellation. Organizing clubs for individual races may differ from the overall series organizer.

**Acceptance criterion** Assign and schedule rounds in two seasons with different organizing clubs. Verify round details and that only authorized series organizers can change the series or its status.

**Dependencies** [FR-0208](#fr-0208), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Related decisions** [RC-0005](../decisions/decision-register.md#rc-0005)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0220"></a>
### FR-0220 · Race Participation

**Status** Accepted  
**Actors** Driver  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Drivers indicate attendance in the selected race only. Participation also derives attendance in that race's season and parent series where applicable. It does not create attendance in any other race or season.

**Acceptance criterion** Join a single round. Verify the exact race and its parent relationships are present without entries for any other race or season.

**Dependencies** [FR-0216](#fr-0216), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Related decisions** [DEC-0032](../decisions/decision-register.md#dec-0032), [RC-0005](../decisions/decision-register.md#rc-0005)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0221"></a>
### FR-0221 · Derived Series Participation

**Status** Accepted  
**Actors** Driver and participation viewers  
**Preconditions** At least one qualifying race in a season relates to the driver and the visibility of the source participation is known.

**Description and functional rules**

Derive season participation from at least one corresponding race and derive participation in the parent series. Remove derived participation when no qualifying current or historical participation remains. Derivations honor the visibility of qualifying races and never disclose a private underlying race through a broader relationship.

**Acceptance criterion** Join only P&W Cup 2027 round 2 and verify its season and series, with no entry in other rounds or the 2028 season. Check private visibility and withdrawal with and without qualifying historic attendance.

**Dependencies** [FR-0203](#fr-0203), [FR-0218](#fr-0218), [FR-0220](#fr-0220), [FR-0232](#fr-0232)  
**Related decisions** [DEC-0032](../decisions/decision-register.md#dec-0032), [RC-0005](../decisions/decision-register.md#rc-0005), [RC-0007](../decisions/decision-register.md#rc-0007)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0222"></a>
### FR-0222 · Participation and Registration Separation

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Distinguish social participation, official registration, organizer-confirmed entry and actual participation. Do not transform a social indication into a confirmed official entry. Official registration through trackdb needs separate specification.

**Acceptance criterion** Indicate social participation in a race with an external registration link. The application creates no confirmed entry and displays the statuses separately.

**Dependencies** [FR-0217](#fr-0217), [FR-0220](#fr-0220)  
**Related decisions** [DEC-0032](../decisions/decision-register.md#dec-0032)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0223"></a>
### FR-0223 · Driver Activity Overview

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Show a driver activity summary of memberships, upcoming and past events and races, and series, under visibility rules. Do not label unconfirmed past attendance as actual completed races. Do not expose private participation through derived season or series relationships.

**Acceptance criterion** Inspect one public and one private participation plus an unconfirmed past race in the profile as owner and guest. Only allowed activity is shown and actual attendance is not inferred.

**Dependencies** [FR-0203](#fr-0203), [FR-0207](#fr-0207), [FR-0216](#fr-0216), [FR-0221](#fr-0221), [FR-0222](#fr-0222)  
**Related decisions** [RC-0007](../decisions/decision-register.md#rc-0007)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0224"></a>
### FR-0224 · Track Activity Overview

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Show operating clubs, upcoming and past events and races and related series on track records using existing track, club and event relationships. Avoid parallel manual maintenance.

**Acceptance criterion** Link a race and an operating club and review the track view. Change the source relationship and verify the view updates without editing the track data again.

**Dependencies** [FR-0014](#fr-0014), [FR-0211](#fr-0211), [FR-0214](#fr-0214), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0225"></a>
### FR-0225 · Club Activity Overview

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Club profiles can show visible members, managed tracks, upcoming and past events, organized races and series. Apply permissions and privacy rules.

**Acceptance criterion** Populate all six categories and view the club as guest and authorized member. Only visible activities and members are returned.

**Dependencies** [FR-0203](#fr-0203), [FR-0206](#fr-0206), [FR-0207](#fr-0207), [FR-0212](#fr-0212), [FR-0214](#fr-0214), [FR-0218](#fr-0218)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0226"></a>
### FR-0226 · Race Series Overview

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Provide a dedicated series overview including series information, seasons, organizer, schedule, tracks, race organizers, derived participating drivers, classes, regulations and external results. Organize races by season and restrict derived attendance to visibility of underlying race participation.

**Acceptance criterion** Open a two-season series with public and private race participants. Verify the corresponding schedules and data, and ensure a private-only driver is not exposed in a public list.

**Dependencies** [FR-0203](#fr-0203), [FR-0217](#fr-0217), [FR-0218](#fr-0218), [FR-0219](#fr-0219), [FR-0221](#fr-0221)  
**Related decisions** [RC-0005](../decisions/decision-register.md#rc-0005), [RC-0007](../decisions/decision-register.md#rc-0007)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0227"></a>
### FR-0227 · Event Calendar

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Provide a public event calendar with searching and filtering by dates, location and distance, type, track, club, series, class and track classification. Reuse geographic search where practical.

**Acceptance criterion** Apply each filter to a calendar with different venues, clubs, dates and classes. Results match the selected conditions without exposing drafts.

**Dependencies** [FR-0022](#fr-0022), [FR-0031](#fr-0031), [FR-0214](#fr-0214), [FR-0215](#fr-0215), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0228"></a>
### FR-0228 · Personal Event Calendar

**Status** Accepted  
**Actors** Driver  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Provide a personal calendar of the driver's selected events and races. Reflect rescheduling, cancellation and withdrawals. Support single-event and personal-calendar iCalendar exports (.ics).

**Acceptance criterion** Reschedule one event, cancel another and withdraw from a third. Verify personal calendar state and import both forms of .ics export in a compatible client.

**Dependencies** [FR-0214](#fr-0214), [FR-0215](#fr-0215), [FR-0216](#fr-0216), [FR-0220](#fr-0220), [FR-0227](#fr-0227)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0229"></a>
### FR-0229 · Social Network Search

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Search accessible drivers, clubs, tracks, events, races and series. Do not disclose private profiles or protected information in search results.

**Acceptance criterion** Search for fixtures of each type as different users. Private fixtures and restricted fields never appear to unauthorized searchers.

**Dependencies** [FR-0030](#fr-0030), [FR-0203](#fr-0203), [FR-0206](#fr-0206), [FR-0214](#fr-0214), [FR-0217](#fr-0217), [FR-0218](#fr-0218), [FR-0232](#fr-0232)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0230"></a>
### FR-0230 · Social Network Notifications

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Notify users of membership requests and approvals, club role changes, and schedule changes or cancellations for events they chose. Reminders and relevant series changes are optional. Show dashboard notices and email per user preferences.

**Acceptance criterion** Trigger all required events and verify the corresponding dashboard notices. With differing email settings, supplementary delivery follows personal preferences.

**Dependencies** [FR-0058](#fr-0058), [FR-0162](#fr-0162), [FR-0207](#fr-0207), [FR-0208](#fr-0208), [FR-0215](#fr-0215), [FR-0216](#fr-0216), [FR-0218](#fr-0218)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0231"></a>
### FR-0231 · Social Network Moderation

**Status** Accepted  
**Actors** Reporter and authorized social moderator  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Apply distinct social content and moderation rules. Support reporting driver and club profiles, events, races and series. Preserve existing confidentiality, traceability and conflict-of-interest principles. Detailed social moderation needs separate specification.

**Acceptance criterion** After specification approval, report each object type and verify private processing, an auditable outcome and blocked self-approval under the approved rules.

**Dependencies** [FR-0110](#fr-0110), [FR-0126](#fr-0126), [FR-0127](#fr-0127), [FR-0202](#fr-0202), [FR-0206](#fr-0206), [FR-0214](#fr-0214), [FR-0217](#fr-0217), [FR-0218](#fr-0218)  
**Related decisions** —  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0232"></a>
### FR-0232 · Social Network Privacy

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Keep directory privacy protections. Make public driver profiles voluntary, keep private account data out, allow personal visibility control, prevent precise personal location disclosure and continuous tracking, and support profile deletion and ending memberships and attendance. Assess historical attendance and personal race results separately under privacy planning.

**Acceptance criterion** Verify that signup publishes no profile or private fields. Set visibility, withdraw participation, leave a club and delete the public profile. Check location is neither tracked continuously nor exposed publicly.

**Dependencies** [FR-0045](#fr-0045), [FR-0061](#fr-0061), [FR-0202](#fr-0202), [FR-0203](#fr-0203), [FR-0207](#fr-0207), [FR-0216](#fr-0216)  
**Related decisions** [DEC-0032](../decisions/decision-register.md#dec-0032)  
**Related issues** —  
**Implementation status** Current status unverified.

<a id="fr-0233"></a>
### FR-0233 · Social Network Integration

**Status** Accepted  
**Actors** Drivers, club or series roles, public readers and authorized moderation or administration as applicable  
**Preconditions** Use the applicable profile, organizer, track, event or race record and its authorization or visibility. Implementation requires separate approval.

**Description and functional rules**

Reuse trackdb as authoritative directory independently of the chosen app architecture. Use the same stable IDs and consistent data with permanent race links, preserving rights and moderation. Do not build a competing track database.

**Acceptance criterion** Link a race to a directory track and update that track through ordinary moderation. The race retains the stable link, sees the approved values and gains no ability to bypass track rights.

**Dependencies** [FR-0016](#fr-0016), [FR-0020](#fr-0020), [FR-0087](#fr-0087), [FR-0113](#fr-0113), [FR-0201](#fr-0201), [FR-0217](#fr-0217)  
**Related decisions** [DEC-0033](../decisions/decision-register.md#dec-0033), [DEC-0032](../decisions/decision-register.md#dec-0032)  
**Related issues** —  
**Implementation status** Current status unverified.

## Approved priority for the next directory increment

Complete the directory contribution and maintenance workflow first. Use shared help with contextual guidance (FR-0166–FR-0171), simple work lists with separate role-based access, and shared forms and status handling for new track submissions and edits (FR-0063–FR-0083). Prioritize actionable counts for pending work (FR-0129 and FR-0145). Defer dedicated help search (FR-0172), detailed statistics, and an administration interface for recurring imports (FR-0141) until there is an operational need. Other release priorities remain open.

## Decisions reserved for later specification

The approved functions leave the final data model, frontend and backend architecture, geographic queries and full-text search, authentication and MFA mechanisms, organizational permissions, privacy and retention, map-provider selection, localization and notification infrastructure, product architecture of the social network, specific integrations, other delivery and release priorities and operating model open. Official race registration and social moderation need separate specifications. External provider research evaluates API availability and documentation, data access, authentication, terms and licensing, privacy, costs and limits, reliability, maintenance, dependency and product value.

Track photos, opening hours and usage fees are deferred. Deferred social features include friendships, following, activity feeds, posts, comments, reactions, direct messages, group chats, forums, vehicle profiles, setup data, racing statistics, championship standings, integrated timing, official race registration, payments and marketplaces.
