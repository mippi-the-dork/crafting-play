---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/meaningful-decisions-and-trade-offs/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on comparing choices, costs and consequences.

A player choosing between two buttons isn't necessarily making an interesting decision. If one button produces a better result under every relevant condition at the same cost, the other may be an inferior option for players pursuing that particular result. [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|Narrative agency]] examines trade-offs where the consequences are expressed through characters and story rather than numerical rewards alone. [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|Scarcity and resource management]] examines why a limit can support a choice or make an action so costly that players avoid it. [[Game Design/Combat Design/Defense and Counterplay\|Defense and counterplay]] examines trade-offs between avoiding a threat, absorbing it and committing to an attack. [[Game Design/Puzzle Design/Reasoning Discovery and Experimentation\|Puzzle reasoning]] examines choices that produce useful information even when they do not immediately advance the objective.

A meaningful decision changes something the player cares about. That might be the likelihood of surviving, the story they want to tell, the amount of time they spend or the kind of character they want to play. The game doesn't need to judge every choice by the same standard.

## Build the choice around a situation

Consider a damaged relay station. The player has time to repair it properly, but a storm is approaching. They can spend their last spare fuse to restore power quickly, repair it with a slower method or leave before the storm hits.

| Option | What the player gains | What they give up | When it might make sense |
|---|---|---|---|
| Use the fuse | Fast, reliable repair | A scarce spare part | Escape time is limited |
| Repair manually | Preserve the fuse | Time and exposure | The storm is still far away |
| Leave | Avoid immediate danger | The station remains offline | Survival matters more than the job |

The value of each option depends on the current [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|game state]] and what the player is trying to achieve. If all three choices can be used in different circumstances, the designer can build situations without inventing three unrelated systems.

## Costs, benefits and opportunity cost

A cost doesn't have to be a resource deducted from an inventory. It can be commitment, positioning, attention or access to another option. Opportunity cost is the value of the best alternative you give up. It depends on which alternatives are actually available and how you value them.

A player who chooses to reload now gives up the chance to shoot during that time. A player who spends their construction budget on a bridge gives up some of the defenses they could have built. These costs can matter even when a game has no currency.

The consequences need to be relevant. Spending five coins out of a million might technically be a cost, but it probably won't change behavior. Costs and rewards should be assessed against the rate at which the player earns and uses them. See [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|resource flows]].

## Readable decisions aren't necessarily easy decisions

A player should be able to understand enough about the options to make a decision that reflects their intent. That doesn't mean giving them the exact answer. A detective game can hide the culprit while providing clues that make competing theories reasonable. A player can choose a route through a dangerous area without knowing precisely where every enemy is hiding.

Separate three questions.

- What is the player allowed to know before committing?
- What will they learn after committing?
- Can they use what they learned the next time?

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] is useful here because it treats communication as part of the rule itself. [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|Uncertainty]] can help create tension, but withholding a rule the player needed to understand isn't the same thing as uncertainty about an outcome.

## Dominance, preference and deliberate constraints

An option weakly dominates another under a given objective if it is at least as good in every relevant situation and better in at least one. Strict dominance requires it to be better in every relevant situation. Define the objective and the situations before applying those labels. If two weapons have identical costs and handling but one does more damage against everything, damage-focused players have little reason to choose the weaker one.

Don't assume that every player shares that objective. Someone might choose a weapon for its sound, appearance or the challenge it creates. A story decision can be meaningful without optimization. [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|Player fantasy and motivation]] helps explain why different players value different outcomes.

Sometimes removing a choice is an intentional design move. A horror sequence might force the player to hide instead of fight. The question is whether the constraint supports the experience or simply takes away an action the player reasonably expected to have. See [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|player agency]] and [[Game Design/Frameworks & Models/Emotioneering Model/Crafting and Navigating Player Expectations\|player expectations]].

## Strategic decisions

When players or other decision-making agents influence each other's outcomes, [[Game Design/Theory/Game Theory\|game theory]] offers tools for examining strategies and incentives. Picking a build in a single-player game doesn't automatically require a game-theory model. A multiplayer opponent responding to your build creates a different problem.

Check whether cooperation, competition, coordination or incomplete information actually matters before reaching for a formal model.

## Exercise: improve an unused option

Pick a choice in a prototype. Record ten decisions, including the situation and why the player chose what they did. If an option never gets used, first check whether it was understood and available. Then test whether it has a useful situation, an acceptable cost and a distinguishable result.

Try changing the situation before buffing the option. A short-range tool could be perfectly tuned for spaces that your level never provides.

## Make judgment matter without forcing a correct answer

A courier game promises the experience of handling a difficult delivery with care. Give the player a short route across exposed terrain and a longer route with stable footing. The package can be damaged but not destroyed by a single small mistake.

| Situation | Fast route | Stable route |
|---|---|---|
| The weather is calm | Shorter travel, manageable exposure | Longer travel, predictable handling |
| Strong wind affects the exposed section | More difficult to keep cargo stable | Less exposure |
| The player has learned the short route | Can use their knowledge to reduce risk | Remains a predictable alternative |

There doesn't have to be one best route in every situation. If the short route never risks damage, the apparent choice might disappear once players learn that fact. If the stable route consumes no meaningful resource and carries no downside, that might be equally dominant.

The test isn't whether players divide evenly between the two routes. It is whether their reasons change as conditions change. A careful player may prefer the stable route in both situations and still be fulfilling the intended fantasy.

