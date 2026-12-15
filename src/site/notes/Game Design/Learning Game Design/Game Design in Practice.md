---
{"dg-publish":true,"permalink":"/game-design/learning-game-design/game-design-in-practice/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with a practical exercise or study activity.

Game design is about the choices, rules and experiences that people encounter while playing a game. Designing a door isn't just deciding that it opens. It's deciding what the player can do with it, when that action is useful, what prevents it from working and how the game communicates the result.

A game designer might be responsible for how a tool aims, what choices a level presents, how a quest changes, how resources move through an economy or how enemies respond to the player. On small teams, one person may work on several of these things. On larger teams, there might be dedicated designers for each.

## The work and who does it

| Problem | Typical design contribution | Work with |
|---|---|---|
| Jump feels unreliable | Define movement and forgiveness targets, test the behavior | Gameplay engineering, animation, level design |
| A room feels confusing | Establish route choices, landmarks and teaching opportunities | Level art, UX, lighting |
| Upgrade choices have an obvious winner | Inspect resource costs and player decisions | Systems design, data and QA |
| An objective can become impossible | Define valid states and recovery rules | Narrative, engineering, QA |
| Changing an enemy takes too long | Define useful authoring controls and expected results | Technical design, tools engineers |

Titles vary by studio. Designers don't need to do every other department's job. But understanding how other disciplines contribute helps you make decisions that can actually be implemented.

## What you should be able to show

A portfolio piece doesn't need to be a finished commercial game. Choose one design problem, record what you intended, show the prototype, explain what happened when someone played it and describe the changes you made. A video or annotated diagram can help, but include the actual behavior and evidence.

Try writing a one-page interaction specification using [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]]. Build one small example. Use [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|playtesting fundamentals]] to observe how someone responds. Record disagreements between your prediction and what they actually did.

The [[Game Design/Learning Game Design/Beginner Study Path\|Beginner Study Path]] gives you a set of manageable projects. See [[Game Design/Technical Game Design/Technical Game Design\|technical game design]] for the implementation-facing role and [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|production and collaboration]] for shared responsibility.

## Make design decisions visible

A useful design document isn't a collection of all the ideas you have for a game. It's a way of communicating decisions and helping people build and test the intended behavior. A useful portfolio piece does much the same thing, but it explains the decisions to someone who wasn't there during development.

Imagine two candidates applying for a level design role. Both show a room with three routes. One presents a polished flythrough. The other also shows why the routes exist, where the objectives are, what first-time players missed, and how the layout changed. The second piece gives a reviewer something specific to discuss about the design work.

| Design contribution | Evidence you can show |
|---|---|
| Level design | Map or blockout, route choices, sightlines, useful before and after layouts |
| Combat design | Playable encounter, attack timing, counterplay and tuning notes |
| Systems design | Rule model, balance sheet, predicted and observed outcomes |
| Narrative design | Playable quest or interaction, decision structure and consequence handling |
| Technical design | Working feature, supported parameters, failure cases and test evidence |

Polish matters when it affects the experience you're trying to demonstrate. But beautiful lighting doesn't establish whether a route is readable. A large spreadsheet doesn't establish whether an economy is enjoyable.

Be honest about what you built, what someone else contributed and what you didn't test. If you did the work with a team, identify your contribution rather than presenting the entire game as your own. You can also use original small prototypes where you have permission to share the material.

## Practice building a short design case study

Start with an original problem such as a lift that players consistently walk past. Make a small prototype where the lift connects two levels. The first version can be rough, but its rules need to work.

1. State the problem and the intended player behavior.
2. Show the original layout and the lift's rules.
3. Record what a player actually did and what information they had.
4. Change one aspect of the layout or feedback.
5. Observe the revised version and report what changed.
6. Explain what you'd investigate next.

> [!EXAMPLE]- Example evidence
> In a fictional test, a player followed the ground-floor hallway and never looked toward the lift. You add a visible landing above the lift and reposition a light. In the next session, a different player notices it before using the hallway. That's a reason to investigate the change further, not proof that the change will work for everyone. Record both observations and the differences between the participants.

