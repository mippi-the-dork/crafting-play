---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/performance-aware-gameplay-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Define scale and degradation without guessing at runtime costs.

One destructible crate works fine. Two hundred crates that all spawn effects, notify AI agents and run collision queries may behave differently, even if each is cheap on its own. The designer should communicate how many might be active and why.

Performance is a shared production concern. Engineers profile and optimize implementation. Designers can help define which behavior matters, which updates can be delayed and what the experience can afford to lose.

## Describe the expected load

| Dimension | Example question |
|---|---|
| Simultaneous actors | How many turrets can be active in a room? |
| Update frequency | Does a distant NPC need a decision every frame? |
| Bursts | What happens when twenty explosions occur together? |
| Dependencies | Which effects, sounds, UI and AI queries are triggered? |
| Quality fallback | What can become cheaper without changing the rules? |

Don't choose target update rates from intuition alone. A 10 Hz perception check may affect a fast stealth mechanic very differently from an ambient crowd. If an approximation changes when a player is detected, it's a gameplay change, not just an optimization.

Profile representative content and peak combinations on relevant target hardware. Compare measurements before and after tuning changes. Some problems are GPU-bound, others CPU-bound or related to memory and I/O. A frame-rate number alone doesn't tell you which.

Use [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI simulation budgets]] and [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|world streaming]] to think about scale. [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]] helps separate useful evidence from misleading averages.

## Translate a content promise into a measurable test

An encounter may contain 200 active sensors. Each requests one spatial query per update. If all update at 10 Hz, the expected rate is 2,000 queries per simulation second under those assumptions. At 60 Hz, it's 12,000.

Those figures describe workload, not measured CPU time. Query cost depends on geometry, implementation and the hardware running the game. A smaller number of complex queries can cost more than a larger number of cheap ones.

Compare a representative encounter, the expected upper limit and a burst where several sensors activate at once. Ask engineering to capture the relevant timing measurements. Specify which sensing behavior must remain consistent and which updates may be staggered without violating the gameplay contract.

If a sensor can react up to 0.1 seconds later at 10 Hz under an ideal periodic schedule, that delay may affect a fast-moving player. Treat the timing decision as part of the design.

See [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI Simulation and Performance Budgets]] and [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI Perception and Awareness]].

## Separate average workload from peak workload

A room has 120 NPCs. Each performs one decision update every six simulation ticks. Suppose each decision has comparable cost for this simple workload model.

| Scheduling rule | Average per tick | Peak per tick |
|---|---:|---:|
| All NPCs update together | 20 | 120 |
| Six evenly sized groups | 20 | 20 |

```mermaid
xychart-beta
    title "Decision updates per tick"
    x-axis "Tick" [1,2,3,4,5,6]
    y-axis "Decisions" 0 --> 120
    bar [120,0,0,0,0,0]
    line [20,20,20,20,20,20]
```

The bars show synchronized updates, and the line shows the staggered schedule. Total decisions remain 120 across six ticks. The game may still have other workload peaks, and this chart doesn't predict frame time.

Staggering shifts when each NPC receives new information. If a guard's reaction to a player is required within a measured time, verify that the schedule preserves that constraint. Some interactions need immediate evaluation while background decisions can wait.

Use [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI budgets]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|timing boundaries]] to define a representative stress fixture. Ask engineering to profile actual work instead of using decision counts as a substitute for measurement.

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

## Measure the cost of making a decision late

A stealth sensor evaluates awareness at a regular interval. Engineering proposes reducing the update rate to help a crowded encounter. The designer needs to know whether that changes how far a player can move before the sensor reacts.

Assume a player moves at a constant 6 meters per second across a detection boundary. The sensor samples periodically and detects the player at the first eligible sample. Ignore processing time, occlusion and acceleration for this simplified model.

| Sensor rate | Sample interval | Maximum additional travel from sampling delay |
|---:|---:|---:|
| 60 Hz | 0.0167 s | 0.10 m |
| 20 Hz | 0.05 s | 0.30 m |
| 10 Hz | 0.10 s | 0.60 m |
| 5 Hz | 0.20 s | 1.20 m |

The bound is speed multiplied by the sample interval. Actual delay depends on when the player crosses relative to the sample schedule. A stall, additional processing or different movement can change the observed result.

```mermaid
xychart-beta
    title "Additional travel bound"
    x-axis "Sensor rate (Hz)" [60,20,10,5]
    y-axis "Meters" 0 --> 1.2
    bar [0.1,0.3,0.6,1.2]
```

If the encounter requires reaction within 0.30 meters under these assumptions, the 20 Hz schedule sits at the theoretical bound and leaves no allowance for other delays. Test the actual behavior before accepting it. The calculation doesn't establish CPU savings, and it doesn't mean all sensors need the same schedule.

See [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets|AI simulation budgets]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|simulation boundaries]].

## Exercise: distinguish throughput from a frame deadline

A hypothetical gameplay batch requires 6 ms of work every fourth frame. Its average cost is 1.5 ms per frame, but the frame that processes the batch still needs the full 6 ms.

At 60 frames per second, the nominal frame interval is approximately 16.67 ms. If other work on that same critical execution path takes 12 ms, the batch frame takes 18 ms and exceeds that interval, despite an average combined cost of 13.5 ms.

Compare distributing the batch across four frames with processing it together. Distribution may reduce the peak but delay the availability of some results. Specify which gameplay decisions can tolerate that delay. Engineering should measure the actual execution path; the paper estimate does not establish GPU cost, thread overlap or real frame rate.

## Estimate the cost of correlated activity

A level contains 120 sensors. Each needs an eligibility check four times per second. The average demand is 480 checks per second, but scheduling all sensors on the same update creates a different peak from distributing them.

Assume a 60-tick-per-second simulation and evenly staggered groups across each 15-tick interval.

| Schedule | Checks per active tick | Checks per second |
|---|---:|---:|
| Synchronized | 120 | 480 |
| Evenly staggered | 8 | 480 |

These are counts of work, not measured milliseconds. Staggering can change the relative time at which nearby sensors observe the same event, so the designer must decide whether those observations need a shared snapshot.

Use a representative encounter with a simultaneous activation, not just an idle room. Ask engineering to profile the actual processing path and distinguish scheduling improvements from changes to the gameplay rule. See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|timing boundaries]].

For Unreal projects, Epic's [Introduction to Performance Profiling and Configuration](https://dev.epicgames.com/documentation/unreal-engine/introduction-to-performance-profiling-and-configuration-in-unreal-engine) introduces profiling tools and their limitations. The sensor counts above are illustrative workload estimates; use captured execution measurements to evaluate actual costs.
