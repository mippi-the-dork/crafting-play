---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/narrative-playtesting/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to evaluating story during play.

A quest can pass every functional test and still fail as a piece of narrative. The objective completes, the right line plays, and the player has no idea why they were doing any of it.

Narrative testing needs both state verification and evidence about the player's experience.

## Separate the test questions

| Question | Evidence |
|---|---|
| Did the quest work? | State changes, resource costs, objective updates, repeat behavior. |
| Did the player understand it? | Actions, interpretation of goals and recalled information. |
| Did the player recognize a choice? | Alternatives they noticed and expected outcomes. |
| Did the response match the player's action? | Actual feedback and the player's interpretation of it. |
| Did the story affect them? | Their own description of interest, emotion or attachment, supported by observation. |

An emotional reaction can't be reliably inferred from completion alone. And a player who remained silent may have understood the story perfectly. Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]] alongside [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|interviews]].

## Test comprehension without teaching

Before a consequential choice, ask a separate test participant what they think will happen if they act. During a normal unprompted run, observe the choice without interrupting it. Both methods have value. Prompting can change the decision, so don't treat the prompted and unprompted runs as equivalent.

After the session, ask the player what the character wanted, what their options were and why they chose one. Avoid telling them the expected answer in the question.

In [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]], a player may believe contacting the settlement guarantees its survival or contacting the crew guarantees an immediate repair. Those beliefs reveal potential communication problems. The actual quest confirms a transmitted message only.

## Exercise the bad paths

Functional QA should cover optional actions in every permitted order, abandonment, repeated actions, invalid requests, save and load, and interruptions. For content tests, listen for lines that reveal facts the player hasn't learned.

A tester finding a broken state is different from a participant disliking a story outcome. Capture the expected and observed behavior for a defect. For a design concern, capture the intent, observation, competing explanations and proposed follow-up.

### Separate comprehension from preference

Imagine sixteen recorded decisions in a fictional transmission quest. Twelve participants correctly explain that sending consumes the only cell. Of those twelve, nine can distinguish the immediate receipt confirmation from a possible distant outcome. Six of those nine choose the settlement and three choose the repair crew.

| Observation | Count |
|---|---:|
| Correct resource understanding | 12 of 16 |
| Correct consequence understanding among those twelve | 9 of 12 |
| Settlement selected among those nine | 6 |
| Crew selected among those nine | 3 |

The first two measurements concern comprehension. The final split concerns preference among participants who understood the tested rules. It would be a mistake to treat selecting the crew as failure merely because most participants selected the settlement.

These fictional counts are not a statistically sufficient sample or a target distribution. They illustrate how to separate distinct questions. Four participants misunderstood the resource constraint, and three of those who understood it misunderstood the consequence. Investigate those issues before drawing conclusions from the choice split.

In an actual study, asking a participant to explain the options before choosing can influence their behavior. Compare an unprompted observation with a separate comprehension fixture. Record whether a participant understood the intended action, whether the game acknowledged it accurately and whether their interpretation changed afterward.

A designer should be able to identify a communication defect without treating a different interpretation or value judgment as a defect in the player.

## Make a focused revision

If players consistently misunderstand a choice, first check the labels, feedback and timing. Changing all the dialogue, rewards and visuals simultaneously makes it harder to identify what helped.

Use [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|research questions]] to define the uncertainty, and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] to compare presentations when that comparison is useful. For accessibility, test whether important narrative information is available through usable channels rather than relying on one sensory cue. See [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]].

## Follow understanding through the decision

A player says they liked the station story. That's useful, but it doesn't tell you whether the resource choice was understood. Ask them what they thought the last cell would do and what they expected to happen to the alternative recipient.

Record the observed action, their explanation and the actual state. Keep these as separate fields.

| Observation | Competing explanations |
|---|---|
| Player selects crew immediately | Clear preference, assumed best reward, or missed alternative. |
| Player inspects every object | Curiosity, confusion, or fear of missing a required clue. |
| Player walks away from radio | Intentional abandonment, interruption, or unclear interaction. |
| Player expects station repaired | Overpromising feedback or misunderstanding the report. |

Use open questions rather than asking if they noticed a specific intended detail. "What did the message accomplish?" tells you more than "Did you understand that it only sent a report?"

In a second test, change only the option labels or confirmation wording. Keep the actual outcomes unchanged. If understanding improves, you've learned something about presentation rather than proving the decision is more emotionally compelling.

> [!TIP] Test the return visit
> Save after a meaningful outcome, then ask someone to resume later. Check whether the journal and world state help them reconstruct what happened without replaying the entire conversation.

See [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|player interviews]], [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] and [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]] for practical test setup.

## Test whether the story recognizes the work

In a Marsh Warden playtest, a player uses a lure to divert a creature and reopens the bridge. A resident then thanks them for defeating the monster. The quest completed, but the story described a different action from the one the player took.

The narrative test needs to inspect how the story responds to the different ways the player can resolve the danger.

| Test case | Expected recognition |
|---|---|
| Creature diverted safely | The crossing is safe because the creature moved |
| Player uses a screen to get past a stalker | The crossing can be used only if the danger has genuinely been resolved |
| Creature returns before the bridge opens | The game recognizes that the route is no longer safe |
| Crossing already safe when player arrives | Acknowledgement of the existing situation rather than a false account of a fight |

Write down what the player believes they achieved, then compare it with what the quest and dialogue actually report. A line of dialogue can be technically correct in isolation but wrong for that sequence of events.

If residents thank the warden regardless of outcome, test whether the discrepancy matters to the player. It may weaken a fantasy of professional responsibility. Some games deliberately feature unreliable characters. In that case, make the reason for the inaccurate account understandable within the story.

See [[Game Design/Narrative and Quest Design/Player Identity and Role#Make the role recognizable in play\|the role contract]] and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]]. Use [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|the quest practice exercise]] to test consequence and recognition.

## Further reading

- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).
- Noah Wardrip-Fruin, Michael Mateas, Steven Dow and Serdar Sali, [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369) (2009).

## Measure recognition separately for each supported outcome

A fictional quest supports two ways to restore access: repair a lift or reopen a staircase. A shared acknowledgment is supposed to recognize the actual method. In a hypothetical test, six players use each method.

| Method | Participants | Correctly identify their method in the later acknowledgment |
|---|---:|---:|
| Lift | 6 | 6 |
| Staircase | 6 | 2 |

Eight of twelve participants correctly recognize their method in the acknowledgment. That overall figure hides a substantial difference between the two routes: six of six versus two of six.

The counts are invented for this exercise. They do not establish statistical significance, prove a defect or prescribe a target percentage. A real test should investigate the actual delivered line, whether the participant heard or read it, and their interpretation afterward.

If the methods are selected voluntarily, participants using them may differ in prior knowledge, preferences or familiarity with the game. Do not attribute the difference solely to the route without further evidence. A controlled fixture can assign the method to test acknowledgment independently of method preference. A natural play session can then test whether the complete experience supports agency.

Record the world state, the response delivered, the response channel and the player's account as separate observations. Include a return visit when the response is intended to persist. This helps identify whether the issue concerns eligibility, delivery, interpretation or memory.

See [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|testing agency]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]].
