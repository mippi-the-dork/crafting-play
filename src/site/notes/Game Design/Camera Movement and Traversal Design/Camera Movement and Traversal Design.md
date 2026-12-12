---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/camera-movement-and-traversal-design/","dg-note-properties":{}}
---

> **Status: In Development.** This study path covers the 3Cs, movement, cameras and traversal. More specialized movement systems, virtual reality, advanced camera behaviors and engine-specific implementation will continue to be developed.

The character can jump far enough, the camera can follow them and the controls can accept the input. But if these three things don't agree with each other, the player may never make the jump.

Start with [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs: Character, Camera and Controls]]. They aren't three independent tasks for different departments. The chapters are a problem-based reference collection, not a required linear curriculum. They form the player's interaction with the game.

## Learn the 3Cs together

| Foundation | What to study |
|---|---|
| [[Game Design/Camera Movement and Traversal Design/Character Design for Play\|Character]] | The playable body's behavior, capabilities, states and restrictions. |
| [[Game Design/Camera Movement and Traversal Design/Camera Design Fundamentals\|Camera]] | Viewpoint, information, framing and camera authority. |
| [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Controls]] | How input becomes a request and how the rules interpret it. |
| [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|Shared contract]] | How to establish the baseline, document dependencies and manage change. |

Develop each alongside the others. A character's reach and braking distance affect level geometry. Camera framing determines whether a player sees the route in time. Control direction and action permissions determine what happens when the player tries to act.

## Find the problem you're working on

| Chapter | What you'll practice |
|---|---|
| [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|The 3Cs - Character Camera and Controls]] | The relationship between the three foundations of player interaction. |
| [[Game Design/Camera Movement and Traversal Design/Character Design for Play\|Character Design for Play]] | The character as the player's means of acting in the game. |
| [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Control Design for Play]] | Translating player intentions into actions and movement. |
| [[Game Design/Camera Movement and Traversal Design/Player Movement Fundamentals\|Player Movement Fundamentals]] | Movement as a set of choices rather than just a speed value. |
| [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|Locomotion States and Transitions]] | Defining valid movement states, permissions and interruptions. |
| [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|Acceleration Deceleration and Momentum]] | How starting, turning and stopping affect movement feel. |
| [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|Jump Design and Trajectories]] | Choosing jump height, timing, reach and landing behavior. |
| [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|Input Buffering and Forgiving Mechanics]] | Protecting player intent around narrow timing and spatial boundaries. |
| [[Game Design/Camera Movement and Traversal Design/Camera Design Fundamentals\|Camera Design Fundamentals]] | The camera as the player's source of spatial information. |
| [[Game Design/Camera Movement and Traversal Design/First-Person Camera Design\|First-Person Camera Design]] | First-person viewing, aiming and perception. |
| [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|Second-Person Camera Design]] | Control one subject while seeing from another subject's viewpoint. |
| [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|Third-Person Camera Design]] | Follow, orbit, shoulder and target-aware cameras. |
| [[Game Design/Camera Movement and Traversal Design/Top-Down Side-Scrolling and Fixed Cameras\|Top-Down Side-Scrolling and Fixed Cameras]] | Constrained views, screen-relative movement and authored framing. |
| [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|Camera Framing and Composition]] | Helping players see the information relevant to their next decision. |
| [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|Camera Collision and Occlusion]] | Maintaining useful visibility around geometry and other subjects. |
| [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|Camera Assistance and Player Control]] | Balancing automatic camera behavior with deliberate player input. |
| [[Game Design/Camera Movement and Traversal Design/Climbing Mantling and Vaulting\|Climbing Mantling and Vaulting]] | Crossing obstacles with explicit movement contracts. |
| [[Game Design/Camera Movement and Traversal Design/Traversal Mechanics and Abilities\|Traversal Mechanics and Abilities]] | Traversal as a system of capabilities and route choices. |
| [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|Traversal Affordances and Environmental Communication]] | Helping players predict how surfaces and routes can be used. |
| [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]] | Establishing shared measurements that support gameplay and level production. |
| [[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|Motion Comfort and Accessibility]] | Reducing avoidable barriers in movement, camera behavior and controls. |
| [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|Movement Tuning and Playtesting]] | Measuring response and diagnosing combined 3Cs problems. |
| [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]] | Documenting, owning and maintaining the 3Cs as a shared design contract. |
| [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Camera Movement and Traversal Practice Exercise]] | How character motion, camera framing and controls affect the same traversal task. |
| [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes\|3Cs Interaction Modes]] | Coordinate the handoff between character behavior, camera authority and controls. |
| [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] | Connect authored motion and pose to gameplay authority and timing. |
| [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|Vehicle Handling and Game Feel]] | Apply the 3Cs to steering, traction, braking and recovery. |

### Build the study around a playable question

Start with a task such as approaching a doorway, clearing a small gap and stopping on the far side. Choose a version of the task where each of the three Cs can fail independently. A narrow landing tests the movement envelope, a concealed landing tests the view and a change of camera orientation tests the meaning of input.

