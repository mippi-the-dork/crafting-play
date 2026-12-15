---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/progression-transparency/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page introduces progression communication and its relationship to motivation. More progression system breakdowns are planned.

A player should be able to understand how what they're doing relates to where they're trying to go. That doesn't mean showing every number in the game. If a player wants to unlock a new ability, they need enough information to understand what it costs, what qualifies them for it, and whether their current actions are getting them closer. In a shared activity, [[Game Design/Multiplayer Design/Multiplayer Progression\|multiplayer progression]] also needs to explain how progress and credit are assigned to participants. [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information architecture]] considers how to make unlock requirements available where players need them.

In the [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]], progression transparency supports Deliberate Design and Reliable Consistency. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] helps with communicating the rules and state. Progression itself is a separate design problem: what changes in the game over time, and why that change matters to the player. [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|Progression curves and gates]] focuses on those underlying requirements, accumulated costs and unlock timing.

## Ways players progress

Progression isn't always a number going up. It might be a new capability, a changed world, knowledge of how a mechanic works or a social achievement. The [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] can help trace how a new capability changes activities and goals, rather than treating a higher rank as an experience in itself. [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|Core gameplay loops and progression]] looks at how changes in capability can affect repeated activities over time.

| Mechanism | What can change | What the player may need to know |
|---|---|---|
| XP and leveling | Character level, stats or available points | Current XP, threshold, rewards and sources |
| Ability or area unlocks | New actions, tools or places | Requirements and what the unlock enables |
| Challenge and reward | Completed objectives, earned items | Qualifying actions, conditions, reward and restrictions |
| Narrative | Chapters, quest states, relationships | Current objective and meaningful story changes |
| Social or competitive | Rank, reputation, shared goals | What contributes, penalties and resets |
| Adaptive difficulty | Challenge settings or assistance | Whether the game adjusts difficulty and how players can manage it |
| Player mastery | Skill, knowledge and confidence | Useful feedback about performance rather than artificial levels |

Progress bars, milestone notifications and maps are presentation tools, not progression mechanics on their own. A game can combine several progression systems without displaying all of them at the same time.

Adaptive difficulty isn't inherently progression. It changes the challenge in response to rules or observed performance and may be useful for supporting different skill levels. But it can undermine practice or perceived mastery if it silently changes a rule the player is learning. Consider player control, explanation and consistency before using it. It doesn't guarantee a fair or enjoyable challenge.

## Communicate what matters

For each progression system, answer five questions.

1. Where am I now?
2. What can I work toward?
3. Which actions count?
4. What changes when I achieve the goal?
5. What, if anything, might be lost or reset?

Keep rules and their presentation consistent. If a quest says to defeat ten enemies, the count should reflect the actual qualification rule. If assists count too, make that clear. If progression caps for the week, don't leave players guessing why their actions have stopped counting.

### Worked example: unlocking a traversal tool

| State | Player-facing information |
|---|---|
| Locked | Requires three engineering components and a repair station |
| In progress | Two of three components collected |
| Eligible | All components collected, find a repair station |
| Unlocked | Grapple crafted, with a chance to practice its use |
| Used | New routes become accessible, signaled through the world's visual language |

The important feedback isn't the unlock animation. It's what the player can now do differently. [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Creating and Maintaining Consistent Visual Language]] explains how to establish signals for those new routes without adding an icon to every wall.

A game built around discovery may deliberately hide future content. You can communicate a meaningful next step without revealing the story twist, exact reward or location of a secret. Transparency is about informed action, not eliminating mystery.

## Motivation and challenge

An unlock can help a player set a goal. It can also turn an enjoyable activity into work if the reward is the only reason left to do it. In the [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]], competence concerns the experience of effectiveness, autonomy concerns volition, and relatedness concerns meaningful connection. Progression can support those needs, but earning XP isn't the same as becoming competent or having a meaningful choice.

Penelope Sweetser and Peta Wyeth's [*GameFlow: A Model for Evaluating Player Enjoyment in Games*](https://doi.org/10.1145/1077246.1077253) (2005) includes clear goals, feedback, challenges and skills among its eight elements. The paper's initial evaluation concerns expert reviews of two real-time strategy games. Use these ideas as review questions, not a formula that guarantees enjoyment across genres.

Balance reward and effort around what you're trying to encourage. If collecting resources is meant to support exploration, don't make the most efficient way to progress repeating the same short route for hours. If difficulty rises with character stats, make sure the player still has a reason to improve their capabilities or learn new strategies.

## Feedback loops

A progression loop might involve completing a challenge, receiving resources, buying an ability and then attempting a different challenge. The player should be able to connect each step. [[Game Design/Frameworks & Models/DORK Model/Feedback Loop for Creative Choices\|Feedback Loop for Creative Choices]] addresses how meaningful responses can encourage further experimentation.

If a player completes a mission and sees three different currencies increase, ask whether they understand which reward supports which goal. A simple notification is fine when all it needs to communicate is a completed objective. More complex systems may need a breakdown or a place to review history.

Give feedback when progress is earned, explain delays or failures, and make important information available after the notification disappears. Use suitable visual and audio channels, including alternatives that don't depend on color alone.

## Examples from existing games

