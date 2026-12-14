---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/iterative-design-in-production/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on continuing to find and improve play once other disciplines depend on the feature.

Early prototypes can change every hour. Later, changing jump height can break hundreds of ledges, animations, enemy attacks and tutorial prompts. You still need to learn from play, but the cost of changing a shared rule has changed.

## Make iteration cheap where possible

Keep balance values in accessible data rather than forcing every change through a code edit. Ask engineering to provide safe tuning ranges and validation where values interact. Not every parameter needs to be exposed. Too many knobs can make the system harder to understand.

Create small test spaces for shared systems. Run the interaction there, then in representative content. A test map can isolate acceleration from environmental noise, while a level reveals whether it works under actual pressure.

| Iteration | Question | Evidence |
|---|---|---|
| Exploratory | What might work? | A rough playable comparison. |
| Tuning | Which parameter range holds up? | Controlled variants and repeated play. |
| Integration | Do dependent systems still agree? | Representative encounters and regression tests. |
| Stabilization | Is the correction safe enough to ship? | Targeted reproduction plus affected-path coverage. |

These aren't separate phases. A new design problem may require exploratory work late in the project. Contain the experiment so it doesn't destabilize the rest of the build.

## Limit simultaneous experiments

If a player misses an attack, try changing the cue without also doubling damage and speeding up every enemy. Otherwise you won't know which change mattered. Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] for comparisons and [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|the Design Health Check]] when the symptoms are spread across systems.

Teams may organize work with timeboxed iterations, continuous flow or a mix of approaches. A planning method doesn't replace playable evidence. Make work visible, finish enough to test it and give other disciplines time to respond. Clinton Keith's [*Agile Game Development: Build, Play, Repeat*](https://www.informit.com/store/agile-game-development-build-play-repeat-9780136527817) (second edition, 2020) is further reading on adapting iterative production practices to games.

If a shared rule needs to change, don't hide the work in a tuning ticket. Use [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|change control]] and agree on the affected content before committing it.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

[[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|Design tooling]] can reduce the cost of a tuning iteration. Check the actual authoring workflow before investing in a new editor.

## Isolate a change without isolating the whole game

A level designer reports that players miss a jump. The movement designer wants to increase jump height, the camera designer wants a wider view and UX proposes a clearer marker. If all three change at once and completion improves, you may not know which change helped.

Start with a repeatable route and identify the principal uncertainty. Can players recognize the landing point? Can the character physically reach it? Is the failure caused by timing? Test one meaningful intervention at a time when feasible.

| Test build | Change | What it can help establish |
|---|---|---|
| Baseline | None | Current failure mechanism |
| A | Improve landing visibility | Whether destination readability matters |
| B | Adjust movement within agreed range | Whether execution window matters |
| C | Combine supported changes | Whether their interaction holds up |

The goal isn't to forbid simultaneous changes. Sometimes several changes need to be made together for a coherent experience. Just record that the combined test can't isolate each cause.

Keep experimental tuning separate from approved shared values until the change is accepted. Check representative downstream content before promoting a movement revision. Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]] to connect the experiment to the production contract.

## Include the turnaround time between a change and useful evidence

A team can adjust an enemy's attack timing in minutes, but the encounter needs a new build before a remote playtest group can access it. The test itself is short. Waiting for integration and reviewing the recordings takes considerably longer.

Suppose one iteration requires 30 minutes of tuning, two hours of build turnaround, 30 minutes of testing and one hour of reviewing the evidence. If these stages must occur sequentially, a full iteration takes four elapsed hours.

Reducing tuning to five minutes saves 25 minutes. Reducing build turnaround to 30 minutes saves 90 minutes. Under the stated assumptions the second improvement has a larger effect on the feedback loop.

| Workflow | Elapsed iteration time |
|---|---:|
| Original | 240 min |
| Faster tuning only | 215 min |
| Faster build turnaround only | 150 min |
| Both improvements | 125 min |

Elapsed time is not the same as active person-hours. The build may run unattended while the designer works on another task. Production and engineering need to distinguish waiting that blocks a decision from work that can proceed in parallel.

Track the actual time from a proposed design change to evidence that can inform the next decision. If remote build availability is the limiting factor, a more elaborate tuning interface may not be the best investment.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals|tooling fundamentals]] and [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|dependency planning]] to identify the most useful workflow improvement.

## Exercise: establish a stopping condition for a tuning pass

A designer is adjusting an enemy's attack recovery. The intended opportunity is for a player who recognizes and avoids the attack to land one deliberate counterattack.

Before tuning, define a small fixture, representative player actions and a condition for ending the pass. For example, an uninterrupted successful dodge must leave time for one designated counterattack under the fixture's authored timings. A second attack is deliberately not guaranteed.

Once the contract works, inspect whether the opportunity is understandable and enjoyable in play. Do not continue increasing recovery solely because one participant failed to recognize the cue. Separate a timing deficiency from a communication deficiency and record the next question rather than tuning indefinitely.

## Retain a comparison when several changes are necessary

A combat encounter has a recognition problem and a recovery problem. The designer wants to clarify the windup and extend the recovery interval. Testing both changes together can establish whether the combined candidate is better, but cannot by itself explain which change contributed.

When the work is affordable and the changes can be separated, retain four candidate configurations.

| Candidate | Clearer cue | Longer recovery |
|---|---|---|
| A | No | No |
| B | Yes | No |
| C | No | Yes |
| D | Yes | Yes |

Use the same relevant encounter conditions, record which candidate each observation came from and avoid treating repeated runs by a familiar participant as independent evidence. The combined version may produce a different result than either individual change because recognition and response time interact.

A full four-way comparison may be unnecessary if a decision can be made with less work. If only the combined version can be tested, record that the individual contribution remains uncertain.

See [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|root cause investigation]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback|design reviews]].
