---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/numbers-units-and-ratios/","dg-note-properties":{}}
---

> **Status: Polished.** Get comfortable with the numbers used to describe gameplay.

A designer changes a character's speed from 400 to 600. How much faster is that? If the numbers mean centimeters per second, the character moves from 4 to 6 meters per second. That's a 50% increase, not 200% and not an increase of 2 meters every frame.

## Know what kind of number you're using

| Quantity | Example |
|---|---|
| Count | 3 charges, an integer. |
| Scalar | 0.8 damage multiplier, a single numerical value. |
| Distance | 6 meters. |
| Rate | 6 meters per second. |
| Ratio | 3 successes out of 5 attempts = 0.6. |
| Percentage | 0.6 expressed as a percentage is 60%. |

A ratio compares two quantities. A rate describes a quantity per unit of another quantity, such as distance per second. Compare values only after converting them to the same units. One meter is 100 centimeters. A duration of 250 milliseconds is 0.25 seconds.

A change from a 20% critical chance to 30% is a 10 percentage point increase, or a 50% relative increase. If the baseline is zero, the usual relative change calculation divides by zero and is undefined.

## Combine bonuses deliberately

Starting damage is 100. Two bonuses of 20% and 50% could be additive with each other, giving 100 × (1 + 0.2 + 0.5) = 170. Multiplying the two factors gives 100 × 1.2 × 1.5 = 180. Specify stacking order, caps and rounding in the design contract.

A damage formula can produce 12.5 internally even if the HUD displays 13. If the game applies 12.5, don't calculate totals using 13. If health is integer-valued, define exactly when rounding happens.

Use [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|parameter units]] in tools and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|rates]] for time-dependent mechanics. Try the examples in a spreadsheet and label every input with its units.

## Catch a unit mismatch during feature review

A designer specifies a dash at 12 m/s for 250 milliseconds. The total movement in a straight line at constant speed is 12 × 0.25 = 3 meters. In a centimeter-based world the same values are 1,200 cm/s, 0.25 seconds and 300 cm.

| Input | Value in model | Value in centimeter-based engine |
|---|---:|---:|
| Speed | 12 m/s | 1,200 cm/s |
| Duration | 0.25 s | 0.25 s |
| Distance | 3 m | 300 cm |

If the feature moves 3 centimeters instead of 3 meters, the arithmetic might be right while the units are wrong. Label inputs and outputs in the editor, even if everyone on your team initially knows the convention.

Watch for ratios too. Damage per shot and damage per second are not interchangeable. A weapon that deals 30 damage every 0.6 seconds has a sustained ideal rate of 50 damage per second, before misses, reloads or interruptions. Use [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameters Units and Tuning Ranges]] and [[Game Design/Combat Design/Combat Balancing and Tuning\|Combat Balancing and Tuning]] to document the assumptions.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Work backward from the value you want

A level designer needs the player to cross a 12-meter walkway in three seconds at constant speed. We're given distance and time, so divide to find the speed.

$$
v = \frac{d}{t} = \frac{12}{3}=4
$$

The result is 4 m/s. If a sprint should be 25% faster, multiply by 1.25 to get 5 m/s. Under the same constant-speed assumptions, the sprint takes 12 / 5 = 2.4 seconds. Speed increases 25%, but travel time decreases 20%.

For the positive baseline values used in these examples, a relative change from an original value $a$ to a new value $b$ is

$$
\text{relative change}=\frac{b-a}{a}
$$

Multiply the result by 100 to express it as a percentage. If your baseline is zero, report the absolute change rather than inventing a relative percentage. Negative baselines can make a relative change misleading, so define how signed changes are reported.

| Change | Old | New | Relative change |
|---|---:|---:|---:|
| Speed (m/s) | 4 | 5 | +25% |
| Crossing time (s) | 3 | 2.4 | -20% |
| Success chance | 20% | 25% | +25% |

That last row is an increase of five percentage points.

### Practice problem

A repair station charges 240 credits. A discount reduces the price by 15%, then a fee adds 10% of the discounted price. What is the final price before rounding?

> [!EXAMPLE]- Worked answer
> 240 × 0.85 × 1.10 = 224.4 credits. If credits must be integers, define whether the game rounds the intermediate result, the final result or both.

See [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals\|game economy fundamentals]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|rates]] for applications of these conventions.

## Compare relative changes against different baselines

A combat designer increases a weapon's damage from 40 to 50, then considers reversing that change. Increasing by 25% and subsequently decreasing by 25% does not return the original value.

$$
50=40(1+0.25)
$$

$$
50(1-0.25)=37.5
$$

The original increase uses 40 as its reference value. The proposed decrease uses 50. To return to 40, the required decrease is 10 divided by 50, or 20%.

| Starting damage | Operation | Result |
|---:|---|---:|
| 40 | Increase by 25% | 50 |
| 50 | Decrease by 25% | 37.5 |
| 50 | Decrease by 20% | 40 |

In general, reversing a positive multiplier $m$ requires multiplication by $1/m$. For a 50% increase, the inverse multiplier is $1/1.5$, approximately 0.6667.

The distinction matters when evaluating patches and temporary modifiers. A tool that attempts to undo a multiplicative buff by subtracting the same percentage can gradually change the base value. Retain the original authored value and resolve active modifiers under an explicit rule instead.

> [!EXAMPLE]- Practice problem
> Movement speed increases from 6 to 9 m/s. What percentage decrease returns it to 6 m/s?
>
> The increase is 50%, but the reversal is a decrease of 3/9, or approximately 33.33%.

See [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges|parameter contracts]] and [[Game Design/Live Game Design and Operations/Live Balance Changes and Player Trust|live balance changes]].

## Exercise: distinguish rounding from changing the rule

Three hits each deal 2.4 damage. Rounding each hit to the nearest integer gives six total damage. Accumulating the unrounded damage and rounding once gives seven. Displaying each hit as two while applying 2.4 internally produces 7.2 total damage before any health clamp.

Write down which quantity is stored, when rounding occurs and what the player sees. Test a target with seven health to make the difference observable. Under per-hit rounding it survives three hits with one health remaining. Under cumulative rounding at the third hit it reaches zero. Applying fractional damage directly also defeats it on the third hit, provided defeat is evaluated against the unrounded health.

See [[Game Design/Combat Design/Combat Balancing and Tuning|combat tuning]] and [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges|parameter contracts]].
