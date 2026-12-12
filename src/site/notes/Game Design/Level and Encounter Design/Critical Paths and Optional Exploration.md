---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/critical-paths-and-optional-exploration/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on routes, objective dependencies and optional content.

A critical path is the sequence of required progression through a game or level. It may include a choice of routes. If two paths lead to the same required destination, neither physical path is necessarily mandatory. The objective is. [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest states and dependencies]] explains how to separate required progression from optional discoveries so an alternate route does not accidentally block a mission. [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing\|Puzzle sequencing]] examines situations where one challenge depends on understanding another. [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars\|Content constraints]] help define which progression relationships must hold when the path is generated.

Separate the sequence of things the player must accomplish from the spaces they must traverse. It helps you avoid creating a complicated map with a completely rigid sequence of tasks, or a flexible task sequence that cannot actually be reached.

## Draw the connections

Start with nodes representing areas and connections representing movement. A line on a diagram doesn't mean you have solved the geometry, but it does help you find missing connections.

```mermaid
flowchart TD
    A[Start] --> J[Junction]
    J --> Y[Yard]
    J --> H[Service hall]
    H --> S[Optional store]
    Y --> R[Relay]
    H --> R
    R --> X[Exit]
```

The yard and service hall provide alternative approaches. The store is a detour. The relay is required if the exit depends on its activation.

Make each route do something for the game. A longer but sheltered route and a short exposed route let the player weigh their reserves, risk and goals. If the longer route has no advantage or distinctive experience, the player may have no reason to take it after learning the layout.

See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful decisions]] and [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|resource flows]].

## Graphs and gates

A gate prevents progression until a condition is met. It can be a locked door, a dangerous area, a missing ability or a sequence of events. Some gates are physical, others are objective rules.

| Gate | Example | Test |
|---|---|---|
| Item | Require a fuse to operate a lift | Can the player obtain the fuse and return? |
| Ability | Require climbing to reach a balcony | Can the player identify the capability needed? |
| State | Restore power before a gate opens | Can the player lose access to the power source? |
| Information | Decode a clue to choose a path | Is the clue reachable and understandable? |

The map is more than a graph when gates depend on state. A connected layout might still be impossible to finish if a one-use item can be spent on the wrong object. Model reachable combinations of location, inventory and objective progress. See [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|state and transitions]].

## Make detours intentional

Optional exploration can offer resources, information, narrative detail or an interesting challenge. Be careful with the word optional. If the player needs the reward to survive the next required encounter, the detour may be functionally mandatory.

Let players understand what sort of commitment they're making. A side room can be a small diversion. A long branch that closes behind them is a larger commitment, and may need warning.

Shortcuts can make a return trip feel different by connecting familiar landmarks, reducing travel and changing where the player can approach from. Test return routes as well as forward routes. A one-way drop can be valuable, but only when its consequences are intentional.

## Check the entire journey

- Can the player reach each required objective from the starting state?
- Can they recover after choosing an optional route or consuming a resource?
- Can the game explain why a route is unavailable?
- Do checkpoint and load states preserve the intended connections?
- Can a player bypass a required sequence? If so, is that allowed?

A bypass isn't automatically a bug. If the design supports creative solutions, an alternative may be worth keeping. If it leaves the next objective in an impossible state, the dependency needs attention.

## Exercise: remove a connection

Use the map in [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]]. Remove the connection between the service hall and relay. Which routes remain? Which optional decision disappears? Then add a one-way shortcut and test whether it can strand a player. Write down the changes to objective reachability before building the geometry.

### Calculate whether the detour is actually optional

In Relay Annex, the direct yard route ends with four time and one energy remaining. The direct hall route ends with three time and three energy. The hall and store route wins with zero time and three energy.

Remove the hall-to-relay connection in both directions, keeping every cost unchanged. The yard remains a winning route. The store can still be visited, but collecting salvage and returning through the hall and junction before taking the yard costs seven additional time units compared with the direct yard route. The original four-unit reserve isn't enough.

