---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/playtesting-fundamentals/","dg-note-properties":{}}
---

> **Status: Polished.** Introduction to playtesting in game production.

A friend plays your prototype for twenty minutes and says it's great. A QA tester reports that the exit gate never opens after a failed objective. A playtester you don't know walks past the gate three times and eventually quits. All three reports might matter, but they're answering different questions. For story-driven prototypes, [[Game Design/Narrative and Quest Design/Narrative Playtesting\|narrative playtesting]] distinguishes whether a quest works from whether players understand or care about it.

Playtesting puts a version of the game into someone's hands to learn about play. Games user research is a broader discipline that investigates players and their experiences using a range of methods. Design teams can do useful formative testing themselves, and dedicated researchers can help them design stronger studies and interpret the evidence.

## What kind of test do you need?

| Method | Useful for | Limitation |
|---|---|---|
| Designer playthrough | Quick iteration and reproducing known problems | Designer already knows the rules and intended route |
| Functional QA | Defects, edge cases, regression and acceptance criteria | Correct behavior doesn't establish a good experience |
| Moderated session | Understand what people notice, try and expect | Moderator and setting can influence behavior |
| Unmoderated session | Observe play with fewer moderator effects | Less context when a participant struggles |
| Survey or interview | Experiences, motivations and reasons as reported by players | Memory and wording affect answers |
| Telemetry analysis | Frequency and distribution of recorded behavior | Events alone don't explain why |
| Market research | Audience, appeal and positioning | Doesn't establish that a mechanic actually works |

A single session can use several methods. Be clear about the question each answer supports. See [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|research questions]].

## Formative and evaluative work

Formative research helps you improve a design while it is being developed. You may observe three people misread a cue and have enough evidence to investigate that particular problem. Later, you might run a more structured evaluation against defined goals to decide whether a build is ready for a milestone. These purposes aren't separated by rigid production stages.

Don't call the game finished just because one round found no major issues. The build, tasks, players and setting define what you actually tested.

## Make the session useful

Before the session, agree on the question, build, starting conditions, tasks, recording plan and decision you expect to make. Pilot the session with someone who isn't part of the real sample. Check that the instructions are understandable, the build works and the evidence can actually be captured.

During the session, watch before intervening. If you need to help the player to continue, record how and when. Afterward, compare observations and identify unresolved questions before proposing a fix.

See [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|interviews]] for the practical session techniques.

## Enjoyment and usability

A player can struggle with a deliberate puzzle and enjoy solving it. Another may finish the puzzle while feeling that the solution was arbitrary. Completion isn't a measurement of enjoyment by itself.

Penelope Sweetser and Peta Wyeth's [*GameFlow: A Model for Evaluating Player Enjoyment in Games*](https://doi.org/10.1145/1077246.1077253) (2005) proposes criteria involving attention, challenge, skill, control, goals, feedback, immersion and social interaction. The original investigation used expert reviews of two real-time strategy games. It's a useful set of prompts for studying experience, not a universal questionnaire that proves a game is fun.

Observe whether an obstacle is part of the intended play or whether it prevents the player from participating. [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|emotional objectives]] and [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]] help separate those questions.

## Decide which results can be compared

In a tutorial test, one player reaches the gate alone, another reaches it after you point out the switch, and a third stops because the build crashes. All three sessions can teach you something, but don't count them as three independent completions.

Set a standard procedure for help and interruptions. A crash is a functional defect and may leave the experience question unresolved. Record it rather than silently replacing that participant. A player who chooses to stop in a working build is a different observation.

A designer can run a small session to decide what to investigate next. Bring in user research when recruitment, moderator effects, sensitive questions or a decision requiring larger-scale evidence exceed the team's expertise. See [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters|recruitment]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]].

## Exercise: one build, three tests

Choose a mechanic. Write one functional test, one usability question and one experience question. For a gate, the functional test might check activation and persistence. The usability test might ask whether a first-time player knows why it's locked. The experience question might ask whether paying to open it creates a useful decision. Try to answer each with different evidence.

## Use GameFlow to choose a specific test

For a related analytical lens, see [[Game Design/Frameworks & Models/GameFlow Model/GameFlow Model\|GameFlow Model]]. Turn an enjoyment-review criterion into a question that can be investigated with a playable build. The framework is a way to frame the question, not a substitute for testing the feature.

The [[Game Design/Frameworks & Models/GameFlow Model/GameFlow Model\|GameFlow Model]] includes areas that overlap with ordinary usability reviews, such as feedback and clear goals, but it also addresses challenge, skills, concentration, control, involvement and social interaction. Its original evaluation used expert reviews of two strategy games. If a reviewer flags a problem, use that finding to choose a test rather than recording the review as a player enjoyment result.

For example, a reviewer might say the first encounter is too easy. Test whether new players can explain their choices, whether experienced players have a reason to change strategy and whether either group wants another encounter. Those are separate observations. See [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|research questions]] for making the test specific.


## Choose the unit of observation before running a test

A combat encounter permits several attempts. One player succeeds immediately, another succeeds after four tries and a third stops after two unsuccessful attempts. The team asks what percentage of players defeated the encounter.

There are three participants, seven attempts and two successful attempts. Two of three participants succeeded at least once, while two of seven attempts succeeded. Both summaries are mathematically valid, but they answer different questions.

| Unit | Observation |
|---|---|
| Participant | Did this person eventually succeed within the test? |
| Attempt | Did this particular attempt succeed? |
| Decision opportunity | Did the player respond to an eligible attack cue? |
| Session | Did the participant stop, reach the limit or complete the task? |

A player who retries frequently contributes more attempt records than a player who succeeds immediately. Treating every attempt as an independent participant would give those players additional influence over the result.

Decide which unit matches the design question. For onboarding, first-attempt behavior may matter more than eventual mastery. For a demanding encounter, improvement across attempts might be the intended experience.

Keep identifiers that connect attempts to their participants without collecting unnecessary personal information. Record why an observation ended and whether help was provided. A timeout is not automatically a defeat.

Use [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] to choose a denominator and [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics|telemetry]] to preserve the relationship between sessions, attempts and decisions.

## Further reading

- Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke (editors), [*Games User Research*](https://academic.oup.com/book/26677) (2018).
- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).
- Penelope Sweetser and Peta Wyeth, [*GameFlow: A Model for Evaluating Player Enjoyment in Games*](https://doi.org/10.1145/1077246.1077253) (2005).

## Preserve the evidence when a session needs intervention

A participant is unable to leave a tutorial room. The moderator must decide whether to keep observing, provide assistance or end the task. Leaving the participant stuck indefinitely may serve no useful research purpose.

Define an intervention policy before the test. A fictional study might allow a neutral restatement of the task after two minutes, a specific hint after four and an end to the attempt after six. These timings are illustrative, not a recommended universal protocol.

| Outcome | What it establishes |
|---|---|
| Independent completion | Task completed before assistance |
| Completion after neutral restatement | Task completed after a defined intervention |
| Completion after specific hint | Task completed with additional information |
| Task ended without completion | No completion observed within the allowed conditions |

If eight participants complete independently, two complete after a specific hint and two reach the time limit, ten of twelve complete under the full procedure, while eight of twelve complete independently.

Neither summary replaces the other. The independent result may answer the onboarding question, whereas assisted completion may help establish whether later gameplay can be evaluated.

Respect participant requests to stop regardless of the planned time limit. Record technical interruptions separately and avoid treating them as failures of player ability.

See [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|recording assistance]] and [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise|the practice study]].
