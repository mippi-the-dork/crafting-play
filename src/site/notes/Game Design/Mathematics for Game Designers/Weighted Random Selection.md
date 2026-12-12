---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/weighted-random-selection/","dg-note-properties":{}}
---

> **Status: Polished.** Build and inspect weighted loot and encounter tables.

A reward table contains wood, ore and a rare crystal. You want the common items to appear more often without writing a separate hard-coded chance for every item combination.

For one weighted draw, give each eligible item a nonnegative weight. Divide its weight by the total eligible weight to get its chance, assuming uniform sampling over that weight range.

| Reward | Weight | Probability |
|---|---:|---:|
| Wood | 6 | 60% |
| Ore | 3 | 30% |
| Crystal | 1 | 10% |

With integer weights, draw an integer uniformly from 0 through 9. Values 0-5 select wood, 6-8 select ore and 9 selects crystal. The ranges are disjoint and cover every possible ticket exactly once.

If ore is ineligible, remove it before drawing. Wood now has probability 6/7, crystal 1/7. The weights aren't absolute percentages. Adding an item or changing a weight can affect every other item's probability.

With the given weights, these are the probabilities for one draw. Repeated draws are independent only if the sampling process and eligibility remain unchanged and no history-dependent rule is applied. A short series of draws need not follow these proportions exactly.

```mermaid
xychart-beta
    title "Reward probability"
    x-axis ["Wood", "Ore", "Crystal"]
    y-axis "Chance (%)" 0 --> 100
    bar [60, 30, 10]
```

## Define the edge cases

- Zero-weight entries cannot be selected.
- Negative or nonfinite weights are invalid. Reject totals that cannot be represented reliably by the sampling implementation.
- A total weight of zero needs a specified fallback, such as no reward.
- Drawing several rewards with replacement leaves the table unchanged between draws. Drawing without replacement removes selected entries and changes subsequent probabilities.

For fractional weights, a uniform real draw in [0, total) with half-open cumulative ranges is the mathematical equivalent. Use a tested random sampling function and define numerical boundaries carefully.

Run the exact integer-ticket case first. Then sample many draws to check implementation roughly matches expectations. A seed alone won't guarantee reproducibility across changes in call order or generator implementation.

See [[Game Design/Mathematics for Game Designers/Probability and Random Events\|probability]], [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|seeds]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]]. The math checks the distribution. It doesn't tell you whether the reward pacing works for players.

## Check how adding one item affects the rest of a loot table

Suppose the wood, ore and crystal table from above gains a sword with weight 10. The eligible total is now 20, not 10.

| Entry | Original chance | Chance with sword |
|---|---:|---:|
| Wood | 60% | 30% |
| Ore | 30% | 15% |
| Crystal | 10% | 5% |
| Sword | Not eligible | 50% |

A designer who adds the sword without reviewing the rest of the table has effectively halved the drop rate of every existing item. If crystal is needed to craft a progression item, that change can alter the economy in a location the designer never opened.

To preserve a fixed 10% crystal chance, you could first roll whether crystal is selected and then draw from the remaining eligible items if it isn't. That is a two-stage distribution, not the original single weighted draw. Define what happens if the second stage has no eligible items. See [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|Economy Modeling and Simulation]] and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|Data-Driven Gameplay Definitions]]. A loot table editor should preview effective chances after all eligibility filters, not just display the authored weights.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Distinguish a table's weights from the final chance

A loot system first selects a category and then selects an item inside it. The category weights are 3 for materials and 1 for equipment. Inside equipment, a tool has weight 3 and a module has weight 1.

For a single uniform weighted draw within an eligible list,

$$
P(i)=\frac{w_i}{\sum_j w_j}
$$

The equipment category has a 25% chance. Given equipment, the module has a 25% chance. The overall probability of drawing the module follows from multiplying those two probabilities.

$$
P(\text{module})=\frac{1}{4}\times\frac{1}{4}=\frac{1}{16}
$$

