---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/world-of-warcraft-game-theory/","dg-note-properties":{}}
---

> **Status: Polished.** This case study examines World of Warcraft as a persistent multiplayer RPG, using general dungeon, raid, guild and trade concepts. Historical examples refer to retail Dragonflight at launch and The War Within Season 1. The numerical encounter and trade models are fictional.

# World of Warcraft

World of Warcraft (Blizzard Entertainment, 2004) combines character development with a persistent multiplayer service. Players can participate in individual activities, coordinated group encounters, competitive modes, social communities and trade. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/League of Legends - Game Theory\|League of Legends case study]] looks at the same broad question of team and individual incentives in a bounded competitive match instead. See [[Game Design/Multiplayer Design/Multiplayer Progression\|multiplayer progression]] for how persistent character development can affect group play.

Blizzard's official [*Getting Started on your Free Trial*](https://worldofwarcraft.blizzard.com/en-us/start) guide provides context for dungeons, raids, guilds and the Auction House. These features do not establish one common strategy across every version of the game. See [[Game Design/Genre Dissection/Game Genres/Massively Multiplayer Online#MMORPG\|MMORPG]].

## Where game theory applies

In an ordinary group encounter, players depend on one another. As one specific reference, Blizzard’s [The War Within Season 1 overview](https://worldofwarcraft.blizzard.com/en-us/news/24137817) describes Nerub-ar Palace as an eight-boss raid with Raid Finder, Normal, Heroic, Mythic and Story Mode. The entry requirements and release schedule differ across those modes. Compare a Normal raid group with other Normal groups before attributing a difference in success to player incentives. Do not extrapolate the following model to Mythic or assume identical group sizes, mechanics or rewards. Damage, threat management, healing and encounter mechanics require different contributions. A person who pursues an individual goal without accounting for the group's needs may make the encounter harder.

A guild gives some players reasons to cooperate again in the future. Reputation, relationships and collective planning may change the cost of a short-term decision. Entry requirements and reward systems can also make some forms of participation more valuable than others.

## Worked example: Contribute or pursue an individual goal?

Consider two players whose group needs both to perform a shared mechanic. Each could instead continue a fictional personal scoring action. The following invented payoffs account for both contribution and personal reward.

| A / B | Handle mechanic | Personal action |
|---|---:|---:|
| Handle mechanic | (4, 4) | (1, 5) |
| Personal action | (5, 1) | (0, 0) |

If B handles the mechanic, A prefers the personal action (5 rather than 4). If B takes the personal action, A prefers handling the mechanic (1 rather than 0). The incentives are symmetric. Two pure-strategy equilibria exist: one handles the mechanic while the other takes the personal action.

This exposes a mismatch between the modeled requirement for two contributions and the players' local rewards. One possible design response is to reward visible mechanical contribution or reduce the personal cost of handling the mechanic. Test whether that actually changes behavior. This is not a description of an actual raid encounter.

## Trade, specialization and trust

Professions, resource acquisition and trade can allow players to specialize and exchange goods. Blizzard’s [Dragonflight profession overview](https://worldofwarcraft.blizzard.com/en-us/news/23876529/dragonflight-making-it-with-professions) describes public, guild and personal crafting orders at launch. A customer could offer a commission and a crafter could fulfill the order. Specialization and recipe difficulty influenced crafted quality. Those rules create decisions about which orders to accept and where to invest skill. Later patches changed details, so this example refers to the launch design rather than every version of the service. A buyer and seller may both value an exchange, so it needn't be zero-sum. The Auction House is a particular exchange mechanism, not proof of market equilibrium.

Blizzard's [Dragonflight professions preview](https://worldofwarcraft.blizzard.com/en-us/news/23827585/dragonflight-preview-an-eye-on-professions) provides historical context for expected crafting quality and order fulfillment. Read it alongside the launch-era profession overview rather than treating preview rules as universally applicable. The [September 10, 2024 season announcement](https://worldofwarcraft.blizzard.com/en-us/news/24137817) documents the staggered raid difficulty and wing schedule; it does not establish identical encounter mechanics across difficulties.

Repeated interactions can build expectations and confidence, but guild membership does not guarantee cooperation. Reward distribution, attendance and conflict resolution can affect who wants to participate. See [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]] and [[Game Design/Theory/Case Studies/Minecraft - Game Theory\|Minecraft - Game Theory]] for a different persistent multiplayer example.

## Design exercise

Prototype a short group encounter with two different roles, a shared threat and one task that costs individual output. Run it with no personal score, then display a personal score that omits task contribution. Compare behavior without assuming that every player values the same reward.

| Question | Evidence |
|---|---|
| Are role responsibilities clear? | Ability to identify who needs to respond |
| Does the reward system support team goals? | Frequency of shared task completion and individual score |
| Can newcomers contribute? | Participation and success by experience |
| Is recovery possible? | Response after a missed mechanic or absent teammate |

See [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]]. Group formation, moderation and accessible communication deserve attention alongside encounter balance.

## Make the individual incentive support the encounter

In the earlier fictional Handle-or-Personal example, personal output can produce the higher individual payoff when a teammate handles the mechanic. The numbers are individual rewards or preferences, not a measure of whether the whole group survives.

