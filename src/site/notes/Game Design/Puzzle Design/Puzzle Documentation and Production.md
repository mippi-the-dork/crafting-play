---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-documentation-and-production/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on puzzle specifications, implementation dependencies and handoff.

A puzzle designer draws a door, two switches and a platform on a whiteboard. Everyone agrees on the layout. A week later the gate closes when either switch is released, but the designer expected it to remain open after both switches had been activated once.

The drawing didn't specify the rules.

## Write a small puzzle sheet

| Field | What to capture |
|---|---|
| Player goal | The result the player understands as success. |
| Intended insight | What the player is supposed to discover or apply. |
| Initial state | Object locations, settings, inventory and prerequisites. |
| Rules and transitions | Legal actions, eligibility, effects and action order. |
| Goal predicate | The exact conditions that count as completion. |
| Information | Which clues, cues and feedback are available and when. |
| Solutions and variants | Known valid paths and which alternate solutions should be accepted. |
| Recovery | Undo, reset, checkpoints and handling missing objects. |
| Dependencies | Systems, content, assets and departments involved. |
| Tests | Expected behavior at boundaries, invalid requests and completion. |

A goal predicate is a condition that evaluates to true or false. "Power is on and both terminals are aligned" is one example. The presentation can use animations and effects, but the rules need a condition that can be checked.

## Keep the map and the state model connected

A layout drawing communicates where things are. A dependency diagram communicates which interactions need to happen before others. A state table communicates what happens when the player acts. Use whichever representations the puzzle needs.

If a room has three interchangeable sockets, document them as instances of a shared component rather than writing three slightly different implementations. Identify where an authored exception is necessary and what tells the player it's an exception.

Work with engineering on state ownership, save data, reset behavior and reusable puzzle components. Art, animation, audio and UX help make the relationships readable. QA needs the intended result, not just the preferred walkthrough.

Don't wait until final presentation to test whether the puzzle works. Establish a baseline in paper or greybox form and record what changes as the space and assets evolve. Test the initial and completed states after saving, loading and leaving the room.

Use [[Game Design/Level and Encounter Design/Level Design Documentation\|Level Design Documentation]], [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]], [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest States and Dependencies]] and [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle Playtesting]].

The [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|feature handoff]] chapter explains how to make the puzzle reproducible and usable by other people after implementation.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|test fixtures]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|graph reachability]] to record repeatable puzzle conditions without confusing a solvability check with the player experience.

## Turn an insight into a small acceptance test

The player should realize a seal remains collected when the gate mode changes. A designer can express this as a test independent of the preferred solution.

| Setup or action | Expected result |
|---|---|
| Collect the southern seal | Southern seal recorded, indicator updates. |
| Reach the switch | Seal remains collected. |
| Toggle mode | Gate states change, seal remains collected. |
| Enter exit with one seal | No completion. |
| Enter exit with both seals | Completion occurs once. |

The layout and presentation can evolve while these rules remain stable. If the team decides to change the persistence rule, update the test and the player-facing cues together.

For each generated layout, record its candidate identifier, generator configuration and test result. QA can reproduce an invalid result without needing to rediscover the same layout randomly.

See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|Acceptance Criteria and Working with QA]] and [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|Seeds Randomness and Reproducibility]].

## Document the same result across presentation and persistence

For Switchyard Nine, assign stable identifiers to the two seals, conditional gates, switch, and exit. The generator can move the switch in a variant, but the rule that toggling is only legal at that switch still applies.

| Fixture | Expected gameplay result |
|---|---|
| Toggle away from switch | Reject, no state or action-count change |
| Toggle at switch | Mode changes, collected seals persist |
| Reload a settled state | Restore cell, mode and seal identities consistently |
| Enter exit with one seal | No completion, movement remains legal |
| Enter exit with both seals | Complete once, no further actions |

The reload fixture assumes an implementation supports saving settled puzzle states. It isn't an additional action in the paper model. A stage that uses an action limit also needs to restore its remaining budget.

### Copy-ready puzzle change record

```text
Puzzle and variant ID:
Intended realization:
Changed rule or layout:
Affected goal and recovery conditions:
Affected shared components and cues:
Known valid and invalid state fixtures:
Acceptance checks:
Playtest question:
Open dependency and owner:
```

Link the [[Game Design/Puzzle Design/Puzzle Design Practice Exercise#Rules|canonical rules]] rather than maintaining separate copies in the level document, UI specification and QA sheet. When a rule changes, the fixtures and the player-facing information need to change together.

## Keep a verification fixture when a shared component changes

A puzzle uses a pressure plate that stays active while sufficient weight is present. Engineering replaces the interaction component with a more reusable version. The puzzle's geometry and authored settings remain unchanged.

The replacement can still change the result if its weight threshold, overlap detection or release behavior differs.

| Fixture | Expected evidence |
|---|---|
| Weight below threshold | Plate remains inactive |
| Weight at threshold | Plate activates if the boundary is inclusive |
| Weight removed | Plate releases under the continuous rule |
| Two distinct weights | Contributions combine according to the contract |
| Save and restore | Relevant plate and object facts are restored consistently |

Specify the actual threshold in the maintained feature contract. The puzzle document should identify which supported behavior it depends on and which authored objects exercise it.

When the component changes, identify every puzzle using the affected contract. Run the small fixtures first, then verify representative complete puzzles. A successful component test does not establish that each authored room remains solvable.

Keep the intended realization in the puzzle sheet alongside the acceptance cases. If a proposed fix changes a continuous plate into a permanent latch, that may resolve a defect while invalidating the reasoning challenge.

See [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression fixtures]] and [[Game Design/Game Design Production and Collaboration/Managing Design Changes|change management]].

## Identify which authored puzzles depend on a changed rule

A shared switch component supports two explicitly configured behaviors: Continuous and Latched. Three authored rooms use it. Room A uses Continuous. Room B uses Latched. Room C uses one of each.

A proposed component revision changes only the Continuous release rule: a gate that previously closed immediately now closes after two seconds. The Latched behavior remains unchanged by the intended contract.

| Room | Continuous instances | Latched instances | Directly affected? |
|---|---:|---:|---|
| A | 1 | 0 | Yes |
| B | 0 | 1 | No |
| C | 1 | 1 | Yes |

Two of the three rooms require direct design review. Room C also needs a combination test because the changed continuous gate interacts with a latched gate. Room B remains useful as a regression fixture for verifying that the unaffected behavior stayed intact.

For a Continuous fixture, specify the state immediately after release, immediately before the two-second boundary, and at that boundary. For Latched, confirm that release does not revoke the established state. State whether another activation cancels or replaces a pending close event.

The dependency inventory should identify component behavior, authored configuration and puzzle-specific assumptions, rather than merely listing assets that use the component. A change to a shared dependency can invalidate a solution even if no level file changes.

Design owns the intended behavior and acceptance conditions. Engineering owns the shared implementation, and QA helps establish coverage. Use [[Game Design/Game Design Production and Collaboration/Managing Design Changes|change management]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression fixtures]] to keep this review reproducible.