Study the relevant foundation before adding more features. Establish what the body can do, what the player can perceive and how input becomes an action request together. Isolate each for diagnosis, then verify the combined interaction. Introduce a new camera mode or ability only after the baseline is understood. This avoids using a complicated level to diagnose three unknown systems at once.

Keep the same fixture available as the character, camera and controls evolve. The goal isn't to preserve an old implementation. It's to preserve a repeatable way to determine whether a proposed change still supports the intended activity.

## Apply what you've learned

The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard exercise]] uses ideal motion, an explicit camera interval, reference-frame changes and a tick-based input fixture to isolate the three parts of the design. Follow it with a prototype using your actual character and target platform.

Use the existing [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|core mechanics]], [[Game Design/Level and Encounter Design/Level and Encounter Design\|level design]], [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design\|game UX and accessibility]], [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|playtesting]] and [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|production and collaboration]] study paths for their wider contexts. The [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK model]] helps examine expectations and the [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] helps establish reusable, dependable design rules.

## Specialized movement and feel

[[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] covers the contract between pose, authored motion, collision and action timing. [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|Vehicle Handling and Game Feel]] applies the 3Cs to steering, braking, slip and readable speed. Both build on [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]] rather than introducing a separate study hierarchy.

## Choose a perspective before choosing a rig

A perspective is the relationship between what the player controls and where they see the world from. A camera rig is how we produce and maintain that view. Decide on the perspective first, then work out the physical camera behavior.

| Perspective | What the player reads | Design cost |
|---|---|---|
| [[Game Design/Camera Movement and Traversal Design/First-Person Camera Design\|First-person]] | The world from the controlled subject's viewpoint. | Body position, contact and peripheral threats need other cues. |
| [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|Second-person]] | The controlled subject through another subject's viewpoint. | The view and action belong to different bodies. |
| [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|Third-person]] | The subject from an external viewpoint. | Camera clearance, framing and independent facing. |
| [[Game Design/Camera Movement and Traversal Design/Top-Down Side-Scrolling and Fixed Cameras\|Constrained external view]] | A selected plane, region or composition. | Depth interpretation, screen edges and changes of basis. |

The last row describes camera arrangements rather than another grammatical person. Second-person is our working term for an unusual design relationship, not a universally standardized camera category or a camera facing the front of a character. It deserves a prototype where the observer moves independently and the player still controls the observed subject.

For your first 3Cs prototype, pick one action and one obstacle that exposes its weakness. Build the obstacle at several dimensions, change the camera view and test a held input through the transition. Don't start by making a full traversal map. The [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|shared contract]] gives you the information to carry the working version into level production.

## Inspect movement and transition models

Before tuning a controller, try [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum#Interactive exercise: tune stopping distance\|the stopping distance tool]] and [[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing#Interactive exercise: compare interpolation curves\|the interpolation tool]]. They show ideal reference behavior with declared assumptions. Compare their outputs to measurements in a playable controller gym rather than treating their numbers as implementation guarantees.

## Diagnose the failed action before tuning it

Suppose players repeatedly miss a turn toward a ledge. Before making the character slower or widening the ledge, find which part of the interaction failed.

| Observation | Start investigating |
|---|---|
| Player didn't see the turn in time | [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|Camera framing]] |
| Player steered correctly but the body overshot | [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|Braking and momentum]] |
| Held input changed direction after a camera cut | [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Control reference frames]] |
| Body stopped but the pose implied continued motion | [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation integration]] |
| Player correctly predicted the action but the surface rejected it | [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|Traversal affordances]] |

These are starting points, not diagnoses. Capture the visible cue, input request, actual movement and resolved action together. Change one part of the contract at a time when possible. If a camera change solves the problem without affecting movement, don't retune acceleration just because the symptom was a missed jump.

Once the basic action works, test the same contract across different geometry, speed modifiers and interruptions. Use the [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting|movement tuning]] chapter to plan that comparison and the [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production|shared specification]] to record the agreed result.

## Further reading

- Scott Rogers, *Level Up! The Guide to Great Video Game Design*, third edition, Levels 5 through 7.
- Richard Lemarchand, *A Playful Production Process: For Game Designers (and Everyone)* (2021), Chapter 10.
- Steve Swink, [*Game Feel: A Game Designer's Guide to Virtual Sensation*](https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282).
- John Nesky, *50 Camera Mistakes*, Game Developers Conference (2014).
- Itay Keren, *Scroll Back: The Theory and Practice of Cameras in Side-Scrollers* (2015).
- Kyle Pittman, *Math for Game Programmers: Building A Better Jump*, Game Developers Conference (2016).
- Maddy Thorson, *Celeste & Forgiveness*.
- Microsoft, [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines), [107](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input) (Input) and [117](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-117-visual-distractions-motion) (Visual distractions and motion settings).

[[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts\|Traversal networks]] extends movement capabilities to connections between regions, and [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|world design]] covers their role in progression.

The [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|mathematics study path]] covers [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|reference frames]], [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vectors]], [[Game Design/Mathematics for Game Designers/Trigonometry Angles and Circles\|trigonometry]], [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|kinematics]] and [[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing\|interpolation]].
