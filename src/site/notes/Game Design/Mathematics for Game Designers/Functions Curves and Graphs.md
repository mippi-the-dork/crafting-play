---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/functions-curves-and-graphs/","dg-note-properties":{}}
---

> **Status: Polished.** Turn relationships between gameplay values into something you can inspect.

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

## Inspect the slope of a curve where the player makes a decision

A weapon's damage falls with distance. Two candidate curves both deal 40 damage at zero meters and zero damage at eight meters. Their endpoints match, but their behavior in between differs.

For distances $d$ between zero and eight, define:

$$
D_A(d)=40(1-d/8)
$$

$$
D_B(d)=40(1-d/8)^2
$$

Clamp the normalized factor to the interval from zero to one before evaluating either curve outside the authored range.

| Distance | Linear damage A | Quadratic damage B |
|---:|---:|---:|
| 0 m | 40 | 40 |
| 2 m | 30 | 22.5 |
| 4 m | 20 | 10 |
| 6 m | 10 | 2.5 |
| 8 m | 0 | 0 |

```mermaid
xychart-beta
    title "Damage over distance"
    x-axis "Meters" [0,2,4,6,8]
    y-axis "Damage" 0 --> 40
    line [40,30,20,10,0]
    line [40,22.5,10,2.5,0]
```

The linear curve loses five damage per meter throughout the interval. The quadratic curve loses damage more rapidly near the origin and more slowly near its outer boundary. Its derivative in the interior of the interval is $-10(1-d/8)$ damage per meter. The clamped extension has zero slope outside the authored range. For A, the slope is undefined at both boundaries because its one-sided slopes differ. For B, the slope is undefined at zero but is zero at eight, where both one-sided slopes agree.

The quadratic curve therefore penalizes moving away from point-blank range more strongly near the origin. At the far boundary, its local slope is shallower than the linear curve's, even though its damage is lower throughout the interior. Whether that creates interesting decisions depends on enemy behavior, mobility, health breakpoints and the alternatives available to the player.

Inspect actual hit thresholds after choosing a curve. See [[Game Design/Combat Design/Combat Balancing and Tuning|combat tuning]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions|outcome models]].

```play-lab
damage-falloff
```

## Exercise: check the breakpoint without rounding the underlying damage

At four meters, linear damage is 20 and quadratic damage is 10. Against 100 health, these require five and ten hits respectively. Increase distance by 0.1 m. Linear damage becomes 19.5 and quadratic damage becomes 9.50625. The required hit counts become six and eleven, respectively, under the unrounded damage rule. Small changes in damage can alter the number of successful hits required.

The tool marks the inspected point on both curves and labels the distance. The hit count uses the underlying damage, not its rounded display value. At eight meters both curves reach zero and defeating the target through these hits alone is impossible.

Compare the count immediately before and after an authored breakpoint. If the game rounds each hit or imposes minimum damage, its actual breakpoint can differ from this model. See [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios|rounding rules]].
