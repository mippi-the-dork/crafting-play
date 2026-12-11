---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/balancing-and-tuning-mechanics/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter about parameter changes and the tests needed to support them.

Tuning is the work of changing a system's parameters to produce the behavior you're looking for. Balance is the relationship between those systems, options and outcomes relative to the game's goals. Increasing a weapon's damage is tuning. Establishing whether that weapon has a useful role without crowding out the other weapons is a balance question. [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Controlled iteration]] helps you determine which parameter changes actually contributed to an observed effect. [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|Economy balance]] goes deeper into long-term stocks, purchasing power and differences between player groups. [[Game Design/Combat Design/Combat Balancing and Tuning\|Combat balancing]] compares action performance during short openings as well as over longer engagements.

Balance doesn't mean everything has the same value. It means the relationships support the experience you're trying to build.

## Establish the goal before changing numbers

A slow weapon can be balanced against a fast weapon without dealing equal damage per shot. The slow weapon might reward timing and positioning. The fast weapon might help against moving enemies. If their roles are distinct, you'll need more than one metric to compare them.

| Goal | Possible measurement | What it misses |
|---|---|---|
| Two tools are useful in different situations | Usage by encounter type | Whether players actually understand their roles |
| An enemy is threatening but readable | Hit rate and reaction timing | Whether its threat supports the intended emotion |
| Resource choices stay relevant | Reserves and spending by mission phase | Whether players enjoy making those choices |
| New players learn a mechanic | Independent completion rate | Whether success came from understanding or luck |

Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|success metrics]] to establish what you want to learn. A metric should help identify the problem rather than become the design goal by default.

## Do some math first

Consider a weapon that deals 10 damage per shot, fires three shots per second and has a six-shot magazine. For a simplified timing model, define a full firing phase as two seconds and a reload as two seconds. Ignore misses, travel time and interruptions.

```text
Damage per magazine = 6 × 10 = 60
Firing-phase damage rate = 60 / 2 = 30 per second
Sustained damage rate = 60 / (2 + 2) = 15 per second
```

A second weapon might deal 20 damage per second continuously without reloading. Which is better? In the simplified two-second firing phase, the first weapon deals 60 damage versus 40 for the second. After the following two-second reload, the first still has 60 damage while the second has dealt 80. These phase-boundary totals do not establish damage at arbitrary sub-second times. Actual shot timing, reload interruption, enemy health and the length of safe firing windows all matter.

The simplified model treats the magazine as a two-second firing phase. If the implementation fires the first shot immediately or starts the reload at a different point, measure the real cycle rather than treating this calculation as exact.

## Test across situations

A parameter is rarely isolated. Increasing damage can reduce the number of attacks an enemy performs before dying, which changes how often the player must defend, how much healing they need and how quickly they earn rewards. A change made for combat can become a change to the economy.

Use [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|a dependency map]] to trace the effects. Test changes near thresholds. If enemy health is 100, a weapon dealing 24 damage takes five successful hits, while one dealing 25 takes four. That one-point increase matters at this threshold far more than its percentage change suggests.

| Test | What you're investigating |
|---|---|
| Very low and very high values | Sensitivity and accidental breakpoints |
| Typical players | Performance in common situations |
| Highly skilled players | Exploitable combinations and mastery |
| New or less skilled players | Access to learning and recovery |
| Mixed encounters | How options perform outside their ideal context |

## Make changes you can learn from

1. Save the current baseline and record the design question.
2. Predict how a change will affect specific behavior.
3. Change one parameter or a clearly identified group of related parameters.
4. Test the same situations with the revised version.
5. Record whether the predictions held and what else changed.

Single-variable experiments improve interpretability, but some mechanics depend on interactions between values. If jump height changes, you may need to adjust gravity and air control together. Document the group and the reason rather than pretending each variable is independent.

Avoid treating small playtest samples as proof that a number works for the entire audience. Combine observed behavior, individual feedback and repeatable measurements. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check]] to identify the largest design problem before making another pass.

## Exercise: compare two balance proposals

