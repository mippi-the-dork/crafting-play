---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/performance-aware-gameplay-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Define scale and degradation without guessing at runtime costs.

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

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].
