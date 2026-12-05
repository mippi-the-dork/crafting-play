---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/reputation-and-commendation-systems/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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
