---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/the-3cs-character-camera-and-controls/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on the relationship between the three foundations of player interaction.

You can have a perfectly tuned jump that nobody can land because the camera hides the destination. You can have a beautiful camera that makes a character run in the opposite direction to what the player expects. Fixing one problem in isolation may create another.

That's why we talk about the 3Cs together: **Character, Camera and Controls**.

The 3Cs describe the means by which players act on and perceive the game. Scott Rogers dedicates three chapters of *Level Up! The Guide to Great Video Game Design* to these foundations. Richard Lemarchand discusses them in the context of building a vertical slice in *A Playful Production Process*. Here we use the idea as a working design lens, not a formal model with a score.

## What each C is responsible for

| C | Design question | Examples of decisions |
|---|---|---|
| Character | What can the player act through, and what happens when that thing acts? | Collision shape, speed, acceleration, turning, jumps, attacks, interaction reach, stamina, animation commitments. |
| Camera | What visual information is available to the player, and from what perspective? | View angle, projection, position, field of view, framing, look direction, occlusion handling, transitions. |
| Controls | How does the player express an intention, and how does the game interpret it? | Bindings, reference frames, input response curves, timing, action priority, context, remapping and assistance. |

Character doesn't mean just the person in the story or the character model. It's the playable representation and its capabilities. In a racing game it may be a vehicle. In a strategy game it may be a collection of units and a selection system. Some games have no avatar or moving camera. They still need clear controls and a readable presentation, but don't force the same three-part architecture onto every genre.

## The player experiences the intersection

The player's intended action passes through the controls into the character's behavior. The camera makes the available information and resulting motion visible. The player interprets that information and adjusts their next input. Audio, haptics and other feedback also contribute to that loop.

Consider a third-person character moving around a corner.

| What happens | What may be responsible |
|---|---|
| The character turns late after the stick moves. | Character acceleration or turn rate, input filtering, animation restrictions. |
| The character moves in an unexpected direction. | The movement basis changed as the camera turned, or control priority switched. |
| The character catches on the doorway. | Collision width, swept motion, approach angle, doorway geometry. |
| The character disappears behind the wall. | Camera collision, view target, occlusion policy or level composition. |
| The player releases the stick but keeps moving. | Braking, momentum, delayed interpretation or a retained input. |

Don't diagnose a control problem from the symptom alone. Instrument the requested direction, resolved movement, current state and camera orientation. Then compare those values to what the player says they expected.

### An example of one change affecting all three

Say we increase the character's top running speed from 4 m/s to 6 m/s. If braking acceleration stays at 10 m/s², the ideal stopping distance increases from 0.8 m to 1.8 m. The physics assumptions here are a straight, level path with constant braking and no other effects.

The extra speed changes how much space the player needs to stop. It also changes how much advance information the player needs from the camera and when jump input must arrive. If we leave the camera follow lag, corridor lengths and obstacle spacing alone, players could start overshooting turns and missing jumps.

The designer could change braking behavior, widen the view, adjust look-ahead or change level geometry. Earlier visibility can support an earlier stop request, but cannot shorten the distance traveled after an identical request. Each choice has a different effect on the experience. Agree what the extra speed is meant to achieve before trying every possible fix.

The interaction loop keeps all three Cs connected. The camera is one source of feedback, alongside sound, haptics and other cues.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    P["Player intention"] --> I["Controls:<br/>interpret input"]
    I --> C["Character:<br/>resolve action"]
    C --> W["World and<br/>character state"]
    W --> V["Camera:<br/>frame the action"]
    V -.->|"Camera-relative"| I
    W --> F["Other feedback"]
    V --> J["Player<br/>interpretation"]
    F --> J
    J --> P
