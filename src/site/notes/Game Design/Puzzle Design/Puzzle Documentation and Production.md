---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-documentation-and-production/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on puzzle specifications, implementation dependencies and handoff.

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
