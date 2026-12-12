| Condition | Permitted beats in the twelve-beat cycle |\n|---|---|\n| Water | 0, 1, 4, 5, 8, 9 |\n| Ventilation | 1, 2, 7, 8 |\n| Both | 1, 8 |nk":"/game-design/world-design-and-environmental-systems/time-weather-and-environmental-cycles/","dg-note-properties":{}}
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

### Compare a direct timed route with an always-available alternative

In an independent route fixture, a ferry departs every six abstract minutes and takes two minutes to cross. A walking route takes five minutes from the same origin to the same destination. Arrivals exactly at departure can board. Waiting is safe and has no other cost.

| Arrival time | Wait for ferry | Ferry total | Walking total |
|---:|---:|---:|---:|
| 0 | 0 | 2 | 5 |
| 1 | 5 | 7 | 5 |
| 3 | 3 | 5 | 5 |
| 5 | 1 | 3 | 5 |

Neither route is always faster. The clock changes which connection is valuable, even though the geometry and travel speeds remain unchanged.

```mermaid
xychart-beta
    title "Journey cost by arrival phase"
    x-axis [0, 1, 3, 5]
    y-axis "Minutes" 0 --> 8
    line [2, 7, 5, 3]
    line [5, 5, 5, 5]
```

The first series represents the ferry and the second walking. Values are discrete examples rather than a continuous forecast. A player who arrives just after departure has a different choice from one who arrives just before it.

Give the player enough information to compare the options. A departure countdown can be useful without displaying an entire simulation clock. Test the decision when another activity consumes time before departure. If a missed ferry would make a mandatory objective impossible, provide an explicit alternative or establish that the deadline is part of the challenge.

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

## Exercise: reconstruct a repeating phase after a long absence

Use the twelve-minute clear, warning and flood cycle above, beginning at minute zero. At absolute minute 27, the cycle position is 27 modulo 12, or three: clear. At minute 32 it is eight: flood. At minute 36 it is zero: clear again.

This reconstructs current access without simulating every intervening frame. It does not establish how many resources were produced, which NPC activities completed or whether a player survived an omitted hazard.

Define those persistent consequences independently. Test an exact boundary, several skipped cycles and a save restored during flood. Specify whether your clock advances while the game is closed before applying the calculation to saved sessions.


## Check the overlap of two repeating access conditions

A fictional passage requires both low water and an inactive ventilation hazard. Use whole simulation beats. The water cycle repeats every four beats and permits crossing during phases zero and one. The ventilation cycle repeats every six beats and permits crossing during phases one and two. Both clocks begin at absolute beat zero. A crossing occupies two consecutive beats and succeeds only if both conditions permit it on every occupied beat.

The combined pattern repeats every twelve beats, the least common multiple of four and six.

| Absolute beat within combined cycle | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Water permits entry | Yes | Yes | No | No | Yes | Yes | No | No | Yes | Yes | No | No |
| Ventilation permits entry | No | Yes | Yes | No | No | No | No | Yes | Yes | No | No | No |
| Both permit entry | No | Yes | No | No | No | No | No | No | Yes | No | No | No |

The combined conditions permit entry at beats one and eight, but never for two consecutive beats, including across the cycle boundary. Waiting longer cannot solve this passage under the stated rules.

Now allow the ventilation hazard to remain inactive during phases one, two and three. Check the complete pattern before concluding the route is feasible. The overlapping safe beats are now one, eight and nine.

For this particular offset, phase three occurs at absolute beats three and nine. Beat nine is also a low-water beat, creating a two-beat window beginning at eight. A player arriving at beat nine is too late to complete the two-beat crossing without waiting for the next window.

This is a deterministic authored timing fixture, not a weather forecast. Test the full combined cycle, including its wraparound, whenever independent conditions control a mandatory route. If the clocks can change phase independently, test the supported offsets as well. See [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence|simulation time]] and [[Game Design/World Design and Environmental Systems/Environmental Hazards and Conditions|crossing conditions]].
