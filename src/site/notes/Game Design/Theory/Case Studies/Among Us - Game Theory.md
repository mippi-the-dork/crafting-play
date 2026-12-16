---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/among-us-game-theory/","dg-note-properties":{}}
---

> **Status: Polished.** This case study examines standard Classic-mode play in Among Us. Optional role settings and other modes can change the analysis.

Among Us (Innersloth, 2018) gives players an unusual problem. The people who appear to share your goal may be working against you. Information is incomplete, conversation changes beliefs and a safe-looking action may become dangerous depending on where somebody else goes. Compare the role of communication here with the group contributions in the [[Game Design/Theory/Case Studies/Upcoming Case Studies/World of Warcraft - Game Theory\|World of Warcraft case study]], where players can share a goal without having identical personal incentives. See [[Game Design/Multiplayer Design/Asymmetric Gameplay\|asymmetric gameplay]] and [[Game Design/Multiplayer Design/Player Communication\|player communication]] for the design problems behind those interactions.

That's a useful setting for [[Game Design/Theory/Game Theory\|Game Theory]]. This is an analysis of the rules and incentives, not a claim that Innersloth designed the game using a particular mathematical model.

## Game Overview

In Classic mode, Crewmates work toward completing tasks or removing all Impostors. Impostors use elimination, sabotage and deception to prevent that outcome. Meetings give players a chance to share observations, dispute accounts and vote. Maps, vents, tasks, sightlines and optional information tools change how much evidence is available. Different role settings can permit actions that would otherwise appear suspicious.

The two teams have different information and actions. In standard Classic play without special roles, an Impostor knows who the other Impostors are, while a Crewmate begins without reliable knowledge of everyone else's allegiance. A player might know they saw somebody enter a room, but not what happened after they left.

