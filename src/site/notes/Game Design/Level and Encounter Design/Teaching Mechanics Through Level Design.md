---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/teaching-mechanics-through-level-design/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on teaching rules through playable situations.

A tutorial can tell the player how to jump. A level can show them why jumping matters. The difference is that one provides information and the other gives the player an opportunity to use it. [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observation]] helps distinguish completing a prompted task from independently applying the rule. [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|Teaching puzzle mechanics]] looks at how to test whether players can transfer a learned rule to a different arrangement. [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience\|Onboarding]] covers the larger path from startup through the first meaningful decisions.

If you introduce three mechanics in a room and the player fails, which one haven't they understood?

## Give the rule a context

Suppose the game's security scanner sweeps a corridor at regular intervals. The player needs to learn that a solid barrier blocks its detection. The first situation should allow them to notice the sweep, observe its effect and find an available response.

| Teaching situation | What to investigate |
|---|---|
| Observe | Can the player see the scanner and understand the area it affects? |
| Try | Can they use a barrier to avoid detection with forgiving timing? |
| Repeat | Can they recognize the same relationship in a different arrangement? |
| Combine | Can they apply it while carrying an object or managing another threat? |
| Transfer | Can they recognize the rule without the original tutorial setup? |

This is a useful sequence for some mechanics, not a required five-stage tutorial. Players bring prior knowledge, and some games are built around experimentation. The goal is to provide useful evidence and let players act on it.

## Teach the rule, not a script

A player pressing a highlighted button because the game tells them to may complete the tutorial without understanding the mechanic. Give them another situation where the same action is useful but where the answer isn't explicitly indicated. That's a transfer test.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] supports using consistent signals and interactions. If a solid barrier blocks the scanner in the tutorial, the same kind of barrier should behave consistently later, or the game needs to communicate why this one doesn't.

Show both what works and what doesn't when failure is recoverable. If the first attempt costs the player ten minutes of progress, they'll be less inclined to experiment.

## Manage the first encounter

A teaching room can reduce unrelated demands without removing the mechanic being taught. If a player must understand a switch that changes platform position, you may not need a combat threat active at the same time.

Once they understand the platform rule, ask them to use it in a different arrangement. A moving threat can then change the timing or consequences of that same action. See [[Game Design/Level and Encounter Design/Encounter Design and Composition\|encounter composition]].

For a puzzle, isolate the relationship between objects rather than implying there's only one legal sequence. For a competitive game, teach abilities and expected interactions, then provide opportunities for practice against opponents with different responses.

## Support different players

Some players already know the convention. Others need more time, clearer signals or an alternative input method. Allowing practice, repeatable prompts and optional assistance can support both without assuming every player begins at the same level.

Don't gate progress on reading a small text prompt or hearing a one-time audio cue. Include enough redundant information to make important rules recognizable across supported accessibility settings.

Test whether the game appropriately handles skipped tutorials, returning players and checkpoint reloads. A tutorial state shouldn't accidentally prevent an otherwise valid action.

## Exercise: design a three-room lesson

Use a mechanic from your prototype. Build a first room where the mechanic can be observed and attempted with little consequence. Build a second where it's useful in a different arrangement, and a third where it interacts with another rule. Observe a new player without speaking. At each room, record what they tried before they succeeded. If they cannot apply the rule in the third room, investigate which earlier evidence they missed.

## Protect the learning opportunity on alternate routes

A lesson is only useful to a player who encounters the relevant evidence. If a scanner tutorial can be bypassed by using a side passage, a later mandatory scanner shouldn't depend on having observed that first room.

```mermaid
flowchart TD
A["Entrance"] --> B["Lesson"]
    A --> C["Side route"]
    B --> D["Required scan"]
    C --> E["Safe practice"]
    E --> D
```

The added opportunity on the side passage fixes a missing prerequisite without making the alternate route invalid. It is a possible lesson layout, not a complete level.

Draw the possible entrances to the later encounter. For each entrance, ask which rule the player has been able to observe, whether there's an opportunity to try it safely and whether a mistake gives them information. Add a short self-contained opportunity to learn the missing rule rather than requiring a return to a skipped room.

See [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Player Learning and Mental Models]] for distinguishing a learned prediction from a remembered route.

### Compare the lesson with a changed arrangement

In a fictional scanner room, a solid barrier blocks detection. The safe practice area lets the player see a sweep cross open floor while a barrier interrupts the sweep. The next room uses the same rule but places the barrier on the opposite side.

