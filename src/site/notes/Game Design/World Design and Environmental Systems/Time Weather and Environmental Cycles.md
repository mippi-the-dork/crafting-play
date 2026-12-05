---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/time-weather-and-environmental-cycles/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on introducing changing conditions without undermining player planning.

A bridge might be safe during daylight, guarded at night and blocked during a storm. The same place supports different choices depending on when the player arrives.

Time and weather are useful when their changes affect decisions. A day-night cycle can also exist for atmosphere without changing gameplay. Be clear which you're building.

## Choose the time model

| Model | Consequence |
|---|---|
| Continuous clock | Conditions change as time passes in play. |
| Turn-based time | Actions consume defined increments. |
| Event-driven | Conditions change when an event occurs. |
| Authored phase | A mission or chapter controls the current condition. |

Define pause, travel, waiting and save behavior. If waiting advances time, can the player wait in a dangerous area? If a mission freezes the clock, what happens to NPC schedules?

## Make changes predictable enough to act on

A player may need to know when a ferry leaves, not the exact temperature. Communicate the conditions relevant to their goal. If a change can block a mandatory route, provide another route, a way to wait or a recovery rule.

Test the transition itself. A guard leaving a post at night must not make a required dialogue impossible indefinitely. A route closing behind a player must not strand them without an intended way out.

Use [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules\|NPC routines]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental persistence]] to coordinate shared time and state. Avoid adding clocks to every object when a smaller model supports the experience.

## Define what happens at the exact closing boundary

For an illustrative ferry schedule, let the boat depart at simulation minutes 0, 6, 12 and so on. The trip takes 2 minutes. A passenger arriving at minute 5 waits one minute, then arrives at minute 8. One arriving at minute 6 can board if the game accepts arrivals at the departure boundary before resolving departure.

| Arrival minute | Next departure | Arrival at destination |
|---:|---:|---:|
| 5 | 6 | 8 |
| 6 | 6 | 8 |
| 7 | 12 | 14 |

The boundary rule is a design decision. Without it, a player might visually board just as the schedule removes the boat. A real ferry can have boarding and travel phases of its own.

Define what a time skip changes. If a player sleeps until morning, which services, hazards and quest timers advance? If the game pauses simulation during a menu, the clock should follow the stated pause policy.

Try the timed route variant in [[Game Design/World Design and Environmental Systems/World Design Practicum\|World Design Practicum]] for a simpler periodic access rule. Use [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|Rates Time and Frame Independence]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] to document boundary evaluation and clock ownership.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
