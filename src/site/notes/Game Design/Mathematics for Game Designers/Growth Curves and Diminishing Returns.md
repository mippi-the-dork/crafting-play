---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/growth-curves-and-diminishing-returns/","dg-note-properties":{}}
---

> **Status: Polished.** Tune how costs and benefits change across progression.

A character gains strength by upgrading gear. If each upgrade doubles its damage, balancing later encounters becomes very different from adding 5 damage per level. Neither curve is automatically bad. They support different progression experiences and impose different demands on content.

Start at level n = 0 with a value of 100. Compare linear growth of 20 per level to compound growth of 20% per level.

| Level n | Linear 100 + 20n | Compound 100 × 1.2^n |
|---:|---:|---:|
| 0 | 100 | 100 |
| 1 | 120 | 120 |
| 2 | 140 | 144 |
| 3 | 160 | 172.8 |
| 4 | 180 | 207.36 |

The difference gets larger as the number of upgrades grows. Check the whole supported level range, not just the first three entries.

Bars show linear growth and the line shows compound growth, using the values above. Both begin at 100.

```mermaid
xychart-beta
    title "Growth per level"
    x-axis "Level" [0, 1, 2, 3, 4]
    y-axis "Value" 0 --> 220
    bar [100, 120, 140, 160, 180]
    line [100, 120, 144, 172.8, 207.36]
```

## Make a benefit saturate

A simple diminishing-return formula for nonnegative investment x is B(x) = 100x / (x + 50). Both x and 50 use the same investment units. B is a percentage-point benefit approaching 100 but never reaching it at finite x.

| Investment | Benefit |
|---:|---:|
| 0 | 0 |
| 50 | 50 |
| 100 | About 66.67 |
| 150 | 75 |
| 200 | 80 |

The benefit curve shows why each equal investment buys less additional benefit. Values are rounded as in the table above.

```mermaid
xychart-beta
    title "Diminishing returns"
    x-axis "Investment" [0, 50, 100, 150, 200]
    y-axis "Benefit points" 0 --> 100
    line [0, 50, 66.67, 75, 80]
```


The first 50 investment gives 50 points. The next 50 gives about 16.67. If the benefit represents damage reduction, define how it combines with other mitigation and whether a cap is needed. Don't assume the curve alone prevents invulnerability when multiple rules combine.

Graph the curve, check its domain and look at the marginal gain, meaning what the next unit buys. Use actual rounding rules and compare affordability over time. [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|progression curves]], [[Game Design/Advanced Systems and Economy Design/Upgrade Systems\|upgrades]] and [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|balance models]] show where those decisions matter.

## Damage reduction and effective health

Effective health is the amount of incoming damage, measured before the mitigation rule is applied, needed to deplete a character's health. For a character with 100 health, damage reduction r between 0 and 1 (excluding 1), and no rounding, bypass or other modifiers, effective health is 100 / (1 - r).

| Damage reduction | Effective health |
|---:|---:|
| 0% | 100 |
| 25% | About 133.33 |
| 50% | 200 |
| 75% | 400 |
| 90% | 1,000 |

Each equal percentage point of reduction is worth more raw damage tolerance as you approach 100%. A curve with diminishing returns in the displayed reduction statistic may still produce strong growth in effective health.

For the earlier formula B(x) = 100x / (x + 50), if B is damage reduction in percentage points, effective health becomes 100 × (1 + x / 50). Under these assumptions, it grows linearly with investment even though the reduction percentage saturates.

Use the outcome players care about when choosing a balance curve. An integer hit model still needs breakpoint tests, and a healing or regeneration system changes survivability. See [[Game Design/Combat Design/Damage Health and Survivability\|Damage Health and Survivability]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|Balancing and Tuning Mechanics]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Inspect the cost of reaching the next level

A level upgrade costs 100 credits at level one, then increases by 20 credits for each subsequent upgrade. The cost of upgrade number $n$, starting with $n=1$, is

$$
C(n)=100+20(n-1)
$$

The total cost to purchase all upgrades through number $n$ forms an arithmetic series.

$$
T(n)=\frac{n}{2}(C(1)+C(n))
$$

For five upgrades, the costs are 100, 120, 140, 160 and 180 credits. The total is 700 credits.

| Upgrade number | Cost of this upgrade | Total spent |
|---:|---:|---:|
| 1 | 100 | 100 |
| 2 | 120 | 220 |
| 3 | 140 | 360 |
| 4 | 160 | 520 |
| 5 | 180 | 700 |

