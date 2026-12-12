---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/level-design-documentation/","dg-note-properties":{}}
---

> **Status: Polished.** A practical reference for communicating level design intent and production requirements.

A level document should help a team make a playable space. It isn't a novel describing a perfect walkthrough. The player can arrive from another direction, skip a fight or spend ten minutes looking for a route. Document the conditions that matter rather than pretending you can predict every action. For a room that depends on a sequence of state changes, see [[Game Design/Puzzle Design/Puzzle Documentation and Production\|puzzle documentation]]. When authoring reusable modules, [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|procedural authoring tools]] covers how to preserve manual edits and document dependencies.

## Start with the brief

| Field | Example from [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] |
|---|---|
| Player goal | Restore the relay and escape |
| Intended experience | Choose between a quick exposed crossing and a sheltered detour |
| Core rules | Timed travel, energy costs, relay activation and exit conditions |
| Required areas | Entry, junction, alternate approaches, relay and exit |
| Optional content | Storage room with salvage |
| Dependencies | Hazard communication, resource counters, interactable relay, objective state |
| Scope constraints | One short prototype, no final art, no live AI required |

This is the minimum information needed to start deciding what to build. Use [[Game Design/Level and Encounter Design/Level Design Fundamentals\|level design fundamentals]] to identify the purpose and [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|the Concept Stress-Test]] to identify risky assumptions.

## Use different artifacts for different questions

A layout drawing shows where areas connect and how space is organized. A progression graph shows which actions and states are required. An encounter sheet describes behavior within a space. A metrics sheet records geometry and gameplay constraints. A beat plan describes intended changes in activities over time.

Don't force all of that into a single drawing. A map crowded with twenty annotations becomes hard to use. Separate the documents when it helps, but use shared names and IDs so the team knows which area each item refers to.

| Artifact | Include |
|---|---|
| Layout | Area labels, scale if applicable, entrances, connections and barriers |
| Critical-path graph | Required objectives, conditions, branches and return routes |
| Encounter details | Entry conditions, pressure, options, resolution and reset behavior |
| Metrics | Dimensions, units, test conditions and ownership |
| Beat plan | Expected activity, transitions and intended pressure changes |
| Issue record | Evidence, proposed change, owner and verification step |

## Agree on what must survive production

A blockout can change as art is introduced. Specify functional relationships, not just coordinates. If the player must be able to see the relay from the junction, describe that requirement and where it should be tested. If a wall needs to block the scanner, identify the rule and relevant collision or detection test.

An environment artist may find a better visual solution without changing the gameplay requirement. If a geometry change affects the intended behavior, discuss and test the change rather than treating either the blockout or art as untouchable.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]] for shared interactions. Level documents should refer to those definitions, not create a slightly different version of the same door for each room.

## Acceptance criteria and open questions

| Test | Expected |
|---|---|
| Enter the junction | Both intended route options are available and their costs can be understood |
| Complete either valid path | Relay can be reached and activated |
| Visit optional store | Can return to the main route if enough resources remain |
| Attempt exit before activation | Exit remains unavailable and explains the condition |
| Load a checkpoint | Relevant objective and resource states are preserved |

These are behavior checks. Observe actual play separately to find out whether the choices are useful and whether the space supports the intended experience.

Record which questions are still open. A provisional width isn't an approved metric. A rough estimate of travel duration isn't a performance target. Make the distinction visible so other people don't build expensive work on an untested assumption.

## Track the effect of a change across artifacts

In Relay Annex, the hall connects to the storage room. Suppose art proposes moving the store entrance to the yard to improve the composition. That is not merely moving a door. It changes the progression graph and which route supports the optional objective.

