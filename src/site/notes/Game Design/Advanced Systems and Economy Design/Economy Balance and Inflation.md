---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/economy-balance-and-inflation/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working reference for diagnosing economy balance over time and across player groups.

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

### Distinguish aggregate growth from purchasing power

A fictional population contains four accounts with balances of 10, 10, 20 and 360 coins. The total balance is 400 and the mean is 100. The median is 15. One account holds 90% of the total supply.

Suppose a required tool costs 20 coins. Only two of the four accounts can afford it, despite the mean balance being five times its price. If the price rises to 30 while balances remain unchanged, only one account can afford it.

| Tool price | Accounts able to afford |
|---:|---:|
| 20 | 2 of 4 |
| 30 | 1 of 4 |

The example is deliberately small and is not evidence about any live economy. It illustrates why total supply, average balance and affordability answer different questions.

A designer could introduce a high-cost optional sink that appeals to players with large reserves without increasing the cost of a basic progression requirement. That may reduce some reserves, but it does not guarantee that prices or player behavior will change as intended. Observe actual participation and spending.

Compare cohorts by progression and account age. Record the share able to afford relevant goods, the time required to earn them and whether their acquisition is mandatory. Avoid treating a large total balance as sufficient proof of inflation. Price changes, trade volume, available goods and purchasing behavior need their own evidence.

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

## Interactive exercise: Compare corrective feedback

Each round earns fixed income. Spending is income plus correction strength multiplied by the difference between starting stock and target, clamped between zero and available stock. This is a fictional aggregate sink rule, not a market model.

```play-lab
corrective-economy
```

Start at 60 with target 30, income 10 and correction 0.5. The stock approaches the target. At zero correction it remains 60. Try correction above one to see overshoot. Clamps change behavior at boundaries. Actual player demand and purchasing power are not represented.

## Further reading

- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).
- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).

A live economy includes prior player investments and persistent balances. See [[Game Design/Live Game Design and Operations/Live Economy Tuning\|Live Economy Tuning]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] before changing reward rates.

## Exercise: inspect the direction of a correction

With starting stock 60, target 30 and income 10, set correction strength to 0.5 and rounds to one. The requested spending is 25, leaving 45. Set correction to one: spending becomes 40 and stock reaches 30. At correction 1.5, spending becomes 55 and stock falls to 15.

The unclamped recurrence is:

$$
S_{t+1}-T=(1-k)(S_t-T)
$$

Here $S_t$ is stock, $T$ is target and $k$ is correction strength. In this simplified model, correction between zero and one approaches the target without alternating sides. Between one and two it alternates with shrinking deviations, provided spending remains within its bounds. The actual fixture clamps spending, which can change this behavior.

This is a useful control-system analogy, not a prescription for imposing automatic sinks on players. Real spending depends on available purchases and player choices. See [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation|economy modeling]].

## Separate a price increase from a change in what players buy

A fictional shop sells supplies and upgrades. In period one, supplies cost 10 credits and upgrades cost 40. Players buy eight supplies and two upgrades. In period two, prices are unchanged, but players buy two supplies and eight upgrades.

Average transaction value rises from 16 to 34 credits. Neither price changed.

Now raise both period-two prices by 10%, to 11 and 44. A fixed basket of eight supplies and two upgrades rises from 160 to 176 credits, exactly 10%. The new transaction mix would produce a different average transaction value again.

Record quantities and prices separately. A rising average spend can reflect a change in purchasing mix, progression, access or price. A fixed basket helps isolate the price change, but may not represent every player segment's actual needs.

Do not infer that every player lost purchasing power from aggregate transaction data alone. Compare the resources needed for representative activities and the means by which each segment earns them. See [[Game Design/Advanced Systems and Economy Design/Currencies Prices and Exchange|prices]] and [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation|behavior models]].
