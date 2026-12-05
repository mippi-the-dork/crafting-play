---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/spreadsheets-and-balance-models/","dg-note-properties":{}}
---

> **Status: Under Review.** Use tables to make design calculations inspectable and testable.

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

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
