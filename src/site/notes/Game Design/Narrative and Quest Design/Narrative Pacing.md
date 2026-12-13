---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/narrative-pacing/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to the order and timing of story information.

A player can miss the best-written line in your game because they're busy trying not to die. That's a pacing problem, not necessarily a writing problem. [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|Authored moments in procedural experiences]] examines how variable surrounding content can interfere with a deliberately paced scene.

Narrative pacing is how the game distributes story developments, information, decisions and emotional changes over time. Unlike film, you don't have full control over how long a player spends in a scene. The challenge is to create conditions under which important moments can land.

## Pace information around activity

| Player activity | What to consider |
|---|---|
| Intense combat | Short, actionable information with an appropriate delivery priority. |
| Traversal | Optional conversation or environmental details that tolerate interruptions. |
| Investigation | Time to compare clues and form an interpretation. |
| A consequential choice | A chance to understand alternatives and their immediate stakes. |
| Recovery | Room to notice consequences, reflect or prepare. |

This isn't a prescription for placing dialogue only in safe areas. A shouted warning in combat can create tension precisely because it interrupts the action. Decide what the player must understand before their next decision.

[[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Encounter pacing]] offers tools for arranging changes in intensity. Story tension and mechanical intensity aren't the same thing. Walking into an empty room after learning that someone has vanished can carry more tension than a fight.

## Use a dramatic arc when it serves the game

A familiar dramatic structure builds from an introduction through rising tension to a climax, then gives the audience time to see the aftermath. Jiuzhen Deng's [*The Application of Dramatic Structure in Digital Game Design and Its Impact on Player Emotions*](https://lnep.ewapub.com/article/view/17519) (2024) discusses how this structure can inform game design through theoretical discussion and game examples.

Treat the arc as a planning tool, not a proven recipe for how every player will feel. A sandbox, repeated match or branching quest may have several peaks or long periods of self-directed activity. Plan the experience around what the player is actually doing.

## Decide which information can wait

Separate a required fact from optional context. A required fact needs to reach the player before an action depends on it. Optional context can enrich interpretation without blocking progress.

In [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]], the radio has one remaining transmission. The player needs to know that before choosing a recipient. The maintenance manifest provides optional context about the settlement, and the engineer explains what a fault report would enable.

Don't deliver the resource constraint for the first time after the player presses Send. Don't force a long explanation every time they open the radio.

### Budget required information against the next decision

A fictional station approach takes twelve seconds at ordinary walking speed. The engineer's explanation lasts nine seconds, including a required fact delivered in its final two seconds. A player using a faster movement mode reaches the radio after six seconds. The same delivery now overlaps the decision it was meant to prepare.

| Arrival condition | Time available | Explanation finished? |
|---|---:|---|
| Ordinary approach | 12 s | Yes |
| Fast approach | 6 s | No |
| Player stops to inspect equipment | Variable | Depends on interruption policy |

The required fact is not necessarily the entire explanation. Identify the smallest piece of information the player needs to act, and ensure that it is available at the radio even if the optional background was interrupted. A concise prompt, persistent record or short reminder could support that requirement.

Do not simply pause the player every time a line begins. If movement is part of the intended experience, forced listening may undermine the activity. Conversely, an authored conversation can deliberately require attention when the scene's purpose warrants it.

Test the fast approach, a return after leaving the area, and a player who skips the supported presentation. Verify that the required information remains available without replaying every optional line. Then evaluate the experience separately: a correct information handoff does not establish that the scene has the intended dramatic rhythm.

## Handle the player's timing

If the player runs ahead of a conversation, decides to explore, saves the game or returns after a break, how do they recover the current situation? An objective log, a short reminder or a persistent environmental cue may be more useful than replaying the entire scene.

A triggered conversation needs clear rules for interruption, resumption and cancellation. Required information needs another delivery route if the original one is no longer available. Work with [[Game Design/Narrative and Quest Design/Dialogue Design\|dialogue design]] and [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest state]] to define those rules.

## Test a sequence

Write five beats for a short mission. Mark what the player is doing and what each beat asks them to understand or feel. Estimate the range of time between beats rather than one ideal duration. Prototype the sequence at both fast and slow play speeds. Look for information that arrives too early, too late or during another demand for attention.

## Build a delivery priority rather than a fixed timeline

Imagine a character is explaining a station fault while the player approaches a door. When the door opens, something blocks the route. If the game continues the explanation over the new warning, both lines may become difficult to understand.

| Information | Example policy |
|---|---|
| Immediate hazard | Interrupt optional speech and signal the danger. |
| Required next-task instruction | Deliver in a usable window, keep a persistent reminder. |
| Character commentary | Pause, resume or replace if the context is still relevant. |
| Optional background | May be deferred or skipped. |

If the interrupted line is no longer relevant, don't play it simply because it was in the queue. A character warning that a door is locked shouldn't continue after the player opens it.

Support the player who arrives early, late or while busy. A trigger based on arrival and current state often works better than a timer that assumes a particular movement speed. If a story beat requires the player to see an event, coordinate with [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|camera framing]] and [[Game Design/Combat Design/Combat Encounter Pacing\|combat pacing]].

> [!TIP] Leave room for the player
> Put the information needed for an irreversible choice before the choice, not during its consequence. Let optional context remain optional.

In a greybox, record when the player becomes eligible to hear the line, when it actually plays and when they first act on it. That shows whether the delivery problem is timing, competing activity or comprehension.

## Further reading

- Henry Jenkins, *Game Design as Narrative Architecture* (2004; [MIT OpenCourseWare reading citation](https://ocw.mit.edu/courses/cms-300-introduction-to-videogame-studies-fall-2011/pages/readings/)).
- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).
- Jiuzhen Deng, [*The Application of Dramatic Structure in Digital Game Design and Its Impact on Player Emotions*](https://lnep.ewapub.com/article/view/17519) (2024).

## Check whether interrupted information is still useful when it resumes

An engineer begins describing a route through a maintenance hatch. The route instruction takes six seconds. At the second second, a hazard warning interrupts it for four seconds. Assume the original instruction has not yet delivered its required location fact.

There are two possible world conditions when the warning ends: the hatch remains usable, or the hazard has blocked it. The player can resume listening or approach the route during the interruption.

| Hatch state after warning | Original route instruction | Required next information |
|---|---|---|
| Usable | Still applicable | Hatch location and access |
| Blocked | Obsolete | Blockage and current alternative |

Resuming the original instruction saves recording and playback work only when its content remains applicable. If the hatch is now blocked, finishing the old line may direct the player into an unavailable route. Reevaluate the instruction before resuming it.

For the usable case, resuming the remaining four seconds completes the original instruction at ten seconds after it began. Restarting all six completes it at twelve seconds. If the player reaches the decision at eight seconds, neither policy guarantees that the information arrives in time. Provide a concise, current instruction at the decision point instead of relying solely on the queue.

These timings assume one interruption and no other delays. They illustrate availability of information, not emotional pacing or actual audio performance.

Test interruption, changed relevance, fast arrival and replay separately. Coordinate with audio and UI on the delivery policy, while design specifies the information needed for the next action. See [[Game Design/Narrative and Quest Design/Dialogue Design|interruption contracts]] and [[Game Design/Combat Design/Combat Encounter Pacing|competing activity and pacing]].
