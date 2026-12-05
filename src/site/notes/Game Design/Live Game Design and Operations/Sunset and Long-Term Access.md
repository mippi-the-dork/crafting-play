---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/sunset-and-long-term-access/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Sunsetting is the planned end of a game's ongoing service or a feature. It may be a business or technical requirement, but players experience it as a change to something they have spent time on and may have purchased.

## Inventory dependencies

| Dependency | Design question |
|---|---|
| Account service | Can a player still access local play? |
| Matchmaking | Is there a supported alternate mode? |
| Progression | What remains usable? |
| Paid and earned content | What access was promised? |
| Events | Can content be archived or clearly retired? |
| Community records | What can be exported safely? |

Don't assume an offline version is technically or legally possible. Work with engineering, security, product and responsible legal and policy owners. Assess what can function without the service and communicate limits before shutdown.

## Make the final experience intentional

State which activities end, which rewards remain claimable and which records can still be accessed. Avoid adding temporary commitments that can't be honored. Consider an archive, a final replay opportunity or supported local play when feasible.

Plan well before closure. Data ownership, compatibility and service dependencies established early can determine what is possible later.

Read [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]], [[Game Design/Live Game Design and Operations/Live Content Cadence and Roadmaps\|Live Content Cadence and Roadmaps]] and [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]]. Further study: Ignacio Abia Carrasco, *From Live to Sunset: Automating Live-Ops and Game Services* (GDC 2021).

## Map the dependencies before promising an offline mode

Imagine a cooperative game that supports a solo mission but stores inventory and mission eligibility on a service. The level itself can run locally. That doesn't mean the whole solo experience works without the service.

| Dependency | Possible end-of-service treatment |
|---|---|
| Mission assets | Preserve a supported local version if feasible |
| Unlock validation | Design a safe local eligibility policy |
| Account inventory | Evaluate permitted migration or alternate access |
| Shared market | Retire transactions with a clear cutoff |
| Friend presence | Remove or disable unavailable functionality |

Prototype a launch with the relevant services unavailable. Watch for infinite loading screens, missing menus, failed saves and objectives that never resolve. A local version may need a new design and verification effort, not just a switch in the launcher.

Plan the last active event around a clearly communicated claim window. Avoid a reward that requires a service which disappears before players can use it. Explain any limitations of exports and archival material without implying that players must retain private records themselves.

Use [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]] to reason about the last supported release and [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Game State Across Saves and Sessions]] to review data dependencies.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