A feature can add difficulty without adding a relevant decision. A random obstacle that cannot be anticipated may make deliveries less reliable but tell us nothing about the player's ability to judge risk.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#The same action can serve two different fantasies\|player fantasy and motivation]] and [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|randomness and fairness]].

## Compare choices against the player's objective

An option can be inferior for speed but valuable for protecting another resource. In [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints\|Harbor Relay]], repairing a pump and opening a shelter serve different purposes. Neither is a universal best answer. If the mission later rewards only speed, the reward structure may contradict the reasons the optional work was introduced. Review the intended player goals before making every alternative compete on one number.

## Inspect a choice using more than one measure

Compare three fictional routes that differ only in travel time and resources spent.

| Route | Time (s) | Cells spent |
|---|---:|---:|
| A | 30 | 2 |
| B | 45 | 1 |
| C | 50 | 2 |

If less time and fewer cells are both desirable, A weakly dominates C under these two measures: it is faster and uses the same number of cells. A and B don't dominate each other. The player who values the spare cell may prefer B. Add a new objective, such as rescuing an NPC along C, and the comparison may change.

```mermaid
xychart-beta
    title "Travel time by route"
    x-axis ["A","B","C"]
    y-axis "Seconds" 0 --> 60
    bar [30,45,50]
```

Use the table to retain the second measure. The time chart alone cannot determine the preferred route.

## Find the value of changing your mind

A fictional vehicle approaches a fork. The shorter route has an unknown hazard; the longer one offers reliable progress. A lookout can reveal a useful cue, but it consumes time. It matters whether the player can act on that cue before committing to a route.

Separate three choices: select a route without scouting, scout then choose a route, or commit to a route that can't be reversed. If the information arrives after commitment, it may help a future attempt but won't help this one.

> [!TIP] Don't give information after the decision it was meant to support
> Test when players first understand the cue and when the last useful opportunity to respond occurs. A readable warning can still arrive too late.

See [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Legend of Zelda - Breath of the Wild - Game Theory#Scouting doesn't have to be perfect|the scouting example]] to compare imperfect information with perfect information under an explicit payoff model.

## Check which choices are available before comparing their value

Use the original [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise#Setup and rules|Signal Station rules]]. You have one action to collect each cache, one optional recharge and a required exit. Compare A, C, Exit with B, C, Exit.

| Route | Energy left | Time left | Salvage |
|---|---:|---:|---:|
| A, C, Exit | 1 | 0 | 6 |
| B, C, Exit | 0 | 1 | 7 |

Both win. The baseline has no bonus for spare reserves or extra salvage. If you introduce a score for finishing with the most salvage, the second route scores higher. If you introduce a requirement to leave with at least one energy, it no longer qualifies. B, C, Recharge, Exit does qualify, finishing with two energy, zero time and seven salvage.

The scoring rule and the eligibility rule are different changes. Test which routes remain available before asking players whether an option feels worth taking. This is a paper comparison, not evidence of player preferences.


## Examine dominance across a range of situations

A game offers two tools for opening a blocked passage. The cutter consumes two energy and takes four seconds. The charge consumes four energy and takes one second. Both open the same supported passage.

| Situation | Cutter | Charge |
|---|---|---|
| 3 energy, 5 seconds available | Feasible | Infeasible |
| 5 energy, 2 seconds available | Infeasible | Feasible |
| 5 energy, 5 seconds available | Feasible | Feasible |

When both are feasible, neither dominates the other on energy and time alone. One preserves energy and the other preserves time. The player's priorities determine which is preferable.

Now suppose an upgrade makes the charge consume one energy while retaining its one-second duration. Under the stated model, it uses less of both resources and produces the same outcome. It dominates the cutter whenever the cutter is feasible, unless another relevant constraint changes.

That might be intentional if the charge replaces an obsolete tool. It is more concerning if the designer expects both tools to remain useful at the same progression stage.

Inspect the situations players actually encounter. Two theoretically distinct tools may still produce one repeated choice if time is never scarce or energy is always plentiful. Conversely, an apparently inefficient tool may be valuable when another resource becomes limiting.

Don't invent a drawback merely to make a balance table symmetrical. Establish what role the tool should serve and whether the game's encounters create a reason to use it.

See [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics|balancing]] and [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints|expression and constraints]].

## Compare the value of information before committing

A player can spend two seconds inspecting a locked chest before choosing whether to use their only key. Half the chests contain a useful upgrade; the rest contain a reward worth less than keeping the key. If inspection reliably reveals the contents, the player can reserve the key for a worthwhile chest.

The inspection is a decision with its own cost. In a safe room, spending two seconds may be trivial. During pursuit, those seconds might matter more than the key. If inspecting every chest is effectively free and always beneficial, consider revealing the information directly rather than requiring a repeated interaction.

Test three situations: unlimited inspection time, a meaningful deadline and unreliable information. Record whether players inspect, what they learn and how it changes their commitment. See [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness|uncertainty]] for the distinction between information the player lacks and outcomes that have not yet been determined.

## Further reading

- Katie Salen Tekinbaş and Eric Zimmerman, [*Rules of Play: Game Design Fundamentals*](https://mitpress.mit.edu/9780262240451/rules-of-play/) (2003).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- Greg Costikyan, [*Uncertainty in Games*](https://mitpress.mit.edu/9780262527538/uncertainty-in-games/) (2013; linked paperback edition, 2015).
