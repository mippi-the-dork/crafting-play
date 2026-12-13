---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/multiplayer-design-practice-exercise/","dg-note-properties":{},"title":"Multiplayer Design Practice Exercise"}
---

> **Status: Needs Polish.** Original paper exercise for two players. The rule model and example outcomes have been checked, but the exercise still needs tests with human participants.

## Relay Pair

Two players run a small cargo relay. One operates the station, the other carries cargo. They have four rounds to deliver at least two cargo units. Both players can discuss the plan, but each must lock their own action for the current round before either action is revealed. For a separate single-player exercise in reachability and route planning, try [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]].

You need paper, six counters and two sets of action cards or slips.

### Starting state

| Variable | Initial value | Limits |
|---|---:|---|
| Battery | 1 | 0-3 |
| Cargo | 0 | 0-2 |
| Delivered | 0 | Nonnegative |
| Calibrated | No | Yes or no |
| Round | 1 | Four rounds total |

Battery and cargo are shared. Delivered counts successful deliveries. Calibration remains active once completed.

### Operator actions

| Action | Condition | Effect |
|---|---|---|
| C (Charge) | Always | Add 2 battery, capped at 3 |
| K (Calibrate) | Battery at least 1 and not already calibrated | Spend 1 battery, set Calibrated to Yes |
| W (Wait) | Always | No change |

### Courier actions

| Action | Condition | Effect |
|---|---|---|
| G (Gather) | Always | Add 1 cargo, capped at 2 |
| D (Deliver) | Calibrated and at least 1 battery and 1 cargo | Spend 1 battery and 1 cargo, add 1 delivered |
| W (Wait) | Always | No change |

Charge and Gather are accepted even if you're at the cap. They just provide no extra resources.

### Resolve a round

1. Discuss using the current shared state if you want.
2. Each player locks exactly one action for their role. Don't change it after locking.
3. Reveal both choices together.
4. Check and resolve the Operator action first, then check and resolve the Courier action against the updated state.
5. Reject an ineligible action without spending anything or changing its resources. The other action still resolves independently.
6. Advance the round after both actions have been checked. After round 4, evaluate the goal and end the activity.

The group wins if Delivered is at least 2 and Calibrated is Yes at the end of round 4. Otherwise it loses. There is no early win and no further action after the end. This paper version waits for both players to lock. It doesn't define a timeout policy. If you later implement it, repeated or late requests must not resolve a role twice or advance the round again.

The round resolves the Operator first and the Courier second. The second request sees the updated state. This is why the order matters to the worked plans.

```mermaid
flowchart TD
    A["Choose both requests"] --> B["Resolve Operator"]
    B --> C["Update shared state"]
    C --> D["Resolve Courier"]
    D --> E["Record end of round"]
```

## Two successful plans

Write four rounds of requests for each role. Trace battery, cargo, deliveries and calibration after every round before checking the examples.

> [!EXAMPLE]- Reveal two successful plans
>
> | Round | Plan A Operator / Courier | Battery | Cargo | Delivered | Calibrated |
> |---:|---|---:|---:|---:|---|
> | 1 | K / G | 0 | 1 | 0 | Yes |
> | 2 | C / D | 1 | 0 | 1 | Yes |
> | 3 | W / G | 1 | 1 | 1 | Yes |
> | 4 | C / D | 2 | 0 | 2 | Yes |
>
> | Round | Plan B Operator / Courier | Battery | Cargo | Delivered | Calibrated |
> |---:|---|---:|---:|---:|---|
> | 1 | C / G | 3 | 1 | 0 | No |
> | 2 | K / D | 1 | 0 | 1 | Yes |
> | 3 | C / G | 3 | 1 | 1 | Yes |
> | 4 | W / D | 2 | 0 | 2 | Yes |
>
> Both reach the same terminal state using different requests. Plan B depends on calibration resolving before delivery in round 2. Plan A also works if the last Charge is replaced with Wait, but that ends with zero battery instead of two.

## Check the rule space

Each role has three requests, so there are nine possible pairs per round. Count unique states separately from histories (different sequences that lead to a state). The table includes the round number implicitly.

| Rounds resolved | Unique reachable states | Histories with every request accepted | All request histories |
|---:|---:|---:|---:|
| 0 | 1 | 1 | 1 |
| 1 | 6 | 6 | 9 |
| 2 | 13 | 34 | 81 |
| 3 | 21 | 195 | 729 |
| 4 | 27 | 1130 | 6561 |

Three terminal states meet the win condition. There are 26 winning histories with every request accepted and 54 winning histories when rejected requests are included. These counts aren't estimated win rates. Players won't necessarily select requests uniformly, and different histories can represent the same outcome.

You can reproduce the counts by starting with one history at the initial state. For each state, try every request pair, resolve using the written order, and add the incoming history count to the resulting state. Maintain a separate count that excludes histories containing any rejected request. Repeat four times.

## Change one rule

Resolve the Courier first instead. Try Plans A and B again without changing the locked choices. Record which actions become invalid, then find a working strategy with the new order. Keep the same starting values and objective. This isolates the effect of ordering rather than changing several rules at once.

Then run the original version with two people who haven't read the successful plans. Let them play twice. Which actions require discussion? Does one person give instructions to the other every turn? Do the role restrictions create decisions or just divide up a calculation?

Record the actual shared state, locked choices, accepted or rejected actions and any confusion about the resolution order. If the exercise is too easily solved by one participant, try designing an information split as a separate variant. Don't report the state counts for the original game as counts for the variant.

Use [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|Cooperative Game Mechanics]], [[Game Design/Multiplayer Design/Asymmetric Gameplay\|Asymmetric Gameplay]], [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared Objectives and Resources]], [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]] and [[Game Design/Multiplayer Design/Multiplayer Playtesting\|Multiplayer Playtesting]].