```

### Diagnose the gap between a request and a result

Use a simple door approach as a shared example. The player sees a handle, presses interact and expects the character to open the door. Four different failures can produce the same apparent outcome: the view hides the handle, the input maps to a different action, the character cannot reach the interaction volume or the door rejects an otherwise valid request.

The three Cs explain much of the interaction but not every world rule. Don't automatically assign an interaction failure to the controller if the door is locked. Capture what the player could perceive, what request was generated, what action was accepted and what result was committed.

| Observation | Evidence to collect |
|---|---|
| No handle visible | Camera pose and obstruction |
| Wrong request | Active input context and mapped action |
| Action out of range | Character position and eligibility |
| Locked door | World state and rejection reason |

This distinction helps a lead assign the work to the right discipline. It also prevents a team from tuning camera distance, input sensitivity and interaction radius simultaneously just to make a single door work. Establish the expected behavior first, then identify the part of the contract that failed.

## Establish a 3Cs baseline early

Make a rough playable build that contains the basic character, camera and control mapping. It doesn't need final art, but the collision, view and response need to be representative enough to answer your questions. A character that plays well only in an empty space hasn't been tested against the game you're making.

Create a small metrics gym containing:

- A straight run, stop and reversal test.
- A narrow passage, a corner and an enclosed room.
- A slope, a step, a low ceiling and a ledge if the game uses those.
- A gap and landing target at several approach speeds.
- Interaction and action interruption cases.
- Camera obstruction, changes in direction and any camera mode transitions.
- Supported input methods and relevant accessibility settings.

Use [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] for the geometry and [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement tuning]] for the test process.

Agree on the following before content production depends on the baseline.

| Contract area | What the team needs to know |
|---|---|
| Character | Actions and states, authority over position and rotation, metrics, restrictions and recovery. |
| Camera | Supported views, camera target, framing, player input authority, collision and fallback rules. |
| Controls | Input actions and contexts, reference frame, priorities, buffering, sensitivity and alternatives. |
| Shared constraints | Unit conventions, timing, supported devices, level dimensions and behavior at transitions. |
| Evidence | Build, test cases, unresolved questions and the decisions still open. |

The baseline is a reference for the team, not a rule against improving gameplay. If the character's jump changes, check the ledges and gap widths already authored. If movement switches from world-relative to camera-relative, test camera cuts, lock-on and input remapping. Use [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs specifications]] to track these dependencies.

## What happens when the activity changes?

Moving, aiming, climbing and interacting may each give different rules authority over character motion, camera framing and input. Use [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes\|3Cs interaction modes]] to specify the handoff, including what happens to held inputs, camera constraints and interrupted actions.

## Who owns the 3Cs?

Typically gameplay design owns the player-facing intent. Technical designers and engineers implement and expose the underlying behavior, animation establishes readable and convincing motion, level designers work against agreed metrics, and UX and accessibility specialists help verify how players use it. Camera design might be a dedicated role or part of gameplay design. Actual ownership varies.

What's important is that a change to one C has a clear route to the people whose work relies on it. A level designer shouldn't have to invent a second movement controller just to make one jump work. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] helps establish shared rules without eliminating intentional exceptions.

## Study the Cs in more detail

Start with [[Game Design/Camera Movement and Traversal Design/Character Design for Play\|Character Design for Play]], [[Game Design/Camera Movement and Traversal Design/Camera Design Fundamentals\|Camera Design Fundamentals]] and [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Control Design for Play]]. Then work through [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]] to compare a character change, a camera change and an input interpretation change against the same test conditions.

## Read game feel as a combined result

If the character changes direction immediately but the camera takes a long time to follow, the player may perceive the controller as delayed. If the controls select an intended target but animation contacts another, the player loses trust in the rule. Testing a single C in isolation is useful for diagnosis, not final approval.

Use [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]] as the diagnostic starting point. [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] connects the character's authored performance to legal motion and action timing. [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|Vehicle Handling and Game Feel]] applies the same 3Cs reasoning to vehicles, where travel direction and facing often diverge. Keep a shared test scene across disciplines rather than relying on separate approval clips.

## Follow the player's intent through the whole stack

A player tries to duck behind a crate. The controller registers the button, the rules accept the crouch and the capsule shrinks. The camera moves down a fraction of a second later. If the animation continues to show the character standing, that player may believe the input failed and press it again. Checking only the movement component misses the problem.

Draw a timeline with the actual input event at one end and the first usable feedback at the other. At 60 Hz, a simulation update is about 16.7 ms. A delay of four such updates is about 66.7 ms, before any display or device latency not included in that measurement. Don't confuse the duration of the entire animation with the time before the player can see the action begin.

| What to capture | Why |
|---|---|
| Raw input and interpreted action | Distinguish lost input from a rejected action. |
| State, velocity and collision | Find when the world actually changes. |
| Camera target and solved pose | Check that visual motion follows the correct subject. |
| Rendered motion, sound and other cues | Find when the action becomes recognizable. |
| Next legal action | Check the player's ability to correct an error. |

This is a diagnostic capture, not a universal response-time target. An intentional wind-up can be a great mechanic when the player knows their action was accepted and understands the commitment. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|animation and gameplay integration]] and [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|game feel]].

## A different camera doesn't necessarily mean a different character

First-person, third-person and [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|second-person perspectives]] can all show the same controllable character with the same movement rules. But they don't give the player the same information. A successful character-relative turn in a first-person view might look like a reversal when the perspective switches to another character standing opposite them.

For any view change, identify the subject that receives input, the source of the view, the subject being framed, and the reference frame in which a directional input is interpreted. They can be three separate things. Don't silently tie input interpretation to the active rendering camera if the game supports a cut, remote view or independent observer.

## Compare a change to speed against a shared level metric

Suppose a corridor provides 1.2 m of usable stopping space when braking begins. This budget excludes body clearance and any prior decision or controller response delay. Use the earlier ideal braking model on level ground.

| Character speed | Braking distance | Margin in 1.2 m |
|---:|---:|---:|
| 4 m/s | 0.8 m | 0.4 m |
| 6 m/s | 1.8 m | -0.6 m |

At 6 m/s, the character can't stop within that space even if braking begins immediately. To stop in 1.2 m under constant braking, the magnitude must be at least 15 m/s². That addresses the motion constraint but not whether the player can see the edge or recognize when to brake.

If a designer wants to preserve the 10 m/s² braking behavior instead, the layout needs more space or the player needs information earlier. Test the three Cs together before changing the level metrics for every corridor. This example excludes input latency, slopes and collision tolerances. See [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration|kinematics]].

## Approve the interaction, not three components

Use a short sequence of actual play as an approval gate. For an exploration controller, have the player sprint toward a doorway, turn sharply, stop near an edge, interact with a target and recover after an interrupted action. Run the same sequence with camera assistance off, where supported, and with the primary alternative input method.

Record failures by activity rather than assigning them to a department on first sight. If the turn fails, compare the request vector, actual movement and camera orientation. Once the failure is isolated, identify the owner of the affected contract and consult the owners of its dependencies. Some failures require a coordinated change rather than a single department's fix. Keep the reproducible case with the [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|specification]].

## Further reading

- Scott Rogers, [*Level Up! The Guide to Great Video Game Design*](https://www.wiley.com/en-us/shop/general-end-user-computing/level-up%21-the-guide-to-great-video-game-design-3rd-edition-p-9781394298761), third edition, Levels 5 through 7.
- Richard Lemarchand, [*A Playful Production Process: For Game Designers (and Everyone)*](https://mitpress.mit.edu/9780262045513/a-playful-production-process/) (2021), Chapter 10.
- Steve Swink, [*Game Feel: A Game Designer's Guide to Virtual Sensation*](https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282).

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

At the scale of a world, [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|landmark visibility]] and [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts\|traversal connections]] need to be checked against the same 3Cs baseline.

[[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|Reference frames]] make camera-relative and character-relative input easier to specify. [[Game Design/Mathematics for Game Designers/Transforms Matrices and Rotations\|Transforms]] describe the relationships between those spaces.
