---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/playtesting-iteration-and-evidence/","dg-note-properties":{}}
---

> **Status: In Development.** This section introduces playtesting, iteration and evidence in game development. Advanced research methods, specialized multiplayer testing and production case studies will grow over time.

Watching someone play your game can be painful. You've spent a week building a mechanic, explained it carefully in a tutorial, and the first player who tries it does something completely different. Good. You've learned something you couldn't learn from another week of designing on paper. [[Game Design/Narrative and Quest Design/Narrative Playtesting\|Narrative playtesting]] applies these methods to comprehension, perceived agency and emotional response, with separate functional state tests. The [[Game Design/Combat Design/Combat Playtesting\|combat playtesting guide]] applies the same methods to cues, accepted inputs, collision and hit outcomes. For challenges built around reasoning, [[Game Design/Puzzle Design/Puzzle Playtesting\|puzzle playtesting]] covers the difference between completing a puzzle and understanding it. [[Game Design/Procedural Content Design/Playtesting Procedural Experiences\|Procedural playtesting]] distinguishes testing the generator itself from testing the human experience of its outputs. [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game usability testing]] provides a study path for investigating task completion and interaction problems.

Playtesting is not about getting someone to agree that your game is fun. It's a way of finding out what happens when people interact with it, what they understand, what gets in their way and whether the design is producing the experience you intended.

[[Game Design/Learning Game Design/Reading Game Design Research\|Reading Game Design Research]] explains how to turn a published finding into a testable question without treating it as proof of what players will do in your game.

## Three different questions

| Question | Example | Appropriate evidence |
|---|---|---|
| Does it function? | Does the relay activate and stay active after loading? | Acceptance tests, QA reproduction and game state |
| Can players use it? | Can a new player recognize the relay and figure out how to activate it? | Observation, task performance and interviews |
| Does it serve the design? | Does choosing a route before activating the relay create an interesting decision? | Playtesting, behavior, player accounts and comparisons between variants |

These questions overlap but aren't interchangeable. A feature may pass QA and still fail as a design. A player may understand the rules and dislike the experience. Sometimes a deliberate challenge should remain difficult even when a usability issue needs fixing.

The [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specification chapter]] establishes the difference between functional acceptance and design validation. This section explores the second part in more depth.

## Study path

| Chapter | What you'll practice |
|---|---|
| [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|Playtesting Fundamentals]] | Choose a kind of test appropriate to the build and design question. |
| [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|Research Questions and Design Hypotheses]] | Convert an assumption into a question, prediction and decision. |
| [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|Prototype Validation]] | Select the cheapest representative test of the riskiest assumption. |
| [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters\|Recruiting and Selecting Playtesters]] | Recruit useful participants, support access and understand sampling limits. |
| [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]] | Record behavior without coaching or treating interpretation as fact. |
| [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|Player Interviews and Feedback]] | Ask neutral questions and distinguish a player's experience from their proposed solution. |
| [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|Diagnosing Symptoms and Root Causes]] | Develop competing explanations and design tests that distinguish them. |
| [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics\|Telemetry and Gameplay Analytics]] | Define, collect and interpret events with meaningful denominators. |
| [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]] | Compare counts, rates and uncertainty without overstating results. |
| [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]] | Compare alternatives fairly and manage confounds, order effects and test validity. |
| [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility Testing]] | Find barriers in the game's actual interactions and test with relevant players. |
| [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes\|Prioritizing Design Changes]] | Decide what to fix, defer, investigate or leave alone. |
| [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|Testing Player Understanding]] | Check whether a learned rule transfers to a changed situation. |
| [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|Testing Player Agency]] | Compare intended choices, actual effects and the player's understanding. |
| [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|Playtesting Practice Exercise]] | Run a small original research cycle using [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]]. |

## How the work fits together

The four workbooks support different points in development. Use [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump\|the Context Dump]] to capture assumptions and unknowns, [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test]] to choose what to prototype, [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check]] to investigate a playable build and [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy]] to record what was learned. You don't need four separate meetings for every small design change.

The [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|mechanics and systems]] and [[Game Design/Level and Encounter Design/Level and Encounter Design\|level and encounter design]] sections provide concrete material to test. Their exercises are intentionally small enough to run a session without an engine. As you study, keep a question, an observation and a proposed next step for each design experiment. Don't turn every observation into a feature request.

## Tools for your next test

Pick the record that answers the question in front of you. A small test doesn't need a full workbook.

