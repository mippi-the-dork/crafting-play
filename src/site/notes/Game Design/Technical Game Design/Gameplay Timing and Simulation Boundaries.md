---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/gameplay-timing-and-simulation-boundaries/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Distinguish simulation time, real time and presentation.

A poison effect applies 10 damage every second for five seconds. Does it tick immediately? Does the final tick happen exactly as the effect expires? If the player pauses the game for a minute, does it still expire?

These questions concern clocks and timing rules. Don't leave them to whichever timer API gets used first.

## Pick a clock

| Clock | Possible use |
|---|---|
| Simulation time | Gameplay cooldowns and status effects that pause with the game. |
| Real elapsed time | Timed operations that should continue through an in-game pause, if explicitly intended. |
| Presentation time | Animation, UI and effects, which may be scaled independently. |
| Fixed simulation tick | Discrete decisions or physics updates at a specified interval. |

For the poison example, specify no initial tick, ticks at elapsed simulation seconds 1, 2, 3, 4 and 5, then expire. If a single update crosses two tick boundaries, both scheduled damage applications need a defined outcome. Removing the effect before the tick at exactly 5 is a different design.

A fixed timestep uses a regular simulation interval. It can help make step sizes consistent, but it doesn't guarantee determinism, meaning identical outcomes from identical initial conditions and inputs, across every machine or engine. Rendering can happen at a different rate from simulation.

Glenn Fiedler's [*Fix Your Timestep!*](https://gafferongames.com/post/fix_your_timestep/) is further reading on the engineering issues of simulation step sizes. [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|rates and frame independence]] explains the designer-facing arithmetic. [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|input buffering]] and [[Game Design/Combat Design/Attack Timing and Commitment\|combat timing]] are examples where the boundaries change how play feels.

## Test the final tick explicitly

A status effect deals 10 damage at each elapsed simulation second from 1 through 5. Assume no mitigation or immunity, and enough target health that the effect can finish.

| Update interval | Scheduled damage crossed |
|---|---|
| 0 to 0.6 s | None |
| 0.6 to 1.4 s | At 1 s |
| 1.4 to 3.2 s | At 2 and 3 s |
| 3.2 to 5 s | At 4 and 5 s |

The result is 50 damage if every scheduled application is processed and the effect expires after the fifth one. If an update crosses the end of the effect, it must not generate a sixth application.

Now consider an explicit cancellation request at exactly 5 seconds. Does cancellation resolve before the final application? With this example, either 40 or 50 damage is possible depending on the order policy. Pick the intended behavior and test it.

For an implementation that uses integer simulation ticks, define which tick corresponds to the time boundary. Don't compare unrelated presentation and gameplay clocks. See [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|Rates Time and Frame Independence]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]].

## Handle elapsed time without losing scheduled work

A generator produces one unit every 0.25 simulation seconds. Updates reach it at irregular intervals. Assume every crossed production boundary is evaluated, no capacity limit and no initial unit.

| Time reached | New units | Total |
|---:|---:|---:|
| 0.2 | 0 | 0 |
| 0.65 | 2 | 2 |
| 0.8 | 1 | 3 |
| 1.15 | 1 | 4 |

```mermaid
xychart-beta
title "Units at sampled updates"
    x-axis ["0.2","0.65","0.8","1.15"]
    y-axis "Total units" 0 --> 4
    bar [0,2,3,4]
```

These are samples at irregular update times, not equally spaced time intervals. The second update crosses two production boundaries.

A timer that simply adds one unit whenever enough time has passed loses a unit on the second update. It also loses the fractional time already accumulated if it resets elapsed time to zero.

Under this example, the residual time at 1.15 seconds is 0.15 seconds. Preserve that residual until the next production boundary.

For nonnegative elapsed simulation time $t$ and a positive production interval $p$, with no initial unit or capacity cap:

$$
N=\left\lfloor\frac{t}{p}\right\rfloor,\qquad r=t-Np
$$

$N$ counts completed intervals, and $r$ is the unconsumed time in seconds. In an incremental simulation, add the new elapsed time to the previous residual before calculating the number of newly crossed boundaries. Test exact interval boundaries using the actual clock representation.

> [!WARNING] Catch-up work needs a policy
> A long stall may cross many boundaries. Decide whether every effect must be resolved, whether equivalent operations can be batched, or whether elapsed time is intentionally discarded. Those choices can affect gameplay.

For a resource generator, batching may work if no other action depends on intermediate units. For a damage-over-time ability, intermediate effects may trigger other state changes, so multiplying damage isn't always equivalent.

See [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|rate accumulation]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|resolution ordering]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

## Separate an input buffer from an action's eligibility

An attack is recovering until simulation tick 12. The player requests another attack at tick 9. Rather than rejecting the input immediately, the game may retain it briefly and evaluate it when recovery ends.

For this example, an input submitted at tick t remains valid through tick t + 3, inclusive. Evaluate the buffered input at tick 12 after recovery ends. Assume all other eligibility conditions are satisfied.

| Input tick | Last valid tick | Can start at tick 12? |
|---:|---:|---|
| 8 | 11 | No |
| 9 | 12 | Yes |
| 10 | 13 | Yes |
| 11 | 14 | Yes |

At 60 simulation ticks per second, three ticks correspond to 0.05 seconds. The inclusive boundary is a deliberate rule; it isn't an argument for a particular simulation rate or buffer duration.

```mermaid
flowchart TD
    A["Receive input"] --> B["Retain request until expiry"]
    B --> C{"Action eligible?"}
    C -->|Yes| D{"Still valid?"}
    D -->|Yes| E["Consume and start"]
    D -->|No| F["Discard"]
    C -->|No| G["Check again while valid"]
```

Define whether a newer input replaces the buffered one, whether a stun clears it and which clock controls expiry during pause or slow motion. Otherwise the same buffer can cause surprising actions after a cutscene or interruption.

Test the final valid tick and the first expired tick. Then evaluate the actual feel under realistic input conditions. The fixture verifies the rule, not whether the chosen buffer feels good. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event ordering]].

## Define how a timing change affects work already in progress

A crafting upgrade reduces the duration of a four-second recipe to two seconds. The upgrade is acquired after one second of work. Several timing policies are plausible.

| Policy | Remaining time |
|---|---:|
| Existing job retains original duration | 3 s |
| Preserve completed fraction under new duration | 1.5 s |
| Preserve elapsed seconds under new duration | 1 s |

The second policy preserves 25% completion, whereas the third treats the original second as half of the new duration. These are distinct rules, even if the same upgrade description is used.

Decide what happens if the new duration is already shorter than the elapsed work and whether the completion occurs immediately or at the next resolution boundary. Specify how the progress display derives from the committed schedule.

Test upgrade at start, halfway and immediately before completion, including a repeated upgrade notification. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event ordering]].
