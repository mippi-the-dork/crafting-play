---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Polished.** Introduction to the goals, rules and decisions that make a puzzle.

A drawer has a four-digit lock. The answer is written on a note right next to it. In isolation, the player is copying information rather than solving a problem. Move the note somewhere unexpected and the task becomes finding it. Give the player several records that together identify the code, and now they have a reasoning problem.

All three might fit a game. Decide which experience you're building.

## What makes the player think?

A puzzle is a problem with an outcome the player can recognize and some uncertainty about how to reach it. The challenge may involve figuring out a rule, applying known rules in a new combination, interpreting evidence, planning a sequence or manipulating objects.

The answer doesn't have to be a single arrangement. A traversal puzzle might accept several routes. A construction puzzle might accept anything that supports a particular load.

| Element | Question to answer |
|---|---|
| Goal | How does the player know what success looks like? |
| Available actions | What can they change or inspect? |
| Rules | How do actions affect the world? |
| Constraints | What limits the choices or acceptable results? |
| Information | What can they learn before and during an attempt? |
| Feedback | How does the world respond to a choice? |

The gap between what the player knows and what they're trying to accomplish is often where the interesting part lives. If there isn't enough information to reason or experiment, the gap becomes guesswork.

## Choose the intended challenge

A rotating platform puzzle might require the player to work out an arrangement. A timed version might require executing that plan within three seconds. Those are different demands. If most players work out the arrangement but miss the timer, changing the underlying puzzle is unlikely to fix the problem.

For each prototype, write one sentence describing the intended realization. For example, the player realizes that a switch can be held down by a movable object instead of their character. Build a safe situation where they can test that thought, then a different situation where it matters.

See [[Game Design/Puzzle Design/Reasoning Discovery and Experimentation\|Reasoning Discovery and Experimentation]], [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|Teaching Puzzle Mechanics]] and [[Game Design/Puzzle Design/Puzzle Accessibility\|Puzzle Accessibility]] for separating the intended thinking from other demands.

## Separate the puzzle from the interaction used to solve it

A designer creates a door with two powered sockets. If a single battery is available and both sockets must be powered at once, the problem is impossible unless another rule supplies power.

Perhaps the intended insight is that the first socket latches a mechanism and the battery can be reused. If so, design and communicate that rule before adding more objects. If the latch is only available here, the player needs a reason to expect the exception.

Prototype the intended realization with the smallest set of pieces. Let players act without a walkthrough, then observe what they think happened. A test of whether they can pick up a battery isn't yet a test of whether they understand the latch.

Use [[Game Design/Puzzle Design/Reasoning Discovery and Experimentation\|Reasoning Discovery and Experimentation]] and [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces\|Puzzle Rules Constraints and Solution Spaces]]. Save new mechanics or extra objects until you know what meaningful decision they add.

## Exercise: test the realization, not the button press

Return to the two-socket example. There is one movable battery. Socket A latches when powered and remains latched after the battery is removed. Socket B only stays powered while the battery is inserted. The door opens when A is latched and B is powered.

| Battery location | A latched? | Door |
|---|---|---|
| B before visiting A | No | Closed |
| A after insertion | Yes | Closed |
| B after visiting A | Yes | Open |

Moving the battery directly to B is legal but doesn't solve the puzzle. The same battery location produces a different result after visiting A. The latch is part of the state and must be communicated.

Give the player the chance to observe whether A stays latched after removing the battery. Ask what they think would happen if they move it to B before allowing the next action. If they can explain the rule but can't move the battery due to awkward controls, investigate the interaction rather than simplifying the reasoning.

Next, try [[Game Design/Puzzle Design/Puzzle Design Practice Exercise|Switchyard Nine]], where a collected seal persists across a mode change.


## Separate a necessary realization from an incidental sequence

A player needs to open a gate by placing a battery in a socket. The gate remains open after the battery is removed. The player can then reuse the battery at another gate. The intended realization is that opening a gate permanently differs from continuously powering it.

A solution might involve visiting the first gate, returning to the socket and walking to the second gate. Those movements are necessary in the current layout, but they are not necessarily the reasoning challenge.

| Element | Design function |
|---|---|
| Gate stays open | Establish a persistent consequence |
| Battery can be removed | Make reuse possible |
| Second socket needs power | Give reuse a purpose |
| Return corridor | Provide access to the battery |

If a player explains the reuse rule and then spends a minute walking through an empty corridor, the remaining work may be execution rather than reasoning. Shortening the corridor could improve the puzzle without reducing its conceptual challenge.

Conversely, if the player must decide whether to retrieve the battery before a route closes, the spatial sequence now contributes to the problem. Do not remove it merely because it contains travel.

Watch for the moment when the player predicts a consequence correctly. Then inspect what remains between that realization and completion. Use [[Game Design/Puzzle Design/Spatial and Environmental Puzzles|spatial puzzles]] and [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing|difficulty and sequencing]] to decide which remaining demands belong in the intended experience.

## Exercise: distinguish an alternative solution from an accidental bypass

A puzzle asks the player to route power to a door. The intended realization is that two devices cannot share a limited supply. A player discovers a second arrangement that also respects that limit. Another player reaches the exit by jumping over the door.

The first solution may demonstrate the intended understanding even though it differs from the designer's sequence. The second avoids the problem entirely. Decide whether physical bypasses are part of the experience before changing the geometry.

Record the rule each solution relies on, what the player needed to understand and which later assumptions it affects. See [[Game Design/Puzzle Design/Unintended Solutions and Puzzle Exploits|unintended solutions]] before removing a discovered approach.

## Further reading

- Randy Smith, [*Helping Your Players Feel Smart: Puzzles as User Interface*](https://www.gdcvault.com/play/1333/Helping-Your-Players-Feel-Smart), GDC (2009).
- Jolie Menzel, [*Level Design Workshop: Solving Puzzle Design*](https://gdcvault.com/play/1023139/Level-Design-Workshop-Solving-Puzzle), GDC (2016).

## Distinguish learning a rule from learning a particular answer

A panel contains two switches, A and B. The door opens when exactly one is on. The initial demonstration starts with both off, and a player turns A on to open the door. Two explanations fit that observation: A must be on, or exactly one switch must be on.

| A | B | A alone controls door | Exactly one on |
|---|---|---|---|
| Off | Off | Closed | Closed |
| On | Off | Open | Open |
| Off | On | Closed | Open |
| On | On | Open | Closed |

A second panel starts with both switches on. If the player turns A off, the actual door opens. Turning B off also opens it. Either action solves the new panel, but only the first distinguishes the two explanations by its resulting state.

If the intended lesson is the exclusive relationship, allow the player to inspect both configurations or predict both outcomes before acting. Don't require a particular button merely because it is the one the designer used in the demonstration.

The two panels share the same rule and feedback. Their different starting states help expose whether a remembered answer transfers. A successful second attempt is still not proof of comprehension; the player could guess again. Record predictions and subsequent choices separately. See [[Game Design/Puzzle Design/Teaching Puzzle Mechanics|teaching puzzle mechanics]] and [[Game Design/Puzzle Design/Reasoning Discovery and Experimentation|reasoning and experimentation]].
