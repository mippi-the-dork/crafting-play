---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/crafting-and-conversion-systems/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on crafting, recipe graphs and production constraints.

A player gathers five ingredients, presses a button, gets a slightly better sword and throws away their old one. If every recipe works like that, ask whether gathering and conversion actually create decisions or just make a shop take longer.

Crafting turns existing resources into something new. It can be a single conversion, a chain of transformations or a production system with tools, locations, workers and time requirements.

## Define the recipe contract

| Field | Example |
|---|---|
| Inputs | Four scrap |
| Outputs | One repair kit |
| Requirements | Access to a workshop |
| Action cost | One production action |
| Failure behavior | No inputs removed if requirements aren't met |
| Delivery | Kit added to available storage |
| Repeatability | Repeatable while conditions hold |

In [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]], four scrap becomes one kit. The player can keep it to satisfy a contract or ship it for credits in a separate action. That second step makes the recipe part of an economic decision rather than an isolated transaction.

## Map the chain

```text
Raw material -> refined component -> assembled item
       Tool access + action time at each applicable step
```

If a component needs two ore and an item needs three components, it takes six ore to make one item under those rules. If one processing action makes two components from three ore, a player making one item from no components needs two batches, consuming six ore and leaving one component. Unit and batch size change the answer.

Shared ingredients create competing demand. A furnace that can process either metal or glass encourages planning if both outputs matter and its throughput is limited.

## Make complexity earn its place

A recipe with eight ingredients may imply that the designer wants players to explore widely. It may instead send them across the map for an item they don't care about. Fewer ingredients with several meaningful applications can support deeper decisions than many ingredients with one recipe each.

Use discovery, stations, recipe unlocking or substitutions when they serve an intended experience. A recipe book should establish what the player knows and what information is still being discovered. Avoid making already-known recipes depend on out-of-game research.

## Test production edges

- [ ] Try crafting with insufficient inputs.
- [ ] Fill output inventory and attempt another craft.
- [ ] Send a duplicate craft request.
- [ ] Cancel jobs before and after partial completion.
- [ ] Change recipe definitions while a job is active.
- [ ] Convert items back into ingredients.

For a reversible chain, account for all costs and outputs. A deliberate productivity loop must still have its intended limits. See [[Game Design/Advanced Systems and Economy Design/Currencies Prices and Exchange\|exchange graphs]] and [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|resilience]].

## Exercise

Design a two-stage recipe chain with one ingredient also used for repairs. Run through three different starting inventories. Can players recover after spending all of that ingredient? Replace one input with a substitute and trace which choices this opens.

## Calculate a crafting chain in whole batches

A fictional workshop uses the following recipes. All quantities are whole items, and a recipe either commits in full or doesn't commit at all.

| Recipe | Inputs | Outputs |
| --- | --- | --- |
| Smelt | 3 ore | 2 plates, 1 slag |
| Assemble | 3 plates, 1 fiber | 1 housing |
| Dismantle | 1 housing | 2 plates |
| Reclaim | 2 plates | 2 ore |

The player starts with 10 ore and 1 fiber, with no plates or slag. Slag storage holds at most 2 items. Other output storage is sufficient.

```mermaid
flowchart TD
A["6 ore"] --> B["Smelt twice"]
    B --> C["4 plates, 2 slag"]
    C -->|3 plates + 1 fiber| D["Assemble"]
    D --> E["1 housing"]
```

This follows the two successful smelting batches and one assembly. Four ore and one plate remain unused. Slag reaches its storage limit.

| Inventory | Start | Smelt twice | Assemble once |
| --- | ---: | ---: | ---: |
| Ore | 10 | 4 | 4 |
| Plates | 0 | 4 | 1 |
| Fiber | 1 | 1 | 0 |
| Slag | 0 | 2 | 2 |
| Housing | 0 | 0 | 1 |

The assembly needs three plates, so two smelting batches are required. The unused plate remains in inventory. A third smelting batch would have sufficient ore, but would exceed slag capacity. Reject the entire batch under these rules, rather than consume ore and discard its byproduct without telling the player.

Dismantling doesn't restore the original fiber or all three plates. Reclaiming two plates yields two ore, less than the three ore required to smelt them. These particular reversals lose material, but that alone doesn't prove that the entire economy is free of profitable loops. A valuable slag output or an external sale price could change the result.

### Recipe review worksheet

```
Recipe:
Integer input/output quantities:
Batch size and maximum count:
Output capacity and byproducts:
Failure/refund behavior:
Reverse or salvage recipe:
Other recipes reachable from outputs:
Repeatable cycle with net gain:
```

Test with exactly enough input, one unit short, full output storage and repeated requests. If a recipe consumes a unique ingredient, also test interruption before commitment. Inspect the complete inventory state, not just the expected crafted item.

Use [[Game Design/Advanced Systems and Economy Design/Currencies Prices and Exchange\|currency exchange]] to assess conversions that return value through another resource.

## Further reading

- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).
