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

## Give each role a reason to exist in the encounter

A melee pursuer and a ranged protector both want to defeat the player, but they should create different decisions. The pursuer closes distance and threatens exposed movement. The protector denies a useful route or covers an ally. If both simply take the shortest path to attack range, their roles exist only in their equipment names.

| Role | Intended pressure | Deliberate limitation |
|---|---|---|
| Pursuer | Forces movement out of safe positions | Commits to a readable path or attack |
| Protector | Makes a particular approach costly | Remains tied to a defended area |
| Scout | Introduces uncertainty and alerts allies | Limited direct combat capability |
| Support | Changes the usefulness of other enemies | Exposes itself during assistance |

These aren't required archetypes. A game's enemy roles should come from its actual player verbs and encounter goals.

Write an intent statement in terms of player behavior. For example, the protector should encourage the player to find an alternate route or disrupt the defense before attacking. Then define mechanical signals that make that behavior possible.

Test the protector alone and alongside a pursuer. A protector may cover the only escape route while the pursuer closes in, creating a trap rather than a useful tactical decision. Adjust positioning rules or encounter layout before simply reducing their damage.

Use [[Game Design/AI and NPC Behavior Design/Combat AI and Tactical Positioning\|Combat AI and Tactical Positioning]] to specify position choice and [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|Group AI and Coordination]] to define how roles share opportunities.
