---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/encounter-and-activity-variety/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

Encounter variety is not the number of enemies, rooms or assets the player sees. Those things can provide valuable variety, but the designer also needs to consider whether successive activities ask the player to think or act differently.

This chapter builds on [[Game Design/Level and Encounter Design/Encounter Design and Composition|encounter composition]]. The focus is the relationship between multiple authored activities, not the generation of a single valid layout.

## Start with the decision that changes

Consider a fictional salvage game with a movable power source, two machines and a limited work budget. A series of encounters might use exactly the same mechanics.

| Activity | Changed condition | Intended decision |
|---|---|---|
| Restore a workshop | Power can be moved freely. | Learn what each machine does. |
| Open a passage | Only one machine can be powered. | Choose the order of operations. |
| Rescue a stranded worker | One operation has a deadline. | Prioritize competing uses. |
| Recover equipment | Moving power consumes work budget. | Choose whether the optional reward is worth the cost. |

The differences are not automatically improvements. A deadline can be useful when urgency is the intended demand and distracting when the player needs time to reason. Establish which experience each activity is supposed to support.

## Separate familiar rules from new conditions

Reusing a mechanic allows a player to apply knowledge they acquired earlier. Changing its fundamental rules every time may prevent them from developing a useful mental model.

For the power example, keep the meaning of a powered machine consistent. Change the distance between devices, their competing purposes or the available resources before introducing a different definition of power. When the rule itself does change, communicate the change.

```mermaid
flowchart TD
    A["Established power rule"] --> B["Introduce competing machines"]
    B --> C["Add a meaningful deadline"]
    C --> D["Combine with optional reward"]
    D --> E["Test independent application"]
```

This is one possible sequence, not a universal difficulty curve. Use [[Game Design/Puzzle Design/Teaching Puzzle Mechanics|teaching mechanics]] and [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models|mental models]] to establish what the player already understands.

## Compare the actual approaches

Two layouts may look different but permit the same dominant sequence. Conversely, the same layout may support a different choice when the player arrives with less fuel or a different objective.

Record the useful strategies and the conditions under which each is eligible. If one strategy resolves every encounter with little reason to reconsider, determine whether repeated execution serves the intended experience. Repetition can support fluency, comfort or mastery; it is not inherently a design failure.

Use a small encounter matrix that distinguishes spatial conditions, available information, resources, threats and objectives. Mark which dimensions are intended to change the decision and which primarily change atmosphere or identity.

## Exercise: build three encounters without adding a mechanic

Choose one established player action and one related constraint. Author three short situations that use both. Give each situation a different purpose, such as teaching the rule, testing a trade-off or supporting mastery.

Play each situation with the same initial capabilities. Record whether the preferred approach changes and why. Then repeat with a different resource balance. A new situation is not automatically meaningful because you changed two numbers.

Keep the useful variations, identify redundant work and decide whether a fourth activity needs another rule at all. See [[Game Design/Procedural Content Design/Meaningful Variation and Repetition|meaningful variation]] and [[Game Design/Game Design Production and Collaboration/Content Variation and Authoring Budgets|content budgets]] when extending the set.

## Review the sequence as well as each encounter

Test the transitions between activities. Three demanding encounters may each work independently but leave no useful recovery opportunity when placed consecutively. Three teaching encounters may individually communicate a rule but repeat an explanation players have already mastered.

Observe the player's preparation, recognition and recovery across the sequence. Use [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity|spatial pacing]] and [[Game Design/Combat Design/Combat Encounter Pacing|combat encounter pacing]] to understand the accumulated demand. The goal is a useful sequence of experiences, not a requirement that every activity be unique.

For the study path, see [[Game Design/Level and Encounter Design/Level and Encounter Design|Level and Encounter Design]].
