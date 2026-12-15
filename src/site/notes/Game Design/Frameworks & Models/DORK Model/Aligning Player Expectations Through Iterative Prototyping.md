---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/aligning-player-expectations-through-iterative-prototyping/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page covers the practical process. More production case studies are planned.

A prototype is a way to answer a question before committing to the cost of building the real thing. If you're developing an RPG, you probably don't need a finished character model, a skill tree and six enemy types to find out whether your basic attack and dodge mechanics work together. The [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] can help you identify the assumptions worth testing before those features become production commitments. The [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Signal Station exercise]] is a small example of testing rules on paper before building an engine prototype. [[Game Design/Level and Encounter Design/Greyboxing and Blockouts\|Greyboxing]] is the corresponding approach for testing spatial hypotheses in a playable level. [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|Prototype validation]] develops this distinction between the question and the kind of prototype needed.

In the [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]], iterative prototyping supports Deliberate Design. Build something, put it in front of people, figure out where your assumptions were wrong, and change it. You're testing whether the experience matches your intent, not asking players to design the game for you.

## Decide what you're testing

Stephanie Houde and Charles Hill's [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997) distinguishes between three purposes: the role of an interactive product, its look and feel, and its implementation. These aren't levels of polish. They're different questions that may require very different prototypes.

| Question | Cheap way to test it | What it won't tell you |
|---|---|---|
| Is this decision worth making? | Paper resource management game | Whether the digital UI is readable |
| Does swinging this sword feel good? | Greybox arena with one enemy and rough animations | Whether the campaign has a satisfying progression curve |
| Can our world support this number of actors? | Technical stress test | Whether those actors make interesting encounters |
| Does this horror sequence build tension? | Playable corridor with temporary sound and lighting | Whether a full game can sustain the same effect |

Greyboxing means building a playable space with simple shapes instead of final art. Use just enough fidelity (how closely the prototype resembles the intended game) to test the question. Some tests need a convincing animation or sound to work at all.

## Work in small iterations

1. State the intended experience and the risk. What do you expect a player to do, feel or understand?
2. Write a hypothesis that could turn out to be wrong.
3. Build the smallest playable test that can challenge it.
4. Observe players without explaining away the problem.
5. Compare the evidence to the hypothesis, decide what to change and run another test.

Imagine a strategy game where players keep running out of resources. In a test, three players say they need more starting money. Watching the recording shows they spent their resources on units before realizing that buildings generate more income. Increasing the starting money might delay the same failure. Making income readable and introducing the building mechanic earlier might address the real issue.

Record what players actually do separately from what they say. Both are useful. A player's suggested fix is often a good clue about the problem, but it isn't automatically the right solution. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] and [[Game Design/Frameworks & Models/DORK Model/Player-Centric Decision Making\|Player-Centric Decision Making]] for ways of turning those findings into decisions.

### Example: a simulation game's progression

| Field | Example |
|---|---|
| Intent | Players plan upgrades rather than buy whatever is available |
| Hypothesis | Showing the next upgrade requirement helps players choose what to save |
| Test | Two otherwise identical builds, one with the requirement visible and one without |
| Evidence | Which upgrades players plan toward, what they believe is required, and where they stop |
| Decision | Keep, change or reject the presentation based on the observed problems |

This is a small design test, not proof that the change improves long-term engagement. Check [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]] for the progression questions behind it.

## Low-tech prototyping

Paper sketches, cards, cardboard, dice, tokens and role-playing sessions are excellent ways to work through rules without an engineer implementing each idea. A playable conversation on index cards can save days of scripting. Rearranging paper rooms is cheaper than rebuilding a level.

You can use a workshop with other disciplines or invite representative players to try rough mechanics. Have one person run the simulation, one observe and one record what happens. Rotate roles. Let participants propose different solutions, but keep track of which assumptions changed between versions.

Paper isn't free of costs. It takes facilitation time and may introduce barriers for people who can't read small text, manipulate pieces or participate in a group conversation. Give people appropriate alternatives. And don't use a paper test to claim you've validated precise timing, game feel, sound localization or controller ergonomics. Move to a digital prototype when those become the questions.

