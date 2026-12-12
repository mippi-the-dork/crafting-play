---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-and-npc-behavior-practice-exercise/","dg-note-properties":{},"title":"AI and NPC Behavior Practice Exercise"}
---

> **Status: Needs Polish.** Original paper exercise on perception, limited knowledge, priority and decision timing.

## Gatehouse Watch

This exercise uses a guard from [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]]. The guard's job is to notice disturbances, respond to a confirmed threat and return to a routine when evidence runs out.

Don't simulate the guard's physical position yet. We're testing the decision layer: which action and destination it requests based on the facts it receives. A movement system would need its own route, completion and failure rules. The model is deliberately separate from the [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]] route graph.

## 1. Define inputs and state

There are three location labels: H (home post), M (mill) and R (ridge). Sight and sound events each have three possible values: none, M or R. A sight event means the sensing layer has already confirmed the player at that location. A sound event means a disturbance at that location, not necessarily the player.

An input also may be Disabled. Treat it as a separate event that overrides sensing. No reset exists within a run.

Track the decision state as a mode, a target (or none) and remaining continuation ticks. Start at Patrol, H, 0.

| Mode | Meaning |
|---|---|
| Patrol | Request normal home-post routine. |
| Chase | Request pursuit toward the confirmed location. |
| Search | Request search of the last confirmed location. |
| Investigate | Request inspection of a sound location. |
| Disabled | No action. |

Continuation ticks are whole abstract decision intervals, not frames or measured seconds. Higher values are not inherently better.

## 2. Establish the priority order

Evaluate once per tick. Apply the first matching rule and output the new state.

| Priority | Condition | Next state |
|---:|---|---|
| 1 | Disabled event or current mode Disabled | Disabled, no target, 0 |
| 2 | Confirmed sight at location X | Chase, X, 2 |
| 3 | Current mode Chase or Search with remaining ticks > 0 | Search, retain target, remaining ticks minus 1 |
| 4 | Sound at location X | Investigate, X, 1 |
| 5 | Current mode Investigate with remaining ticks > 0 | Investigate, retain target, remaining ticks minus 1 |
| 6 | Otherwise | Patrol, H, 0 |

The tick with confirmed sight sets a two-tick continuation budget. On the next two ticks without sight, Search uses the remembered location, then the budget is exhausted. A new confirmed sight refreshes the budget and updates the target.

Sound doesn't override an unexpired confirmed memory in this example. A new sound can replace an investigation target. When the sound stops, the guard continues investigating for one more tick. This doesn't mean the guard has physically reached the destination.

The model never receives the hidden current player position. It only receives the two event values. That information boundary is part of the design contract.

## 3. Trace a sequence

At the start, the player is hidden from the guard. A disturbance occurs at the mill. Later the guard sees the player at the ridge, loses sight and receives a different sound.

| Tick | Sight | Sound |
| ---: | --- | --- |
| 1 | None | M |
| 2 | None | None |
| 3 | R | M |
| 4 | None | M |
| 5 | None | None |
| 6 | None | M |
| 7 | None | None |
| 8 | None | None |
| 9 | M | None |
| 10 | Disabled event |  |
| 11 | R | None |

Predict the mode, target and remaining memory after each tick.

> [!EXAMPLE]- Reveal the expected outputs
>
> | Tick | Expected output |
> | ---: | --- |
> | 1 | Investigate, M, 1 |
> | 2 | Investigate, M, 0 |
> | 3 | Chase, R, 2 |
> | 4 | Search, R, 1 |
> | 5 | Search, R, 0 |
> | 6 | Investigate, M, 1 |
> | 7 | Investigate, M, 0 |
> | 8 | Patrol, H, 0 |
> | 9 | Chase, M, 2 |
> | 10 | Disabled, none, 0 |
> | 11 | Disabled, none, 0 |
>
> The sight event at tick 3 wins over sound. The sound at tick 4 doesn't silently replace confirmed memory. The sound at tick 6 becomes relevant after the search expires.

