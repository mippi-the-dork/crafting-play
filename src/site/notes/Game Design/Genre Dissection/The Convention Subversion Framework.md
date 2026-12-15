---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/the-convention-subversion-framework/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a Crafting Play design framework, not a validated psychological risk model. The worksheets and examples are intended for use in prototype reviews.

Players learn more than the controls when they play a game. They learn what a door means, which spaces are safe, what an objective marker is asking them to do, and what happens when they fail. They bring some of that knowledge from other games.

Subversion means deliberately challenging one of those expectations. It's a design tool, not a requirement for innovation. The point is to create an experience that the convention wasn't giving you, not to prove that your game is clever.

## The implicit genre contract

The genre contract is shorthand for the expectations a game establishes through its presentation, rules, prior examples and promises. It's not a literal contract, and not every player arrives with the same expectations. See [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]].

A mental model is a player's working explanation of how the game works. When the game introduces a familiar situation, players apply that explanation. Peter Howell's [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536) (2011) considers deliberate disruption of learned gameplay expectations, particularly in horror. The following framework applies that idea to practical design decisions.

| Type of convention | Example | Risk when changing it |
|---|---|---|
| Surface trope | A fantasy shopkeeper or a familiar story archetype | The change may be confusing or may go unnoticed |
| Supporting convention | A map, quest marker or standard save room | The player may lose useful information or a recovery opportunity |
| Load-bearing rule | Jumping clears a gap, a block stops specific attacks, a match has known victory conditions | Players may no longer be able to reason about outcomes |
| Explicit promise | A clearly designated safe checkpoint or an accessibility option | Breaking the promise can affect trust beyond the fictional world |

Trope fatigue isn't the same problem as a rule violation. Replacing a tired story beat is different from suddenly making the player's controls unreliable. Both can be intentional, but they require different safeguards.

## Constructive and destructive subversion

The distinction is based on how a change serves the experience, not whether a player likes every consequence.

| Review dimension | Constructive possibility | Warning sign |
|---|---|---|
| Purpose | The change reveals a new decision, theme or perspective | Novelty or punishment is the only reason |
| Communication | Players can learn what changed, before or after the reveal | Important rules remain impossible to infer |
| Agency | Loss of an old option creates an intended consequence or a new meaningful choice | The game promises control it doesn't actually provide |
| Behavior | Players experiment or rethink an assumption | Players stall, repeat tedious checks or stop trusting necessary information |
| Narrative fit | The change supports or deliberately challenges the story | An accidental contradiction obscures the point |

A dependable sanctuary, such as a familiar *Resident Evil* save room, illustrates why a supporting convention may matter to the experience. A stealth game where cover fails randomly is a different design from one where a guard can inspect known hiding spots. The latter gives players something to learn. That doesn't mean every surprise has to be telegraphed in advance. A horror game might deliberately withhold information, and a comedy might be funnier if an expectation fails without warning. The cost and reversibility of the failure matter.

## Four kinds of subversion

These four categories overlap. Use them to identify what expectation you're targeting.

**Mechanical**

- **Target:** Rules, goals and interaction verbs
- **Example to study:** *Undertale*, *Shadow of the Colossus*, *Sifu*
- **Design question:** What does an alternative rule make possible?

**Narrative and ludonarrative**

- **Target:** Character motives, authored events, relationship between actions and story
- **Example to study:** *BioShock*, *Spec Ops: The Line*
- **Design question:** Does the game make its commentary understandable, even if the player has limited control?

**Interface and meta**

- **Target:** HUD, menus, fourth-wall expectations
- **Example to study:** *Eternal Darkness*, *Inscryption*
- **Design question:** Does the disturbance stay inside safe, understandable software boundaries?

**Spatial and progression**

- **Target:** Navigation, gating, unlocks and information
- **Example to study:** *Outer Wilds*, *The Legend of Zelda: Breath of the Wild*
- **Design question:** Can players form a useful model of where to go and what they need?

### Mechanical

*Undertale* makes nonviolent interaction and enemy-specific behavior part of its encounter design. In *Shadow of the Colossus*, climbing and finding ways to reach a colossus's vulnerable areas are central to the fights. Both are opportunities to examine how changing the expected combat activity changes its meaning. *Sifu* is another useful study in how failure and aging interact with mastery.