- *God of War Ragnarök* uses skill unlocks, equipment power and Skill Labors (objectives involving the use of particular skills). The official [PlayStation combat guide](https://www.playstation.com/en-us/games/god-of-war-ragnarok/god-of-war-combat-refresher-course/) and [2022 gameplay tips](https://blog.playstation.com/2022/11/08/10-gameplay-tips-for-god-of-war-ragnarok-power-levels-skill-labors-armor-set-bonuses-and-more) describe these systems. They show how character upgrades and practicing a particular move can coexist. The design question is whether players understand which activity advances which system.
- *Magic: The Gathering Arena* uses ranked tiers and seasonal rewards. Wizards of the Coast's official getting-started and ranked-season material explains the structure. The design question is how to communicate advancement, losses, reset timing and reward eligibility without confusing competitive rank with other progression systems.

These are starting points for analysis, not claims that either implementation works perfectly for all players. More detailed case studies should document the version and actual interface being examined.

## Common problems to look for

| Symptom | What to investigate |
|---|---|
| Players don't know what to do next | Hidden or unclear requirements, conflicting goals |
| Players think their work was lost | Delayed feedback, save failures, reset communication |
| Players farm one activity | Reward rates and repeatability may undermine the intended loop |
| Players unlock abilities but never use them | Poor introduction, redundant abilities or insufficient opportunities |
| Progression feels arbitrary | Inconsistent thresholds, unclear scaling, unsupported expectations |
| Too much information on screen | Competing trackers and notifications, insufficient hierarchy |

Test the system at the beginning, midway through and after a long absence. Ask players to predict what happens if they complete an activity, earn enough XP or fail a challenge. Observe whether they actually understand the relationship between effort and result. For competitive progression, test demotion and season changes too. For narrative progression, test skipped or optional objectives.

Compare those findings with your intended experience and make targeted changes. See [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Aligning Player Expectations Through Iterative Prototyping]] and [[Game Design/Frameworks & Models/DORK Model/Player-Centric Decision Making\|Player-Centric Decision Making]] for the process.

## Handle progress that doesn't count twice

Imagine a cooperative challenge that unlocks a tool after three distinct rescue missions. A player completes missions A and B, leaves the game, then repeats B with a friend. Repeating a mission helps the friend but doesn't advance the first player's unlock.

| Event | Player's progress | Message |
|---|---:|---|
| Complete A | 1/3 | Mission credited |
| Complete B | 2/3 | Mission credited |
| Repeat B | 2/3 | Already credited for this unlock |
| Complete C | 3/3 | Tool unlocked |

If the game only shows a progress bar, the repeated mission looks like a bug. Explain the eligibility rule before players commit their time, and confirm after the mission whether credit was new, already earned or ineligible.

Shared progress adds more edge cases. Can a player join near the end? What happens if they disconnect before completion? Which event writes the persistent credit? Engineering needs to ensure repeated completion messages don't award the same unlock twice, while design defines the actual eligibility rules.

Don't hide these conditions in a long tooltip that nobody sees at the point of decision. Test the mission selection view and the completion screen together. Keep the current state available when players return after an interruption.

Use [[Game Design/Multiplayer Design/Multiplayer Progression\|multiplayer progression]] for shared credit, [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|state ownership]] for implementation boundaries, and [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|the UX practice exercise]] to test whether the player can explain why their progress changed or didn't.

## Show a requirement that changes during play

A field tool unlock requires investigating three unique sites. The player has completed sites A and B and returns to A to finish an optional task. They should see two of three unique sites investigated, even if the optional task grants a new reward.

Now imagine site C becomes unavailable because the player chose a different story route. The requirement can remain achievable if another eligible site exists. The progress display needs to represent the rule that the system actually uses.

| Event | Progress toward the tool |
|---|---|
| Investigate A | 1/3 |
| Investigate B | 2/3 |
| Revisit A | 2/3 |
| Investigate eligible replacement site D | 3/3 |

Don't make a display update on every completion event if the rule counts unique sites. Record the set of eligible completed sites and derive progress from that set. If the game changes the eligible set, check whether a player can still complete the requirement.

Test whether the player can name their next useful action when a previously available site is unavailable. A more elaborate progress bar doesn't help if there's no valid way forward.

## Communicate eligibility separately from accumulated progress

Extend the unique-site example with a fictional tool unlock that also requires a permit. The player has investigated three eligible unique sites, but has not yet earned the permit.

| State | Site progress | Permit | Unlock available |
|---|---|---|---|
| Two unique sites completed | 2/3 | No | No |
| Third unique site completed | 3/3 | No | No |
| Permit earned | 3/3 | Yes | Yes |
| Revisit a completed site | 3/3 | Yes | Yes |

Assume the site requirement and permit are permanent once earned. If the actual game permits either condition to expire, specify a different state contract. The table describes eligibility to unlock, not whether the player has already claimed the tool.

A display that only says 100% can incorrectly suggest the tool is available after the third site. A display that hides accumulated progress until the permit is earned can incorrectly suggest those investigations did not count. Expose the completed requirement, the remaining requirement and the next useful action.

Test what the player predicts before completing the last site, immediately afterward and after earning the permit. Use [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates|progression curves and gates]] to evaluate the underlying requirements, and [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust|player trust]] to investigate whether the system honors its communicated commitments.

## Further reading

- Penelope Sweetser and Peta Wyeth, [*GameFlow: A Model for Evaluating Player Enjoyment in Games*](https://doi.org/10.1145/1077246.1077253) (2005), *ACM Computers in Entertainment*.
- Richard M. Ryan, C. Scott Rigby and Andrew Przybylski, [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://doi.org/10.1007/s11031-006-9051-8) (2006).
- PlayStation, [*Fight Like a God: A Combat Guide for God of War Ragnarök*](https://www.playstation.com/en-us/games/god-of-war-ragnarok/god-of-war-combat-refresher-course/) and [*10 Gameplay Tips for God of War Ragnarök*](https://blog.playstation.com/2022/11/08/10-gameplay-tips-for-god-of-war-ragnarok-power-levels-skill-labors-armor-set-bonuses-and-more) (November 2022).
- Wizards of the Coast, *Magic: The Gathering Arena*, getting-started and ranked-season documentation.
