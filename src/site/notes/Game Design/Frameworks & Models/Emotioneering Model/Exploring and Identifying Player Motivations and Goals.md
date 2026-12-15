---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/exploring-and-identifying-player-motivations-and-goals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a working Crafting Play emotional design guide connected to Emotioneering. It isn't a claim that these are Freeman's original techniques.

A player goal is what someone is trying to accomplish. A motivation is why it matters to them.

Two players can be trying to reach the same mountain peak for different reasons. One wants to test their traversal skill, while the other wants to know what the view looks like. A third player might be following a friend. If you design the mountain exclusively around a time trial, you may be working against two of those motivations.

The distinction matters because behavior alone rarely tells us why someone did something. Use the [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] to examine autonomy, competence and relatedness. [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]] offers another vocabulary for studying incentives and activities. [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] helps connect reasons for playing to the fantasy the game offers.

## Why motivation matters

Knowing what someone values helps us make decisions about the experience rather than just adding features.

| Design concern | What understanding motivation can help us do |
| --- | --- |
| Personal engagement | Offer choices or activities that suit different reasons for playing. |
| Continued play | Understand what brings people back and what makes them want to stop. |
| Community | Support compatible goals, voluntary cooperation and safe competition. |
| Advocacy | Understand why someone would recommend the game to a friend. |
| Monetization | Determine whether optional purchases offer understandable value without undermining play or pressuring spending. |

Engagement isn't always something you should maximize. A player who finishes a short game, enjoyed it and tells a friend is a success even if they never open it again. Don't treat a player who chooses to stop as a design failure.

## Finding out what players want

### Surveys and interviews

Ask people about actual experiences. "Why did you choose this route?" is easier to answer accurately than "What motivates you as a gamer?" Broad questions can still be useful when recruiting participants or exploring preferences, but don't rely on a self-description to predict every decision.

| Question | What it helps us understand |
| --- | --- |
| What were you trying to accomplish? | The player's immediate goal. |
| Why did that matter to you? | The reason behind it. |
| What alternatives did you consider? | Their understanding of opportunities and trade-offs. |
| What made you keep going or stop? | Enjoyment, pressure, difficulty, satisfaction or outside constraints. |
| What would you change about the experience? | Problems and unmet preferences. |

Avoid leading questions such as "Did that satisfying reward make you want to play more?" You're supplying both the answer and the motive.

### Analytics and player behavior

Behavioral data can show what happened at scale. It can't independently establish what a player enjoyed or why they acted.

Suppose most players use the same weapon. It could fit their preferred playstyle, be the only weapon they've unlocked, be significantly stronger than the alternatives or simply be the weapon the tutorial taught them to use. Investigate those possibilities before designing another similar weapon.

Collect only useful data, communicate what you're collecting and respect consent and privacy. Compare events with actual gameplay context, observations and player reports. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]].

### Community interaction

Playtest groups, interviews, forums and community channels can reveal what players value, misunderstand or find frustrating. They can also surface goals the team didn't anticipate. A feature intended for competitive play might become a place where friends hang out.

Remember that vocal community members don't necessarily represent the whole audience. People who stopped playing, play quietly or never participate in a forum can have important perspectives. Recruit beyond the easiest group to reach, and don't assume the loudest request is the most useful design change.

### Iterative prototyping

You can test a motive without building a complete game. Give people two ways to approach the same small encounter and observe what they do.

For example, in a prototype traversal challenge, one path is technically difficult but direct, while another is safer and offers an interesting discovery. Let players choose and ask why. Revise the routes based on what you learn, and test with a different group. Keep the reward, time cost and information available to players in mind when interpreting the choice.

See [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Aligning Player Expectations Through Iterative Prototyping]].

## Best practices

Treat a player profile as a working hypothesis, not a permanent label. Players' priorities change as they learn, socialize, become tired or find a new activity. An experienced builder in a sandbox may want guidance when they try the combat system for the first time.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Understanding Player Archetypes for Tailored Gaming Experiences\|Understanding Player Archetypes for Tailored Gaming Experiences]] and [[Game Design/Frameworks & Models/Emotioneering Model/Creating Detailed Personas\|Creating Detailed Personas]] to organize what you've learned. Keep the evidence, assumptions and known gaps attached to those profiles.

Before making a design change, identify which motive and which player goal it serves. Be honest about conflicts. Competitive fairness might require restrictions that limit creative expression, while unrestricted cooperation might make a survival challenge less demanding. Test the trade-off against the experience the game is meant to provide.

Don't turn understanding motivation into a way to exploit players' vulnerabilities. Optional purchases should be clear, fair and genuinely optional. A player's decision to spend money or return every day isn't proof that the design is serving them well.

## Test why a player chose an activity

Suppose players spend most of a playtest gathering ore. You intended an exploration game, and someone suggests increasing the reward for discovering landmarks. Before making that change, find out why gathering dominates.

```mermaid
flowchart TD
    A[Observe gathering] --> B[Ask why]
    B --> C[Compare explanations]
    C --> D[Change one rule]
    D --> E[Observe again]
```

| Possible explanation | A small test |
|---|---|
| Gathering is satisfying on its own | Offer an optional area with the same activity and no progression reward |
| Crafting requires too much ore | Reduce the required amount and keep gathering behavior unchanged |
| Players don't notice landmarks | Improve the landmark information without changing rewards |

A participant might enjoy gathering and also feel obligated to do it. Don't force those reasons into mutually exclusive categories. Record competing explanations, then choose a test that could distinguish them.

Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior#Record the sequence\|the observation record]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]].


## Test whether the same goal survives a change in reward

A fictional coastal exploration game gives players a token for visiting each lookout. Three participants all visit five lookouts. One says they want to discover the coastline, another wants the next equipment unlock, and another is following a friend.

| Comparison | Keep constant | Change |
|---|---|---|
| Discovery | Route and view | Whether tokens are granted |
| Equipment goal | Route and token reward | Whether the next unlock requires tokens |
| Social goal | Route and reward | Whether a friend is available to join |

These are separate candidate tests, not a single three-variable experiment. If token removal changes behavior, it does not by itself establish the reason. Ask what the participant was trying to accomplish and whether the available alternative still served that purpose.

A player may value all three activities. Record the reason in the context of the decision instead of turning it into a permanent player type. Use [[Game Design/Frameworks & Models/Emotioneering Model/Understanding Player Archetypes for Tailored Gaming Experiences|player archetypes]] to summarize recurring patterns and [[Game Design/Frameworks & Models/Emotioneering Model/Creating Detailed Personas|personas]] to retain the circumstances and evidence behind them.

## Further reading

- Ryan, Richard M., C. Scott Rigby and Andrew K. Przybylski. [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://doi.org/10.1007/s11031-006-9051-8). Motivation and Emotion, 2006.
- Ryan, Richard M. and Edward L. Deci. [*Intrinsic and Extrinsic Motivations: Classic Definitions and New Directions*](https://doi.org/10.1006/ceps.1999.1020). Contemporary Educational Psychology, 2000.
- Chou, Yu-kai. *Actionable Gamification: Beyond Points, Badges, and Leaderboards*. 2015.
