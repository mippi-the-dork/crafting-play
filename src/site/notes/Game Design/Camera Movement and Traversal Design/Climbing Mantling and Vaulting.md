---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/climbing-mantling-and-vaulting/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on crossing obstacles with explicit movement contracts.

A ledge grab that works nine times out of ten can make every ledge feel unreliable. The player doesn't know whether they mistimed the input, approached at the wrong angle or encountered an object the game doesn't allow them to climb.

Define what makes the action valid and how the player can predict it.

## Distinguish the verbs

A climb changes position using a surface or route, often with ongoing input. A mantle moves the character from below an edge onto the top of a surface. A vault crosses an obstacle, often continuing forward. Terminology varies between games, so name the behaviors in your own contract.

| Requirement | Questions |
|---|---|
| Approach | Valid distance, angle, speed and direction? |
| Candidate selection | Which of several ledges or obstacles is chosen? |
| Start pose | Is alignment automatic, manual or constrained? |
| Travel | Who drives motion and what blocks it? |
| Destination | Is there sufficient room for the intended stance? |
| Exit | Can the player cancel, drop, reverse or be interrupted? |

A valid handhold doesn't guarantee a valid mantle destination. Check clearance for the whole motion and final collision shape. If an object moves or disappears during the action, define what happens.

## Communicate eligibility

Choose a readable visual language for climbable surfaces. If every identical-looking railing can be vaulted except one, make the difference apparent or change the rule. A prompt can provide extra information, but repeated failure is a poor way to teach boundaries.

If a game has contextual traversal on the jump button, define which action wins when a jump, mantle and vault are all eligible. A useful system may pick the most relevant action from input direction and geometry, but the criteria need to stay predictable. See [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|traversal affordances]].

## Test transitions

Build fixtures just below, at and above each supported obstacle height. Try angled approaches and partial analog input, movement away from a ledge, interruption by combat, cue timing and a blocked landing area. Test camera framing while the character changes posture and height. When the action completes, the player should understand whether normal movement is available again.

Use [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|locomotion states]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] to make the rules testable.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].