## Compare both resolution orders

Try the Courier-first variant described above before looking at these results. The original plans both fail in round 2 under the changed rule. Plan A has no battery available when the Courier attempts delivery. Plan B hasn't calibrated the station yet. In each case the Operator still resolves normally afterward.

A successful Courier-first plan uses the spare cargo capacity.

| Round | Operator / Courier | Battery | Cargo | Delivered | Calibrated |
|---:|---|---:|---:|---:|---|
| 1 | C / G | 3 | 1 | 0 | No |
| 2 | K / G | 2 | 2 | 0 | Yes |
| 3 | C / D | 3 | 1 | 1 | Yes |
| 4 | W / D | 2 | 0 | 2 | Yes |

Notice round 3. The Courier spends one battery before the Operator charges. Under the original order, the charge caps the battery first and the delivery then reduces it to 2. Both versions win with this plan but produce different terminal battery values.

| Rounds resolved | Unique states, Courier first | All accepted histories | All histories |
|---:|---:|---:|---:|
| 0 | 1 | 1 | 1 |
| 1 | 6 | 6 | 9 |
| 2 | 12 | 32 | 81 |
| 3 | 19 | 172 | 729 |
| 4 | 26 | 950 | 6561 |

There are 18 winning histories with rejected requests allowed, including 8 where every request is accepted. Three terminal states meet the win condition. Compared with the original 54 and 26, simply reversing the order changes which requests can succeed. It doesn't establish that one version is more fun.

### Exercise: reduce the cargo capacity

Return to the original four-round Relay Pair model with Operator-first resolution. Change only the maximum stored cargo from two units to one. Gather is still accepted at capacity and adds nothing in that case. All other starting values, action rules and the win condition remain unchanged.

Predict whether the two original successful plans still work. Both alternate Gather and Deliver, so neither needs to store two cargo units at once. Trace each plan to verify the prediction before enumerating every request history.

> [!EXAMPLE]- Reveal the expected results
>
> Both original plans still win and finish with battery two, cargo zero, delivered two and calibration active.
>
> A winning history must contain at least two Gather and two Deliver requests from the Courier. With only four rounds, both deliveries must succeed and neither gather can be wasted. The reduced capacity eliminates the possibility of gathering twice before delivering twice.
>
> Under the original Operator-first model, this removes some winning histories without making the objective impossible. Enumerate the full state space to distinguish the effect on valid request histories from the effect on successful outcomes.

Try the Courier-first successful plan from the preceding section without changing its requests. Its second Gather no longer adds a cargo unit, so the last Deliver cannot succeed. Do not infer that the entire Courier-first variant is impossible from this single failed plan. Enumerate that combination of rules separately if you want to investigate it.

This variant is useful for examining the relationship between buffering and coordination. A larger storage capacity can let participants prepare ahead of an action dependency. A smaller capacity can require tighter alternation. Compare the effect on communication and planning in an actual two-player session, not just the number of winning histories.

## Add a timeout as a separate variant

Return to the original Operator-first rule. Suppose each role can lock one request for the active round. Accept the first valid lock resolved strictly before the authoritative deadline for each role. A valid lock here means a recognized request for the current session, round and role, not a guarantee that the action can succeed when resolved. At the deadline, substitute Wait for each missing lock. Once the round resolves, reject old requests using the session, round and role identifiers. This changes the original paper game's waiting policy.

| Case | Expected behavior |
|---|---|
| Operator locks C, Courier times out | Resolve C / W once |
| Courier's G arrives after resolution | Reject as belonging to a completed round |
| Duplicate accepted lock arrives | Preserve the original locked action |
| Both time out | Resolve W / W and advance once |
| Final round closes | Reject further requests |

Test the timeout while a player is disconnected and while both players are connected but decide slowly. Check if waiting deliberately can reveal information or change the already locked action. See [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]] and [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]].

## Exercise: combine the cargo limit with reversed resolution

Use the reduced cargo capacity of one from the earlier exercise. Enumerate both resolution orders independently while retaining the original initial state, four-round limit and delivery target. Try to predict whether a successful strategy exists in each version before revealing the counts.

> [!EXAMPLE]- Reveal the expected results
>
> | Result | Operator first | Courier first |
> |---|---:|---:|
> | Reachable terminal states | 18 | 15 |
> | Winning terminal states | 2 | 0 |
> | All request histories | 6561 | 6561 |
> | Histories with all requests accepted | 1112 | 942 |
> | Winning request histories | 18 | 0 |
> | Winning histories with all requests accepted | 8 | 0 |
>
> With capacity one, two deliveries in four rounds require the Courier to alternate Gather, Deliver, Gather, Deliver. No Gather can be wasted. Courier-first resolution means calibration and sufficient battery must already exist before the second-round delivery. The Operator has only the first round to prepare both requirements. Charging leaves calibration incomplete; calibrating spends the initial battery. Waiting satisfies neither requirement. The second-round delivery cannot succeed.
>
> Operator-first resolution permits the Operator to supply the missing requirement in round two. The original plans still work.

The impossibility follows from the combined rules, not from either change alone. Courier-first resolution remains solvable with the original capacity two. Capacity one remains solvable with Operator-first resolution.

Try increasing the round limit or changing the initial battery as a separate experiment. Predict which dependency is relaxed and enumerate the resulting model before claiming the change restores completion.

Use [[Game Design/Multiplayer Design/Cooperative Game Mechanics|cooperative dependencies]] and [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces|solution space analysis]] to examine whether a buffering restriction supports the intended coordination or accidentally removes all valid plans.
