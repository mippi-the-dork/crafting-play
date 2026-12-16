---
{"dg-publish":true,"permalink":"/game-design/learning-game-design/learning-game-design/","dg-note-properties":{}}
---

> **Status: Early Development.** Suggested routes through the handbook. This path will evolve as more material is added.

If you're starting out, a handbook with hundreds of pages can feel impossible to get through. You don't need to read it in order. Pick something you want to make, then use the material that helps you make and test it.

This path starts with a tiny playable interaction. It builds toward a space, a repeatable activity, a small system and evidence from someone else's play. You can work with paper, a spreadsheet or an engine. The tools you choose should fit what you need to learn.

When you follow a chapter's sources, [[Game Design/Learning Game Design/Reading Game Design Research\|Reading Game Design Research]] explains how to judge their relevance to your own design.


If you're applying these skills to a project of your own, use the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] to find the guided exercise that fits your current development problem. You can start with a single worksheet instead of completing an entire study path.
## Choose a starting point

| If you want to... | Start with |
|---|---|
| Understand what a game designer actually does | [[Game Design/Learning Game Design/Game Design in Practice\|Game Design in Practice]] |
| Study in a practical order | [[Game Design/Learning Game Design/Beginner Study Path\|Beginner Study Path]] |
| Build an example that combines design disciplines | [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|Signal Crossing]] |
| Analyze games you already play | [[Game Design/Theory/Analysis of Successful Game Designs\|design analysis]] and [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] |
| Improve a particular skill | The related discipline in [[Game Design/Welcome\|the handbook index]] |
| Practice evaluating a design | [[Game Design/Learning Game Design/Game Design Critique\|Game Design Critique]] |

The study path below is suggested, not a prerequisite tree. If you already know how to build a movement prototype, jump straight to level design, or pick the system you need to understand.

```mermaid
flowchart TD
    A["Describe a player action"] --> B["Build a tiny prototype"]
    B --> C["Create an activity or space"]
    C --> D["Observe a player"]
    D --> E["Identify one design problem"]
    E --> F["Change and retest"]
    F --> D
    F --> G["Document what you learned"]
```

Use [[Game Design/Frameworks & Models/Frameworks and Models\|the frameworks and models]] as lenses for questions you encounter. They're useful when a design problem gives them a job. You don't need to memorize all of them before making your first game.

For a first engine-based movement feature, read [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] together. If you want a paper exercise, try [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Signal Station]] or [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]]. When you feel stuck, [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|diagnose the problem]] before adding more features.

## Choose a project that teaches the skill you want

You don't have to make a full game to study game design. You might want to learn how to make a jump feel responsive, design an interesting encounter or balance a small economy. Those are three different problems, and each deserves a project small enough to test on its own.

| Skill you want to practice | Small project | Exercise to try |
|---|---|---|
| Rules and trade-offs | A paper game with limited actions and resources | [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Signal Station]] |
| Movement and camera | A playable character and a short obstacle route | [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]] |
| Level layout | Two routes to the same objective | [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] |
| Combat | An encounter with readable attack choices | [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]] |
| Quest design | A situation with two meaningful outcomes | [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]] |
| Tools and implementation | A feature with repeatable rules or a small importer | [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|Workshop Ledger]] |
| Economy | A short resource and investment model | [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]] |
| Player feedback | Compare two ways of communicating the same rules | [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|Playtesting Practice Exercise]] |

Start with the rules of the exercise, then change one thing. What happens if a resource becomes scarce? What if a player can cancel an interaction? What if the camera shows less of the upcoming route? Predict the result before testing it.

If you need background material, use the links on the exercise page. You don't need permission to skip ahead or go back.

## Read with a question, not a page count

Before opening a chapter, write down what you want to be able to do differently. After reading it, put the material aside and explain the idea with an example of your own. If you can't, return to the part you're unsure about and try again.

