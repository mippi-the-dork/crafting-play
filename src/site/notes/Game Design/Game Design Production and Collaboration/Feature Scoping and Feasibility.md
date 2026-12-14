---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/feature-scoping-and-feasibility/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on estimating design work by its real production footprint.

A new enemy isn't just one more entry in a roster. It might need movement and combat logic, a rig, animations, hit reactions, sound cues, encounter support, accessibility work and a way for QA to reproduce its failures.

Start by making the footprint visible.

## Count the work beyond implementation

| Cost category | Example for a new enemy |
|---|---|
| Shared system | Behavior hooks, damage rules and data validation. |
| Unique content | Model, animations, voice and attack effects. |
| Integration | Navigation, spawning, difficulty and save behavior. |
| Authoring | Parameters, documentation and placement tools. |
| Verification | Readability, performance, edge cases and regression coverage. |
| Maintenance | Fixes when shared movement or combat rules change. |

Costs don't always grow in straight lines. Adding a second status effect might only need another data entry, or it might introduce combinations that require new rules for stacking, immunity and timing.

## Split the promise from the implementation

If the experience goal is to force players to change cover, you may not need a completely new enemy. A grenade attack on an existing archetype might do the job. Check whether it introduces its own telegraphing and navigation requirements before calling it cheap.

Write a small scope statement:

- What the player can do or experience.
- Which conditions and platforms it must support.
- Which existing systems can be reused.
- What is explicitly excluded from this delivery.
- What must be true before the feature is accepted.

Ask the relevant discipline owners about feasibility and estimates. A designer can identify complexity and trade-offs, but can't promise another department's capacity.

## Plan with ranges when you're uncertain

Distinguish effort (person-days of work) from elapsed time. Two days of animation plus two days of engineering may take two days if they can happen together, four if one depends on the other, or longer if the people aren't available.

If you don't know whether the animation system can support a mechanic, schedule a small investigation first. Don't make the uncertain part disappear into an estimate. Use [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk\|development dependencies and risk]] to expose where the cost can grow, and [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control\|scope control]] to decide what to protect when time runs short.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

New [[Game Design/Camera Movement and Traversal Design/Traversal Mechanics and Abilities\|traversal abilities]] can increase the work needed in level design, animation, camera design and QA even when their implementation seems small.

[[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|World content distribution]] and [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI simulation budgets]] are useful for understanding the wider footprint of a large world.

Use [[Game Design/Technical Game Design/Technical Prototyping and Feature Hardening\|technical prototypes]] for risky implementation questions, and agree on [[Game Design/Technical Game Design/Performance-Aware Gameplay Design\|scale and degradation]] before promising content quantities.

## Separate a reusable system from the content built with it

Suppose the team wants ten destructible doors. A fictional estimate allocates six person-days to the shared destruction mechanic and two person-days to author and verify each door. That produces 26 person-days before integration changes or maintenance.

If the team hand-crafts a special destruction behavior for every door at four person-days each, the total reaches 40. Under these assumptions, the shared approach saves 14 person-days at ten doors. At three doors, both approaches cost 12. Beyond three, the shared approach is cheaper in this simplified model.

Let $n$ be the number of doors built and $C$ the estimated cost in person-days.

$$
\begin{aligned}
C_{\mathrm{shared}}(n)&=6+2n\\
C_{\mathrm{bespoke}}(n)&=4n
\end{aligned}
$$

Set the two expressions equal to find the break-even count, $n=3$.

| Doors | Shared system | Bespoke work |
|---:|---:|---:|
| 1 | 8 | 4 |
| 3 | 12 | 12 |
| 5 | 16 | 20 |
| 10 | 26 | 40 |

```mermaid
xychart-beta
    title "Estimated production cost"
    x-axis "Doors" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    y-axis "Person-days" 0 --> 40
    bar [6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26]
    line [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40]
```

The bars show the shared system estimate, including the initial six person-days. The line shows bespoke work. Both meet at three doors. At zero doors, the shared estimate assumes the system has already been built.

This isn't a rule that every mechanic needs a general system. The estimate excludes unknown integration and maintenance costs, and a shared system needs to support the actual differences between doors. A rare cinematic door may reasonably remain bespoke.

Ask which content variants are genuinely needed and whether the common behavior can be authored safely. Avoid promising a reusable system when the team hasn't established the range of use cases.

Use [[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns\|Reusable Gameplay Components and Patterns]] and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|Design Tooling Fundamentals]] to assess the authoring opportunity. Work with the appropriate owners to estimate the actual workload.

## Estimate the cost of supporting a feature in multiple contexts

A designer proposes a usable ladder. The first prototype lets the player climb a stationary ladder in an empty room. The feature is expected to support narrow spaces, enemy encounters and checkpoint restoration.

Separate the shared mechanism from the contexts that need additional integration or verification. Suppose the team produces the following fictional estimates.

| Work package | Effort |
|---|---:|
| Shared climb behavior | 5 person-days |
| Three supported context integrations, 2 days each | 6 person-days |
| Verification of three contexts, 1 day each | 3 person-days |
| Total | 14 person-days |

A proposal to add two more contexts at the same illustrative rates adds six person-days, bringing the estimate to 20. This assumes the new contexts fit the shared behavior and don't introduce an additional architectural dependency.

A moving ladder, for example, might require different movement ownership and collision behavior. It should not automatically receive the same estimate as a new stationary placement.

The estimates describe effort, not calendar duration. Several disciplines may be able to work concurrently, while shared engineering capacity can limit that concurrency.

List supported contexts as part of the scope. For every proposed addition, ask whether it needs new behavior, new authoring support, new verification or all three. Establish what happens in unsupported situations so other designers do not accidentally rely on them.

Use [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|dependency planning]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production|3Cs production specifications]] when turning the ladder into a supported feature.

## Reusable worksheet: Feature capacity

[Download the feature capacity worksheet (CSV)](/downloads/feature-capacity.csv).

Open it in a spreadsheet application that supports CSV formulas. Keep the original row positions, edit the labeled input values in column B, and inspect the calculated results beginning at row 9. CSV does not preserve cell styles or validation; save a copy in your preferred workbook format before adding sheets or formatting. If your import treats formulas as text, use the formula bar to activate the trusted formulas in the output rows.

Use nonnegative hours; aggregate capacity is not a schedule. Check dependencies and each specialist separately.

Use the default values as a small fixture before replacing them with values from your own project. These are illustrative assumptions, not measured player data.

For estimating the cost of supporting a family of variations, see [[Game Design/Game Design Production and Collaboration/Content Variation and Authoring Budgets|Content Variation and Authoring Budgets]].

## Estimate capacity by responsibility, not just total effort

A feature requires an illustrative 12 hours of design, 18 hours of engineering and six hours of audio work. The team has 16 design hours, 12 engineering hours and 12 audio hours available before the proposed review.

| Responsibility | Required | Available | Margin |
|---|---:|---:|---:|
| Design | 12 | 16 | +4 |
| Engineering | 18 | 12 | -6 |
| Audio | 6 | 12 | +6 |
| Total | 36 | 40 | +4 |

The aggregate capacity appears sufficient, but the proposed scope exceeds engineering capacity by six hours. Audio availability cannot automatically replace that work.

Investigate a smaller supported feature, a qualified reassignment or a later review. If a design prototype can answer the creative question without the missing implementation, label it as a different deliverable rather than treating it as the original commitment.

These values are an effort fixture, not a calendar schedule. Dependencies and specialist availability must still be checked.

See [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|dependency planning]].
