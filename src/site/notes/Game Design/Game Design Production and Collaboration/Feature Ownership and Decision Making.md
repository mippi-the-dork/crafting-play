---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/feature-ownership-and-decision-making/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on assigning decisions while respecting disciplinary expertise.

When a feature breaks, the worst ownership model is "everyone owns it." Everyone can contribute, but someone needs to make sure the next decision actually happens.

Feature ownership means being responsible for the feature's intent, unresolved questions, integration and evaluation. It doesn't grant authority over every discipline involved in the feature.

## Make ownership explicit

Suppose the team is building a scanner that reveals hidden objects.

| Decision | Typical accountable role | Consult |
|---|---|---|
| Reveal rules, range and player trade-offs | Feature designer | Level design, UX, engineering |
| Replication or search implementation | Engineering owner | Feature designer, network specialist |
| Visual language and effect budget | Art or VFX lead | UX, engineering, design |
| Audio cues and mixing approach | Audio owner | Design, accessibility, UX |
| Schedule commitments and staffing | Production and responsible leads | Feature owners |
| Accepting a shift in the game's creative direction | Game or creative director | Discipline leads, production |

Adjust this map to the actual studio. One person may fill multiple roles. Acceptance of a build may require several reviewers, even if a single person approves the design direction.

## Handle disagreement without freezing work

An engineer might explain that revealing objects through every wall would require expensive queries. The designer can propose shorter range, authored reveal volumes or a limited number of targets. The engineer evaluates feasibility. UX evaluates whether a player can understand the resulting behavior.

If the alternatives preserve the approved feature intent, the responsible leads can choose within their agreed boundaries. If the change undermines a design pillar or delays a committed milestone, escalate to whoever owns that trade-off. Record the outcome.

Don't assign QA ownership of whether an experience is fun. QA can verify specified behavior and raise design concerns. User research can investigate player behavior. Designers evaluate the experience with that evidence and the rest of the team.

Use [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration\|cross-disciplinary collaboration]] to organize these conversations and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|design reviews]] to keep decisions visible.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

[[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay state ownership]] applies the same idea at the level of an individual gameplay fact. [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature contracts]] document what callers can rely on.

## Assign a decision, not an entire problem to one department

Imagine a dash whose animation suggests invulnerability, but the player can still take damage. Design needs to decide whether invulnerability is part of the intended move. Animation and VFX need to know what state they should communicate. Engineering needs to establish how the existing damage rules can enforce the decision.

| Decision | Owner in this example |
|---|---|
| Is the dash invulnerable? | Feature designer, with combat lead review where needed |
| Which hit rules implement that choice? | Engineering owner |
| How does the cue communicate the state? | Art, animation and UX owners working with design |
| Does the implemented behavior meet the contract? | QA verifies, design evaluates the experience |
| Does the change affect a milestone? | Production and responsible leads |

Don't send animation an instruction to make the dash feel invulnerable before deciding whether the mechanic actually is invulnerable. Equally, don't let the visual treatment silently define a different gameplay rule.

## Delegate within agreed boundaries

A lead designer can approve a range of dash distances for an assigned designer to explore. Changes outside that range, or changes that invalidate established level metrics, may need a broader review. Write the boundary so the designer can continue finding the fun without waiting for permission on every small adjustment.

If a conflict remains, identify the specific decision nobody is authorized to make and route it to the appropriate owner. See [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration\|Cross-Disciplinary Collaboration]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|Design Reviews and Feedback]].

## Decide who approves what

The relay in [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]] can be evaluated by several leads without requiring them to approve every decision. Agree on who owns the specific choices before the team starts implementing them.

| Decision | Example owner |
|---|---|
| Spend two charge only on success | Feature designer |
| How to commit the result once | Engineering owner |
| Interaction animation and transitions | Animation owner |
| Which sounds are distinguishable in the level | Audio owner |
| How to expose cost and progress accessibly | UX and accessibility owners |
| Which build meets required release checks | Release owner with responsible leads |

