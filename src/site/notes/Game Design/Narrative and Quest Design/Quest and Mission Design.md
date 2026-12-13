---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/quest-and-mission-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Practical notes on turning story situations into playable quests and missions.

A quest isn't just a list of tasks with a reward at the end. It's a situation the player can act on. If you can replace every action with clicking Next and the situation doesn't change, you may have written a sequence of instructions instead of a quest. [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward design]] examines whether a quest payout supports its intended behavior or draws players away from the actual activity. [[Game Design/Procedural Content Design/Procedural Mission Design\|Procedural mission design]] applies these requirements to templates and generated instances.

A mission often refers to a bounded assignment with a specific goal. A quest often refers to an objective or sequence within a larger game. Studios use these terms differently. What matters is the player's activity and how the game recognizes progress.

## Begin with the situation

| Element | [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]] example |
|---|---|
| Situation | Communications are failing at the station. |
| Stakes | Only one outbound transmission can be powered. |
| Goal | Decide which recipient to contact and send the message. |
| Actions | Inspect a manifest, question the engineer, choose a recipient, transmit. |
| Constraint | The cell is consumed by the transmission. |
| Resolution | Acknowledge the recipient and the unused alternative. |

Notice that the story provides a reason to use the mechanic. The limited resource creates a decision. The player isn't sent to collect five items just because the content editor needs five objective entries.

## Design the playable sequence

A quest can contain several activities. Establish what the player is trying to accomplish in each one. An investigation may need information gathering, deduction and a conclusion. A rescue mission might require locating someone, choosing a route and helping them escape.

Use [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|gameplay loops]] to identify repeated activities and [[Game Design/Level and Encounter Design/Encounter Design and Composition\|encounter composition]] to give each situation a useful context. A quest that repeats an interaction can be satisfying if the situation changes what the interaction means.

### Compare a sequence of tasks with a set of completion conditions

A fictional station needs power restored and its exit made available. A component can be obtained from either a supply cabinet or a trader. The player may already possess the component. Repair consumes one component and establishes the restored fact. The objective ends when the player reaches the available exit.

```mermaid
flowchart TD
    A[Need component] --> B{Already held?}
    B -->|Yes| E[Restore station]
    B -->|No| C[Acquire component]
    C --> E
    E --> F[Reach available exit]
```

The acquisition activity is conditional, not a compulsory scene. The supply cabinet and trader can provide different experiences while sharing the same repair action.

Suppose the designer wants the player to inspect a maintenance record. If the record merely explains the history of the failure, it can be optional context. If it is required to identify the correct repair procedure, that requirement must be reflected in the action contract and communicated before the player attempts the repair.

Test a player arriving with the component, acquiring it through each supported route, and discovering the optional record after restoration. The quest should not demand obsolete tasks simply because they appeared earlier in the authored sequence.

Keep the diagram focused on requirements rather than prescribing every movement or dialogue event. The level designer can establish the locations and route choices, while the quest designer defines the conditions that make the objective complete. This gives the team a way to support flexible play without maintaining a separate script for every arrival order.

## Required and optional work

Optional objectives can reveal information, change a consequence or provide another approach. Don't call a task optional if it's the only reliable way to finish the quest. If the player can resolve the situation without finding a manifest, the journal should not insist that they still need to find it.

Decide what happens when a player discovers an objective before receiving the quest. Either support the earlier progress or communicate why the action isn't currently available. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest states]].

## Scope the work

Every new location, character, animation, conditional line and state transition creates production and testing work. A quest's complexity isn't measured just by its length. A short quest with many persistent consequences can be expensive.

Build one complete path first, then test the interactions that create the most uncertainty. Use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|prototype validation]] before committing to final dialogue or cinematics.

## Exercise

Write a quest brief around a single decision. List the actions that let the player make that decision, the information they need and the resulting changes to the game. Remove one task and ask whether the decision still works. If it does, determine what the removed task actually contributed.

## Worked objective: deliver a part to a disabled pump

A mission asks the player to obtain a pump component and restore a station. They might already have the part when the quest begins. They might find it before talking to the mechanic or restore the pump before returning to the quest giver.

| World condition | Journal behavior |
|---|---|
| Pump not restored, no part | Show acquisition and restoration |
| Part owned, pump not restored | Show restoration, skip false acquisition task |
| Pump restored | Show completion or return objective according to contract |
| Reward already granted | No second payout on another interaction |

