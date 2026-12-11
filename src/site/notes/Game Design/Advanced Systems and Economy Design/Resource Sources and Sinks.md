---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/resource-sources-and-sinks/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working reference for accounting for resource creation, movement and removal.

You add repair costs to a multiplayer game to reduce the amount of gold in circulation. The person receiving the repair payment is another player. Gold moved from one account to another. It didn't leave the economy.

A source, sometimes called a faucet, creates a resource inside the boundary you're modeling. A sink removes it. A transfer changes ownership or location, and a conversion consumes one resource to produce another. See [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|stocks and flows]] for the underlying model.

## Classify the event

| Event | Effect on shared gold supply |
|---|---|
| System grants a quest reward of 40 gold | +40 |
| Player pays an NPC vendor 15 gold, payment removed | -15 |
| Player pays another player 20 gold | 0 |
| Market takes a 2 gold fee that is destroyed | -2 |
| Player moves 50 gold to their own bank | 0 |

If the vendor has an actual stock of money that is included in the model, the vendor payment is a transfer instead. Write down that assumption before drawing conclusions.

A resource balance changes when the game grants or spends it. Transfers between inventories aren't automatically sources or sinks for the whole economy.

```mermaid
flowchart TD
    S["Source:<br/>mission reward"] --> B["Player balance"]
    B --> K["Sink: consumed<br/>repair cost"]
    B --> O["Transfer to<br/>another player"]
    O --> P["Other player balance"]
```

## Use a ledger

Start with 100 total gold across all players. A quest creates 40. A vendor removes 15, and a trade fee removes 2. The new shared total is 123.

```text
Ending total = starting total + creation - removal
123 = 100 + 40 - 15 - 2
```

Transfers cancel when summing all included accounts. A conversion can be a sink for one currency and a source for another resource. Keep units separate. You cannot add 40 gold and three swords to report 43 resources.

## Make sources worth earning

A source affects where players spend their time. If a repetitive activity consistently offers both greater reward and lower risk than alternatives, expect some players to choose it even if they'd rather do something else.

A comparison needs a definition of time, success and failure. A 30 gold quest that takes three minutes returns 10 gold per minute in that successful run. A five-minute activity paying 60 returns 12 per minute. Neither figure includes travel or unsuccessful attempts.

### Separate gross spending from net removal

A fictional shared economy begins with 100 tokens across two players. Player A has 70 and player B has 30. A purchases a crafted item from B for 20 tokens, with a transaction fee of two tokens deducted from the amount B receives. The item changes ownership, A ends with 50 tokens and B ends with 48.

The total supply is now 98, not 80. Eighteen tokens were transferred and two were removed.

| Ledger entry | A | B | Shared supply change |
|---|---:|---:|---:|
| Purchase payment | -20 | +18 | -2 |
| Quest grant to A | +10 | 0 | +10 |
| Final balance | 60 | 48 | +8 overall |

The final supply is 108. A report that labels the entire purchase price as a sink would overstate removal and obscure the actual rate of creation.

Choose the accounting boundary before classifying a transaction. A payment to another player is an expense from the buyer's perspective, but it is a transfer within the shared population. A payment to an NPC outside that boundary may remove currency, depending on the rules.

Test a refund as a separate transaction. If the two-token fee is retained, the refund cannot restore both accounts to their original balances without some additional source. Document the intended fee policy and reconcile the resulting ledger.

## Make sinks serve the game

| Sink | Possible purpose | Risk |
|---|---|---|
| Consumable use | Cost of taking an action | Players avoid the action entirely. |
| Repairs | Link damage and economic expense | Struggling players may lose access to recovery. |
| Cosmetic purchase | Expression and collection | Unwanted items won't be bought. |
| Permanent investment | Choice between current and future capability | Early advantages may compound. |
| Market fee | Remove currency when trading | Trading may move elsewhere or stop. |

A sink can be optional and still useful. If players want what it provides, it can remove a surplus without turning progress into a bill. Measure actual spending, not just the listed price.

## Exercise

List every gold source and sink in one small daily loop. For three player profiles, record starting balance, earnings, costs and ending balance for five sessions. If the surplus climbs, investigate whether it weakens a desired decision before proposing another sink. See [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|economy balance]].

When a balance belongs to a group, access and authority affect the resource rules. See [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]] and [[Game Design/Social and Community Systems Design/Guilds and Persistent Communities\|Guilds and Persistent Communities]].

## Interactive exercise: compare storage and transaction order

This model begins with an empty store. Every round generates a fixed amount and attempts a fixed spend. Production exceeding capacity is lost. Spending is partial if there is insufficient stock. Compare earning before spending with spending before earning.

```play-lab
resource-capacity
```

Set capacity to five, income to eight, spending to six and rounds to one. Earning first loses three units to overflow, spends five and leaves zero. Spending first leaves six units of unmet demand, then loses three units of incoming production to overflow and ends with five.

The same input rates produce different outcomes because the storage constraint is evaluated at a different point. Track overflow and unmet spending separately. Check the ledger: total produced equals final stock plus total overflow plus actual spending. This example has no other sources, sinks or transfers.

## Further reading

- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).

[[Game Design/World Design and Environmental Systems/Environmental Hazards and Conditions\|Environmental conditions]] can change access to resources, so test availability across world states.

## Exercise: reconcile the ledger over several rounds

In the storage model, set capacity five, income eight, desired spending six and rounds two. Starting stock is zero.

| Policy | Actual spending | Overflow | Unmet spending | Final stock |
|---|---:|---:|---:|---:|
| Earn first | 10 | 6 | 2 | 0 |
| Spend first | 5 | 6 | 7 | 5 |

Both policies produce sixteen units. Verify that actual spending plus overflow plus final stock equals sixteen in each case. Unmet spending is not a sink because those units were never removed.

Try raising capacity to eight. Predict which losses remain before adjusting the slider. Spending before earning still cannot meet the first request, even though the larger container can hold the incoming stock.

Use this distinction when diagnosing a storage upgrade: more capacity addresses overflow, but does not automatically address the time at which a resource is needed.
