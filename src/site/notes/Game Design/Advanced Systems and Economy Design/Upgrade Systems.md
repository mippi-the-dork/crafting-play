---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/upgrade-systems/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to making upgrade decisions meaningful over time.

The upgrade menu promises 10% more damage, but the enemies still take the same number of hits to kill. The next upgrade offers another 10%, and that one reduces an encounter by an entire attack cycle. Those upgrades are not equivalent in play, even if the displayed percentages match. [[Game Design/Combat Design/Combat Balancing and Tuning\|Combat tuning]] examines the breakpoints that can make a modest numerical change alter the actual encounter.

An upgrade changes an existing capability. Some are straight improvements. Others exchange one strength for another or open an alternative behavior.

## What does the investment buy?

| Upgrade | Example | Design consideration |
|---|---|---|
| Output | Workshop produces more parts | Future earnings may compound. |
| Efficiency | Tool uses less energy | Former resource constraints may disappear. |
| Capacity | Bag holds more items | Changes planning without necessarily increasing output. |
| Capability | Grapple reaches new surfaces | May open new routes or invalidate old obstacles. |
| Trade-off | Larger magazine with slower reload | Value changes with the situation. |

A benefit can have a measurable numerical effect without creating an interesting choice. If there is no reason not to buy an upgrade once it becomes available, it may be a progression step rather than a strategic choice.

## Calculate payback in the right units

In [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]], an extractor installation costs four scrap, four credits and one action. Starting the following round, it produces two extra scrap per round. Recovering the four scrap component takes two subsequent income phases. That's not the total payback. Credits and the lost action still matter, and surplus scrap isn't automatically useful.

An investment late in an eight-round scenario may not have enough time to produce the benefit. In a persistent game, an early investment may have a much larger effect than the same investment later.

## Watch the stacking rules

Suppose a base shield holds 100 energy. Two upgrades each add 20% of base capacity. For base capacity $B=100$ and two modifiers of $r=0.20$:

$$
\begin{aligned}
B(1+2r)&=140\\
B(1+r)^2&=144
\end{aligned}
$$

The first rule adds percentages of base capacity. The second multiplies the current capacity. If the game uses modifiers with different scopes, specify the order and rounding.

Check breakpoints. A cooldown that changes from 3.1 to 2.9 seconds may fit an extra action in a six-second encounter window depending on the actual activation timing. Measure that interaction instead of comparing raw percentages.

### Compare the upgrade's effect with the remaining opportunities

A fictional tool completes an interaction in ten seconds. An upgrade reduces that time to six seconds and requires twenty seconds to install. Assume installation occurs before the next interaction, all subsequent interactions are identical and there are no other costs.

| Remaining interactions | Without upgrade | With installation |
|---:|---:|---:|
| 3 | 30 s | 38 s |
| 5 | 50 s | 50 s |
| 8 | 80 s | 68 s |

The upgrade breaks even after five interactions and provides a net time saving after six. A player buying it shortly before the end may not recover the installation cost. That can be acceptable if the upgrade has another useful purpose or if the remaining horizon is deliberately uncertain.

Now suppose the interaction is limited by an eight-second recovery period that starts when the previous interaction completes. Both versions still save four seconds of interaction time per use, but their complete repeatable cycles are eighteen and fourteen seconds. If instead the recovery starts at interaction acceptance and imposes a minimum eight-second cycle, the upgraded tool cannot repeat every six seconds.

Specify what the numerical change actually modifies and how other rules constrain its benefit. Test the upgraded action in the complete loop rather than extrapolating from its isolated duration.

An upgrade preview can explain the immediate capability without promising a particular campaign-wide payback. The designer should model that payback using the activities the player is likely to encounter.

## Decide what commitment means

Can the player undo the upgrade? Can they move it between items? What happens when the underlying item is destroyed or replaced? A reversible purchase supports experimentation, while an irreversible investment needs particularly clear information.

Some games want the player to commit. Others want them to try builds freely. Be intentional about the cost of changing their mind.

## Exercise

Design three upgrades for a prototype. For each, write the intended behavioral effect, numerical change, cost and breakpoints. Compare an early purchase with a late one and test a player who never buys it. If an upgrade makes all other options irrelevant, investigate its effects rather than simply raising its price.

## Preserve the work that makes mastery meaningful

An upgrade can change the player's capability while keeping the original activity relevant. In Marsh Warden, a basic lure attracts a grazer from a limited distance. A new lure might last longer, emit a different sound or allow placement from further away.

| Upgrade | Decision that remains |
|---|---|
| Longer-lasting lure | Decide where its sustained effect is useful |
| Remote placement | Decide where to place it and when to activate it |
| Automatic creature solution | May remove identifying and planning the approach |

