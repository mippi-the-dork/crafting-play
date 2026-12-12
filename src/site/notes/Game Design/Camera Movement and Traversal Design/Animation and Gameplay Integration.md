---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/animation-and-gameplay-integration/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and test cases.

You press dodge and the animation begins to crouch, but the character hasn't moved or become protected yet. The pose looks great. The dodge still fails. Design and animation need to agree on what the player can actually do during that pose.

## Separate the motion from the rule

| Approach | What drives movement | Design trade-off |
|---|---|---|
| Controller-driven motion | Gameplay calculates displacement, animation follows | Responsive changes, but poses can slide or lose contact |
| Root motion | Authored animation provides displacement, subject to gameplay constraints | Strong authored weight and timing, harder to redirect |
| Hybrid | Controller and authored motion each own defined phases or axes | Can combine strengths, needs explicit handoffs |

Root motion is motion extracted from animation, often from the skeleton's root bone; it may include rotation as well as translation. It does not guarantee that the movement is legal. A collision sweep, moving target, network correction or action interruption can prevent the intended endpoint. Agree which system owns the gameplay position, which owns the visual pose and how you reconcile a disagreement.

Motion warping adjusts authored motion to meet a specific target within a defined window. For example, a vault animation designed around a particular rail can be adapted to another eligible rail. It doesn't make every rail vaultable. Validate the target, path, distance, height and final pose with the movement and collision rules. Epic Games' *Motion Warping in Unreal Engine* illustrates an engine implementation of this approach.

### Handle an authored displacement that cannot finish

Suppose a vault animation supplies a planned displacement of 1.5 m. At the point where an obstacle blocks the remaining straight path, the character has moved only 0.9 m along the planned direction. The remaining 0.6 m is unfulfilled authored motion, not an obligation to move the character through the obstruction.

Define what happens to the action's gameplay result. For a fixture that requires reaching a safe destination before completion, a blocked vault cannot commit success. If the destination is still reachable through an alternate legal motion, that alternative needs its own rule. Otherwise select a recovery that agrees with the actual position and support.

Ask animation for a suitable interrupted pose and engineering for the resolved path and rejection reason. Design determines whether the interruption costs a resource, whether the player can retry and what feedback explains the outcome. Avoid asking the animation team to conceal an invalid gameplay position with a more attractive pose.

## Agree on gameplay landmarks

Imagine a committed shove. These times are fictional, intended to start a conversation between design, animation and engineering.

| Time from acceptance | Signal or rule |
|---:|---|
| 0 ms | Request accepted, anticipation begins |
| 120 ms | Character steps into the action |
| 200 ms | Contact evaluated once |
| 280 ms | Follow-through begins yielding to next pose |
| 400 ms | Movement available |

A montage marker or animation event can help synchronize the effect. But if the pose is blended out before the marker, the game still needs a defined result. If the shove was canceled before 200 ms, no contact should be evaluated under this fixture's rule. Define the same-time cancellation priority separately and make the contact condition authoritative even if the presentation event is missed. If contact already resolved, a late cancellation doesn't undo it unless the rules explicitly support reversal. Use a unique action instance so that retries, blending transitions and overlapping events cannot accidentally resolve the same contact twice.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Accepted action"] --> B["Anticipation<br/>and motion"]
    B --> C{"Canceled<br/>before contact?"}
    C -->|Yes| X["Return without<br/>contact"]
    C -->|No| D["Evaluate<br/>contact once"]
    D --> E["Recovery<br/>and handoff"]
