---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/concept-development-and-pre-production/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on moving from an idea to a credible production direction.

You've got a pitch for a game about exploring flooded ruins. The pitch could describe a stealth game, a traversal game or a resource-management game. Before you commit to building a world, find out which activity actually deserves to be at the center of the experience.

## Separate the idea from the commitment

Use the [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump\|Context Dump]] to capture possibilities without turning each one into an approved task. Then turn the strongest ideas into an experience goal and a repeatable activity.

| Idea | Question to answer | Smallest useful investigation |
|---|---|---|
| Water level changes the route | Do players plan around rising water? | One room with two water heights and two routes. |
| Oxygen is scarce | Does the meter create useful decisions or constant distraction? | One short loop with two air sources. |
| Salvage can be traded | Does the player care which items they recover? | Two items, a carrying limit and a simple exchange. |

Try the interactions separately before combining them. If a prototype is fun without an expensive subsystem, you have useful information about its value.

## Turn uncertainty into decisions

For each major assumption, record the question, the test, the evidence needed and the decision that follows. A prototype can show that a player enjoys comparing routes. It can't establish that a hundred rooms can be built on budget or that the mechanic remains interesting for twenty hours.

The [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test]] helps pressure-test the concept. Pair it with the [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|Genre Execution and Scoping Blueprint]] to check expectations and workload.

Before growing the team or committing to a content pipeline, establish:

- The player experience and activities you're pursuing.
- Which mechanics have evidence behind them and which remain guesses.
- Target platform and project constraints known to the team.
- How a representative piece of content will be built and evaluated.
- The major unknowns, their owners and the next decision date.
- Alternatives if a costly assumption fails.

These outcomes can develop over several overlapping cycles. Don't hide unknowns behind a polished pitch. Write down the difference between an approved direction and an approved production commitment.

Mark Cerny and Michael John's [*Game Development Myth vs. Method*](https://media.gdcvault.com/GD_Mag_Archives/GDM_June_2002.pdf#page=19) (2002) describes a prototype-led approach to pre-production. Richard Lemarchand's [*A Playful Production Process*](https://mitpress.mit.edu/9780262045513/a-playful-production-process/) (2021) is further reading on moving from ideas to a tested production direction.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

For a spatial game, build the initial [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|3Cs]] together before treating the movement and layout assumptions as settled.

## Test combinations after testing the individual ideas

Suppose a flooded-ruin prototype contains oxygen management, underwater navigation and a limited carrying capacity. Each mechanic works on paper. Combined, players may be spending more time returning to the surface than exploring the ruin.

Test a short version of the loop with oxygen enabled, then a comparable version without the oxygen constraint. Watch what changes. Do players plan routes around safe air pockets? Do they abandon interesting side paths because the return cost is too high? A constraint that creates useful decisions for one room may become repetitive across a longer game.

| Unknown | Evidence that would change the direction |
|---|---|
| Oxygen creates route planning | Players choose and explain different routes |
| Carrying limits matter | Different salvage choices produce different trips |
| Water height changes exploration | Players use new routes after a water change |
| The combination is sustainable | Repeated runs still offer useful decisions |

Don't promise that every mechanic in the pitch will survive pre-production. A good investigation can identify which parts should be simpler or left out.

Before approving a larger prototype, write the result you need to observe and the costliest unanswered production question. For example, the water system might be fun but difficult to author across dozens of levels. Test the room-building workflow before committing to the full world. Use [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|Core Gameplay Loops and Progression]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|Feature Scoping and Feasibility]].

## Prototype the fantasy before expanding the feature list

A pitch describes a game in which the player becomes the best field specialist in a remote settlement. The first production plan includes a large map, a dozen creatures, equipment crafting and branching quests.

Strip that plan down to the relationship it needs to prove. In Marsh Warden, that relationship is between observations, equipment choices, creature behavior and a result that matters to the settlement.

| Build now | Defer until the relationship works |
|---|---|
| One approach and one crossing | A large connected world |
| Two recognizable creature behaviors | A full creature roster |
| Two tools with conditional uses | An equipment economy |
| A readable result for the settlement | Branching quest campaigns |

This isn't a rule for shipping a small version of every feature. It is a way to reduce the cost of answering a difficult question. If reading the creature behavior is not interesting, making more creatures is unlikely to address that problem alone.

Ask the team to decide what this prototype cannot prove. The bridge test will not establish the long-term enjoyment of crafting or whether players want to explore a larger world. Those deserve their own tests if they become important to the design.

Once the single encounter works, build a second layout with the same behavior rules. The team can then investigate whether learned knowledge transfers, rather than treating a successful scripted demonstration as proof of the wider concept.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|the genre scoping blueprint]].

## Test whether two concepts compete for the same player attention

A prototype combines deliberate stealth with a real-time resource management mechanic. Players need to watch enemy patrols while periodically maintaining a device. Both mechanics work when tested separately, but their simultaneous demands may leave too little time to make meaningful decisions.

Build three short scenarios using the same objective and environment where practical.

| Scenario | Primary question |
|---|---|
| Patrols without device maintenance | Can players read and exploit patrol patterns? |
| Device maintenance without patrols | Is resource timing understandable and interesting? |
| Patrols with device maintenance | Do the mechanics create meaningful competing decisions? |

Record what players observe, what they choose to do and whether failures are understandable. A higher failure rate in the combined scenario could be intentional difficulty. It could also mean that one mechanic prevents the player from reading the other. The observations matter more than the count alone.

If the combination fails, try changing when maintenance opportunities occur rather than immediately removing either mechanic. The team may discover a useful rhythm of observation, preparation and execution. If the resource system still contributes little to the intended experience, that is evidence for reconsidering the concept.

> [!TIP] Test the relationship before expanding either system
> Adding more patrol types and maintenance recipes makes the combined prototype more expensive without necessarily answering whether the mechanics work together.

Define what the next experiment must establish before committing to additional content. See [[Game Design/Game Design Production and Collaboration/Design Pillars and Creative Direction|creative direction]] and [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices|prototype scope]].

## Establish what would make the team abandon an idea

A cooperative traversal mechanic lets two players carry a bridge. The early concept assumes cooperation will produce interesting choices rather than merely requiring both players to hold a button.

Before adding a second bridge type, identify an experiment that could invalidate that assumption. Build one short route with two plausible placement choices and a reason to coordinate. Observe whether players negotiate where to place the bridge, whether one player makes every decision and whether the carrying interaction offers meaningful participation to both.

Define how the team will respond to the result. If meaningful cooperation occurs only during placement, test removing the shared carrying requirement. If placement choices are trivial, change the route before concluding that cooperation itself is uninteresting.

Do not set an arbitrary success percentage without a reason or treat a handful of observations as representative of every player. The initial experiment is a way to reduce uncertainty and decide what to investigate next.

See [[Game Design/Game Design Production and Collaboration/Design Pillars and Creative Direction|design pillars]] and [[Game Design/Playtesting Iteration and Evidence/Prototype Validation|prototype validation]].
