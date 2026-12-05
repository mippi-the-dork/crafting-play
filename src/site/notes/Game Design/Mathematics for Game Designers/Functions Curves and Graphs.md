---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/functions-curves-and-graphs/","dg-note-properties":{}}
---

> **Status: Under Review.** Turn relationships between gameplay values into something you can inspect.

A shield recharges faster when the player remains out of combat. A function describes how one or more inputs produce an output. A graph lets you see how that output changes.

Suppose the shield restores 10 points per second, starts at 15 and has a maximum of 50. For elapsed time t >= 0, the value is S(t) = min(50, 15 + 10t).

| Time (seconds) | Shield (points) |
|---:|---:|
| 0 | 15 |
| 1 | 25 |
| 2 | 35 |
| 3 | 45 |
| 3.5 | 50 |
| 5 | 50 |

The function's domain is the input range where the rule is defined. The output range is the set of values it can produce. A formula for negative elapsed time isn't needed here because the model doesn't allow that input.

The graph samples the shield formula at whole seconds. The original table includes the exact cap at 3.5 seconds, so the straight segment from 3 to 4 seconds is only a sampled approximation.

```mermaid
xychart-beta
    title "Shield recovery"
    x-axis "Seconds" [0, 1, 2, 3, 4, 5]
    y-axis "Shield points" 0 --> 60
    line [15, 25, 35, 45, 50, 50]
```

## Compare the shapes

| Shape | Example use |
|---|---|
| Linear | Constant resource gain over time. |
| Piecewise | One rule below a threshold, another above it. |
| Exponential | Growth by a constant ratio per step. |
| Periodic | Repeated hazard cycle or oscillating platform. |
| Saturating | Increasing effect approaching a maximum. |

A graph with a sharp corner may be exactly what the design needs. The shield stops gaining points when full. But a sudden transition in camera velocity might feel unpleasant. Choose the shape for the behavior, not because a smooth curve looks more polished.

Plot S(t) using a graphing calculator or a spreadsheet. Change the rate and cap independently. Find the first time the shield reaches maximum. Watch the units on both axes and identify whether the game updates continuously or in discrete steps.

[[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|growth curves]] and [[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing\|interpolation]] develop these shapes further.

## Author a capped distance-based ability

Imagine a pulse attack that deals 40 damage inside 2 meters, fades to zero at 6 meters and does nothing beyond that. For distance d in meters, one possible rule is damage = 40 × clamp((6 - d) / 4, 0, 1).

| Distance (m) | Damage |
|---:|---:|
| 0 | 40 |
| 2 | 40 |
| 3 | 30 |
| 4 | 20 |
| 5 | 10 |
| 6 | 0 |
| 8 | 0 |

These samples use unequal distance steps at the ends. The table gives the exact values at the two breakpoints. Changing the outer radius changes the slope as well as the range. If the designer wants a separate falloff width control, derive that width from independent inputs and validate the resulting radii.

Don't feed a negative distance or an outer radius equal to the inner one into a division and hope the outcome is useful. Decide whether a zero-width falloff should be rejected or interpreted as an instant cutoff. Tie the visible effect to the actual damage rule using [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]]. See [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Authoring Defaults and Validation Rules]] for how to enforce these conditions in a tool.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
