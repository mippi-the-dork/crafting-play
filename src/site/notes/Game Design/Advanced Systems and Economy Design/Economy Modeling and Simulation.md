---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/economy-modeling-and-simulation/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to building repeatable spreadsheet and simulation models before implementing a full game.

If a designer changes the starting income in a spreadsheet and the later resource totals don't update, the spreadsheet isn't a model. It's a record of one example.

A model represents selected rules and assumptions so we can inspect their effects. A simulation applies those rules repeatedly, often across different starting states, decisions or random outcomes. Neither knows what a real player wants unless the model includes a behavior assumption.

## Start with one row per step

The [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]] prototype has eight rounds. Every round starts with income, then one action. The ledger can be built in a spreadsheet without macros.

| Column | Meaning |
|---|---|
| A | Round number |
| B | Starting scrap |
| C | Starting credits |
| D | Starting kits |
| E | Extractor installed at start (0 or 1) |
| F | Scrap income |
| G | Available scrap |
| H | Selected action (W, D, C, S or I) |
| I | Valid action? |
| J | Ending scrap |
| K | Ending credits |
| L | Ending kits |
| M | Extractor installed at end |

Enter 0 in B2:E2, 1 in A2 and put the base yield (3) and bonus yield (2) in P1 and P2. Use a separate parameter block for costs and rewards if you want to tune those too. In this minimal sheet they're embedded in the formulas.

```text
F2 = $P$1 + $P$2*E2
G2 = B2+F2
I2 = OR(H2="W",AND(H2="D",G2>=3),
        AND(H2="C",G2>=4),AND(H2="S",D2>=1),
        AND(H2="I",G2>=4,C2>=4,E2=0))
J2 = IF(I2,G2-IF(H2="D",3,IF(OR(H2="C",H2="I"),4,0)),NA())
K2 = IF(I2,C2+IF(H2="D",4,IF(H2="S",7,IF(H2="I",-4,0))),NA())
L2 = IF(I2,D2+IF(H2="C",1,IF(H2="S",-1,0)),NA())
M2 = IF(I2,IF(H2="I",1,E2),NA())
```

In row 3, use A2+1 in A3, J2 in B3, K2 in C3, L2 in D3 and M2 in E3, all as formulas. Copy F2:G2 and I2:M2 down through row 9, leaving the action column editable. Copy the row-3 formulas through row 9. Choose an action in H for every round.

The formulas shown contain line breaks for readability. Enter each as one formula, starting at the equals sign after the column label. Some spreadsheet locales use different argument separators.

An invalid row displays an error in the ending state rather than carrying a made-up value forward. Correct the action in that row without advancing the round. This matches the prototype's rejection rule. Do not treat an error as zero. The final condition is K9 at least 16 and L9 at least 1 with all eight action rows valid.

## Use the premade Foundry Dispatch sheet

[Create your own copy of the Foundry Dispatch spreadsheet](https://docs.google.com/spreadsheets/d/1gZoTEZR7sR4hnu8Whbpgrw9EvAra0735b7kdY5SWVOY/copy). The green cells are intended for inputs. The starting action sequence is D W I D D C D D, the early investment example in [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Economy Design Practice Exercise]].

The walkthrough above explains how to reproduce the formulas. Keep it as a reference when experimenting with new rules rather than simply replacing numbers in the final balance columns.

## Compare behaviors

Build separate copies of the ledger for an immediate spender, a saver and someone who invests early. Keep parameter values shared. Compare end balances, the earliest time a purchase becomes available and actions rejected for lack of resources.

For a small deterministic model, enumerate all valid actions from each state. Store both the set of distinct end states and the count of distinct action histories. Many histories can converge on the same state. A count of winning histories is not a probability of a human winning.

For a random model, identify the distribution, sampling method and seed if reproducibility matters. Compare many runs and inspect tails as well as averages. An expected outcome doesn't guarantee that specific players can progress.

### Measure unmet demand separately from actual spending

An independent four-round ledger starts with two credits. Each round adds three credits before a planned spend of five. Partial spending is permitted, and unmet demand is recorded rather than carried forward. The player cannot spend more than the available balance.

| Round | Available | Planned spend | Actual spend | Unmet | End balance |
|---:|---:|---:|---:|---:|---:|
| 1 | 5 | 5 | 5 | 0 | 0 |
| 2 | 3 | 5 | 3 | 2 | 0 |
| 3 | 3 | 5 | 3 | 2 | 0 |
| 4 | 3 | 5 | 3 | 2 | 0 |

Total planned spending is 20, actual spending is 14 and unmet demand is six. Starting balance plus total income is also 14, so the ledger reconciles with a final balance of zero.

An ending balance of zero alone does not establish whether the player obtained everything they intended. This model needs the unmet-demand column to distinguish spending all available resources from satisfying the planned activity.

For an indivisible purchase, partial fulfillment may be inappropriate. If the same five-credit purchase must succeed in full or be rejected, retain the balance when a request cannot be satisfied. That produces a different trace and may allow a later purchase after saving.

In the spreadsheet, keep planned demand, actual transaction amounts and rejection reasons separate. Compare each row with an independently calculated example before extending the model to many player profiles. These are alternative transaction contracts, not interchangeable formulas.

## Test the model before trusting it

Check conservation, invalid actions, boundary values and a few manually calculated rows. Change a single parameter and confirm the dependency updates. Compare simulated results against implementation logs once a prototype exists.

Then ask whether the model captures the decisions that matter. Players may prefer a visually satisfying action over an efficient strategy, or misunderstand the cost entirely. [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|Playtesting]] investigates behavior the model cannot establish by itself.

