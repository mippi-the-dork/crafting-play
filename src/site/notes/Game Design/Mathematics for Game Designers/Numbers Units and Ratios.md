---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/numbers-units-and-ratios/","dg-note-properties":{}}
---

> **Status: Under Review.** Get comfortable with the numbers used to describe gameplay.

A designer changes a character's speed from 400 to 600. How much faster is that? If the numbers mean centimeters per second, the character moves from 4 to 6 meters per second. That's a 50% increase, not 200% and not an increase of 2 meters every frame.

## Know what kind of number you're using

| Quantity | Example |
|---|---|
| Count | 3 charges, an integer. |
| Scalar | 0.8 damage multiplier, a single magnitude. |
| Distance | 6 meters. |
| Rate | 6 meters per second. |
| Ratio | 3 successes out of 5 attempts = 0.6. |
| Percentage | 0.6 × 100 = 60%. |

A ratio compares two quantities. A rate compares quantities with different units. Compare values only after converting them to the same units. One meter is 100 centimeters. A duration of 250 milliseconds is 0.25 seconds.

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
