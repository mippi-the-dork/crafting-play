---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/spreadsheets-and-balance-models/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Use tables to make design calculations inspectable and testable.

A spreadsheet can answer whether a reward schedule covers the expected cost of an upgrade before a prototype has an inventory screen. It cannot tell you whether players actually choose to save for that upgrade.

Start with three clearly separated areas: assumptions, calculations and outputs. Keep the raw numbers and their units visible. Label any value derived from playtest observations rather than a design target.

## A small resource model

| Row | Value or calculation |
|---|---|
| Start balance | 20 credits |
| Reward per contract | 35 credits |
| Cost per contract | 10 credits |
| Contracts completed | 4 |
| Balance | 20 + 4 × (35 - 10) = 120 credits |

Change one assumption at a time. If costs double, the balance becomes 80 credits. Compare the two cases. Then ask whether the assumed number of contracts is realistic, or whether players can skip costs or earn other rewards.

Use charts to compare curves, distributions and breakpoints. Keep intermediate values readable rather than packing a whole system into one huge formula. Specify when fractional results are rounded and whether the game uses the same rounding rules.

Keep a small hand-calculated example next to the model, plus inputs that stress the boundary cases. [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|economy modeling]] covers interconnected behavior and [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|functions and curves]] covers visualizing the relationship. [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected value]] is useful when rewards are random.

## Keep calculations and checks visible

Suppose you're comparing two weapons with an ideal sustained firing interval, excluding reload time and misses.

| Weapon | Damage per shot | Seconds per shot | Ideal damage per second |
|---|---:|---:|---:|
| A | 12 | 0.25 | 48 |
| B | 20 | 0.4 | 50 |

For a target with 41 health, A needs four hits and B needs three. Assuming the first hit occurs at one full shot interval and every hit connects, the defeat times are 1.0 and 1.2 seconds respectively. B has the higher ideal sustained rate but takes longer under these stopping conditions.

Put the inputs in separate cells, calculate damage per second and hits required separately, then derive the time from the declared firing schedule. Reject zero or negative intervals rather than hiding a division error.

Use a manually calculated row as a test fixture. The premade model in [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Economy Design Practice Exercise]] is a more detailed example of separating editable assumptions from an inspectable sequence of state changes. See [[Game Design/Combat Design/Combat Balancing and Tuning\|Combat Balancing and Tuning]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|Expected Value and Outcome Distributions]].

## Calculate breakpoints rather than relying on averages

Continue with the two weapons mentioned earlier. Weapon A deals 12 damage every 0.25 seconds and B deals 20 every 0.4 seconds. Keep the first shot at one full interval and assume every shot hits.

For positive health $h$, positive shot damage $d$ and interval $t$, the defeat time is

$$
T(h)=\left\lceil\frac{h}{d}\right\rceil t
$$

The ceiling operation rounds up to the next integer. A target with 25 health needs three shots from A, not 2.08 shots.

| Health | A (s) | B (s) |
|---:|---:|---:|
| 12 | 0.25 | 0.4 |
| 20 | 0.5 | 0.4 |
| 25 | 0.75 | 0.8 |
| 41 | 1.0 | 1.2 |
| 60 | 1.25 | 1.2 |

```mermaid
xychart-beta
    title "Time to defeat by test case"
    x-axis ["12", "20", "25", "41", "60"]
    y-axis "Seconds" 0 --> 1.5
    bar [0.25,0.5,0.75,1,1.25]
    line [0.4,0.4,0.8,1.2,1.2]
```

Bars are A and the line is B. The health values are discrete test cases, not evenly spaced positions on a numeric axis. Compare the two marks at each case. The line does not represent intermediate values of the actual stepwise rule.

Create a health column and calculate hits using a ceiling function supported by your spreadsheet, then multiply by interval. Test health at and immediately above each damage multiple. See [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|piecewise rules]] and [[Game Design/Combat Design/Combat Balancing and Tuning\|combat tuning]].

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Keep intermediate rounding visible in a progression model

