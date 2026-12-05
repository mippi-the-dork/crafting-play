---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-clue-design-and-information/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on clue structure, visibility and interpretation.

A player finds a photograph of three people in uniforms. They can see their names, their ranks and a wall clock behind them. Which detail matters? If the intended answer comes from the clock, there's no reason yet to assume the player will look at it rather than the uniforms.

Clues need context. They don't necessarily need arrows pointing at them.

## Map the information

| Clue function | Example |
|---|---|
| Goal | The power panel shows a circuit is incomplete. |
| Rule | A diagram shows which terminals can be connected. |
| State | The panel indicates which terminals are currently live. |
| Relationship | Two records identify the same shipment by its number. |
| Confirmation | A correct connection produces a stable light and an audible click. |

A clue can perform more than one function. But early on, don't make every piece of information carry three unrelated meanings unless interpretation is itself the intended task.

Write the expected inference next to its evidence. If you can't identify the evidence, you're relying on the player to know what you know. For narrative puzzles, mark where that evidence becomes available and whether it can be missed.

## Separate finding from understanding

A player walks past a clue they didn't notice. Another reads the clue and interprets it incorrectly. A third understands the clue but can't remember it by the time they reach the lock. These have different fixes.

For a required clue, make it discoverable through the intended search behavior. Provide a way to inspect it, revisit it or keep a record when memory isn't the challenge. Add redundant cues when information is easily lost through one sensory channel.

Red herrings are plausible but misleading pieces of information. Use them with care. If players can't rule out an alternative with available evidence, their uncertainty may be reasonable. A deduction puzzle shouldn't require guessing which interpretation the author preferred.

See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Level and Encounter Design/Environmental Storytelling\|Environmental Storytelling]], [[Game Design/Narrative and Quest Design/Objective Design and Communication\|Objective Design and Communication]] and [[Game Design/Puzzle Design/Puzzle Hint Systems\|Puzzle Hint Systems]].

## Further reading

- Randy Smith, *Helping Your Players Feel Smart: Puzzles as User Interface*, GDC (2009).
- Jolie Menzel, *Level Design Workshop: Solving Puzzle Design*, GDC (2016).