The third option could be appropriate for a late campaign where the player is meant to supervise numerous routine jobs instead of personally solving them. It is a poor fit if the same jobs are still supposed to deliver the experience of reading creatures.

Prototype an early snapshot with basic equipment and a later snapshot with upgrades. Use a representative late encounter, not simply the early encounter with stronger enemies. Does the additional capability open a different choice, or merely remove work?

It is reasonable for a veteran player to solve familiar problems quickly. Preserving mastery doesn't mean making every repeated task slow. Find the point where familiar work can be condensed and new work becomes interesting.

Test the late snapshot before producing dozens of upgrades. If all players gravitate to the automatic solution and miss the earlier field activity, the design may need a new progression direction rather than another tier of stronger devices.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Support more than one fantasy without losing the game\|Marsh Warden example]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates#Check the experience at progression milestones\|progression curves]].

## Interactive exercise: compare investment horizons

Assume the player can afford an upgrade now. It adds a constant income bonus each remaining turn, with no resale value or other effects. Compare the net earnings after accounting for its purchase price.

```play-lab
upgrade-payback
```

At a price of 30 and three extra credits per turn, the upgrade needs ten turns to break even. Try eight, ten and twelve remaining turns. The same upgrade changes value without changing its price. Consider what the player could buy instead; this model does not account for opportunity cost, risk or changing income.

## Playable exercise: Salvage Station

Start with six credits and five turns. Harvest earns two credits, or five with a rig. Buying a rig costs four; buying a permit costs three. Shipping costs two and requires a permit. Each action consumes one turn. Finish all five turns with at least one shipment and three credits. Mastery requires seven credits and at least one shipment.

```play-lab
salvage-station
```

Compare buying the rig early with spending on the permit first. Consider both the price and the turn consumed by each purchase. The model enumerates 26 winning action sequences, including 13 mastery sequences. Cash cannot become negative, and purchases cannot repeat. The fixture omits uncertainty, resale and changing prices to isolate opportunity cost.

### Competing contracts scenario

Select Competing contracts to manage stock as well as currency. Begin with five credits and six turns. Harvest adds two stock, or three with a rig costing four credits. The local contract consumes two stock and pays four credits, and must be completed by turn three. Export consumes four stock, requires a two-credit fee, and pays nine credits (net seven). Both contracts can be completed once. Finish six turns with nine credits and at least one contract; mastery requires both contracts and twelve credits. There are 20 winning and 14 mastery sequences. Compare committing to the early local deadline with investing in production for the later export. The rules deliberately distinguish cash affordability, inventory availability and action opportunity cost.

### Experiment with the design

Change the turn limit, rig price or required shipments. A longer horizon gives an early investment more opportunities to repay its cost. Increasing the shipment requirement consumes actions and currency that would otherwise be available for harvesting or investment. Three required shipments within three turns is impossible because the permit consumes an additional turn. Compare the remaining solutions before and after an investment. The end-of-run credit targets remain three for success and seven for mastery.

## Exercise: inspect when the investment repays its price

The payback tool graphs accumulated income and net income after the upgrade cost. At price 30, base income five and bonus three, eight turns produce 40 without the upgrade and 34 after its cost. At ten turns both yield 50. At eleven, the upgraded result is three credits higher.

Set the bonus to zero and leave the price positive. No finite payback exists. Set the price to zero as well: the cost is recovered immediately, even though there is no incremental income.

The model assumes the purchase is affordable initially and does not consume a turn. It measures net return, not cash affordability or the opportunity cost of another purchase. Compare these separately in a playable economy.

## Further reading

- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).
- Donella H. Meadows, [*Thinking in Systems: A Primer*](https://www.chelseagreen.com/product/thinking-in-systems/) (2008).

[[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|Diminishing returns]] and [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|bonus stacking]] help compare upgrade paths without accidentally introducing a second stacking rule.

## Compare payback when an upgrade replaces an action

A fictional workshop earns five credits per production turn. An upgrade costs 12 credits and increases income to nine per production turn. Installing it consumes one entire turn. Assume the purchase is affordable initially and there are no other expenses.

After n turns, skipping the upgrade yields 5n additional credits. Installing on the first turn yields 9(n - 1) - 12 net additional credits for n at least one. The difference is 4n - 21.

| Total turns available | No upgrade | Install first |
|---|---:|---:|
| 4 | 20 | 15 |
| 5 | 25 | 24 |
| 6 | 30 | 33 |

The first whole-turn horizon at which installation is ahead is six turns. Ignoring the installation turn would suggest a three-turn break-even because the price divided by the bonus is three.

The actual decision can also depend on a purchase deadline or mandatory shipment. An upgrade that is profitable eventually may prevent a required earlier action. Record installation time, affordability and remaining opportunities separately. See [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise|Foundry Dispatch]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates|gates]].
