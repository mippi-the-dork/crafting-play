---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/finite-state-machines-for-game-ai/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing states, transition conditions and priorities.

A guard patrols, investigates a sound, chases a visible threat and returns to its post. If the behaviors and transitions are limited, a finite-state machine (FSM) can make that contract easy to understand.

## Describe states and transitions

| Current | Condition | Next |
|---|---|---|
| Patrol | Valid sound | Investigate |
| Patrol or Investigate | Threat confirmed | Chase |
| Chase | Threat lost | Search |
| Search | Search expired | Return |
| Return | Post reached | Patrol |
| Any active state | Agent disabled | Disabled |

This table is incomplete until priorities, action cancellation and re-entry behavior are defined. If the sound and confirmed threat happen together, confirmed threat wins in this example. Disabled overrides every other condition.

A transition may trigger an action once when entering, update an action while active and clean up when leaving. Avoid firing an entry action every update.

Visualize the ordinary patrol path first. The disable event overrides all active states, as specified in the table above. Missing transitions still need explicit rules.

```mermaid
stateDiagram-v2
    [*] --> Patrol
    Patrol --> Investigate: Valid sound
    Patrol --> Chase: Threat confirmed
    Investigate --> Chase: Threat confirmed
    Chase --> Search: Threat lost
    Search --> Return: Search expired
    Return --> Patrol: Post reached
```

### Define the priority of competing transitions

Use a fictional agent with three active states: Patrol, Investigate and Return. It can also become Disabled. Confirmed evidence may enter Investigate. When its evidence expires, it enters Return. Arrival at its post restores Patrol.

```mermaid
flowchart TD
    A[Patrol] -->|Evidence| B[Investigate]
    B -->|Evidence expires| C[Return]
    C -->|Arrive at post| A
    C -->|New evidence| B
```

This diagram shows ordinary active transitions only. Disable is a higher-priority transition from any active state. It is omitted from the graph to keep the ordinary behavior readable.

At one update, the agent arrives at its post and receives new evidence. If the declared priority is Disable, Evidence, Arrival, it enters Investigate rather than Patrol. If disable also occurs on that update, it enters Disabled.

Specify effects for the winning transition. Entering Investigate may start a new movement request. Entering Disabled must cancel active requests and prevent a new investigation from starting. The losing transition must not start an animation or claim a shared object.

Test a state re-entry separately. If a new sound arrives while the agent is already investigating, it might update the destination without performing the entire exit and entry sequence. Alternatively, it might begin a distinct investigation instance. Establish which behavior is intended and how pending events from the old request are invalidated.

## Keep the state model manageable

If stance, awareness, weapon availability and movement mode are independent, representing every combination as one state can produce a large transition graph. Separate concerns when appropriate, but define conflicting permissions.

A hierarchical state machine can group related states under a parent and share transitions. This can reduce repeated authoring without eliminating the need to think through interruptions.

Test the transition table, not just the main sequence. Try disabled during a move, sound during search, repeated entry into the same state and returning to a post that no longer exists. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] uses a small finite decision model. See [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|locomotion states]] for related movement rules.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Decide what happens on state entry and exit

An NPC enters Reloading with six rounds of spare ammunition. If entering Reloading instantly gives it six rounds in the magazine, interrupting the animation may still leave it fully loaded. If reloading starts every simulation update, the animation may never finish.

Define the commit point and the cleanup separately.

| Operation | Example rule |
|---|---|
| Enter | Begin reload animation once |
| While active | Wait for completion or an allowed interruption |
| Commit | Transfer ammunition once at the defined point |
| Exit before commit | Cancel reload, preserve ammunition |
| Exit after commit | Preserve transferred ammunition |

A stun arriving in the same update as reload completion requires an ordering policy. Choose whether the interrupt wins or completion wins, then test that the implementation matches it.

## Use hierarchy to avoid duplicating emergency transitions

Suppose Patrol, Investigate and Combat each need an immediate transition to Disabled. A hierarchical model could group those states under Active and define the disable transition on that parent. This reduces repeated authoring. It doesn't mean every implementation resolves parent and child transitions in the same order.

```mermaid
flowchart TD
    A["Active<br/>Patrol, Investigate, Combat"]
    A -->|Disable from any child| E["Disabled"]
```

This diagram shows state membership and the shared transition, not automatic progression through the child states.

Epic's *Overview of StateTree in Unreal Engine* describes one practical implementation of hierarchical selection and transitions. Study its actual selection and task semantics before treating a StateTree graph like a traditional flat FSM or a behavior tree.

Use [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]] to define entry, exit and competing events.

## Interactive exercise: resolve simultaneous transitions

An NPC is reloading with an empty magazine and six spare rounds. A reload completion commits all six rounds once. A stun cancels a reload if it arrives before the commit. Compare two explicit policies when both events occur in the same update.

```play-lab
transition-priority
```

With both events enabled, the NPC ends in Stunned under either policy. If stun wins, the magazine remains empty. If completion wins, the six rounds have transferred before the NPC enters Stunned. Turn off either event and compare the results.

The final state name alone doesn't establish whether the operation committed. Test the ammunition ledger and the state together. This small model assumes both events are already validated, and does not prescribe engine-specific scheduling or animation behavior.

## Exercise: compare the state with the resource ledger

In the simultaneous transition exercise, predict the result with both events enabled before changing their priority. Then disable reload completion and repeat under either priority. A stun without completion should transfer no ammunition.

Disable stun and enable completion. Six rounds should move from spare ammunition into the magazine. Across these cases the sum of magazine gain and spare ammunition remains six.

This invariant catches duplication or loss even when the final state looks correct. It does not establish which simultaneous-event policy the game should choose. That decision depends on the intended interrupt rules and feedback.

In a real feature, test a repeated completion notification after the transfer and an old completion notification after a new reload begins. Those are separate lifecycle cases not represented by this compact fixture. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]].