Read [[Game Design/Genre Dissection/Game Genres/Party - Board Games#Social Deduction Games\|social deduction games]] for the genre context. Innersloth's official Among Us game overview describes the basic objectives and voting structure. The dated [June 18, 2024 role and settings update](https://www.innersloth.com/new-roles-enter-the-fray-v2024-6-18--emergency-meeting-38/) documents a Core preset without additional roles and configurable role probabilities. It is a historical example of how the rules governing evidence can change, not an exhaustive list of current roles.

## Game Theory Analysis of Among Us

### Nash Equilibrium in Among Us

A [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] is a profile of strategies in which no player can improve their expected payoff by changing their strategy alone. It isn't a balance between aggression and caution, and there isn't one universal equilibrium for an entire match. The available actions, beliefs, settings and other players' strategies all matter.

#### Impostor Strategy

An Impostor can pretend to work on a task, participate in conversation, eliminate an isolated player or use sabotage to interrupt the crew's activity. The best response depends on who might observe the action, how close the crew is to victory and whether the Impostor can survive a meeting afterward.

#### Crewmate Strategy

A Crewmate can spend time completing tasks, observing other players or sharing information. Grouping may reduce exposure to isolated attacks, but it can also delay progress at separate task locations. A meeting can reveal evidence while creating a chance of ejecting the wrong person.

Consider a simplified encounter with one Impostor deciding whether to attack an isolated Crewmate and another Crewmate deciding whether to check that area.

**Hypothetical model:** Both choose without seeing the other's action. Higher payoffs are better. Values describe the Impostor's and observer's local objectives, not match-winning probabilities or game data.

| Impostor / Observer | Check | Continue tasks |
|---|---:|---:|
| Attack | (-2, 3) | (4, -3) |
| Wait | (1, -1) | (0, 2) |

If the observer checks, waiting is better for the Impostor (1 instead of -2). If the observer continues tasks, attacking is better (4 instead of 0). The observer prefers checking when the Impostor attacks (3 instead of -3) and continuing tasks when the Impostor waits (2 instead of -1).

No cell is a mutual best response. In this specific model, a mixed equilibrium exists: the Impostor attacks one-third of the time, and the observer checks four-sevenths of the time. These are calculated from indifference between the two available actions, not recommended real strategies. Actual matches contain more actions, different information and changing circumstances.

#### Calculate the mixed equilibrium

Let $p$ be the probability of attacking and $q$ the probability of checking. For the Impostor to randomize between attacking and waiting, both choices must yield the same expected payoff given $q$.

$$-2q + 4(1-q) = q$$

Solving gives $q=4/7$. For the observer to randomize between checking and continuing tasks, the corresponding equation is:

$$3p - (1-p) = -3p + 2(1-p)$$

Solving gives $p=1/3$. Each probability makes the other participant indifferent between their two actions. Changing even one payoff may change both strategies or eliminate the mixed equilibrium entirely. See [[Game Design/Theory/Nash Equilibrium|Nash Equilibrium]] for the general method.

### Zero-Sum and Non-Zero-Sum Dynamics

#### Zero-Sum Aspects

Treat each team as one player and score victory as +1 and defeat as -1. Under standard mutually exclusive win conditions, the terminal contest is zero-sum in this model.

That doesn't mean every task, kill or vote transfers an equal amount of value between people. See [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]].

#### Non-Zero-Sum Elements

Two Crewmates can improve their shared chance of winning by exchanging information or completing complementary tasks. Impostors can help one another too. Personal enjoyment, reputation and willingness to play another round also aren't restricted to a fixed-sum outcome.

## Cooperative vs. Non-Cooperative Gameplay

### Cooperative Play Among Crewmates

Crewmates have a shared win condition but may disagree about what evidence means. Sharing reliable observations and coordinating responses can help them make decisions together. They don't need to agree on every action.

### Non-Cooperative Play of Impostors

Impostors oppose the crew but can coordinate within their team. In the formal sense, [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|non-cooperative game theory]] models individual strategy choices without requiring enforceable agreements. Teamwork does not automatically place a game in cooperative game theory.

### Repeated Game Strategies

#### Learning and Adaptation

Players learn common routes, meeting conventions and each other's habits across matches. Meetings within a single match are stages of a larger game, whereas repeated matches with the same people can be modeled as repeated interactions. Role reassignment changes what can be inferred.
 
#### Trust Building

A player with a reputation for accurately reporting events may be believed more readily. But their previous behavior doesn't establish their current role. A rule that increases the chance of an Impostor assignment after repeated Crewmate assignments could reveal information about the next round. This is an illustration of why allocation rules matter, not a description of the actual assignment algorithm.

## Risk and Reward in Among Us

### Risks and Rewards for Impostors

An attack can reduce the number of opposing players but leave evidence. Sabotage can create an urgent competing objective, and using it predictably can make movement easier to infer. Assess the impact on information as well as the number of surviving players.

### Risks and Rewards for Crewmates

Investigating suspicious activity trades task time for evidence. Reporting a body or calling a meeting can create a chance to remove an Impostor, but a rushed accusation can produce the opposite outcome.

## Building and Balancing Game Strategies

### Impostor Strategy

Prototype what an Impostor can accomplish before being seen, not just the attack cooldown. Travel time, sight range, vents, sabotage timing and the crew's capacity to compare accounts all change the value of an opening.

### Crewmate Strategy

Give the crew several ways to obtain useful evidence. Don't make a single visible action conclusive unless the chosen settings intend that. A changing role configuration needs readable rules so a player understands whether an observed action is even possible for their teammates.

### Decision Trees and Strategic Planning

#### Decision Making for Impostors

- If an opportunity appears, assess who could observe it.
- If the action leaves credible evidence, decide whether another action or waiting is preferable.
- After an action, account for how others can investigate or challenge earlier claims.

#### Decision Making for Crewmates

- Observe an event and separate what was seen from what was inferred.
- Decide whether responding immediately or gathering more evidence changes the risk.
- At a meeting, compare the information and vote, skip or withhold judgement as permitted by the rules.

Neither tree is an optimal solver. Both expose the points where information changes available decisions.

## Ensuring Fair Play and Competitiveness

### Game Mechanics for Balance

Vary kill cooldown, task counts, visibility and meeting rules independently before testing combinations. If every crew clusters indefinitely, inspect the incentives before reducing the amount of information players can gather. If attacks become nearly impossible, see whether the maps offer other meaningful opportunities.

### Random Role Assignment

Role assignment creates hidden information. Don't expose role probabilities through predictable allocation unless that's an intentional part of the game. Review how optional roles alter what players reasonably expect.

### Influence of Player Behavior and Psychology

#### Bluffing and Deception

Bluffing can work because a statement is not itself proof. A credible alibi depends on other players' observations or on a rule that makes the statement harder to fake. This is a signaling problem, not certainty about human psychology.

#### Social Dynamics and Alliances

Established friend groups, quiet players, language barriers and differences in verbal confidence can influence discussion. Test with strangers as well as experienced groups. Deception inside the game is separate from harassment, exclusion or collusion outside it.

## Player Engagement through Interactive Design

### Social Interaction

Conversation is a core interaction. Give participants accessible communication, enough time to contribute and a way to report disruptive behavior. A strong speaker shouldn't automatically become the most reliable source of information.

### Real-Time Decision Making

Movement and meetings create a rhythm between uncertain observation and deliberate interpretation. The space needs to support both. See [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|emotional pacing]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] for ways to examine feedback and information under pressure.

## Feedback Mechanisms and Learning

### Post-Game Analysis

Ask players what they believed before an ejection or elimination and what changed their minds. Compare those reports with a lawful observation of the match. A wrong conclusion based on plausible evidence is different from a conclusion based on a misunderstood role rule.

### In-Game Feedback

Use task feedback, meeting results and clear role information according to what the settings are intended to reveal. Avoid exposing hidden information inadvertently through the interface.

| Playtest question | Evidence to collect |
|---|---|
| Is information useful? | Observations cited during meetings and whether players distinguish fact from inference |
| Are choices meaningful? | Task activity, grouping, sabotage, voting and alternate approaches |
| Are both teams able to respond? | Win rates by settings, map, experience and role composition |
| Is social play accessible? | Participation, communication barriers and moderation incidents |