## 4. Test unexpected situations

| Test | Expected behavior |
|---|---|
| Sound and sight arrive together | Chase uses sight location. |
| No sight for two ticks after confirmation | Search retains last sight location both ticks. |
| No sight or sound on next tick | Patrol. |
| Sight returns during search | Chase uses new confirmed location and resets continuation. |
| New sound during investigation | Investigate new sound location. |
| Disabled during any mode | No action, even with later sight. |
| Hidden player moves without an event | Decision unaffected. |

Try every reachable state against every possible input. There are nine combinations of sight and sound plus the Disabled event. The baseline rules have 12 reachable states and 120 state/input combinations. You can enumerate them by starting with Patrol and adding unseen results until no new states appear.

These checks can establish that the decision model behaves as written. They cannot establish whether the guard sees a real player, follows a path, animates correctly or communicates its awareness in a game.

## 5. Change the behavior deliberately

Try letting sound interrupt Search, or extending confirmed memory to three ticks. Record which cases change. The first variant makes the guard more distractible. The second changes how long the agent requests search. Neither proves a particular difficulty change until actual play is observed.

Next, prototype an NPC in the basin. Define how it selects a path to the requested location, handles a flooded route, reacts when a move fails and tells the player what it's doing. Use [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|navigation]], [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]], [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|stealth design]] and [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|world integration]].

Keep the sensing, decision and execution traces available. If a player says the guard is cheating, inspect which observations reached the decision system before changing its behavior.

## Test a single change to the priority order

In the baseline, the guard ignores sound while it has unexpired confirmed memory. Try a variant that prioritizes a new sound over continuation of Chase or Search, but still prioritizes confirmed sight over sound.

Keep every other rule the same. Starting at Patrol, use the following inputs in both models.

| Tick | Sight | Sound | Baseline | Variant |
|---:|---|---|---|---|
| 1 | R | None | Chase, R, 2 | Chase, R, 2 |
| 2 | None | M | Search, R, 1 | Investigate, M, 1 |
| 3 | None | None | Search, R, 0 | Investigate, M, 0 |
| 4 | None | None | Patrol, H, 0 | Patrol, H, 0 |
| 5 | R | M | Chase, R, 2 | Chase, R, 2 |

The variant can be redirected by sound immediately after losing sight. It doesn't retain the confirmed location anywhere in this deliberately small model, because the investigation overwrites the target field. In a real guard, you may want separate records for the last confirmed sighting and the current action destination.

Use [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|AI Knowledge Memory and Beliefs]] to design those records before changing the rule again. If you're testing it in a playable space, keep level geometry and movement speed fixed. Observe whether the player understands when they can redirect the guard rather than assuming the new priority is automatically easier.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Extend confirmed memory by one tick

Change only priority 2 so a confirmed sighting produces Chase, X, 3 instead of Chase, X, 2. Keep the countdown rule, sight priority, sound priority and disable rule identical. This variant requests search for three subsequent ticks without confirmed sight.

| Tick | Sight | Sound | Baseline | Longer memory |
|---:|---|---|---|---|
| 1 | R | None | Chase, R, 2 | Chase, R, 3 |
| 2 | None | M | Search, R, 1 | Search, R, 2 |
| 3 | None | None | Search, R, 0 | Search, R, 1 |
| 4 | None | M | Investigate, M, 1 | Search, R, 0 |
| 5 | None | M | Investigate, M, 1 | Investigate, M, 1 |
| 6 | M | R | Chase, M, 2 | Chase, M, 3 |
| 7 | Disabled | | Disabled, none, 0 | Disabled, none, 0 |
| 8 | R | None | Disabled, none, 0 | Disabled, none, 0 |

The important difference appears at tick 4. The baseline guard has exhausted its confirmed memory continuation and investigates the new sound. The variant spends another tick searching the ridge. At tick 5 both investigate the mill.

