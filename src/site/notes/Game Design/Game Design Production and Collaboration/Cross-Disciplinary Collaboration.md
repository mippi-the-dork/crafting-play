---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/cross-disciplinary-collaboration/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on solving shared gameplay problems without prescribing another discipline's work.

A heavy door is supposed to communicate that it takes effort to open. Design has set the duration, animation has made a convincing movement, audio has added a heavy scrape, and engineering has wired the state. But the player can sprint away halfway through and the door stays locked forever.

Every part can look correct on its own while the feature fails as a whole.

## Start with the shared problem

Bring the team a playable case with a clear intent. Describe what happens, what should happen, and what it costs the player if it doesn't. Ask the people who own the relevant parts to investigate together.

For the door, agree on what interruption means. Maybe the action cancels, the door returns to its starting state and the player can retry. Maybe the door finishes opening after activation. Either can work if the animation, collision, input and audio agree.

| Partner | Useful information from design | Useful question to ask |
|---|---|---|
| Engineering | Rules, states, interactions and expected failures. | What constraints change these options? |
| Level design | Metrics, placement rules and intended pacing. | Which spaces violate the assumptions? |
| Art and animation | Gameplay timing, silhouettes and action intent. | What can the player reliably read at this distance? |
| Audio | Event meaning, priority and required feedback. | Can these cues be distinguished during play? |
| UX and accessibility | Player tasks, information requirements and alternatives. | What hidden barriers are we introducing? |
| QA and research | Setup, expected behavior and experience questions. | Which failures are reproducible, and what remains unknown? |
| Production | Dependencies, priorities, scope and decisions needed. | What other work would this change displace? |

## Work in a shared build

Use a short walkthrough, a recording or a repeatable test map when text is ambiguous. Label the build version. A bug that looked fixed yesterday may have returned after another integration.

Agree on interfaces between parts of the feature, such as which event signifies activation versus completion. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] explains why shared rules and components help prevent inconsistent behavior.

Don't ask teams to attend meetings where they have no question to answer. If a decision only affects two people, resolve it with them and record it where others can discover it. Bring everyone together when the interaction between their work is the actual problem.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

[[Game Design/World Design and Environmental Systems/World Design Documentation and Production\|World production]] helps define the handoff between level, quest, AI, art and technical owners.

Use [[Game Design/Technical Game Design/Technical Game Design Fundamentals\|technical game design fundamentals]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] to establish who owns behavior and who supplies its data.

## Agree on a shared timing reference

A heavy door opens over 1.5 seconds. Animation shows a gap at 0.7 seconds, but collision remains blocking until 1.5. Audio plays the unlocked cue at 0.2 seconds. The player sees and hears success before the passage is usable.

The problem isn't which department made the best asset. The feature needs a shared definition of when its state changes.

| Moment | Required state or feedback |
|---|---|
| Request accepted | Begin the opening process |
| Lock disengages | Show and sound the lock's release |
| Passage becomes usable | Collision and visible opening agree |
| Opening completes | Door reaches its declared resting state |

Write the milestones in terms of player-facing meaning. Animation and engineering can propose how to synchronize them. Audio can identify which moments need distinct cues. QA checks whether those events agree under interruption and repeated requests.

## Review the interaction across the whole feature

Use a shared test map where the player can approach, activate, leave halfway through and return. If one department needs to change the timing, identify the other dependent events rather than approving an isolated asset change.

Don't make the designer responsible for each department's implementation. Give each owner a clear question and enough context to solve it. Verify the integrated result together. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]].

## Review a feature where every part works alone

For a related analytical lens, see [[Game Design/Frameworks & Models/DDE Model/DDE Model\|DDE Model]]. Trace a feature across disciplines, then review the experience that results rather than evaluating each deliverable in isolation. The framework is a way to frame the question, not a substitute for testing the feature.

In [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], imagine a first integrated build where the relay light switches green when the interaction starts. The animation ends at 1.2 seconds, the gate opens when the sound finishes, and the UI charge counter changes only after the player takes a step. All of those parts may have passed their isolated checks, but the feature tells four different stories about the same result.

Before adjusting individual assets, agree on the player-facing moments:

| Event | Required meaning |
|---|---|
| Accepted | The player has begun an eligible attempt, not completed it |
| Cancelled | The attempt ended without spending charge |
| Committed | Charge was spent and the exit is now available |
| Rejected | Nothing was spent, with a reason the player can act on |

Engineering owns the reliable transition and event contract. Design owns what those events mean for gameplay. Audio, animation and UX decide how to convey them within their own disciplines. Art and level design check that the world presentation supports the same state. QA verifies the transition and its effects, while playtesting investigates what players understand.

Bring a playable fixture to the review. Start with an invalid attempt, a cancelled attempt and a completed attempt. Check the feature as a whole before asking a partner to make something louder, faster or more dramatic. A better completion sound cannot fix a completion event that happens at the wrong moment.

Read [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces#Agree on the committed result\|the event contract]] and [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration#Separate the contact pose from the committed result\|the animation example]]. For another case where the implementation works but the player misreads the result, use [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication#Communicate an attempt separately from success\|the feedback example]].

## Separate the information a discipline needs from the solution it owns

A designer needs players to recognize that a heavy attack cannot be interrupted after its commitment point. They request a red flash, a particular sound and a specific animation pose. Those may be useful prototype choices, but they can unnecessarily constrain the specialists who need to communicate the behavior.

Describe the gameplay contract and the communication problem first.

| Requirement | Possible contribution |
|---|---|
| Identify when commitment begins | Design establishes the intended decision boundary |
| Resolve interruption consistently | Engineering and technical design establish supported behavior |
| Communicate the change in commitment | Animation, VFX, audio and UX propose suitable cues |
| Make the cue readable during play | The team evaluates representative encounters |
| Verify supported states and interruptions | QA works from the agreed contract |

The required outcome is that players have sufficient information to make the intended decision. A particular red flash is only mandatory if the team deliberately adopts it as part of that contract.

Give specialists the relevant constraints, including camera distance, timing, competing cues and accessibility requirements. An audio cue that works in isolation may be masked during combat. A readable animation silhouette may communicate the same information without adding another HUD element.

Review the integrated result together. If players cannot distinguish the committed attack from an interruptible one, identify whether the behavior, timing or communication needs to change. Avoid asking every discipline to independently make its contribution louder or more prominent.

Use [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|feedback and state communication]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|acceptance criteria]] when describing the observable outcome.

For a focused example of working with audio specialists, see [[Game Design/Game Design Production and Collaboration/Designing with Game Audio|Designing with Game Audio]].

For a focused spatial integration example, see [[Game Design/Game Design Production and Collaboration/Designing with Environment Artists|Designing with Environment Artists]].

## Review a shared trade-off instead of collecting independent approvals

An enemy's attack cue is clearly visible in the animation review. Its sound is identifiable in the audio review. In a crowded encounter, players still miss it because the camera, environment and competing effects change what they can perceive.

Arrange a review of the same playable build with the relevant owners. Agree on the player task and the specific cue that needs to remain recognizable. Capture the moment at which the player could first identify the threat and the time available to respond.

If animation improves the cue's silhouette, test whether additional visual effects are still needed. If audio helps players recognize an off-screen threat, establish what information remains available when sound is unavailable. Avoid independently maximizing the prominence of every channel.

Assign changes to the people who own the affected craft or system. Design evaluates whether the combined result supports the intended decision; it does not need to prescribe every asset modification.

See [[Game Design/Combat Design/Telegraphing and Combat Readability|telegraphing]] and [[Game Design/Game Design Production and Collaboration/Designing with Game Audio|audio collaboration]].
