---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/civilization-game-theory/","dg-note-properties":{}}
---

> **Status: Under Review.** First draft. This study uses Sid Meier's Civilization VI (Firaxis Games, 2016) as its reference. Expansion rules and multiplayer settings should be specified before deeper analysis.

# Civilization

A Civilization match asks players to make decisions whose consequences might not become apparent for many turns. Settling a city, developing infrastructure, researching a technology or committing an army changes future opportunities. Other civilizations pursue their own goals while those decisions unfold. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/World of Warcraft - Game Theory\|World of Warcraft case study]] provides a different example of individual contributions and shared or competing interests over time.

Civilization VI includes several victory routes, diplomacy, city development and military competition. The original 2016 manual and the Gathering Storm expansion manual (2019) describe different rules, including the expansion's diplomatic victory structure. See [[Game Design/Genre Dissection/Game Genres/Strategy#4X\|4X strategy]].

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

### References

Firaxis Games and 2K, *Civilization VI Online Manual* (2016), and *Civilization VI: Gathering Storm Manual* (2019). Numerical payoffs are hypothetical.
