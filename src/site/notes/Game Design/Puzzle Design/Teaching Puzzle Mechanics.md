---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/teaching-puzzle-mechanics/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on introducing mechanics and transferring knowledge between puzzles.

The first room teaches the player that a battery powers one machine. The next room contains three machines and one battery. The interesting question isn't how quickly they remember the first room. It's whether they understand that the battery can be moved and reused. [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience\|Onboarding]] covers the other interactions a player may need to learn before reaching the puzzle.

## Teach the rule, not the route

Give the player a small, safe encounter in which the new rule has a clear effect. Make the interaction discoverable and let them observe the result. Then change the geometry or context while keeping the rule intact.

| Stage | Example with a battery |
|---|---|
| Introduce | Plug a battery into a socket to open one gate. |
| Reinforce | Use a battery at a second socket with a different layout. |
| Combine | Power one mechanism while retrieving another battery. |
| Recontextualize | Realize a battery can be removed from a machine that no longer needs power. |
| Transfer | Solve a new layout without the original prompts. |

This is a design technique, not a mandatory five-room sequence. If your audience already understands the interaction, start where they have something new to learn. If a mechanic depends on unfamiliar controls, teach those separately.

## Avoid accidental lessons

Imagine the tutorial has a green socket for a battery and a blue socket for a decorative lamp. The player may form the rule that only green sockets accept batteries. If a later puzzle uses a blue battery socket, what looks like a clever subversion may be a contradiction of what you taught.

List the important assumptions a tutorial might create. Retain consistent rule cues across the level, and explicitly communicate legitimate exceptions. The [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK model]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] offer ways to examine those expectations.

A player can also carry assumptions from other games. Peter Howell described challenging those learned expectations in [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536) (2011). For a puzzle, a useful application is to give players evidence that a familiar assumption is wrong. That is different from silently changing a rule they have already learned in your game.

When testing, don't tell the player to repeat the lesson. Give them a new problem where the knowledge is useful but not announced. Watch the action they attempt first, whether they recognize the same rule, and how they adjust.

Use [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|Teaching Mechanics Through Level Design]] for the spatial implementation and [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing\|Puzzle Difficulty and Sequencing]] for planning the larger learning curve.

## Teach the invariant before generating the practice

Start with an authored switch puzzle where the player can see the switch and two gates change together. The next puzzle keeps the same rule but relocates the switch and changes the approach.

When generating practice variants, preserve the rule cues and ensure the required observation is available. A generated tutorial can work, but it must still demonstrate the intended relationship. If the first lesson depends on a particular sightline, that is a placement requirement.

Use an unfamiliar second layout to check transfer. If the player remembers a route but cannot explain why a newly placed gate is closed, they may not have learned the rule.

The finite variants in [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]] let you inspect this difference without writing a new game system. See [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|Authored Moments in Procedural Experiences]] for protecting specific teaching moments.

## Teach the difference between two plausible explanations

When designing a demonstration, write the intended rule and one believable wrong rule. Make sure the lesson eventually presents a case where those rules predict different outcomes.

In [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Relay Workshop]], powering one and two-unit machines is consistent with either a two-machine limit or a four-unit load limit. An attempted two plus three-unit combination distinguishes them. A different workshop checks whether the player has learned the capacity relationship rather than a button sequence.

Don't introduce an unrelated timer or change the controls during that test. You need to be able to tell whether the player learned the rule or simply learned to avoid a particular object.

## Transfer the lesson without preserving the route

In Switchyard Nine, the baseline switch is at E. A generated variant can use B, D, F or H. The switch location changes but the seal and gate rules do not.

The variant with the switch at B changes how the player can reach the switch. Both layouts have a nine-action minimum, but that doesn't make the teaching situation equivalent. A player who memorized a path to E may now be looking for a switch that isn't there.

Test recognition of the switch, a predicted gate change and the persistence of the collected seal separately. Let the player reason about the new arrangement. If the switch itself is hard to find, investigate wayfinding before attributing the failure to the puzzle rule.

Use [[Game Design/Puzzle Design/Puzzle Design Practice Exercise#Generate a small family of valid layouts|the verified variants]] and [[Game Design/Puzzle Design/Puzzle Playtesting|puzzle playtesting]].


## Teach a persistent consequence with a reversible demonstration

A switch temporarily opens a gate while it is held down. A second switch permanently unlocks another gate. If both gates initially open when activated, a player might reasonably believe the switches follow the same rule.

Create a small teaching sequence that lets the player release each switch and observe the different result.

| Action | Temporary gate | Persistent gate |
|---|---|---|
| Activate | Open | Open |
| Release | Closed | Open |
| Return later | Closed | Open |

The important teaching moment is release, not activation. A demonstration that ends as soon as the gate opens cannot distinguish the two rules.

Give the switches distinct, consistent signifiers so players can apply their knowledge before committing in a later puzzle. Let them inspect the gate after release without losing access to the teaching area.

In a transfer puzzle, change the layout and require the player to reuse a movable power source or leave a temporary switch occupied. Ask for a prediction before the action if the test procedure allows it without giving away the answer.

If the player correctly predicts persistence but cannot operate the switch, investigate the interaction separately.

See [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models|mental models]] and [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design|teaching through space]].

## Exercise: test a rule at its boundary before combining it

A switch remains active for three seconds after release. A teaching room requires one second of travel, so the player can succeed without knowing the duration. A later room requires exactly three seconds.

Decide whether arrival at the expiration instant succeeds, and give the player a readable means to predict the remaining time. Practice with clearly short and clearly long routes before asking for a boundary-sensitive action.

If the later puzzle combines the switch with an unrelated movement challenge, test whether failure comes from misunderstanding the persistence rule or from executing the route. See [[Game Design/Puzzle Design/Puzzle Playtesting|puzzle playtesting]] for separating these observations.

## Further reading

- Peter Howell, [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536) (2011).
- Ira Fay, Jesse Schell and Naomi Clark, [*Teaching Puzzle Design*](https://gdcvault.com/play/1025845/Teaching-Puzzle), GDC (2019).

## Test transfer with examples that break incidental correlations

A tutorial teaches a shared power capacity of four units. The player may activate any subset of distinct machines, and all active machines must fit the capacity. The first demonstration contains machines with loads of two units each. Two machines fit; three do not.

Two explanations predict those results: at most two machines can be active, or total load must not exceed four. A player who learns the first explanation can finish the tutorial without learning the intended rule.

| Active loads | Two-machine hypothesis | Four-unit capacity rule |
|---|---|---|
| 2, 2 | Allowed | Allowed |
| 2, 2, 2 | Rejected | Rejected |
| 1, 1, 2 | Rejected | Allowed |
| 2, 3 | Allowed | Rejected |

The last two examples distinguish the explanations in opposite directions. One demonstrates that more than two machines can be supported; the other demonstrates that two machines can exceed capacity.

Provide distinct machines with readable load values and keep the interaction and response consistent. Give players a chance to predict each result before committing. Then present a new arrangement that requires them to choose an eligible combination, rather than merely repeat either demonstration.

The two additional fixtures are not a complete test of every possible mental model. A player may still memorize a list of accepted combinations. Observe their reasoning with unfamiliar loads and a different goal. If they cannot read a load label, that is an information problem rather than evidence that they failed to learn the capacity relationship.

See [[Game Design/Puzzle Design/Reasoning Discovery and Experimentation|competing explanations]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|transfer testing]].
