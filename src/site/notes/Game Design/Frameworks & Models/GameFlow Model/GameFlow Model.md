---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/gameflow-model/gameflow-model/","dg-note-properties":{}}
---

> **Status: Needs Polish.** An introduction to Sweetser and Wyeth's GameFlow model with original Crafting Play examples for reviewing prototypes.

A player understands how to operate your game, finishes the first encounter and never makes a mistake. But they're bored. Another player struggles to learn the controls and leaves before reaching the part that makes the game interesting. Neither problem is solved by adding more enemies.

Penelope Sweetser and Peta Wyeth proposed GameFlow in 2005 as a way to evaluate enjoyment in games, drawing on flow theory and game usability and experience research. It describes eight areas to examine. The original paper applied the criteria in expert reviews of two real-time strategy games with different review ratings.[^gameflow] That's useful evidence for the model as an evaluation tool in that setting, not a validated universal formula for how much fun every player has.

## Use this model for a specific question

**Design question:** Which enjoyment-related criterion deserves investigation in this build?

**Practical approach:** Select a criterion related to an observed problem, identify competing explanations and design a comparison that helps distinguish them. Retain the context of the player and activity.

**Limit:** An informal checklist total is not a universal measure of enjoyment.

For the next practical step, see [[Game Design/Core Mechanics and Systems Design/Difficulty Settings and Adaptive Challenge|Difficulty Settings and Adaptive Challenge]]. This short review method is a Crafting Play application, not an additional component of the published model.

### Choose evidence for a criterion before rating the build

In the rescue encounter, a player hesitates at the junction. This might involve unclear goals, difficulty interpreting feedback, an intentional planning decision or a control problem. A single hesitation does not establish which GameFlow criterion needs attention.

| Candidate problem | Comparison |
|---|---|
| Clear goals | Check whether the player can state the rescue objective before choosing |
| Feedback | Compare prediction and interpretation of the route-state signals |
| Control | Check whether intended actions are accepted and produce understandable results |
| Challenge | Compare the player's plan and execution with the available time |

These are original review prompts, not the published criteria reproduced as a questionnaire. Avoid combining their results into an enjoyment score. A successful control test can eliminate one explanation without establishing that the player enjoyed the encounter.

Use [[Game Design/Frameworks & Models/SSM Framework/SSM Framework|SSM]] to investigate a misunderstanding and [[Game Design/Frameworks & Models/PENS Model/PENS Model|PENS]] for questions about need satisfaction. GameFlow provides a complementary review lens rather than a substitute for those constructs.

## The eight elements

| Element | What to look for in a build |
| --- | --- |
| Concentration | Can the player devote attention to the activity without irrelevant interruptions? |
| Challenge | Does the game offer demands appropriate to the player's developing skills? |
| Player skills | Can players learn the skills they need through playing, guidance and feedback? |
| Control | Can players make decisions and understand the effects of their actions? |
| Clear goals | Do players know what they're trying to accomplish at the appropriate point? |
| Feedback | Can players read the results of their actions and progress toward a goal? |
| Immersion | Does the experience hold their attention and involvement? |
| Social interaction | When relevant, can players interact with and respond to other people? |

These are the original model's eight elements, with practical explanations written for this handbook. The paper's detailed criteria are more specific. For instance, its coverage of control includes consequential player actions as well as practical control over the interface. Don't treat the table as a reproduced assessment instrument.

A solo puzzle doesn't need multiplayer just to meet the social interaction element. And a game may intentionally ask the player to question a goal. Review an element in the context of the intended experience.

## Worked review: a rescue encounter

Use Floodline Rescue, the fictional scenario from [[Game Design/Frameworks & Models/Frameworks and Models\|Frameworks and Models]]. A player needs to evacuate a survivor from a flooding station. The lift takes 12 seconds and consumes the only battery. The footbridge takes 18 seconds without consuming it. The player can see a second powered door beyond the exit.

Imagine these three observations from a practice review. The responses are proposed changes, not study results.

