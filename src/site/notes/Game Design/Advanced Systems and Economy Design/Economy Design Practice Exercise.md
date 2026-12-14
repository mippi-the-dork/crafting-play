---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/economy-design-practice-exercise/","dg-note-properties":{},"title":"Economy Design Practice Exercise"}
---

> **Status: Needs Polish.** Original economy exercise. You can play this on paper, in a spreadsheet or in a simple prototype.

## Foundry Dispatch

A small workshop has eight shifts to prepare an outbound shipment. The contract requires at least 16 credits and one repair kit in storage at the end of shift eight. You can make direct deliveries, produce repair kits for sale or invest in a better extractor.

This is a deliberately small production economy. There is no random yield, market, real-money purchase or hidden information. Excess materials have no contract value. The goal is to satisfy the contract, not maximize every number.

## State and round order

| Field | Initial value |
|---|---:|
| Completed rounds | 0 |
| Scrap | 0 |
| Credits | 0 |
| Kits | 0 |
| Extractor installed | No |

At the beginning of each round, collect three scrap. If the extractor was already installed, collect five instead. Then choose exactly one valid action. Complete the round after that action, including Wait. At the end of round eight, evaluate the contract.

No storage caps, depreciation or interest apply. An invalid action changes nothing. Income is collected once per round, even if the first action request is rejected. An extractor installed this round only affects later income.

## Actions

| Code | Action | Requirements | Changes |
|---|---|---|---|
| W | Wait | None | No additional change. |
| D | Direct delivery | 3 scrap | Spend 3 scrap, earn 4 credits. |
| C | Craft kit | 4 scrap | Spend 4 scrap, gain 1 kit. |
| S | Ship kit | 1 kit | Spend 1 kit, earn 7 credits. |
| I | Install extractor | 4 scrap, 4 credits, not already installed | Spend 4 scrap and 4 credits, set installed to Yes. |

All accepted actions use the round's single action opportunity. Install can succeed only once. After round eight, no income or actions are allowed. The contract check doesn't spend the balances.

## Try an early investment

The table shows the state after each completed round, not the amount available before the action.

| Round | Income | Action | Scrap | Credits | Kits | Extractor |
|---|---:|---|---:|---:|---:|---|
| 1 | 3 | D | 0 | 4 | 0 | No |
| 2 | 3 | W | 3 | 4 | 0 | No |
| 3 | 3 | I | 2 | 0 | 0 | Yes |
| 4 | 5 | D | 4 | 4 | 0 | Yes |
| 5 | 5 | D | 6 | 8 | 0 | Yes |
| 6 | 5 | C | 7 | 8 | 1 | Yes |
| 7 | 5 | D | 9 | 12 | 1 | Yes |
| 8 | 5 | D | 11 | 16 | 1 | Yes |

The contract succeeds. Installing cost one action, four credits and four scrap. The extractor produced ten extra scrap over the five remaining rounds, but the large leftover stock doesn't help this contract.

## Premade spreadsheet

[Create your own copy of the Foundry Dispatch spreadsheet](https://docs.google.com/spreadsheets/d/1gZoTEZR7sR4hnu8Whbpgrw9EvAra0735b7kdY5SWVOY/copy).

The sheet starts with the early investment strategy (D W I D D C D D). With the default income, the end state is 11 scrap, 16 credits, one repair kit and an installed extractor. Try the other strategies or change the input values to investigate the trade-offs.

If you want to learn how the model works under the hood, follow the complete setup instructions in [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|Economy Modeling and Simulation]]. Building the model yourself is a useful exercise in its own right.

## Compare three approaches

| Strategy | Eight actions in order | End scrap | End credits | End kits | Contract |
|---|---|---:|---:|---:|---|
| Direct deliveries | D D D D W C D D | 2 | 24 | 1 | Met |
| Early investment | D W I D D C D D | 11 | 16 | 1 | Met |
| Kit production | W C S C S C S C | 8 | 21 | 1 | Met |

The first route completes with more credits than the investment route. The third creates and sells kits while keeping one for the contract. None of this proves which feels better to play.

If surplus scrap has no value after the final round, the investment faces a short payback horizon. If the workshop persists into the next contract, its value may change. That would be a different scenario with a different end condition.

End credits for the three example approaches. All three meet the contract, but the credit count alone cannot capture the value of the remaining scrap and kits.

```mermaid
xychart-beta
    title "Credits after eight rounds"
    x-axis ["Direct", "Investment", "Kits"]
    y-axis "Credits" 0 --> 30
    bar [24, 16, 21]
```

## Trace the full state space

The following counts come from enumerating all valid action histories, merging identical end-of-round states only for the distinct-state count. Every history counts once, not according to how likely a player is to choose it.

Enumerate valid actions for each reachable state. Keep counts of distinct states and histories separate.

> [!EXAMPLE]- Reveal the enumeration totals
>
> | Completed rounds | Distinct states | Valid histories |
> |---:|---:|---:|
> | 0 | 1 | 1 |
> | 1 | 2 | 2 |
> | 2 | 4 | 5 |
> | 3 | 9 | 17 |
> | 4 | 21 | 66 |
> | 5 | 47 | 269 |
> | 6 | 96 | 1,111 |
> | 7 | 179 | 4,618 |
> | 8 | 310 | 19,236 |
>
> At round eight, 19 distinct states meet the contract. There are 2,004 valid histories that produce those states. This isn't a success percentage for real players. The histories are a property of the rules, not a model of how humans choose.

