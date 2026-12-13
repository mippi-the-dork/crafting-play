---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/shared-objectives-and-resources/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on shared goals, ownership and resource decisions.

Two players are carrying supplies out of a flooded facility. Each has a personal score, but both need the same fuel to open the exit. If the score rewards picking up fuel and never rewards spending it, the rules are telling players to hoard the very thing their team needs.

The objective and reward system are fighting each other.

## Decide who owns what

| Ownership | Example | Design question |
|---|---|---|
| Individual | Personal ammunition | Can it be traded, stolen or dropped? |
| Team pool | Shared repair supplies | Who can spend it and when? |
| Reserved | A kit assigned to one player | Can another player use it in an emergency? |
| World resource | A battery lying on the ground | Who gets it if two players reach it together? |

A shared goal doesn't require every resource to be shared. Personal equipment can give players freedom to experiment while a shared budget creates decisions about the team's priorities.

Make the flow visible. If a teammate consumes the last repair kit, let the group know that the kit was used and what it accomplished. A useful action shouldn't look like unexplained loss.

## Two requests, one resource

Consider a shared pool containing 3 energy. Two players request actions costing 2 each at the same time. If both requests read the original balance and both spend, the pool drops to -1.

| Resolution rule | Result |
|---|---|
| First valid request in defined order | One spends 2, the other is rejected, 1 remains |
| Reserve before confirmation | One reserves 2, the available balance becomes 1 |
| Explicit group decision | Neither spends until a valid choice is confirmed |
| Split resource, if the action permits partial payment | The allocation must obey the total budget and the action's minimum cost |

Specify which requests are accepted, what the rejected player sees and whether a failed request consumes an action or cooldown. Don't leave the answer to whoever happens to implement the feature.

A shared quest has similar problems. Who receives credit if a player joins after a checkpoint? Can a player trigger the next phase while another is still exploring? Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest state design]] and [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]] to define these rules.

Test a teammate who spends everything early, as well as one who refuses to spend at all. A team resource may need personal limits, a recovery option or a different incentive. [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|Resource Flows and Feedback Loops]] covers the underlying model, and [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|Multiplayer Design Practice Exercise]] provides a small example to work through.

Shared targets and resources create different dependencies between people. See [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]] and [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]].

## Reserve resources without trapping them

Suppose a team has five energy. A repair requires three and a scan requires two. Each action needs a short setup, so the game reserves resources before consuming them. Available energy equals total unspent energy minus outstanding reservations.

| Step | Total unspent | Reserved | Available |
|---|---:|---:|---:|
| Initial | 5 | 0 | 5 |
| A reserves repair | 5 | 3 | 2 |
| B reserves scan | 5 | 5 | 0 |
| A cancels before commit | 5 | 2 | 3 |
| B completes scan | 3 | 0 | 3 |

Reject an unavailable resource request and explain why. Nothing disappeared when A cancelled. The reservation was released. B's completion consumed two exactly once.

A reservation blocks someone else from using part of the pool, so define what happens when it expires, the player disconnects or the action is interrupted. A client shouldn't be able to keep a resource indefinitely just by holding an interaction open. Work with engineering on the authoritative state and transaction rules.

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 14, "rankSpacing": 30}}}%%
flowchart TD
    A["Request"] --> B{"Available?"}
    B -->|No| C["Reject"]
    B -->|Yes| D["Reserve"]
    D --> E{"Commit?"}
    E -->|Yes| F["Consume"]
    E -->|No| G["Release"]
