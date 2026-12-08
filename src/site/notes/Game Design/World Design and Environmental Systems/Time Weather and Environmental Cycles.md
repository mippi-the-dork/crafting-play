---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/time-weather-and-environmental-cycles/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on introducing changing conditions without undermining player planning.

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

Try the timed route variant in [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|World Design Practice Exercise]] for a simpler periodic access rule. Use [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|Rates Time and Frame Independence]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] to document boundary evaluation and clock ownership.

## Make forecast and transition rules useful to players

A valley has a river crossing that is safe in clear weather but closes during a flood. Players need to decide whether to cross now or take a longer path.

Suppose clear conditions last for six simulation minutes, a warning lasts two minutes and flooding lasts four. Repeat the 12-minute cycle. At minute 6 the warning begins, at minute 8 the crossing closes and at minute 12 it reopens.

| Phase | Accessible? | Useful cue |
|---|---|---|
| Clear, 0 to before 6 | Yes | Low water |
| Warning, 6 to before 8 | Yes | Rising water and upstream rumble |
| Flood, 8 to before 12 | No | Visible current and blocked approach |

```mermaid
flowchart TD
    A["Clear: 6 minutes"] --> B["Warning: 2 minutes"]
    B --> C["Flood: 4 minutes"]
    C --> A
```

If crossing takes three minutes, arriving during the warning doesn't leave enough time to finish before closure. Decide whether players already on the crossing can finish, need to retreat or face an explicitly telegraphed hazard.

> [!WARNING] Test skipping across a boundary
> A fast travel or rest action may move the clock from minute 5 to minute 9. Restore the flood state even if the warning phase wasn't simulated in real time.

For this example, do not confuse reconstruction of the current phase with simulation of all missed NPC or quest events. Those need their own time-skip rules. See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|boundary evaluation]], [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|world state]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|readable cues]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