## Test the feature, then the experience

An open-world game can prototype NPC interactions, weather and traversal separately. Eventually, put them together. A pleasant traversal mechanic might become irritating when bad weather obscures navigation, and a good conversation system might conflict with the pace of a chase.

Horror is especially dependent on context. A jump scare that works in a single test might become predictable after ten minutes. Test the lead-up, the silence afterward, the player's movement and the narrative information they have at the time. [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|Emotional Pacing - Crafting Dynamic Player Experiences]] covers how these parts work across an experience.

## Keep the pipeline flexible

Make the things you're likely to change easy to change. Expose tuning values, use reusable test maps and keep prototype versions labeled. Designers need a fast way to compare iterations without rebuilding the world. Work with engineering to identify which pieces are throwaway experiments and which are candidates for production. Don't quietly ship temporary code that was built to answer one question.

At the end of a test, record the question, version, participants, observations, limitations and next decision. Keep failed experiments when they teach the team something. A new build should either test a new question or address a known problem.

## Decide what the prototype cannot answer

Houde and Hill describe three dimensions of prototyping: role, look and feel, and implementation. An investigation can focus on one or combine several.[^prototype] A playable build is not necessarily a better test than a paper exercise if both answer different questions.

You're proposing a tool that lets players redirect a stream of water to drive machinery in a fictional factory.

| Question | Cheapest useful prototype | What it cannot establish |
|---|---|---|
| Does redirecting water create interesting decisions? | Tiles and tokens with fixed flow rules | How it feels to aim the tool |
| Can a player read the flow at a glance? | A single animated room with temporary controls | Whether the simulation scales |
| Can the system handle branching and reconnecting pipes? | A technical test with scripted input | Whether the activity is enjoyable |

Bring the prototypes together once the critical assumptions hold. An implementation test belongs with engineering when you're testing performance or architectural feasibility. The designer should still specify the behavior and constraints that the technical solution needs to preserve.

> [!tip] State the limits before the review
> Write one sentence explaining what the prototype deliberately leaves out. It helps prevent a review of unfinished art from turning into an argument about the mechanic.

Use [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook#Quick worksheet: make a concept testable\|the concept test card]] to define the next question. Use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|prototype validation]] to decide what evidence would justify expanding the prototype.

## Establish the expectation before comparing prototypes

Imagine testing a salvage crane. One prototype automatically attaches to the nearest eligible object; another attaches to the object under the aiming marker. Before either version executes, ask the player which object they expect to attach to and why.

Keep the objects, camera, attachment distance and objective equivalent. Record the expected object, selected object and actual result separately. A player can complete the task by correcting an unexpected attachment without the controls ever matching their initial expectation.

If both versions regularly surprise the player, investigate the available information before choosing an attachment rule. If one version matches expectations but makes the task less interesting, the question has shifted from predictability to the intended activity.

Use [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach|intuitive controls]] to specify the chosen behavior and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] to preserve the comparison. The prototype answers a bounded question; it does not establish production readiness.

## Further reading

- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997), in *Handbook of Human-Computer Interaction*. The three prototype purposes come from this chapter.
- Tracy Fullerton, [*Game Design Workshop: A Playcentric Approach to Creating Innovative Games*](https://www.routledge.com/Game-Design-Workshop-A-Playcentric-Approach-to-Creating-Innovative-Games-Fifth-Edition/Fullerton/p/book/9781032607009). A game-specific reference for prototyping, playtesting and iteration.

For a concrete exercise in isolating character, camera and input changes, try [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]].

[^prototype]: Stephanie Houde and Charles Hill (1997), [*What Do Prototypes Prototype?*](https://hci.stanford.edu/courses/cs294h/2006/readings/houde-prototypes-97.pdf), Section 3.2, Figure 1, and Section 3.3. The authors describe the dimensions and illustrate three investigations of one proposed application.
