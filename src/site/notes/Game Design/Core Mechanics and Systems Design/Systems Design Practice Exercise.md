---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/systems-design-practice-exercise/","dg-note-properties":{},"title":"Systems Design Practice Exercise"}
---

> **Status: Polished.** Original paper prototype and exercises created for Crafting Play. The initial rules have been checked by enumerating their possible action sequences, not validated with players.

Signal Station is a tiny resource-management game. You can play it with pencil and paper, build it in a spreadsheet or implement it in an engine. The point isn't to turn it into a commercial game. It's to practice defining rules, examining their interactions and changing them with a clear design goal. When you have tested these abstract resource decisions, try [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] to design routes and objectives in a space. [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|Playtesting fundamentals]] can help you plan a session with this prototype. For a longer-horizon resource exercise, [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]] models investment, production and opportunity costs across eight rounds.

## Design brief

You're a technician recovering salvage from a damaged relay station before a storm arrives. The station has three caches. Your suit has limited energy, and you've only got a few actions' worth of time before the station is unsafe. Recover at least six salvage and get out.

The intended experience is having to plan a route, commit to it and reconsider when an action draws down your reserves. There is no combat, movement simulation or random outcome in this first version. That keeps the [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|game state]] small enough to inspect.

## Setup and rules

Write down your starting state. Energy (E) is 6, time (T) is 5 and salvage (S) is 0. Mark the three caches as uncollected and the recharge as unused. There is no spatial travel between caches. Each listed action includes its travel and interaction cost.

| Action | Energy change | Time cost | Salvage gained | Limit |
|---|---:|---:|---:|---|
| A: Sheltered cache | -2 | 2 | 2 | Once |
| B: Exposed cache | -3 | 1 | 3 | Once |
| C: Deep cache | -2 | 2 | 4 | Once |
| Recharge | +2, maximum 6 | 1 | 0 | Once |
| Exit | -1 | 1 | 0 | Ends the game |

On a turn, choose one action. You must have enough energy and time to pay its full costs before it can start. Recharge requires one time but no energy. It adds up to two energy, capped at six, and can only be used once. Mark a cache collected immediately after a successful action.

The player isn't required to keep enough reserves to exit. This is deliberate, so you can investigate what happens when a legal action makes winning impossible. If the player attempts an unavailable action, nothing changes. Exiting ends the game. You win if you've recovered at least six salvage at that point. If you cannot pay for any remaining legal action, or choose to stop without exiting, you lose. Finishing an action with zero time or energy is allowed.

All information is public. The storm is represented by the time counter.

## Play three routes

Record the state after each action. Try these four routes, then compare your results against the table.

- A, C, Exit
- B, C, Exit
- A, B, Exit
- B, C, Recharge, Exit

> [!EXAMPLE]- Reveal the route results
>
> | Route | Energy after exit | Time after exit | Salvage | Result |
> |---|---:|---:|---:|---|
> | A, C, Exit | 1 | 0 | 6 | Win |
> | B, C, Exit | 0 | 1 | 7 | Win |
> | A, B, Exit | 0 | 1 | 5 | Lose |
> | B, C, Recharge, Exit | 2 | 0 | 7 | Win |
>
> Collecting all three caches consumes five time before you exit. You can't pay the exit's time cost even if you could solve the energy problem.
>
> Notice that the first two successful routes trade different reserves. If the only objective is to win, each is equally successful. If the player values salvage beyond the requirement, the exposed cache becomes more attractive. Extra time and extra energy have no scoring value at present. Don't claim one route is objectively best without defining what best means.

## Trace the system

This is a simple resource economy. The actions consume energy and time, while caches provide salvage. Time has no way to recover and therefore limits the number of actions. Energy has one recovery source. The goal depends on salvage and the ability to exit.

Draw three columns for E, T and S. Add a row per action and record the before and after values. Use [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|resource flows]] to identify what enters and leaves each stock.

Then make a state diagram showing where choices become unavailable. A player who collected A and B has E=1, T=2 and S=5. They can exit and lose, or recharge and still lack enough time to collect C and exit. It matters that the game distinguishes an available action from a winning action.

