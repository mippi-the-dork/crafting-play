---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/shared-objectives-and-resources/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on shared goals, ownership and resource decisions.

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

Nothing disappeared when A cancelled. The reservation was released. B's completion consumed two exactly once.

A reservation blocks someone else from using part of the pool, so define what happens when it expires, the player disconnects or the action is interrupted. A client shouldn't be able to keep a resource indefinitely just by holding an interaction open. Work with engineering on the authoritative state and transaction rules.

```mermaid
flowchart TD
    A["Request resource"] --> B{"Available?"}
    B -->|No| C["Reject<br/>and explain"]
    B -->|Yes| D["Reserve"]
    D --> E{"Action commits?"}
    E -->|Yes| F["Consume<br/>reservation"]
    E -->|No| G["Release<br/>reservation"]
```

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
