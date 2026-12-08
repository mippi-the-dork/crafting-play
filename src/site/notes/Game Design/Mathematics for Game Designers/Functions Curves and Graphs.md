---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/functions-curves-and-graphs/","dg-note-properties":{}}
---

> **Status: Established.** Turn relationships between gameplay values into something you can inspect.

A shield begins recharging when the player leaves combat. A function assigns one output to each permitted input (or combination of inputs). A graph lets you see how that output changes.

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

## Test the values between samples

A curve editor may show only a few keys even though the game evaluates the rule at many intermediate values. The interpolation between keys matters. For the shield example, linear interpolation between samples at 3 and 4 seconds gives 47.5 points at 3.5 seconds, while evaluating the capped rule gives 50. Both sampled endpoints are correct.

If the curve is stored as keys with linear interpolation, include the key at 3.5 seconds or evaluate the formula directly. If you use a smooth interpolation method, inspect the result for overshoot. Test exactly at the cap, just before it and just after it. See [[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing|Interpolation Easing and Smoothing]].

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

## Read a piecewise function

Sometimes the shortest way to write a gameplay rule is to describe its behavior in separate regions. Consider the earlier pulse, with full damage through 2 meters, linear falloff to 6 meters and nothing beyond that.

$$
D(d)=
\begin{cases}
40 & 0\leq d\leq 2\\
10(6-d) & 2<d<6\\
0 & d\geq 6
\end{cases}
$$

Read each row as a separate condition. For distance $d$ of 3 meters, use the middle row, giving 30 damage. At 6 meters, use the final row. At 2 meters, the full-damage row applies. Negative distance isn't part of this model.

A graph of the function can help you spot an unintended jump between regions. The falloff formula has the same value as the neighboring rules at each boundary.

### Practice problem

Change the outer radius to 10 meters while keeping the inner radius at 2 meters and full damage at 40. What is the damage at 6 meters?

> [!EXAMPLE]- Worked answer
> The falloff spans 8 meters. A distance of 6 is halfway through that falloff, so damage is 20. The new slope is -5 damage per meter rather than -10 damage per meter.

This change makes the attack deal more damage across much of its old range. If you wanted to expand the radius without changing the slope, you would need another control or a different rule. See [[Game Design/Combat Design/Combat Balancing and Tuning\|combat tuning]] and [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|balance models]].
