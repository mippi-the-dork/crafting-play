---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/visual-scripting-and-gameplay-logic/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Organize designer-authored behavior so it can survive production.

Visual scripting lets you build logic with nodes and connections instead of typing every instruction. It still has execution order, variables, data types and failure states. A hard-to-read graph is no easier to maintain than hard-to-read text code.

Start with a tiny interaction. A switch requests an open or close action from a door. Keep the switch responsible for accepting interaction and the door responsible for its movement and state. Don't copy the door logic into each switch, pressure plate and quest trigger.

## Organize around questions

| Unit | Question it answers |
|---|---|
| Condition | Can this action happen right now? |
| Request | What is the caller asking to do? |
| State change | What actually becomes different? |
| Presentation | How does the player know what happened? |

Name functions and variables after what they mean, not their current visual position. Use parameters for authored differences and named functions for repeated behavior. A long graph containing unreadable branching and repeated sequences is often a signal that the underlying feature isn't divided clearly.

Don't move everything into native code just because visual graphs look busy. And don't keep performance-sensitive or complex shared systems in script just because designers can access them. The right boundary depends on profiling, team skills, debugging needs and the stability of the interface. Engineers should own decisions about runtime architecture with informed input from technical designers.

For an engine-specific historical discussion, see Epic Games' [*Balancing Blueprint and C++*](https://dev.epicgames.com/documentation/en-us/unreal-engine/balancing-blueprint-and-cplusplus?application_version=4.27) in the Unreal Engine 4.27 documentation. For modern UE5 guidance, see [Coding in Unreal Engine: Blueprint vs. C++](https://dev.epicgames.com/documentation/unreal-engine/coding-in-unreal-engine-blueprint-vs-cplusplus). The general trade-off is useful beyond Unreal. [[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns\|reusable components]] and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|data-driven definitions]] help you make the same choice for your feature.

## Make a graph readable by making its responsibilities clear

A visual script for a powered gate has several branches for input, item requirements, animation and navigation. Every branch changes the gate's Open Boolean directly. When the gate fails, nobody knows which branch last wrote the value.

Restructure around a few named operations: Check Eligibility, Request Open, Complete Opening and Update Presentation. The request and completion operations belong to the gate's state owner. Presentation consumes the resulting state rather than writing it.

```mermaid
flowchart TD
    A["Interact"] --> B["Request open"]
    B --> C{"Accepted?"}
    C -->|No| D["Show rejection"]
    C -->|Yes| E["Begin operation"]
    E --> F["Resolve usable state"]
    F --> G["Update feedback"]
```

The graph is a conceptual flow, not an engine-specific Blueprint. Use functions for repeated decisions with clear inputs and outputs. Keep temporary experimental wiring isolated. When a task needs more complex shared runtime behavior, discuss the boundary with engineering instead of assuming a bigger graph is the only solution.

Epic's [Blueprint Best Practices](https://dev.epicgames.com/documentation/unreal-engine/blueprint-best-practices-in-unreal-engine?lang=en-US) documentation is relevant for Unreal projects. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] and [[Game Design/Technical Game Design/Debugging Gameplay Behavior\|Debugging Gameplay Behavior]].

## Keep delayed actions tied to their original request

A visual script starts an interaction, waits one second, and then opens a door. The player cancels halfway through the wait and starts again. The first delayed result may still arrive, causing the second action to finish early.

Use an operation identifier or another supported cancellation mechanism. The delayed completion needs to know which action started it and whether that action is still valid.

```mermaid
flowchart TD
    A["Start operation"] --> B["Store operation ID"]
    B --> C["Wait for result"]
    C --> D{"ID still active?"}
    D -->|Yes| E["Resolve completion"]
    D -->|No| F["Ignore stale result"]
```

Cancelling an operation should also release resources and remove any subscriptions that belong only to it. Don't rely on a single Boolean named Is Interacting when one interaction can replace another.

Try this in a test graph. Start an action, cancel it before the wait finishes, and start a second. Inspect both completion callbacks. The first must not change the active action, while the second follows the normal eligibility and completion contract.

See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] and [[Game Design/Technical Game Design/Debugging Gameplay Behavior\|operation traces]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

## Separate validation from execution

A designer builds a graph that checks whether a player can activate a healing station. The graph is called from the interaction prompt and the actual interaction. If checking eligibility also spends a resource, merely looking at the station may change the game.

Give the two responsibilities separate entry points. An eligibility query should report the current answer without committing the healing operation. The execution path must still validate the current state, because the player could spend their last resource after the prompt was displayed.

```mermaid
flowchart TD
    P["Prompt requests eligibility"] --> Q["Read current state"]
    Q --> R["Display availability"]
    I["Player interacts"] --> V["Validate again"]
    V --> C{"Accepted?"}
    C -->|Yes| X["Commit operation"]
    C -->|No| F["Return reason"]
```

Suppose activation costs one battery and restores 20 health up to a maximum of 100. A player at 90 health with one battery can preview the prompt repeatedly without spending anything. If activation succeeds, they have zero batteries and 100 health. If another action consumes that battery first, execution must reject the request instead.

The graph may share its validation logic, but the query is not a reservation or a promise that execution will succeed. Define whether full-health players are eligible before implementing that condition.

Test repeated prompt refreshes, successful activation and a resource change between query and execution. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]].

## Exercise: separate an initialization path from a repeated activation

A checkpoint graph binds a listener when activated. The player activates it twice and the next event grants two rewards. The graph's nodes may each be working as authored, but their lifetime is wrong.

Define whether activation should replace an existing subscription, do nothing if already active, or create another independent listener. In this fixture only one listener is intended. Deactivation must remove it and a later activation may create it again.

Test activate, activate, event, deactivate, event, activate, event. Expected cumulative reward counts after the three events are one, one and two. Use a trace of subscription ownership rather than adding a cooldown to hide the duplicate response.

## Make the graph's inputs and outputs inspectable

A designer builds a graph that selects a loot category, spends a token and plays a reveal animation. The result sometimes changes when the interface refreshes because the preview graph also performs selection.

Separate a read-only preview from a committed draw. The committed result should carry enough information for the reveal to display the selected category without repeating the random choice.

| Graph operation | Changes token balance? | Chooses committed reward? |
|---|---|---|
| Refresh preview | No | No |
| Accepted draw | Yes | Yes |
| Replay reveal | No | No |

For the fixture, begin with two tokens. Refresh twice, commit once and replay the reveal twice. The final balance must be one and the reward identity must remain the same across both replays.

Use a controlled selection source for testing if the project supports one. Actual randomness, persistence and security are separate implementation concerns. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|committed results]].