A new option has to work as an actual choice. If nonlethal combat takes much longer and produces none of the rewards needed to progress, players may reasonably abandon it. See [[Game Design/Frameworks & Models/DORK Model/Feedback Loop for Creative Choices\|Feedback Loop for Creative Choices]].

### Narrative

*BioShock* uses the Would You Kindly reveal to reframe the player's obedience to instructions. *Spec Ops: The Line* interrogates the military hero fantasy through an authored campaign. Both raise questions about agency, authorship and the meaning of following orders. Don't assume every player interprets those moments the same way.

A linear story isn't automatically railroading. If the experience explicitly limits choice, the authored constraint can be the point. See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] for how to communicate the scope of a choice.

### Interface and meta

*Eternal Darkness* uses simulated malfunctions and other sanity effects to challenge the player's confidence in the interface. *Inscryption* incorporates meta moments, including a sequence involving file selection. Analyze how the fiction makes the interface part of play without confusing fictional events with actual loss of personal data. Never access or modify real user files without explicit permission. Offer safe alternatives for players who don't want that interaction. Test whether accessibility settings and genuine system warnings remain distinguishable.

### Spatial and progression

*Outer Wilds* is an exploration mystery where knowledge is a major form of progress. It isn't entirely free of equipment, navigation tools or physical obstacles. The question is how discoveries change what the player can do without needing a conventional equipment upgrade.

*Breath of the Wild* uses visual landmarks, player-placed map markers and exploration alongside conventional interface elements and objectives. It does not remove all map icons. Study the relationship between guidance and self-directed discovery rather than copying the absence of a specific UI element.

## The subversion trust audit

Use this before committing to a major rule change.

| Step | Question | If uncertain |
|---|---|---|
| Expectation isolation | What does this audience expect, and why? | Observe players in a comparable situation |
| Subversion delta | How far does the proposed rule move from that expectation? | Test the smallest meaningful change |
| Telegraph verification | What clues, feedback or opportunities to learn exist? | Test whether the surprise can be understood |
| Agency realignment | What choices, consequences or intended expressive limits replace the old rule? | Prototype the response and recovery path |

### Scorecard

Use a 1 to 5 rating for each dimension. A 1 means the evidence points to a major unresolved problem, 3 means mixed evidence or meaningful uncertainty, and 5 means a representative test supports the intended design. Scores are discussion prompts, not statistically validated measures of trust. Use Unknown when no good evidence exists.

| Dimension | Review question |
|---|---|
| Expectation clarity | Do intended players form the expected mental model? |
| Telegraph legibility | Can players recognize or make sense of the change? |
| Agency restoration | Does the changed rule give an appropriate response, or make a purposeful limit clear? |
| Ludonarrative fit | Does the change support the intended experience? |

The total is 4 to 20 when all four items are rated. As an optional triage convention, 16-20 suggests a candidate for further validation, 11-15 suggests investigation and mitigation, and 4-10 suggests a major rethink. A high total cannot override an unresolved safety, accessibility, data loss or fundamental design issue. Unknown items remain open risks. Don't use the number to greenlight production.

This trace turns an expectation into a testable rule change. Use it alongside the four-step audit, not as a score.

```mermaid
flowchart TD
    A["Identify learned expectation"] --> B["Propose a change"]
    B --> C["Provide cues and responses"]
    C --> D["Test player interpretation"]
    D --> E{"Fair and understandable?"}
    E -->|Yes| F["Retain or refine"]
    E -->|No| B
```

### The rule of fair exchange

If you take away something the player relies on, consider what replaces its function. That might be a different tool, a valuable insight, a new decision or an intentionally authored loss. The exchange doesn't have to be a reward. But the player should have a reason to keep engaging with the new rules.

### Worked example: Ghost-Protocol

A fictional stealth-horror game establishes safe refuges, then randomly turns some into monster ambushes.

| Audit | Finding |
|---|---|
| Expectation | The safe room has been explicitly taught as a recovery space |
| Delta | Random ambush threatens both recovery and progress |
| Telegraph | None in the initial pitch |
| Agency | No meaningful way to inspect, avoid or respond before entering |

