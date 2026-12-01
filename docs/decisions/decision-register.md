# Decision register

[Deutsch](decision-register.de.md)

| Status | Version | Last updated | Language |
| --- | --- | --- | --- |
| Accepted | 2.0 | 2026-11-30 | English (en), authoritative |

This register records the project owner's decisions. `DEC-0018` remains visible as a superseded decision. The date above applies to the document revision. [Decision management and open decisions](README.md)

| ID | Decision | Status | Documentation |
| --- | --- | --- | --- |
| <a id="dec-0001"></a>`DEC-0001` | Project name: trackdb | Accepted | [Reference](../governance/project-organization.md) |
| <a id="dec-0002"></a>`DEC-0002` | Domain: trackdb.org | Accepted | [Reference](../governance/project-organization.md) |
| <a id="dec-0003"></a>`DEC-0003` | Community-maintained RC racing track directory | Accepted | [Reference](../governance/project-organization.md) |
| <a id="dec-0004"></a>`DEC-0004` | GitHub as the single source of truth | Accepted | [Reference](../governance/project-organization.md) |
| <a id="dec-0005"></a>`DEC-0005` | Google Drive for supplementary project materials | Accepted | [Reference](../governance/project-organization.md) |
| <a id="dec-0006"></a>`DEC-0006` | Firebase as application infrastructure | Accepted | [Reference](../governance/project-organization.md) |
| <a id="dec-0007"></a>`DEC-0007` | Original project licensing model | Superseded by `DEC-0034` | [Successor decision](#dec-0034) |
| <a id="dec-0008"></a>`DEC-0008` | Google Material Design 3 | Accepted | [Reference](../design/guidelines.md) |
| <a id="dec-0009"></a>`DEC-0009` | English as the default language | Accepted | [Reference](../governance/language-policy.md) |
| <a id="dec-0010"></a>`DEC-0010` | German as the second project language | Accepted | [Reference](../governance/language-policy.md) |
| <a id="dec-0011"></a>`DEC-0011` | Bilingual project documentation | Accepted | [Reference](../governance/language-policy.md) |
| <a id="dec-0012"></a>`DEC-0012` | English-only technical development communication and artifacts as specified in the language policy | Accepted | [Reference](../governance/language-policy.md) |
| <a id="dec-0013"></a>`DEC-0013` | Information hierarchy | Accepted | [Reference](../governance/project-organization.md#information-hierarchy) |
| <a id="dec-0014"></a>`DEC-0014` | Decision management | Accepted | [Reference](README.md) |
| <a id="dec-0015"></a>`DEC-0015` | Development workflow | Accepted | [Reference](../governance/project-instructions.md#development-workflow) |
| <a id="dec-0016"></a>`DEC-0016` | ChatGPT project instructions | Accepted | [Reference](../governance/project-instructions.md) |
| <a id="dec-0017"></a>`DEC-0017` | Chat organization | Accepted | [Reference](../governance/project-instructions.md#chatgpt-project-chats) |
| <a id="dec-0018"></a>`DEC-0018` | IBM Plex as mandatory project typeface | Superseded | [Reference](../design/guidelines.md) |
| <a id="dec-0019"></a>`DEC-0019` | Documentation structure | Accepted | [Reference](../README.md) |
| <a id="dec-0020"></a>`DEC-0020` | Repository agent instructions | Accepted | [Reference](../../AGENTS.md) |
| <a id="dec-0021"></a>`DEC-0021` | Conversation archiving in native Google Docs | Accepted | [Reference](../governance/project-instructions.md#conversation-archiving) |

## Functional requirements decisions

The following decisions were accepted in “04 · Requirements”. The owner confirmed the initial status-filter behavior during consolidation.

<a id="dec-0022"></a>
### DEC-0022 · International rollout

**Status** Accepted  
**Source** §7.5, §7.16

Design for international tracks from the start. Expand data coverage through Germany, Western Europe, the United States and then worldwide.

**Requirements** [FR-0010](../requirements/functional.md#fr-0010), [FR-0155](../requirements/functional.md#fr-0155)

<a id="dec-0023"></a>
### DEC-0023 · Initial nearby results

**Status** Accepted  
**Source** §7.5, §7.7 and owner confirmation during consolidation

Start with a cross-border straight-line radius of 100 km around an approximate location, with a manual fallback and no fixed result-count cap. Apply the default status filter from first entry: active and temporarily closed tracks are visible. Permanently closed tracks require explicit filter selection and remain reachable by stable direct link.

**Requirements** [FR-0016](../requirements/functional.md#fr-0016), [FR-0018](../requirements/functional.md#fr-0018), [FR-0019](../requirements/functional.md#fr-0019), [FR-0029](../requirements/functional.md#fr-0029), [FR-0031](../requirements/functional.md#fr-0031), [FR-0034](../requirements/functional.md#fr-0034)

<a id="dec-0024"></a>
### DEC-0024 · Independent published records

**Status** Accepted  
**Source** §7.5–7.8

Each distinct track gets its own stable record even at a shared physical site. Directory and map use the same published data. Complete public information is shown directly in the list and on marker selection.

**Requirements** [FR-0014](../requirements/functional.md#fr-0014), [FR-0015](../requirements/functional.md#fr-0015), [FR-0020](../requirements/functional.md#fr-0020), [FR-0028](../requirements/functional.md#fr-0028), [FR-0043](../requirements/functional.md#fr-0043)

<a id="dec-0025"></a>
### DEC-0025 · Track classification and fields

**Status** Accepted  
**Source** §7.6–7.7

Require one type, one environment and at least one surface. Scale and power source are optional, and surfaces, scales and power sources support multiple values. Track length and width are optional. Photos, opening hours and usage fees are deferred.

**Requirements** [FR-0022](../requirements/functional.md#fr-0022), [FR-0027](../requirements/functional.md#fr-0027), [FR-0032](../requirements/functional.md#fr-0032)

<a id="dec-0026"></a>
### DEC-0026 · Track editing and initial rights

**Status** Accepted  
**Source** §7.4, §7.10–7.12

Allow multiple equal owners, including no owners. A new track's submitter automatically receives editing rights at publication. Updates by track owners require moderation. Only administration grants, transfers or revokes rights, apart from automatic initial grants and voluntary relinquishment.

**Requirements** [FR-0003](../requirements/functional.md#fr-0003), [FR-0007](../requirements/functional.md#fr-0007), [FR-0072](../requirements/functional.md#fr-0072), [FR-0080](../requirements/functional.md#fr-0080), [FR-0087](../requirements/functional.md#fr-0087), [FR-0093](../requirements/functional.md#fr-0093), [FR-0094](../requirements/functional.md#fr-0094), [FR-0095](../requirements/functional.md#fr-0095), [FR-0096](../requirements/functional.md#fr-0096)

<a id="dec-0027"></a>
### DEC-0027 · Verification and MFA

**Status** Accepted  
**Source** §7.9, §7.15

Verify email before protected contribution. Require MFA for moderation and administration and offer it optionally to ordinary accounts where supported. Details remain for the security and architecture concepts.

**Requirements** [FR-0053](../requirements/functional.md#fr-0053), [FR-0062](../requirements/functional.md#fr-0062), [FR-0133](../requirements/functional.md#fr-0133)

<a id="dec-0028"></a>
### DEC-0028 · Moderation and administration

**Status** Accepted  
**Source** §7.13–7.15, §7.20

Keep moderation and administration independently assignable. Review submissions and reports with traceable decisions. Administration manages accounts, roles and track rights and provides separately authorized exceptional deletion and privacy workflows.

**Requirements** [FR-0008](../requirements/functional.md#fr-0008), [FR-0110](../requirements/functional.md#fr-0110), [FR-0113](../requirements/functional.md#fr-0113), [FR-0126](../requirements/functional.md#fr-0126), [FR-0130](../requirements/functional.md#fr-0130), [FR-0133](../requirements/functional.md#fr-0133), [FR-0135](../requirements/functional.md#fr-0135), [FR-0139](../requirements/functional.md#fr-0139)

<a id="dec-0029"></a>
### DEC-0029 · Map and location

**Status** Accepted  
**Source** §7.8

Retain Google Maps initially subject to privacy review. Load the map when explicitly opened and preserve directory use if it fails. Precise location requires explicit action and permission, and continuous tracking is excluded.

**Requirements** [FR-0040](../requirements/functional.md#fr-0040), [FR-0044](../requirements/functional.md#fr-0044), [FR-0045](../requirements/functional.md#fr-0045), [FR-0048](../requirements/functional.md#fr-0048), [FR-0050](../requirements/functional.md#fr-0050)

<a id="dec-0030"></a>
### DEC-0030 · Language and regional preferences

**Status** Accepted  
**Source** §7.16

Support English and German initially. Language, regional formatting and units are independent. Store metric values internally and release only complete locales, with English fallback for missing individual translations.

**Requirements** [FR-0148](../requirements/functional.md#fr-0148), [FR-0152](../requirements/functional.md#fr-0152), [FR-0158](../requirements/functional.md#fr-0158), [FR-0161](../requirements/functional.md#fr-0161), [FR-0163](../requirements/functional.md#fr-0163)

<a id="dec-0031"></a>
### DEC-0031 · External source and access boundaries

**Status** Accepted  
**Source** §7.18

Trackdb remains authoritative for track data and rights. External changes require validation and moderation. Public API and exports, provider selection and external submission integration require separate approval. Published records are not directly writable by external applications.

**Requirements** [FR-0184](../requirements/functional.md#fr-0184), [FR-0189](../requirements/functional.md#fr-0189), [FR-0191](../requirements/functional.md#fr-0191), [FR-0193](../requirements/functional.md#fr-0193), [FR-0194](../requirements/functional.md#fr-0194), [FR-0196](../requirements/functional.md#fr-0196), [FR-0199](../requirements/functional.md#fr-0199), [FR-0200](../requirements/functional.md#fr-0200)

<a id="dec-0032"></a>
### DEC-0032 · Social participation and registration

**Status** Accepted  
**Source** §7.19–7.20

Public driver profiles are voluntary and directory access remains independent. Races reference an existing directory track. Social attendance is separate from official registration and derives season and series attendance only from the actual selected races, subject to visibility.

**Requirements** [FR-0201](../requirements/functional.md#fr-0201), [FR-0202](../requirements/functional.md#fr-0202), [FR-0217](../requirements/functional.md#fr-0217), [FR-0218](../requirements/functional.md#fr-0218), [FR-0220](../requirements/functional.md#fr-0220), [FR-0221](../requirements/functional.md#fr-0221), [FR-0222](../requirements/functional.md#fr-0222), [FR-0232](../requirements/functional.md#fr-0232), [FR-0233](../requirements/functional.md#fr-0233)

<a id="dec-0033"></a>
### DEC-0033 · Core scope and extensions

**Status** Accepted  
**Source** §7.3, §7.18–7.19

The community-maintained directory, including its management and public information functions, is the core product. External racing integrations and social networking are prospective extensions subject to separate implementation approval. The standalone or integrated deployment of the social network remains open.

**Requirements** [FR-0010](../requirements/functional.md#fr-0010), [FR-0184](../requirements/functional.md#fr-0184), [FR-0201](../requirements/functional.md#fr-0201), [FR-0233](../requirements/functional.md#fr-0233)

## Accepted review clarifications

Section 7.20 was approved with all eight clarifications. These clarify existing requirements and retain their RC identifiers.

<a id="rc-0001"></a>
### RC-0001 · Account Suspension and Track Ownership

**Status** Accepted

An active account can use assigned rights. Suspension makes the rights temporarily ineffective. Reinstatement restores them unless separately revoked. Deletion revokes them permanently.

**Requirements** [FR-0059](../requirements/functional.md#fr-0059), [FR-0060](../requirements/functional.md#fr-0060), [FR-0095](../requirements/functional.md#fr-0095), [FR-0134](../requirements/functional.md#fr-0134)

<a id="rc-0002"></a>
### RC-0002 · Language Preference Precedence

**Status** Accepted

Evaluate explicit language URL, account preference, local preference, browser languages and English fallback in that order. Opening a language URL does not change a stored preference.

**Requirements** [FR-0149](../requirements/functional.md#fr-0149), [FR-0150](../requirements/functional.md#fr-0150), [FR-0151](../requirements/functional.md#fr-0151), [FR-0165](../requirements/functional.md#fr-0165)

<a id="rc-0003"></a>
### RC-0003 · Moderation Conflict of Interest

**Status** Accepted

Self-approval remains prohibited without exception. Regular operation of all moderation functions requires at least two independent moderators. There is no bypass.

**Requirements** [FR-0121](../requirements/functional.md#fr-0121), [FR-0126](../requirements/functional.md#fr-0126)

<a id="rc-0004"></a>
### RC-0004 · Permanent Deletion and Stable URLs

**Status** Accepted

Active records display the entry. Temporarily closed records display the entry and status. Permanently closed records display the archived entry. Merged records redirect to the canonical record. Removed and deleted records display generic unavailability without disclosing removed information or personal data subject to deletion.

**Requirements** [FR-0016](../requirements/functional.md#fr-0016), [FR-0029](../requirements/functional.md#fr-0029), [FR-0122](../requirements/functional.md#fr-0122), [FR-0123](../requirements/functional.md#fr-0123), [FR-0124](../requirements/functional.md#fr-0124), [FR-0139](../requirements/functional.md#fr-0139)

<a id="rc-0005"></a>
### RC-0005 · Race Series and Seasons

**Status** Accepted

Distinguish persistent series, individual seasons and races. A selected race derives participation in its season and parent series only, without enrollment in other races or seasons.

**Requirements** [FR-0218](../requirements/functional.md#fr-0218), [FR-0219](../requirements/functional.md#fr-0219), [FR-0220](../requirements/functional.md#fr-0220), [FR-0221](../requirements/functional.md#fr-0221), [FR-0226](../requirements/functional.md#fr-0226)

<a id="rc-0006"></a>
### RC-0006 · Track Operation and Track Ownership

**Status** Accepted

Distinguish actual facility operation, individual edit rights, club association and organizational record maintenance. A club association grants no editing rights. Editing rights confer no operational or legal ownership.

**Requirements** [FR-0023](../requirements/functional.md#fr-0023), [FR-0087](../requirements/functional.md#fr-0087), [FR-0211](../requirements/functional.md#fr-0211), [FR-0212](../requirements/functional.md#fr-0212)

<a id="rc-0007"></a>
### RC-0007 · Participation Privacy

**Status** Accepted

Derived season and series participation follows the allowed visibility of the underlying race participation. Public derived relationships must not expose private participation.

**Requirements** [FR-0203](../requirements/functional.md#fr-0203), [FR-0216](../requirements/functional.md#fr-0216), [FR-0221](../requirements/functional.md#fr-0221), [FR-0223](../requirements/functional.md#fr-0223), [FR-0226](../requirements/functional.md#fr-0226)

<a id="rc-0008"></a>
### RC-0008 · Administrative Data Access

**Status** Accepted

Use specifically authorized functions for privacy and administrative deletion. They do not grant general access to confidential moderation records.

**Requirements** [FR-0110](../requirements/functional.md#fr-0110), [FR-0135](../requirements/functional.md#fr-0135), [FR-0139](../requirements/functional.md#fr-0139), [FR-0140](../requirements/functional.md#fr-0140)

<a id="dec-0034"></a>
### DEC-0034 · Commercial reuse of track data and texts

**Status** Accepted  
**Approved** 2026-12-02

CC BY-SA 4.0 replaces CC BY-NC-SA 4.0 for track data cleared for publication, documentation, and standalone editorial texts. The other license assignments from `DEC-0007` continue to apply. [Licensing policy](../product/licensing.md)
