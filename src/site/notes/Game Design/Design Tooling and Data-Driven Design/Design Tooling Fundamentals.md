---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/design-tooling-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Choose tools based on the task a designer needs to perform.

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

## Estimate the repeated cost before requesting a new tool

A team authors 60 encounter variants. Assume each currently needs 12 minutes of repetitive setup, and a proposed tool would reduce that to 4 minutes under the same conditions.

The estimated direct saving is 60 × 8 minutes = 480 minutes, or 8 hours. If developing and maintaining the tool costs 12 hours for this content batch, the time saving alone doesn't justify it yet. At that rate, 90 variants would recover the 12-hour cost.

The value may still be there if the tool prevents expensive errors or lets designers try more encounter ideas. Measure the effort for those cases separately. Don't present an estimate as a measured outcome.

Start with a representative task, including correction and review. Katharine Neil's GDC 2017 talk *Game Design Tools: For When Spreadsheets and Flowcharts Aren't Enough* offers useful context on choosing tools for design thinking as well as production.

See [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|Tool Workflow Testing and Adoption]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|Feature Scoping and Feasibility]].

## Choose the smallest tool that removes a recurring obstacle

A level designer needs to find every climbable ledge lower than the supported vault height. That might be a report, not an entire ledge editor.

| Tool | Useful when |
|---|---|
| Saved editor filter | Existing metadata already answers the question |
| One-off script | A known conversion is unlikely to recur |
| Validator | Authors repeatedly submit invalid configurations |
| Visual authoring tool | Placement and spatial feedback are part of the task |
| Shared editor workflow | Several roles need safe, repeated editing |

Ask what the author does with the output. A list of invalid ledges is much more useful when each entry opens or selects the relevant object. If the author still needs to search a map manually, the report hasn't removed the whole obstacle.

Before requesting development, make a small example using current tools. Show the original task, desired result and known failure cases. Estimate how often it happens and whether the team already has a supported solution.

> [!TIP] A tool needs an owner
> Agree who updates it when the data format, engine or gameplay rules change. A useful tool that becomes unreliable midway through production creates a new bottleneck.

See [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|feature scoping]] and [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|debug visualization]] for two different ways to make that request concrete.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
