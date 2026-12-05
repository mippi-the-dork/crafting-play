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

## Keep calculations and checks visible

Suppose you're comparing two weapons with an ideal sustained firing interval, excluding reload time and misses.

| Weapon | Damage per shot | Seconds per shot | Ideal damage per second |
|---|---:|---:|---:|
| A | 12 | 0.25 | 48 |
| B | 20 | 0.4 | 50 |

For a target with 41 health, A needs four hits and B needs three. Assuming the first hit occurs at one full shot interval and every hit connects, the defeat times are 1.0 and 1.2 seconds respectively. B has the higher ideal sustained rate but takes longer under these stopping conditions.

Put the inputs in separate cells, calculate damage per second and hits required separately, then derive the time from the declared firing schedule. Reject zero or negative intervals rather than hiding a division error.

Use a manually calculated row as a test fixture. The premade model in [[Game Design/Advanced Systems and Economy Design/Economy Design Practicum\|Economy Design Practicum]] is a more detailed example of separating editable assumptions from an inspectable sequence of state changes. See [[Game Design/Combat Design/Combat Balancing and Tuning\|Combat Balancing and Tuning]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|Expected Value and Outcome Distributions]].

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