Keep the world state separate from the sequence of journal entries. Decide whether restoration performed outside the quest counts, whether the part is consumed and who can grant the reward. Test save and load before and after restoration and repeated quest-giver interactions. See [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Mechanics Rules and Game State]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]].

Tim Stobo's GDC session [*Game Narrative Summit: Pitching and Workshopping Side Quests for 'Horizon Forbidden West'*](https://www.gdcvault.com/play/1029126/Game-Narrative-Summit-Pitching-and) is further reading on a team's side quest pitching and workshopping process.

## Design the route to completion, not a list of chores

Start with the goal and the actions the player already knows. A station needs a new component. The player can obtain it from a storage room or exchange supplies for one with a trader. Both approaches can use the same repair interaction.

A common production mistake is to create the quest around the designer's preferred sequence. The journal tells the player to visit the trader even after they've already found the part elsewhere. If either source is valid, the completion condition should check whether the player has an eligible component, not whether a particular dialogue happened.

```mermaid
flowchart TD
    A["Need replacement part"] --> B{"Player has part?"}
    B -->|Yes| E["Repair device"]
    B -->|No| C["Search storage or trade"]
    C --> D["Acquire part"]
    D --> E
    E --> F["Confirm restored device"]
```

The routes are hypothetical. If a particular component has narrative importance, track its identity or provenance rather than accepting any equivalent item.

## Build exceptions into the first playable version

Test arriving with the part, repairing early and leaving before the quest giver's response. Decide whether the world remains restored if the player abandons the quest. If the repair itself is meaningful, don't undo it merely to reset the journal.

Paweł Sasko's [*10 Key Quest Design Lessons from 'The Witcher 3' and 'Cyberpunk 2077'*](https://gdcvault.com/play/1028897/10-Key-Quest-Design-Lessons) (GDC 2023) is a useful production reference when considering quest design beyond an isolated sequence. Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest dependency rules]] and [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|critical paths]] to test how alternatives interact with progression.

## Make the objective express the role

Marsh Warden gives the player a job to reopen a footbridge. The narrative could tell them a creature is blocking the bridge and that they need to find a way to make travel safe. The quest should then recognize the result rather than demand one scripted sequence of actions.

| Objective requirement | Why it matters |
|---|---|
| Learn what is near the crossing | Useful information for choosing an approach |
| Move the danger away from the route | A change in world state |
| Reopen the bridge | The outcome the settlement needs |

The first item is an opportunity, not necessarily a completion flag. An experienced player who recognizes a creature immediately should not have to collect a mandatory clue before using the correct tool. The other two items describe world states that the quest can verify.

A quest designer should specify which state makes the crossing safe and who can reopen it. What if another event moves the creature away while the player is exploring? If the player can reasonably complete the job in that state, the mission needs to recognize it.

Test one successful route without triggering every authored prompt. Then test an unsuccessful attempt and recovery. If the objective marker sends the player back to collect evidence after the danger has already been resolved, the quest is asking them to perform a procedure rather than fulfilling their role.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest states and dependencies]]. Use [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|the quest design practice exercise]] for alternate quest states.

## Further reading

- Paweł Sasko, [*10 Key Quest Design Lessons from 'The Witcher 3' and 'Cyberpunk 2077'*](https://gdcvault.com/play/1028897/10-Key-Quest-Design-Lessons), GDC presentation.
- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).

## Define when a successful result is no longer sufficient

A maintenance mission requires a pump to be operational when a supply vessel arrives. The player can repair the pump, but a later outage can disable it again. The vessel arrives only once during this mission. The designer needs to distinguish a historical repair from the condition required at arrival.

| Events before arrival | Pump operational at arrival? | Mission succeeds? |
|---|---|---|
| No repair | No | No |
| Repair | Yes | Yes |
| Repair, outage | No | No |
| Repair, outage, repair | Yes | Yes |

This mission is about providing a working service at a particular moment, not simply performing a repair once. The initial repair can satisfy a preparation task without satisfying the final mission condition. If the pump fails again, the player needs updated guidance and a reasonable opportunity to respond if recovery is intended.

Define when the mission evaluates its outcome and whether that outcome remains committed after the vessel departs. In this example a subsequent outage does not retroactively change the result. A different mission about maintaining the service over a longer period would need a different success condition.

Test arrival while a repair is in progress, not just before and after a completed repair. Agree on which event takes precedence if restoration and arrival occur together. Design establishes the required behavior; engineering determines how the events are processed reliably.

Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest state]] to distinguish historical achievements from current conditions and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|environmental persistence]] to specify how the pump behaves outside the immediate mission.
