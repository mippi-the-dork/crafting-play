---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/player-expression-and-constraints/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on allowing players to express intentions through rules, actions and constraints.

Two players complete the same mission. One carefully avoids damage to the town. The other makes the fastest possible rescue. If the game recognizes both approaches, the mission can support different ways of playing without needing two entirely different stories.

Player expression is the opportunity to communicate or act on a preference, style, identity or intention through play. Agency is related, but the two aren't identical. A character's outfit can express a preference without changing the combat rules. An effective emergency repair can change the world without saying much about the player's identity.

## Decide what can be expressed

| Form | Design decision | Example |
| --- | --- | --- |
| Appearance | Which elements can the player combine? | Build a recognizable outfit. |
| Approach | Which methods work in a situation? | Sneak, distract or confront. |
| Priorities | What can the player preserve or give up? | Spend resources protecting people or property. |
| Relationships | Which responses can the player choose? | Reassure, challenge or disagree. |
| Artifact | What can the player make? | Construct a shelter from a limited set of parts. |

These are practical categories for design discussion, not a psychological classification. A game can mix them. Don't infer a person's real values from a fictional decision.

Adam Jerrett, Peter Howell and Neil Dansey's 2020 paper [*Creating Meaningful Games through Values-Driven Design Principles*](https://dl.digra.org/index.php/dl/article/view/1158) consolidates design principles from related research. It asks designers to consider how mechanics, context and choices communicate values. It's a proposed set of design considerations, not a study establishing how a particular choice changes a player's beliefs.

## Design the constraint around the intended expression

Imagine a building game in which every object is free. A player can create any layout within the available space. Add a budget and the task changes. The player now has to decide what matters enough to spend resources on.

Neither design is inherently more expressive. The budget may help make priorities visible, but it may also prevent someone from making the building they want. Decide what kind of expression the feature is meant to support.

> [!TIP] Don't balance everything into the same result
> If two approaches serve different player goals, they don't need identical rewards. Check that each is viable for its intended purpose and that the game communicates the trade-off.

## Practice example: Harbor Relay

A storm is approaching a fictional harbor. The player has three work tokens before the ferry leaves. Restoring the radio uses one token and is required before the ferry can depart. Once the radio is restored, the player can spend the two remaining tokens on optional work.

| Task | Work cost | Effect when completed |
| --- | ---: | --- |
| Restore radio | 1 | Ferry departure becomes available. |
| Repair pump | 2 | The workshop remains dry during the storm. |
| Open shelter | 1 | Waiting residents have a covered place to stay. |
| Light beacon | 1 | The incoming crew has a visible guide to the harbor. |

All effects are deterministic in this paper prototype. Each task can be completed once. Optional tasks are unavailable until the radio is restored. Departure ends the exercise and prevents further work. Work is committed immediately and cannot be undone. If a task costs more than the remaining tokens, reject it without changing state. After radio restoration, the player can depart at any time, even with unused tokens. There is no extra score for unused tokens.

Ask what the player wants to accomplish before evaluating which work is best. Repairing the pump protects equipment. Opening the shelter and lighting the beacon supports people and incoming traffic. Neither choice makes the ferry arrive sooner. Everyone sees the same departure scene.

This exercise deliberately avoids a combined morality or efficiency score. A real game might need an economic value for preserving the workshop. If so, specify it as another consequence instead of treating it as neutral.

See [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Consequences Without Branching]] for recognizing the resulting state and [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] for evaluating whether the choice achieves its intended purpose.

### Don't rank choices that serve different goals

After restoring the radio with three starting tokens, the player can repair the pump or complete both the shelter and beacon. Both consume the remaining two tokens. Repairing the pump protects the workshop, while the other combination provides two different services.

Counting completed tasks makes the second combination look better. That count ignores what each task does. If the intended experience is expressing priorities, don't silently introduce a score that makes one of these choices objectively superior.

In a later test, ask the player what they wanted to preserve before committing. Check which legal options support that intention and whether the response is legible. Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|Testing Player Agency]] to record the result.

## Exercise: change one constraint

