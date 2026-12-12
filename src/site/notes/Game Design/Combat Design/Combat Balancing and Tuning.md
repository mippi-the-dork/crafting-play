---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-balancing-and-tuning/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to comparing combat tools and tuning them against intended behavior.

A shotgun-like fictional weapon and a long-range beam have different purposes. Balancing them doesn't require that they deal identical damage at every distance. It requires understanding the situations where each is supposed to matter.

Combat balance is a relationship between tools, threats, rules and outcomes relative to the game's design goals. Tuning changes the parameters of those relationships.

## Establish a comparable test

Imagine an attack has a 0.2-second startup, resolves one hit of 18 damage at 0.2 seconds and has a total cycle of 0.6 seconds. Its ideal long-run damage rate is 30 per second. Another attack deals 30 damage at 0.5 seconds and has a one-second cycle, also 30 per second.

| Condition | First action | Second action |
|---|---:|---:|
| A 0.4-second opening from a ready state | 18 damage | 0 damage |
| A 0.55-second opening from a ready state | 18 damage | 30 damage |
| Uninterrupted long-run rate | 30 per second | 30 per second |

The numbers assume no misses, protection, delays or changes in legal action availability. They describe successful hits, not whether the player can safely complete recovery before the opening ends. That distinction matters when comparing commitment.

The two opening lengths are separate test conditions. A and B are the first and second actions described above. The bars show damage resolved before each opening ends, not damage per second.

```mermaid
xychart-beta
    title "Damage in short openings"
    x-axis ["A 0.4s", "B 0.4s", "A 0.55s", "B 0.55s"]
    y-axis "Damage" 0 --> 40
    bar [18, 0, 18, 30]
```

## Use actual thresholds

Damage, stun duration, range and resource costs often create breakpoints. If an enemy requires five hits at one value and four at another, a small change can have a large effect on the player's exposures to attack.

Investigate effects on other systems. Faster fights may consume fewer healing resources, change progression income and reduce the time other enemies have to act. A change to combat is sometimes a change to the [[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|economy]] or [[Game Design/Combat Design/Combat Encounter Pacing\|encounter pacing]].

### Compare performance across opening lengths

Two fictional tools have the same sustained damage rate of 20 integrity per second. Tool A resolves four damage at 0.1 s and repeats every 0.2 s. Tool B resolves ten damage at 0.4 s and repeats every 0.5 s. Assume immediate repetition when available, no misses, enough resources and an opening beginning when the action is accepted. Contacts at the exact end of an opening are excluded.

| Opening length | A damage | B damage |
|---:|---:|---:|
| 0.3 s | 4 | 0 |
| 0.5 s | 8 | 10 |
| 0.7 s | 12 | 10 |
| 1.0 s | 20 | 20 |

The values cross rather than forming a simple ranking. At 0.3 s, A contacts once because the second contact at 0.3 s is excluded. At 0.5 s, A contacts at 0.1 and 0.3 s while B contacts at 0.4 s. A small change in vulnerability duration can reverse the preferred tool.

```mermaid
xychart-beta
    title "Damage by opening length"
    x-axis ["0.3 s", "0.5 s", "0.7 s", "1.0 s"]
    y-axis "Integrity damage" 0 --> 20
    line [4, 8, 12, 20]
    line [0, 10, 10, 20]
```

The first series represents A and the second B. Lines connect sampled cases for comparison, not continuous damage between contacts. When tuning a kit, test the distribution of openings the actual encounters provide. Comparing sustained output alone may conceal the role of startup and contact timing. Keep the target's health high enough that defeat does not truncate the measurement.

## Build a tuning matrix

| Test condition | What to compare |
|---|---|
| Isolated target | Accepted hits, duration and resource use. |
| Moving target | Target tracking, misses and openings. |
| Mixed enemy group | Threat priority and defensive opportunities. |
| Low resources | Available recovery and fallback choices. |
| Different player experience levels | Comprehension, execution and learning. |
| Different loadouts | Combined effects, weaknesses and dominance. |

Don't assume that a high win rate proves a tool is overpowered. It may be used by experienced players, selected for favorable situations or simply easier to understand. Combine data with observation and controlled comparisons.

## Tune in traceable steps

Write down the baseline, predicted outcome, changed parameter and test condition. If an action needs coordinated timing and animation changes, record that group of changes together. See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]].

In [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]], increasing near-zone damage from two to three changes which sequences survive. This creates a measurable balance change without requiring a claim about how much real players enjoy it.

## Example: expose the design assumptions in a tuning comparison

Two fictional weapons deal 12 damage every 0.4 seconds and 24 damage every 0.8 seconds. Both have an ideal long-run rate of 30 damage per second. For this example, the first hit resolves at the end of the first cycle, and a target begins with 36 integrity.

| Measure | Quick weapon | Heavy weapon |
|---|---:|---:|
| Hits to defeat target | 3 | 2 |
| Time to defeat, no interruptions | 1.2 s | 1.6 s |
| Wasted damage on final hit | 0 | 12 |