Open [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Signal Station]]. Compare changing the exposed cache's energy cost against reducing its reward. Each change affects a different resource relationship. Predict which viable routes disappear, which remain and which become attractive. Enumerate the routes or simulate them, then ask players why they prefer one. The preferred option may depend on whether they care about collecting surplus salvage or escaping with more energy.

## Compare breakpoints, not just percentage changes

If a target has 30 integrity, a hit of 7 damage requires five hits. Raising the hit to 8 reduces that to four. Raising it again to 9 still requires four. The long-run damage rate can change without affecting the number of action opportunities needed for this particular target.

| Damage per hit | Hits to remove 30 integrity |
|---:|---:|
| 6 | 5 |
| 7 | 5 |
| 8 | 4 |
| 9 | 4 |
| 10 | 3 |

```mermaid
xychart-beta
    title "Damage breakpoints"
    x-axis "Damage per hit" [6, 7, 8, 9, 10]
    y-axis "Hits" 0 --> 6
    bar [5, 5, 4, 4, 3]
```

Test different target integrity values and protection rules before concluding that one breakpoint is the right tuning target. A weapon may feel stronger because it removes an entire threat exposure, not because each number appears much larger. See [[Game Design/Combat Design/Combat Balancing and Tuning\|Combat Balancing and Tuning]] and [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameters Units and Tuning Ranges]].

## Compare the effects of two tuning proposals

Use the [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise#Setup and rules|Signal Station baseline]]. Compare the three cases below independently rather than applying both changes at once.

| Rule set | Ordered winning sequences |
|---|---:|
| Original | 10 |
| B costs 4 energy instead of 3 | 6 |
| B grants 1 salvage instead of 3 | 2 |

Increasing B's cost makes recharge necessary for every winning sequence that includes B. Recharging before collecting any cache wastes the recovery because energy is already at maximum. The four remaining winning orders that use B have recharge after at least one cache and before Exit.

Reducing its reward to one means B with C no longer reaches six salvage. A with C is still viable, and collecting all three cannot leave enough time for Exit. Those two orders of A and C are the only winning sequences.

These counts describe the legal paper model, not how often a player chooses each route. The cost change retains a choice between cache pairs. The reward change removes it. Which serves your design goal? Use the [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise#Run a tuning experiment|tuning experiment]] to test the routes before asking players about their decisions.


## Compare effectiveness across the actual opportunity distribution

Two fictional weapons have different damage depending on the target's distance. Weapon A deals 30 damage in the near band and 10 in the far band. Weapon B deals 20 in both bands.

| Near-band share of opportunities | Expected A damage | Expected B damage |
|---:|---:|---:|
| 20% | 14 | 20 |
| 50% | 20 | 20 |
| 80% | 26 | 20 |

The weapons have equal expected damage when near and far opportunities are equally common. That doesn't establish equal effectiveness in the actual game.

A level with mostly distant engagements favors B under this simple model. A close-quarters encounter favors A. Players might also deliberately alter their positioning based on their weapon, so the opportunity distribution is not necessarily independent of their choice.

Before tuning damage, inspect the environments, enemy behavior and movement options that create those opportunities. A weapon might perform poorly because its intended range is rarely available rather than because its numbers are too low.

Use representative scenarios instead of averaging all theoretical situations equally. Keep the assumptions visible: the example uses damage per opportunity and ignores fire rate, accuracy, target health and other effects.

> [!TIP] Check behavior after a tuning change
> Increasing close-range damage may encourage players to move closer, changing the distribution that informed the original calculation.

See [[Game Design/Combat Design/Combat Balancing and Tuning|combat tuning]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]].

For difficulty-specific tuning contracts and adaptive policies, see [[Game Design/Core Mechanics and Systems Design/Difficulty Settings and Adaptive Challenge|Difficulty Settings and Adaptive Challenge]].

## Further reading

- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- Joris Dormans, [*Simulating Mechanics to Study Emergence in Games*](https://research.hva.nl/en/publications/simulating-mechanics-to-study-emergence-in-games/) (2011).

For a movement-specific comparison, use [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|acceleration and braking]] and [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement tuning]].

Use [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|balance models]], [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|units and ratios]] and [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|graphs of functions]] to inspect changes before putting them into a prototype.