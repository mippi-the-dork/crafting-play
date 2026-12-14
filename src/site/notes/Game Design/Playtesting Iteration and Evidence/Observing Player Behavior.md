---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/observing-player-behavior/","dg-note-properties":{}}
---

> **Status: Polished.** A practical reference for recording what happens in a playtest.

A player walks into a room, stops for six seconds, checks the inventory and leaves. That's an observation. "They were bored" is an interpretation. They may have been planning, looking for a resource or waiting for the game to respond. [[Game Design/Combat Design/Combat Playtesting\|Combat playtesting]] offers concrete examples of which action and state events to observe. In a group, [[Game Design/Multiplayer Design/Multiplayer Playtesting\|multiplayer playtesting]] helps separate observations of individual actions from the shared outcome. [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle playtesting]] applies this distinction to the strategies and assumptions that players develop. [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Usability testing]] applies these observations to how players navigate, interpret and operate the game.

Write down what happened before deciding why.

## Record the sequence

| Field | Example |
|---|---|
| Participant and build | P03, [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] version A |
| Context and state | At junction, 9 time and 5 energy |
| Observable behavior | Opens rules sheet, reads yard line, chooses yard |
| Player statement | "I thought that meant three time." |
| Moderator intervention | None |
| Possible explanation | Cost columns may be confused |
| Next evidence | Check explanation of route costs and compare cue version |

This is an invented example. Keep timestamps or action order when they help reproduce the situation. A useful record tells another designer what happened and what questions remain.

## Moderate without designing for the player

Introduce the session as an evaluation of the design, not of the participant. Give them the same starting conditions and task instructions. Unless the procedure calls for a demonstration, don't point at the correct door or explain which route is best.

If a participant looks at you for help, try a neutral prompt such as "What would you normally do here?" Don't ask it every time they hesitate. Repeated prompting can make the experience artificial.

Decide in advance when to intervene. If a mandatory task blocks the rest of the session, let the participant attempt it for a reasonable time, then offer a standard prompt or move them to a later state. Record assisted completion separately from independent completion.

### Record help at the point it occurs

For a fictional three-step interaction, keep the event order explicit.

| Event | Record |
|---|---|
| 1 | Player presses interact at a locked gate. Nothing changes. |
| 2 | Moderator says, "Check the power panel." |
| 3 | Player activates the panel and opens the gate. |

This is assisted completion. It doesn't show whether the player would have discovered the panel without help. A neutral question asked as part of every session is different from an extra hint that supplies the solution. Define both in the procedure and record departures. Don't infer from the successful outcome that the initial clue worked.

## Think aloud or watch silently?

Thinking aloud asks participants to verbalize what they're attending to or considering during a task. It can help reveal how they interpret a puzzling interaction. But speaking can change timing, attention and the experience itself. It may be a poor fit for a fast combat sequence or a scene that depends on atmosphere.

A retrospective discussion after the task can preserve the original play more closely, but the participant may forget details or explain decisions differently after the fact. A short replay can help them recall the moment. Choose the method to match the question.

## Observe action and context together

A player who fires ten times at a closed door may be investigating the rules rather than ignoring instructions. Look at whether the game gave them a reason to expect the action would work. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] and [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|game state]].

Record both successes and failures. Unexpected valid solutions may reveal useful systemic interactions. Don't define every deviation from the intended walkthrough as a mistake.

## Exercise: two sets of notes

Watch a consenting player use a small prototype. Write observations on one side of a page and explanations on the other. After the session, compare your explanations with the player's account. Mark any claim that you cannot support. Use [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|diagnosing symptoms]] to turn the remaining questions into a test.

## Separate intent from successful execution

Build the first Marsh Warden encounter so you can record a sequence of meaningful events rather than only the final success flag. Below is a fictional example of two successful attempts.

| Event | Player A | Player B |
|---|---|---|
| Arrival | Stops at the observation ledge | Moves directly toward the crossing |
| Information | Watches the reed grazer respond to a sound | Sees the marked tool prompt |
| Action | Places lure away from the bridge | Places lure at the suggested point |
| Outcome | Opens the bridge | Opens the bridge |

Both players completed the encounter. Only the first sequence provides observed evidence of independently seeking information, and even that doesn't prove what the player understood. Ask why they placed the lure at that position.

A recording should distinguish the time an event occurred from what the player had a chance to perceive. The creature may have been visible from one camera angle and hidden from another. A log of the AI state isn't a log of the player's knowledge.

Treat a retry as another decision, not just a failure count. What changed? Did the player change the placement after learning something, or repeat the same action until the result happened to work? That distinction can help diagnose the relationship between the intended fantasy and the real rules.

Use test footage and event records only for the purpose agreed with participants. The team can often reason from a short anonymized sequence rather than collecting unnecessary personal information.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback#Find out what success meant to the player\|player interviews]].

