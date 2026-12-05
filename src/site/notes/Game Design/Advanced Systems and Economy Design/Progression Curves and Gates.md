---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/progression-curves-and-gates/","dg-note-properties":{}}
---

> **Status: Under Review.** Working guide to progression pace, unlock conditions and player capability.

A player gains three levels in the first hour and then plays five hours without unlocking anything new. That might fit a game about mastering a fixed toolkit. If the promise was a steady series of new choices, the pacing is probably working against the promise.

Progression is change over time in access, capability, knowledge or status. A progression curve is a model of how one of those quantities changes. It isn't necessarily a rising experience-point number.

## Define what grows

| Type | Example | Risk |
|---|---|---|
| Vertical | More health or stronger attacks | Old equipment or encounters become irrelevant. |
| Horizontal | New tools with different uses | Options overlap or become hard to learn. |
| Access | New region or activity | Required gates become repetitive chores. |
| Skill | Player improves at a mechanic | Numeric progression can hide actual mastery. |

A game can support all four. Keep the curves separate so you can tell which one a change affects.

## Calculate incremental and cumulative costs

Suppose levels after the starting level require increasingly more experience. Players carry unused experience forward.

| Level reached | XP needed since last level | Total XP from level 1 |
|---|---:|---:|
| 1 | 0 | 0 |
| 2 | 100 | 100 |
| 3 | 150 | 250 |
| 4 | 200 | 450 |
| 5 | 250 | 700 |

If earnings average 50 XP per successful activity, reaching level 5 takes 14 such activities under those assumptions. If activities pay more at later levels, calculate each stage separately. A single average can hide an early bottleneck.

A constant increment in XP cost produces a growing cumulative threshold. An exponential cost grows by a multiplier, rather than a fixed addition. Neither is inherently better. Compare expected effort against the pacing you want, then test actual players.

Bars represent the incremental XP cost. The line is cumulative XP. Notice how the total grows faster even though each next cost increases by a fixed 50 after level 2.

```mermaid
xychart-beta
    title "XP by level"
    x-axis "Level" [1, 2, 3, 4, 5]
    y-axis "XP" 0 --> 750
    bar [0, 100, 150, 200, 250]
    line [0, 100, 250, 450, 700]
```

## Place gates where they serve the experience

A gate is a condition that restricts access. It can be a resource payment, demonstrated ability, completed quest or world state. A resource gate can pace acquisition, but it doesn't demonstrate mastery unless the way to earn the resource actually requires that mastery.

If every player must unlock one specific upgrade to finish a section, make the requirement and recovery path clear. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest dependencies]] for state-based access.

## Show the next useful goal

The player doesn't need a chart of every future reward. They do need enough information to plan. [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression transparency]] explores how to communicate requirements, progress and available choices.

## Exercise

Create a five-step progression route. Estimate the time for three player profiles, including a player who struggles with the earliest activity. Identify the first gate that becomes a disproportionately large delay. Try changing earnings, requirements or the activity itself and compare results.

## Further reading

- Ian Schreiber and Brenda Romero, *Game Balance* (2021).
- Joris Dormans, *Integrating Emergence and Progression* (2011).

Use [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|growth curves]] and [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|functions and graphs]] to compare progression values over the entire supported range.

Time-bounded progression adds missed weeks and returning players to the design problem. See [[Game Design/Live Game Design and Operations/Seasonal Design and Progression\|Seasonal Design and Progression]] and [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]].

