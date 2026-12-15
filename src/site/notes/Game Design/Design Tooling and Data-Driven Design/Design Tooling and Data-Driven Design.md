---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/design-tooling-and-data-driven-design/","dg-note-properties":{}}
---

> **Status: In Development.** This study path establishes the foundations. More specialized techniques and production case studies will be added over time.

A design tool is useful when it makes the work of designing and testing a game easier. That might mean creating a hundred consistent enemies, allowing a designer to inspect one behavior or helping a team safely import changes to a shared data table.

Start with [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|tooling fundamentals]], [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|data-driven definitions]] and [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|spreadsheet models]]. Work through [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|Workshop Ledger]] to see how an authoring workflow can be tested without an engine.

## Find the problem you are working on

| Chapter | What you will practice |
|---|---|
| [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|Design Tooling Fundamentals]] | Choose tools based on the task a designer needs to perform. |
| [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|Data-Driven Gameplay Definitions]] | Separate authored definitions from mutable gameplay instances. |
| [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameters Units and Tuning Ranges]] | Choose parameters that describe the intended behavior. |
| [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Data Identity References and Migration]] | Keep references stable as content changes. |
| [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Authoring Defaults and Validation Rules]] | Give authors useful defaults and actionable errors. |
| [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|Spreadsheets and Balance Models]] | Use tables to make design calculations inspectable and testable. |
| [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|Versioned Data and Import Workflows]] | Move authored data between tools without losing intent. |
| [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|Designer-Facing Tool UX]] | Treat the content author as the user of an editor. |
| [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Gameplay Debug Visualization]] | Show the gameplay rule, not just its visual effect. |
| [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]] | Make design checks repeatable without confusing them with playtests. |
| [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|Tool Workflow Testing and Adoption]] | Test whether an authoring improvement actually helps a team. |
| [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|Design Tooling Practice Exercise]] | Original atomic data import and validation exercise. |

## Related study paths

[[Game Design/Technical Game Design/Technical Game Design\|technical game design]] establishes behavior and integration contracts. [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|procedural authoring tools]] covers generation-specific controls. [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design\|game UX]] applies to the authoring experience too. [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|mathematics]] provides ways to inspect the numbers flowing through a tool.

For further reading, Katharine Neil's [*Game Design Tools: For When Spreadsheets and Flowcharts Aren't Enough*](https://www.gdcvault.com/play/1023975/Game-Design-Tools-For-When) (GDC 2017) discusses tool selection and design workflow. Epic Games' [*Data Driven Gameplay Elements*](https://dev.epicgames.com/documentation/unreal-engine/data-driven-gameplay-elements-in-unreal-engine) documentation describes one engine's support for authored data and curves.

For tools that support recurring live content, see [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]] and [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]].

## Build your first authoring workflow around a real task

Pick a feature that needs several variations, such as weapons, abilities or encounter definitions. Author two examples by hand. Identify which values change and which rules must remain shared.

| Work | Relevant chapter |
|---|---|
| Define the shared data | [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|Data-Driven Gameplay Definitions]] |
| Expose meaningful controls | [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameters Units and Tuning Ranges]] |
| Catch invalid inputs | [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Authoring Defaults and Validation Rules]] |
| Preview and inspect results | [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Gameplay Debug Visualization]] |
| Retain a known test setup | [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]] |

Use [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|Design Tooling Practice Exercise]] to practice importing and validating a small table before making an editor. The expanded exercise also handles a stale revision, which matters when more than one person edits a shared source.

The goal is not to build the largest possible tool. It is to give designers a dependable way to create, adjust and evaluate the content they need.

## Build a tool around the cost of a real mistake

Imagine a team authoring 40 patrol encounters. The patrol routes are placed in levels, enemy tuning comes from shared definitions and quest requirements refer to specific encounters. A request for a single editor that changes all three sounds convenient, but each has different ownership and failure rules.

Start with the smallest shared problem. If missing IDs keep breaking quest tests, build a diagnostic that identifies the missing reference and selects the source object. That might solve the problem without creating another way to edit the data.

```mermaid
flowchart TD
    A["Observe authoring work"] --> B["Identify repeated error"]
    B --> C["Choose smallest useful tool"]
    C --> D["Test with existing content"]
    D --> E["Measure time and correctness"]
    E --> F["Keep, revise or retire"]
```

Try this with a feature in your own prototype. Record the time it takes to place and tune one encounter, including the test and any repairs. Change the workflow, then repeat with comparable content.

Work from [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|tooling fundamentals]] to [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|validation]] and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|workflow testing]]. The aim is to preserve the designer's ability to experiment while reducing avoidable maintenance.

## Follow a balance change from the sheet to the playable game

A designer changes the cooldown of an enemy attack. The spreadsheet shows the desired result, the importer accepts the row and the editor displays the new value. Yet the enemy in the encounter still uses the old cooldown. Each step can appear successful without the full workflow producing the intended behavior.

```mermaid
flowchart TD
    A["Design target and model"] --> B["Authored definition"]
    B --> C["Validated import"]
    C --> D["Resolved runtime data"]
    D --> E["Representative playtest"]
    E --> F["Revise target or workflow"]
```

Establish what each step proves. A spreadsheet checks the mathematical model. A validator checks whether data follows the supported contract. A runtime inspector shows what the particular enemy actually received. A playtest determines whether that behavior creates the intended experience. None replaces the others.

For example, a placed enemy might have an override that survives changes to its base definition. The import isn't necessarily broken. The tool needs to communicate that override and let the designer decide whether to retain it.

Work through [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models|the balance model]], [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions|the definition contract]] and [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization|runtime inspection]] as one workflow. Use [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise|Workshop Ledger]] to test the authoring side before connecting a more complicated feature.

A good tooling investment shortens this complete loop, not just the time needed to type a value. If a faster importer makes it harder to identify the value actually used by a character, the designer may spend more time testing and repairing content than before.

## Decide who owns each part of the authoring loop

A designer needs to change the behavior of a patrol without requesting a code change for every experiment. That does not mean the designer should own the serialization format, deployment system or editor infrastructure. Independence comes from a dependable boundary between responsibilities.

| Responsibility | Typical owner |
|---|---|
| Intended patrol behavior and meaningful tuning controls | Design |
| Runtime implementation and data contract enforcement | Engineering |
| Reusable editor interactions and authoring infrastructure | Tools engineering or technical design |
| Reproduction and regression coverage | Design, engineering and QA |
| Shared workflow priorities and maintenance capacity | Discipline leads and production |

These are responsibilities rather than required job titles. On a small team, one person may own several. Establish who can change the contract, who can approve content and who responds when the workflow breaks.

For a practical study, author a patrol with two variants, change the base definition, inspect the effective values in the level, and deliberately introduce an invalid reference. Record where each problem is detected and who can resolve it. If the designer cannot distinguish an invalid definition from a runtime bug, the workflow still needs improvement.

Use the [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption|workflow adoption chapter]] to evaluate the entire task, including recovery. The success condition is more dependable iteration on the game, not more features in the editor.

## Practice the authoring contracts

Predict the result before changing the inputs in each interactive model. Compare the observed behavior with the written feature contract.

- [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions#Interactive exercise: Definition Update Explorer|Definition Update Explorer]]
- [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges#Interactive exercise: Burst Timing Contract|Burst Timing Contract]]
- [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models#Interactive exercise: Progression Sensitivity|Progression Sensitivity]]
- [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise#Interactive exercise: Workshop Ledger Recovery|Workshop Ledger Recovery]]
