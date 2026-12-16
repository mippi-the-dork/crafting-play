---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/league-of-legends-game-theory/","dg-note-properties":{}}
---

> **Status: Polished.** This case study focuses on standard Summoner's Rift team play. Champion, item and objective rules vary by patch.

# League of Legends

League of Legends (Riot Games, 2009) combines individual character control with team competition. Two teams of five players develop champions, contest space and objectives, and try to destroy the opposing Nexus. Roles and abilities create different contributions to the same outcome. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/World of Warcraft - Game Theory\|World of Warcraft case study]] offers a contrasting group contribution problem where coordinated PvE success may not require defeating another team. See [[Game Design/Multiplayer Design/Team Composition and Player Roles\|team composition]] for how individual abilities support the shared objective.

Riot's [*How to Play League of Legends*](https://www.leagueoflegends.com/en-us/how-to-play/) describes the basic team structure, lanes and win condition. The actual value of a particular champion, strategy or item depends on the match and patch. See [[Game Design/Genre Dissection/Game Genres/Strategy#MOBA\|MOBA]].

The [2026 Season One preview](https://www.leagueoflegends.com/en-us/news/dev/dev-2026-season-one-gameplay-preview/) describes intended vision changes, while [patch 26.1 notes](https://www.leagueoflegends.com/en-us/news/game-updates/patch-26-1-notes/) document the initial implementation of Faelights and related vision changes. These dated sources illustrate why the information available to a team must be specified by patch; they do not establish current balance or the probabilities in the coordination exercise.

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

## Trade an immediate opportunity for a shared one

Consider a fictional team objective prototype with one player currently collecting resources in a lane. Joining an allied contest takes four seconds and costs an expected 60 units of personal resource gain. The contest could also give the team an opportunity worth 200 comparable utility units, if it succeeds. Ignore other costs for this example.

If the player joining changes the team's estimated probability of success from 30% to 70%, the marginal expected team benefit is:

$$200(0.70-0.30)=80$$

Relative to the assumed cost of 60, joining improves the combined utility by 20. If another ally can arrive without them and their contribution changes success probability by only 10 percentage points, the benefit is 20 and the net change is -40.

These are made-up utilities expressed in a common unit, not gold values, objective rewards or measured win rates from League of Legends. The point is to compare a player's marginal contribution with the opportunity they give up. Counting the whole objective reward as that player's contribution overstates their effect.

> [!NOTE] The value of a teammate isn't their share of the scoreboard
> A role can make an objective possible without being the person who collects the reward. Look at what happens if the contribution is absent.

### Build a useful comparison

Test the same objective with and without a supporting player. Track resources lost elsewhere, the time until the team is ready and the outcome of the contest. Then vary the warning time without changing the reward. If the support action becomes more common, distinguish a better-informed decision from a stronger incentive.

See [[Game Design/Multiplayer Design/Team Composition and Player Roles|team roles]] and [[Game Design/Multiplayer Design/Shared Objectives and Resources|shared objectives]].

## A coordination signal needs to change a usable belief

Return to the original contest-or-farm matrix. Suppose a teammate will contest with probability 0.4. Before receiving any signal, contesting has expected utility 2 and farming has expected utility 2.4.

Imagine an optional readiness cue that appears for 80% of teammates who will contest and 20% of teammates who will farm. These are invented probabilities, not measurements of League of Legends pings or player behavior.

| Teammate action | Cue appears | Cue absent |
|---|---:|---:|
| Contest | 0.32 | 0.08 |
| Farm | 0.12 | 0.48 |

Given the cue, the probability of a teammate contesting is 0.32/0.44, or approximately 72.7%. Without it, the probability is 0.08/0.56, or approximately 14.3%. The original payoff threshold is 50%, so the cue can change the preferred action.

This is a decision model against a fixed distribution of teammate behavior, not a solution for strategic signaling. If a teammate can send the cue without committing or can change their mind afterward, the probabilities need to reflect that behavior.

Test the difference between an intention signal and a confirmed arrival. Keep the objective rewards unchanged and record whether the signal was understood, whether the teammate followed through, and whether the receiver could still act before the opportunity expired. A signal that is accurate but arrives too late may not solve coordination. See [[Game Design/Multiplayer Design/Player Communication|player communication]] and [[Game Design/Theory/Nash Equilibrium#A mixed equilibrium is not a target selection rate|joint behavior]].

### References

Riot Games, [*How to Play League of Legends*](https://www.leagueoflegends.com/en-us/how-to-play/) and [*2026 Season One Gameplay Preview*](https://www.leagueoflegends.com/en-us/news/dev/dev-2026-season-one-gameplay-preview/) (vision and ward changes in that season). The model describes a simplified coordination problem, not empirical League of Legends rewards or developer intent.
