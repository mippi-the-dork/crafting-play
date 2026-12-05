---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/world-of-warcraft-game-theory/","dg-note-properties":{}}
---

> **Status: Under Review.** First draft. This case study examines World of Warcraft as a persistent multiplayer RPG, using general dungeon, raid, guild and trade concepts. Specific expansion, server, difficulty and reward rules need to be identified before further analysis.

# World of Warcraft

World of Warcraft (Blizzard Entertainment, 2004) combines character development with a persistent multiplayer service. Players can participate in individual activities, coordinated group encounters, competitive modes, social communities and trade. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/League of Legends - Game Theory\|League of Legends case study]] looks at the same broad question of team and individual incentives in a bounded competitive match instead. See [[Game Design/Multiplayer Design/Multiplayer Progression\|multiplayer progression]] for how persistent character development can affect group play.

Blizzard's official *New Players Starter Guide: Welcome to World of Warcraft* provides context for dungeons, raids, guilds and the Auction House. These features do not establish one common strategy across every version of the game. See [[Game Design/Genre Dissection/Game Genres/Massively Multiplayer Online#MMORPG\|MMORPG]].

## Where game theory applies

In an ordinary group encounter, players depend on one another. Damage, threat management, healing and encounter mechanics require different contributions. A person who pursues an individual goal without accounting for the group's needs may make the encounter harder.

A guild gives some players reasons to cooperate again in the future. Reputation, relationships and collective planning may change the cost of a short-term decision. Entry requirements and reward systems can also make some forms of participation more valuable than others.

## Worked example: Contribute or pursue an individual goal?

Consider two players whose group needs both to perform a shared mechanic. Each could instead continue a fictional personal scoring action. The following invented payoffs account for both contribution and personal reward.

| A / B | Handle mechanic | Personal action |
|---|---:|---:|
| Handle mechanic | (4, 4) | (1, 5) |
| Personal action | (5, 1) | (0, 0) |

If B handles the mechanic, A prefers the personal action (5 rather than 4). If B takes the personal action, A prefers handling the mechanic (1 rather than 0). The incentives are symmetric. Two equilibria exist: one handles the mechanic while the other takes the personal action.

This exposes a mismatch between the modeled requirement for two contributions and the players' local rewards. One possible design response is to reward visible mechanical contribution or reduce the personal cost of handling the mechanic. Test whether that actually changes behavior. This is not a description of an actual raid encounter.

## Trade, specialization and trust

Professions, resource acquisition and trade can allow players to specialize and exchange goods. A buyer and seller may both value an exchange, so it needn't be zero-sum. The Auction House is a particular exchange mechanism, not proof of market equilibrium.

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

### References

Blizzard Entertainment, *New Players Starter Guide: Welcome to World of Warcraft*. The payoff matrix models a fictional contribution problem rather than an actual World of Warcraft reward system.