## Run a tuning experiment

Change the exposed cache's energy cost from three to four. Keep everything else the same.

Before testing, make a prediction. B, C and Exit now require a total of seven energy. Without recharging, that route won't work. The player can recover energy after a cache, provided they have enough time for the recharge and remaining actions. The sheltered/deep route remains unchanged.

Play each of the previous routes again, recording the first legal action that differs. Compare B, Recharge, C, Exit with B, C, Recharge, Exit. Both are legal in this variant and finish with E=1, T=0 and S=7.

This is a controlled change, not a decision that the original game was poorly balanced. Use [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|tuning]] to decide whether the extra cost helps the intended experience.

## Distinguish a legal action from a recoverable state

Start from the original E=6, T=5 and S=0. Compare the first steps below. For each, ask whether any sequence of remaining legal actions achieves the goal, not just whether another action can be taken.

| First action | New E, T, S | Example winning continuation |
|---|---|---|
| A | 4, 3, 2 | C, Exit |
| B | 3, 4, 3 | C, Exit |
| C | 4, 3, 4 | A, Exit |
| Recharge | 6, 4, 0 | B, C, Exit |

After A then B, the state is (1, 2, 5). Recharge would leave (3, 1, 5), so the remaining cache C still can't be collected and followed by an exit. That state has legal actions but no winning continuation.

Try finding all winning sequences in the baseline by listing every legal action at each state. Stop a branch at Exit or when no action can be paid for, and don't count invalid attempts as another path. Don't count choosing to stop as a winning sequence.

> [!EXAMPLE]- Check your enumeration
> The original rules admit 10 ordered winning sequences: two orders of A and C without recharge, two orders of B and C without recharge, and six permutations of B, C and Recharge before Exit. A and C with Recharge would require six time in total. Collecting all three caches also leaves no time to exit.

If this exercise is meant to reward planning, deciding which remaining options are viable is part of the challenge. If the player is supposed to be able to recover after every error, the rules need a recovery action or a different failure boundary.

## Add one rule at a time

| Experiment | What to observe |
|---|---|
| Add a hidden cache with a cost revealed by scouting | Does information gathering create a useful decision? |
| Make salvage beyond six affect the final score | Do players prioritize the same route or find a new strategy? |
| Grant a small bonus for spare energy at exit | Does a less lucrative cache now serve a different objective? |
| Change the recharge to a reusable component at several stations | Does the interaction stay readable and does recovery become too easy? |
| Replace fixed cache rewards with a visible probability distribution | Does uncertainty create planning or make failure feel arbitrary? |

You don't need to implement all five. Pick one based on what is missing from the prototype. See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|decisions]], [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|systemic composition]] and [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|uncertainty]] for ways to evaluate those changes.

## Conduct a playtest

Give the rules to someone who hasn't read this chapter. Don't explain a preferred route. Ask them to think aloud while choosing. Watch whether they account for the cost of exiting, notice the recharge limit and understand what counts as winning.

Record their route, starting and ending resources, any invalid attempts and what they expected to happen. Ask what changed their mind during the game. If every player immediately identifies a winning route and follows it without reconsidering, the prototype may need a more interesting conflict or new information. If they lose because they didn't know exiting costs time, improve communication before changing the rules.

Compare the observations to the intended experience with the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check]].

## Optional implementation brief

Build a screen with three cache buttons, recharge and exit. Display the current resource counters, each action's cost and whether it's been used. Invalid actions should explain why they're unavailable. Use a single state update per accepted request. Keep costs and rewards editable so design can change them without rewriting the game.

Write the acceptance tests before building. Include the case where an action uses the last unit of energy, recharge at maximum capacity, attempting the same cache twice and exiting with exactly six salvage. Follow [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|the specification chapter]] to document the rules. The first milestone is a reliable simulation of the paper version, not a finished presentation.


## Variant: introduce a reward for preserving energy

