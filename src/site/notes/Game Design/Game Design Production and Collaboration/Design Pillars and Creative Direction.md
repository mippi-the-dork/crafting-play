---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/design-pillars-and-creative-direction/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on turning creative intent into usable decision rules.

A pillar that says the game should be fun won't help anyone decide whether to add a crafting system. Almost any feature can be pitched as fun.

A design pillar describes something the game intends to consistently deliver. It needs to help the team make a decision when two reasonable ideas compete for the same space, money or player attention.

## Give a pillar teeth

For a small exploration game, these could be useful pillars.

| Pillar | Supports | Pushes against |
|---|---|---|
| Read the ruin before entering | Visible hazards, route previews and landmarks. | Random unavoidable damage. |
| Carrying salvage changes the journey | Weight trade-offs, safe storage and return routes. | Weight penalties with no interesting alternatives. |
| Recovery is possible | Retreat paths and understandable failure states. | Long resets that erase unrelated progress. |

The last column is important. A pillar isn't useful if nothing can contradict it.

Pair each with an example and a counterexample, then identify how the team can observe it in a build. A route choice isn't meaningful if every player always takes the same path for an obvious reason. See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|player fantasy and motivation]] and [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful decisions]].

## Resolve real disagreements

Imagine that a level designer proposes a surprise floor collapse. It creates a memorable scene, but removes the player's retreat route. That doesn't automatically make it a bad idea. Ask whether a readable warning or alternate exit can preserve the intended experience. If the surprise truly matters more than predictable recovery in that moment, document the exception and get it reviewed.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] can help examine the way exceptions affect consistency across the rest of the game. The [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK model]] is useful when a feature changes what players expect from their actions.

Creative direction holds the game's experience together across disciplines. Design leadership translates it into mechanics, content rules and priorities. Art and audio direction translate related goals into their own craft. When a change alters a central promise rather than a local implementation detail, route it to the person responsible for the overall direction.

A pillar may change when evidence changes. Record why, identify the affected features, and make the new intent visible before asking the team to work against it.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

## Turn pillars into questions people can use

A pillar such as Every expedition is a choice about risk becomes useful when you can apply it to a mechanic. If a salvage item has no effect on route, resources or danger, choosing it may not support that pillar.

Imagine three proposed features for the exploration game.

| Proposal | Pillar check |
|---|---|
| Heavy salvage slows swimming | Offers a cost if players can choose another route |
| Randomly locked exits | Undermines the ability to read and plan risks |
| A safe drop-off point | Allows a player to trade time for recovery |

The check isn't a score or a vote. It describes what the proposal adds and which existing promise it could contradict. A feature can support one pillar while putting pressure on another. Discuss that conflict explicitly.

## Make the pillar observable

Write one sentence describing what the player should actually do. For risk-aware exploration, players should be able to recognize an expensive return route before committing to a salvage pickup. That statement can inform layout, UI, sound, resource tuning and playtests.

Avoid repeating the pillars as decorations at the top of every document. Link to the current approved direction and explain which pillar matters to the particular decision. If the direction changes, work with the relevant leads to identify which contracts and content must change.

Use [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] to examine intent and consistency, and [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|Meaningful Decisions and Trade-offs]] to check whether the proposed rule supports a real choice.