## Copy-ready observation record

Record one row per meaningful event. A tester's explanation belongs beside the event, not in place of it. Use sequence numbers to keep the order.

```markdown
### Session record
- Build / fixture:
- Participant code and relevant experience:
- Task and instructions:
- Starting state and settings:
- Event number:
- State before action:
- Player action:
- Game response:
- Player explanation (if offered):
- Moderator help:
- Observation versus interpretation:
- Follow-up question:
```

In a fictional crossing session, the player puts a lure behind a screen, the grazer moves, and the player says nothing happened. The observation is that the creature moved and the player reported no effect. The interpretation is that the response may be hard to perceive. A log could support the first statement, but the second needs another test.

Use a participant code rather than collecting unnecessary identifying data. Retain the conditions that matter to the design question. See [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise#Run a session\|the session exercise]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes#Copy-ready decision record\|the decision record]] when the observations are ready for review.

## Record a prediction without leading the player

If you're investigating a mistaken explanation, ask what the player thinks will happen before they commit. Don't ask whether they remembered the shared power limit, because that supplies the rule you're trying to investigate.

For a task where stopping to ask would change its pacing, let the player act and ask them to reconstruct the decision afterward. Record the limitation of that method. Compare the account with what you saw and what happened in the game. Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|the learning record]] for a short prediction-based exercise.

## Compare notes before agreeing on an interpretation

Two observers watch the same lure attempt. One writes that the creature moved after activation. The other writes that the player missed the effect. Ask which part of the second note was observed directly.

> [!EXAMPLE]- Separate the records
> The creature changed position and the player reported no effect. Those are observations. Whether the player failed to see the movement, saw it but expected a larger response, or interpreted it as unrelated is still unresolved.

When observers disagree, check the recording or event trace if available. Don't resolve uncertainty by choosing the most confident explanation. Use [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses#Write a testable prediction\|the prediction card]] to distinguish alternatives.


## Record opportunities, not just actions

A designer wants to know whether players use a dodge to avoid a particular attack. An observer records five dodges during a session. That count alone doesn't reveal whether the player recognized the attack, whether the dodge was available or whether the movement was intended to avoid it.

Define an eligible opportunity before evaluating the response. In a fictional encounter, an opportunity begins when the attack becomes readable and the player is in its threatened region. Record whether the dodge is available separately.

| Attack | Player threatened? | Dodge available? | Observed response |
|---|---|---|---|
| 1 | Yes | Yes | Dodge before impact |
| 2 | Yes | No | Move away |
| 3 | No | Yes | Continue attacking |
| 4 | Yes | Yes | No avoidance action |

There are three threatened opportunities, two with dodge available and one observed dodge within those two. Reporting one dodge from four attacks would mix situations that do not present the same decision.

The absence of a dodge doesn't necessarily indicate a failure. Moving out of range may be a deliberate response. A player may also accept the hit to finish an attack. Record the alternatives available and the result.

If determining whether the player saw a cue requires an interview, don't fill that field from the observer's guess. Keep visible behavior separate from the player's account and the inferred explanation.

Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|agency]] to evaluate available actions and [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics|event contracts]] if instrumenting eligible opportunities.

## Further reading

- Mirweis Sangin, [*Observing the player experience: The art and craft of observing and documenting Games User Research*](https://academic.oup.com/book/26677/chapter-abstract/195456889) (2018), in *Games User Research*.
- Tom Knoll, [*The think-aloud protocol*](https://academic.oup.com/book/26677/chapter-abstract/195457270) (2018), in *Games User Research*.
- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).

## Preserve disagreement between observers

Two observers review the same recording of a player crossing a room. One marks a pause at a junction as hesitation; the other marks it as planning. Both agree that the player stopped moving for four seconds and looked toward two exits.

Keep the shared observation distinct from the disputed interpretation. If the recording shows camera movement, record that too; it does not establish where the player's eyes were looking unless an appropriate measurement supports that claim.

| Field | Example |
|---|---|
| Observable behavior | Movement stopped for four seconds; camera turned toward each exit |
| Observer A interpretation | Uncertain about the route |
| Observer B interpretation | Comparing possible routes |
| Additional evidence | Participant's prediction or explanation, subsequent route choice |
| Current conclusion | Reason for pause unresolved |

Before coding a larger set of recordings, agree on observable categories and inspect a small shared set. For instance, if observers agree on seven of ten eligible event classifications, raw agreement is 70%. That figure alone does not establish reliability, especially if one category dominates.

Do not resolve every disagreement by voting for the most experienced designer. Clarify the definitions, preserve uncertain observations and identify which differences matter to the design decision.

See [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback|participant accounts]] and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|competing explanations]].