```

The contact event must agree with the perceived contact point, not just the length of the clip. See [[Game Design/Combat Design/Attack Timing and Commitment\|attack phases]] and [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|the spatial combat contract]].

## Make transitions part of the mechanic

| Situation | Question to settle |
|---|---|
| Sprint into abrupt stop | Does braking determine the pose, or does the stop animation commit movement? |
| Turn during startup | Can facing change, and how far? |
| Interrupt a mantle | Where can the character legally return? |
| Get hit while attacking | Which action owns the next transition? |
| Alter playback speed | Which gameplay windows move with playback, and which remain fixed? |
| Lose an animation asset | Does the temporary fallback preserve gameplay rules? |

A good-looking transition in an animation preview may fail when the player changes direction three times in half a second. Test the actual controller with partial stick input, repeated transitions, different character sizes, slopes and collisions. Capture both the collision shape and the render pose when diagnosing foot sliding or contact errors.

Prototype gameplay landmarks with temporary shapes before asking animation to author large sets. Animation owns the performance and technical animation works with engineering on the implementation. Design owns the intended availability, commitment and observable result. The teams need to agree on those boundaries rather than treat animation as polish added after the mechanic is built.

Further study: Jonathan Cooper, *Game Anim: Video Game Animation Explained* (second edition). Travis McIntosh, *Animation and Player Control in Uncharted: Drake's Fortune and Uncharted II: Among Thieves* (GDC). Paul McComas and Jason Sanmiya, *Animation Warping for Responsiveness in FIFA Soccer* (GDC 2010).

See [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|Locomotion States and Transitions]], [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]], [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]] and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]].

## Diagnose feet that slide and actions that drift

Foot sliding happens when the rendered foot appears planted but the body moves across the ground. You may fix it with animation adjustments, better motion matching or a change to speed, but don't start by altering the gameplay speed just to suit a single clip.

Suppose a locomotion animation visually covers 1.8 m per second at its authored playback rate while the gameplay controller travels 3 m per second. Matching the distance alone would imply a playback multiplier of 3 / 1.8, or about 1.67. That may make the gait look unnatural. The arithmetic identifies a mismatch, not the correct animation solution.

| Capture | What it can reveal |
|---|---|
| Render pose and root transform | Visible contact and authored displacement |
| Gameplay collision and velocity | Actual body path |
| Animation phase and playback rate | Mismatch in gait timing |
| Contact and cancel events | Whether gameplay timing agrees with the pose |

If an action uses a planted foot as a cue that movement has ended, make sure the controller doesn't continue drifting after that visual landmark unless the effect is intentional. Check curves on slopes, near walls and under speed modifiers. A gameplay hit should resolve from the defined collision and contact rules, not merely because a rendered limb appears to touch something.

Use [[Game Design/Camera Movement and Traversal Design/Character Design for Play\|character design]] and [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|tuning]] to separate the movement problem from its presentation.

## Separate the contact pose from the committed result

In the relay example, the interaction animation might show the character turning a lever. Decide which moment represents an attempt and which represents the actual gameplay result. A contact pose can show effort without spending charge or opening the gate.

For [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], suppose animation proposes a held pose followed by a short release. At 1.2 seconds the game commits the restoration if the request still qualifies. The final restored pose should agree with that result. If the player releases the input earlier, the animation returns cleanly to an appropriate pose and no resources are lost.

| Case | Design requirement |
|---|---|
| Start | Readable effort, no completion implied |
| Early cancellation | Recover control with the original charge |
| Completion | The restored result is visible |
| Revisit | Already restored pose, no repeat activation |

Animation owns the poses, transitions and expressive detail. Engineering and animation agree on synchronization with the authoritative gameplay state. Design evaluates timing, cancellation and how the actions feel. The animator should not have to guess whether changing an animation length also changes the cost of a mechanic.

See [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration#Review a feature where every part works alone\|the integration review]] and [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness#Test feedback without changing the rule\|the feedback test]].

## Decide which clock owns each landmark

Return to the shove above. Suppose the clip is authored at normal playback speed, and the contact pose occurs 200 ms into it. A constant 1.25 playback multiplier moves that pose to 160 ms of elapsed gameplay time.

| Landmark | Normal playback | 1.25 playback |
|---|---:|---:|
| Step | 120 ms | 96 ms |
| Contact pose | 200 ms | 160 ms |
| Follow-through | 280 ms | 224 ms |
| Movement available if clip-timed | 400 ms | 320 ms |

These times assume a uniform rate from the start with no pause or blend delay. If the gameplay contract instead fixes contact at 200 ms and movement availability at 400 ms, speeding up the entire clip without adjusting synchronization separates what the player sees from what the rules allow. Decide whether this is a gameplay speed modifier or a presentation change before choosing the animation response.

For a fixed-time variant, let cancellation win if it arrives at the same simulation boundary as contact. The table assumes the event timestamps can be distinguished at the stated millisecond resolution; a coarser simulation step requires its own ordering contract. Test these requests independently against a valid target:

| Event | Expected committed contacts |
|---|---:|
| Cancel at 199 ms | 0 |
| Cancel at 200 ms | 0 |
| Cancel at 201 ms | 1 |
| Duplicate contact event after commit | 1 |

The boundary priority is an example policy, not a requirement for every action. A late animation event from a canceled shove must not apply contact to a subsequent shove. Validate the active action identity and its eligibility, not merely the name of the animation event.

Use [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes|interaction modes]] to specify what happens to movement and camera control when a shove is interrupted.

## Exercise: retain gameplay ownership when a presentation event is missed

An attack normally plays a contact sound and commits damage at its designated landmark. A distant character uses a reduced animation update rate and the visible pose skips over that landmark.

If the feature promises that the attack resolves regardless of presentation sampling, its gameplay result cannot depend on observing that exact rendered pose. Conversely, if the attack requires actual spatial contact, a timing landmark alone is insufficient.

Agree on the authoritative contact condition, the permitted presentation approximation and what happens when synchronization fails. Test the same action under normal and reduced animation updates, interruption and a duplicated notification. Engineering and animation can choose the implementation appropriate to the runtime; design defines the intended outcome.