There are 14 reachable states in the longer-memory model, compared with 12 in the baseline. Each has ten possible inputs, so checking every reachable state against every input requires 140 and 120 combinations, respectively.

### Exercise: make confirmed memory expire immediately

Return to the original Gatehouse Watch rules. Change priority 2 so confirmed sight produces Chase, X, 0. Every other priority stays unchanged. This deliberately removes continuation after loss of sight, without removing the ability to chase while confirmed sight is present.

Predict the outputs for the following five ticks, starting at Patrol, H, 0.

| Tick | Sight | Sound |
|---:|---|---|
| 1 | M | None |
| 2 | None | R |
| 3 | None | None |
| 4 | R | M |
| 5 | None | None |

> [!EXAMPLE]- Reveal the expected outputs
>
> | Tick | Baseline | Zero continuation variant |
> |---:|---|---|
> | 1 | Chase, M, 2 | Chase, M, 0 |
> | 2 | Search, M, 1 | Investigate, R, 1 |
> | 3 | Search, M, 0 | Investigate, R, 0 |
> | 4 | Chase, R, 2 | Chase, R, 0 |
> | 5 | Search, R, 1 | Patrol, H, 0 |
>
> Confirmed sight still wins over sound. Search is no longer reachable because Chase never begins with a positive continuation budget. The guard can still investigate a sound and continue that investigation for one tick.

Enumerate all reachable states and their ten possible inputs in the variant. Compare the count and reachable modes with the original model. The point is to identify which behavior becomes impossible, not just whether a particular trace changes.

In a playable test, observe what the player thinks happened when the guard loses sight. Immediate return to routine could appear to be an intentional simple rule or an implausible loss of awareness. Keep that interpretation separate from the correctness of the state model.

## Turn the decision model into a level test

Greybox a home post, mill and ridge. Make a wall that breaks sight between the two destinations and an alternate route the player can use while hidden. Record the actual sensory events first, then compare the guard's decisions with the written model. Don't treat the paper model's ticks as seconds unless you define that mapping.

Try deliberately distracting the guard just as its search expires. Ask the player what they think the guard knows. Only change the memory duration if the longer or shorter search produces the intended decision opportunities. Use [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|Stealth Detection and Search]] and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI Playtesting and Verification]].


## Compare the reachable behavior of each rule variant

The earlier exercises change one priority or continuation duration at a time. Before reviewing the worked comparison, enumerate each variant from the original Patrol state. Use the nine sight/sound combinations plus the separate Disabled input. Count distinct states including mode, target and remaining continuation, rather than counting action histories.

> [!example]- Worked enumeration
>
> | Rule variant | Reachable states | State/input combinations | Search reachable? |
> |---|---:|---:|---|
> | Baseline | 12 | 120 | Yes |
> | Sound before search continuation | 12 | 120 | Yes |
> | Three confirmed continuation ticks | 14 | 140 | Yes |
> | Zero confirmed continuation ticks | 8 | 80 | No |
>
> The sound-priority variant changes transitions without changing the set of reachable states. The longer-memory variant adds one Search state per remembered location. The zero-continuation variant removes both Search countdown states for each location; Chase itself remains reachable.

Across all four models, verify that Disabled is absorbing, confirmed sight wins over sound, and Search can only retain a target from a prior confirmed Chase or Search with positive continuation. These checks concern the represented decision state, not physical movement or actual sensory accuracy.

The enumeration covers 460 state/input combinations across the four models, including repeated input combinations for Disabled. That is a count of transition cases, not the number of independent player observations or a probability of a particular outcome.

Try identifying an input sequence that produces different behavior without changing the reachable state count. Then identify a behavior that becomes impossible in the zero-continuation model. This distinction is useful when reviewing a small priority change that might otherwise appear harmless.

See [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|reachability]] and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification|invariant tests]].
