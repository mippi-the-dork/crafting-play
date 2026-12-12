---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/second-person-camera-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on games that separate the controlled character from the subject supplying the player's view.

A character you control runs across a room. You see them through the eyes of a guard on the other side. When the guard turns to follow a sound, your view moves with the guard even though you still control your original character.

That's the kind of relationship we're referring to here as second-person perspective. It isn't a universally standardized camera category. It's a useful way of describing a view of your playable subject from somebody else's embodied viewpoint.

## Identify who sees and who acts

| Perspective | You control | You see from |
|---|---|---|
| [[Game Design/Camera Movement and Traversal Design/First-Person Camera Design\|First-person]] | Character A | Character A |
| Second-person | Character A | Observer B |
| [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|Third-person]] | Character A | External camera |

A camera looking at the front of your character is still third-person if the camera is an independent external rig. If you take control of the guard and see through their eyes, that's first-person play as the guard. Second-person narration, where a story addresses you as "you," is another concept entirely.

A recognizable example to study is the mission *The Target* in Ubisoft Reflections' *Driver: San Francisco* (2011), where the player's car is viewed from the pursuing vehicle. Look at how the relationship between the two vehicles changes what the player can see and how they judge the road. The term second-person is an interpretation of that arrangement, not a claim that the developers classified the game under that label. Brendan Keogh discusses this split between the viewed body and the controlled body in [*A Sum of Parts: Watching You Play*](https://gameranx.com/features/id/7972/article/a-sum-of-parts-watching-you-play/) (2012), a firsthand critical account of the sequence, not developer documentation.

## Why make the split?

Use the arrangement when the observer's knowledge, movement or position matters to play. It can be useful for pursuit, stealth, asymmetric perception, remote coordination or a short shift in which the player sees how someone else experiences their actions.

Imagine a rescue robot moving through a warehouse. A stationary worker watches from a doorway. The player has no direct view from the robot and controls it through the worker's view. The worker must move to see around a crate. Their limited sightline becomes a rule that shapes the route, not a cinematic effect.

Decide whether losing view of the robot is a challenge or a defect. If the player has to guide the robot into a blind area, give them some way to estimate its motion or observe a consequence. An observer that turns away unpredictably during a precision platforming challenge may make the task arbitrary rather than interesting.

```mermaid
flowchart TD
    P["Player input"] --> A["Controlled subject A"]
    A --> W["World state"]
    W --> B["Observer B perceives world"]
    B --> V["Player sees B's view"]
    V --> P
```

## Choose a control reference frame

The awkward bit is directional input. When observer B faces character A, a forward input based on B's view can request a different world direction from one based on A's facing. Which direction leads toward the intended destination depends on the geometry.

Suppose A faces north and B faces south toward A. A forward input based on A's heading requests north. A forward input based on B's heading requests south. This doesn't mean one policy is always right. Choose based on how you teach the player to interpret movement.

| Mapping | Advantage | Risk |
|---|---|---|
| Character-relative | Stable steering as the observer moves. | Screen direction can appear reversed. |
| World-relative | Stable directions tied to the environment. | Requires landmarks or another orientation cue. |
| Observer-relative | Aligns with what the player currently sees. | Observer turns can redirect held inputs. |
| Target-based | Player selects a destination rather than steering directly. | Less immediate control, depends on selection and path rules. |

See [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|control design]] and [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|reference frames]]. If B turns while the player holds a direction, decide whether the held request remains in its old world direction, changes continuously, or is replaced only when input returns to neutral. Check the rule with actual movement and collision rather than only a mathematical vector.

## Design the observer as part of the mechanic

The view source is now a separate actor with its own position, orientation and possibly intentional behavior. The subject the observer is looking at is a separate concern. It can be stationary, scripted, AI-driven or controlled by another player. Its line of sight and movement need defined constraints.

- What happens if A moves behind B or out of the field of view?
- Can B pan to follow A, and can the player influence this?
- Does B have a reason to turn away, and how is that signaled?
- What happens if B becomes unavailable, is interrupted or changes elevation?
- Can the mode expose information that the controlled character couldn't normally perceive?

In multiplayer, consider information permissions before rendering another character's view. An alternate camera must not gain access to hidden information by accident. Work through [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|occlusion]] and [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|camera authority]] with the same care as the movement rules.

### Decide what the player can infer when sight is lost

In the warehouse example, imagine the robot moving at 2 m/s along a marked straight lane. The worker loses sight of it behind a pillar for 1.5 s. If movement continues at that speed, with no collision or steering change, the robot travels 3 m while hidden. If it may stop against an obstacle, that estimate is no longer proof of its position.

Compare three policies for the same activity. The robot could stop when sight is lost, continue responding to input with a permitted nonvisual cue, or allow blind movement without a position cue. The first restricts the route, the second preserves more control while communicating some state, and the third asks the player to reason with uncertainty.

Choose which policy belongs to the intended challenge. Test whether players know they still control the robot and whether a lost view is interpreted as a deliberate rule or as a camera failure. If observer loss is reversible, define how the view is recovered without revealing information the player isn't meant to possess.

## Prototype the smallest useful case

Greybox a room with two pillars, a door, a movable robot and a separate observer. Use the same robot controller across three versions. First-person looks through the robot. Third-person observes it from an external rig. Second-person looks from the worker's eyes.

Ask the player to guide the robot to the door, stop it near a pillar and reverse direction. Repeat after the worker turns 90 degrees, after the robot crosses the worker's position and after a pillar hides the robot. Give the worker a moving version only after the stationary case is understood.

Capture requested direction, robot velocity, observer heading, visibility and the first corrective input after each view change. Ask what the player believed they were controlling. If they believe the worker is their avatar, the mode has a communication problem before it has a steering problem.

Keep the option to use a stable external view or another accessible alternative where the mechanic permits it. Unexpected observer motion can be uncomfortable, so test the presentation with [[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|motion settings]] and don't require people to continue if they feel unwell.

For a related paper exercise, try the observer-basis variant of [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]]. Use [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes\|3Cs interaction modes]] to plan entry, exit and restoring control when the observer is lost.

## Test a turn without changing character facing

Use north as the positive y-axis and east as the positive x-axis. The observer begins looking north, then turns clockwise through 90 degrees while the player holds full forward. A character-relative controller keeps the original character facing north. An observer-relative controller changes its requested world direction as the observer turns.

| Observer heading | Character-relative forward | Observer-relative forward |
|---:|---|---|
| 0 degrees | North | North |
| 45 degrees | North | Northeast |
| 90 degrees | North | East |

At 4 m/s, the observer-relative request at 45 degrees has two components of about 2.83 m/s. Total requested speed is still 4 m/s. The actual motion depends on the controller's acceleration and collisions.

A third possible mapping locks the world direction when the player first presses forward and updates it only after neutral input. Test release and renewed input as separate events rather than assuming the camera cut resets every input.

If the observer disappears, define the replacement view, the controlled subject and the input basis together. Treat observer identity and controlled-subject identity as separate state; replacing the observer must not implicitly transfer possession. If it is impossible to offer a useful view without revealing hidden information, give the player a defined way to stop or exit the activity. Use [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production|3Cs specifications]] to document that contract.
