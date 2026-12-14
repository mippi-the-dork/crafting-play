---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/sunset-and-long-term-access/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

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

Read [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]], [[Game Design/Live Game Design and Operations/Live Content Cadence and Roadmaps\|Live Content Cadence and Roadmaps]] and [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]]. Further study: Ignacio Abia Carrasco, [*From Live to Sunset: Automating Live-Ops and Game Services*](https://www.gdcvault.com/play/1027079/From-Live-to-Sunset-Automating) (GDC 2021).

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

### Distinguish preserved content from preserved functionality

Imagine a game whose local installation includes every mission map. Launching a mission still requires an account entitlement, a remotely supplied configuration and a service response that initializes the player's inventory.

```mermaid
flowchart TD
    A[Launch game] --> B[Resolve entitlement]
    B --> C[Load supported configuration]
    C --> D[Initialize character state]
    D --> E[Enter local mission]
```

Keeping the mission assets available does not establish that the player can reach the mission. Each preceding dependency needs an approved supported behavior if the original service will no longer be available.

For a proposed final build, trace one complete player journey, including launch, loading a character, completing an activity, resolving progress and exiting. Identify which steps can be supported locally and which depend on unavailable data or services.

Do not describe a proposed offline mode as available until engineering has established its feasibility and the relevant entitlement and legal requirements have been reviewed. Some features may have to remain unavailable even if a useful subset of the game can be preserved.

Test a representative old account and a supported fresh installation where applicable. State the limitations clearly, including which progression, cooperative activities or records survive. The objective is to establish what players can actually do, rather than treating the presence of content files as proof of long-term access.

## Dependency worksheet for a final supported build

Before proposing a final playable version, choose one representative player journey. For example, launch the game, select a saved character, enter a solo mission, complete it, receive a reward and leave. Trace each step to the systems it depends on.

```mermaid
flowchart TD
    A[Launch] --> B[Account access]
    B --> C[Load character]
    C --> D[Mission eligibility]
    D --> E[Mission simulation]
    E --> F[Save result]
```

This is a journey through the dependencies, not a proposed backend architecture. A single dependency can affect several steps. If the account service is unavailable, the whole journey may stop even though missions themselves run locally.

| Dependency | Test with service absent |
|---|---|
| Account and entitlement | Launch and select owned content |
| Server simulation | Start and complete a mission |
| Persistent storage | Save and reload |
| Content distribution | Load required local assets |
| Matchmaking | Enter supported solo activity |

For each dependency, identify which part of the experience is actually possible without the service. Separate a missing feature from a failure that prevents the rest of the game working. Disable unavailable functions with clear explanations rather than leaving them to time out every time the player selects them.

### Copy-ready dependency record

```text
Player action:
Required service or asset:
What fails when unavailable:
Proposed supported behavior:
Existing account and progress treatment:
Design acceptance criteria:
Engineering feasibility:
Legal and entitlement review:
Operations and support requirements:
Approval status:
```

Don't announce local play, migration or continuing access until the responsible teams have verified feasibility and the rights to provide it. Design can specify what a coherent final experience would look like. Engineering, legal, production and operations determine what can actually be supported.

## Test the final supported journey after a fresh installation

A fictional game stores solo mission assets locally. Its final supported build is intended to retain solo play for eligible owners, including saving and loading local progress. The previous release used a service to initialize a new character and retrieve the active mission rules.

The team prepares two test environments. The first contains an existing character and a cached configuration. The second is a clean installation with no character or cached rules. Both use an approved way to establish entitlement and have no connection to the retiring gameplay services.

| Player action | Existing installation | Fresh installation |
|---|---|---|
| Load local mission assets | Works | Works |
| Initialize character | Existing save works | Fails if service still required |
| Resolve mission rules | Cached rules work | Fails if no supported local rules |
| Complete and save mission | Requires verification | Cannot reach mission until dependencies resolved |

Passing the existing-installation test alone is insufficient for a product that promises supported fresh installations. Conversely, passing the fresh-installation test does not establish that an old save can be loaded without losing progress.

The final build needs an approved source of initial character state and mission rules if those functions are within its intended scope. It also needs a policy for older saves that reference unavailable content. The precise implementation and entitlement mechanism require engineering and responsible legal and product review.

Repeat the journey after restarting the game, creating a new character and loading an older supported save. Verify that required content is actually present and that progress persists. Confirm unavailable modes produce understandable responses rather than blocking unrelated local play.

Use [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility|Feature Rollouts and Compatibility]] to establish supported saved-state transitions and [[Game Design/Technical Game Design/Game State Across Saves and Sessions|Game State Across Saves and Sessions]] to define persistent state. Do not promise fresh-installation access before the responsible teams have established distribution and entitlement feasibility.
