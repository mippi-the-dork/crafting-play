---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/puzzle/","dg-note-properties":{}}
---

# Puzzle

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Puzzle games ask players to work out a solution using rules and information. A solution may require reasoning, spatial manipulation, pattern recognition, language or physical experimentation. Speed can matter, but the useful distinction is what makes the player reconsider their approach. [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|Teaching mechanics through level design]] describes how to introduce and combine rules in a sequence of puzzles. For designing puzzles across genres, start with the dedicated [[Game Design/Puzzle Design/Puzzle Design\|Puzzle Design study path]].

Start with a rule that can be learned and a goal that can be tested. A puzzle is interesting when the player can form a hypothesis, try it and learn something from the result. If success requires guessing an arbitrary answer, the problem probably needs better clues. When designing a new mechanic, first build a puzzle that teaches the rule, another that combines it with a known rule and one that challenges a reasonable assumption. Compare this with the [[Game Design/Theory/Case Studies/Upcoming Case Studies/Candy Crush Saga - Game Theory\|Candy Crush Saga case study]], where uncertain future board states affect choices without necessarily introducing a strategic opponent.

### Prototype the learning curve

| Test | What to observe |
|---|---|
| First encounter | Can the player identify the goal and available actions? |
| Second encounter | Can they transfer the rule without prompting? |
| Combination | Do earlier rules still apply when combined? |
| Failure | Can they explain what went wrong and try again? |
| Hint | Does it expose the missing information rather than give away every step? |

Test without explaining the solution. Record actions and where the player changes strategies, rather than just completion time. Compare [[Game Design/Genre Dissection/Game Genres/Adventure\|Adventure]] for clue-based puzzles and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] for clear interaction rules.

For further study, Jesse Schell, [*The Art of Game Design: A Book of Lenses*](https://www.oreilly.com/library/view/the-art-of/9781466598645/), second edition (2014), discusses puzzles as a design topic. Use the lenses as questions to test rather than fixed rules.

**Games and related examples to study**

**Portal 2 (2011)**: Portals, switches, gels and other objects teach interacting rules across rooms. Study how initial demonstrations prepare players for later combinations.

**Tetris (1984)**: Falling shapes, rotation, line clearing and escalating pressure create a continuous spatial planning problem, rather than a fixed single-solution puzzle.

**The Witness (2016)**: Panels introduce rule systems through examples and increasingly complicated combinations. Observe which earlier puzzle teaches a rule needed later.

## Diagnose the difference between solving and discovering the rules

Build three rooms with a movable block, two switches and a door. A switch stays active only while something rests on it. The first room demonstrates one switch and one block. In the second, the player must leave a block on one switch and stand on the other to illuminate a shared indicator. In the third, provide two blocks and place both switches far enough from the door that standing on either switch cannot keep it open while crossing. The player must work out how to leave the blocks on the switches.

```mermaid
flowchart TD
    A["Observe state"] --> B["Form hypothesis"]
    B --> C["Try a move"]
    C --> D["Read the result"]
    D --> E{"Goal reached?"}
    E -->|No| B
    E -->|Yes| F["Apply rule elsewhere"]
```

The moment loop is hypothesis and test. The room loop is solve a constraint. The puzzle sequence develops a mental model that later rooms can challenge. Do not change what activates the switches between rooms without introducing a new rule.

Suppose players solve room two by pushing the block randomly and later fail room three. The completion data hides the fact that they did not learn the rule. Ask what they expect to happen when stepping off the switch before they try it.

Change one cue so that the door's connection to both switches is visible, then retest with new players. If they know the rule but cannot find a solution, the reasoning may be working as intended. If they still misunderstand the switch state, revise the communication before changing the puzzle layout.

Use [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|the Switchyard Nine practice exercise]] and [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|teaching puzzle mechanics]]. Compare [[Game Design/Genre Dissection/Game Genres/Adventure\|Adventure]] when knowledge of the fictional world matters more than a formal set of constraints.

# Logic Puzzles

Logic puzzles depend on reasoning from constraints rather than necessarily manipulating physical objects. A player should have enough information to infer a valid next step, even when several solutions are acceptable.

Write out the constraints independently of the visual presentation. Check for contradictions, alternate solutions and situations in which the player has to brute-force an answer. If a unique solution is required, validate uniqueness. Avoid conflating a deduction puzzle with a memory test. Give the player the ability to undo a move when experimentation is intended.

**Games and related examples to study**

**Portal 2 (2011)**: Portal 2 uses spatial reasoning about portal placement, momentum and mechanisms. A puzzle may also require execution.

**The Witness (2016)**: The Witness introduces symbol rules through clusters of panels, making recognition of the rule part of the challenge.

