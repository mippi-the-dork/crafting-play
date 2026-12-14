---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/inventory-and-itemization/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to designing items, storage and equipment decisions.

A player opens a reward chest, receives a sword, opens their inventory, compares 14 stats and discovers the sword is worse than what they already own. That entire interruption may have produced no meaningful decision. [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information architecture]] and [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Equipment Bench]] apply those decisions to an equipment screen.

Itemization is the design of the items that exist in the game, how they differ, how players obtain them and what they can do with them. Inventory design determines what players can carry, access, equip, move or discard.

## Give items clear roles

| Role | Example | What the designer needs to specify |
|---|---|---|
| Consumable | Healing kit | Effect, quantity, usage conditions. |
| Equipment | Shield | Slot, behavior, compatibility, trade-offs. |
| Material | Scrap | Recipe inputs, acquisition and stack rules. |
| Key item | Access card | Unlocks, ownership, whether it can be lost. |
| Collection | Trophy | Display, completion or other intended use. |

An item can serve several roles. If a material is also equipped or used as fuel, those interactions need explicit rules.

## Pick capacity rules that fit the decisions

A slot inventory limits the number of items or stacks. A weight limit penalizes heavier items. A grid can make shape and packing part of the experience. An unrestricted inventory avoids much of the management work, but may remove preparation decisions.

Suppose a six-slot inventory allows a tool in one slot and consumable stacks of up to five. Two tools and three full stacks take five slots. If the player finds six more consumables of a new type, only five fit unless they free another slot. Define whether the remaining unit is left in the world, returned to the source or refused as part of an all-or-nothing pickup.

Don't make the player lose something silently.

## Make comparisons about play

A weapon that reloads quickly and one that hits harder can support different situations. Rarity can communicate distribution, but it doesn't automatically tell us which weapon is better for this player. [[Game Design/Combat Design/Weapons and Ability Design\|Weapons and ability design]] focuses on how equipment changes player actions rather than merely its inventory attributes.

Show the effects that matter to a choice. If comparing armor, explain which attacks it protects against, whether movement changes and what the player gives up by replacing the existing item. See [[Game Design/Advanced Systems and Economy Design/Character Builds and Specialization\|build design]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]].

### Distinguish item count from usable capacity

A fictional inventory has four slots and allows stacks of up to five identical consumables. It currently contains two stacks of the same material, with three and four units, plus two different tools occupying one slot each. All four slots are occupied.

If the stacking policy permits consolidation, the seven material units can be represented as stacks of five and two. That still requires two slots. No new tool can fit, but another three units of that material can fit across the existing stacks.

| Incoming item | Quantity | Fits without removing an item? |
|---|---:|---|
| Existing material | 3 | Yes |
| Existing material | 4 | No, if full quantity required |
| New tool | 1 | No |

The answer depends on the item identity and stacking rules, not simply the number of empty slots. If partial pickup is supported, the four-unit request may accept three and leave one at its source. If pickup is atomic, reject it in full.

Specify which properties prevent stacking. Two items may share an appearance but differ in durability, ownership or quest restrictions. Merging them could discard a gameplay fact that matters later.

Test pickup, transfer and crafting output with partially filled stacks. Include an item that cannot merge despite a similar presentation. A capacity indicator should communicate the actual limitation at the relevant decision rather than treating every full-looking inventory as unable to receive anything.

## Design the whole item lifecycle

Acquisition, storage, equip, use, repair, upgrade, trade, discard and recovery are separate operations. Decide which are allowed. Define ownership for multiplayer, handling for full storage and whether equipment can be destroyed while assigned to an active loadout.

Make item data reusable so the item designer isn't rebuilding pickup logic for every asset. Engineering owns transaction integrity and persistence, while design specifies the intended results. See [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|economy resilience]].

## Exercise

Build an eight-item inventory on paper with two equipment slots and four storage slots. Give the player two encounters that favor different preparations. Observe whether the item limit makes planning interesting or just adds sorting work. Try reducing the item count before adding another sorting feature.

## Exercise: test capacity during a swap

A player has four occupied storage slots and one equipped sword. A replacement sword is in storage. Equipping it should exchange the two items, not require an additional empty slot.

Write the before and after ownership records. Then try the same request with a reward sword that is not yet owned. The second operation needs a destination for the old sword; the first can reuse the slot vacated by the replacement.

Test a rejected exchange as well as a successful one. A rejected request should leave both items in their original locations. Avoid implementing the exchange as two independently committed transfers if an intermediate failure could lose or duplicate an item.

## Further reading

- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).

Represent shared item definitions separately from owned instances with [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|data-driven definitions]] and preserve [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|stable IDs]] through renames.

## Measure effective capacity with the actual item distribution

A player has four empty storage slots and a stack limit of five units per material. Different materials cannot share a slot. Compare three inventories containing exactly ten units.

| Material distribution | Slots occupied | Empty slots |
|---|---:|---:|
| Ten ore | 2 | 2 |
| Four ore, three fiber, three resin | 3 | 1 |
| Six ore, two fiber, two resin | 4 | 0 |

The third inventory still has room for four ore, three fiber and three resin within existing stacks, but cannot accept a new material type without freeing a slot. Ten units of stock therefore do not imply the same capacity for every reward.

Test an incoming reward containing two material types. Specify whether the entire reward must fit or whether partial acceptance is permitted. A player needs to understand what will be received and what remains unclaimed.

If inventory management is intended to create expedition planning, inspect whether these restrictions produce useful decisions rather than repetitive sorting. See [[Game Design/Advanced Systems and Economy Design/Crafting and Conversion Systems|byproduct capacity]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|state communication]].