That gives 6.25%, not 25% or 1%. The module's weight is relative to other equipment, not to every item in the game.

| Outcome | Final probability |
|---|---:|
| Materials category | 75% |
| Equipment tool | 18.75% |
| Equipment module | 6.25% |

If the module becomes ineligible but the equipment category remains eligible, the tool receives the full equipment-category chance under this particular selection rule. If all equipment becomes ineligible, you need to choose whether to remove the entire category, reroll or produce a fallback.

> [!WARNING] Decide where filtering occurs
> Filtering before category selection isn't always equivalent to filtering after it. Test the actual implementation with unavailable categories and zero eligible weight.

Use [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]] and [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|economy resilience]] for the consequences of changing eligibility.

## Interactive exercise: change the reward table

Change the three integer weights and compare their exact chances. Sample 100 draws to see one repeatable sequence with replacement. Sample again to use another seed. Changing a weight clears the prior sample. If all weights are zero, no reward can be selected.

At weights 6, 3 and 1, Wood has 60%, Ore 30% and Crystal 10%. Double the crystal weight to 2 and the total becomes 11. Crystal now has about 18.18%, rather than 20%, and the other chances fall.

The sample demonstrates variation in finite draws. It is not a guarantee of reward pacing or a production random generator. Use [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]] to decide which distribution serves the experience.

```play-lab
weighted-rewards
```

## Combine selection stages before interpreting final reward chances

A reward system first selects a category, then selects an item within that category. The equipment category has weight 3 and the materials category has weight 7. Inside equipment, a sword has weight 1 and a shield has weight 2.

The sword's final probability is the probability of choosing equipment multiplied by its conditional probability within that category. The equipment category must have at least one eligible item with positive weight for this conditional probability to be defined.

$$
P(\text{sword})=\frac3{10}\frac1{3}=\frac1{10}
$$

| Final outcome | Probability |
|---|---:|
| Sword | 10% |
| Shield | 20% |
| Any material | 70% |

Now double the sword's weight to 2 while leaving both category weights unchanged. The sword and shield each receive half of the equipment category, so their final chances become 15% each. The materials category remains at 70%.

A designer editing an item's weight should be able to inspect both its local chance and its final chance. Otherwise a 50% chance shown inside a rare category may be mistaken for a 50% chance across the entire reward system.

If a selected category has no eligible items, decide whether the system rejects the reward request, substitutes a fallback or resamples categories. Each policy can change the final distribution. Do not simply multiply the original category weights after eligibility has changed.

Use [[Game Design/Mathematics for Game Designers/Probability and Random Events|conditional probability]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives|reward design]].

## Exercise: compare expected counts with one sample

The reward tool displays expected and observed counts separately after sampling. With weights 6, 3 and 1, a hundred independent draws have expected counts of 60, 30 and 10. A particular sample need not match these counts.

Repeat the sample with unchanged weights. The exact probabilities stay the same while the observed counts may change. Set Crystal to zero and repeat; it must never be selected. Set all weights to zero and verify that no reward can be drawn.

The seeded sample makes the exercise reproducible, not a guarantee of identical outcomes in a production random-number implementation. See [[Game Design/Mathematics for Game Designers/Probability and Random Events|probability]] for independent trials.

## Reusable worksheet: Probability and rewards

[Download the probability and rewards worksheet (CSV)](/downloads/probability-rewards.csv).

Open it in a spreadsheet application that supports CSV formulas. Keep the original row positions, edit the labeled input values in column B, and inspect the calculated results beginning at row 9. CSV does not preserve cell styles or validation; save a copy in your preferred workbook format before adding sheets or formatting. If your import treats formulas as text, use the formula bar to activate the trusted formulas in the output rows.

Nonnegative weights with positive total; one independent draw. Fractions between zero and one represent probabilities.

Use the default values as a small fixture before replacing them with values from your own project. These are illustrative assumptions, not measured player data.