**Baba Is You (2019)**: The [developer-published description of Baba Is You](https://store.steampowered.com/app/736260/Baba_Is_You) describes movable rule blocks that change how the game works. Test a similar prototype for interactions that create unintended states, not just the intended solution.

# Match-3 Puzzles

Match-3 puzzles typically ask players to align groups of matching pieces, then clear or transform them. Swap rules, gravity, refills, blockers and score or board objectives create different challenges.

Tune level goals separately from random refills. A board with too few useful moves may force luck to dominate planning. Define what happens when no legal match remains and how cascading effects resolve. Distinguish a guaranteed starting configuration from later random events. Communicate matches through shape or symbols as well as color.

**Games and related examples to study**

**Bejeweled Deluxe (2001)**: Adjacent swaps and matches create a compact pattern-recognition loop.

**Candy Crush Saga (2012)**: Move limits, blockers and special candies change the objective from chasing points to solving particular board states.

**Puzzle & Dragons (2012)**: Moving orbs, combos and character abilities connect a matching board to RPG combat and party construction.

# Physics-based Puzzles

Physics puzzles make the simulated consequences of forces, mass, friction or motion part of the challenge. The player doesn't need accurate equations, but they need to predict enough to make a meaningful adjustment.

Decide which properties are simulated and which are simplified. Use consistent collision and reset behavior. If small input differences cause wildly different outcomes, check whether the player has adequate control to repeat an experiment. Teach important rules with isolated objects before building large contraptions. Compare [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]] for more on selecting useful abstractions.

**Games and related examples to study**

**Angry Birds (2009)**: Angry Birds uses projectile trajectories, structures and material behavior. Study how an unsuccessful shot reveals something about the construction.

**World of Goo (2008)**: World of Goo uses flexible connections and gravity, making structural stability compete with available building pieces.

**Portal 2 (2011)**: Momentum and physical objects support challenges that also use switches and authored rules. Not every solution depends on realistic physics.

# Word Puzzles

Word puzzles use linguistic knowledge, associations, spelling or vocabulary to constrain possible answers. The same puzzle may test different skills depending on how the clues are written.

Define the accepted dictionary, regional spelling rules and treatment of proper nouns. Avoid pretending that an obscure word is inherently a clever deduction. Test with players from different language backgrounds and explain rejected answers when possible. Localization often requires rebuilding rather than translating puzzles literally.

**Games and related examples to study**

**The New York Times Crossword (1942 onward)**: Clues and crossing answers combine recall, wordplay and constraints.

**Word Search (traditional and digital versions)**: Finding words in a grid emphasizes visual scanning and recognition rather than clue interpretation.

**The New York Times Connections (2023)**: The New York Times Connections groups words by relationships, including deliberate competing associations. Study how ambiguity is resolved by the full set of groups.

# Sudoku

Sudoku asks players to place symbols into a grid while obeying row, column and region constraints. Standard Sudoku uses digits, but the task is logical placement, not arithmetic.

When generating or authoring a puzzle, check that it has a solution, and verify uniqueness if promised. Difficulty depends on the deductions needed, not just the number of filled cells. Candidate notes, undo and nonintrusive hints support reasoning. Make selected cells and conflicting values distinct independently of color.

**Games and related examples to study**

**Sudoku (classic print and digital implementations)**: Standard grids provide a compact example of interacting row, column and region constraints.

**Killer Sudoku (Classic Variant Standard)**: Killer Sudoku adds cage totals to the placement rules. The arithmetic introduces another type of deduction.

**Sudoku.com - Number Games**: A digital reference for number entry, candidate notes, hint interfaces and different difficulty labels. Study a specific version rather than assuming all modes share rules.

# Crossword Puzzles

Crosswords use written clues and intersecting entries to support vocabulary, recall and wordplay. Crossing letters make a difficult clue easier once neighboring answers are known.

Author a grid with fair crossings. A cluster of obscure words crossing each other can create a dead end even when each clue is technically valid. Keep tense, plurality and clue conventions consistent. For digital versions, make keyboard navigation, direction selection and correction predictable. A hint should distinguish revealing a letter from explaining a clue.

**Games and related examples to study**

**The New York Times Crossword (print since 1942, digital editions)**: Study theme entries, clue conventions and crossings across puzzles of different difficulty.

**Crosswords DS (2008)**: Crosswords DS uses a touch interface to adapt letter entry and navigation to a handheld screen.

**Crossword Dungeon (2014)**: Crossword Dungeon combines completing words with dungeon combat. Compare whether progression adds meaningful constraints or merely interrupts solving.

# Jigsaw Puzzles

Jigsaws ask players to reconstruct an image or shape from pieces. Shape, edge features, image content, piece count and available workspace affect the challenge.

Design the interaction before choosing a difficult picture. The player needs to rotate, sort, inspect and move pieces without losing track of the board. Snapping should confirm an actual fit, not lure players into false matches. Test repeated colors, visually similar pieces and alternate zoom levels. Cooperative versions need shared state and conflict resolution for simultaneous grabs.

**Games and related examples to study**

