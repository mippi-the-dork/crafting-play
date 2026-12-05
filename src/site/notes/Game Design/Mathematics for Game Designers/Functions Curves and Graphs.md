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

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