A designer might compare each individual cost to the income per mission and forget that several previous purchases are required. If the player starts with zero credits and earns 100 credits per mission with no other spending or income, they need seven missions to buy all five upgrades in order. With a required competing purchase, that estimate changes.

### Practice problem

How many credits are needed for the first ten upgrades under the same rule?

> [!EXAMPLE]- Worked answer
> Upgrade ten costs 280 credits. Ten times the average of 100 and 280 gives 1,900 credits.

Use [[Game Design/Advanced Systems and Economy Design/Upgrade Systems\|upgrade systems]] and [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|balance models]] to compare cumulative availability as well as the shape of the individual cost curve.

## Interactive exercise: compare investment and effective health

Change investment and the cost at which the benefit reaches 50%. The model uses B(x) = 100x / (x + k), with a positive half-benefit cost k. The graph shows benefit in percentage points, and the next ten units of investment show the marginal gain.

At k = 50, investing 50 gives 50% and investing 100 gives about 66.67%. If that percentage is damage reduction applied to 100 health with no other modifiers, effective health becomes 200 and 300 respectively. A saturating displayed statistic can still produce linear growth in the outcome.

This is an ideal model without rounding, caps, other mitigation or healing. Read [[Game Design/Combat Design/Damage Health and Survivability\|damage and survivability]] before adopting it as a combat rule.

```play-lab
diminishing-returns
```

## Compare marginal gain per unit of investment

A game offers successive inventory upgrades. Their capacity gains decline while their prices increase. A designer wants to examine how the value of the next purchase changes.

| Upgrade | Price | Extra slots | Slots per 100 currency |
|---:|---:|---:|---:|
| 1 | 100 | 8 | 8 |
| 2 | 150 | 6 | 4 |
| 3 | 200 | 4 | 2 |
| 4 | 250 | 2 | 0.8 |

The ratio of additional benefit to additional cost describes marginal efficiency for this particular statistic.

$$
\text{Marginal efficiency}=\frac{\Delta B}{\Delta C}
$$

A player who owns all four upgrades has spent 700 currency for 20 additional slots. Their average efficiency is approximately 2.857 slots per 100 currency. That average does not describe the value of the fourth upgrade, which provides only 0.8 slots per 100 currency.

Diminishing marginal efficiency can occur even when the benefit per purchase stays constant, if prices grow. Conversely, decreasing benefits might be accompanied by lower costs.

The calculation doesn't establish whether the later upgrade is undesirable. Two extra slots might allow a particular equipment combination or eliminate an important inventory constraint. Discrete thresholds can make a small numerical benefit valuable.

Use [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals|economy fundamentals]] and [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios|ratios]] to compare the investments. Inspect the player decisions at each threshold rather than evaluating the curve only by its visual shape.

## Exercise: compare effective health against percentage reduction

The interactive model plots effective health separately from damage reduction. With base health 100 and half-benefit cost 50, investments of 0, 50 and 100 give effective health of 100, 200 and 300 respectively. Their reductions are 0%, 50% and approximately 66.67%.

The reduction curve flattens while effective health grows linearly under this particular damage model. An additional ten investment grants twenty effective health at any starting investment when the half-benefit cost is 50.

Do not infer diminishing survivability gains from the reduction percentage alone. The conclusion assumes every relevant incoming hit is affected by the same reduction and ignores rounding, healing, bypass damage and discrete hit thresholds. See [[Game Design/Combat Design/Combat Balancing and Tuning|combat tuning]].

## Reusable worksheet: Progression modeling

[Download the progression modeling worksheet (CSV)](/downloads/progression-modeling.csv).

Open it in a spreadsheet application that supports CSV formulas. Keep the original row positions, edit the labeled input values in column B, and inspect the calculated results beginning at row 9. CSV does not preserve cell styles or validation; save a copy in your preferred workbook format before adding sheets or formatting. If your import treats formulas as text, use the formula bar to activate the trusted formulas in the output rows.

Price rounds from original base; compare marginal gain in fraction units. The displayed percentage-point benefit in the chapter is 100 times the worksheet's benefit fraction. For example, a fraction of 0.5 means 50 percentage points of benefit. The next-ten-unit gain of approximately 0.04545 means about 4.545 percentage points.

Use the default values as a small fixture before replacing them with values from your own project. These are illustrative assumptions, not measured player data.
