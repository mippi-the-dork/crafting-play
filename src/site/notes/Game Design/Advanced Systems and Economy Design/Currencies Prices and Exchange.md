---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/currencies-prices-and-exchange/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on currencies, prices and resource exchange.

If a vendor wants 100 coins, the player has a rough idea what that means once they know how coins are earned. If another vendor wants 12 purple tokens, and the only way to get those is to exchange blue tokens at a third vendor, the player has another set of relationships to learn. [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error prevention and recovery]] covers communicating costs and preventing unintended spending.

A currency is a resource used to pay for or exchange value. Some currencies work across most of a game. Others intentionally limit purchasing power to one activity or reward category.

## Give each currency a job

| Currency design | Example | Reason to separate it |
|---|---|---|
| General | Gold used for common equipment | A shared measure of spending power. |
| Specialized | Research points used for discoveries | Progress tied to a particular activity. |
| Local | Encounter action points | A budget that resets at a defined boundary. |
| Tradeable | Tokens exchanged between players | Player-driven value and transactions. |

More currencies don't necessarily make an economy deeper. Ask whether the separation produces a useful choice or prevents an unwanted substitution. If two currencies always convert at a fixed rate and have identical uses, one may be unnecessary.

## Compare prices in context

Suppose a tool costs 60 coins and a player earns 12 coins per successful delivery. Five successful deliveries buy it from an empty balance if there are no other expenses. If each delivery takes four minutes, the direct work represents 20 minutes. Failed runs, other costs, travel and player skills change that estimate.

Opportunity cost is the best alternative the player gives up by spending. A 60-coin tool might compete with three 20-coin repairs. The number alone doesn't tell you whether the tool is a good purchase.

## Check the exchange graph

| Exchange | Input | Output |
|---|---|---|
| A to B | 10 A | 5 B |
| B to A | 5 B | 12 A |

Following both exchanges creates two A from the initial ten without any other cost. If repeatable, the cycle increases A each time. That might be an intentional production system with a time or capacity limit. If not, investigate the cycle before launch.

Check rounding and transaction fees. Each trade must be evaluated using the actual quantities the implementation accepts. A nominal exchange rate may hide a different effective rate at small quantities.

### Compare the quoted rate with the amount received

Consider an abstract exchange from tokens A to tokens B. Each transaction grants the integer part of 1.5 times the A input, then subtracts a fixed fee of one B. Transactions with nonpositive output are rejected without spending input.

| Input A | Gross output B | Net output B |
|---:|---:|---:|
| 1 | 1 | 0, rejected |
| 2 | 3 | 2 |
| 3 | 4 | 3 |
| 6 | 9 | 8 |

Exchanging six A in one transaction produces eight B. Exchanging the same amount as three transactions of two A produces six B. The nominal rate is unchanged, but the fixed fee and rounding produce different effective rates.

If this difference is intentional, it may create a reason to accumulate currency before exchanging it. If the interface encourages small exchanges without explaining the fee, players may lose value in a way they could not reasonably anticipate.

Display the actual input, output and applicable fee before commitment. Test exact boundaries, rejected quantities and the permitted maximum transaction size. A bulk-exchange control should not imply that repeated small transactions and one large transaction are interchangeable unless the rules establish that equivalence.

For a multi-currency economy, measure the net result rather than multiplying displayed nominal rates alone. Fees and integer rounding can change the behavior of a conversion chain, particularly at small quantities. Keep the calculation in the game's declared units and avoid assuming fractional items exist when the inventory supports only whole units.

## Prices aren't always fixed

An NPC price can be set by the designer. A market price can depend on supply, demand, available substitutes and which players can trade. A high asking price isn't evidence that an item actually sold for that amount.

Keep price presentation clear before a player commits. If real money is involved, see [[Game Design/Advanced Systems and Economy Design/Responsible Monetization Design\|responsible monetization]] for a separate set of requirements.

## Exercise

Choose three resources and draw their possible conversions. Follow every short cycle, including small quantities and rounding. Record whether it creates anything, what the costs are and whether those costs matter. See [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|economy resilience]].

## Check a directed exchange cycle

A fictional economy has currencies A, B and C. All balances are integers. Each conversion rounds its gross output down before subtracting any fee. The player chooses an integer input amount, and a conversion with nonpositive output is rejected without debiting the input.

| Direction | Gross output | Output fee |
| --- | --- | ---: |
| A to B | floor(1.5 × input) | 1 B |
| B to C | floor(2 × input / 3) | 0 |
| C to A | floor(1.1 × input) | 0 |

The nominal product of the three rates is:

$$
r=\frac{3}{2}\cdot\frac{2}{3}\cdot\frac{11}{10}=1.1
$$

Here $r$ is the final amount of A per starting A, before fees and rounding. Ignoring those costs, the cycle returns 110% of its starting amount. Now calculate the actual result using each conversion in order.

| Starting A | Received B | Received C | Final A | Net A |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 14 | 9 | 9 | -1 |
| 100 | 149 | 99 | 108 | +8 |

The smaller conversion loses one A, while the larger conversion gains eight A. Testing only small balances would miss the profitable cycle. If exchanges are repeatable at these rates without meaningful limits, the larger balance can be cycled again.

For a spreadsheet, place the starting A in A2 and use the following cell formulas:

```
B2 =ROUNDDOWN(A2*3/2,0)-1
C2 =ROUNDDOWN(B2*2/3,0)
D2 =ROUNDDOWN(C2*11/10,0)
E2 =D2-A2
```

Use only rows with valid positive conversion outputs for cycle comparisons. Copy the formulas down for a range of starting amounts. Test allowed minimum and maximum transactions, partial balances, fees and exchange limits independently.

> [!WARNING] A reversible trade need not be reciprocal
> An A-to-B rate doesn't tell you what the B-to-A rate is. Record and test the actual directed conversions.

See [[Game Design/Advanced Systems and Economy Design/Crafting and Conversion Systems#Calculate a crafting chain in whole batches\|whole-batch conversion]] for similar rounding and capacity effects outside currency.

## Exercise: calculate the effect of splitting a transaction

An exchange converts one token into three credits and charges a flat fee of two credits per transaction. Exchanging ten tokens at once returns 28 credits. Exchanging them in two groups of five returns 26. Exchanging each separately returns ten.

These results assume every transaction is permitted and the fee is deducted after conversion. If a player must make several small exchanges to afford an immediate purchase, the fee can disproportionately affect that player's route through the economy.

Compare a flat fee, a proportional fee and a minimum transaction size. Record both the effective received rate and the circumstances in which the player has a meaningful choice about transaction size.

## Further reading

- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).

## Compare affordability after conversion, not the displayed rate

A merchant accepts only credits. A player holds seven tokens, each exchange batch consumes two tokens and grants five credits, and each transaction charges a flat one-credit fee. The player starts with no credits.

| Exchange policy | Credits received | Tokens remaining |
|---|---:|---:|
| Three batches in one request | 14 | 1 |
| Three separate one-batch requests | 12 | 1 |

A 13-credit item is affordable under the first policy and unavailable under the second, despite the same nominal conversion rate. A fourth batch is not permitted because only one token remains.

State whether rounding applies to each batch or the whole transaction and whether the fee is charged per request or per batch. Those distinctions can change the attainable purchase set.

Compare the player's actual access to larger transactions. A minimum fee can be a meaningful trade-off when players choose timing, but may become an arbitrary penalty when the game forces frequent small exchanges. See [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|resource access]] and [[Game Design/Advanced Systems and Economy Design/Crafting and Conversion Systems|batch rules]].
