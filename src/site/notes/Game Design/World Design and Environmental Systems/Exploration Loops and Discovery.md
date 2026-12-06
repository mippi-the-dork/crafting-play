---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/exploration-loops-and-discovery/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on giving curiosity a repeatable gameplay purpose.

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

Watch whether players notice the signal, correctly interpret it and choose to engage. Failure at each stage suggests a different problem. A player who notices and chooses not to investigate isn't the same as a player who never saw the cue. Nels Anderson and Jake Rodkin's GDC 2015 session *Designing for Exploration and Choice in Firewatch* is a useful reference for exploration without relying on combat. See [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|Landmarks and Large-Scale Navigation]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Leave room to reconsider a situation

Discovery can mean finding a new location, but it can also mean changing your understanding of one you've already visited. A player's first visit to a maintenance room might teach them that the door is powered. Later they discover that two different routes draw from a shared supply, which changes what returning to the room means.

Rilla Khaled's 2018 chapter on reflective game design proposes ways to invite people to reconsider assumptions, including through surprise and interpretation.

> [!TIP] Test the discovery you intended
> A discovered rule and a reconsidered value aren't the same kind of insight. For a rule, test a new prediction. For a reflective scene, listen to the player's interpretation rather than grading it against a hidden answer.

See [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|Productive Failure and Experimentation]] for opportunities to revise a plan and [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|Emotional and Functional Challenge]] for a decision that doesn't need a single ideal answer.

Reference: Khaled, Rilla. *Questions Over Answers: Reflective Game Design*. In Playful Disruption of Digital Media, Springer, 2018.
