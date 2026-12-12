---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/climbing-mantling-and-vaulting/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on crossing obstacles with explicit movement contracts.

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

A valid handhold doesn't guarantee a valid mantle destination. Check clearance for the whole motion and final collision shape. If an object moves or disappears during the action, define what happens. A captured target identity does not guarantee that its current transform, support or clearance is still valid.

## Communicate eligibility

Choose a readable visual language for climbable surfaces. If every identical-looking railing can be vaulted except one, make the difference apparent or change the rule. A prompt can provide extra information, but repeated failure is a poor way to teach boundaries.

If a game has contextual traversal on the jump button, define which action wins when a jump, mantle and vault are all eligible. A useful system may pick the most relevant action from input direction and geometry, but the criteria need to stay predictable. See [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|traversal affordances]].

### Keep eligibility valid during the action

A moving platform may be a valid mantle destination when the player requests the action but become obstructed before the body arrives. Decide which conditions are checked at acceptance and which must remain true until completion. For example, a destination may move within an allowed range while the path and final standing volume remain clear.

Use three variants of the same fixture. The first destination stays valid. The second moves but remains reachable under the agreed motion policy. The third moves behind an obstruction. Only the first two may complete under this example's rule, and the second requires a legal updated path rather than a teleport. If neither completion nor return to the starting pose is legal, use a separate recovery policy.

Don't use a completion animation as evidence that the destination remained valid. Capture the selected target, its transform at acceptance, actual body position, updated clearance result and chosen recovery. If the action cannot complete, give the player a readable reason and restore a legal state. Work with animation and engineering to determine which adjustments are safe during the authored motion.

## Test transitions

Build fixtures just below, at and above each supported obstacle height. Try angled approaches and partial analog input, movement away from a ledge, interruption by combat, cue timing and a blocked landing area. Test camera framing while the character changes posture and height. When the action completes, the player should understand whether normal movement is available again.

Use [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|locomotion states]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] to make the rules testable.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

## Choose a candidate before committing

A player runs toward two nearby ledges at different heights. Both overlap the traversal detection volume. Which one wins? If the selection changes every update, the animation may start toward one ledge but the game may resolve the other.

Separate discovery, eligibility and selection. Discovery finds possible candidates. Eligibility checks whether the character can perform the action. Selection ranks legal candidates using rules such as intended direction, distance, height and facing. Define how equivalent candidates are resolved so an unchanged situation does not produce arbitrary target switching. Once accepted, the action should retain its target until a defined invalidation or retargeting event.

```mermaid
flowchart TD
    A["Find candidate ledges"] --> B["Check reach and approach"]
    B --> C["Check path and exit"]
    C --> G{"Any legal<br/>candidates?"}
    G -->|No| H["Reject request"]
    G -->|Yes| D["Select legal target"]
    D --> E["Commit traversal"]
    E --> F["Recheck or recover"]
```

Test the destination as well as the path. A mantle can be legal to reach but impossible to finish because an overhang prevents standing or an actor occupies the landing. Decide whether a crouched finish is supported, or require standing clearance before accepting the input.

With a moving ledge, determine whether the target position remains fixed in world space or follows the obstacle. Check animation contact, body clearance and camera framing throughout the motion. Don't promise every height just because the animation can stretch to reach it. Use [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|animation integration]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|metrics]] to define the validated envelope.

## Test eligibility before selection

Suppose your mantle prototype accepts ledges between 0.6 and 1.4 m above the character's feet, inclusive, and requires 1.8 m of standing clearance at the destination. Both a clear swept path and a valid approach are mandatory. These are example measurements, not universal character metrics.

| Candidate | Height | Clearance | Path clear |
|---|---:|---:|---|
| A | 1.4 m | 1.8 m | Yes |
| B | 1.2 m | 1.7 m | Yes |
| C | 0.59 m | 2.0 m | Yes |
| D | 1.0 m | 2.0 m | No |

Assume all candidates pass approach requirements. Only A is eligible. A ranking rule that prefers the closest candidate must not select an illegal one before evaluating those conditions. Test just below and above each threshold as well as the exact boundary.

Now suppose A becomes blocked after the action starts. The game must decide whether to stop at the last legal position, return to a still-valid hanging pose or enter an explicitly defined recovery. Don't teleport to B as an accidental side effect of rerunning the ranking algorithm. Retargeting during traversal needs its own allowed conditions and readable motion.

Keep the fixture for future collision and animation revisions. When a character changes size, rerun these cases and the [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions|movement transition]] and camera tests before changing the approved ledge range.
