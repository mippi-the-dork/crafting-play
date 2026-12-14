---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/content-variation-and-authoring-budgets/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

Producing more content does not necessarily produce more interesting play. A game can have fifty encounters that ask the player to make essentially the same decision, while a smaller set of well-composed encounters can support several distinct approaches.

The design problem is to establish which differences matter to the player and which work is necessary to deliver them. Production helps estimate capacity and dependencies; content specialists help establish the cost of delivering and maintaining each variation.

## Count distinct gameplay demands

Consider a small encounter system with three enemy compositions, four layouts and two environmental conditions. If every combination is legal, there are 24 possible configurations. That is an upper bound on combinations, not a promise of 24 distinct experiences.

Suppose one composition is unsuitable for two layouts under either environmental condition. Four configurations are excluded, leaving 20. Some of those remaining configurations may still encourage the same tactic.

Use [[Game Design/Procedural Content Design/Meaningful Variation and Repetition|meaningful variation]] to define what changes the player's decisions. Record legal combinations, required validation and the behavior you expect to vary separately.

## Compare content families rather than individual assets

| Variation source | Potential player value | Production implications |
|---|---|---|
| Layout | Positioning and route choices | Geometry, navigation, lighting and validation |
| Enemy composition | Threat priorities and response choices | AI compatibility, encounter tuning and readability |
| Resource availability | Different preparation or recovery decisions | Economy and progression checks |
| Environmental condition | Changing access or timing | Presentation, rules and interaction testing |
| Cosmetic variation | Identity, atmosphere or collection | Art direction, asset production and presentation |

Cosmetic variation can be valuable even when it does not change a tactical decision. Be clear about the intended benefit rather than evaluating all content by one measure.

## Estimate accepted content and review work

Assume a team can spend 120 hours on a content family. The reusable foundation costs 24 hours. Each accepted configuration requires three hours of authoring and one hour of review. Under these simplified assumptions, the remaining 96 hours support 24 accepted configurations.

If every third attempted configuration requires an additional two hours of repair, a group of three accepted configurations costs 14 hours rather than 12. Six complete groups consume 84 hours and leave 12 hours, enough for two further configurations under this example's recurring repair policy. The total is 20 accepted configurations.

The estimate assumes repairs succeed, all costs are additive and the same capacity can be assigned to every task. Actual staffing, dependencies, rejected work and integration overhead can change the result. Do not treat person-hours as elapsed delivery time.

See [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|feature scoping]] and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals|tooling investment]] to estimate the underlying work.

## Establish a coverage matrix

Rather than requiring every possible combination, choose a representative set that covers the important demands and their interactions.

| Case | Layout | Threat composition | Environment | Question |
|---|---|---|---|---|
| A | Open | Mobile enemies | Clear | Can players manage pursuit and spacing? |
| B | Narrow | Mobile enemies | Clear | Does geometry remove the intended choice? |
| C | Open | Ranged enemies | Obscured | Can players identify firing lanes? |
| D | Narrow | Ranged enemies | Obscured | Does the combination leave a readable response? |

This is not exhaustive coverage. Add combinations that introduce important boundary conditions, and explicitly exclude configurations the rules cannot support. Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|test fixtures]] to retain useful representative cases.

## Exercise: reduce scope without losing the content promise

Create a small family of twelve encounters using a shared mechanic. Define three intended decision types. Identify which encounters serve each type and which differ only in presentation.

Now reduce the available authoring budget by one third. Preserve the required decision types and any necessary teaching or mastery sequence. Remove redundant work before introducing a generator or another authoring tool.

Ask whether the remaining encounters still communicate the intended progression. Record the supported variation, excluded combinations, review cost and outstanding risks. Compare the result against [[Game Design/Procedural Content Design/Authored and Generated Content|authored and generated content]] if a more reusable workflow becomes necessary.

A useful content budget describes what the team can support, not merely how many assets it hopes to produce.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration|Game Design Production and Collaboration]].

For a small encounter-family exercise focused on player decisions, see [[Game Design/Level and Encounter Design/Encounter and Activity Variety|Encounter and Activity Variety]].

## Budget for the combinations that create new obligations

A team supports three enemy families, four room layouts and two visibility conditions. Allowing every combination creates 24 configurations, even if the art team only needs to produce a handful of shared assets.

Suppose each configuration takes 20 minutes to inspect against a defined encounter contract. A single inspection of all 24 requires eight hours. This excludes repairs, repeated reviews and additional platform or difficulty coverage.

| Supported content policy | Configurations | Illustrative inspection effort |
|---|---:|---:|
| Every combination | 24 | 8 hours |
| Exclude one unsuitable layout for one enemy family, in both visibility conditions | 22 | 7 hours 20 minutes |
| Verify eight deliberately selected representative configurations | 8 | 2 hours 40 minutes |

The last policy does not demonstrate that the other 16 configurations are correct. Representative coverage requires a rationale, and unsupported combinations should be prevented or clearly documented.

Decide which combinations create distinct decisions for players, which share a verified behavior and which introduce new risks. Work with QA to establish regression coverage rather than assuming the number of unique assets determines the amount of testing.

See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|acceptance criteria]] and [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars|content constraints]].

## Interactive exercise: Content Coverage Builder

```play-lab
coverage-budget
```

Start with three families, four layouts and two visibility conditions. At 20 minutes per configuration, all 24 take 480 minutes; sampling eight takes 160 minutes and leaves 16 supported configurations unreviewed. Excluding one family-layout pair across both conditions leaves 22 supported configurations. Choose all supported to compare full inspection cost. A zero-configuration result means there is no supported content in this model, not that a product is ready. The sample is a count, not a coverage-selection algorithm; use the matrix above to identify meaningful cases.