The feature designer remains accountable for the gameplay outcome even when another specialist owns the implementation. If engineering identifies a state problem, the designer clarifies which gameplay outcome must be preserved. If the owner needs to relax a requirement, make that explicit instead of letting it change through a technical workaround.

In a small team, the same person may author the widget and define the rule. Still distinguish the hats. That person can evaluate whether the interface communicates the right information without confusing that with whether the underlying state is correct.

When a proposed change affects multiple features, resolve the decision at the appropriate level. A change to one relay's progress indicator can stay within the feature team. A new rule for all hold interactions may need a wider input and accessibility review. See [[Game Design/Game Design Production and Collaboration/Managing Design Changes#Work through a shared rule change\|the shared rule change]].

## Define who resolves a decision that crosses feature boundaries

A combat designer wants sprinting to cancel weapon reloads. A traversal designer wants sprinting to preserve all ordinary movement actions. Both own legitimate parts of the game, and neither can resolve the conflict by modifying their feature alone.

Identify the shared decision rather than treating it as competing departmental preferences. The question is which actions can coexist, which take priority and what players retain after an interruption.

```mermaid
flowchart TD
    A["Local proposal"] --> B{"Affects shared contract?"}
    B -->|No| C["Feature owner decides"]
    B -->|Yes| D["Review with affected owners"]
    D --> E["Authorized owner resolves policy"]
    E --> F["Update shared contract and tests"]
```

Agree on a decision owner with authority over the combined experience. The combat and traversal owners provide the consequences for their features. Engineering identifies implementation and compatibility constraints, and production helps establish the impact on existing commitments.

If a decision cannot be made immediately, establish a temporary working assumption and its scope. For example, continue testing reload behavior in an isolated combat room without promoting the experimental sprint rule to shared gameplay data.

Record the final decision, its exceptions and the teams affected. Don't require a new leadership meeting for every local animation or tuning adjustment once the shared contract is clear.

See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|gameplay ordering]] and [[Game Design/Game Design Production and Collaboration/Managing Design Changes|managing changes]].

## Distinguish the decision owner from the implementation owner

A designer proposes allowing players to cancel a heal before its resource cost commits. Animation identifies a transition that could communicate cancellation. Engineering identifies a race between completion and cancel. QA identifies inconsistent results in the existing build.

The designer owns the intended player-facing policy within the agreed feature authority. Animation owns the presentation solution, engineering owns the implementation, and QA owns its verification work. A cross-feature conflict may require a higher-level design decision.

Record the decision, affected interfaces and acceptance conditions. Don't assign every implementation task to the feature designer simply because the designer owns the experience. In a small team one person may perform several duties, but the duties remain distinct.

See [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration|cross-disciplinary collaboration]].

For delegation as a leadership responsibility, see [[Game Design/Game Design Production and Collaboration/Design Leadership and Developing Designers|Design Leadership and Developing Designers]].

## Establish a temporary decision when the permanent one is blocked

Two teams need to continue building encounters, but a shared climbing rule has not yet been approved. One team assumes climbing consumes stamina; another assumes it is unrestricted.

Assign an owner to the unresolved rule. Agree on a temporary assumption for prototype content, record which placements rely on it and set a condition for revisiting it. Avoid publishing provisional values as supported defaults in shared content.

| Record | Example |
|---|---|
| Working assumption | No stamina cost in the isolated climbing prototype |
| Authorized use | Two designated test rooms only |
| Decision owner | Assigned traversal feature owner |
| Revisit condition | Comparative stamina prototype reviewed |
| Affected work | Named room placements and acceptance cases |

This allows useful progress without accidentally making a permanent decision through accumulated content. If the eventual rule differs, the team knows which experiments need revision.

See [[Game Design/Game Design Production and Collaboration/Managing Design Changes|change management]] and [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|dependencies]].
