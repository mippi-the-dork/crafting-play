---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-pacing-and-travel/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on shaping the rhythm between destinations and activities.

The player leaves a difficult encounter, crosses an open field and hears machinery before reaching the next region. Nothing has attacked them for a while, but the journey still has a role.

Pacing at world scale concerns the rhythm between travel, preparation, discovery, pressure and recovery. You can't control the sequence as tightly as in a linear encounter when players choose their own routes.

## Create useful variation

| Travel beat | Possible function |
|---|---|
| Departure | Establish goal, direction and preparation. |
| Approach | Preview destination, introduce route decisions. |
| Quiet interval | Recover attention, appreciate space or plan. |
| Interruption | Introduce an encounter or a reason to detour. |
| Arrival | Establish orientation and the next activity. |

These aren't mandatory steps. Some activities should be uninterrupted. Don't fill every stretch of road with a fight just to raise density.

### Compare travel beats by the time they actually occupy

A fictional route contains a 60-meter introductory approach, a 120-meter stretch where the player reads a changing environmental condition, and a final 60-meter approach. Assume continuous unobstructed travel at a constant speed and no stops.

| Segment | At 3 m/s | At 6 m/s |
|---|---:|---:|
| Introduction | 20 s | 10 s |
| Environmental observation | 40 s | 20 s |
| Final approach | 20 s | 10 s |
| Total | 80 s | 40 s |

```mermaid
xychart-beta
    title "Travel time by segment"
    x-axis ["Intro", "Observation", "Final"]
    y-axis "Seconds" 0 --> 40
    bar [20, 40, 20]
    bar [10, 20, 10]
```

The first series represents ordinary travel at 3 m/s and the second represents faster travel at 6 m/s. These are travel-time estimates, not measurements of the player's attention. A player may stop to inspect something or miss the information entirely.

If the observation segment contains a required explanation lasting 25 seconds, the faster journey may reach the next decision before it finishes. You could present the information earlier, make it available at the decision point or allow the player to revisit it. Forcing everyone to travel slowly is only one possible solution.

Test fast traversal, ordinary movement, deliberate exploration and return journeys. Decide which events must complete before a player reaches a destination and which may be skipped. The pacing contract should support the movement capabilities the game actually grants.

## Account for player choices

If the player travels at twice the expected speed, they'll see less of the approach and may trigger several events quickly. If they explore slowly, a repeated ambient event can become tiresome. Use [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] and [[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|content distribution]] to reason about those conditions.

A world-level director can manage pressure, but avoid making every quiet moment a trigger to spawn another encounter. Protect recovery intervals and authored scenes. See [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|AI directors]] and [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|spatial pacing]] for related design work.

## Test the journey at different movement speeds

A path has a 100-meter approach before a player reaches the place where an encounter begins. The route is flat and movement speed is assumed to remain constant.

| Movement speed | Time to encounter |
|---:|---:|
| 2 m/s | 50 s |
| 5 m/s | 20 s |
| 10 m/s | 10 s |

If the approach contains a 15-second radio message, the fastest player can reach the encounter before the message finishes. The slower player may have 35 seconds with no further activity after the message.

Decide which part needs to be tied to travel distance, which needs to be tied to time and which can continue during the next activity. If the message contains essential information, protect access to it without unnecessarily blocking the player's movement.

Map a route as a series of opportunities to notice, decide, recover and act. Use distance to place the opportunities, then actual play traces to judge how long they last. The same route can feel different on the return trip once the player understands it.

See [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]], [[Game Design/Narrative and Quest Design/Objective Design and Communication\|Objective Design and Communication]] and [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|AI Directors and Encounter Pacing]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Annotate the journey as a series of experiences

A fictional 480-meter survey route uses four 120-meter segments. The design calls for a brief demanding climb, a view that reveals a choice, a quiet stretch and a final approach. The distances below are model values, not recommendations for all games.

| Distance | Intended experience | 4 m/s | 8 m/s |
| --- | --- | ---: | ---: |
| 0-120 m | Exertion | 30 s | 15 s |
| 120-240 m | Notice landmark and choose path | 30 s | 15 s |
| 240-360 m | Recovery | 30 s | 15 s |
| 360-480 m | Anticipate arrival | 30 s | 15 s |
| Total | | 120 s | 60 s |

The estimate assumes a constant speed with no stops.

For segment length $d$ in meters, speed $v$ in meters per second and time $t$ in seconds:

$$
t=\frac{d}{v}
$$

To give the faster player twenty seconds, use $d=vt=8\times20=160$ m under the same assumptions.

If uninterrupted recovery needs twenty seconds in this design, the quiet stretch passes at 4 m/s but fails at 8 m/s. Simply extending the path to 160 meters may damage the experience for slower players.

Other options include changing where the next demanding event begins, permitting an optional rest or making the faster route a deliberate tradeoff. Test that decision against the intended player fantasy and the actual activity during the recovery segment.

> [!NOTE] Quiet travel isn't automatically recovery
> An empty path that requires careful balancing, route interpretation or enemy surveillance may still be demanding.

### Route annotation worksheet

```
Start and destination:
Segment length:
Intended player activity:
Required decision or discovery:
Representative travel time:
Optional dwell time:
Uninterrupted recovery:
Observed travel and departure from plan:
```

Compare first traversal, return traversal and the fastest supported route. Use [[Game Design/World Design and Environmental Systems/World Density and Content Distribution#Compare the spacing of two proposed travel routes\|opportunity spacing]] to connect location placement to these travel intervals.


## Evaluate recovery after the last demanding activity

A fictional travel route is intended to provide at least twenty uninterrupted seconds of recovery before a required encounter. The player completes an earlier encounter at time zero, then travels for thirty seconds along a route that otherwise requires little attention. The next encounter starts on arrival.

An optional inspection appears ten seconds into the journey. It takes five seconds and is cognitively demanding for this fixture. If accepted, travel pauses until inspection ends and resumes with twenty seconds of travel remaining. A second possible interruption begins five seconds before arrival and lasts five seconds without stopping travel.

| Journey | Arrival time | Recovery immediately before arrival |
|---|---:|---:|
| Uninterrupted | 30 s | 30 s |
| Stop for inspection | 35 s | 20 s |
| Late interruption only | 30 s | 0 s |
| Both interruptions | 35 s | 0 s |

The longer journey is not necessarily more restful. If the late interruption ends exactly when the encounter begins, there is no uninterrupted recovery immediately before the encounter, even though the player spent considerable time on the road.

One policy delays the encounter until twenty seconds have passed since the last demanding activity ended. With the late interruption, the encounter must begin no earlier than fifty seconds in the thirty-second arrival case, or fifty-five seconds after the inspection case. This introduces an additional wait unless the player can use that time for something compatible with recovery. Another policy removes or defers the late interruption along the protected approach.

Treat the twenty-second requirement as a design hypothesis, not a universal recovery duration. Instrument activity start and end times, including optional choices, and validate the intended experience through playtesting. See [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing|encounter scheduling]] and [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity|spatial pacing]].