Before approving the move, check the [[Game Design/Level and Encounter Design/Level Design Practice Exercise#Verify the routes|original route ledger]]. Update the graph and define the new connection costs before calculating new outcomes. The old ledger cannot verify the new layout. If only the visual placement changes and the graph is preserved, test that players can still find and use the connection.

Use one shared identifier for the affected connection in the layout, issue record and acceptance fixture. A sketch can change without breaking the link between the documents.

### Copy-ready change record

```text
Area and connection ID:
Current functional requirement:
Proposed change:
Layout or rule change:
Affected artifacts and shared contracts:
Open decisions and owner:
Acceptance fixtures:
Player test question:
Review result:
```

Use [[Game Design/Game Design Production and Collaboration/Managing Design Changes|Managing Design Changes]] when the change affects another discipline's work. The level designer owns the spatial intent, not every supporting implementation.

## Exercise: hand off a small space

Write a one-page brief and draw the layout of one room. Include three functional requirements and five acceptance tests. Give it to someone else to build a blockout. Where their version differs from yours, determine whether it breaks the intended behavior or simply represents a valid alternative.


## Document the spatial contract without freezing the blockout

A level designer needs a room where players can observe a hazard, choose one of two approaches and reach a required interaction. The exact wall positions are still being explored. A specification that mandates every dimension too early can make ordinary iteration unnecessarily expensive.

Record the requirements that other disciplines and dependent content need to rely on, and distinguish them from current implementation choices.

| Category | Example |
|---|---|
| Player-facing requirement | Both routes can be discovered before committing |
| Shared metric | The approved controller can pass through required openings |
| Current blockout choice | Observation balcony is on the north side |
| Open question | Whether the balcony provides adequate camera framing |
| Acceptance fixture | Approach the junction using each supported entrance |

When the balcony moves, the designer may not need approval for a new creative direction. But if the move removes the observation opportunity or changes a required route, the affected contract needs review.

Include an annotated overhead layout for connections and an approach view for visibility. Neither needs final art. Attach the relevant movement configuration or link to its maintained specification rather than duplicating every controller value.

Record the limits of the evidence. A successful navigation test does not establish that AI, animation, collision and accessibility all work in the space.

Use [[Game Design/Game Design Production and Collaboration/Game Design Documentation|documentation]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness|feature handoff]] to establish which decisions need to remain stable for other authors.

For the environment art collaboration and spatial handoff example, see [[Game Design/Game Design Production and Collaboration/Designing with Environment Artists|Designing with Environment Artists]].

## Record the evidence needed to approve a spatial change

Suppose environment art proposes moving a doorway two meters to accommodate a structural support. The route still connects the same rooms, but the move can change the first readable view of a hazard, the player's approach angle and the space available for braking.

| Requirement ID | Acceptance condition | Evidence |
|---|---|---|
| J-01 | Both route entrances discoverable before commitment | Approach capture and first-time observation |
| J-02 | Required doorway accommodates approved movement envelope | Measured clearance and controller fixture |
| J-03 | Hazard warning remains available before the required response | Cue position and approach-speed measurement |
| J-04 | Return route and gate rules remain valid | Route-state and checkpoint cases |

Keep the IDs stable when the geometry changes. Record a new measurement or test result against the affected requirement rather than replacing the requirement with the current doorway coordinate. A change that passes J-02 does not automatically pass J-01 or J-03.

For each requirement, identify the owner who can evaluate the result and the other disciplines whose work depends on it. Use the smallest useful evidence: a collision capture may establish clearance, while a first-time observation is needed for discovery. A screenshot showing a visible warning does not by itself establish recognition.

See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|acceptance criteria]] and [[Game Design/Level and Encounter Design/Playtesting and Iterating on Levels|level playtesting]].

## Further reading

- Joel Burgess and Nathan Purkeypile, [*Skyrim's Modular Approach to Level Design*](https://www.gamedeveloper.com/design/skyrim-s-modular-approach-to-level-design) (GDC 2013).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [process overview](https://book.leveldesignbook.com/process/overview) and [layout](https://book.leveldesignbook.com/process/layout) chapters.
- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997).

Use [[Game Design/Game Design Production and Collaboration/Game Design Documentation\|game design documentation]] to connect the level spec to the current project goals and feature contracts. [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|Feature handoff]] covers the material another designer needs to continue authoring.

Link the current [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs contract]] to space requirements and test fixtures rather than maintaining separate copies of the movement values.

The [[Game Design/World Design and Environmental Systems/World Design Documentation and Production\|world design production reference]] adds stable route IDs, access states and cross-region dependencies.