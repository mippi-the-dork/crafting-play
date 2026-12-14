---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/progression-curves-and-gates/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to progression pace, unlock conditions and player capability.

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

### Compare progression requirements with the activities that earn them

Consider three successive unlocks at cumulative experience totals of 100, 250 and 450. A fictional player earns 50 experience per completed activity, retains all experience and starts at zero. The unlocks occur after two, five and nine activities. The intervals between unlocks are two, three and four activities.

Now introduce an alternate activity worth 75 experience. If a player completes only that activity, the unlocks occur after two, four and six completions. The unused experience carries forward in both cases.

| Cumulative requirement | At 50 per activity | At 75 per activity |
|---:|---:|---:|
| 100 | 2 | 2 |
| 250 | 5 | 4 |
| 450 | 9 | 6 |

The threshold curve is unchanged, but the experienced progression rate differs. If the activities take different amounts of time, completion count is not sufficient to compare them either.

A progression gate may be intended to give players practice with a particular mechanic. Awarding equivalent experience for an unrelated activity can undermine that intention if experience is the only requirement. An explicit capability or demonstrated task may be more appropriate.

Test the earned progression from several supported activity mixes, including a player who explores optional content first. Identify whether the gate is measuring investment, participation or actual capability. These are different design goals.

## Place gates where they serve the experience

A gate is a condition that restricts access. It can be a resource payment, demonstrated ability, completed quest or world state. A resource gate can pace acquisition, but it doesn't demonstrate mastery unless the way to earn the resource actually requires that mastery.

If every player must unlock one specific upgrade to finish a section, make the requirement and recovery path clear. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest dependencies]] for state-based access.

## Show the next useful goal

The player doesn't need a chart of every future reward. They do need enough information to plan. [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression transparency]] explores how to communicate requirements, progress and available choices.

## Exercise

Create a five-step progression route. Estimate the time for three player profiles, including a player who struggles with the earliest activity. Identify the first gate that becomes a disproportionately large delay. Try changing earnings, requirements or the activity itself and compare results.

## Check the experience at progression milestones

A game's first hour might support its player fantasy while the last hour quietly changes it. That change is not necessarily undesirable, but it should be a deliberate choice.

For Marsh Warden, define three test snapshots before building the entire campaign.

| Snapshot | What the player knows or can do | Representative problem |
|---|---|---|
| Early | Identify one behavior and use a basic tool | Reopen a short footbridge |
| Middle | Compare behaviors and choose from several tools | Plan a crossing with more than one creature nearby |
| Late | Combine knowledge and equipment across several jobs | Restore a larger route with changing conditions |

```mermaid
flowchart TD
    A["Learn a rule"] --> B["Apply the rule"]
    B --> C["Combine rules"]
    C --> D["Choose a wider plan"]
```

Give all three snapshots to testers with the knowledge required to participate. A new player dropped into the late version without learning the rules may be testing onboarding rather than progression. Use experienced testers or provide a short practice period.

If the middle snapshot works but the late snapshot is only a series of longer resource requirements, ask whether the player's judgment has actually grown in importance. An improved tool or numerical bonus isn't a problem on its own. The question is what the player has become capable of doing.

If the design changes toward managing other wardens, establish a new testable promise for that activity. Don't assume the audience will feel the same kind of fulfillment from directing a team as from acting in the field.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Advanced Systems and Economy Design/Upgrade Systems#Preserve the work that makes mastery meaningful\|upgrade design]].

## Interactive exercise: preserve a route to the gate

You have five investment points. Mobility, Power and Bridge each cost two. The gate costs three and requires Mobility or Bridge. Purchases are permanent, and no further points can be earned in this fixture.

```play-lab
progression-route
```

Try Power first. It is affordable, but it leaves no affordable route through the gate. Reset and try Mobility or Bridge. Both support completion. A legal purchase is not necessarily compatible with the remaining progression requirement. In a real game, decide whether the player should be warned, allowed to recover or intentionally accept that commitment.

## Further reading

- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).
- Joris Dormans, [*Integrating Emergence and Progression*](https://dl.digra.org/index.php/dl/article/view/593) (2011).

Use [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|growth curves]] and [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|functions and graphs]] to compare progression values over the entire supported range.

Time-bounded progression adds missed weeks and returning players to the design problem. See [[Game Design/Live Game Design and Operations/Seasonal Design and Progression\|Seasonal Design and Progression]] and [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]].

## Exercise: compare affordability with completion feasibility

The progression tool now lists the currently affordable purchases that preserve a winning continuation. At the start, Mobility and Bridge preserve completion; Power does not. Power remains selectable because the fixture deliberately permits irreversible mistakes.

Buy Mobility and inspect the list again. Gate is now the only purchase that preserves completion. Buying Bridge instead consumes points without satisfying the remaining gate cost.

Use this analysis as a designer-facing diagnostic. Revealing every safe purchase to a player may undermine the planning experience. Decide separately what warnings or recovery mechanisms the actual game needs.

## Compare incremental requirements with milestone arrival times

A fictional progression path requires 10, 20 and 30 experience for three consecutive upgrades. Players earn eight experience per completed activity, unused experience carries forward and upgrades do not consume an activity.

| Upgrade | Cumulative requirement | Earliest completed activities |
|---|---:|---:|
| First | 10 | 2 |
| Second | 30 | 4 |
| Third | 60 | 8 |

The intervals are two, two and four activities, not two, three and four. Carryover makes rounding each incremental requirement independently incorrect.

At the third milestone the player has earned 64 experience and retains four after paying all three costs. If experience instead resets at each milestone, the same costs require nine activities and some earned experience is lost. That is a different progression rule.

Plot cumulative requirements against cumulative earnings and inspect arrival times at important gates. If players can choose activities with different yields, compare reachable routes rather than assuming a single average rate. See [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns|growth curves]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives|complete activity rewards]].
