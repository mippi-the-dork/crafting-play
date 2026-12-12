---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/playtesting-and-iterating-on-levels/","dg-note-properties":{}}
---

> **Status: Polished.** A practical introduction to evaluating and improving playable levels.

The level designer knows the way through the level. They know which ledges are climbable, where enemies appear and which doors don't open. That knowledge makes them a poor substitute for a player encountering the level for the first time. The [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|playtesting section]] expands the methods for observation, participant choice, experimental comparisons and evidence interpretation. [[Game Design/Combat Design/Combat Playtesting\|Combat playtesting]] explores how to distinguish a failure to read a threat from execution or collision problems. The same issue arises when the designer already knows a puzzle solution. See [[Game Design/Puzzle Design/Puzzle Playtesting\|puzzle playtesting]].

You still need to play your own levels. You also need to watch other people play them.

## Choose the question

| Question | Useful observation |
|---|---|
| Can the player navigate? | Route choices, wrong turns, hesitation, map use |
| Can they traverse the space? | Failed jumps, collisions, recovery attempts, camera obstruction |
| Can they understand the encounter? | What they look at, when they react and which tools they use |
| Do routes present distinct decisions? | Route selection and reasoning within different resource states |
| Does the sequence support the intended pace? | Activity changes, delays, downtime and repeated attempts |
| Is the level reliable? | Completion, reset behavior, bypasses and broken objective states |

Don't turn every observation into a problem. Taking a detour can be successful exploration. Standing still can be thoughtful planning. Record what the player was trying to do before deciding that the time was wasted.

## Test with a consistent starting condition

Record the build, starting location, available abilities, resources, difficulty and any relevant game state. A tester who knows the objective from a prior run isn't equivalent to a first-time player. Keep both observations, but label them.

Avoid coaching when evaluating communication. If someone asks which door opens, note the question. If they become permanently stuck, offer help and record when you did. You can still learn about later encounters after the intervention.

Ask players to describe what they thought happened after the run. Avoid leading questions such as, "Was that door confusing?" Ask what they were trying to achieve and which information they used.

## Diagnose, then change

A player repeatedly misses a jump. Here are several possible causes.

| Observation | Hypothesis | Test |
|---|---|---|
| Jump starts late | Input or motion timing | Test the controller in the metrics gym |
| Player stops short | Gap exceeds reliable movement envelope | Measure takeoff and landing positions |
| Player aims for wrong ledge | Destination is poorly communicated | Adjust sightline or cue without changing geometry |
| Camera clips on approach | Space conflicts with camera | Test wall placement and camera settings |
| Same jump works elsewhere | Context changes approach speed or pressure | Reproduce conditions in a representative test room |

Changing jump height might fix one failed jump and create problems in fifty other rooms. Use [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|tuning]] to understand the dependencies.

## Keep useful evidence

Record the location, game state, observable behavior, interpretation and next test separately. A heatmap can show where players spend time, but not why. Repeated deaths in one location can indicate a readability problem, an intended challenge or a bad checkpoint. Review the footage and ask players about their decisions.

Include accessibility in the test plan. Check important choices with supported options, different inputs and reduced visual or sound cues. Test failure recovery and unusual approach directions. Automated tests can help detect broken path or state dependencies, but they won't determine whether an encounter feels good.

## Test an approach, a return trip and a recovery

A first-time player reaches the junction in Relay Annex. They take the hall, return to the junction and then decide to take the yard. Their second arrival isn't equivalent to their first. They have more knowledge and fewer resources.

Use three separately reset fixtures. In each case record the incoming route, remaining resources and whether the player already knows the destination.

| Fixture | What to check |
|---|---|
| Entry to junction | First discovery of both routes and costs |
| Hall to junction | Reorientation and current resource information |
| Rejected travel | Correct explanation of the cost and what remains possible |

The second fixture can be reproduced in the paper model by moving E to J, J to H and H back to J. Five time units and five energy remain. The yard route from J requires five time and four energy including relay activation and exit. It is still winnable, but there's no remaining time at completion. A test that resets the resource counters at the junction would miss that constraint.

If you want to study route discovery, use fresh players. If you want to study reorientation, let them build familiarity first. If you use both in the same session, record the sequence instead of treating the observations as independent participants.

Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] and the [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise|Relay Annex playtesting exercise]] for recording comparable evidence.

## Exercise: compare a revision

Test the [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] blockout with a new player. Record where they hesitate and which route they choose. Select one problem, make one identifiable change and test the new version under comparable conditions with a fresh player. Compare the observations without declaring that a small sample represents every player.

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check]] to record the decision and [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy]] to capture what the team learned.


## Record where a route choice becomes a route error

A designer observes that players frequently enter an optional storage room instead of approaching the objective. The route trace shows a detour, but the designer does not yet know whether the player intended to explore or believed the storage room was required.

Separate the observed route from the intended destination and the information available at the junction.

| Record | Example |
|---|---|
| Starting context | First approach to the junction |
| Observed path | Entered storage room |
| Player account | Expected to find the required relay |
| Information noticed | Saw the storage icon, missed the relay sign |
| Outcome | Returned after finding optional salvage |

The same movement sequence could be desirable exploration if the player knowingly chose to collect salvage. A heatmap or route count alone does not distinguish these cases.

Choose a follow-up that investigates the missing information. Move the relay cue into the playable camera's approach, or clarify the distinction between required and optional destinations while leaving the reward and geometry unchanged. Observe unfamiliar players to avoid confusing learned navigation with improved communication.

For return trips, record whether players recognize a destination from the opposite direction. A landmark that works from the entrance may be hidden behind a wall when the player returns.

Do not optimize every path toward the shortest completion time. Exploration and hesitation can be desirable when they reflect meaningful choices. See [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|diagnosis]] and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication|wayfinding]].

## Preserve the denominator when comparing route choices

Suppose a formative junction test includes eight unfamiliar players. Five notice the optional passage before commitment, and three of those five choose it. The remaining three do not notice it and take the main route.

| Observation | Count |
|---|---:|
| Participants reaching the junction | 8 |
| Recognize optional passage | 5 |
| Choose optional passage after recognizing it | 3 |
| Choose main route after recognizing both | 2 |
| Choose main route without noticing optional passage | 3 |

The optional passage is chosen by three of eight participants (37.5%). Among the five who noticed it, three of five (60%) choose it. These answer different questions. The first describes overall route use; the second describes selection among this observed group who recognized the option. Neither establishes a population preference from such a small sample.

If a revision makes the passage more visible, overall use may rise without changing its relative appeal. Record recognition and selection separately, together with the available resources and any assistance. Do not discard participants who missed a cue when evaluating whether the level communicates that cue.

Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication|wayfinding]] to select a follow-up test. Keep raw counts beside percentages so the team can interpret the evidence.

## Further reading

- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [playtesting chapter](https://book.leveldesignbook.com/process/blockout/playtesting).
- Don Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/donald-a-norman/the-design-of-everyday-things/9780465050659/), revised edition (2013).

If a player misses a jump or gets stuck at a corner, use [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement tuning and playtesting]] to separate geometry, camera and character behavior.

[[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|World validation]] distinguishes route and state checks from actual player travel and navigation.