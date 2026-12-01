# Product vision

[Deutsch](vision.de.md)

| Status | Version | Last updated | Language |
| --- | --- | --- | --- |
| Accepted | 1.0 | 2026-12-01 | English (en), authoritative |

The project owner approved the Phase 10.4 product vision on 2026-12-01, following the revision to its funding principle. Future capabilities and examples describe product direction. Implementation, detailed specifications and open design choices require their own decisions. The [functional requirements](../requirements/functional.md) define the approved functional scope.

## 10.4.1 – Vision statement

trackdb connects the world of RC motorsport through a free, community-driven, inclusive and internationally oriented platform that brings together people, race tracks, clubs, racing series, events and sporting activities.

Active participation, personal experiences and community engagement take precedence over sporting performance and competitive achievements.

By providing accessible and reusable data, trackdb aims to establish the foundation for a broader digital RC motorsport ecosystem.

## 10.4.2 – Product direction

The community-maintained race track directory forms the foundation. Over time, trackdb aims to support information, organization and social connections across RC motorsport. Tracks are places to meet and hold events, with links to the people and organizations that use them. The platform should make those connections visible and support people in taking part in the hobby.

## 10.4.3 – Information quality and accessibility

Present essential track information where people can find, understand and compare it quickly. Keep the data accurate, current and complete. Organize and prioritize it around what people need to decide where and how to drive.

## 10.4.4 – International outlook

Design for international use from the outset. Account for language, culture and organizational differences as geographic coverage expands from Germany to Western Europe, the United States and other regions.

## 10.4.5 – Inclusion

Support people exploring the hobby, newcomers, recreational and competitive drivers, children and young people, families, clubs, organizers, track operators and external projects. People should have a place in the community regardless of experience, financial means, age, gender, background or physical ability.

## 10.4.6 – Community participation

Enable people to add tracks, update information, report errors, manage track profiles, organize events and contribute to software development. Give the community ways to take responsibility for the platform's operation, data quality and development.

## 10.4.7 – Accessible and reusable data

Make structured track data reusable through documented interfaces and suitable licensing. Potential uses include club and series websites, race management systems, navigation tools, RC motorsport portals, external applications and statistical analysis. Reuse can increase the shared incentive to keep the data accurate and current. The [approved licensing policy](licensing.md) governs reuse, including CC BY-NC-SA 4.0 for the race track database.

## 10.4.8 – Purpose and funding

trackdb exists to create and sustain a shared public benefit for the RC motorsport community. The project aims to follow open-source and open-data principles as far as possible and is to be funded exclusively by voluntary donations.

## 10.4.9 – Connected capabilities

The track directory, driver profiles, clubs, racing series, events, timing and results, social network, gamification, and data interfaces should share a common information base. Their connections describe the product concept. The technical data model requires a separate specification.

## 10.4.10 – Race track directory

The public directory should provide value on its own and be usable independently of the social network. A track profile can eventually connect track characteristics, location, access, facilities and contacts with clubs, visits, check-ins, events, series, official results, personal bests and community activities.

## 10.4.11 – Personal profiles

Profiles should reflect drivers' experiences, interests, activities and connections. Possible content includes personal details, visited tracks and a personal map, check-ins, club memberships, series and event participation, contributions, milestones, transponder numbers, official results, personal bests and an activity history. Profile content and visibility require further specification, including privacy rules.

## 10.4.12 – Clubs and communities

Drivers should be able to organize in clubs. Clubs can represent existing communities and may eventually maintain profiles, organize members, manage tracks, run events and organize series together.

## 10.4.13 – Racing series and events

Clubs should be able to organize standalone events and collaborate on series. A series can include several rounds at different race tracks. Events connect organizers, tracks, drivers, racing classes and official results. Drivers should be able to discover events, read event announcements and organize their participation. Related activities can appear in the relevant profiles.

## 10.4.14 – Timing and official results

Integrate data from existing timing and race management systems. Drivers may store transponder numbers in their profiles. Only official event results may be linked to driver profiles through those numbers. Free practice outside an official event is outside this linkage.

Associate each official result with its event or round, racing class and series where applicable, together with the track, date, organizer, driver, transponder and relevant results or lap times. A driver may use the same transponder in several classes or series. A stored number alone cannot establish entitlement to all historical results for that number.

The vision distinguishes a driver's overall personal best at a track from their personal best there in a specific class. For example, a lap of 11.6 seconds beats a class best of 11.9 seconds. If the driver already recorded 10.8 seconds in another class, the activity should report a class-specific personal best. Series, series-class and event personal bests remain proposals. Track layouts and directions may affect comparisons. The comparison rules remain open.

Specify result provenance, import permissions, verification of transponder associations, shared and resold transponders, corrections, duplicate imports, privacy and usage rights before implementation.

## 10.4.15 – Social network

Build social connections around actual participation in RC motorsport. Activities can be recorded manually or derived from linked data, for example check-ins, event or series participation, official results, personal bests, race announcements, club membership, track updates and milestones. Decide which activities appear in which views and under what publication conditions in a later specification.

## 10.4.16 – Gamification

Recognize participation, discovery, personal development and community contributions before competitive results. Visiting and checking in at twelve distinct tracks should carry greater weight than winning a series. Activity should be more prominent on a profile than placements, wins or championships.

Possible forms of recognition include milestones for visits, event participation, community involvement, data contributions and personal improvement. Provide varied ways to earn recognition so that access to money, mobility, physical ability or free time does not systematically determine standing. Categories, points, awards and the precise profile order remain open.

## 10.4.17 – Long-term network effect

High-quality track data helps drivers find places to race. More participation makes trackdb useful to clubs and organizers. Events, official results, check-ins and contributions then improve the quality and relevance of information for the community and external applications.

## 10.4.18 – Strategic product principles

The vision prioritizes community benefit, useful information, participation, inclusion, international use, community-maintained data, data reuse, interoperability, sustainable operation and gradual development from the track directory. Detailed product principles remain for Phase 10.8.

## 10.4.19 – Summary

trackdb aims to create shared digital infrastructure for RC motorsport. The race track directory is the starting point for connecting the people, organizations, events and official results that make up the hobby. The platform should help people find tracks, take part, share experiences, contribute to the community and build on reusable data.
