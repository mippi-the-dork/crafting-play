---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/rates-time-and-frame-independence/","dg-note-properties":{}}
---

> **Status: Polished.** Express continuous rates and discrete updates without mixing units.

A player regenerates 12 health per second. A naive script adds 12 health every rendered frame. At 30 frames per second that's 360 health per second. At 60 it's 720. The rule is tied to display frequency instead of time.

For a constant rate r and interval dt, the change is r × dt.

| Update rate | dt | Health added each update | Total in one second |
|---:|---:|---:|---:|
| 30 Hz | 1/30 s | 0.4 | 12 |
| 60 Hz | 1/60 s | 0.2 | 12 |
| 120 Hz | 1/120 s | 0.1 | 12 |

Keep fractional progress internally. An integer display can round the presentation without changing the stored value; integer health may instead require a separate accumulator. Rounding 0.2 to zero every update would eliminate healing. Specify when and how whole units are applied.

The amount per update decreases at higher update rates, but the total remains 12 health in one second under the stated assumptions.

```mermaid
xychart-beta
    title "Health per update"
    x-axis ["30 Hz", "60 Hz", "120 Hz"]
    y-axis "Health" 0 --> 0.5
    bar [0.4, 0.2, 0.1]
```

## Discrete events are different

A turret fires every 0.25 seconds. If the simulation advances by 0.6 seconds and it started just after a shot, two scheduled shots are crossed, at 0.25 and 0.5. There's 0.1 seconds of elapsed time toward the next shot. The designer needs to decide whether to process all overdue shots, cap catch-up, delay them or use another rule. Each choice affects gameplay.

Use elapsed simulation time and scheduled boundaries instead of counting rendered frames for this kind of rule. A fixed simulation tick is often useful, but you still need an explicit policy for pauses, time scaling, long stalls and accumulation.

Glenn Fiedler's [*Fix Your Timestep!*](https://gafferongames.com/post/fix_your_timestep/) explores simulation stepping further, including the separate numerical stability problem. Use [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|timing contracts]], [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|acceleration and braking]] and [[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing\|smoothing]] to understand why multiplying by dt doesn't solve every simulation problem.

## Recover from a long update without inventing extra time

Suppose an ability schedules a pulse every 0.2 seconds, starting after the first full interval. One update advances elapsed simulation time from 0 to 0.55 seconds. Exactly two pulse boundaries have passed. The partial interval is 0.15 seconds.

If the next update advances time by 0.05 seconds, a third boundary is reached. Resetting the accumulator to zero after each update would have lost the partial interval.

The game still needs a policy if it can't process every overdue event safely. Applying three attacks all at once may be unacceptable in real-time combat. Keeping pending events can create a backlog. Dropping pulses changes effective damage over time. These are different design rules, not interchangeable optimizations.

In a test fixture, compare regular updates against uneven updates with the same total elapsed time. Under a no-drop schedule and exact arithmetic, both should cross the same boundaries. Allow for numerical precision around exact tick times and document which clock advances during pauses. See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]]. A schedule that preserves elapsed time still needs an integration step size suitable for the simulation.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Keep fractional progress when the display shows integers

Suppose a repair tool restores 7 integrity points per second, but integrity is applied only in whole points. At each update, add the new fractional amount to an accumulator. Apply its whole part, then keep the fraction for the next update.

$$
c_{\text{added}}=r\Delta t
$$

In this formula $r$ is points per second and $\Delta t$ is elapsed seconds. With an accumulator $a$ that begins at zero, apply the following after adding each update's amount.

$$
n=\lfloor a\rfloor
$$

$$
a_{\text{next}}=a-n
$$

The floor operation rounds down to an integer. This example assumes no cap has been reached and the recipient remains eligible throughout.

| Step (s) | Newly accrued | Applied | Kept |
|---:|---:|---:|---:|
| 0.2 | 1.4 | 1 | 0.4 |
| 0.1 | 0.7 | 1 | 0.1 |
| 0.7 | 4.9 | 5 | 0 |

The total elapsed time is one second, producing seven points. The second update applies one point because its 0.7 newly accrued points combine with the 0.4 carried forward. Rounding away the fraction after each update would change the result.

> [!WARNING] A rate is not a discrete event schedule
> Multiplying by elapsed time works for this constant rate, but not every rule can be evaluated once per frame. Decide how missed event boundaries, pauses and resource caps affect the accumulator.

Use [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|timing contracts]] to define the clock. Check the simulation behavior separately when the step size changes.

## Preserve event phase when changing a repeating interval

A turret fires every two seconds. One second has elapsed since the last shot when a status effect changes its interval to one second. What should happen to the current timer?

There are several legitimate rules. The designer needs to choose which one serves the experience.

| Policy | Time until next shot |
|---|---:|
| Preserve elapsed fraction | 0.5 s |
| Restart timer at new interval | 1 s |
| Preserve absolute remaining time | 1 s |
| Re-evaluate elapsed time against new interval | 0 s |

The first policy preserves the timer's 50% progress. With elapsed time $e$, old interval $T_o$ and new interval $T_n$, the new remaining duration is:

$$
R=T_n\left(1-\frac{e}{T_o}\right)
$$

This expression assumes both intervals are strictly positive and elapsed time is between zero and the old interval. At the old interval boundary, resolve the scheduled event according to the defined ordering rule before applying a new interval. A zero interval is not a finite repeating timer.

If the effect instead changes the interval to four seconds, preserving fraction gives two seconds remaining, restarting gives four and preserving absolute remaining time gives one. Re-evaluating elapsed time against the new interval gives three seconds.

The examples intentionally keep these policies separate. The fact that two policies produce the same answer in one case doesn't mean they are equivalent.

Define what occurs when an interval changes exactly on a scheduled event boundary. Test whether a timer can emit two events or lose one during the transition. See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|simulation timing]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event ordering]].

## Decide what happens to unused simulation time

A fixed-step simulation and a rendering frame don't necessarily advance together. Suppose an update arrives after 95 ms and your simulation step is 20 ms. Four complete steps consume 80 ms; 15 ms remains for the next update.

| Policy | Steps executed | Time retained | Time discarded |
|---|---:|---:|---:|
| No step cap | 4 | 15 ms | 0 ms |
| Cap at three, retain backlog | 3 | 35 ms | 0 ms |
| Cap at three, discard whole excess steps | 3 | 15 ms | 20 ms |

The last two policies both limit work, but they produce different gameplay clocks. Retaining backlog allows the simulation to catch up later; discarding it means simulated time falls behind elapsed time. Neither policy automatically makes an overloaded game responsive.

Specify which clock advances cooldowns, damage effects and encounter timers. If a cooldown follows elapsed time while movement follows simulation time, a hitch can change the number of actions available over the same distance.

> [!EXAMPLE]- Exercise: split the update
> Compare an uninterrupted 95 ms update with five updates of 19 ms, starting with an empty accumulator and no cap. Both should complete four 20 ms steps and retain 15 ms. Repeat with a cap of three steps per update. With a single 95 ms update, retaining backlog leaves 35 ms pending; discarding excess whole steps leaves 15 ms pending and drops 20 ms. Five 19 ms updates never hit the cap, execute four steps and retain 15 ms under either policy. The grouping of elapsed time now matters.

See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|simulation boundaries]] before deciding which behavior belongs in the feature contract.
