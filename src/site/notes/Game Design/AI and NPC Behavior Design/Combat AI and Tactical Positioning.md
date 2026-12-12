---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/combat-ai-and-tactical-positioning/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on decisions that create readable threats, counterplay and spatial pressure.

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

### Test how role constraints change a position's value

A fictional arena has three candidate positions. Position A is near the player's objective but provides little protection. B has good protection and leaves the approach route usable. C has excellent protection but would deny the only approach route when occupied by this particular enemy.

Suppose normalized protection and role-fit scores are combined with equal weights. A has values 0.2 and 0.8, B has 0.8 and 0.8, and C has 1 and 1.

| Position | Combined score | Eligible? |
|---|---:|---|
| A | 0.5 | Yes |
| B | 0.8 | Yes |
| C | 1.0 | No |

If the design requires the objective route to remain usable, C must be excluded before ranking. B wins despite C's greater score. A designer may choose a different constraint in an encounter where denying the route is the intended challenge.

This fixture is about virtual arena selection, not a universal model for tactical intelligence. The role-fit score should reflect the decisions the agent is meant to create. Position scoring alone cannot establish whether a group encounter remains playable.

Test a second enemy entering B while the first is approaching it. Revalidate the reservation and the current position before committing an action. Compare the candidate rejection reasons with the score trace rather than adjusting weights to make an invalid position less attractive.

## Make tactics play well

Enemies don't have to maximize their chance of winning. Delay, missed opportunities, commitments and readable positioning can give the player meaningful responses. Design limitations deliberately instead of relying on bugs.

A ranged enemy that always retreats to its ideal distance may make melee play frustrating. A pursuer that never stops may deny recovery. Connect behavior to [[Game Design/Combat Design/Enemy Archetypes and Behaviors\|enemy roles]] and [[Game Design/Combat Design/Defense and Counterplay\|counterplay]].

Test the same enemy in open spaces, cramped rooms and mixed groups. A location scoring rule that works in one arena may fail against different geometry. See [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|coordination]] and [[Game Design/Combat Design/Enemy Group Composition\|enemy composition]] for shared pressure.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Filter positions before scoring them

A ranged enemy needs a position from which it can fire at the player while limiting exposure. Generate several candidate positions, then reject ones that don't satisfy the role's requirements.

Suppose the distance score rewards nearby positions, protection scores measure suitable cover and firing angle scores measure a valid opportunity. All values are normalized from 0 to 1. Use a weighted sum of 0.3 distance, 0.4 protection and 0.3 firing angle.

| Candidate | Distance score | Protection | Firing angle | Result |
|---|---:|---:|---:|---:|
| A, occupied | 1 | 1 | 1 | Reject |
| B | 0.8 | 0.5 | 0.9 | 0.71 |
| C | 0.4 | 0.9 | 0.8 | 0.72 |
| D, unreachable | 0.6 | 1 | 1 | Reject |

C wins narrowly. If B is the current position, moving to C for a difference of 0.01 may not be worth exposing the enemy during travel. A switching margin or commitment period can prevent aimless repositioning. Epic's [*Environment Query System Overview*](https://dev.epicgames.com/documentation/unreal-engine/environment-query-system-overview-in-unreal-engine) describes an engine tool for evaluating environmental candidates. The particular scores here are a fictional design example.

## Make positioning support the player's choices

The best cover for an enemy isn't necessarily the best encounter for the player. If every enemy selects positions with perfect protection and overlapping lines of fire, the player may have no opportunity to advance.

Author restrictions around useful lanes, attack permissions and readable commitments. Let an enemy choose a less protected position when its role requires it to apply pressure. Test the resulting encounter rather than only the selected point.

See [[Game Design/AI and NPC Behavior Design/Utility-Based AI\|Utility-Based AI]] for scoring and [[Game Design/Combat Design/Combat Encounter Pacing\|Combat Encounter Pacing]] for pressure across several enemies.

## Include the cost of changing position

Return to the weighted scoring example. The enemy occupies B, which scores 0.71. C scores 0.72. Both are valid. A new position is only selected if its score improvement exceeds a switching margin of 0.05 plus a normalized travel-risk penalty.

$$
S_{new} - S_{current} > m + r
$$

Here $m$ is the switching margin and $r$ is the additional travel-risk penalty. These fictional terms use the same normalized score units. A position becoming invalid overrides the switching margin, because maintaining it may no longer be an option.

| Case | Improvement | Required margin |
|---|---:|---:|
| C, no travel risk | 0.01 | 0.05 |
| New point, low risk | 0.14 | 0.08 |
| New point, high risk | 0.14 | 0.17 |

The first case stays at B. The second moves if that candidate is otherwise valid and the agent has permission to change position. The third stays. At the exact boundary, this policy stays because the comparison is strict.

> [!example]- Worked decision
> A new point scores 0.85 and its travel-risk penalty is 0.03. Against B, its improvement is 0.14, greater than the required 0.08. Now increase travel risk to 0.12 without changing the point's score. The required margin becomes 0.17, so the agent should stay. If B becomes unavailable, the system must choose a valid recovery action rather than apply a margin against an invalid current point.

Test movement commitment separately from position choice. A candidate can become invalid while the agent travels toward it. Define what happens if another enemy occupies it, the route closes or the player leaves its useful firing angle. The agent may reevaluate, finish moving or recover according to its action contract.

Epic's [Environment Query System Overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/environment-query-system-overview-in-unreal-engine) describes filtering and scoring candidates. The switching policy here is a design layer you can apply to such a query, not an engine default.

See [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI Authoring and Debugging]] for decision records and [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|Group AI and Coordination]] for resolving competing reservations.


## Evaluate the position over the activity it supports

Consider a fictional arena game in which a support drone projects a protective effect from a station. It needs two uninterrupted beats at the station to finish one support action. The current activity window lasts five beats; travel consumes the stated number of beats before support can begin. Each completed support action contributes the station's authored usefulness value. Partial actions contribute nothing.

| Station | Usefulness per completion | Travel beats | Completed actions | Total contribution |
|---|---:|---:|---:|---:|
| A, current station | 3 | 0 | 2 | 6 |
| B | 5 | 2 | 1 | 5 |
| C | 8 | 4 | 0 | 0 |

Ranking only the destination's usefulness selects C. Evaluating the remaining activity window favors staying at A. B becomes preferable if its contribution rises above six, with all other assumptions unchanged.

This is an abstract support-role fixture, not a universal tactical scoring formula. A station could also provide value immediately on arrival, or remain useful after the current window ends. Include those effects if they are part of the intended role.

When a designer reports excessive repositioning, inspect time spent traveling, time available to perform the role and the activity actually completed. A higher position score does not necessarily produce a more useful encounter contribution. See [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles|role intent]] and [[Game Design/Combat Design/Combat Encounter Pacing|usable activity windows]].