An illustrative rating is 5, 1, 1, 2 (9/20). These aren't test results. They describe the reviewer's assumptions.

Try an alternate design. Compromised rooms flicker and emit a distinct hum, with accessible alternatives to those signals. A Flicker Scanner lets players inspect the door. Clearing a compromised room overcharges the sanctuary and enables supplies. Keep at least some genuinely safe places so the player has a dependable recovery option.

The revision might earn a provisional 18/20 in a paper review, but don't mistake that number for evidence. Test whether people notice the clues, understand uncertainty and use the scanner rather than stalling outside every door.

### The Stanley Parable paradox

*The Stanley Parable* plays with the narrator's instructions and the player's ability to defy them. The familiar two-door situation is an early opportunity to learn that the narrator reacts to disobedience. That relationship is the activity itself. Loops, apparent restrictions and contradictions can serve the comedy and the commentary.

A rigid audit would penalize the game for resetting choices or refusing a literal lore explanation. That's a useful limitation of the framework. Judge the expectation created by this game, not the expectations that would be appropriate for a different game. A brief authored loss of control may be the intended subject of play.

## Patterns for safe subversion

| Pattern | Method | Examples to examine |
|---|---|---|
| Telegraph and pivot | Teach an apparent rule, provide clues and let players discover the exception | Mimics in *Dark Souls*, disguised threats in *Prey* |
| Parallel rule system | Offer an alternate approach with meaningful costs and benefits | *Sifu*, *Metal Gear Solid 3* |
| Contextual justification | Make an unusual interaction understandable through the setting or role | *Dead Space*, *Control* |
| Gradual escalation (masked onboarding) | Establish simple interactions, then reveal the larger structure | *Inscryption*, *Doki Doki Literature Club!* (DDLC) |

None of these patterns is safe in every context. Test the scope of the surprise and how players recover. A simulated glitch that is amusing in a low-stakes story may be unacceptable if a player thinks genuine progress or accessibility settings are lost.

## Trope reference matrix

| Target | Possible subversion | What still needs to work | Study examples |
|---|---|---|---|
| Sanctuaries | A vulnerable checkpoint or disguised danger | Recovery and clear save status | *Alien: Isolation*, *Dark Souls* |
| Combat resolution | Nonlethal or social alternatives | Viable progression and consequences | *Undertale*, *Dishonored* |
| HUD and interface | Information becomes part of the fiction | Genuine accessibility and software boundaries | *Eternal Darkness*, *Dead Space* |
| Objective guidance | Landmarks or environmental directions | Ability to orient and recover | *Elden Ring*, *Ghost of Tsushima* |
| Ability gating | Knowledge unlocks previously misunderstood interactions | Clues and a learnable world | *Outer Wilds*, *Tunic* |

These are examples to study, not proof that a given method produced commercial success. Compare the rule, the signal, what players can discover and the cost of being wrong.

When reviewing a proposed subversion, use [[Game Design/Frameworks & Models/DORK Model/Navigating Genre Conventions\|Navigating Genre Conventions]] to identify the convention's existing job, [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] to investigate system conflicts and [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] to estimate the production cost. For the wider research workflow, see [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]].

## Remove the racing minimap without removing anticipation

Imagine a racing prototype where the team wants drivers to look at the environment rather than a minimap. A conventional minimap communicates curves, relative position and sometimes route choices. Turning it off removes several functions at once.

| Function | Proposed replacement | Failure to watch for |
|---|---|---|
| Anticipate a sharp curve | Advance signs and readable terrain | Player discovers the curve too late to react |
| Understand route choices | Distinct road layouts and directional clues | Player takes an unwanted route unknowingly |
| Understand relative position | Clear race position information | Player mistakes a nearby opponent for the leader |

Start by testing a two-corner track with the map enabled. Record where players look and what they know before braking. Next, remove only the map and retain the original track cues. Finally, introduce the alternative track cues. Test with different players to reduce the effect of memorization.

