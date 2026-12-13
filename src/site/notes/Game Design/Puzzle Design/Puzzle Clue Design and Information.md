---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-clue-design-and-information/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on clue structure, visibility and interpretation.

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

## Write an evidence map for a puzzle

The exit of a room needs two seals. A central switch changes two groups of gates. You expect the player to collect one seal, operate the switch and then collect the other.

| Intended inference | Evidence available before the decision |
|---|---|
| Both seals are required | Two empty indicators on the exit. |
| The switch changes gate access | Mode label and change feedback. |
| A seal stays collected after switching | Persistent seal indicator. |
| Current access depends on mode | Gate symbols and open or closed state. |

The table is not a walkthrough. It describes which facts need to be discoverable so the player can work out their own route. In [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]], all gate conditions are available from the start. The challenge is planning, not discovering the rules by trial and error.

Test the evidence at the point where it matters. If players think the seal disappears when they change modes, inspect the state feedback before simplifying the route. See [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]] and [[Game Design/Puzzle Design/Puzzle Hint Systems\|Puzzle Hint Systems]].

## Exercise: diagnose the wrong inference

In a fictional two-seal room, each gate carries an embossed symbol. A mode switch changes the active symbol and the matching gates open. The player has collected one seal. The exit requires both seals, regardless of the current mode.

Present the following evidence without telling the player the route.

| Observation | What the player sees |
|---|---|
| Exit | Two seal sockets, one filled |
| Mode switch | Triangle is selected |
| Triangle gate | Open and marked with a triangle |
| Square gate | Closed and marked with a square |
| Seal display | One filled slot |

Ask which gate will open after switching to square, what will happen to the collected seal and what they believe the exit requires. Then allow them to act and compare the actual result with their prediction.

> [!example]- Worked assessment
> The square gate opens and the triangle gate closes. The already-collected seal remains collected. The exit still needs the second seal.
>
> A player could reasonably believe changing the mode resets both seals if the seal display flashes or vanishes during the change. Test whether the filled indicator remains readable after switching. If a player expects the square gate to open but heads to the wrong doorway, investigate its location and symbol visibility instead of adding a new rule explanation.

The goal is to locate missing or ambiguous evidence. If you explain the route to the player before they make a prediction, you won't know whether the existing clues supported it.

### Match the meaning across sensory channels

A color change can help distinguish modes, but a required distinction should not depend on color alone. Give the switch, gates and status display compatible shapes or labels. If a sound confirms a mode change, keep a persistent visible state that communicates the selected mode after the sound ends. The alternatives need to convey equivalent gameplay information, not merely indicate that something happened.

Try the puzzle with color distinctions removed or reduced, sound off, and the ordinary supported camera and display settings. These are useful inspection cases, not substitutes for testing with people who have relevant access needs. See [[Game Design/Puzzle Design/Puzzle Accessibility\|Puzzle Accessibility]].

## Check whether the clues eliminate the alternatives

Imagine three storage lockers, A, B and C. One contains a key. A valid maintenance record says the key is not in A. A second valid record says the key is in a locker next to A. The lockers are ordered A, B, C in a straight row and each has only its immediate neighbors.

Both statements together identify B. In fact the second alone identifies B. If you intended a two-clue deduction, A's position at the end made the first clue unnecessary.

Change the layout to C, A, B, keeping the statements and labels. Now the key could be in C or B. There isn't enough information. Replace the first record with one saying the key is not in C. Together the two records identify B, while either record alone leaves two possible lockers.

Before building a complicated narrative around the clues, write the set of candidates remaining after each piece of evidence. This checks logical sufficiency, not whether players will discover or correctly interpret the records. See [[Game Design/Puzzle Design/Logic and Deduction Puzzles|Logic and Deduction Puzzles]] for more reasoning examples.


## Check whether evidence is available from the player's actual route

