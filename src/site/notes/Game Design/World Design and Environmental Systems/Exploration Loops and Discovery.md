---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/exploration-loops-and-discovery/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on giving curiosity a repeatable gameplay purpose.

A player notices a light on a distant hill. They leave the main road, climb to a small station, find out why the light is on and decide whether to follow a second signal. The discovery changes what they know and what they might do next.

Exploration works as a loop when new information creates new questions or choices.

## Design the sequence of discovery

| Stage | Design opportunity |
|---|---|
| Notice | An unusual sight, sound, rumor or map relationship. |
| Interpret | Understand what the opportunity might be. |
| Choose | Decide whether to investigate now or later. |
| Travel | Make the route itself meaningful where appropriate. |
| Discover | Find an activity, resource, story, view or new capability. |
| Reorient | Learn how the discovery connects to the wider world. |

Not every discovery needs loot. A shortcut, understanding of a hazard or knowledge about an NPC can be valuable because it changes later decisions.

If every unusual object contains a chest, the player may learn to treat exploration as a checklist. Vary the kinds of questions and outcomes without breaking the game's visual grammar. Sometimes the reward is understanding the place.

### Give a discovered rule a second use

A player finds an abandoned water gauge beside a closed passage. The gauge establishes that low water makes the passage usable. Later they find a different crossing with the same relationship between water level and access.

The first discovery teaches a rule. The second gives the player a chance to apply it without another explicit explanation. If the second passage uses a different water threshold, communicate the distinction rather than assuming a familiar gauge means the exact same result.

Set up three opportunities: an initial safe observation, a nearby application with a visible consequence, and a later application with a changed route choice. The player might skip the initial observation in an open region, so the later mandatory application must also provide enough information to learn the rule.

Measure discovery and transfer separately. A player can remember seeing a gauge without understanding which condition opens the passage. Ask them to predict the route state before attempting it. Then change the water level and observe whether they revise their choice.

A new icon, collectible or currency reward can acknowledge discovery, but it cannot substitute for a useful change in understanding. If learning the rule never changes a subsequent decision, reconsider whether the discovery has the role you intended. It may still have value as atmosphere or narrative, which is a different objective.

## Respect the return

Players may leave an investigation halfway through. Preserve discovery state appropriately and help them remember what mattered when they return. Avoid punishing a detour with uncommunicated quest failure unless that pressure is explicitly part of the experience.

Use [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]] to examine what players value, [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|landmarks]] for noticing opportunities, and [[Game Design/World Design and Environmental Systems/World Pacing and Travel\|world pacing]] for the time between discoveries.

## Give the player a reason to investigate before revealing the answer

From the square, the player sees an inactive signal on the ridge. A local notice mentions that the station once guided boats to the dock. The player has enough information to form a possible goal but doesn't yet know what they'll find.

```mermaid
flowchart TD
    A["Notice distant signal"] --> B["Choose whether to investigate"]
    B -->|Now| C["Reach ridge"]
    B -->|Later| D["Keep a reminder"]
    D --> B
    C --> E["Learn about return route"]
    E --> F["New travel decision"]
```

The reward can be the knowledge that a repaired bridge connects the ridge to the mill. The player may now prefer a different route without receiving currency or a new item.

Test two variations of the same greybox. In one, reveal an exact destination and reward on the map. In the other, show the initial cue and let the player discover the relationship. Don't change the travel cost or activity at the destination during this comparison.

Watch whether players notice the signal, correctly interpret it and choose to engage. Failure at each stage suggests a different problem. A player who notices and chooses not to investigate isn't the same as a player who never saw the cue. Nels Anderson and Jake Rodkin's GDC 2015 session [*Designing for Exploration and Choice in Firewatch*](https://www.gdcvault.com/play/1022108/Designing-for-Exploration-and-Choice) is a useful reference for exploration without relying on combat. See [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|Landmarks and Large-Scale Navigation]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Leave room to reconsider a situation

Discovery can mean finding a new location, but it can also mean changing your understanding of one you've already visited. A player's first visit to a maintenance room might teach them that the door is powered. Later they discover that two different routes draw from a shared supply, which changes what returning to the room means.

Rilla Khaled's 2018 chapter on reflective game design examines how games can prompt reflection when existing experience and solutions no longer suffice. The distinction between rule prediction and personal interpretation below is an instructional application of that idea.

> [!TIP] Test the discovery you intended
> A discovered rule and a reconsidered value aren't the same kind of insight. For a rule, test a new prediction. For a reflective scene, listen to the player's interpretation rather than grading it against a hidden answer.

See [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|Productive Failure and Experimentation]] for opportunities to revise a plan and [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|Emotional and Functional Challenge]] for a decision that doesn't need a single ideal answer.

Reference: Khaled, Rilla. [*Questions Over Answers: Reflective Game Design*](https://link.springer.com/chapter/10.1007/978-981-10-1891-6_1). In Daniel Cermak-Sassenrath (ed.), *Playful Disruption of Digital Media*, Springer, 2018, pp. 3–27. Publisher abstract and purchase or institutional access.

## Interactive exercise: Decide when to return

Start with eight fuel. Each exploration step costs one fuel and increases depth by one, awarding loot equal to the new depth. Returning costs fuel equal to current depth and banks loot. If remaining fuel falls below depth, the expedition is stranded and cannot bank loot.

```play-lab
expedition-return
```

Explore four times and return with ten loot and zero fuel. A fifth step instead strands the expedition. The risks are deterministic and visible here; a real game may introduce uncertainty, alternative exits or recovery. Avoid hiding the return cost unless uncertainty is deliberately part of the decision.

## Exercise: inspect the margin before exploring again

The expedition tool now reports remaining fuel minus the return requirement. Each exploration step reduces this margin by two: one fuel is consumed and one additional fuel is required to return.

| Depth | Fuel | Return margin |
|---:|---:|---:|
| 0 | 8 | 8 |
| 2 | 6 | 4 |
| 3 | 5 | 2 |
| 4 | 4 | 0 |
| 5 | 3 | -2 |

At depth three, predict the margin after one more step. At depth four, the next step is legal under the authored rules but strands the player. Return instead to bank ten loot.

A positive margin is a resource reserve, not a guarantee of safe travel in a more complex world. Alternative exits, changing costs or refueling would require a different model.


## Measure whether information changes a subsequent choice

A fictional expedition has two routes to a supply depot. The exposed route costs two travel units when the gate is open and eight when it is closed, including the required detour. The sheltered route always costs five units. Before choosing, the player can spend one travel unit visiting a lookout that reliably reveals the gate state. Assume the gate remains unchanged until arrival and is open on half of comparable expeditions.

Without inspecting, the expected travel cost of either route is five units. With the lookout, the player can choose the exposed route when open and the sheltered route when closed.

| Gate state | Travel without inspecting: sheltered | Inspect and choose |
|---|---:|---:|
| Open | 5 | 3 |
| Closed | 5 | 6 |
| Expected cost | 5 | 4.5 |

The discovery saves half a travel unit on average under these assumptions, but costs an extra unit on the closed-gate trip compared with taking shelter immediately. It does not guarantee a cheaper individual journey.

If the lookout costs two units instead of one, inspecting raises the expected total to 5.5. At a cost of 1.5, the expected totals tie. These calculations assume the player minimizes expected travel cost. A player who values certainty, views, narrative information or other objectives may make a different choice.

This gives you a way to distinguish information that changes a decision from information that merely describes the world. Change the reliability or cost of the lookout separately from the route costs. Test whether players notice the information and apply it, rather than treating the calculation as a prediction of their behavior. See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions|expected value]] and [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation|navigation information]].
