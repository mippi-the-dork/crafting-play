---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-design/","dg-note-properties":{}}
---

> **Status: In Development.** This study path covers the fundamentals of puzzle design and how to build, teach and test puzzles. More specialized work on procedural generation, word puzzles and genre-specific puzzle systems is planned.

Put a locked door in a room and you've got an obstacle. Give the player information and tools that let them work out how to open it, and you might have a puzzle. The difference is what the player has to figure out. When the arrangement varies, [[Game Design/Procedural Content Design/Generation Validation and Repair\|generation validation]] helps verify that the required problem remains solvable.

Puzzles can carry a whole game or occupy a five-minute stretch of an adventure. Either way, the designer needs to understand the rules, what the player knows, and which decision makes the activity worth solving.

## Find your starting point

| Chapter | What you'll work on |
|---|---|
| [[Game Design/Puzzle Design/Puzzle Design Fundamentals\|Puzzle Design Fundamentals]] | Identify the actual problem the player is solving. |
| [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces\|Rules, Constraints and Solution Spaces]] | Specify the rules and verify solutions. |
| [[Game Design/Puzzle Design/Reasoning Discovery and Experimentation\|Reasoning Discovery and Experimentation]] | Support inference and useful experimentation. |
| [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]] | Make evidence readable without exposing the answer. |
| [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|Teaching Puzzle Mechanics]] | Introduce a rule and test whether players learned it. |
| [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing\|Puzzle Difficulty and Sequencing]] | Manage challenge and learning across puzzles. |
| [[Game Design/Puzzle Design/Spatial and Environmental Puzzles\|Spatial and Environmental Puzzles]] | Build puzzles out of space and movement. |
| [[Game Design/Puzzle Design/Logic and Deduction Puzzles\|Logic and Deduction Puzzles]] | Work with constraints, candidates and proof. |
| [[Game Design/Puzzle Design/Systemic and Physics-Based Puzzles\|Systemic and Physics-Based Puzzles]] | Explore combinations of rules and emergent solutions. |
| [[Game Design/Puzzle Design/Puzzle Hint Systems\|Puzzle Hint Systems]] | Help a stuck player make their next decision. |
| [[Game Design/Puzzle Design/Unintended Solutions and Puzzle Exploits\|Unintended Solutions and Puzzle Exploits]] | Distinguish clever solutions from broken rules. |
| [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle Failure Recovery and Reset]] | Keep experimentation and recovery practical. |
| [[Game Design/Puzzle Design/Puzzle Accessibility\|Puzzle Accessibility]] | Separate reasoning from unnecessary barriers. |
| [[Game Design/Puzzle Design/Puzzle Documentation and Production\|Puzzle Documentation and Production]] | Communicate puzzle behavior and dependencies. |
| [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle Playtesting]] | Observe what players understand and where they get stuck. |
| [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]] | Build and test an original paper puzzle. |

If you're studying puzzle games as a genre, start with [[Game Design/Genre Dissection/Game Genres/Puzzle\|the Puzzle genre reference]]. This section is about making puzzles, regardless of the game they're in.

The [[Game Design/Puzzle Design/Puzzle Design Practice Exercise#Verify the state model|Switchyard Nine state model]] provides a shared test fixture for the individual chapters in this section. Use it to separate verifying valid solutions from investigating how a player discovers them.

## Build something small

Draw a room with one movable object, one switch and one exit. Decide what makes the switch work and what happens if the player removes the object. Then draw a second version that asks the player to use the same rules in a different order. Don't worry about environment art yet. Use [[Game Design/Level and Encounter Design/Greyboxing and Blockouts\|greyboxing]] when the layout matters, and [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]] when the state changes are the tricky part.

## Build a puzzle family around one idea

Start with a single authored puzzle and write down the intended realization. Keep the rules and feedback stable while changing one relationship, such as the position of a switch. Then check whether the new layout supports a different reasoning path.

The [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]] has a small finite generator example that varies a switch location. Every candidate is checked for solvability and recovery. The accepted candidates still need to be played by people who haven't seen the answer.

This approach is useful even when the final puzzles are all handcrafted. Generating several arrangements can expose interesting problems for the designer to refine. Use [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]] to choose which parts of the problem can vary, and [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|Teaching Puzzle Mechanics]] to preserve the learning order.


## Design the realization before choosing the puzzle's size

A puzzle asks the player to redirect power from one machine to another. The intended realization is that power can be transferred rather than generated. Adding a larger room, more switches or a longer route does not necessarily strengthen that realization.

Start with a situation where the player can observe a powered machine and an unpowered machine. Establish a reason to change the allocation, then provide a way to inspect the consequences. The first useful prototype may need only two machines and one transferable power source.

```mermaid
flowchart TD
    A["Intended realization"] --> B["Rules and observable evidence"]
    B --> C["Small playable problem"]
    C --> D["Verify possible solutions"]
    D --> E["Observe player reasoning"]
    E --> F["Revise the problem"]
```

Once the relationship is understood, a later puzzle could require the player to power a machine temporarily, use its output and then move the power elsewhere. That variation asks the player to apply the rule in a different way rather than merely repeat a longer sequence.

Use [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces|solution spaces]] to establish feasibility, [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue design]] to establish what the player can know and [[Game Design/Puzzle Design/Puzzle Playtesting|puzzle playtesting]] to investigate what they actually understand.

The [[Game Design/Puzzle Design/Puzzle Design Practice Exercise|Switchyard Nine exercise]] provides a bounded example of these relationships. Its state graph can be verified before any art or movement controller is built. That verification establishes the possible outcomes, not the quality of the reasoning experience.

## Further reading

- Scott Kim, [*The Puzzlemaker's Survival Kit: Principles, Case Studies and Design Process*](https://gdcvault.com/play/1022731/The-Puzzlemaker-s-Survival-Kit), GDC (2003).
- Jesse Schell, [*The Art of Game Design: A Book of Lenses*](https://www.oreilly.com/library/view/the-art-of/9781466598645/), second edition (2014).
- Jeremy Gibson Bond, [*Introduction to Game Design, Prototyping, and Development*](https://www.informit.com/store/introduction-to-game-design-prototyping-and-development-9780134659862), second edition (2017).

A puzzle that works in isolation still needs to survive integration into its level. [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates\|Milestones and readiness gates]] helps define that evidence.

## Choose what the player needs to work out

A maintenance panel has three controls and a locked exit. Consider three different contracts for the same assets.

| Version | What the player needs to determine | What success establishes |
|---|---|---|
| Instructions identify the correct control | Locate and operate it | The instruction was followed |
| Evidence identifies the correct control | Interpret the evidence | A compatible answer was selected |
| Controls change one another's states | Plan a legal sequence | The required state was reached |

None of these versions is inherently better. The first could be an appropriate introduction to an interaction that matters later. The second could test deduction. The third could test planning around state transitions.

Suppose the second version has three possible controls and one correct answer. Without evidence, a uniformly random first choice succeeds one third of the time. If incorrect choices can be retried freely without repetition, the player can guarantee success within three choices. Completion therefore cannot establish that the evidence was understood.

Before building the room, write the intended realization, what the player can inspect, and how you will distinguish a reasoned solution from a successful guess. Then decide which alternative solutions should be accepted. Use [[Game Design/Puzzle Design/Logic and Deduction Puzzles|deduction]] and [[Game Design/Puzzle Design/Puzzle Playtesting|puzzle playtesting]] to separate these questions.
