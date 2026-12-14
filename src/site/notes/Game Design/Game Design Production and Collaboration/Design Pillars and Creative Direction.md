---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/design-pillars-and-creative-direction/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on turning creative intent into usable decision rules.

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

## Make the fantasy a decision rule

The Marsh Warden team has an agreed player fantasy: becoming a capable field specialist whose judgment protects the settlement. That is a useful direction, but a production team also needs rules that help it choose between features.

| Pillar | Production question | Example decision |
|---|---|---|
| Knowledge changes the approach | Does learning a creature rule open or improve a choice? | Use repeatable environmental signs rather than random tool answers |
| Preparation has a purpose | Can players connect a preparation choice to a useful outcome? | Two tools with different jobs before a large equipment list |
| The settlement benefits | Does success change a situation the player can recognize? | Residents can cross the repaired route |

A proposal for automatic creature scanning might conflict with the first pillar if it gives the complete answer. It might also help satisfy the pillar if it provides a piece of evidence players can interpret. Review the exact behavior, not the feature's name.

A level designer can use the first pillar to reserve a safe observation area. Animation and audio can support it with recognizable behavior cues. Engineering can provide a way to inspect the creature state in a test build.

The pillars aren't acceptance tests by themselves. Agree on one test situation where the desired decision can occur, then gather evidence. If the prototype shows that reading the creatures isn't interesting, revisit the pillar rather than treating it as something the team must defend forever.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control#Protect decisions when cutting scope\|feature prioritization]].

## Resolve conflicts between pillars with a representative decision

A game's pillars include deliberate preparation and uninterrupted exploration. A proposed equipment system requires players to stop at a workbench whenever they change tools. This supports preparation but can disrupt the experience of exploring an unfamiliar space.

Rather than asking which pillar is more important in the abstract, identify the player decision the feature should create. Preparing for a dangerous expedition may deserve commitment. Changing a lantern while walking through a safe room may not.

| Situation | Possible rule | Experience to investigate |
|---|---|---|
| Before entering a dangerous region | Commit to a limited tool loadout | Anticipation and preparation |
| While exploring a safe region | Allow ordinary tool changes | Continuity and discovery |
| During an active threat | Restrict selected changes | Consequences of preparation |

These rules are hypotheses, not conclusions. Prototype a route where players encounter each situation. Observe whether they anticipate meaningful needs, recognize the limits and feel responsible for their choices. An arbitrary restriction that players cannot predict may undermine both pillars.

A pillar can also have different implications at different scales. A short interruption may strengthen a large expedition decision while repeated interruptions undermine ordinary movement.

Write down which experience the team intends to protect and where the compromise applies. That prevents a local decision about a workbench from silently becoming a rule for every interaction.

See [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|decision ownership]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback|design reviews]] for resolving disagreements using representative evidence.

## Distinguish a pillar from an implementation preference

A creative direction emphasizes improvisation. The team proposes randomizing every enemy's starting location to support it. Random placement is a solution, not the pillar itself.

Compare two ways of producing an improvisational decision. One encounter changes enemy positions; another preserves positions but allows players to redirect hazards through tools they acquire. Both can create unexpected opportunities, but their teaching demands, replayability and authoring costs differ.

| Proposed rule | Evidence to investigate |
|---|---|
| Random starting positions | Players recognize changing opportunities rather than merely react to unpredictable threats |
| Fixed positions with redirectable hazards | Players discover and combine tools in different ways |

A design review should be able to reject the first implementation without abandoning improvisation as a goal. Conversely, a feature that introduces randomness without meaningful adaptation does not necessarily support the pillar.

Record the intended player behavior and the limits that keep it understandable. See [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback|design reviews]].
