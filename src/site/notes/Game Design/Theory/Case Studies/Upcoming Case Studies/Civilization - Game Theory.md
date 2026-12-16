---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/civilization-game-theory/","dg-note-properties":{}}
---

> **Status: Polished.** This study uses Sid Meier's Civilization VI (Firaxis Games, 2016) as its reference. Expansion rules and multiplayer settings should be specified before deeper analysis.

# Civilization

A Civilization match asks players to make decisions whose consequences might not become apparent for many turns. Settling a city, developing infrastructure, researching a technology or committing an army changes future opportunities. Other civilizations pursue their own goals while those decisions unfold. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/World of Warcraft - Game Theory\|World of Warcraft case study]] provides a different example of individual contributions and shared or competing interests over time.

Civilization VI includes several victory routes, diplomacy, city development and military competition. The original 2016 manual describes multiple victory paths. Gathering Storm adds a World Congress and diplomatic victory, as documented in the [publisher's expansion overview](https://newsroom.2k.com/games/sid-meiers-civilization-vi-gathering-storm) and [release announcement](https://newsroom.2k.com/news/sid-meiers-civilizationr-vi-gathering-storm-now-available). See [[Game Design/Genre Dissection/Game Genres/Strategy#4X\|4X strategy]].

## Opportunity cost and strategic interdependence

An opportunity cost is what you give up by taking one option rather than another. Producing a military unit might delay a building. A city placed for resource access may trade off against defensibility.

This is a planning problem in isolation. It becomes a game-theoretic problem when the value of a choice depends on another civilization's actions. Building defenses may be worthwhile if a neighbor is preparing an attack, but less useful against a neighbor who is investing in trade.

## Worked example: Arms race or development?

Two neighboring civilizations in a hypothetical two-turn model choose military preparation or economic development. The payoffs combine security and development, not actual Civilization VI statistics.

| A / B | Develop | Arm |
|---|---:|---:|
| Develop | (4, 4) | (0, 5) |
| Arm | (5, 0) | (2, 2) |

If the other develops, arming is better (5 versus 4). If the other arms, arming is also better (2 versus 0). Both arm is the only Nash equilibrium in this toy model. Yet both would prefer mutual development to mutual arming.

This is a possible representation of an arms race, not a claim that military production always dominates development in Civilization VI. Change the assumptions: trade opportunities, terrain, alliance rules and military maintenance may change the payoffs. See [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]].

## Repeated interactions and diplomacy

Neighbors may trade, negotiate or compete across many turns. Their actions can influence future expectations and the value of agreements. A trade can benefit both sides even if final victory remains exclusive. A mutually beneficial agreement is also not automatically binding in the formal game-theoretic sense.

A game with several competing civilizations is not inherently zero-sum just because one wins. Resource growth, trade and player-specific goals may give several participants more value than they could have acquired separately. See [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]] and [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]].

## Designing strategic incentives

| Variable | What to investigate |
|---|---|
| Information | Can players estimate opponent goals without perfect knowledge? |
| Commitment | Can an investment be changed or is the cost already sunk? |
| Defense | Can a weaker player protect a productive settlement? |
| Victory conditions | Do different goals interact meaningfully with the same world? |
| Diplomacy | Do agreements create useful choices and understandable consequences? |

Prototype two settlements with one limited shared resource and a choice between production and defense. Run a single turn and then a sequence of turns with communication. Ask whether players can predict the cost of each choice and whether the results change when an agreement has consequences. Don't infer actual AI decision algorithms from player-facing rules.

## Change what an agreement is worth

The earlier develop-or-arm model gives a player 5 for arming against a neighbor who develops. That makes arming attractive even when both sides would benefit more from mutual development.

In a fictional strategy prototype, introduce an enforceable treaty that costs a player two payoff units when they arm unilaterally. Leave the other outcomes unchanged.

| A / B | Develop | Arm |
|---|---:|---:|
| Develop | (4, 4) | (0, 3) |
| Arm | (3, 0) | (2, 2) |

Now mutual development and mutual arming are both Nash equilibria. If your neighbor develops, developing earns you 4 instead of 3. If your neighbor arms, arming earns you 2 instead of 0.

