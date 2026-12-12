---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/3cs-specifications-and-production/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on documenting, owning and maintaining the 3Cs as a shared design contract.

If the gameplay designer changes jump speed, who tells the level designer? If a camera designer changes how the view rotates, who checks that the input mapping remains predictable?

The 3Cs need a shared contract that outlives the initial prototype.

## Write the relevant decisions down

| Contract | Minimum useful information |
|---|---|
| Character | Shape, movement states, speed and braking, facing, action permissions, traversal checks, interruption and recovery. |
| Camera | Modes, target, projection, view axes, framing, collision and occlusion, priorities and transition rules. |
| Controls | Action names, contexts, input reference frames, timing, conflict rules, device mappings and adjustable settings. |
| Geometry | Relevant dimensions and their tested envelopes, authored exceptions, required visibility. |
| Feedback | Required cues for accepted, blocked, interrupted and completed actions. |
| Verification | Test cases, build, configurations, known issues and responsibility. |

Keep tuning values in an authoritative reference rather than copying them into multiple documents. Mark which values are approved, experimental or dependent on another system. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] describes why consistent shared primitives matter across gameplay.

Mode transitions need a shared specification too. See [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes\|3Cs interaction modes]] for an example tying character permissions, camera authority and controls together.

### Identify what must remain invariant during tuning

A tuning change can preserve a player's intended capability while changing how the capability feels. Write down both the metric you intend to change and the behavior that must survive it. Otherwise a successful change in one test gym can silently break an entire level.

For example, a sprint speed increase should preserve the ability to stop within an approved 1 m braking distance. Under ideal constant braking, moving from 4 to 6 m/s increases the required braking magnitude from 8 to 18 m/s² if that distance remains fixed. If the approved distance instead includes a response delay, subtract the distance traveled during that delay before calculating the required braking magnitude. A braking-only envelope and a post-request stopping envelope are different metrics. Compare measured behavior to the approved envelope rather than treating the equation as a guarantee.

Use this short record when a metric is shared across disciplines:

```markdown
Metric:
Current approved value and test fixture:
Proposed value:
Player-facing reason:
Behavior that must remain valid:
Dependent geometry and actions:
Affected camera and input policies:
Required measurements:
Owners and approval:
```

Record the candidate separately until it passes the agreed tests. A level designer should be able to distinguish a planned experiment from a new production standard. Give the team a clear route for reporting existing content that cannot meet the proposed envelope.

## Example change record

A team wants to increase sprint speed from 4 to 6 m/s to make travel between encounters less tedious.

| Owner to consult | Review question |
|---|---|
| Gameplay design | Does faster travel preserve encounter decisions and action timing? |
| Engineering and technical design | Does collision, simulation and the movement controller support it? |
| Animation | Does the existing motion suit the new pace or require changes? |
| Camera design | Can the player still see hazards early enough? |
| Level design | Are stopping distances, gaps and encounter layouts still valid? |
| UX and accessibility | Can players control the speed and read the view across supported options? |
| QA and production | What needs retesting and what work is affected? |

These roles vary by project. The designer should not commit someone else's time or dictate architecture. Bring a clear player problem, a testable proposal and any evidence available.

## Establish acceptance criteria

Write observable cases. For example, with sprint held and a specified starting state, the character reaches the agreed speed in the test lane. With movement released, it stops within the approved measured distance. On entering a camera zone while holding forward, the character follows the chosen basis transition rule. When an invalid mantle is attempted, the character doesn't teleport through the blocker.

Specify conditions and tolerances with the implementation owners. A paper formula is a starting point for testing, not a claim that the build matches it exactly. Include all supported input modes and camera configurations relevant to the case.

## Move from prototype to production

Use [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|prototypes and vertical slices]] to establish a representative baseline. The movement gym should be available to level designers before they depend on the metrics. When new actions are added, run the relevant fixtures and a representative level, then update shared references and tests.

A major change to any C is a gameplay change with production consequences. Use [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|managing design changes]], [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|QA acceptance criteria]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|feature handoff]] to keep it visible. Leave unresolved questions with an owner and an agreed decision deadline instead of making every content author guess.

## Share a feel capture with the specification

