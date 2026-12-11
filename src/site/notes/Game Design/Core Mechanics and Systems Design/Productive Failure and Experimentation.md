---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/productive-failure-and-experimentation/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on designing mistakes that give players an opportunity to learn, recover and try something different.

A player activates the wrong machine and gets a failure sound. They try another button, get the same sound and eventually find the combination that opens the door. They succeed, but they may have learned nothing about why it opened.

In this chapter, productive failure means a failed attempt followed by a useful change in understanding or approach. This is a working design definition, not a claim that every failed attempt produces learning. Failure on its own isn't productive. The player needs a way to recognize the problem, form a different idea and try it.

Andrea Gauthier and Jodie Jenkinson studied a molecular biology game and a comparable interactive simulation. Their 2018 analysis reported more productively negative experiences in the game condition and more exploratory behavior in the simulation condition. The game used mandatory activities and additional rules. Their setting was a controlled educational study, with limited play time. This isn't evidence that adding arbitrary punishment makes an entertainment game more educational or enjoyable.

## Design what happens after a mistake

| Failure | What the player needs next |
| --- | --- |
| Action rejected | Know that it didn't happen and which requirement wasn't met. |
| Unexpected outcome | Observe the relevant change and have a chance to investigate it. |
| Poor plan | Understand the cost and see an alternative worth trying. |
| Execution error | Recognize the timing or movement miss and practice again. |
| Irrecoverable state | Recognize the dead end and access a defined recovery option. |

The mistake doesn't need a written explanation every time. A failed jump with a clear landing position can communicate the problem by itself. If the failure is intentionally mysterious, make sure there is some way to investigate the cause.

## Make an experiment worth the cost

Return to [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Relay Workshop]]. The player has two units in use and tries to turn on a three-unit machine. The generator rejects the request. The previous load stays at two.

Compare three versions of the response.

| Version | Rejection response | Recovery |
| --- | --- | --- |
| A | A generic failure tone. | Retry immediately. |
| B | The two active units remain visible and the attempted additional three units exceed the four-unit capacity indicator. | Retry immediately. |
| C | The same information as B. | Reset to all machines off, with zero load, before retrying. |

A and B isolate the information available after the failure. B and C change the recovery cost. Keep the rules, controls and starting state fixed for each comparison. Ask whether the player changes their prediction, not just whether they complete the task faster.

If losing the workshop is meant to be a consequence of a deliberate high-stakes decision, that belongs in a different prototype. Don't add a reset penalty here and then claim it teaches the load relationship.

## Let players investigate, then let them commit

A sandbox and a structured challenge can serve different needs. In the sandbox, the player can test machine combinations without an objective. In a challenge, they must keep the two-unit pump running and find another machine that fits within the remaining capacity.

The first situation encourages exploration. The second requires the player to use a specific relationship. Don't assume players visited an optional practice station before reaching a mandatory challenge. If the knowledge is required, make it available along the routes players can actually take.

Gauthier and Jenkinson's comparison offers a useful question for designers: which activities are required by the game and which are left to the player to discover? The exact balance depends on the kind of learning and play you're trying to support.

## Distinguish learning from reflection

Rilla Khaled's chapter *Questions Over Answers: Reflective Game Design* (2018) proposes ways for games to invite players to reconsider assumptions instead of always supplying a single correct answer. The chapter examines examples and approaches to design, rather than demonstrating that ambiguity produces a particular learning outcome.

A machine puzzle has an answer under its rules. A rescue dilemma might invite players to reconsider what they value, even after they understand the rules perfectly. Don't turn every reflective choice into a lesson with a score that tells the player what they should believe. See [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|Emotional and Functional Challenge]] for an example of the second kind of problem.

## Keep a failed experiment useful

In Relay Workshop, start with the one-unit and three-unit machines on. The player requests the two-unit machine, which must be rejected. Under the original contract, the load remains four. In version C, explicitly reset after the rejection has been communicated. Don't let the reset disguise the reason the attempted action failed.

Now ask the player to predict what happens if the three-unit machine is switched off and the two-unit machine is switched on.

- In version B, the one-unit machine remains on, so the final load is three.
- In version C, the machines start off after reset. Restore the one-unit and three-unit machines before repeating that prediction test, so the starting state and expected result match B.

Record the reset and any additional actions as recovery cost, not as wrong answers. Check the player's prediction from the same state before comparing whether they understood the rejection. See [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models#Test the exact boundary and rejection|the original boundary example]].

A useful test compares the lesson learned, the cost of recovering and whether the next situation can be handled without help.


## Compare the cost of retrying with the information gained

A player attempts to redirect a beam through a rotating mirror. They fail and need another attempt. One version resets the mirror immediately; another requires the player to walk back through an already solved corridor before trying again.

Suppose observing and testing a new mirror orientation takes ten seconds. Resetting locally adds two seconds, while returning through the corridor adds 35 seconds.

| Five unsuccessful attempts and resets | Total elapsed time |
|---|---:|
| Local reset | 60 seconds |
| Corridor return | 225 seconds |

This simplified model includes a reset after the fifth attempt and excludes the final successful attempt. The longer route adds 165 seconds without necessarily providing new information.

That doesn't make all travel after failure undesirable. A retreat can create tension, alter resources or allow the player to reconsider a broader strategy. The question is whether the repeated work serves the intended experience.

Observe whether players change their hypothesis on each attempt or simply repeat the same action. A cheap reset may encourage experimentation, but it cannot teach the rule if the result remains ambiguous.

If failure is intended to be costly, establish which knowledge or progress remains available after the reset. A player who understands why they failed should have a way to apply that knowledge.

See [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset|puzzle recovery]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|observation]].

## Further reading

- Gauthier, Andrea and Jodie Jenkinson. [*Designing productively negative experiences with serious game mechanics: Qualitative analysis of game-play and game design in a randomized trial*](https://discovery.ucl.ac.uk/id/eprint/10076986/). Computers & Education, 127, 2018, pp. 66-89.
- Khaled, Rilla. [*Questions Over Answers: Reflective Game Design*](https://link.springer.com/book/10.1007/978-981-10-1891-6). In Playful Disruption of Digital Media, Springer, 2018, pp. 3-27.
- [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle Failure Recovery and Reset]] covers recovery state and system boundaries.