Change the initial supply to four work tokens. After repairing the radio, the player can now repair the pump and one other task, or open the shelter and light the beacon with a token left over. They still can't do everything.

Then try five tokens. All tasks are affordable. Observe whether the original decision about priorities still exists. If the goal is meaningful scarcity, five may remove it. If the goal is completing a harbor of the player's own design, the extra freedom may be useful.

> [!EXAMPLE]- Worked answer
> The optional tasks cost four tokens together. With the mandatory radio cost of one, all tasks require five tokens. With three starting tokens, no player can repair the pump and complete either one-token optional task. Increasing the starting amount to four allows those combinations, but not all three optional tasks together. The arithmetic establishes feasibility, not whether a person prefers any of the choices.


## Preserve differences in approach without requiring different objectives

Two players are asked to transport a fragile object across a hazardous room. Both need to deliver it intact. One prefers to disable hazards before moving; another prefers to carry the object through short safe intervals.

A shared objective can support different expressions of risk tolerance, planning and mechanical confidence. The difference lies in how the player achieves it.

| Design element | Preparation approach | Timing approach |
|---|---|---|
| Available action | Disable a hazard | Move during its inactive interval |
| Commitment | Spend time and limited tools | Commit to movement timing |
| Consequence | Safer route afterward | Preserve tools for later |
| Evidence | Hazard remains disabled | Object passes without damage |

If disabling hazards is always free, instantaneous and permanent, the timing approach may have little functional purpose. Some players might still choose it for self-imposed challenge, but the system provides less support for the intended trade-off.

If the goal is expression rather than competitive balance, approaches don't need identical completion times or resource outcomes. They need enough support that the player can intentionally pursue the kind of experience they value.

Test whether players recognize both approaches before committing. Ask whether their choice reflects a preference, a misunderstanding or the belief that one option is mandatory.

Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|agency testing]] to separate intended expression from actual consequences and [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|meaningful decisions]] to inspect the constraints.

## Further reading

- Jerrett, Adam, Peter Howell and Neil Dansey. [*Creating Meaningful Games through Values-Driven Design Principles*](https://dl.digra.org/index.php/dl/article/view/1158). DiGRA, 2020, Consolidated Design Principles.
- [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|Meaningful Decisions and Trade-offs]]
- [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]]

## Recognize the player's priorities without prescribing their value

Harbor Relay allows the player to protect a workshop, open a shelter or guide an incoming crew. Its departure scene is shared, but the optional task outcomes differ. If the game shows only that the ferry departed, much of the player's chosen expression is lost from the presented result.

A consequence can be acknowledged without turning it into a score.

| Completed optional work | Possible observable evidence |
|---|---|
| Pump | Workshop equipment remains dry |
| Shelter | Waiting residents move under cover |
| Beacon | Incoming crew receives a visible guide |
| None | Ferry departs; optional work remains incomplete |

Keep these consequences consistent with the original deterministic rules. Don't claim the beacon guarantees another rescue or that the shelter guarantees everyone's safety if those outcomes have not been defined.

Compare a shared departure scene with a shared scene that reflects the completed work through environmental state and dialogue. The underlying task budget and ending conditions remain identical. Ask players whether the result reflects what they were trying to accomplish.

An additional distinction matters in repeated play. If the game rewards all optional work through one shared progression currency, the player may optimize that currency instead of pursuing the priorities the original exercise was meant to support. That may be appropriate for the game, but it's a different incentive structure.

Test a version without the aggregate reward before adding one. Record intended priorities, selected tasks, actual effects and the player's interpretation. A player can make the same choice for several reasons, so don't assign a personality or real-world value judgment from the outcome alone.

See [[Game Design/Narrative and Quest Design/Consequences Without Branching|consequences without branching]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|agency testing]] for practical methods of recognizing and evaluating the result.

## Interactive exercise: Harbor Relay

```play-lab
harbor-relay
```

Restore the radio, then choose optional work or depart. Compare three, four and five starting tokens. The tool recognizes each completed task separately and provides no aggregate score. Changing the starting budget restarts the exercise; individual actions cannot be undone. The model represents the written deterministic effects, not a prediction of emotional response.