Suppose you tune the prototype so ignoring the mechanic when your teammate handles it earns 3 rather than 5. Keep everything else unchanged.

| A / B | Handle | Personal |
|---|---:|---:|
| Handle | (4, 4) | (1, 3) |
| Personal | (3, 1) | (0, 0) |

Handling is now the strictly dominant choice. It pays more regardless of what the other player does. Both handling is the only Nash equilibrium in this simplified model.

That's a useful diagnostic, but it doesn't mean every encounter should force the same action from everyone. If there's no meaningful judgment about when to interrupt damage output and when to handle a task, you've simply created another mandatory step.

Test how the mechanic is communicated to each role, whether the assigned player can respond, and whether the rest of the group can recover from a mistake. Record encounter success separately from individual performance. You want to know whether the system rewards useful participation, rather than just the easiest contribution to count.

See [[Game Design/Combat Design/Combat Design Practice Exercise\|combat design practice exercise]] and [[Game Design/Social and Community Systems Design/Social Design Fundamentals\|social design fundamentals]].

## Decide whether a role needs redundancy

Imagine a fictional group encounter with two simultaneous jobs: intercept an incoming threat and activate a console. Each assigned player completes their job with 90% probability, independently in this simple model. Both jobs must succeed.

$$P(\text{both})=0.9^2=0.81$$

Now give the console operator a backup teammate who can attempt the console if the first player fails. Assume the fallback has an independent 90% success probability, enough time to act and no additional effect on the intercept.

$$P(\text{console})=1-(0.1)^2=0.99$$

The encounter success chance becomes $0.9(0.99)=0.891$, or 89.1%, compared with 81%. The improvement is 8.1 percentage points, not a guarantee that more players will improve every encounter. If both players misunderstand the same cue, their failures may be correlated. If the backup must abandon the intercept, the model no longer applies.

### Test useful recovery rather than mandatory redundancy

In your prototype, let one role miss its response. Give the group a readable recovery opportunity, then check whether another participant can act in time without leaving their own responsibility unfulfilled. Test with unfamiliar players as well as an experienced party.

| Condition | Measure |
|---|---|
| Both roles succeed | Clear responsibility and completion |
| Console operator fails | Backup opportunity and response |
| Shared cue misunderstood | Whether the group can diagnose the problem |
| Backup unavailable | Whether recovery is still possible |

Use [[Game Design/Combat Design/Combat Encounter Pacing|combat encounter pacing]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] to record the results. A contribution that prevents failure can be as important as direct damage.

## Why a crafter might decline an order

Suppose a fictional crafting order offers a commission of 40 gold. The crafter has to supply materials worth 15 gold and forgoes another job worth 20 gold in net earnings. Ignore fees in this model.

$$
\text{Net earnings}=40-15=25
$$

The order gives an additional 5 gold relative to the other job. If the customer offers 30 instead, net earnings drop to 15 and the other job becomes preferable. The break-even commission is 35 gold under these assumptions.

The customer may value a specific quality, a predictable delivery time or working with a guildmate. The crafter may value skill progression or a future relationship. Those additional benefits can change the reservation price. This is a model of competing opportunities, not an estimate of live Auction House prices.

For your economy prototype, write down who supplies each material, the fee, the commission, the resulting item quality and what happens if nobody accepts the order. Test public and restricted orders separately. See [[Game Design/Advanced Systems and Economy Design/Crafting and Conversion Systems|Crafting and Conversion Systems]] and [[Game Design/Advanced Systems and Economy Design/Currencies Prices and Exchange|Currencies Prices and Exchange]].

## A backup cannot resolve every shared cause of failure

Return to the fictional encounter with an intercept and a console. Instead of assuming independent console failures, suppose 5% of attempts contain a shared cue problem that prevents both console operators from succeeding. In the remaining 95%, each operator independently succeeds with probability 0.90. The intercept succeeds independently with probability 0.90 in all attempts.

| Console arrangement | Console success | Encounter success |
|---|---:|---:|
| One operator | 85.5% | 76.95% |
| Operator and backup | 94.05% | 84.645% |

The backup improves encounter success by 7.695 percentage points, but cannot recover the shared cue failure. With arbitrarily many independent backups in the usable-cue condition, console success would approach 95%, and encounter success would approach 85.5%.

If the shared cue problem is removed while keeping one operator, encounter success becomes 81%. Fixing communication and providing redundancy therefore address different causes of failure. Neither change is automatically the better production investment; compare the actual failure modes, implementation cost and intended encounter experience.

These numbers are fictional and do not represent World of Warcraft raid statistics. Test isolated execution failures separately from a cue misunderstood by the entire group. Record whether the backup had different information, enough time to act and no conflicting duty. See [[Game Design/Combat Design/Telegraphing and Combat Readability|telegraphing]] and [[Game Design/Multiplayer Design/Team Composition and Player Roles|team roles]].

### References

Blizzard Entertainment, [*Getting Started on your Free Trial*](https://worldofwarcraft.blizzard.com/en-us/start). The payoff matrix models a fictional contribution problem rather than an actual World of Warcraft reward system.
