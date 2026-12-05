---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/growth-curves-and-diminishing-returns/","dg-note-properties":{}}
---

> **Status: Under Review.** Tune how costs and benefits change across progression.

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

## Make a benefit saturate

A simple diminishing-return formula for nonnegative investment x is B(x) = 100x / (x + 50). Both x and 50 use the same investment units. B is a percentage-point benefit approaching 100 but never reaching it at finite x.

| Investment | Benefit |
|---:|---:|
| 0 | 0 |
| 50 | 50 |
| 100 | About 66.67 |
| 150 | 75 |
| 200 | 80 |

The first 50 investment gives 50 points. The next 50 gives about 16.67. If the benefit represents damage reduction, define how it combines with other mitigation and whether a cap is needed. Don't assume the curve alone prevents invulnerability when multiple rules combine.

Graph the curve, check its domain and look at the marginal gain, meaning what the next unit buys. Use actual rounding rules and compare affordability over time. [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|progression curves]], [[Game Design/Advanced Systems and Economy Design/Upgrade Systems\|upgrades]] and [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|balance models]] show where those decisions matter.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