For important actions, keep a short capture with an input trace and synchronized gameplay markers alongside the numbers. A timing table should distinguish request arrival, acceptance, movement onset, contact, visual or audible confirmation and next-action eligibility. Record build, mode, device, settings, frame rate conditions and test geometry.

The capture isn't the authoritative source for movement parameters. Use it to show the agreed player experience and compare future revisions. If a changed animation makes an approved movement controller look sluggish, the evidence helps distinguish presentation from the controller's actual behavior.

Set owners for the gameplay state, animation event, camera behavior and cue implementation. Do the review with temporary assets early enough to reject a feel target that won't fit the project. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]], [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]] and [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|Vehicle Handling and Game Feel]].

## Example handoff: changing the jump without breaking the level

The character team proposes a new launch tuning that increases the measured jump range. Record the original and proposed values, the intended player experience and the exact controller build. List affected content: minimum gaps, maximum expected gaps, camera look-ahead, ledge grab height, encounter retreat routes and animation contact.

| Owner | Review evidence |
|---|---|
| Gameplay design | Intended challenge and stopping position |
| Level design | Representative routes and shortcuts |
| Animation | Takeoff, landing and interruption poses |
| Camera and controls | Target visibility, input basis and handoff |
| QA | Boundary cases and regression fixtures |

Do not assume that a longer jump is an improvement. It may remove a meaningful route choice. Agree which level metrics are contractual and which are content-specific. See [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Camera Movement and Traversal Practice Exercise]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]].

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] and [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|tuning parameters]] to keep the character, camera and control interfaces understandable across disciplines.

## Give every mode a small contract of its own

The global movement settings aren't enough to describe a mode that changes the relationship between view and control. Use a short record for any mode that changes action permissions, movement authority or camera target.

| Field | Example: observer sequence |
|---|---|
| Purpose | Guide the avatar through a space using a guard's limited viewpoint. |
| Controlled subject | Original avatar, never the guard. |
| View provider | Guard's eye position and defined look rotation. |
| Input basis | Avatar-relative, retained during observer turns. |
| Entry | Explicit accepted interaction, valid observer available. |
| Exit | Cancel, observer unavailable or sequence completion. |
| Fallback | Restore a legal normal camera and matching input context. |
| Tests | Held movement on entry, sight loss, observer destruction, interrupted exit. |

This is a reference for [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|second-person design]], not a universal specification. A project might use observer-relative input instead, but the decision needs to be visible.

Store the accepted parameters in the data that actually drives the controller, with this page documenting meaning, units and dependencies. Don't ask the level designer to copy values manually into three unrelated spreadsheets.

Review changes with the people whose work depends on the old behavior. If an artist needs a different camera pivot to improve a shot, test what that does to aim, occlusion and authored visibility before approval. Keep the old build or data version available so QA can reproduce a regression. A decision is ready for dependent content production only when the agreed acceptance cases pass, or an authorized owner explicitly accepts a documented exception and its limits. Assigning a test owner is not the same as passing the test.

## Distinguish an approved metric from a tuning target

Suppose a platforming game has approved a 1.0 m stopping envelope at 4 m/s, measured from actual braking onset to the first stationary update. Record release and response delay separately. A new sprint tuning proposes 6 m/s without changing the old 10 m/s² braking magnitude. The ideal stopping distance goes from 0.8 m to 1.8 m. To stop from 6 m/s within 1.0 m under constant braking, the braking magnitude would need to be at least 18 m/s².

That doesn't establish the new tuning as approved. The stronger braking might undermine the weight the designer wants, and the extra speed still changes approach timing. There are several possible decisions:

- Keep the existing approved sprint metrics.
- Change braking and test the feel and stopping envelope again.
- Change the envelope and review affected content before approving it.

Record a single current approved value or range, a separate candidate, the affected fixtures, and the outcome of regression testing. If the new proposal fails, don't silently replace the approved reference. See [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting|movement tuning]] for comparing changes with the same starting conditions.

> [!tip]
> A level designer needs to know the dependable movement envelope, not every experimental slider value. Keep the experimental profile available to gameplay design and QA, but make the approved profile easy to identify in the tools.