If the third version restores anticipation without drawing attention away from the road, you have a useful reason to continue investigating it. If newcomers still overshoot blind corners, don't assume they simply need more practice. The replaced convention may have performed a function that the new signs do not yet support.

Players who know the original rule will have different expectations from people learning the game for the first time. Give both groups a way to understand the replacement. Accessibility options may preserve some redundant information without undoing the design goal.

See [[Game Design/Genre Dissection/Game Genres/Racing#Make two corners reward different driving decisions\|the racing corner prototype]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]]. [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|The game UX practice exercise]] provides a way to investigate information and interaction.

## Test where the expectation came from

Howell, Stevens and Eyles' 2014 paper [*Disrupting the Player's Schematised Knowledge of Game Components*](https://dl.digra.org/index.php/dl/article/view/636) develops the earlier disruptive design approach. It distinguishes knowledge gathered from the current game, from other games and from experience outside games. The authors describe a proposed cognitive model and framework, with further work needed to assess the effects on player experience.

Suppose a player sees a red valve beside a sealed maintenance door. In a fictional game, this might carry three different expectations.

| Source of the expectation | What the player might believe |
| --- | --- |
| Earlier rooms in this game | Turning a valve opens the adjacent door. |
| Familiar games | Red means danger or a locked interaction. |
| Everyday experience | Turning a valve changes the flow of a liquid or gas. |

If the valve now controls pressure in the room instead of opening the door, test whether the player can explain the new rule after seeing its effects. Change the warning, the pressure feedback or the preceding examples one at a time. Don't conclude that confusing all players is good subversion.

The rule is easier to understand when learning it is an activity the player can perform. See [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|teaching puzzle mechanics]] and [[Game Design/Frameworks & Models/Emotioneering Model/Crafting and Navigating Player Expectations\|player expectations]] for ways to establish and revise that knowledge.

Reference: Howell, Peter, Brett Stevens and Mark Eyles. [*Disrupting the Player's Schematised Knowledge of Game Components*](https://dl.digra.org/index.php/dl/article/view/636). DiGRA, 2014, Conclusion and Future Work.


## Preserve the function when replacing a convention

A fictional tactical game normally highlights every enemy within a unit's sight range. A proposed variant removes the highlights to make reconnaissance more important. Removing them changes not only presentation but also the player's ability to distinguish observed threats from assumptions.

| Version | Information available | Question |
|---|---|---|
| Established convention | Every currently visible enemy is highlighted | Can the player reliably interpret visibility? |
| Removed convention | Enemy model only | Does the player confuse unnoticed enemies with hidden enemies? |
| Replacement | Visible enemies leave a readable observation record; stale observations are marked | Can the player reason about current versus previous knowledge? |

Keep the actual visibility rules identical during this comparison. Do not quietly change detection distance to compensate for the removed cue. If the replacement introduces a useful reconnaissance decision, test whether that decision survives repeated encounters and whether the player understands stale information.

Use a small encounter with one visible enemy, one previously observed enemy that moves out of sight, and one never observed enemy. Test whether the player can explain what they know before committing an action. This evaluates the function of the convention, not whether unfamiliar presentation is inherently worse.

See [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust|player trust]] and [[Game Design/Frameworks & Models/SSM Framework/SSM Framework|the SSM Framework]] to separate actual state from the player's understanding.

## Further reading

- Peter Howell, [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536) (2011).
- Don Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/) (2013), for conceptual models and signifiers.
- Noah Wardrip-Fruin, Michael Mateas, Steven Dow and Serdar Sali, [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369) (2009).
- Mobius Digital, official *Outer Wilds* game description.

## Separate surprise at a rule from surprise at an outcome

An exploration game teaches that every lit beacon marks a safe rest point. A later beacon is occupied by a threat. If the game changes what the beacon means without evidence, players may lose trust in all future beacons. If the beacon still marks a rest point but the threat temporarily prevents using it, the underlying convention can remain intact.

Prototype both interpretations. Ask players what they expect the next beacon to do before they reach it. This reveals whether the surprise has changed their model of the rule or only their expectation of the immediate situation.

The intended subversion may legitimately challenge a convention. The review should establish what the player can learn afterward, not simply whether the reveal surprised them. See [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust|player trust]].
