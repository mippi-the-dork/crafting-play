---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/game-rules-goals-and-end-conditions/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

A game can have excellent individual actions and still leave players confused about what they are trying to accomplish. The rules determine what can happen. Goals give the player a reason to act. End conditions establish when a particular activity stops and what happens to its result.

Not every game needs a single winning condition. An open-ended building game can support personal goals without ending the entire session. Even there, individual activities can have completion, interruption or abandonment conditions. Decide at which scale each condition applies.

## Separate the goal from the condition that proves it

| Concept | Example from a rescue game |
|---|---|
| Player goal | Get the stranded crew to safety. |
| Required state | All three crew members are aboard the rescue vessel. |
| Failure condition | The vessel departs with a required crew member absent. |
| Optional achievement | Recover the abandoned equipment. |
| End condition | Departure has committed. |
| Outcome | Record rescued crew, recovered equipment and remaining supplies. |

The player's goal can be broader than the condition the game checks. A player might also want to avoid spending fuel, protect a favorite character or explore a region. Don't treat every personal goal as a required objective.

Use [[Game Design/Narrative and Quest Design/Objective Design and Communication|objective communication]] to make the relevant requirements understandable and [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints|player expression]] to preserve room for personal priorities.

## Define the boundary of an activity

A timed challenge might end when the clock expires, when the player completes the objective or when continuation becomes impossible. These are different decisions. A player who has used their last required resource might appreciate an immediate failure result in a short puzzle, but a systemic game could still allow an interesting retreat.

Separate the terminal state from the presentation that follows it. A result screen should describe an outcome already established by the activity's rules, not independently decide whether the player won.

```mermaid
flowchart TD
    A["Activity active"] --> B["Resolve action or terminal event"]
    B --> C["Update activity state"]
    C --> D{"End condition met?"}
    D -->|"No"| A
    D -->|"Yes"| E["Commit outcome"]
    E --> F["Present result and next options"]
```

## Decide what happens when conditions coincide

Suppose a delivery challenge lasts ten turns. Delivering the final item on turn ten and exhausting the time budget happen during the same resolution. If success checks happen before the delivery commits, the player may lose despite completing the intended task.

One possible contract is to resolve the tenth action, evaluate all completion requirements, then fail if the limit is reached without success. A rejected action does not consume a turn in this example. An independent terminal event, such as voluntary abandonment, can also end the activity without an accepted action. Another is to establish a deadline that excludes actions beginning at a particular boundary. Neither should be an accidental consequence of callback order.

| Situation | Expected outcome under the first policy |
|---|---|
| Last item delivered on turn nine | Success |
| Last item delivered on turn ten | Success |
| Turn ten ends with an item missing | Failure |
| Further action requested after outcome commits | Rejected without changing result |

See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|simulation boundaries]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event ordering]] for specifying those decisions.

## Exercise: distinguish success from reward

Create a paper challenge with six actions, two required deliveries and an optional salvage pickup. Define which actions are legal and their costs. Write separate rules for completion, optional achievement, failure and the reward recorded afterward.

Now change the reward for salvage without changing the required deliveries. Does the challenge remain completable? If the success condition changes when you tune the optional reward, the two concepts may have been coupled unintentionally.

Test success on the last action, early completion, impossible continuation, voluntary abandonment and a duplicate result request. Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic specifications]] to record the contract. A useful result is a small set of rules another person can apply without needing your interpretation.

For the study path, see [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design|Core Mechanics and Systems Design]].

For entry, exit and ownership across activities, see [[Game Design/Core Mechanics and Systems Design/Game Modes and Activity Transitions|Game Modes and Activity Transitions]].
