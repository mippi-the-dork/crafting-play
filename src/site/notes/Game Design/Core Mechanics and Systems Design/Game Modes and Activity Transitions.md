---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/game-modes-and-activity-transitions/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

A game mode is a distinct way of participating in a game, with its own rules, objectives or permitted actions. A campaign, practice arena and competitive match might use the same movement and combat systems while differing in progression, rewards and completion rules.

The term is also used for local interaction modes such as aiming and climbing. This chapter uses it for activity-level rules. See [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes|3Cs interaction modes]] for the local character, camera and control handoff.

## Establish what each activity owns

A shared character can enter a campaign mission, a practice room or a challenge arena. That doesn't mean each activity can modify every part of the character's persistent state.

| Rule | Campaign | Practice room | Challenge arena |
|---|---|---|---|
| Equipment | Persistent loadout | Temporary selection | Restricted selection |
| Consumables | Persistent spending | Temporary spending | Fixed starting supply |
| Completion | Mission objective | Player chooses to leave | Challenge result |
| Rewards | Campaign progression | None | Authored challenge reward |
| Failure | Mission recovery policy | Restart freely | Record result |

These are fictional contracts. Decide which differences support each activity's intended experience. Avoid making a shared feature behave differently without a reason the player can understand.

Use [[Game Design/Core Mechanics and Systems Design/Game Rules Goals and End Conditions|goals and end conditions]] to define the activity's result before specifying its transitions.

## Distinguish entry requirements from temporary rules

A challenge arena may require a particular campaign milestone to enter, then temporarily replace the player's equipment. The entry requirement doesn't need to remain true throughout every action in the arena unless the activity explicitly depends on it.

Separate admission, initialization, active play, result commitment and departure. A loading screen is presentation, not necessarily the boundary where ownership changes.

```mermaid
flowchart TD
    A["Request activity entry"] --> B{"Entry eligible?"}
    B -->|"No"| C["Explain rejection"]
    B -->|"Yes"| D["Prepare activity state"]
    D --> I{"Preparation successful?"}
    I -->|"No"| J["Recover entry state"]
    I -->|"Yes"| E["Activate activity rules"]
    E --> F["Resolve outcome or leave"]
    F --> G["Commit allowed persistent effects"]
    G --> H["Restore destination activity"]
```

Specify the recovery path when initialization fails. Do not consume an entry cost without deciding what happens if the player never reaches the activity.

## Preserve shared state without leaking temporary state

Suppose a player enters practice with five campaign potions. Practice supplies three temporary potions. The player uses two, leaving one. On returning to the campaign, the persistent potion count should remain five if practice is explicitly isolated.

Now consider a challenge with an earned reward. It may grant one persistent potion at completion. Returning should leave six, not overwrite the campaign inventory with the challenge inventory. This assumes no other persistent inventory change and that the reward is committed exactly once. A repeated delivery of the same result must not grant another potion. A temporary loadout and a permitted persistent reward are separate operations.

Test entry rejection, interruption during loading, voluntary departure, successful completion, duplicate reward delivery and save restoration. See [[Game Design/Technical Game Design/Game State Across Saves and Sessions|saved state]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] for the underlying contracts.

## Make transitions understandable

Players need to know what they are entering, what they risk and what will be retained. Avoid promising that practice is consequence-free while charging persistent resources, or presenting a challenge reward as earned before the result commits.

If a party enters an activity together, define whether leaving affects only the activity, the party or both. [[Game Design/Multiplayer Design/Multiplayer Session Design|multiplayer session design]] covers shared participation and interruption.

## Exercise: document a mode boundary

Create a campaign and a temporary training activity for a small paper game. Give the player persistent health, supplies and one unlocked ability. Define the state copied into training, temporary changes, permitted persistent outputs and behavior on exit.

Use this record:

```
Activity purpose:
Entry requirements and costs:
State inherited:
State initialized locally:
Rules that override shared behavior:
Completion and abandonment:
Permitted persistent changes:
Return destination:
Recovery after interruption:
```

Ask another person to execute the transition twice using only your contract. They should reach the same persistent state for the same sequence of accepted actions. Then test a different destination, such as returning to a lobby rather than directly to campaign play. The designer owns the intended rules; engineering determines how to isolate and restore the relevant state.

For the study path, see [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design|Core Mechanics and Systems Design]].
