---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/economy-balance-and-inflation/","dg-note-properties":{}}
---

> **Status: Under Review.** Working reference for diagnosing economy balance over time and across player groups.

Players have twice as much gold as they did last season. Does that mean the game has inflation? Not necessarily. If the items they buy cost the same and remain useful, their purchasing power has increased. If the same basket of goods now costs more, purchasing power per unit of currency has fallen. For differences in ability and access between players, see [[Game Design/Multiplayer Design/Multiplayer Progression\|multiplayer progression]].

Inflation describes a broad rise in the price level over time. Currency accumulation describes a growing stock of currency. They can be related without being the same thing.

## Understand what is moving

| Observation | Possible explanation | Investigation |
|---|---|---|
| Total gold increased | More active players or greater net creation | Check per-player stocks and net flows. |
| Median balance increased | Existing players spend less or earn more | Compare cohorts and activities. |
| Equipment prices increased | Currency abundance, limited supply or changing demand | Compare sold prices and quantities. |
| Players with low balances stop progressing | Early expenses exceed relevant income | Trace specific access and recovery costs. |
| Prices fixed but purchases no longer matter | Players have exhausted worthwhile uses | Investigate item value before adding a sink. |

A single-player game with fixed vendor prices can have excessive currency without market-price inflation. A shared player market can have rising prices for one material because of a recipe change, even if overall prices stay stable.

## Compare a consistent basket

Imagine three goods that players buy one unit of each. These are synthetic prices.

| Good | Baseline price | Current price |
|---|---:|---:|
| Fuel | 10 | 12 |
| Repair kit | 20 | 24 |
| Common part | 30 | 36 |
| Basket total | 60 | 72 |

Let $B_0$ be the baseline cost of the fixed basket and $B_1$ its current cost, in the same currency.

$$
\frac{B_1-B_0}{B_0}=\frac{72-60}{60}=0.20
$$

The basket price rose by 20%. A balance of 120 coins buys two baseline baskets but only 1.67 current baskets in continuous purchasing-power terms. If baskets are indivisible, it buys only one complete basket at the current prices.

This tiny example is not a market-wide inflation measure. A real index needs a representative basket, comparable items and clear weighting. Trade volume, missing listings and changes in quality matter.

## Don't balance around an average player

A hundred players may hold 1,000 gold each on average even if most have very little and a few hold enormous reserves. Inspect distributions, median and percentiles. Compare accounts of similar age and progression. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]].

Pay attention to the transitions between player groups. A new player who must buy supplies from established players may face prices they can't afford, even while established players find costs trivial.

## Plan the response

- [ ] Define which player decision or market behavior is being harmed.
- [ ] Identify likely causes using [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|resource flows]], actual transaction prices and activity data.
- [ ] Model an intervention across different starting balances and player behaviors.
- [ ] Check migration, existing purchases and player trust with the people responsible for the live game.
- [ ] Monitor the intended outcome and unintended changes after deployment.

Avoid removing existing resources just because the number looks large. Durable investments and promises matter. A change that seems harmless in a fresh simulation can invalidate an established player's plans.

## Further reading

- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).
- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).

A live economy includes prior player investments and persistent balances. See [[Game Design/Live Game Design and Operations/Live Economy Tuning\|Live Economy Tuning]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] before changing reward rates.

