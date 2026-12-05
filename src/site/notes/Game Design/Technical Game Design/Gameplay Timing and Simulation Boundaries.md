---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/gameplay-timing-and-simulation-boundaries/","dg-note-properties":{}}
---

> **Status: Under Review.** Distinguish simulation time, real time and presentation.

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

Glenn Fiedler's *Fix Your Timestep!* is further reading on the engineering issues of simulation step sizes. [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|rates and frame independence]] explains the designer-facing arithmetic. [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|input buffering]] and [[Game Design/Combat Design/Attack Timing and Commitment\|combat timing]] are examples where the boundaries change how play feels.

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].