You haven't removed the incentive to protect yourself. You've changed the incentive to exploit a partner who honors the agreement. The result depends on reliable detection and enforcement, neither of which is guaranteed by a promise in chat.

Test the same setup with public treaties and with private promises. Watch whether players change their initial actions, whether misunderstandings cause escalation, and whether the cost of breaking a treaty leaves any interesting reason to do so. This is a useful variation on [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|cooperation and binding agreements]] and [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|social design practice exercise]].

## How much does the next turn matter?

Return to the original development-or-arming matrix. Assume the two civilizations interact indefinitely and both use a strategy that develops as long as neither has armed, then arms forever following any defection. This is a hypothetical repeated game with publicly observed choices and unchanged per-turn payoffs.

Let $\delta$ be the discount factor, between zero and one. A high value means future payoffs matter more. Developing every turn is worth:

$$V_C=\frac{4}{1-\delta}$$

Arming once against a developing neighbor earns 5 now, then 2 per future turn under the specified response:

$$V_D=5+\frac{2\delta}{1-\delta}$$

Remaining cooperative is at least as valuable when $\delta \geq 1/3$. At a discount factor of 0.5, cooperation is worth 8 and defection is worth 7. At 0.25, they are worth approximately 5.33 and 5.67 respectively.

The calculation assumes credible retaliation, no mistakes, a stationary payoff model and no known final turn. It doesn't predict diplomacy in Civilization VI, whose objectives and circumstances evolve.

### Test the value of preserving an agreement

In a prototype, compare a one-turn agreement, a three-turn agreement and an agreement with no announced end. Record the first unilateral military investment, the response and whether the parties resume cooperation after an accidental breach.

A harsh response can discourage defection but also make recovery from a misunderstanding difficult. Test a proportionate response alongside permanent retaliation. The model is a starting point for designing consequences, not an argument that every treaty should be enforced in the same way.

See [[Game Design/Theory/Repeated Games and Strategies|Repeated Games and Strategies]] for finite and repeated interactions.

## Test imperfect treaty enforcement

Return to the fictional treaty that subtracts two utility units from a player who arms unilaterally. Suppose the penalty is applied only when the breach is detected, with probability d. Assume no false reports, no additional future effects and risk-neutral expected payoff accounting.

Against a developing neighbor, developing yields 4. Arming yields an expected 5 - 2d. Developing is at least as valuable when d is at least 0.5.

| Detection probability | Expected payoff for unilateral arming | Payoff for developing |
|---:|---:|---:|
| 0% | 5 | 4 |
| 25% | 4.5 | 4 |
| 50% | 4 | 4 |
| 75% | 3.5 | 4 |
| 100% | 3 | 4 |

Mutual development becomes a Nash equilibrium at the threshold, but mutual arming remains an equilibrium under these assumptions because the treaty doesn't penalize mutual arming in this model. Exactly at the threshold, a player facing development is indifferent.

This is not a description of Civilization VI's treaty system. It shows why specifying a penalty without specifying how it is triggered leaves a strategic model incomplete.

Prototype the same agreement with reliable and imperfect detection. Communicate the rule, record intended actions and actual enforcement, and distinguish a deliberate violation from an ambiguous observation. If legitimate defensive preparation can trigger a penalty, add that possibility to the model rather than increasing severity blindly. See [[Game Design/Theory/Repeated Games and Strategies|repeated games]] and [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems|reputation systems]].

### References

Firaxis Games and 2K, [*Civilization VI Online Manual*](https://cdn.akamai.steamstatic.com/steam/apps/289070/manuals/CIV_VI_25TH_ONLINE_MANUAL_ENG.pdf) (2016), and [*Gathering Storm* expansion overview](https://newsroom.2k.com/games/sid-meiers-civilization-vi-gathering-storm) (2019). The [official Gathering Storm FAQ](https://support.civilization.com/hc/en-us/articles/37663317924883-Civilization-VI-Gathering-Storm-FAQ) provides additional context for Congress voting, ties and special sessions. These expansion rules are distinct from the fictional treaty penalty and repeated-game payoffs. Numerical payoffs are hypothetical.
