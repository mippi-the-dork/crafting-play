---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/group-ai-and-coordination/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing multiple agents that act together without overwhelming each other or the player.

Three guards independently select the same doorway. All three are making locally sensible decisions, but the group is now blocking itself.

Coordination gives agents enough shared information or constraints to behave as a group.

## Define what is shared

| Mechanism | Purpose |
|---|---|
| Reports | Share observations or alerts under defined rules. |
| Reservations | Prevent multiple agents claiming the same limited position. |
| Roles | Give agents different responsibilities. |
| Shared budget | Limit concurrent actions or pressure. |
| Coordinator | Assign goals or locations across the group. |

A squad can coordinate through a central controller, local messages or shared rules. The design question is which group behavior the player should experience and how it remains understandable.

For a simple melee encounter, allow at most two attackers to hold an attack permission at once. Other enemies may reposition or wait. When one finishes, cancels or is defeated, release the permission. The system must not leave a token permanently reserved by an absent agent.

## Handle changes

A leader can be removed, a route can close and two groups can merge. Define what happens to shared information and reservations. Communication should not silently turn a weak report into certainty.

Use [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|memory]] to specify report contents, [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|reservations]] for shared objects and [[Game Design/Combat Design/Combat Encounter Pacing\|combat pacing]] for intended pressure. Test worst-case arrival conditions, not only an orderly formation in a test map.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Give the group a limited pressure budget

A melee encounter contains five enemies. The player can read one or two attack wind-ups at a time, but when all five initiate attacks together, the result becomes unreadable.

A shared attack permission can limit the number of enemies beginning an attack. It doesn't need to make every other enemy idle. Those enemies can reposition, threaten a route or wait with a readable stance.

| Step | Holders | Available permissions |
|---|---|---:|
| Start, capacity 2 | None | 2 |
| A begins attack | A | 1 |
| B begins attack | A, B | 0 |
| C requests permission | A, B | 0 |
| A attack canceled | B | 1 |
| C receives permission | B, C | 0 |

C's original request may be rejected or queued according to policy. If queued, define how it expires and whether C is still eligible when a permission becomes available. Don't grant a token to C just because it was waiting if C has since died or lost its target.

## Coordinate different roles

A scout can communicate an observed threat while a protector claims a useful defensive location. Share just enough information for each role to act. A central controller can coordinate assignments, but individual agents still need to handle movement, interrupted actions and invalid destinations.

Test a group losing its coordinator, merging with another group and moving into a narrower room. Check whether the same pressure budget still supports readable combat in that space. Use [[Game Design/Multiplayer Design/Team Composition and Player Roles\|Team Composition and Player Roles]] and [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared Objectives and Resources]] for related resource and responsibility patterns.