A combination lock requires two facts: a workshop number and an inspection day. The number appears on a machine and the day appears on a notice. A player can reach the lock without visiting the notice.

Both clues exist in the level, but their existence doesn't establish that the player can discover them before commitment.

| Route | Workshop number available? | Inspection day available? |
|---|---|---|
| Main corridor | Yes | Yes |
| Maintenance shortcut | Yes | No |
| Return from lock | Yes | Yes, if return remains possible |

If returning is allowed, the shortcut may create a legitimate information-gathering problem. If the lock allows only one attempt and the route closes behind the player, the missing clue can make failure unavoidable for that approach.

Distinguish information that is physically present from information that remains accessible in the current state. A clue might be obscured after a mechanism moves, or its value might change when power is restored.

Document when each clue becomes available, whether it persists and which commitment requires it. If the game expects the player to retain a clue across a transition, consider whether the journal or another supported interface should preserve it.

Test the clue path separately from the solution itself. A tester who already knows the answer may never reveal that an essential piece of information was inaccessible.

Use [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|route analysis]] and [[Game Design/Puzzle Design/Puzzle Accessibility|accessible information]] to inspect alternate approaches.

## Interactive exercise: inspect what the clues establish

Exactly one of three choices is safe. The authored answer is C. Two independent clues exclude A and B. Toggle which clues are revealed and inspect the remaining candidate answers.

```play-lab
clue-knowledge
```

The actual answer never changes. With neither clue, three candidates remain; with one clue, two remain; with both, only C remains. The tool deliberately exposes the answer for analysis, not as a playable mystery. When designing a puzzle, distinguish the facts known to the author from the facts a player can reasonably infer at a decision point.

## Further reading

- Randy Smith, [*Helping Your Players Feel Smart: Puzzles as User Interface*](https://gdcvault.com/play/1333/Helping-Your-Players-Feel-Smart), GDC (2009).
- Jolie Menzel, [*Level Design Workshop: Solving Puzzle Design*](https://gdcvault.com/play/1023139/Level-Design-Workshop-Solving-Puzzle), GDC (2016).

## Check whether a clue is understood before the commitment

An inscription excludes the left door, but the player reads it only after entering a corridor that prevents returning to the junction. The clue is correct yet unavailable at the decision it was intended to inform.

Use the clue-knowledge exercise with neither clue revealed, then one, then both. Predict the number of safe candidates before changing the revealed information. The known answer stays C throughout.

For each actual puzzle commitment, record the clue location, earliest discovery, latest useful discovery and any route that bypasses it. If two clues are jointly necessary, verify that both are available on every intended solution route. Optional discovery can still provide shortcuts or extra confidence without being required for a fair decision.

## Distinguish an observation from an outdated observation

A maintenance puzzle has two valves, A and B. Exactly one is safe to open. In the initial pressure mode, A is safe; after the player changes the pressure mode, B is safe. A gauge indicates the current safe valve when inspected. Assume the gauge is accurate and the mode does not change again until the player operates the control.

| Last gauge observation | Current mode | Safe valve | Observation still applicable? |
|---|---|---|---|
| A safe | Initial | A | Yes |
| A safe | Changed | B | No |
| B safe | Changed | B | Yes |
| B safe | Initial | A | No |

A journal that records the first observation without its associated pressure mode may present accurate historical information as though it were a current instruction. The player can remember the clue perfectly and still make the wrong choice.

Specify whether a clue describes a permanent fact, a current state or a past event. When a fact can change, give the player a way to recognize the change and obtain updated evidence before committing. A journal could retain the mode associated with each observation, while the gauge remains the source of current information.

Test both directions of the mode change, including a player who inspects the gauge and immediately leaves. Do not invalidate permanent clues merely because other world state changes. This fixture concerns information validity, not whether the player notices or interprets the gauge correctly.

See [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|state persistence]] and [[Game Design/Puzzle Design/Puzzle Hint Systems|state-sensitive hints]].
