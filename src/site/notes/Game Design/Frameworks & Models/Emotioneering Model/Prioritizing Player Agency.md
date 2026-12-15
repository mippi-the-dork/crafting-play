---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/prioritizing-player-agency/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page combines research on agency in games with Crafting Play guidance for designing meaningful actions and choices.

Giving a player a choice between two dialogue options doesn't necessarily give them more agency. If neither option expresses what they want to do, or the game reacts to both in a way that contradicts their expectations, the choice might feel like an obstacle. When a choice affects a story, [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|narrative agency]] helps distinguish what the player controls from what the game promises will happen. [[Game Design/Combat Design/Combat Loops and Decision Making\|Combat loops]] considers meaningful action opportunities under time and resource pressure.

Player agency concerns the player's ability to act with intent and make a meaningful difference within the game. It's broader than branching narrative. The [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] offers a way to trace actions into the activities and goals that make those actions meaningful. [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|Meaningful decisions and trade-offs]] provides practical tests for whether alternatives matter. [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|Critical paths and optional exploration]] considers how required progression and route choices affect what players can do.

Janet H. Murray discusses agency as an experience of taking meaningful action and recognizing its results in *Hamlet on the Holodeck* (1997). Noah Wardrip-Fruin and colleagues' [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369) (2009) describes agency as a relationship between the actions the player wants to take, the actions the game supports and the underlying computational model. Agency isn't simply the number of options provided.

The [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] describes autonomy as a related but different idea: the experience of acting willingly. A game can offer many consequential choices that a player doesn't want to make, or a narrow set of actions that a player willingly embraces.

## Different ways players exercise agency

| Form | Example |
| --- | --- |
| Tactical | Choose whether to confront, avoid or distract a threat. |
| Spatial | Choose a route through a space or the next destination to investigate. |
| Strategic | Choose how to invest resources and which risks to accept over time. |
| Expressive | Customize a character, build a space or respond to a situation in a way that expresses a preference. |
| Interpersonal | Decide how to help, challenge or communicate with another character or player. |
| Narrative | Make a decision that changes events, relationships or how a story develops. |

These forms often overlap. The player who chooses to remain behind to help a companion is making a tactical, interpersonal and possibly narrative decision at the same time.

Agency isn't an instruction to make every part of a game open-ended. A carefully authored puzzle might have one intended solution while giving players meaningful control over the process of discovering it. A narrative can have a fixed outcome while allowing people to shape how they respond to it.

## What makes a choice meaningful?

A choice needs a purpose within the experience. The player should have a reasonable understanding of the action they're taking, even if they don't know all of its consequences.

| Design concern | Question |
| --- | --- |
| Intent | Does the player have a reason to prefer one action over another? |
| Available actions | Does the game support meaningful ways to pursue that intent? |
| Information | Can the player understand the choices and their relevant uncertainties? |
| Consequences | Does something meaningful differ in the game, the player's activity or the expression of their role? |
| Feedback | Can the player recognize how the game responded, immediately or when the consequence becomes relevant? |
| Constraint | Does a restriction serve the intended experience, or does it undermine the player's ability to act with intent? |

Feedback doesn't mean revealing every hidden result in advance. A mystery game needs uncertainty. Make the nature of the choice readable without removing the reason to be curious or concerned about it. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Frameworks & Models/DORK Model/Feedback Loop for Creative Choices\|Feedback Loop for Creative Choices]].

## A worked example: returning for a companion

In the expedition from [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]], the player discovers that a companion is missing. The player can search for them, leave to get help or escape alone.

| Option | Trade-off | Design requirement |
| --- | --- | --- |
| Search now | Risk the player's safety to find the companion. | Make the search a viable activity with readable risks. |
| Seek help | Spend time traveling in the hope of a safer solution. | Establish why help might be available and what the delay could mean. |
| Escape | Prioritize the player's immediate safety. | Acknowledge the decision and its consequences rather than silently treating it as a mistake. |

The options don't have to lead to three entirely different endings. They could affect the route, resources, the state of the relationship or which scenes are available. The game should be honest about the scope of what the player can influence.

If the companion must disappear for the story to work, don't pretend the player can prevent it. Agency can be present in the response to an unavoidable event. If the game implies that a rescue is possible when all options actually lead to the same unacknowledged outcome, the problem may be misleading communication rather than the absence of a branch.

See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] for managing narrative structures and [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|Forging Emotional Bonds - Player Empathy and Connection]] for establishing the relationship before the decision.

## Working with authored characters and constraints

An authored protagonist has established traits, history and goals. Choices can explore how the character responds to a situation without letting them act in every imaginable way. An open-ended role-playing game may instead let players define more of the character's priorities.

A restriction creates an interesting trade-off when it makes decisions matter. Limited resources can give a choice weight, and a time limit can create urgency. Neither is necessary for every emotional decision. Consider whether the player has enough time and information to act, including accessibility requirements.

