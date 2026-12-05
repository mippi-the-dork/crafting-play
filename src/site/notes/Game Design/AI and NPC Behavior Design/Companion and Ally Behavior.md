---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/companion-and-ally-behavior/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on supporting player intentions through allied NPCs.

A companion can be powerful and still feel unhelpful if they keep stepping into the player's sightline, starting fights or reaching a puzzle before the player has worked it out.

Start with how the ally supports the experience.

## Establish responsibilities

| Activity | Useful contract |
|---|---|
| Follow | Maintain a useful distance, choose valid routes and recover from separation. |
| Combat | Support the intended player role, obey target and engagement constraints. |
| Interaction | Reserve shared objects and avoid blocking player actions. |
| Commands | Acknowledge, attempt or explain inability to obey. |
| Story | Preserve needed presence and appropriate dialogue timing. |

A companion needn't follow the player's exact path. The player may climb a ledge while the companion uses a door. Define when the ally can catch up, use another route or relocate out of view. Relocation must respect the fiction, critical state and applicable visibility rules.

## Avoid solving play for the player

If a companion is meant to help with puzzles, decide whether they give an optional hint, execute an assigned action or solve part of the problem. Automatic solutions can remove agency when the player wants to discover them.

Test waiting, rapid travel, restricted spaces, enemy encounters and player interruption. Make commands and refusals readable. See [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|navigation]], [[Game Design/Puzzle Design/Puzzle Hint Systems\|hint systems]] and [[Game Design/Narrative and Quest Design/Player Identity and Role\|player role]].

John Abercrombie's *Bringing BioShock Infinite's Elizabeth to Life: An AI Development Postmortem* (GDC, 2014) is further reading on the production challenges of companions.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
