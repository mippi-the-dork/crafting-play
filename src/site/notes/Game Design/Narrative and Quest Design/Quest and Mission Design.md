---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/quest-and-mission-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Practical notes on turning story situations into playable quests and missions.

A quest isn't just a list of tasks with a reward at the end. It's a situation the player can act on. If you can replace every action with clicking Next and the situation doesn't change, you may have written a sequence of instructions instead of a quest. [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward design]] examines whether a quest payout supports its intended behavior or draws players away from the actual activity. [[Game Design/Procedural Content Design/Procedural Mission Design\|Procedural mission design]] applies these requirements to templates and generated instances.

A mission often refers to a bounded assignment with a specific goal. A quest often refers to an objective or sequence within a larger game. Studios use these terms differently. What matters is the player's activity and how the game recognizes progress.

## Begin with the situation

| Element | Last Transmission example |
|---|---|
| Situation | Communications are failing at the station. |
| Stakes | Only one outbound transmission can be powered. |
| Goal | Decide which recipient to contact and send the message. |
| Actions | Inspect a manifest, question the engineer, choose a recipient, transmit. |
| Constraint | The cell is consumed by the transmission. |
| Resolution | Acknowledge the recipient and the unused alternative. |

Notice that the story provides a reason to use the mechanic. The limited resource creates a decision. The player isn't sent to collect five items just because the content editor needs five objective entries.

## Design the playable sequence

A quest can contain several activities. Establish what the player is trying to accomplish in each one. An investigation may need information gathering, deduction and a conclusion. A rescue mission might require locating someone, choosing a route and helping them escape.

Use [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|gameplay loops]] to identify repeated activities and [[Game Design/Level and Encounter Design/Encounter Design and Composition\|encounter composition]] to give each situation a useful context. A quest that repeats an interaction can be satisfying if the situation changes what the interaction means.

## Required and optional work

Optional objectives can reveal information, change a consequence or provide another approach. Don't call a task optional if it's the only reliable way to finish the quest. If the player can resolve the situation without finding a manifest, the journal should not insist that they still need to find it.

Decide what happens when a player discovers an objective before receiving the quest. Either support the earlier progress or communicate why the action isn't currently available. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest states]].

## Scope the work

Every new location, character, animation, conditional line and state transition creates production and testing work. A quest's complexity isn't measured just by its length. A short quest with many persistent consequences can be expensive.

Build one complete path first, then test the interactions that create the most uncertainty. Use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|prototype validation]] before committing to final dialogue or cinematics.

## Exercise

Write a quest brief around a single decision. List the actions that let the player make that decision, the information they need and the resulting changes to the game. Remove one task and ask whether the decision still works. If it does, determine what the removed task actually contributed.

## Further reading

- Paweł Sasko, *10 Key Quest Design Lessons from 'The Witcher 3' and 'Cyberpunk 2077'*, GDC presentation.
- Steve Ince, *Writing for Video Games* (2006).