If the game requires a time-sensitive decision, define what happens when the player doesn't respond. A default, pause option or other accommodation may be appropriate depending on the experience.

### Narrative flexibility and production cost

Branches are expensive. A separate cinematic, recorded dialogue, quest state and environment for every choice creates content and QA costs that grow quickly.

| Approach | What the player can affect | Production consideration |
| --- | --- | --- |
| Expressive response | How a character responds within an authored outcome. | Acknowledge the response without promising a different ending. |
| Local consequence | Resources, encounter state, relationships or immediate events. | Test state combinations and feedback. |
| Reconverging branch | A distinct route or scene before returning to a shared narrative path. | Preserve relevant history when paths converge. |
| Persistent branch | Major events, available characters or ending conditions. | Plan content dependencies, save state and edge cases early. |

Dynamic dialogue can acknowledge important choices without remembering every action. Define which states the character needs to know, how competing conditions are prioritized and what happens if no authored response fits.

## Examples from games

| Game | Agency to examine |
| --- | --- |
| Mass Effect | Dialogue and decisions can change relationships, character outcomes and parts of the story. Look at which effects are immediate or delayed. |
| The Witcher 3: Wild Hunt | Players make decisions within Geralt's established role. Consider how authored characterization and alternative approaches can coexist. |
| Life is Strange | Rewinding time in many situations lets the player explore alternatives, while some decisions and events have constraints that limit what can be changed. |
| Telltale's The Walking Dead | Timed decisions, dialogue and later character reactions provide different kinds of feedback. Not all decisions create large narrative branches. |
| Detroit Become Human | Decision-heavy scenes can lead to different paths and outcomes. Consider the cost of accounting for those paths and acknowledging consequences. |
| The Outer Worlds | Dialogue and character build can interact with quest outcomes, faction relationships and ways of resolving situations. |

These examples illustrate different structures, not a ranking of which game has the most agency. More branches can support replayability, but a game with a single authored story can offer meaningful systemic and expressive agency.

## Testing whether agency works

Ask players what they wanted to do, what they thought was possible and what they understood about the result. Compare those responses with the actions the game actually supported.

If they expected to be able to help someone but couldn't, find out why that expectation formed. You might need to support the action, clarify the constraint or change the situation that implied it was possible.

If players understand the choice and voluntarily accept the limitation, the constraint may be working as intended. If they feel a choice was pointless because the game never recognizes it, investigate the consequence and its feedback.

Use [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]] when a feature establishes promises about choices and consequences, and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] when evaluating agency through research. A player isn't required to feel immersion, attachment or satisfaction simply because the game provided a decision.

## Investigate the intention, not just the option count

If the player wants to protect the residents and every supported action concerns a machine, adding a fifth machine may not give them the influence they were looking for. Identify which intentions belong within the role. Give those intentions useful actions and effects, and communicate constraints that the role cannot change.

[[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] separates the available action, actual system response and the player's interpretation. [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints\|Player Expression and Constraints]] addresses expression through resource limits and alternate approaches.


## Trace an intention through a constrained action space

A fictional settlement offers three ways to resolve a broken water pump: spend a spare part, request help or ration the remaining supply. The player wants to protect the residents. The team considers adding another tool, but first checks whether the existing actions support that intention.

| Action | Requirement | Actual influence |
|---|---|---|
| Repair | One spare part | Restores supply immediately |
| Request help | Radio available | Restoration becomes possible later |
| Ration | Residents informed | Extends the remaining supply without repairing the pump |

Assume the player has no spare part, a working radio and the ability to inform residents. Two actions remain feasible. Adding a second repair tool that also requires a spare part would increase the option count without creating a new feasible approach under those conditions.

Trace what the player wanted to accomplish, which actions were supported, which were feasible in the current state and what the player understood about their effects. A constraint can be meaningful if it leaves an understandable decision; the same constraint may be inappropriate if it contradicts a previously established promise.

Test the case again after disabling the radio. Rationing remains feasible, but the player's immediate influence changes. Communicate that difference without implying the pump has been repaired.

Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|testing player agency]] to structure the comparison and [[Game Design/Frameworks & Models/Emotioneering Model/Integration with Gameplay - Enhancing Emotional Engagement|gameplay integration]] to examine the meaning of the outcome.

## Further reading

- Murray, Janet H. [*Hamlet on the Holodeck: The Future of Narrative in Cyberspace*](https://mitpress.mit.edu/9780262631877/hamlet-on-the-holodeck/). Originally published 1997; linked MIT Press paperback edition.
- Wardrip-Fruin, Noah, Michael Mateas, Steven Dow and Serdar Sali. [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369). DiGRA, 2009.
- Ryan, Richard M., C. Scott Rigby and Andrew K. Przybylski. [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://doi.org/10.1007/s11031-006-9051-8). Motivation and Emotion, 2006.
