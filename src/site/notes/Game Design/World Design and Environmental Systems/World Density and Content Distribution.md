---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-density-and-content-distribution/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on spacing meaningful opportunities and estimating content workload.

A large map with one hundred points of interest tells you almost nothing about how it plays. Some may be too close together to read clearly, others may require long journeys with no meaningful decisions.

Density is the amount of content in a defined space or period of play. Decide which quantity you're measuring.

## Measure travel and activity

| Quantity | Use |
|---|---|
| Distance between destinations | Physical placement and spacing. |
| Expected travel time | Cost under representative movement conditions. |
| Activity frequency | How often meaningful opportunities occur. |
| Content duration | Time spent when engaging with an opportunity. |
| Choice density | How often players have consequential alternatives. |

For a simple estimate, a 600 m road at a constant 5 m/s takes 120 seconds.

If positions $s_i$ and $s_{i-1}$ are measured along the route in meters, then the travel interval at constant positive speed $v$ is:

$$
\Delta t_i=\frac{s_i-s_{i-1}}{v}
$$

The result is in seconds if $v$ is measured in meters per second.

Real travel may be slower because of slopes, turns, encounters or inspection. Use actual traversal traces before committing a content plan.

A quiet route can establish scale and anticipation. A high-density region may provide variety or overload the player. Don't enforce a universal interval between points of interest.

### Measure coverage from the routes players actually use

Imagine a small region with six optional discoveries. Three are visible from the main route, two are visible only from a side path and one can be noticed from either. A player who follows only the main route encounters four opportunities, not six. A player who follows only the side path encounters three.

Counting all six discoveries per region conceals the difference between authored content and experienced content. If the intended activity requires encountering at least one useful discovery on either approach, both paths may work. If the intention is that most players encounter four, the side path needs investigation.

Record coverage by arrival route and by the actual player camera. A discovery may lie within a nominal distance from the path and still be concealed by terrain or by the direction the player naturally faces.

| Measure | Question it answers |
|---|---|
| Authored count | How much content was placed? |
| Exposed opportunities | What could be noticed from this route? |
| Recognized opportunities | What did the player understand? |
| Engaged opportunities | What did the player choose to investigate? |

Do not assume that low engagement means the world needs more content. The player may already have a clear destination or may prefer to investigate on the return trip. Compare recognition and voluntary engagement before duplicating the activity across the region. The result can also reveal where existing content would have more value if placed at a different decision point.

## Budget by repeatable work

Estimate the number of unique spaces, reusable activity patterns, variation and authored moments. A repeated camp can still need individual validation because geometry and arrivals differ. Compare a representative production sample against your assumptions before multiplying it across the world.

See [[Game Design/Procedural Content Design/Procedural Content Design Fundamentals\|procedural content]], [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|authored moments]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|feature scoping]]. A generator can reduce some authoring work but it doesn't remove the need for validation, variation and intent.

## Compare opportunity spacing rather than just counting POIs

Consider a 900-meter route with three optional activities placed after the start. At a constant walking speed of 5 m/s, with no stalls or detours, the full trip takes 180 seconds.

| Layout | Activity positions along route | Time gaps including start and finish |
|---|---|---|
| Even | 225, 450, 675 m | 45, 45, 45, 45 s |
| Clustered | 100, 150, 200 m | 20, 10, 10, 140 s |

Both layouts contain three activities. The average gap is also the same, but the largest gap and concentration of opportunities differ considerably. Neither is automatically better. The clustered layout may make sense near a settlement if the rest of the route supports quiet travel or anticipation.

Measure actual time between noticing opportunities, not just their coordinates. A POI seen from several hundred meters away can affect a decision long before the player arrives. An invisible side activity may not affect the main route at all.

When estimating workload, separate reusable activity logic from the per-location work of placement, navigation, cues and validation. See [[Game Design/Procedural Content Design/Authored and Generated Content\|Authored and Generated Content]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|Feature Scoping and Feasibility]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Compare the spacing of two proposed travel routes

Two fictional paths each have three optional opportunities visible from the main path. The player can stop for twenty seconds to engage with each, without taking a detour. Assume constant travel speed of 4 m/s for comparison.

| Measurement | Route A | Route B |
| --- | ---: | ---: |
| Length | 600 m | 900 m |
| Opportunity positions | 100, 300, 500 m | 50, 100, 150 m |
| Travel without stops | 150 s | 225 s |
| Travel with all three stops | 210 s | 285 s |
| Longest interval without an opportunity | 50 s | 187.5 s |

The interval includes departure to first opportunity, gaps between opportunities and the final stretch to arrival. Route A has gaps of 25, 50, 50 and 25 seconds. Route B has gaps of 12.5, 12.5, 12.5 and 187.5 seconds.

```mermaid
xychart-beta
    title "Travel gaps"
    x-axis ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4"]
    y-axis "Seconds" 0 --> 200
    bar [25, 50, 50, 25, 12.5, 12.5, 12.5, 187.5]
```

A1 through A4 are the four intervals on Route A, in travel order. B1 through B4 are the intervals on Route B. The last bar exposes the long stretch that a POI count hides.

Although both routes contain three opportunities, Route B places most of its optional activity near the start. The last stretch may be a deliberate quiet journey or may be missing a useful navigation decision. The count doesn't tell us which interpretation is correct.

### Calculate intervals from a route sheet

In a spreadsheet, enter departure at distance 0, each opportunity's distance in sorted order, then the destination distance. Put the speed in D1.

| Column | Entry |
| --- | --- |
| A | Route position in meters |
| B | Distance since previous position |
| C | Travel interval in seconds |

```
B3 =A3-A2
C3 =B3/$D$1
```

Start with departure in A2 and copy the formulas down. Use a positive speed. Record actual movement and stop durations separately when playtesting. A route with branches needs a row sequence for each representative journey, not a single sorted list of every world location.

See [[Game Design/World Design and Environmental Systems/World Pacing and Travel\|world pacing and travel]] when choosing which gaps to preserve and which to change.


## Count how much unique content survives a route choice

A fictional region has two mutually exclusive approaches on each expedition. The northern route exposes discoveries A, B and C. The southern route exposes B, C and D. Discoveries B and C are shared locations visible from either route. Once discovered, each remains recorded; revisiting it does not count as another unique discovery.

| Expedition sequence | Opportunity exposures | Unique discoveries |
|---|---:|---:|
| North once | 3 | 3 |
| North twice | 6 | 3 |
| North then south | 6 | 4 |

Both two-expedition sequences expose six opportunities, but only the second introduces a fourth unique discovery. The region contains four authored discoveries, not six. Exposure count, unique coverage and new content per visit answer different questions.

Assume for a production comparison that each new discovery costs four authoring units and each route-specific exposure needs one placement and validation unit. The baseline costs sixteen units for four discoveries and six units for their route exposures, or twenty-two in total.

Moving the two shared exposures on the southern route to two new discoveries, E and F, keeps the exposure count at six but raises the unique content count to six. Under the same assumptions the cost rises to thirty units. A north-then-south expedition sequence now exposes six unique discoveries. That additional variety has an explicit production cost.

These are illustrative effort units, not measured studio estimates. Shared content may still require different approach cues, encounter setup and validation. Decide whether repeated exposure serves familiarity, learning or a new activity before commissioning more unique content. See [[Game Design/Procedural Content Design/Authored and Generated Content|content reuse]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|production scoping]].
