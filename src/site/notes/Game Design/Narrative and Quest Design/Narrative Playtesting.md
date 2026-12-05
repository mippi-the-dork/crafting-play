---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/narrative-playtesting/","dg-note-properties":{}}
---

> **Status: Under Review.** Working guide to evaluating story during play.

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

In [[Game Design/Narrative and Quest Design/Quest Design Practicum\|Last Transmission]], a player may believe contacting the settlement guarantees its survival or contacting the crew guarantees an immediate repair. Those beliefs reveal potential communication problems. The actual quest confirms a transmitted message only.

## Exercise the bad paths

Functional QA should cover optional actions in every permitted order, abandonment, repeated actions, invalid requests, save and load, and interruptions. For content tests, listen for lines that reveal facts the player hasn't learned.

A tester finding a broken state is different from a participant disliking a story outcome. Capture the expected and observed behavior for a defect. For a design concern, capture the intent, observation, competing explanations and proposed follow-up.

## Make a focused revision

If players consistently misunderstand a choice, first check the labels, feedback and timing. Changing all the dialogue, rewards and visuals simultaneously makes it harder to identify what helped.

Use [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|research questions]] to define the uncertainty, and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] to compare presentations when that comparison is useful. For accessibility, test whether important narrative information is available through usable channels rather than relying on one sensory cue. See [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]].

## Further reading

- Steve Ince, *Writing for Video Games* (2006).
- Noah Wardrip-Fruin, Michael Mateas, Steven Dow and Serdar Sali, *Agency Reconsidered* (2009).
