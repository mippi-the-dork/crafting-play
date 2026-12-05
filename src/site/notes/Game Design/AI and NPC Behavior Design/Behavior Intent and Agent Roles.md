---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/behavior-intent-and-agent-roles/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on specifying what an agent contributes to play.

A designer asks for a smarter enemy. That's difficult to act on. A better request is that the enemy should retreat when isolated, seek an ally and then return with support.

Start with the role and the player-facing behavior, not a specific algorithm.

## Define the agent contract

| Question | Example |
|---|---|
| Goal | Protect a passage. |
| Knowledge | Notices visible threats and reported disturbances. |
| Capabilities | Move, warn allies, inspect a location, retreat. |
| Restrictions | Cannot see through walls or use player-only traversal. |
| Counterplay | Hide, distract, wait or use alternate routes. |
| Feedback | Facing, posture, voice or other readable signals. |
| Failure | Return to an allowed post if the search fails. |

These rules describe what a guard does. A technical design can choose whether states, a tree or a planner best supports them.

## Give different roles different questions

A protector and a pursuer can share movement code but select different targets and positions. A companion may avoid blocking the player's view rather than maximize its own damage. A civilian may seek safety instead of fighting.

Use [[Game Design/Combat Design/Enemy Archetypes and Behaviors\|enemy archetypes]] for combat pressure and [[Game Design/AI and NPC Behavior Design/Social NPCs and Relationships\|social behavior]] for non-combat roles. Design a small set of recognizable behaviors before adding dozens of variations.

Test whether players understand why the agent acts the way it does. A clever internal decision that players cannot observe may add complexity without improving play.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