Return to the original Signal Station rules, including the original exposed cache cost of three energy. Preserve the win requirement of at least six salvage and a legal exit. This variant changes scoring only: a winning route scores its salvage plus twice its remaining energy. Losing routes do not qualify for a score.

Enumerate the original ten winning sequences and group them by ending state.

> [!EXAMPLE]- Reveal the scoring comparison
>
> | Route family | Ordered winning sequences | Final E, T, S | Score |
> |---|---:|---|---:|
> | A and C, then Exit | 2 | 1, 0, 6 | 8 |
> | B and C, then Exit | 2 | 0, 1, 7 | 7 |
> | B, C and Recharge, recharge first | 2 | 0, 0, 7 | 7 |
> | B, C and Recharge, recharge after a cache | 4 | 2, 0, 7 | 11 |
>
> Recharging first wastes the recovery because energy starts at its maximum. Recharging after either cache restores two energy. The same actions produce different final reserves depending on their order.

The scoring variant does not change the set of winning sequences. It changes the relative value of their outcomes.

Try a second scoring rule, salvage plus three times remaining time. The B and C route without recharge now scores ten, compared with six for A and C and seven for any B, C and Recharge route.

### Verify the variant

- [ ] Enumerate legal sequences under the original rules.
- [ ] Stop at Exit and exclude losing outcomes.
- [ ] Compare the ending resources against the route families.
- [ ] Confirm that changing scoring does not modify eligibility.
- [ ] Identify the highest-scoring sequences under both policies.

Ask which behavior each scoring rule encourages before running a player test. A player may ignore score entirely if their goal is simply to survive. See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|trade-offs]] and [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops|resource flows]].

## Reading alongside the exercise

- [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|Core Gameplay Loops and Progression]]
- [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|Resource Flows and Feedback Loops]]
- [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]]

## Variant: price recovery without changing the initial objective

Start a separate run of Signal Station using the original rules, including the six-energy maximum, five starting time and six-salvage exit requirement. Change only the energy restored by Recharge. It remains a one-use action costing one time.

Before enumerating the routes, predict whether the recharge will create a new winning route, improve an existing route's ending reserves or have no useful effect.

| Energy restored | Winning ordered sequences |
|---:|---:|
| 0 | 10 |
| 1 | 10 |
| 2 (original) | 10 |
| 3 | 10 |

The set of winning sequences remains the same in these configurations. The original B and C combination can already pay for Exit without recharging. Recharge can improve its reserves, but it cannot make A and C with Recharge fit into the available time. Collecting all three caches still leaves no time for Exit.

Compare B, C, Recharge, Exit under each recovery value. It finishes with zero, one, two or three energy respectively and zero time, with seven salvage. If Recharge is used first, its benefit is lost because the suit starts full.

Now change the energy cost of B to four while retaining the other original rules. Predict how many winning sequences remain for each recharge amount. Check the result against the actual action eligibility rules, not just the total cost of the planned route. A recharge taken too early can be wasted.

> [!EXAMPLE]- Check the second experiment
> With zero recovery, only the two A/C orders win. With recovery of one, two or three, four permutations of B, C and Recharge also win: B-Recharge-C, C-Recharge-B, B-C-Recharge and C-B-Recharge, each followed by Exit. The two recharge-first permutations fail because recovery is wasted at full capacity. The totals are therefore 2, 6, 6 and 6.

This experiment distinguishes a change to ending resources from a change to the feasible route set. If the intended experience is reconsidering a plan under pressure, count the available continuations as well as the final score.

Use [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops|resource flows]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics|tuning]] to explain why increasing recovery alone can have little effect when time is the binding constraint.

## Interactive exercise: Signal Station

```play-lab
signal-station
```

Try the original rules before changing the exposed cache cost, recovery amount or scoring policy. The optional route analysis counts ordered winning continuations, including Exit, not unique ending states. Changing a configuration restarts the run. Undo is a learning aid, not a rule of the original paper game. Stop ends the run without a win. Salvage-only scoring is a comparison aid; the original win condition does not require maximizing salvage.