**Jigsaw Puzzle Dreams (2020)**: Jigsaw Puzzle Dreams makes arranging and inspecting pieces in a virtual setting part of the interaction.

**Glass Masquerade (2016)**: Glass Masquerade uses stylized stained-glass-like pieces and silhouettes, changing the balance between image recognition and shape matching.

**Puzzle Together (2020)**: Puzzle Together uses multiplayer collaboration around piece placement. Study how players divide work and keep track of shared progress.

# Tile-matching Puzzles

Tile-matching games involve grouping or aligning symbols under specific placement and clearing rules. Match-3 is one family, but falling, sliding and rising-board formats can demand different reasoning.

Define which tiles can be moved, how groups count and when the board updates. Immediate cascades can be readable in a small board but confusing at high speed. Show cause and effect in the order it happens. If a score rewards chains, teach the difference between a deliberate chain and an accidental cascade.

**Games and related examples to study**

**Bejeweled 2 (2004)**: Bejeweled 2 offers swap-based matching and variations on time or board goals.

**Candy Crush Saga (2012)**: Candy Crush Saga combines matching with goals, blockers and special-piece interactions.

**Panel de Pon / Tetris Attack (1995 Japanese release, 1996 Tetris Attack)**: The rising board and horizontal swaps make planning chains under time pressure different from ordinary match-3 play.

# Pattern Recognition Puzzles

Pattern recognition puzzles involve identifying a relationship in a collection or sequence. A pattern may concern shape, sequence, color, movement, sound or behavior.

Give the player examples that distinguish the intended rule from plausible competing rules. One example rarely determines a unique pattern. Add variation that confirms the relationship, not merely more copies of the same pattern. If recognizing a sound or color is the key action, provide equivalent accessible cues where possible.

**Games and related examples to study**

**The Talos Principle (2014)**: Sigil pieces fit constrained arrangements, while other puzzles use devices and spatial logic. Study the different types of recognition and reasoning separately.

**Lumines (2004) / Lumines Remastered (2018)**: Spatial groups and a moving timeline combine visual pattern planning with musical presentation.

**Mastermind (1970, physical and digital adaptations)**: Feedback about guesses narrows the possible hidden codes. Study how information is revealed without exposing the exact solution.

# Riddle-based Puzzles

Riddle puzzles communicate the goal or solution indirectly through words, images, environmental clues or symbolic relationships. They rely on interpretation, so a puzzle needs evidence beyond an author's private association.

List plausible alternative answers and the reason the intended answer fits better. Test whether the riddle still works in context and in translation. Use environmental cues to narrow interpretation. Avoid interpreting every unexpected answer as failure when it satisfies the stated conditions.

**Games and related examples to study**

**Batman: Arkham Asylum (2009, Riddler challenges)**: Environmental observations and scanning connect riddles to particular objects or spaces.

**Myst (1993)**: Journals, symbols, machines and spatial clues create interdependent puzzles rather than relying only on verbal riddles.

**The Legend of Zelda: Link's Awakening (1993)**: Character requests, item clues and dungeons combine inference with adventure progression, including Face Shrine and ghost-related events.

## Distinguish two possible puzzle rules

A fictional panel displays a lit sequence: 2, 4, 8. The intended rule is to double the previous value. A player might instead infer that the differences increase by two (2, then 4, then 6). Both hypotheses fit the evidence so far.

| Next shown value | Doubling | Increasing differences |
|---|---|---|
| 16 | Fits | Doesn't fit |
| 14 | Doesn't fit | Fits |

Presenting more instances of 2, 4, 8 won't resolve that ambiguity. A fourth value can distinguish these two candidate rules, although many other rules might still fit a finite sequence.

> [!TIP] Write the competing interpretation
> Before testing, record one plausible incorrect rule that the existing clues support. Choose a clue that separates it from the intended rule. Observe whether players revise their reasoning, rather than simply whether they finish.


## Verify that a hint preserves the remaining reasoning

A fictional logic puzzle contains three switches, A, B and C. Exactly two must be on. A separate clue establishes that A and B cannot both be on.

| Candidate pair | Exactly two on? | A and B not both on? |
|---|---|---|
| A and B | Yes | No |
| A and C | Yes | Yes |
| B and C | Yes | Yes |

The clues leave two valid candidates. If the author intends A and C as the unique answer, another constraint is necessary. A hint that says C must be on is logically implied by the existing clues and does not distinguish the remaining candidates. A clue that B must be off resolves the ambiguity but also reveals the final distinction directly.

Decide whether the puzzle needs a unique solution or can accept either valid arrangement. If it requires another inference, design evidence that lets the player derive the missing distinction rather than simply stating the answer.

Test the hint at the point where the player is stuck. Record which candidates they have eliminated and why. A hint that helps a player who has not understood the first constraint may be redundant for someone who has already narrowed the possibilities.

Use [[Game Design/Puzzle Design/Puzzle Design|puzzle design]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|observing player behavior]] to distinguish progress in reasoning from completion alone.
