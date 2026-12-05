---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/3cs-specifications-and-production/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on documenting, owning and maintaining the 3Cs as a shared design contract.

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

A major change to any C is a gameplay change with production consequences. Use [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|managing design changes]], [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|QA acceptance criteria]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|feature handoff]] to keep it visible. Leave unresolved questions with an owner and a decision date instead of making every content author guess.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] and [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|tuning parameters]] to keep the character, camera and control interfaces understandable across disciplines.