## Interactive exercise: inspect a resource balance

Set starting credits, income and desired spending per round. Income arrives before spending. In this simplified economy, spending can be partially fulfilled up to the available balance and unmet spending is recorded separately. The balance cannot fall below zero.

Start with 20 credits, earn 12 and spend 10 for ten rounds. The ending balance is 40. Change the spend target to 15. The first six rounds meet the target. Round seven begins with two credits, receives twelve and spends fourteen; the remaining rounds spend twelve each. Total unmet spending is ten. If a real purchase requires payment in full, this partial-spend model would need a different affordability rule.

Compare the resulting balance and actual spending rather than only income minus requested spending. See [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|economy balance]] for the limits of this small model.

```play-lab
economy-balance
```

## Reproduce the balance model in a spreadsheet

[Download the resource balance workbook (.xlsx)](/downloads/resource-balance.xlsx). Open it in Excel or import it into Google Sheets through File > Import > Upload. Change B2:D2 to compare starting credits, income and planned spending. Unmet spending is highlighted, and invalid or missing inputs suspend the calculations.

### Build the spreadsheet yourself

Use a new sheet with these columns. All amounts are nonnegative credits.

| Column | Meaning |
|---|---|
| A | Round number |
| B | Opening balance |
| C | Income |
| D | Requested spending |
| E | Actual spending |
| F | Closing balance |
| G | Unmet spending |

Set A2 to 1, B2 to 20, C2 to 12 and D2 to 15. Enter the following formulas in the remaining cells.

| Cell | Formula |
|---|---|
| E2 | `=MIN(B2+C2,D2)` |
| F2 | `=B2+C2-E2` |
| G2 | `=D2-E2` |
| A3 | `=A2+1` |
| B3 | `=F2` |
| C3 | `=C2` |
| D3 | `=D2` |

Copy E2:G2 to row 3, then fill A3:G3 down through row 11. Sum actual and unmet spending using `=SUM(E2:E11)` and `=SUM(G2:G11)`.

> [!EXAMPLE]- Check your totals
> With spending requested at 15 per round, the ten-round result is 0 closing credits, 140 actual spending and 10 unmet spending. Change D2 to 10. The closing balance becomes 40, actual spending is 100 and unmet spending is zero.
>
> These results assume partial spending is permitted. A purchase that requires full payment needs a different rule.

A chart of A against F makes the balance trajectory visible. Do not use the chart alone to identify unmet demand, which is recorded separately.

## Further reading

- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- Joris Dormans, [*Integrating Emergence and Progression*](https://dl.digra.org/index.php/dl/article/view/593) (2011).

[[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|Spreadsheet models]] make assumptions and units inspectable. Use [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected value and distributions]] when outcomes depend on random events.

## Exercise: distinguish a stable stock from satisfied demand

Set the balance model to starting credits zero, income eight, spending target ten and five rounds. The closing balance is zero every round. Total income and actual spending are both 40, while unmet spending is ten.

Repeat with starting credits ten. The final balance is again zero, but actual spending is 50 and unmet spending is zero.

A chart showing only the final balance makes these cases appear equivalent. One player has met every spending target; the other has missed part of each target. In a game, the difference might represent missing repairs or supplies.

For an indivisible expense, use the full-payment rule described in the unmet-demand example above rather than interpreting partial spending as a completed purchase. See [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|sources and sinks]].
