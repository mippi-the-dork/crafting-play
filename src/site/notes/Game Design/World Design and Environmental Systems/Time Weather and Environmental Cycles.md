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

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
