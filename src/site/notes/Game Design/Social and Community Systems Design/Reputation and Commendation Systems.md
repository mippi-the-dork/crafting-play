---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/reputation-and-commendation-systems/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Reputation is information people use to decide how much trust to place in others. A commendation is a way to recognize a particular contribution. Neither is a complete measure of someone's character.

An appreciation button after a match might give players a way to say thanks. A public score that governs access can instead create pressure to trade votes and exclude unfamiliar players.

## Define what is being measured

| Signal | Interpretation limit |
|---|---|
| Help received | Doesn't prove all help was wanted |
| Commendations | Depend on exposure and voting behavior |
| Activity history | Measures participation, not kindness |
| Formal enforcement | Indicates a reviewed policy outcome, subject to error |
| Skill rating | Estimates performance, not social worth |

Avoid combining unrelated signals into a public moral score. Don't require people to rate a teammate as the price of claiming rewards. If commendations affect progression, evaluate collusion and farming. A private thank-you can be useful without becoming a leaderboard.

## Check unequal exposure

Suppose a frequently matched player receives 30 thanks from 100 eligible interactions. Another receives 8 from 10. The totals are different, but the rates are 30% and 80%. Neither comparison establishes which person is more helpful. The sample sizes and circumstances are different.

See [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]], [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]] and [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]]. Consider whether a recognition system should be separated entirely from moderation decisions.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

### Distinguish recognition frequency from opportunity

A fictional group activity lets each participant optionally thank one teammate after completion. Player A receives twelve thanks across forty eligible sender opportunities. Player B receives six across ten. Player C has no eligible opportunities yet.

| Player | Thanks | Eligible opportunities | Observed rate |
|---|---:|---:|---:|
| A | 12 | 40 | 30% |
| B | 6 | 10 | 60% |
| C | 0 | 0 | Not defined |

C's rate is not zero percent because no opportunity has been observed. B's higher observed rate does not establish that B is a better teammate. The sample is smaller, and group familiarity, role visibility and willingness to use the feature may differ.

A player who performs useful background work may receive fewer visible thanks than someone whose contribution is immediately obvious. Improving the visibility of meaningful work may be more appropriate than adjusting the commendation score.

Keep optional appreciation useful without turning it into an automatic qualification for access to ordinary play. If a system uses recognition for an additional purpose, establish the evidence that supports that use, the uncertainty and the recovery options.

Test the feature with strangers and established groups. Examine how many eligible opportunities actually produce a commendation and whether participants understand what the categories mean. Avoid using the absence of recognition as a finding of misconduct.

## Keep appreciation separate from access

Suppose a post-match screen offers three optional thanks categories: good coordination, useful guidance and enjoyable play. Each eligible recipient can receive at most one thanks per sender per match. The system doesn't expose who declined to vote.

Now consider attaching 100 currency to each thanks. A premade group can repeatedly award it to each other. Strangers who rarely get matched have fewer earning opportunities. Even if the system prevents duplicate votes, it hasn't solved unequal access or collusion.

| Approach | Trade-off |
|---|---|
| Private thank-you | Low pressure, limited public discovery |
| Public recognition badge | Discoverable, may invite status competition |
| Currency reward | Stronger incentive, can encourage farming |
| Access gate based on votes | Can exclude unfamiliar or less visible players |

If you use recognition to help people discover communities, explain the specific activity it represents. Don't label someone safe simply because they have many commendations.

Try a prototype with acknowledgment alone before adding progression. Observe whether players understand the categories and whether quieter contributors get noticed. See [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward Design and Incentives]] and [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]].

## Model unequal opportunities to be recognized

Suppose a cooperative game allows one optional commendation per eligible sender-recipient-match combination. Three fictional players receive different numbers of opportunities.

| Player | Opportunities | Thanks | Observed rate |
| --- | ---: | ---: | ---: |
| A | 100 | 30 | 30% |
| B | 10 | 8 | 80% |
| C | 40 | 16 | 40% |

The total ranks A above C above B. The rate ranks B above C above A. Both answer different questions. Rate alone still ignores the context of each interaction, repeated partners and willingness to use the feature.

```mermaid
xychart-beta
    x-axis ["A", "B", "C"]
    y-axis "Thanks per eligible opportunity (%)" 0 --> 100
    bar [30, 80, 40]
```

The comparison is descriptive, not a rating of helpfulness. B's eight votes may come from one recurring partner across matches. A may have had more opportunities in a mode where players disagree about what good cooperation means.

An experiment can separate exposure from incentives. In one prototype the thank-you has no reward. In another, each thanks grants currency. Observe whether recognition becomes reciprocal or players feel pressured to vote. Do not test a system that is known to create harmful pressure on unsuspecting players.

> [!TIP] Acknowledgment can be the reward
> Let people recognize a contribution without converting approval into access, currency or an obligation to reciprocate.

Use [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]] for useful measures and [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation#Compare the same population mix\|the weighted population comparison]] for interpreting group differences. Keep recognition separate from policy enforcement and skill-based matchmaking.

## Distinguish repeated appreciation from breadth of recognition

Two players each receive twelve optional commendations over twelve eligible encounters. Player A receives all twelve from the same recurring partner. Player B receives one from each of twelve different partners. The total and observed rate are identical, but the records describe different patterns of interaction.

| Observation | Player A | Player B |
|---|---:|---:|
| Commendations | 12 | 12 |
| Distinct senders | 1 | 12 |
| Largest sender's share | 100% | 8.3% |

Breadth isn't proof of helpfulness either. A regular pair may genuinely enjoy supporting each other. Someone in a large public activity may naturally meet more people. A repeated sender is not sufficient evidence of abuse.

Suppose a cosmetic reward requires five distinct senders. A cannot earn it through their usual partner alone, while B qualifies. That rule reduces the value of repeated votes for this reward, but also changes which social play patterns the game values. It may encourage players to abandon familiar groups or seek endorsements they don't otherwise want.

A private thank-you can remain useful regardless of whether it counts toward a separate reward. Before creating that reward, compare its intended benefit with the extra pressure it introduces. Consider recognition for a specific contribution without a public counter, or eliminate the reward entirely.

Test a stable pair, a large rotating group and a group that does not use the commendation interface. Record who can reasonably access recognition and whether any participant feels obliged to reciprocate. Review suspicious patterns in context rather than automatically penalizing a player for their relationship structure.

Use [[Game Design/Social and Community Systems Design/Mentorship and Helping Systems|Mentorship and Helping Systems]] to examine incentive effects and [[Game Design/Social and Community Systems Design/Community Health Measurement|Community Health Measurement]] to establish appropriate measurement boundaries.