```

### Make reservation release independent of an old request

A fictional team has six energy units. Player A reserves four for a repair, while Player B reserves two for a scan. Neither action has committed. The unspent balance is six, but no energy remains available for another reservation.

A cancels the repair. Four units become available, and B reserves those four for a second supported activity. An old cancellation message associated with A's original reservation arrives afterward.

| Event | Unspent | Reserved | Available |
|---|---:|---:|---:|
| Both original reservations | 6 | 6 | 0 |
| A cancels | 6 | 2 | 4 |
| B reserves four | 6 | 6 | 0 |
| Old A cancellation arrives | 6 | 6 | 0 |
| B commits the two-unit scan | 4 | 4 | 0 |

The duplicate cancellation must not release B's newer claim. A reservation has an identity and a lifetime, not just an amount or a resource name. Committing the scan reduces both unspent and reserved energy by two. Available energy remains unchanged.

Use this fixture to agree on the consequences of cancellation, commitment and repeated events. Include a player leaving while their reservation is pending. Specify whether it is released, transferred or retained for a bounded recovery interval.

Design determines the permitted ownership changes and the player-visible result. Engineering owns the mechanisms that preserve reservation identity and authoritative balances. QA can verify the ledger without needing to assume any particular replication implementation.

## Don't confuse shared contribution with shared ownership

If a player supplies material to a group objective, decide whether that material still belongs to the individual or becomes part of the project. A player leaving after a contribution shouldn't be able to receive the same material back and leave the project progress unchanged unless duplication is intentional.

Test the resource ledger after cancellation, completion, repeated requests and simultaneous attempts. See [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]] and [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|Resource Flows and Feedback Loops]].

## Make concurrent resource spending a design decision

Use the separate shared-charge relay extension from [[Game Design/Multiplayer Design/Network-Aware Game Design#Choose the shared result before discussing replication\|the network-aware example]]. The team's two charge should be spent only once. Two attempts should not produce a negative charge balance or open conflicting versions of the objective.

| Case | Expected team state |
|---|---|
| Two eligible requests | One accepted attempt, two charge until commit |
| Accepted attempt cancelled | Ready, two charge |
| Accepted attempt completes | Restored, zero charge |
| Other player tries again after success | No further spend or restoration |

This is an example decision to serialize attempts, not a recommendation that all cooperative interactions forbid assistance. If the game should reward two players collaborating, design a different rule and test it separately.

The feature designer owns the shared cost, success and cooperation rules. Networking specialists determine how to implement the authoritative result and reconcile delayed updates. UX communicates busy, cancelled and completed states to both players. QA checks the resulting behavior with supported network conditions. See [[Game Design/Multiplayer Design/Network-Aware Game Design#Choose the shared result before discussing replication\|the networking example]] and [[Game Design/Multiplayer Design/Multiplayer Playtesting#Build a test matrix instead of changing everything at once\|multiplayer test matrix]].

## Settle a shared reward after someone leaves

Three players retrieve 12 salvage credits. One player finds the cache, another moves it and the third opens the extraction gate. The game grants each participant a four-credit claim when the cache is delivered. Before delivery, the salvage belongs to the objective rather than to the carrier.

The designer needs to decide when the claim becomes vested, meaning the player has earned it under the rules and can't lose it simply because their connection ends.

| Event | Example settlement rule |
|---|---|
| A leaves before delivery | A receives no vested claim yet. |
| A disconnects after delivery | A retains their four-credit claim. |
| A rejoins after settlement | Restore the existing claim, don't award it again. |
| A is replaced before delivery | Apply the stated participation rule to the replacement. |

If the game redistributes A's share at the moment of disconnection, it may encourage players to eject teammates before payout. If it awards an unconditional share on joining, players may enter and leave without contributing. Both are incentive problems, separate from the technical problem of making the payout happen once.

> [!TIP] Test the boundary of the reward
> Leave just before and just after the documented settlement event. Compare each participant's ledger. Repeat the test with a disconnect, reconnect and host migration if supported.

The participation rule needs to be visible before players begin the job. Don't require a last hit from every role if the intended contribution includes opening a route or defending a teammate. Use [[Game Design/Theory/Cooperative vs. Non-Cooperative Games#An agreement is only useful if the players can carry it out|agreement enforcement]] for the underlying strategic model and [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership|shared ownership]] for the social consequences.

## Design the release of an unused reservation

Two players share six construction units. A reserves four for a bridge but has not committed construction. B needs three for a barricade. B cannot proceed under a strict reservation policy even though no material has been consumed.

| Event | Available | Reserved | Consumed |
|---|---:|---:|---:|
| Start | 6 | 0 | 0 |
| A reserves four | 2 | 4 | 0 |
| A cancels | 6 | 0 | 0 |
| B commits three | 3 | 0 | 3 |

Define whether reservations expire, can be extended or require an explicit release. If they expire, a delayed commit must not consume units already reserved by someone else.

Show enough of the shared ledger that teammates can understand why a request is blocked. Test cancellation, departure and delayed confirmation. Engineering determines how the reservation is enforced; design owns the meaning and consequences of the policy.

## Preserve a shared contribution when the contributor leaves

A team construction objective requires six units of material. A player can contribute material permanently or pledge material that remains theirs until construction commits. Both types of contribution are allowed in this fictional fixture, but a pledged unit cannot be spent elsewhere while pledged.

| Event | Permanently deposited | Pledged | Total committed or reserved |
|---|---:|---:|---:|
| A deposits two | 2 | 0 | 2 |
| B pledges three | 2 | 3 | 5 |
| A leaves | 2 | 3 | 5 |
| B leaves before construction | 2 | 0 | 2 |
| C deposits four | 6 | 0 | 6 |

Assume departure releases a player's outstanding pledge to their inventory, while permanent deposits remain with the project. Construction is not yet complete merely because the sum of deposits and pledges reaches six. The group must commit construction, consuming any necessary pledged material and recording the finished project.

The same progress indicator should not silently treat these two types of contribution as interchangeable. If pledged material can be withdrawn, communicate how much progress is secured and how much is conditional. If a departed player receives a refund for a permanent deposit under a different policy, reduce the corresponding project balance as well.

Test departure on either side of commitment and verify that each unit belongs to exactly one destination. A completed project must not be undone merely because a participant leaves unless the design explicitly supports that behavior.

Use [[Game Design/Multiplayer Design/Multiplayer Progression|progression ownership]] and [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops|resource ledgers]] to distinguish retained benefits from refundable contributions.
