---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-design-documentation-and-production/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on coordinating world structure, content and environmental rules across teams.

The map says the bridge is open, the quest spreadsheet says it requires power, and an NPC route uses it before the player reaches the generator. The project has three versions of the same world rule.

Give the team a shared reference for connections and conditions.

## Useful world artifacts

| Artifact | What it records |
|---|---|
| World graph | Regions, routes, direction, access conditions and costs. |
| Region brief | Role, identity, goals, entry points and activity patterns. |
| State contract | Authoritative facts, transitions and persistence. |
| Content inventory | Locations, activity types, dependencies and owners. |
| Metrics reference | Character and camera requirements, travel assumptions. |
| Test matrix | Route, state, arrival and recovery cases. |

Use stable identifiers for locations and connections so a moved bridge doesn't require renaming every reference. Keep the current state contract linked to quests, AI navigation and world art. This doesn't mean every discipline must edit the same document.

### Keep a shared world change record

Suppose a designer proposes moving a bridge repair control from the ridge to the mill. The change looks small in a level editor, but it alters the route prerequisite, the discovery sequence and the locations from which the player can restore access.

Use a short record to establish the scope before asking every discipline to update its assets.

```markdown
World change:
Player-facing reason:
Affected locations and connections:
Current and proposed access conditions:
Required cues at each approach:
NPC and traversal capabilities:
Persistent facts and saved-state implications:
Objective and service dependencies:
Acceptance fixtures and responsible owners:
```

The world graph and the approved gate condition should agree. If an old map annotation still implies that the repair happens on the ridge, the new placement may create a navigation problem even when the interaction works correctly.

Review the dependency with level design, narrative and engineering. Art and audio need the updated cue locations, while QA needs both the previous failure case and the new expected routes. The designer should not need to manually reconcile independently authored copies of the same access rule across several documents.

Track candidate changes separately from approved production metrics. A region already in final art may depend on the old approach, so a change that improves a paper graph can carry significant implementation cost. The record helps the team evaluate that cost against the expected improvement to play.

## Prove the workflow

Build a representative region with actual traversal, environmental changes, NPC interactions and a save or return cycle. Measure what it takes to produce another region using the intended tools. Don't estimate the whole world from one hand-built showcase.

Engineers and technical designers can provide validation and visualization tools. Designers specify which data relationships matter and what an invalid result means. Production coordinates capacity and dependencies. See [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs specifications]], [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|vertical slices]] and [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI authoring and debugging]].

Joel Burgess's [*Level Design in a Day: How We Used Iterative Level Design to Ship Skyrim and Fallout 3*](https://www.gdcvault.com/play/1020171/) (GDC, 2014) is further reading on iterative production at world scale.

## Make a route contract the team can actually maintain

For [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]], give the lower connection a stable identifier, such as Route_Mill_Gatehouse. Use that identifier in design tools and tests rather than treating the display name as its identity.

| Field | Example |
|---|---|
| Identifier | Route_Mill_Gatehouse |
| Endpoints | Mill and Gatehouse |
| Direction | Both ways |
| Baseline travel cost | 2 abstract units |
| Access condition | Pump active |
| Design owner | World design |
| Dependencies | Pump state, geometry, gate cue, navigation |
| Required validation | Both approaches before and after activation |

When a level designer changes the geometry, the route's physical travel time may change while the abstract model still uses cost 2. Record which cost each representation describes. Don't silently replace a tuning model with measured seconds.

When the pump rule changes, the route contract gives quest, AI and environment teams a place to identify affected content. The designer defines the intended rule, engineering owns reliable implementation, and QA helps verify the actual cases. Production needs to know the resulting dependencies before committing the schedule.

Test the workflow on one working region before expanding it. Joel Burgess's GDC 2014 [*Level Design in a Day: How We Used Iterative Level Design to Ship Skyrim and Fallout 3*](https://www.gdcvault.com/play/1020171/) presentation provides useful production context. See [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Data Identity References and Migration]], [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|Acceptance Criteria and Working with QA]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Specify shared spatial assumptions

A creature encounter should not need its own undocumented navigation rules every time a new area is authored. In [[Game Design/AI and NPC Behavior Design/AI and World System Integration#Coordinate a lure with the environment\|the Marsh Warden lure proposal]], describe which surfaces are traversable, which screens block vision, how creature routes are authored and where the tool may be placed. A requirement about visual occlusion does not automatically define navigation or sound propagation.

| Content question | Required handoff |
|---|---|
| Can the creature reach the source? | Supported navigation setup and known fallback |
| Can the player observe the response? | Readable sightlines or approved alternate cues |
| Can the player place the lure? | Placement rules and invalid cases |
| Can a second author make the encounter? | Example layout, constraints and validation evidence |

World, level and AI designers agree on spatial assumptions. Art checks that collision and visual treatment are consistent with the intended affordances. Engineering owns the underlying queries and implementation constraints. Test the example and a second layout before expanding content.

If a new obstacle type violates an assumption, record the change where other content authors can discover it. See [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness#Hand off the second placement\|the handoff test]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks#Preserve a small set of integration fixtures\|regression fixtures]].


## Track which validation fixtures a world change invalidates

Suppose a team changes a pump-dependent route so it also requires a repaired bridge. The existing route keeps its stable identifier. Its access predicate changes from pump active to pump active AND bridge repaired.

| Pump active | Bridge repaired | Previous access | Proposed access |
|---|---|---|---|
| No | No | Closed | Closed |
| No | Yes | Closed | Closed |
| Yes | No | Open | Closed |
| Yes | Yes | Open | Open |

Only one of the four Boolean combinations changes its expected route result. That does not mean only one test or asset is affected. A quest that assumes pump activation is sufficient, a navigation link, a route marker and a return-path fixture may all depend on that combination.

Separate the direct change in the rule from the work of bringing its consumers into agreement. Identify which fixtures need new expected results, which need to be rerun without changing their expectations, and which are unrelated. A test that still expects the previous rule may be revealing an outdated contract rather than an implementation defect.

For the proposal, record:

- The stable route identifier and approved access predicate.
- The player-facing purpose of the additional requirement.
- Each known consumer of the access fact and its responsible owner.
- The expected results for the four combinations, including saved-state restoration.
- The route and objective reachability checks needed before approval.

The example is a hypothetical contract change, not a modification to Tidebreak Basin. Review the complete journey before accepting the proposal. See [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression fixtures]] and [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating|progression dependencies]].
