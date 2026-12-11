---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/mechanics-rules-and-game-state/","dg-note-properties":{}}
---

> **Status: Polished.** Foundation for describing mechanics and state. The definitions here are Crafting Play's operational vocabulary, not a proposed universal definition of game mechanics.

A designer says, "The player can open the door." An engineer asks, "Can they open it while it's locked? While it's moving? While someone else is operating it?" The answers aren't implementation details. They're part of the design. Quest progression is one application of this model. [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest states and dependencies]] uses explicit transitions, optional flags and terminal states. [[Game Design/Combat Design/Damage Health and Survivability\|Damage and survivability]] applies these rules to accepted hits, protection and defeat conditions. [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared resources]] and [[Game Design/Multiplayer Design/Network-Aware Game Design\|network-aware design]] examine cases where these actions can conflict. For puzzles, [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces\|rules and solution spaces]] shows how these state changes define which outcomes are reachable. [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and state communication]] shows how the interface can expose those rules without revealing information the game intentionally hides.

A mechanic is a designed way for an agent or a system to interact with and change the game. A rule is a condition or relationship governing what can happen. A state is the relevant information about the game at a particular moment. The terms overlap depending on the author. In [*Defining Game Mechanics*](https://www.gamestudies.org/0802/articles/sicart/) (2008), Miguel Sicart describes mechanics in terms of methods used by agents to interact with the game, distinguishing them from the rules that constrain those interactions. Carlo Fabricatore's [*Gameplay and Game Mechanics Design: A Key to Quality in Videogames*](https://pure.hud.ac.uk/en/activities/gameplay-and-game-mechanics-design-a-key-to-quality-in-video-game/) (2007) examines mechanics through the activities players carry out with them. Both are useful when thinking about what a player can actually do.

## Break down a mechanic

Suppose your game has a powered gate. There are several pieces to describe.

| Piece | Example |
|---|---|
| Actor | The character or remote control device making a request |
| Input | Pressing the interact button while facing the panel |
| Intent | Open the gate |
| Action | Request that the gate open |
| Preconditions | The gate is powered, unlocked and in a state that accepts the request |
| State change | From closed to opening, then open |
| Result | The passage becomes traversable when the gate reaches the open position |
| Feedback | Panel light, moving gate, motor sound and a clear rejection response |
| Consequence | The player can take a new route, and the opening might expose an enemy sightline |

An input isn't the same thing as an action. A mouse click might fire a weapon, select a unit or confirm a dialogue choice depending on context. [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE]] is particularly useful for tracing actions into gameplay. [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Action Feedback]] covers how the player recognizes the result.

## Model the state, not just the happy path

State is anything you need to know to determine the outcome of an action. It might be a number, like remaining ammunition, or a discrete condition, like whether a door is locked.

For this example, separate power availability from the gate's physical movement. Don't invent a state for every possible combination unless it helps you reason about the design. Two independent variables can describe many combinations more clearly than one huge list.

| Variable | Possible values |
|---|---|
| Power | On, Off |
| Lock | Locked, Unlocked |
| Physical state | Closed, Opening, Open, Closing, Jammed |

A state transition is a change from one condition to another. The following is one proposed implementation-independent behavior contract. It isn't the only way to design a door. When the state affects which part of a map the player can access, [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|critical paths and optional exploration]] helps trace those dependencies.

| Current physical state | Event and condition | Next state | Design response |
|---|---|---|---|
| Closed | Open request, powered and unlocked | Opening | Begin motion and acknowledge request |
| Closed | Open request, no power or locked | Closed | Reject and identify relevant reason when appropriate |
| Opening | Motion completes | Open | Permit passage and signal completion |
| Opening | Power lost | Jammed | Stop safely and communicate why |
| Open | Close request, passage clear and powered | Closing | Begin closure, warn approaching players |
| Closing | A character enters passage, power available | Opening | Reverse motion to avoid crushing them |
| Closing | Power lost | Jammed | Stop safely; passage availability depends on actual clearance |
| Closing | Motion completes | Closed | Block passage |
| Jammed | Power restored | Jammed | Wait for an explicit reset request |
| Jammed | Reset request, powered | Opening | Continue toward open |

For this example, loss of power takes precedence over a reversal request when both occur together. A jammed gate is not automatically traversable; evaluate actual clearance separately. Other events remain to be specified. What happens if power returns while the gate is closed? What if someone locks it while open? What does a request do during Opening or Closing? In a real specification, decide or explicitly defer the missing cases. [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]] shows how to handle them. [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy resilience]] applies state invariants to economic transactions, including rejected and repeated requests.

Don't confuse visual state with authoritative game state. If a gate appears open while its collision still blocks movement, the player receives two conflicting messages. That may be a bug or a deliberately designed illusion, but it needs to be intentional. The [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] describes the distinction between simulated reality, presentation and the player's mental model.