| Question | Tool |
|---|---|
| What would change our mind? | [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses#Write a testable prediction\|Prediction card]] |
| What does the test need to represent? | [[Game Design/Playtesting Iteration and Evidence/Prototype Validation#Copy-ready prototype test card\|Prototype test card]] |
| What happened during play? | [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior#Copy-ready observation record\|Observation record]] |
| Why might it have happened? | [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes#Copy-ready diagnosis worksheet\|Diagnosis card]] |
| What should we do with the finding? | [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes#Copy-ready decision record\|Decision record]] |

Use the [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise#Deliver your study\|practice exercise deliverable]] to run a complete small study. For a larger production review, go to [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook#Quick worksheet: turn a symptom into a decision\|the health check]].

## Test what players learned, not just what they completed

If a new mechanic requires players to understand a relationship, measure that separately from successful execution. [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Testing Player Understanding]] provides a small paper test with a facilitator's answer key, a transfer task and a record for predictions, actions and hints. Use it when a completion metric wouldn't distinguish someone following directions from someone planning independently.

## Investigate the player's influence

If a player describes a choice as meaningless, don't add another choice until you understand why. [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] connects the intended action, system response and player interpretation. It includes a small comparison that changes the visibility of consequences without changing the rules.


## Follow a finding from observation to a verified change

A player reaches a locked gate, tries it twice, then walks back through the level. The team could describe this as a navigation problem, an unclear objective, a missing key or an interaction failure. The observation itself doesn't distinguish those explanations.

```mermaid
flowchart TD
    A["Record the behavior"] --> B["Identify plausible explanations"]
    B --> C["Choose a discriminating test"]
    C --> D["Evaluate a candidate change"]
    D --> E["Check the original problem"]
    E --> F["Check new consequences"]
```

Start with the sequence. Did the player know the gate was locked? Did they understand how to acquire the key? Did the game correctly recognize the interaction? A technical trace may rule out an implementation failure without revealing why the player went in the wrong direction.

Once you have a plausible explanation, change something that tests it. A clearer locked-state cue might help players distinguish a missing requirement from a broken interaction. Moving the key closer to the gate might improve completion while leaving the misunderstanding intact.

Record the original problem and the evidence needed to judge the candidate. If more players reach the gate but fewer understand the key requirement, investigate the trade-off rather than declaring the change successful from completion alone.

Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|observation]] and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|diagnosis]] to investigate the first failure. Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes|prioritization]] to choose and evaluate the next change.

A finding isn't closed merely because the team implemented a response. Close it when the relevant evidence supports the decision or when the responsible owner explicitly accepts a remaining limitation.

## Further reading

- Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke (editors), [*Games User Research*](https://academic.oup.com/book/26677) (2018).
- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).
- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997).

Use [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|design reviews and feedback]] to communicate playtest findings and distinguish observations from proposed changes.

[[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|World design validation]] and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI verification]] provide discipline-specific examples of model checks and player investigation.

[[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Regression checks]] establish whether a rule meets specified expectations. Use actual player observation to evaluate whether the rule works for the intended experience.

The [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|Signal Crossing exercise]] gives you a small prototype with separate rule checks and player observation tasks.

## Build a chain from a research question to a production decision

A team notices that players frequently abandon a repair interaction. The first proposed fix is to shorten the interaction. Before changing the rule, establish which uncertainty the team needs to resolve.

| Step | Example artifact |
|---|---|
| Question | Can a player distinguish a cancelled repair from a completed one? |
| Prediction | Players who misread the result attempt to leave before repair completes |
| Observation | Ordered input, interaction state and participant prediction |
| Interpretation | Candidate communication problem; timing explanation remains possible |
| Decision | Compare a clearer completion cue with the original |
| Verification | Recheck the targeted behavior and any affected interruption rules |

These artifacts serve different purposes. The observation is not the hypothesis, the chosen change is not the finding and a passing implementation test is not automatically evidence of improved comprehension.

A useful review preserves the link between them. If a new build changes the repair duration as well as the cue, record that difference and reconsider which claims the comparison can support.

Start with [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|research questions]], then use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled comparisons]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes|decision records]]. The responsible feature owner makes the production decision with the relevant specialists.

## Practice interpreting evidence

- [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration#Interactive exercise: Experimental Comparison Lab|Experimental Comparison Lab]]: Compare descriptive contrasts across four fictional configurations.
- [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise#Interactive exercise: Playtest Evidence Workbench|Playtest Evidence Workbench]]: Classify the original synthetic records and inspect missing outcomes.
- [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics#Interactive exercise: Telemetry Event Inspector|Telemetry Event Inspector]]: Reconstruct attempts from duplicate and late events.
