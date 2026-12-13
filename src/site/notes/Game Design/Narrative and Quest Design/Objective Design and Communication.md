---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/objective-design-and-communication/","dg-note-properties":{}}
---

> **Status: Needs Polish.** A working guide to communicating goals without removing the player's problem to solve.

"Investigate the station" might sound atmospheric, but if the player doesn't know what they're trying to discover, they'll spend their time guessing what the designer wants. [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Clue design]] examines the difference between communicating an objective and revealing its solution. When an objective is generated, [[Game Design/Procedural Content Design/Procedural Mission Design\|procedural mission design]] helps keep the presentation consistent with the actual target and world state. See [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|information architecture]] and [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD design]] for deciding where objective information belongs.

An objective tells the player what they're trying to achieve. It doesn't always need to tell them exactly how to achieve it.

## Goal, task and condition

| Piece | Example |
|---|---|
| Goal | Get an urgent message out before power fails. |
| Task | Contact either the settlement or the repair crew. |
| Completion condition | A valid transmission succeeds and consumes the cell. |
| Constraint | Only one transmission is available. |
| Optional information | Inspect the manifest and consult the engineer. |

The stated task should reflect the actual completion condition. If either recipient resolves the quest, don't word the objective as "Warn the settlement" unless the game is intentionally presenting a character's request rather than the player's available goals.

## Give information when it matters

At the point of commitment, the player should recognize the cost, available options and relevant consequences. A warning that arrives after consuming a unique item isn't useful for deciding whether to spend it.

That doesn't require revealing every outcome. A mystery can withhold the answer while giving the player enough information to investigate. A surprise can be meaningful when the underlying rules remain understandable. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] and [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|uncertainty]].

### Derive the current task from the remaining requirements

A fictional repair objective requires a component and access to a disabled relay. The player can obtain the component before accepting the objective. The relay can also be restored by another supported world interaction. Treat these as facts rather than requiring every player to follow the same task list.

| Relay restored | Component held | Current objective guidance |
|---|---|---|
| No | No | Obtain the component |
| No | Yes | Reach and restore the relay |
| Yes | No | Acknowledge restoration |
| Yes | Yes | Acknowledge restoration |

This example assumes the goal is restoration itself, regardless of who performed it. If the quest requires the player to personally complete the repair, an additional fact is necessary. Do not silently award personal credit based solely on the world condition.

When the player obtains the component, the objective should stop asking them to find it. When the relay is restored through an alternate supported action, the previous guidance should no longer direct them to an unavailable repair. If the game offers a new goal afterward, explain the relationship rather than just moving a marker.

Test every fact combination that can occur, including acceptance after restoration. Verify the objective text, marker, available interaction and actual completion condition together. The journal may derive its presentation from shared state without owning the underlying rules.

A completed task and a completed goal are not always the same thing. This distinction helps avoid sending players through obsolete chores after the situation has already been resolved.

## Track progress accurately

An objective display, journal, character response, environmental cue or map marker can communicate progression. Choose channels that fit the game and support accessibility.

If the objective changes, record the new goal and remove obsolete instructions. Consider the player who returns after a week. They need to understand what has happened and what remains without relying on a line of dialogue they heard once.

| Situation | Useful response |
|---|---|
| Task unavailable | Explain the relevant unmet condition. |
| Optional clue discovered | Record what was found without implying it's mandatory. |
| Objective achieved | Acknowledge the result and update the active goal. |
| Quest abandoned | Remove active instructions and communicate consequences. |
| Player returns | Provide a reliable record of the current objective. |

## Exercise

Write three versions of the same objective: a broad goal, a precise actionable task and a hint. Give each to a different player with the same prototype. Observe how they interpret the task, and decide how much information the game should offer by default or on request.

See [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|wayfinding]] for spatial cues and [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]] for checking different information channels.

## Test the moment the objective changes

A player receives the objective to reach a relay. While they are on the way, a second character repairs it. The actual design problem is not just updating the marker. The player needs to know why their goal changed and what remains meaningful.

Prepare three test cases: the objective changes before the player sees the relay, while they are interacting with it and after they complete it. Define the journal state, world interaction state and feedback for each. If the reward is tied to the player completing the interaction, the external repair should not grant it unless that is explicitly intended. See [[Game Design/Narrative and Quest Design/Quest and Mission Design\|Quest and Mission Design]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]].

## Give the objective a reliable source

Imagine the journal says "Find the replacement part." The player is already carrying it. That text was correct when the quest began, but it isn't correct now.

Instead of treating objective text as a fixed sequence, define how the current world facts determine the next useful instruction. For a simple repair quest:

| State | Current instruction |
|---|---|
| Device broken, part unavailable | Obtain a replacement part. |
| Device broken, part owned | Restore the device. |
| Device restored, report required | Report the result. |
| Quest resolved | Show completed outcome. |

The report is only required in this example if the rules support it. If repairing the device completes the quest, don't introduce an extra return task just to clear the journal.

==An objective describes what remains to be done.== It can also preserve a record of past events, but separate that record from active instructions.

Give players ways to recover context after time away. A map marker alone might tell them where to go but not why. A journal alone might tell them why but not how to recognize the target. Use [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|state communication]] and [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|environmental cues]] to establish the information available when they act.

Test the same objective with markers hidden, if that's a supported option, and with the relevant accessibility settings enabled. Don't make a color change the only sign that the task has changed.

## Further reading

- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).
- Don Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/), revised edition (2013).

## Distinguish a blocked objective from a completed objective

A transport quest asks the player to deliver a sealed package to a courier. The courier can temporarily leave the station. Delivery requires both possession of the package and the courier's presence. Once delivery is accepted, it remains complete even if the courier subsequently leaves.

| Delivery committed | Package held | Courier present | Current guidance |
|---|---|---|---|
| No | No | Yes or no | Obtain the package |
| No | Yes | No | Courier unavailable; use the documented recovery option |
| No | Yes | Yes | Deliver the package |
| Yes | No | Yes or no | Delivery complete |

The absence of an available delivery interaction does not mean the objective has been achieved. Conversely, a completed delivery should not revert to an incomplete task merely because the recipient is no longer present.

Decide how the player can recover from the temporary blockage. If the courier follows a known schedule, communicate the next opportunity where appropriate. If an alternate recipient is supported, explain that route. If the courier cannot return, define an actual failure or replacement objective rather than leaving the player with a permanent waiting instruction.

Keep map markers and interaction prompts consistent with the current guidance. A marker may identify the meeting place rather than the courier's current position, but it should make that distinction clear.

Test the courier leaving before the player arrives, returning while the journal is open, and leaving after completion. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest state]] and [[Game Design/AI and NPC Behavior Design/AI and World System Integration|NPC availability]].
