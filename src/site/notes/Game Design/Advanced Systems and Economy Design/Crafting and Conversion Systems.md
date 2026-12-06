---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/crafting-and-conversion-systems/","dg-note-properties":{}}
---

> **Status: Under Review.** Working notes on crafting, recipe graphs and production constraints.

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

- Insufficient inputs.
- Full output inventory.
- Duplicate craft request.
- Cancelled jobs and partial completion.
- Changing recipe definitions while a job is active.
- Converting items back into ingredients.

For a reversible chain, account for all costs and outputs. A deliberate productivity loop must still have its intended limits. See [[Game Design/Advanced Systems and Economy Design/Currencies Prices and Exchange\|exchange graphs]] and [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|resilience]].

## Exercise

Design a two-stage recipe chain with one ingredient also used for repairs. Run through three different starting inventories. Can players recover after spending all of that ingredient? Replace one input with a substitute and trace which choices this opens.

## Further reading

- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).
