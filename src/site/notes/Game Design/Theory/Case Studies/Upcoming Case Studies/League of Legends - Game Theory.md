---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/league-of-legends-game-theory/","dg-note-properties":{}}
---

> **Status: Under Review.** First draft. This case study focuses on standard Summoner's Rift team play. Champion, item and objective rules vary by patch.

# League of Legends

League of Legends (Riot Games, 2009) combines individual character control with team competition. Two teams of five players develop champions, contest space and objectives, and try to destroy the opposing Nexus. Roles and abilities create different contributions to the same outcome. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/World of Warcraft - Game Theory\|World of Warcraft case study]] offers a contrasting group contribution problem where coordinated PvE success may not require defeating another team. See [[Game Design/Multiplayer Design/Team Composition and Player Roles\|team composition]] for how individual abilities support the shared objective.

Riot's [*How to Play League of Legends*](https://www.leagueoflegends.com/en-us/how-to-play/) describes the basic team structure, lanes and win condition. The actual value of a particular champion, strategy or item depends on the match and patch. See [[Game Design/Genre Dissection/Game Genres/Strategy#MOBA\|MOBA]].

## Individual incentives and team outcomes

A player may choose to collect resources, help a teammate, defend a route or participate in an objective. The benefit depends on what the other nine players do. A teammate who wants to develop their own character may delay an objective that would help the team.

Here, game theory can help separate a player's local incentives from the shared win condition. Additional personal rewards and competitive ranking need their own payoff definitions.

## Worked example: A coordination problem

Two teammates choose between contesting an objective or continuing separate resource gathering. Suppose the other opponents' behavior is held fixed and both teammates require assistance to contest safely. These numbers are fictional local utility values.

| A / B | Contest | Farm |
|---|---:|---:|
| Contest | (5, 5) | (0, 3) |
| Farm | (3, 0) | (2, 2) |

When B contests, A is better off contesting. When B farms, A is better off farming. B has the same incentives. Both contest and both farm are pure-strategy Nash equilibria. Contest produces the greater shared payoff, but a player who expects no support may choose the safer option.

A ping, countdown or shared objective cue could help players coordinate. That isn't a guaranteed fix: the contested objective must actually be worth the cost, and the teammates need enough time to respond.

## Information, tactical responses and snowballing

Fog of war, wards, visible movements and resource information influence what the team can predict. A player who sees only part of the map may make a reasonable choice that fails because of an unknown enemy position.

Winning an encounter can produce resources or space that make future wins easier. That is a feedback loop, not a Nash equilibrium. Balance work needs to separate champion performance, team compositions, player skill and the timing of objectives rather than treating aggregate win rate as the entire diagnosis.

## Design exercise

Prototype a team objective with two roles, an alternate personal resource goal and a shared communication cue. Compare a version with no timing cue against a version that communicates when the objective becomes available.

| Measure | Question |
|---|---|
| Coordination | Do players understand when and why to group? |
| Individual reward | Does personal progression discourage team contribution? |
| Information | Can players predict the consequence of committing? |
| Recovery | Is a useful response available to a team that falls behind? |

See [[Game Design/Theory/Game Theory\|Game Theory]], [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]].

## Lower the cost of trying to coordinate

Use the earlier contest-or-farm matrix. If p is the chance your teammate contests, your expected payoff is 5p for contesting and 2 + p for farming. Contesting becomes the better choice above p = 0.5.

Suppose you change a fictional objective so a lone contesting player can escape with a small benefit worth 1 instead of losing everything. Keep the other outcomes the same.

| A / B | Contest | Farm |
|---|---:|---:|
| Contest | (5, 5) | (1, 3) |
| Farm | (3, 1) | (2, 2) |

The expected payoff for contesting is now 1 + 4p. It's better than farming when p exceeds 1/3. Both players farming remains an equilibrium, but a player needs less confidence in their teammate to justify trying to contest.

You can also change what players know rather than changing the rewards. An early indication that a teammate intends to join might change their belief about p. That only helps if the indication is trustworthy and there's time to respond.

Test the reward change and the communication change separately. Record aborted attempts, the time between a teammate's signal and their arrival, and the outcome when only one player commits. See [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|multiplayer design practice exercise]].

### References

Riot Games, [*How to Play League of Legends*](https://www.leagueoflegends.com/en-us/how-to-play/). The model describes a simplified coordination problem, not empirical League of Legends rewards or developer intent.
