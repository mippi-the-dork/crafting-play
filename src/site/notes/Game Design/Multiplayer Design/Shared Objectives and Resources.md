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

Test a teammate who spends everything early, as well as one who refuses to spend at all. A team resource may need personal limits, a recovery option or a different incentive. [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|Resource Flows and Feedback Loops]] covers the underlying model, and [[Game Design/Multiplayer Design/Multiplayer Design Practicum\|Multiplayer Design Practicum]] provides a small example to work through.

Shared targets and resources create different dependencies between people. See [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]] and [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]].

