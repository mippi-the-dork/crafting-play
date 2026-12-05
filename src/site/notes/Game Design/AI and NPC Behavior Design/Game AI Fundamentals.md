---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/game-ai-fundamentals/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing NPC behavior for the player experience.

A guard who always finds the player may be very good at winning. They may also be terrible at creating interesting stealth gameplay. Game AI isn't a contest to make the smartest possible opponent.

Game AI refers here to the systems that select and execute behavior for non-player agents and other game-controlled systems. An NPC (non-player character) might be an enemy, companion, merchant, animal or background resident. Not every NPC needs complex decision-making. This section isn't about generating artwork or writing dialogue with large language models.

## Start with the intended behavior

| Agent | Experience goal |
|---|---|
| Guard | Readable threat with opportunities for avoidance. |
| Companion | Useful support without taking over the player's decisions. |
| Merchant | Reliable service and believable reactions. |
| Wildlife | Recognizable movement and response to threats. |

Design behavior as something the player interacts with. What does the agent notice, what does it try to do, what information does it communicate, and how can the player respond?

## Separate the components

A typical decision system receives information, evaluates possible actions, selects one, attempts to execute it and reports the result. These parts may be implemented together or in separate systems.

A decision to move to cover is different from finding a route there. Finding a route is different from physically following it. If an enemy never reaches cover, don't assume the decision is wrong until you check each stage.

Use [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]], [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decision architecture]] and [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|navigation]] to develop those layers. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practicum\|Gatehouse Watch]] exercise gives a small original behavior model to test.

Steve Rabin's edited *Game AI Pro* series contains practitioner chapters on behavior, navigation and decision systems. It offers a range of approaches, not a single universal solution.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