A case study can include a short gameplay clip, an annotated image, a concise explanation and a link to the playable build when sharing is permitted. Keep every part focused on the design question. For additional practice, try [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] and [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|the related playtesting exercise]].

## Know when to involve another discipline

The designer needs to find the reason a feature isn't working for players. The solution may belong to another department. If a jump works logically but looks late, animation may need to review the contact and anticipation. If the jump never receives an input request, engineering or technical design needs to inspect the path.

Start with the intended behavior, a reproducible case and the relevant constraints. Offer a candidate solution if it helps the discussion, but don't assume you know the best implementation for every discipline.

See [[Game Design/Technical Game Design/Technical Game Design Fundamentals\|technical design responsibilities]], [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|feature handoff]] and [[Game Design/Technical Game Design/Debugging Gameplay Behavior\|debugging gameplay]].

See [[Game Design/Learning Game Design/Learning Game Design\|Learning Game Design]] for suggested starting points.

## Practice communicating a problem to another discipline

Pick one rule from [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]] and make a short handoff as if the next developer has not attended any of your meetings. Include the player intent, a state that can be reproduced, the expected result and a specific question for the owner.

A useful example: "When the player cancels relay restoration before completion, it should leave both units of charge available and the exit closed. In the current hypothetical build the counter drops to zero. Can we determine which event spends it?" That gives engineering a concrete behavior to investigate without dictating how to fix the implementation.

Follow with an experience question: "Can a player tell the difference between a cancelled attempt and a completed one?" That gives UX, audio and animation a meaningful problem. It is not enough to say the feature needs more polish.

Try sending the same exercise to another developer or simulating the review with a classmate. Ask them to explain what they can decide independently and what they would need from design. Use [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making#Decide who approves what\|the ownership example]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback#Run a review from evidence rather than taste\|the review example]].

For evaluating existing games and developing testable alternatives, see [[Game Design/Learning Game Design/Game Design Critique|Game Design Critique]].

## Make the difference between a suggestion and a design decision visible

A playtester says that a door should open faster. An animator suggests shortening the animation. An engineer notes that the interaction currently waits for a completion event. These are useful contributions, but they are not yet an agreed behavioral change.

The designer should establish which experience needs improvement and what the proposed change is allowed to affect.

| Information | Example |
|---|---|
| Observation | A player repeatedly presses Interact after the first request is accepted |
| Possible explanation | Acceptance is not communicated until the door begins moving |
| Proposed experiment | Provide an immediate accepted cue without changing the opening duration |
| Preserved behavior | Spend the resource once and open only after the existing completion condition |
| Evidence to collect | Repeated requests, observed feedback and whether players recognize acceptance |

This makes room for another discipline to propose a better implementation or presentation. It also prevents a request for faster feedback from becoming an accidental change to a gameplay rule.

For a small portfolio exercise, keep the original interaction, your first explanation, the proposed change and the resulting evidence. If the test disproves the explanation, include that result. A case study is stronger when it demonstrates how you investigated the problem rather than presenting every decision as successful.

A solo developer can practice the same separation by writing the behavioral question before opening the editor. The goal is to understand which decision you are making, not to create unnecessary approval steps.

See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic specifications]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback|design reviews]] for ways to communicate the proposed change to a team.

## Copy-ready change handoff

```
Feature and current build:
Observed behavior and reproduction:
Player-facing problem:
Intended change:
Rules and outcomes that must remain unchanged:
Expected new result and boundary cases:
Affected disciplines and their decisions:
Evidence that would reject the proposal:
Next review:
```

Practice with the relay duration change. Send the behavioral question to engineering and the feedback synchronization question to presentation disciplines. Do not specify an implementation architecture or final asset unless the design depends on it. Compare the resulting handoff with [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Interactive exercise: Restoration Change Contract|Restoration Change Contract]].
