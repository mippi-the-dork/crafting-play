---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/competitive-game-mechanics/","dg-note-properties":{}}
---

> **Status: Under Review.** Working guide to opposing goals, counterplay and competitive structure.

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

## Define the match boundary

Test spawn advantage, ties, time limits, overtime, surrender, score ownership and the transition to results. A format that looks fair during a close fight may encourage a player with an early lead to avoid all future interactions.

Use [[Game Design/Multiplayer Design/Competitive Integrity\|competitive integrity]] for contested outcomes and [[Game Design/Multiplayer Design/Matchmaking and Skill Differences\|matchmaking]] for participant grouping.

The way a game recognizes participation can affect how teammates and opponents treat each other. See [[Game Design/Social and Community Systems Design/Sportsmanship and Competitive Social Design\|Sportsmanship and Competitive Social Design]] and [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]].

## Further reading

- Tom Cadwell, *Counterplay and Teamplay in Multiplayer Game Design*, GDC (2013).
- John F. Nash, *Non-Cooperative Games* (1951).