The quick weapon ends this specific encounter sooner because of damage granularity. The heavy weapon may remain useful if the design allows it to deal more damage before an opponent retaliates or break a defense. Test actual opening times, recovery and misses instead of choosing a winner from the rate alone. See [[Game Design/Combat Design/Attack Timing and Commitment\|Attack Timing and Commitment]].

## A breakpoint can change a whole encounter

Imagine a fictional target with 48 integrity, no protection and an opening long enough for any number of accepted hits. A pulse deals 11, 12 or 13 damage. Assume damage is constant.

| Damage | Accepted hits to defeat | Excess final damage |
|---:|---:|---:|
| 11 | 5 | 7 |
| 12 | 4 | 0 |
| 13 | 4 | 4 |

Moving from 11 to 12 saves an entire action. Moving from 12 to 13 changes damage per contact but not the hit count. In a real encounter, the saved action could also save a resource charge or prevent another enemy attack.

Don't tune to this single target. Repeat against a sample of actual enemy health values and common protection states. If the main target population sits around the same breakpoint, a small numerical adjustment could produce a much larger change in encounter duration than expected.

## Distinguish tool strength from the situation

A player uses one ability in 80% of fights. That might mean it is too effective, or simply that the campaign uses the enemy role it was designed to counter in 80% of fights. Look at usage by enemy role, available alternatives, loadout and difficulty. Compare controlled situations before assuming that a high usage rate is a balance issue.

Use [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|spreadsheet models]] to calculate the breakpoints and [[Game Design/Combat Design/Combat Playtesting\|combat playtesting]] to examine the choices. Ian Schreiber and Brenda Romero's [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) is a useful study reference for comparing costs and values under specified conditions.

## Interactive exercise: find the next damage breakpoint

Assume every attack lands, damage is constant, and the first hit occurs at time zero. Adjust health, damage and the interval between hits. Compare the current result with one extra point of damage.

```play-lab
damage-breakpoints
```

Against 60 health, 19 damage requires four hits. At 20 damage, three hits suffice. With a half-second interval, first-hit-to-defeat time drops from 1.5 seconds to one second. A different target health may eliminate that benefit. The timing convention differs from the worksheet below, which includes the interval before the first hit. Record the chosen convention before comparing results.

## Measure the distribution of breakpoints, not just a representative enemy

Suppose the game's three fictional enemy types have integrity values 35, 48 and 61. Their proportions in an authored encounter sample are 50%, 30% and 20%. Every accepted pulse deals constant damage, there is no healing, and each hit spends one unit of ammunition.

| Enemy integrity | Hits at 11 damage | Hits at 12 damage | Hits at 13 damage |
|---:|---:|---:|---:|
| 35 | 4 | 3 | 3 |
| 48 | 5 | 4 | 4 |
| 61 | 6 | 6 | 5 |
| Weighted hits per enemy | 4.7 | 3.9 | 3.7 |

The first increase saves one hit against 80% of the sample. The second saves one hit against only 20%. The same one-point increase has different aggregate consequences because it crosses different breakpoints.

The weighted result describes this authored sample under the declared assumptions. It is not a predicted player hit rate or observed campaign ammunition consumption. Actual encounters may include misses, other tools, protection, shared damage or enemies the player chooses not to defeat.

Repeat the comparison by encounter family, difficulty and relevant loadout. If the distribution changes over progression, do not tune every enemy against the early-game average. Record the sample and weighting so another designer can reproduce the calculation.

Use [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions|weighted outcomes]] and [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|resource management]] to investigate the downstream cost of each saved action.

## Further reading

- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).

[[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|Outcome distributions]] distinguishes expected damage from the number of attempts required to defeat a target. [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|Balance models]] help keep the assumptions visible.

## Reusable worksheet: Combat balancing

[Download the combat balancing worksheet (CSV)](/downloads/combat-balancing.csv).

Open it in a spreadsheet application that supports CSV formulas. Keep the original row positions, edit the labeled input values in column B, and inspect the calculated results beginning at row 9. CSV does not preserve cell styles or validation; save a copy in your preferred workbook format before adding sheets or formatting. If your import treats formulas as text, use the formula bar to activate the trusted formulas in the output rows.

Positive damage, interval and health; first shot at one full interval; no misses or reloads.

Use the default values as a small fixture before replacing them with values from your own project. These are illustrative assumptions, not measured player data.

## Exercise: inspect the next hit-count threshold

At 60 health and 19 damage, four hits are required. At 20 damage, three hits suffice. With a half-second interval and the first hit at time zero, the corresponding defeat times are 1.5 and 1 second.

The breakpoint tool now displays the minimum integer damage needed to remove one hit from the current count. At one hit, there is no smaller positive hit count. This threshold assumes identical positive hits, no regeneration and no other damage.

The graph uses discrete steps rather than connecting integer damage samples with sloping segments. See [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios|rounding rules]] before applying the result to a game with fractional damage.