| Observation | Area to investigate | Candidate change |
| --- | --- | --- |
| Players approach the lift, then spend time searching for an interaction that isn't available. | Feedback and control | Show the battery requirement and the lift state at the control panel. |
| Experienced players always choose the footbridge and stop inspecting the lift. | Challenge | Test a situation where taking six extra seconds has a meaningful cost. Keep the trade-off readable. |
| Players hurry through the exit without noticing the second door. | Goals and concentration | Establish the second door's purpose before the choice. Check whether the flooding cues compete for attention. |

Notice that the second change shouldn't be made until we know why players choose the bridge. If conserving the battery is the intended exercise, they may be playing well. If neither option matters, improve the situation instead of hiding information to make the decision harder.

## Review a small section of your own game

1. Pick a playable sequence with a clear start and end. Write what the player should be doing and why.
2. Review the eight elements. Mark each applicable one as observed problem, no problem observed or not yet tested. Write a reason for each mark.
3. Choose one problem and identify at least two possible causes.
4. Make the smallest change that distinguishes those causes.
5. Observe players in the revised build. Ask about what they understood, attempted and experienced before telling them what you expected.

Don't add the marks into a fun score. An easy-to-use interface and a satisfying challenge are different things. A single blocked interaction may matter more than five areas working as planned.

For a puzzle where a player gets stuck because they don't know how to rotate a piece, start with [[Game Design/Game UX UI and Accessibility Design/Game UX Fundamentals\|game UX fundamentals]]. If they understand rotation but can't find a solution, examine [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing\|puzzle difficulty and sequencing]]. If the decision is supposed to be emotionally difficult, see [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|emotional and functional challenge]].

## What this model can't establish

GameFlow gives you design review questions. It doesn't tell you whether a particular player entered flow, how long they should play or whether a mechanic caused enjoyment. For that, decide what evidence the question requires and use [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|playtesting]] or [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|a targeted design test]].

A player can appreciate a game that makes them feel uncomfortable. An intended uncomfortable experience shouldn't be mistaken for an error just because it isn't pleasant. Nor should the designer use that intention to excuse an unreadable interface.

## Follow a problem to a testable cause

```mermaid
flowchart TD
    A[Observe play] --> B[Find obstacle]
    B --> C[Compare causes]
    C --> D[Test one change]
    D --> E[Observe again]
```

During the rescue encounter, suppose three testers stop at the bridge. Stopping alone doesn't tell us whether their concentration, sense of control or understanding of the goal is the issue.

| Possible cause | Keep constant | Change |
|---|---|---|
| Exit purpose unclear | Controls and route cost | Establish what each exit leads to |
| Battery cost unclear | Goal and route geometry | Show charge before commitment |
| Choice is deliberate | Both routes and their cues | Nothing initially. Ask what they weighed. |

Test the changes separately. If both are introduced at once, successful navigation won't tell us which information was missing. Record whether the player hesitates, what they inspect and what they say they expect to happen. Neither a faster choice nor a shorter session is by itself evidence of greater enjoyment.

## Apply this lens to a production problem

Turn an enjoyment-review criterion into a question that can be investigated with a playable build. Try [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals#Use GameFlow to choose a specific test\|Use GameFlow to choose a specific test]] for a practical example. Test the result rather than assuming the model predicts it.

## Further reading

- Sweetser, Penelope, Daniel Johnson, Peta Wyeth, Aiman Anwar, Yan Meng and Anne Ozdowska (2017). [*GameFlow in Different Game Genres and Platforms*](https://doi.org/10.1145/3034780). A follow-up investigation across additional genres and platforms, not a universal numerical measure of enjoyment.
- Sweetser, Penelope and Peta Wyeth. *GameFlow: A Model for Evaluating Player Enjoyment in Games*. ACM Computers in Entertainment, Vol. 3, No. 3, 2005, Article 3A, sections 3-5.

[^gameflow]: Sweetser and Wyeth (2005), [*GameFlow: A Model for Evaluating Player Enjoyment in Games*](https://doi.org/10.1145/1077246.1077253), Computers in Entertainment 3(3), Section 4. The original evaluation was a review of two games, not a controlled test of a universal enjoyment score.