A generic action-resolution pattern. Distinguish a rejected request from a committed state change.

```mermaid
flowchart TD
    A["Receive action request"] --> B{"Conditions met?"}
    B -->|"No"| C["Reject and<br/>explain"]
    B -->|"Yes"| D["Resolve effect"]
    D --> E["Commit state change"]
    E --> F["Communicate<br/>result"]
```

## Constraints, continuous values and invariants

Not all mechanics have a small list of states. A character's velocity may vary continuously. Health may be represented by a whole number or a fractional value. Decide what units matter and how often the rule is evaluated.

An invariant is a condition the system is supposed to preserve. Examples include ammunition not falling below zero, a unique item not appearing twice or two mutually exclusive movement modes not being active together. An invariant isn't necessarily a realistic law. It's a rule you rely on to make other systems work.

State conditions and transition rules help the team agree what has to remain true. Engineering decides how best to maintain that truth, including what happens when multiple requests occur at the same time.

## Resolve conflicting requests against the same state

Suppose a gate is closed, powered and unlocked. Two players request opening on the same simulation tick. The game needs only one transition from Closed to Opening. It doesn't need two animations, two charges for using the gate or two notifications claiming it has opened.

For this example, accept requests in a declared order and evaluate each against the current committed state. The first changes Closed to Opening. The second sees Opening and receives an already-opening response. This is one possible contract, not a requirement for a particular threading or networking implementation.

| Event | Expected committed result |
|---|---|
| Two open requests while Closed | One opening transition |
| Repeat while Opening | No new transition or charge |
| Power lost before open completes | Jammed, passage not yet available |
| Motion completion arrives after jamming | Ignore the stale completion |
| Power restored, reset accepted | Start a new opening operation |

Track the identity of the active operation so a completion from a previous attempt can't reopen the gate after it was interrupted. A developer can then test that only a currently valid completion changes the route. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|gameplay ordering]].

## Design exercise

Pick a familiar interaction, such as reloading a weapon, watering a plant or moving a piece on a board.

1. Describe its purpose for the player.
2. List the information needed to determine whether the action is available.
3. Identify the events that change state, including time passing or actions by other agents.
4. Test the expected path, then try a repeated request, an interruption and a failed precondition.
5. Decide which responses the player needs to understand immediately and which can remain hidden.

Try it with a friend using paper tokens. Ask them to perform actions you didn't anticipate. If you're answering the same question repeatedly, write the rule down instead of relying on your own judgment as the referee.


## Separate simultaneous facts from mutually exclusive states

A character can be airborne, carrying an object and temporarily protected from damage. These facts can coexist. Modeling each as a mutually exclusive state would force the designer to create additional combined states such as AirborneCarryingProtected.

Consider three independent Boolean facts.

| Fact | Possible values |
|---|---|
| Ground contact | Grounded or airborne |
| Object possession | Empty-handed or carrying |
| Damage protection | Vulnerable or protected |

If all combinations are supported, there are eight combinations of these facts. This does not require eight separate implementations of movement.

By contrast, a weapon's loaded and reloading states might be mutually exclusive under its particular contract. Choose a representation that reflects the actual relationship rather than assuming all gameplay facts belong in one state machine.

Define the restrictions between facts explicitly. If carrying a heavy object prevents jumping, determine whether that restricts the jump request, changes the object's possession state or makes certain world situations invalid. A player might still fall from a ledge while carrying it, so airborne and carrying could remain a legal combination.

Test transitions that change only one fact. Losing damage protection should not automatically release the carried object unless the design explicitly requires that consequence.

> [!TIP] Distinguish a prohibited action from an impossible state
> A rule that prevents jumping while carrying doesn't necessarily prevent a character from becoming airborne through another cause.

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] and [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions|locomotion states]] for implementation and movement-specific considerations.

For the distinction between an activity's rules, objectives and terminal outcomes, see [[Game Design/Core Mechanics and Systems Design/Game Rules Goals and End Conditions|Game Rules Goals and End Conditions]].

## Further reading

- Miguel Sicart, [*Defining Game Mechanics*](https://www.gamestudies.org/0802/articles/sicart/) (2008), Game Studies 8(2).
- Carlo Fabricatore, [*Gameplay and Game Mechanics Design: A Key to Quality in Videogames*](https://pure.hud.ac.uk/en/activities/gameplay-and-game-mechanics-design-a-key-to-quality-in-video-game/) (2007).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).

[[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|Locomotion states and transitions]] applies these rules to grounded movement, airborne movement, hanging and other movement states.

[[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental state and persistence]] shows how to keep world facts consistent across departure, return and restoration.

[[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|State ownership]] specifies who can write a fact and when it resets. [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Save contracts]] handle persistence across sessions.