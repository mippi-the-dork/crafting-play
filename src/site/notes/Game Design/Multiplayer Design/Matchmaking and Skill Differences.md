---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/matchmaking-and-skill-differences/","dg-note-properties":{}}
---

> **Status: Under Review.** Working introduction to skill estimates, grouping decisions and player-facing rank. More specialized rating models and live service examples are planned.

A player wins three matches in a row. Are they better than everyone else in their current group? Maybe. They might also have had stronger teammates, favorable matchups or more experience with a particular map.

Matchmaking has to make decisions with incomplete information.

## Separate the three jobs

Skill estimation uses available results to estimate player ability. Matchmaking selects participants for a particular session. A visible rank is a player-facing representation of standing or progression. These may use related data, but they're not interchangeable.

A rating model can also represent uncertainty. A new player with a moderate estimate and high uncertainty is different from an established player with the same estimate and much more evidence. TrueSkill is one example of a system that estimates skill and uncertainty from match outcomes, including team results.

| Matchmaking constraint | Why it matters |
|---|---|
| Estimated skill and uncertainty | Opponents and teammates should offer a suitable challenge |
| Connection quality | Delayed or inconsistent interaction can affect results |
| Group size | A coordinated premade team may behave differently from strangers |
| Mode and role availability | A match needs participants who can play the required format |
| Queue time | A narrower search can increase waiting time |
| Player population | A small region or unpopular mode may not support every preference |

No single rating removes all of these trade-offs.

## Decide how constraints relax

Suppose a prototype begins searching within 100 rating points of a player. After a long wait, it may expand to 200. That's not automatically the right policy. Define how far the search can expand, which connection limits remain fixed and what the player sees if no suitable match exists. The rating scale and values depend on the model.

In cooperative play, the issue might be experience rather than adversarial skill. A new explorer paired with a veteran who rushes every room can miss the intended activity. Consider optional pace or experience preferences, tutorial matchmaking or a way to consent to being mentored.

Measure queue time and match quality together. Segment results by time of day, region, role, group size and player experience where data permits. A short aggregate queue can hide a role that waits far longer. Win rate alone doesn't tell you whether the match was readable, fair or enjoyable.

See [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]].

## Further reading

- Ralf Herbrich, Tom Minka and Thore Graepel, *TrueSkill: A Bayesian Skill Rating System*, Advances in Neural Information Processing Systems 19 (2007 proceedings publication).
