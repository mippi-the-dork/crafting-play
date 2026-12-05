---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/design-tooling-fundamentals/","dg-note-properties":{}}
---

> **Status: Under Review.** Choose tools based on the task a designer needs to perform.

A designer spends two minutes changing an enemy's range and twelve minutes rebuilding the scene to find out whether it worked. Improving the range field won't address the biggest cost. Improving the feedback loop might.

Design tools help people create, inspect, change and test game content. They include spreadsheets, editors, asset browsers, visual debuggers, importers, test maps and small scripts. The point isn't to make a tool for every task. It's to reduce recurring work and prevent mistakes without removing useful creative control.

## Observe the actual workflow

| Task | Common problem | Useful direction |
|---|---|---|
| Author a new enemy variant | Many copied assets | Shared definition with explicit overrides. |
| Tune encounters | Slow feedback | Quick preview or repeatable test scene. |
| Set up a quest | Missing dependencies | Reference picker and validation. |
| Check a large level | Invisible invalid objects | Searchable report with links to the source objects. |

Ask the people doing the work what they do before and after clicking the button. A technically impressive editor is of little use if it saves five clicks at the cost of hiding the one property the designer needs. Include artists, level designers and QA when they're affected.

Set a baseline. Measure representative tasks, error frequency and learning time before replacing an established workflow. A one-off script may be cheaper than a generalized editor for a task that happens twice.

Use [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|tool UX]] and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|workflow testing]] to evaluate proposals. [[Game Design/Technical Game Design/Technical Game Design Fundamentals\|technical game design]] describes the relationship between tools and runtime implementation.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
