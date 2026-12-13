---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/matchmaking-and-skill-differences/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to skill estimates, grouping decisions and player-facing rank. More specialized rating models and live service examples are planned.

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

Estimate skill, choose eligible candidate matches, then communicate the outcome. A displayed rank can be useful to players without being the only matchmaking input.

```mermaid
flowchart TD
    A["Match request"] --> B["Filter hard constraints"]
    B --> C["Compare candidates"]
    C --> D{"Suitable match?"}
    D -->|Yes| E["Form match"]
    D -->|No| F["Continue search"]
    F --> B
```

## Decide how constraints relax

Suppose a prototype begins searching within 100 rating points of a player. After a long wait, it may expand to 200. That's not automatically the right policy. Define how far the search can expand, which connection limits remain fixed and what the player sees if no suitable match exists. The rating scale and values depend on the model.

In cooperative play, the issue might be experience rather than adversarial skill. A new explorer paired with a veteran who rushes every room can miss the intended activity. Consider optional pace or experience preferences, tutorial matchmaking or a way to consent to being mentored.

Measure queue time and match quality together. Segment results by time of day, region, role, group size and player experience where data permits. A short aggregate queue can hide a role that waits far longer. Win rate alone doesn't tell you whether the match was readable, fair or enjoyable.

See [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]].

Separate eligibility and search from the performance estimate itself. [[Game Design/Social and Community Systems Design/Matchmaking Constraints and Search\|Matchmaking Constraints and Search]] and [[Game Design/Social and Community Systems Design/Skill Ratings and Uncertainty\|Skill Ratings and Uncertainty]] work through those decisions.

## Think in distributions rather than one average

Suppose a fictional queue handles 100 completed search attempts. Eighty find a match in 10 seconds, fifteen in 60 seconds and five in 180 seconds.

| Wait | Attempts |
|---|---:|
| 10 seconds | 80 |
| 60 seconds | 15 |
| 180 seconds | 5 |

```mermaid
xychart-beta
    title "Completed search waits"
    x-axis ["10 s", "60 s", "180 s"]
    y-axis "Attempts" 0 --> 100
    bar [80, 15, 5]
```

The bars are exact wait categories for the fictional completed attempts, not a histogram of continuous wait times.

The mean wait is 26 seconds, while the median is 10 seconds. Under the nearest-rank percentile method, the 95th percentile is 60 seconds and the 99th is 180 seconds. A report that says players typically wait 26 seconds doesn't describe either the majority experience or the worst waits.

If those five long waits are for the same role, investigate role demand before widening skill tolerances for everyone. Include cancelled searches in the measurement plan. Excluding people who gave up can make a queue appear healthier than it is.

### Compare queue policies using explicit eligibility rules

In a fictional two-player queue, a waiting participant has an estimated skill value of 1000. Three potential opponents have estimates of 1050, 1150 and 1030. Their estimated connection round-trip times are 90, 45 and 180 milliseconds respectively.

Assume the initial search permits a skill difference of at most 100 and a connection estimate of at most 120 milliseconds. A later search expands the skill difference to 200 but does not change the connection limit.

| Candidate | Skill difference | Connection estimate | Initially eligible | Eligible after expansion |
|---|---:|---:|---|---|
| A | 50 | 90 ms | Yes | Yes |
| B | 150 | 45 ms | No | Yes |
| C | 30 | 180 ms | No | No |

Expanding the skill range introduces B as a possible match. It does not introduce C, despite C being closer in estimated skill. A separate selection policy determines which eligible opponent is chosen.

These thresholds are illustrative, not recommended production settings. Actual matchmaking may consider regional availability, parties, uncertainty in skill estimates and other supported constraints. Connection estimates also do not guarantee the quality of a completed session.

Record why a candidate was eligible, rejected or deferred. Evaluate wait duration, observed connection quality and match outcomes separately. A shorter queue can be useful while still producing undesirable matches. Conversely, a closer skill estimate is not proof that the participants experienced comparable opportunities.

The design team defines which experience compromises are acceptable and how they are communicated. Engineering and matchmaking specialists determine the estimation and search mechanisms.

## Look at the match after it's formed

Two equally rated teams may have different experience with a map or different ways to coordinate. A party of friends can communicate efficiently but may also be trying unusual strategies. Don't apply a blanket skill adjustment to premade groups without checking the actual game.

Measure the outcomes you care about separately. Estimated win probability, actual results, completion, connection quality and player feedback answer different questions. A match that ends 50 to 49 isn't automatically enjoyable or fair if one side spent most of the time unable to act.

The specialized chapters on [[Game Design/Social and Community Systems Design/Skill Ratings and Uncertainty\|Skill Ratings and Uncertainty]] and [[Game Design/Social and Community Systems Design/Matchmaking Constraints and Search\|Matchmaking Constraints and Search]] cover estimate quality and candidate selection. Use the results to investigate an actual design problem rather than treating a target win rate as a reason to manipulate individual outcomes.

## Further reading

- Ralf Herbrich, Tom Minka and Thore Graepel, [*TrueSkill: A Bayesian Skill Rating System*](https://proceedings.neurips.cc/paper/2006/hash/f44ee263952e65b3610b8ba51229d1f9-Abstract.html), Advances in Neural Information Processing Systems 19 (NIPS 2006; proceedings publication 2007).

## Compare team averages with the distribution of responsibilities

A fictional two-versus-two mode has one pilot and one gunner per team. The following estimated ratings are on an illustrative common scale. Assume the estimates are role-specific and comparable for this fixture.

| Team | Pilot rating | Gunner rating | Mean rating |
|---|---:|---:|---:|
| A | 1400 | 1000 | 1200 |
| B | 1200 | 1200 | 1200 |
| C | 1400 | 1000 | 1200 |

Teams A and B have the same mean, but A has a 200-point pilot advantage and a 200-point gunner disadvantage. A and C also share the same mean, but their corresponding role estimates match exactly.

An average-rating comparison treats both matches as equivalent. A policy that minimizes the largest difference between corresponding roles would favor A versus C, because that difference is zero instead of 200. Neither comparison establishes actual win probability or match quality. The pilot and gunner may interact in ways that make an advantage in one responsibility more valuable than an advantage in the other.

If participants can switch roles during play, the initial role assignment may also be a poor description of the match. Decide whether the matchmaking service has reliable evidence about role-specific experience before using it as a constraint.

Test proposed grouping rules against actual outcomes, queue availability and player experience. Additional constraints can reduce the number of eligible matches, and finer estimates may be less reliable when there is little evidence for a particular role.

Use [[Game Design/Multiplayer Design/Team Composition and Player Roles|role composition]] and [[Game Design/Social and Community Systems Design/Skill Ratings and Uncertainty|rating uncertainty]] to establish what the comparison does and does not represent.
