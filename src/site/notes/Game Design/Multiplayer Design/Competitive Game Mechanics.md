---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/competitive-game-mechanics/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to opposing goals, counterplay and competitive structure.

A player discovers a strategy that wins every match against every reasonable response. If that strategy is available to both sides, the game may be symmetric, but the decisions may still be weak.

Competition doesn't require identical options or identical outcomes. It requires a clear contest and rules that support the intended kinds of skill, preparation and adaptation.

## Establish what wins

| Format | Example win condition | What to examine |
|---|---|---|
| Race | Reach a destination first. | Routes, interference and starting opportunities. |
| Score contest | Earn the most points by the end. | What actions score and how leads develop. |
| Control | Hold a location for a defined duration. | Access, recovery and contest rules. |
| Elimination | Remove opponents from the contest. | Downtime, re-entry and information. |
| Objective exchange | Attack and defend across multiple rounds. | Role switching and aggregate scoring. |

These are structures, not genre labels. A game can use several win conditions, but the relationship among them needs to be learnable.

## Model responses before balance values

A fictional two-player contest asks each player to secretly choose one of two positions. Each wants to maximize their own points, regardless of whether the other player scores more. When both choose the center, each earns one. If one chooses center and the other edge, center earns three and edge earns two. If both choose edge, both earn zero.

| A choice / B choice | Center | Edge |
|---|---|---|
| Center | A 1, B 1 | A 3, B 2 |
| Edge | A 2, B 3 | A 0, B 0 |

Against Center, Edge gives two instead of one. Against Edge, Center gives three instead of zero. Each of the two different-position outcomes is a pure-strategy Nash equilibrium under the stated point-maximization assumption. Neither player can improve their own points by changing alone.

This particular table isn't zero-sum because total points change. If players instead care only about beating the other player, the payoff interpretation changes. Define the objective before applying [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] or [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|zero-sum analysis]].

## Give opponents something to do

A powerful attack may be appropriate if the opponent can recognize its setup, deny the opportunity, evade the effect or respond afterward. Counterplay doesn't always mean reacting at the last moment.

If the intended response depends on information the opponent can't access, check whether the game is asking them to plan, predict or simply guess. [[Game Design/Combat Design/Defense and Counterplay\|Counterplay]] and [[Game Design/Combat Design/Telegraphing and Combat Readability\|combat readability]] provide ways to investigate this.

### Check what a team can still accomplish with the time remaining

Consider a fictional contest where scoring occurs in discrete five-second intervals. A team can earn at most two points per interval. Team A leads 11 to 6, and three scoring intervals remain. Assume scores cannot decrease and both teams may score independently.

If A earns no further points, B can still earn six, finishing 12 to 11. If A earns one additional point, B can at best tie. If A earns two additional points, B can no longer tie or win.

| Additional points earned by A | Highest possible B score | Possible B result |
|---:|---:|---|
| 0 | 12 | Win |
| 1 | 12 | Tie |
| 2 | 12 | Loss |

The calculation establishes an upper bound under the stated rules. It does not establish how likely the trailing team is to reach that bound. Actual positions, resources and scoring requirements may make some of the remaining intervals unavailable.

Use this distinction to investigate whether a match retains useful decisions near its conclusion. If the winner is mathematically determined, the remaining activity might still support practice, secondary objectives or an intentionally complete round. If none of those purposes matters, consider an appropriate early-resolution policy.

Test the exact point at which a comeback or tie becomes impossible. Include the actual overtime and simultaneous-scoring rules. The interface should not promise an achievable comeback after the authoritative rules have made it impossible.

## Define the match boundary

Test spawn advantage, ties, time limits, overtime, surrender, score ownership and the transition to results. A format that looks fair during a close fight may encourage a player with an early lead to avoid all future interactions.

Use [[Game Design/Multiplayer Design/Competitive Integrity\|competitive integrity]] for contested outcomes and [[Game Design/Multiplayer Design/Matchmaking and Skill Differences\|matchmaking]] for participant grouping.

The way a game recognizes participation can affect how teammates and opponents treat each other. See [[Game Design/Social and Community Systems Design/Sportsmanship and Competitive Social Design\|Sportsmanship and Competitive Social Design]] and [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]].

## Start with counterplay across the whole encounter

A grenade that covers a doorway for three seconds might have no reasonable response for someone already standing in that doorway. It can still support good competition if the throw has a readable setup, the defender has an alternate route and the attacker's supply is limited. If the map offers only that doorway and the grenade is always available, the same mechanic might shut down the contest.

