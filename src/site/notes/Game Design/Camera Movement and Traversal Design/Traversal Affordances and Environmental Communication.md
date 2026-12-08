---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/traversal-affordances-and-environmental-communication/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on helping players predict how surfaces and routes can be used.

When a player sees a waist-high wall, they may expect to climb over it. The wall's appearance suggests an action. If the game refuses every attempt without explaining why, the player learns to probe the environment rather than trust what it communicates.

An affordance is an available action in the relationship between the player and an object. A signifier is a cue that helps the player recognize the action. A ledge shape can provide a clue that it's reachable, but the actual character capabilities determine whether that ledge supports a mantle.

## Establish a visual and mechanical grammar

| Cue | Possible meaning | What needs to agree |
|---|---|---|
| Aligned handholds | Climbing route. | Grip spacing and movement reach. |
| Clear top surface | Potential mantle destination. | Collision and stance clearance. |
| Worn edge or texture | Frequently used route. | Availability of the intended movement. |
| Marked anchor | Grapple target. | Range, angle, visibility and selection rules. |
| Distinct barrier | Unavailable route or requirement. | Actual gate behavior and feedback. |

You don't need colored paint on every usable surface. Use consistent silhouettes, materials, geometry, animation, audio or prompts that fit the game. Avoid relying solely on color to distinguish a usable route from an unusable one.

## Teach the grammar in the level

Introduce a traversal verb in a safe space. Give the player a clear example of what works, then vary the situation enough that they can recognize the underlying rule. If the next level introduces a new surface that looks like the old one but behaves differently, communicate the change.

When the character gains a new ability, previously blocked surfaces may become usable. Consider how the player knows that they're seeing a new opportunity rather than discovering the old rule was inconsistent.

Camera placement matters. A ledge that is readable from a fixed angle may be hard to see while approaching at full speed. Use [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|camera framing]] and [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|teaching through level design]] to establish an appropriate view before the action.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] and [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|consistent world logic]] explain why recurring interactions need dependable rules. Deliberate exceptions can work, but they need to be discoverable.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

## Test what players predict before they try

Build six surfaces with different combinations of visual cues and actual eligibility. Include two easy examples, a borderline ledge, a blocked landing, a decorative surface and a newly unlocked route. Ask a player to point to where they think they can go before they move.

| Prediction | Actual rule | What to investigate |
|---|---|---|
| Usable | Usable | Did they understand the cue or guess? |
| Usable | Blocked | False promise, unclear restriction or wrong feedback. |
| Blocked | Usable | Missed opportunity or unreadable cue. |
| Blocked | Blocked | Intended restriction, unless the cue was accidental. |

Use actual attempts afterward. A player may correctly identify a climbable ledge but still fail because the camera hides the approach angle. That isn't necessarily a signifier problem.

Make a shared rule sheet for art and level design. A rough stone material might indicate climbable rock only when paired with suitable geometry. If the intended rule is that all rocks of that material are climbable, dressing a blocked route with it creates an exception players must memorize. Change the art or communicate the restriction.

The distinction between possible actions and their perceptible cues is explored in Don Norman's [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/). Apply it alongside the [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement envelope]] rather than treating a painted mark as eligibility itself.