To reproduce the counts, start with the initial state and a history count of one. For every valid action, apply income and the action, then add the incoming state's history count to the resulting state. Repeat for eight rounds. Use [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|the spreadsheet guide]] for a single path.

## Test the edges

| Test | Action or situation | Expected |
|---|---|---|
| T01 | Try craft at round 1 | Rejected, available scrap still 3, round not complete. |
| T02 | Deliver after T01 | Scrap 0, credits 4, round 1 complete. |
| T03 | Install with enough scrap but insufficient credits | Rejected, no resource spent. |
| T04 | Attempt to install again after successful setup | Rejected, extractor still installed. |
| T05 | Ship when kits are zero | Rejected, no credits granted. |
| T06 | Wait in round 1 | Scrap 3, credits 0, completed round 1. |
| T07 | Install successfully in round 3 | No extra income until round 4. |
| T08 | Attempt an action after round 8 | Rejected, end state unchanged. |
| T09 | End with 16 credits, zero kits | Contract not met. |
| T10 | End with 15 credits, one kit | Contract not met. |
| T11 | End with 16 credits, one kit | Contract met, balances unchanged. |
| T12 | Save after income and before the action | Restore that phase without issuing income again. |

The save example requires recording whether the current round's income has been granted and whether the action has committed. The table of distinct states counts completed rounds only.

## Change one parameter

Reduce base income from three scrap to two. Keep the extractor bonus at two, so upgraded income becomes four. Don't change the contract, prices or action limit.

The direct delivery and early investment sequences above become invalid in the first round. The kit production route still works, ending with zero scrap, 21 credits and one kit. Exhaustive enumeration gives 165 final states and 4,323 valid histories, with three contract-meeting states reached by 81 histories. None of those winning histories installs the extractor.

Notice what this reveals. The reduced income hasn't made the contract impossible, but it has narrowed viable approaches in this short horizon. Decide whether that is useful pressure or a reduction in strategic variety.

### Exercise: increase the required credit balance

Return to the original eight-round Foundry Dispatch rules. Change only the contract's minimum credits from 16 to 24. One stored repair kit is still required. Keep the original income, extractor bonus, action costs and round limit.

Predict whether the contract is still achievable and whether installing the extractor remains useful within the new requirement. Compare the three existing example strategies before enumerating the full model.

> [!EXAMPLE]- Reveal a feasible route
>
> The original direct-delivery sequence D D D D W C D D ends with two scrap, 24 credits and one kit. It still meets the contract.
>
> The early-investment example ends with 16 credits and the kit-production example ends with 21. Neither of those particular histories meets the new requirement.
>
> This does not establish whether other investment or kit-production histories can succeed. Enumerate the legal histories to answer that broader question.

Keep the contract test separate from the state transition model. Since the new threshold is evaluated only at the end, the set of reachable states and valid histories is unchanged. The subset classified as successful may shrink.

Compare the end states that meet the new contract. Record whether the extractor is installed, how many credits remain above the threshold and how much scrap is unused. The objective does not reward excess scrap, so a large inventory alone does not establish that a strategy is valuable.

In a playtest, ask whether the stricter requirement creates useful planning or makes the available alternatives feel unnecessarily narrow. Do not treat the number of legal winning histories as a prediction of player success rates.

## Test with a player

Hand someone the state sheet and the action table with no worked solution. Ask them to play one run and note their plan before each action. Record which costs they notice, which choices they misunderstand and why they buy or ignore the extractor.

If they can't recognize the contract condition, improve the presentation before adjusting payouts. If they understand the system but every player follows the same sequence, investigate which alternatives are actually attractive.

Use [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|research questions]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] to compare an alternative. Keep this model as the baseline. Don't change the income, prices and objective at the same time.

## Extension: distinguish an end condition from a useful strategic choice

Return to Foundry Dispatch and retain the original action rules, round order and starting state. Choose a reachable state in which the extractor is affordable. Compare buying it immediately with retaining the credits for a later action.

Record the complete continuation for each choice, not just the extra scrap produced by the extractor.

| Observation | What to record |
|---|---|
| Investment | Credits committed and round of purchase |
| Production | Additional scrap actually earned before the end |
| Conversion | Extra scrap that can be used in legal later actions |
| Contract | Whether the final credit and shipment conditions are satisfied |
| Opportunity cost | Which alternative actions are no longer available |

Repeat with one fewer remaining round. The extractor may still generate additional scrap without providing enough time to convert it into a useful contract result.

Use the existing action table to enumerate legal continuations from the chosen state. Keep the winning-history count separate from the number of distinct end states; multiple histories can reach the same state. Explain which alternatives would be worth presenting to a new player and which are merely legal. See [[Game Design/Advanced Systems and Economy Design/Upgrade Systems|investment horizons]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates|completion feasibility]].

## Playable exercise: Foundry Dispatch

```play-lab
foundry-dispatch
```

The scrap display includes income for the next uncompleted shift, while the written tables show completed-shift stock. The eighth-shift result contains no extra income. Choose one valid action, undo a shift to compare alternatives, or inspect continuation analysis. Disabled actions cannot commit. Select reduced income or the higher credit requirement to compare the existing variants. Reset returns to the original contract. The original spreadsheet and worked tables remain available.

The original contract has 19 contract-meeting final states reached by 2,004 histories. At 24 credits, 1 final states and 28 histories meet the requirement, including 0 histories with an installed extractor. These are counts of legal histories, not estimates of human success rates.