Counterplay can happen before, during or after an action.

| Opportunity | Example |
|---|---|
| Before | Recognize where an opponent is setting up and take another route |
| During | Dodge a readable projectile or interrupt a vulnerable action |
| After | Exploit a missed attack during its recovery |
| Between encounters | Change equipment or coordinate around an opponent's strategy |

Tom Cadwell's [*Counterplay and Teamplay in Multiplayer Game Design*](https://gdcvault.com/play/1018158/Counterplay-and-Teamplay-in-Multiplayer) (GDC 2013) is useful for evaluating the experiences of participants other than the acting player. Apply it to map layout, ability timing and the incentives around the mechanic, not merely damage values.

## Test whether the leading strategy ends the contest

A score-control mode awards one point per second while a team occupies a capture point. Team A leads 10 to 6 with three seconds left. If B can earn at most one point per second and A cannot lose points, B cannot tie or win even with perfect play. The remaining time is no longer a meaningful contest under these assumptions.

Possible responses include ending the round early when the result becomes mathematically certain, allowing a declared comeback objective or changing the scoring structure so both teams have useful decisions near the end. Each changes pacing and strategy. A comeback rule shouldn't make early success irrelevant.

Try a second version where reaching a target score ends play immediately. Check how control, risk and defensive strategy change when the match has no fixed end time. Use [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|Meaningful Decisions and Trade-offs]] and [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]] to define what players can reasonably infer about the result.

## Check whether a threat is credible

A defender can seal a doorway by spending their only shield charge. A visible shield charge tells an attacker that the option exists, but not whether using it is worthwhile. If spending the charge makes defending the next objective impossible, an experienced attacker might approach anyway.

Run a short test with the next objective visible to both sides. Start by giving the defender one charge.

| Situation | Decision to inspect |
|---|---|
| Attacker approaches alone | Does the defender seal the door or save the charge? |
| Attacker approaches with support | Does the additional threat justify spending it? |
| Defender has a second charge | Does the ability to recover change the response? |
| Defender already sealed the door | Can the attacker choose another route? |

Don't infer a credible threat from an animation or an ability description. It depends on what the defender stands to gain and lose when the opponent actually challenges it.

Test the attacker and defender separately after each attempt. Ask what each thought the other would do and why. If the defender always saves the charge, changing its animation won't make the threat credible. Changing its cost or the consequence of allowing passage might.

See [[Game Design/Theory/Nash Equilibrium#A threat can appear stable until someone tests it|the sequential payoff model]] for the formal distinction between a Nash equilibrium and a subgame-perfect equilibrium.

## Further reading

- Tom Cadwell, [*Counterplay and Teamplay in Multiplayer Game Design*](https://gdcvault.com/play/1018158/Counterplay-and-Teamplay-in-Multiplayer), GDC (2013).
- John F. Nash, [*Non-Cooperative Games*](https://www.jstor.org/stable/1969529) (1951).

## Test whether protecting a lead is more useful than contesting

A score contest has two rounds remaining. Team A leads 5 to 4. Each round, both teams secretly choose Contest or Guard. If both contest, each gains one point. If only one contests, that team gains two points unless the other guards. A successful guard against a contest limits the contesting team to zero points. If both guard, neither scores.

| A action / B action | Contest | Guard |
|---|---|---|
| Contest | +1, +1 | +0, +0 |
| Guard | +0, +0 | +0, +0 |

Under this particular two-choice fixture, an unopposed contest does not exist: the non-contesting opponent is always guarding. The stated two-point opportunity would require another action or an explicit condition that makes guarding unavailable.

More importantly, Team A can guarantee its existing lead by guarding both remaining rounds. Team B cannot reduce the difference regardless of its actions. The available counterplay prevents scoring but also eliminates the trailing team's ability to recover.

Try a variant where guarding requires one charge per round and A has only one charge. A must contest in the other round. B can still only match A's score change when both contest, so the deficit remains impossible to overcome. A limited defensive resource does not automatically fix the scoring structure.

To create a recoverable contest, revise the actual score-changing opportunities rather than merely restricting the leading team's preferred action. Test from a tied state, a one-point deficit and the final round. A symmetric mechanic can still create an undesirable incentive once the teams have different scores.

Use [[Game Design/Multiplayer Design/Competitive Integrity|competitive integrity]] and [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games|payoff interpretation]] to clarify the match result and what each participant is optimizing.