Observe whether the player looks for a barrier and chooses a position before the scanner arrives. If the player just follows a highlighted path in both rooms, the result doesn't distinguish learning from following the prompts. Preserve the rule but remove the solution marker in the transfer room, keeping necessary threat information available.

| Case | Evidence to collect |
|---|---|
| Original arrangement | Prediction and first attempt |
| Changed arrangement | Unprompted prediction and barrier choice |
| Prior lesson skipped | Whether safe practice is found |
| Supported access settings | Whether the sweep and protection are still communicated |

If a player can't perceive the rule, fix access before interpreting a failed attempt as a learning problem. See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|Testing Player Understanding]] and [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing|Accessibility Testing]].

## Copy-ready route lesson card

```
Required rule:
First evidence the player can observe:
Safe attempt and response:
Second situation requiring the same rule:
Combined challenge:
Alternate entrance or skipped lesson:
Opportunity to recover missing knowledge:
Observed actions indicating understanding:
```

Reuse the card for each mandatory mechanic. A correct route through the first room is weaker evidence than a successful prediction in a different arrangement.


## Vary the geometry while preserving the rule being taught

A player learns that a movable crate can hold down a pressure plate. The first room contains a crate immediately beside a plate. If the next room repeats that arrangement with different decoration, the player may succeed by copying the previous action without understanding the relationship.

Create a short sequence that changes the spatial problem while preserving the underlying mechanic.

| Room | Arrangement | Knowledge being exercised |
|---|---|---|
| Introduction | Crate next to plate | The plate responds to sustained weight |
| Application | Crate across the room | The object can be moved into position |
| Contrast | Plate near an immovable heavy object | Apparent weight alone does not create a usable solution |
| Transfer | Crate must be moved around an obstacle | The same rule applies in a new arrangement |

The contrast assumes that the immovable object does not currently overlap the plate. Communicate which objects are movable through the game's supported affordances. Otherwise the test may be measuring object recognition rather than understanding of the pressure plate.

Give the player a chance to inspect the result of moving the crate onto and off the plate. If the door remains open after the crate is removed, that is a different gameplay rule and needs to be communicated accordingly.

Record predictions and attempts in the transfer room. A player who asks why the crate cannot be moved may have understood the mechanism while misunderstanding the interaction affordance.

See [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models|mental models]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|understanding tests]].

## Separate opportunities to learn from evidence of understanding

A progression gate can establish that a player performed an action without establishing why they performed it. Consider a room teaching that a scanner is blocked by a solid barrier. The exit opens after the player avoids a sweep.

| Observed behavior | What the completion establishes | What remains uncertain |
|---|---|---|
| Followed a highlighted path behind the barrier | Can execute the prompted route | Whether the player understands the protection rule |
| Waited behind the barrier before the warning | Occupied a safe position | Whether the player predicted the sweep |
| Identified a different barrier in a changed room and moved behind it before the sweep | Applied the rule in a new arrangement | Whether the rule transfers to other relevant contexts |
| Predicted a decorative object would block the scan, then corrected the prediction after seeing the result | Revised a prediction after feedback | Whether the new prediction is reliable |

The evidence becomes stronger when the player predicts an outcome before it happens, chooses a response without a solution marker and repeats the reasoning in a changed arrangement. A designer should not infer understanding from a single successful movement.

For a small formative test, record the first prediction, first attempt, available cues, assistance used and whether the player had an opportunity to recover. If a participant cannot perceive the warning or operate the input, record that separately from a misunderstanding of the rule. Don't require a verbal explanation from every participant to demonstrate understanding; behavior and other accessible forms of communication can provide useful evidence.

If the level permits skipping the initial lesson, test the later challenge with a player who has never encountered that lesson. Provide a safe opportunity to acquire missing knowledge before a consequential commitment. A flag that says the tutorial was completed is not a substitute for an available learning opportunity.

See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|testing player understanding]] and [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|critical paths]] to connect these observations to progression.

## Further reading

- Don Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/donald-a-norman/the-design-of-everyday-things/9780465050659/), revised edition (2013).
- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [process overview](https://book.leveldesignbook.com/process/overview).

For movement verbs, see [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|traversal affordances]] and [[Game Design/Camera Movement and Traversal Design/Climbing Mantling and Vaulting\|climbing, mantling and vaulting]] for examples of teaching consistent surface rules.

[[Game Design/World Design and Environmental Systems/Exploration Loops and Discovery\|Exploration loops]] applies local discovery and teaching to a sequence of destinations that players may choose in different orders.