A designer models an upgrade price that grows by 15 percent at each level. The game uses integer currency, so rounding needs an explicit contract. Rounding each previous price before calculating the next can produce a different progression from calculating directly from the original unrounded base.

Use a base price of 10 and round positive values to the nearest integer, with halves rounded up.

| Upgrade index | Round each step | Round from base |
|---:|---:|---:|
| 0 | 10 | 10 |
| 1 | 12 | 12 |
| 2 | 14 | 13 |
| 3 | 16 | 15 |
| 4 | 18 | 17 |
| 5 | 21 | 20 |
| Total | 91 | 87 |

In a spreadsheet, put indices zero through five in A2:A7. Set B2 to 10 and use `=ROUND(B2*1.15,0)` in B3, filling downward. In C2 use `=ROUND(10*1.15^A2,0)` and fill downward. Sum the two columns independently. When implementing the game, verify its rounding convention and numeric representation at exact half values rather than assuming the spreadsheet behaves identically.

The four-unit difference is small in this example, but it changes the cumulative currency required for the full sequence. The important question is which progression the design intends and whether every authoring and runtime path agrees.

Keep raw calculations visible in a supporting column if the displayed sheet rounds numbers for readability. Display formatting doesn't necessarily change the underlying value used by another formula.

See [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|resource sinks]] and [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges|parameter contracts]].

## Downloadable model collection

Use these small formula-based CSV worksheets as starting points for your own design models. They are intentionally separate so you can import only the model you need. Preserve row positions because formulas refer to fixed input cells. CSV does not retain workbook formatting or validation.

| Worksheet | Default verification fixture |
|---|---|
| [Combat balancing](/downloads/combat-balancing.csv) | 48 DPS, four hits, one second |
| [Movement metrics](/downloads/movement-metrics.csv) | 4.5 m approach; 4.899 m/s entry speed |
| [Probability and rewards](/downloads/probability-rewards.csv) | 30% / 70%; expected value 3.6 |
| [Progression modeling](/downloads/progression-modeling.csv) | Price 20; benefit 50% |
| [Playtest outcomes](/downloads/playtest-analysis.csv) | 60% documented, 70.6% complete-case, 75% upper bound |
| [Feature capacity](/downloads/feature-capacity.csv) | 136 hours net capacity and effort |
| [Tooling investment](/downloads/tooling-investment.csv) | 30 variants to break even; 144 minutes saved |
| [Puzzle recovery margin](/downloads/puzzle-recovery.csv) | Six actions remain, zero recovery margin |

The original four downloadable XLSX workbooks and the existing Google Sheets exercises remain available through their current chapters. Validate any model against your own gameplay rules before using it to make production decisions.

## Test how much a recommendation depends on its assumptions

A balance model recommends an upgrade priced at 120 resources because the assumed reward per run is 30. With no starting resources, no other purchases and no reward variance, the player can afford it after four successful runs.

Change the assumption rather than the recommendation first.

| Reward per run | Successful runs needed |
|---:|---:|
| 20 | 6 |
| 25 | 5 |
| 30 | 4 |
| 40 | 3 |

The number of runs is rounded upward. A model that recommends a price of 120 only under the assumption of 30 resources per run has not established a robust progression target.

Now introduce a mandatory cost of 10 resources per successful run, paid from that run's reward before saving for the upgrade. At a reward of 30, the net gain is 20 and the upgrade takes six runs. If net gain is zero or negative, there is no finite number of runs that reaches the target from zero under these assumptions.

Keep the original assumptions visible alongside the alternate cases. Record which values are authored rules, which are hypothetical scenarios and which come from measured gameplay. Do not change an assumed reward rate and a measured reward rate interchangeably.

This is a sensitivity check, not a forecast of how many sessions players will actually need. Failed runs, starting inventory and optional spending would change the model.

See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] before substituting observed values for assumptions.

## Interactive exercise: Progression Sensitivity

```play-lab
progression-sensitivity
```

Predict how many successful runs are required before changing reward or cost. Find a configuration that cannot reach a positive price. A zero-price upgrade requires no runs. This model assumes a fixed net reward and does not model affordability of costs before the reward is received.
