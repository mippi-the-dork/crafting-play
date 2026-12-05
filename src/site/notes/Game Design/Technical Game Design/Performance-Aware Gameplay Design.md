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

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].