The store is physically reachable, but acquiring its salvage and winning is no longer possible. Test the resource state and objective together. See [[Game Design/Level and Encounter Design/Level Design Practice Exercise#Verify the routes|the route ledger]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|reachability]].

## Test an optional resource against required progression

The player arrives at a junction carrying one fuse. A required elevator needs a fuse, and an optional supply locker also accepts a fuse. Both consume it when activated. The level has no other fuse at the moment.

```mermaid
flowchart TD
    J[Junction with fuse] --> E[Elevator]
    J --> S[Supply locker]
    E --> X[Exit]
    S --> N[No fuse left]
```

The locker doesn't block a physical path. It changes whether the remaining objective can be completed. If the player spends the fuse without understanding that the elevator needs it, returning to the junction won't restore progression.

| Design option | Consequence |
|---|---|
| Elevator uses a separate key | Optional spending cannot block the exit |
| Another fuse is reachable | Resource choice creates a detour |
| Locker uses no fuse | Optional reward no longer competes with exit |
| Fuse can be recovered | Player can reverse the decision at a cost |

There isn't a universally correct option. If resource commitment is central to the level, the second or fourth option may support it. If the locker is only intended to reward optional exploration, separating the resources might be cleaner.

Test every reachable combination of fuse availability and gate state, including consuming the resource before discovering the elevator. Then run the same sequence after a save and reload. Avoid forcing the only solution to depend on a player remembering to save in a particular slot.

See [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|Scarcity and Resource Management]] and [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|Macro Progression and World Gating]] for the wider effect of optional resource commitments.


## Evaluate whether a shortcut remains useful on the return trip

A level has a long passage connecting a hub to a workshop. A shortcut is initially locked and can be opened from the workshop side. The designer intends exploration to create a persistent improvement to the player's travel options.

Suppose the long route costs six time units in either direction. Opening the shortcut costs two time units, and crossing it costs one. The player begins at the hub and reaches the workshop by the long route.

```mermaid
flowchart TD
    H["Hub"] -->|6| W["Workshop"]
    W -->|6| H
    W -->|Unlock, cost 2| U["Shortcut available"]
    U -->|1| H
```

| Subsequent trips between destinations | Continue using long route | Open and use shortcut |
|---:|---:|---:|
| 1 | 6 | 3 |
| 2 | 12 | 4 |
| 3 | 18 | 5 |

The shortcut column includes the one-time opening cost. After unlocking, assume it is bidirectional and persists for all subsequent trips. The model excludes the initial six-unit trip, which both choices share.

The numerical saving is useful only if the player has a reason to travel between those destinations again. A shortcut opened immediately before the level ends may still provide narrative satisfaction or support optional exploration, but it will not create repeated travel savings in that playthrough.

Evaluate the shortcut from both directions after unlocking. Check whether the player recognizes the changed route and can use it with the relevant movement abilities. If the shortcut state survives a checkpoint reload, test that restoration separately.

See [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts|traversal networks]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|graph reachability]].

## Check whether every permitted commitment has a recovery

A level may have a winning route from its initial state and still permit the player to enter a state from which winning is impossible. Test both questions.

Consider a fictional junction with one traversal charge. The player must reach a relay and then the exit. A shortcut consumes one charge and reaches the relay directly. An optional alcove also consumes one charge on entry, but its return path is free. A maintenance route to the relay requires no charge.

```mermaid
flowchart TD
    J["Junction"] -->|"Spend 1 charge"| R["Relay"]
    J -->|"Spend 1 charge"| A["Optional alcove"]
    A -->|"Free return"| J
    J -->|"Free route"| M["Maintenance"]
    M --> R
    R --> X["Exit"]
```

| Reachable state | Can still reach exit? |
|---|---|
| Junction, 1 charge | Yes, either route |
| Alcove, 0 charges | Yes, return and take maintenance |
| Junction, 0 charges | Yes, maintenance |
| Relay, 0 charges | Yes, exit |

Now remove the maintenance connection. The initial state still has a winning route, but visiting the alcove creates a state with no route to the exit. The optional activity has become a progression trap.

A useful route audit enumerates reachable combinations of location, remaining resources and required objective flags. Then, for each reachable nonterminal state, check whether any legal continuation can satisfy the objective. A deliberately terminal failure can be valid if the game communicates it and supports the intended restart or recovery policy. Don't confuse that with a player wandering indefinitely through a level that can no longer be completed.

Use [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|state-aware reachability]] and [[Game Design/Level and Encounter Design/Level Design Practice Exercise|Relay Annex]] to practice the distinction before building the geometry.

## Further reading

- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [layout chapter](https://book.leveldesignbook.com/process/layout).

[[Game Design/Camera Movement and Traversal Design/Traversal Mechanics and Abilities\|Traversal abilities]] change which routes are reachable and what it costs to use them. Test new combinations against the existing gates.

[[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|Macro progression]] and [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts\|traversal networks]] cover routes that change as players unlock abilities or alter the world.