Henry L. Roediger III and Jeffrey D. Karpicke's study [*Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention*](https://pubmed.ncbi.nlm.nih.gov/16507066/) (2006) found that testing recall of studied prose improved retention on delayed tests compared with repeated study; repeated study performed better on the immediate five-minute test. That's useful background for learning definitions and rules, but remembering a definition isn't the same as knowing how to design with it. Apply what you remember to a playable example.

> [!TIP] A finished chapter isn't a finished skill
> Try explaining a mechanic to another person, predicting its behavior at a boundary and testing a change. Those are different abilities, and all are worth practicing.

If you already have some experience, use [[Game Design/Learning Game Design/Game Design in Practice\|Game Design in Practice]] to assess the work you want to demonstrate. The [[Game Design/Learning Game Design/Beginner Study Path\|study path]] is there when you need a more structured route.

## Try an interactive design exercise

Browse the complete [[Game Design/Learning Game Design/Interactive Design Tools\|interactive design tools]] directory by learning objective, from playable challenges to mathematical models and production exercises.

The tools are small models of particular design questions, not complete games. Start with [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Interactive exercise: test the route\|Signal Crossing routes]] to test resource and route decisions, then [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Interactive exercise: step through restoration\|relay restoration]] to explore valid and rejected gameplay requests.

Change one condition at a time and predict what should happen. For more examples, use [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers#Try the interactive examples\|the interactive math reference]], [[Game Design/Combat Design/Attack Timing and Commitment#Interactive exercise: inspect an attack window\|attack timing]] or [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation#Interactive exercise: inspect a resource balance\|economy balance]]. The written examples remain useful when you cannot use the interactive controls.

## Practice teaching a mechanic

Try [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Relay Workshop]] with someone who hasn't seen the answer key. The exercise is small enough to run with paper and tokens. Change the feedback for a rejected attempt, then test whether a new player can apply the rule to a different combination. The goal is to practice designing and observing a lesson, not to produce a finished puzzle game.

## Practice designing a meaningful choice

Try the paper exercise in [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints\|Harbor Relay]], then change the work budget and compare the legal ending states in [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Consequences Without Branching]]. Ask a new player to explain what they were trying to accomplish. The goal is to learn what makes a choice relevant to the player rather than simply adding more buttons.

## Choose the kind of practice you need next

Reading another chapter is not always the most useful next step. Sometimes you know a rule but cannot apply it. Sometimes you can build a feature but cannot explain why it works. Choose a practice task that exposes the actual gap.

| If you can already... | Try to... |
|---|---|
| Explain a mechanic | Predict its behavior in an unfamiliar state |
| Predict an outcome | Build or inspect a model and compare the result |
| Build a working interaction | Observe another person trying to use it |
| Identify a problem | Compare two plausible causes before changing the design |
| Improve an example | Apply the same principle to a different feature |

For example, you might understand that a scarce resource creates trade-offs. Play [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise|Signal Station]], then predict which winning routes disappear when the exposed cache becomes more expensive. Next, construct a different resource problem with a mandatory exit cost. You are practicing the relationship between a rule and the decisions it creates, not memorizing a particular solution.

If you can predict all the outcomes but cannot explain which version better serves the intended experience, the next useful task is a player observation, not another calculation. If you cannot predict the outcomes yet, stay with the small model until you can identify the relevant state changes.

Keep one question and one piece of evidence for each session. This makes it possible to resume a learning project without having to remember everything you previously read.

Use [[Game Design/Learning Game Design/Beginner Study Path|the beginner study path]] when you want a sequence of assignments, and [[Game Design/Learning Game Design/Game Design Critique|critique]] when you need help identifying the next problem worth investigating.

## Keep one record for a complete practice cycle

Use the [[Game Design/Learning Game Design/Beginner Study Path#Copy-ready practice record|practice record]] when starting an exercise. Follow it with the [[Game Design/Learning Game Design/Reading Game Design Research#Copy-ready evidence record|evidence record]] if a publication motivates the change, or the [[Game Design/Learning Game Design/Game Design in Practice#Copy-ready change handoff|change handoff]] if another developer needs to implement it. You do not need all three for every task. Use only the record that answers a real question.
