---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/group-ai-and-coordination/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing multiple agents that act together without overwhelming each other or the player.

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

### Separate assignment capacity from individual execution

Imagine a maintenance team with two repair stations and three worker agents. Each station admits one worker. The coordinator can assign workers to available stations, but each worker still needs to reach its destination and satisfy the interaction requirements.

Suppose A is assigned station one and B is assigned station two. C waits. B's route becomes invalid, and the coordinator cancels B's assignment before giving station two to C. A delayed arrival message from B must not invalidate C's assignment.

The coordinator needs an authoritative record of the current assignment and its identity. Individual workers need an explicit result when a request is rejected or revoked. Merely broadcasting a desired destination to all three workers is not sufficient coordination.

| Condition | Expected group result |
|---|---|
| Both stations assigned | Third worker chooses permitted fallback |
| B loses route | B's assignment is canceled or retained under declared policy |
| C receives released slot | C becomes the new assigned worker |
| Old B message arrives | C remains assigned |

A worker can be assigned without yet occupying a station. Keep those concepts separate when calculating availability. If the group supports reassignment, test that its old assignments are cleaned up exactly once. Avoid requiring an agent to know every teammate's internal state when a shared capacity record is enough.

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

## Allocate a limited attack budget

Consider four enemies fighting one player in a small arena. Two attack permissions are available, and each enemy needs one permission to commit to a melee attack. An enemy without permission can reposition or defend. Permission doesn't guarantee that the attack will land.

Use oldest eligible request first, with actor identifier as a tie-break for requests made at the same time. Eligibility requires a valid target and a reachable attack position. Interrupted, defeated or ineligible actors release their permission.

| Event | Holders | Waiting |
| --- | --- | --- |
| A and B commit | A, B | None |
| C requests | A, B | C |
| D requests later | A, B | C, D |
| D loses its target | A, B | C |
| B is interrupted | A | C |
| Coordinator grants next request | A, C | None |
| D becomes eligible and requests again | A, C | D |

The coordinator must process release and grant in an order that never produces three simultaneous holders. Tie-breaking is useful for reproducing a test, but consistent selection of the same actor in a tie may look predictable in play.

```mermaid
flowchart TD
A["A, B hold permissions"] --> B["C waits, D ineligible"]
    B -->|B interrupted| C["A holds, C waits"]
    C -->|Grant C| D["A, C hold permissions"]
```

This is the middle of the trace above. The release makes a permission available before the next grant. It does not create a third permission.

A role replacement follows a separate rule. If the designated flanker becomes unavailable, assign another eligible actor or operate without a flanker. Do not assume that an attack permission also grants ownership of a flank position.

> [!TIP] Observe the actors who aren't attacking
> A budget can reduce pressure without producing convincing group behavior. Watch whether waiting enemies contribute to the encounter or visibly stall.

### Coordination checks

- [ ] Every active permission belongs to an eligible actor.
- [ ] Repeated or delayed release cannot remove someone else's permission.
- [ ] A long-waiting eligible actor eventually receives a chance when permissions turn over.
- [ ] A missing role has a declared replacement or fallback.
- [ ] The player receives readable attack signals even when permissions change rapidly.

Use [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects#Test contested ownership\|contested ownership]] to test the underlying reservation behavior separately.


## Verify shared capacity when groups combine

Two teams of fictional maintenance drones work in separate rooms. Each room permits two simultaneous repair operations. A and B hold claims in the first room, while C and D hold claims in the second. A partition is removed, and the merged room has a capacity of two rather than four.

The design must specify what happens to already accepted operations when the scope of a capacity rule changes.

| Merge policy | Active immediately after merge | Consequence |
|---|---:|---|
| Finish existing work, deny new starts | 4 | Temporarily exceeds the new capacity |
| Cancel excess claims before merge becomes effective | 2 | Two operations are interrupted |
| Delay the merge until capacity is satisfied | At most 2 when merged | World transition may be delayed |

For the second policy, assume A and C are the oldest accepted operations. They retain their claims; B and D cancel without committing their unfinished effects. New requests are denied until a retained claim is released. Delayed cancellation events for B and D must not remove the retained claims.

These are different contracts, not interchangeable implementations of one rule. The first policy only guarantees a limit on new starts, not the total number of active operations during the transition. The third needs a fallback if existing operations do not finish.

Test the reverse merge order, an already canceled operation and a new request during the transition. Coordinate the scope change with the world system owner rather than letting each agent independently reset its local capacity counter. See [[Game Design/AI and NPC Behavior Design/AI and World System Integration|world state integration]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]].
