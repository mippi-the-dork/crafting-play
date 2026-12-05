---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/combat-ai-and-tactical-positioning/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on decisions that create readable threats, counterplay and spatial pressure.

The enemy always selects the nearest cover point. That's easy to implement, but the point may face the wrong direction, be occupied by another enemy or offer no useful shot.

Tactical AI needs to reason about spaces in relation to its role, not just distances.

## Define useful tactical choices

| Decision | Factors to consider |
|---|---|
| Approach | Range, route, exposure and role. |
| Attack | Eligibility, commitment, target and shared pressure limits. |
| Cover | Protection from relevant threat, line of attack and occupancy. |
| Reposition | Flank opportunity, retreat route or better angle. |
| Support | Ally's need, distance and agent capability. |

A tactical query evaluates candidate locations against conditions or scores. For example, reject unreachable or occupied cover, then compare distance and protection. A high score shouldn't make an invalid point usable.

## Make tactics play well

Enemies don't have to maximize their chance of winning. Delay, missed opportunities, commitments and readable positioning can give the player meaningful responses. Design limitations deliberately instead of relying on bugs.

A ranged enemy that always retreats to its ideal distance may make melee play frustrating. A pursuer that never stops may deny recovery. Connect behavior to [[Game Design/Combat Design/Enemy Archetypes and Behaviors\|enemy roles]] and [[Game Design/Combat Design/Defense and Counterplay\|counterplay]].

Test the same enemy in open spaces, cramped rooms and mixed groups. A location scoring rule that works in one arena may fail against different geometry. See [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|coordination]] and [[Game Design/Combat Design/Enemy Group Composition\|enemy composition]] for shared pressure.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