## Evidence should change suspicion, not settle it

Imagine a social deduction prototype with four possible suspects, exactly one of whom is secretly hostile. Before seeing any evidence, you assign each suspect a 25% chance of being hostile.

You then see a suspicious action from one suspect. For this fictional example, assume a hostile player would produce that clue 80% of the time and an innocent player would produce it 20% of the time.

The final column is the joint probability of the role and the clue.

| Role | Prior | Clue chance | Joint |
|---|---:|---:|---:|
| Hostile | 0.25 | 0.8 | 0.20 |
| Innocent | 0.75 | 0.2 | 0.15 |

Given the clue, the chance the suspect is hostile is 0.20 / (0.20 + 0.15), or about 57%. This is Bayes' rule, a way to update a probability using new evidence.

The clue is informative but isn't proof. It matters how often innocent players have legitimate reasons to behave suspiciously. The probabilities here aren't measured from Among Us, and you shouldn't assume separate clues are independent of one another.

Test what changes when a clue is shared privately, announced to the group or revealed after a vote. Record false accusations separately from correct identifications. A clue that everyone interprets the same way may still introduce a poor social dynamic if the group has no useful way to investigate further.

See [[Game Design/Mathematics for Game Designers/Probability and Random Events\|probability]] and [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|social design practice exercise]].

## Distinguish evidence from confidence

In a fictional hidden-role exercise, a player reports seeing someone leave a room. A second player reports where the group was gathered. Neither statement directly establishes the hidden role.

| Information | What it can establish |
|---|---|
| Observed movement | A player changed location. |
| A reported movement | Another player claims a movement occurred. |
| A confident accusation | The speaker is willing to endorse a conclusion. |

Test a meeting with the same roles and task results but different access to observations. Record what each participant actually knew before the discussion. A high-confidence accusation is not necessarily better evidence than an uncertain observation. See [[Game Design/Theory/Brief History of Game Theory in Game Design#Which historical ideas belong in your design toolkit?\|the incomplete-information discussion]].

## Test whether two clues are really two pieces of evidence

Return to the earlier example with a 25% prior and a clue that is four times as likely under the hostile role as under the innocent role. If a second clue has the same likelihood ratio and is conditionally independent of the first given the suspect's role, the posterior odds become $16:3$, or $16/19$ (approximately 84.2%).

But two players repeating the same observation don't provide two independent observations. If the second utterance merely repeats the first, the original 57.1% result doesn't change in this model. The actual relationship depends on how evidence was produced.

| Variation | What to observe |
|---|---|
| One private observation | Whether the observer distinguishes inference from fact |
| Two independent observations | Whether their accounts address different events |
| One observation repeated publicly | Whether repetition is mistaken for corroboration |
| Role confirmation disabled | Whether players reconsider earlier assumptions without confirmation |

Use the same fictional hidden roles when comparing these variants, and don't introduce actual misconduct into the session. Change what the players can know rather than changing who is guilty. Measure correct and incorrect identifications, participation and whether players can explain their reasoning.

## Test whether the same clue means the same thing under different rules

Return to the fictional four-suspect example with one hostile player. The prior probability that a particular suspect is hostile is 25%. A hostile player produces the clue 80% of the time.

Now compare three rule configurations that change how often an innocent player can produce that same clue. The observed action itself has not changed.

| Clue probability for an innocent player | Chance the clue appears | Chance the suspect is hostile given the clue |
|---:|---:|---:|
| 10% | 27.5% | 72.7% |
| 20% | 35% | 57.1% |
| 40% | 50% | 40% |

The last configuration makes the clue less diagnostic, even though hostile players produce it just as frequently. A player who learned its meaning in the first configuration may draw an unjustifiably strong conclusion in the third.

These are invented probabilities, not measurements of Among Us roles or settings. The design problem applies to a hidden-role prototype in which a new legitimate ability makes a formerly unusual action more common.

Define which actions each role can perform, communicate the enabled rules before play and preserve the intended secrecy of individual assignments. Test experienced players switching between configurations as well as newcomers learning each configuration. Record the observed action, the applicable rule, the player's interpretation and the eventual identification. A correct guess doesn't establish that the player understood the evidence.

For a controlled paper exercise, use 40 fictional cases per configuration: 10 hostile and 30 innocent. In each, eight hostile cases produce the clue, while three, six or twelve innocent cases do. Give learners the cases and ask them to explain why the same clue supports different conclusions. See [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue design]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|testing player understanding]].

### References

Innersloth, [*Among Us* official game overview](https://www.innersloth.com/games/among-us/) and [*FAQ*](https://www.innersloth.com/faq/). John Nash (1950), [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48). For a formal introduction to incomplete information, see Osborne and Rubinstein's [authorized textbook contents](https://www.economics.utoronto.ca/osborne/cgt/TOC.html), section 2.6. The case study's probabilities are fictional. See [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]] for further study of repeated interactions.
