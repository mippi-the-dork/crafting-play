---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/network-aware-game-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to network constraints from a game designer's perspective. Implementation belongs to the engineering team.

On your screen, you reached cover. On your opponent's screen, their shot landed before you got there. Both representations make sense locally, but the game still needs one valid result. [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|required feedback states]] help communicate requests that are pending, confirmed or rejected.

A networked game can't assume all machines see the same state at the same instant.

## Know the terms

| Term | Meaning for design |
|---|---|
| Authority | The designated source that decides a particular game state or result |
| Replication | Distributing state or state changes to other machines |
| Latency | Delay in communication |
| Jitter | Variation in that delay |
| Packet loss | Messages or parts of messages that fail to arrive |
| Prediction | Showing an estimated local result before authoritative confirmation |
| Reconciliation | Correcting the local prediction once the confirmed result arrives |
| Lag compensation | Accounting for timing differences under a defined rule when evaluating actions |

These techniques depend on the networking architecture. Prediction and compensation aren't substitutes for clear design rules, and not every mechanic needs the same treatment.

## Decide what the player can trust

A shared chest contains one item. Two players try to take it. The game must determine who receives it exactly once. If one player's local display suggests success and that claim is rejected, the UI needs to update without inventing a second item or hiding the result.

Specify the conditions for success, whether pending feedback differs from confirmed feedback, and what players see when the action is rejected. For an attack, decide when a hit is valid, what counts as simultaneous damage and how a correction should be presented. The engineers determine the appropriate implementation and what can be guaranteed.

Consider a 100 ms timing window. Its practical difficulty depends on frame rate, input processing, network conditions and the rules used to resolve the action. A reported 100 ms round-trip delay doesn't necessarily mean every player action is delayed by exactly 100 ms. Measure what the player experiences under controlled conditions.

Don't solve a disagreement about intended rules by asking engineering to make the network faster.

### Distinguish visible readiness from accepted readiness

A fictional two-player repair requires both participants to be ready. A's local interface shows a ready state immediately after input. The authoritative result arrives later. B may select Start while A's readiness request is still pending.

Define the difference between a local request, an accepted readiness state and an accepted start. For this fixture, Start succeeds only when both readiness states have been accepted by the authority.

| Event | Authoritative state | Permitted result |
|---|---|---|
| A requests ready locally | A not yet ready | Show pending feedback |
| B requests start | A still not ready | Reject or defer under declared policy |
| A's readiness is accepted | Both ready, assuming B already accepted | Start becomes eligible |
| Start is accepted | Activity begun | Do not repeat start on duplicate acknowledgment |

A responsive interface need not pretend that a requested state is already shared. It can acknowledge the input locally and distinguish pending status from confirmation. The particular visual treatment depends on the pace and importance of the interaction.

Test a rejected readiness request, delayed confirmation, a participant withdrawing readiness and a disconnect during start. Decide whether a pending start automatically retries or requires another deliberate input. Automatically committing after conditions change may surprise a player who no longer intends to begin.

Work with engineering to establish the authoritative transition and correction behavior. Design should specify what the player can reasonably infer from the interface and which commitments are legal. A local animation or indicator is not a substitute for that contract.

## Test state changes under stress

Include duplicate requests, delayed requests, disconnects during a reward grant, two players using the same object and a correction after a locally predicted action. Check both views against the authoritative result. Discuss timing budgets, recovery behavior and failure feedback with engineering and QA.

See [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Mechanics Rules and Game State]], [[Game Design/Combat Design/Attack Timing and Commitment\|Attack Timing and Commitment]], [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared Objectives and Resources]] and [[Game Design/Multiplayer Design/Multiplayer Playtesting\|Multiplayer Playtesting]].

## Separate immediate feel from confirmed consequences

A responsive melee game can play the swing animation as soon as the local input is accepted. Whether the swing damages a remote opponent may need to be resolved by an authoritative simulation. Those are different moments.

| Interaction | Immediate feedback example | Confirmed consequence |
|---|---|---|
| Movement | Local movement and camera response | Authoritative position and correction |
| Attack | Swing animation and input feedback | Damage, target reaction and result |
| Item pickup | Request or pending indicator | Ownership and inventory change |
| Objective claim | Capture attempt progress | Score recorded once |

The local feedback shouldn't promise an outcome that the game might reject. Decide with engineering how to represent a correction. For example, play the attack's ordinary swing sound locally but reserve a distinct hit confirmation for the accepted damage result. The exact approach depends on the game's networking model and feel goals.

## Understand the timing budget

Consider a deliberately simplified server-authoritative action. The client sends a request at time 0. One-way travel to the server takes 40 ms, processing takes 10 ms and the return trip takes 50 ms. Confirmation arrives at 100 ms, before any extra display delay. If the next rendered frame adds 8 ms, the player sees it at 108 ms.

```mermaid
flowchart TD
    A["Input at 0 ms"] --> B["Server receives at 40 ms"]
    B --> C["Resolve at 50 ms"]
    C --> D["Client receives at 100 ms"]
    D --> E["Display at 108 ms"]
```

These are fictional values, not a latency target. Real paths can be asymmetric, processing may wait for simulation updates and local prediction can change the time at which the player sees an expected result. A simulation running 60 updates per second has a nominal interval of about 16.7 ms, but that doesn't establish the entire input-to-display delay. It also doesn't mean replication messages arrive at 60 updates per second.

Lag compensation may evaluate a past state under defined limits rather than the state visible to the server at receipt time. This can change how a hit feels to both the shooter and the target. Matt deWet and David Straily discuss competing timing perspectives in [*Peeking into VALORANT's Netcode*](https://www.riotgames.com/en/news/peeking-valorants-netcode) (Riot Games, 2020). Their game's solutions aren't universal defaults.

## Write network acceptance criteria

For each feature, agree on the expected behavior with engineering. Identify which result is authoritative, what the player sees before confirmation, how rejected requests recover and what happens if the connection disappears halfway through. Test clean connections, delay, variation and packet loss using agreed profiles. Epic's [*Network Emulation*](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-network-emulation-in-unreal-engine) documentation describes tools for simulating lag and packet loss in Unreal Engine.

Use [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] for timing rules and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]] for local control response. Designers should describe the experience and verify it with engineering, not promise that every machine sees everything at exactly the same time.

## Choose the shared result before discussing replication

Consider a separate multiplayer extension of [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]]. Two players can both attempt to restore the same relay. Assume they share one pool of two charge and the objective is to restore the relay once for the team. This is not a rule of the single-player exercise.

The team must decide what happens when both requests arrive close together. For this example, accept the first eligible request processed by the gameplay authority. A second simultaneous request must not spend the charge or restart the attempt. If the accepted attempt is cancelled, the relay returns to Ready with both units of charge still available. If it completes, the charge becomes zero and the restored state is shared.

Engineering determines request ordering, authority, replication and how predicted presentation is corrected. Design decides whether the second player can help, wait or attempt later. UX needs a readable indication that the other player is already restoring. Audio and world presentation should agree with the committed result.

Do not promise a fixed ordering based on what each player sees on their screen. Test concurrent requests and supported network conditions with the engineers and QA. See [[Game Design/Multiplayer Design/Shared Objectives and Resources#Make concurrent resource spending a design decision\|the shared resource example]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces#Agree on the committed result\|the original contract]].

## Further reading

- Epic Games, [*Networking Overview for Unreal Engine*](https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine) and [*Networking and Multiplayer in Unreal Engine*](https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-and-multiplayer-in-unreal-engine), versioned product documentation. Useful for seeing how one engine approaches these concepts.

Network assumptions that are not yet verified belong in [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk\|development dependencies and risk]]. The designer specifies player-facing behavior while engineering evaluates the technical approach.

The [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs contract]] helps clarify intended movement and camera responses before discussing network behavior with engineering.

Agree how [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI simulation detail]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental state]] affect authoritative gameplay with the relevant engineering owners.

Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|gameplay contracts]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|message ordering]] to define accepted requests and confirmed results. The networking implementation remains an engineering design question.

## Separate a predicted interaction from a confirmed shared result

Two players reach the same pickup. Each client can show immediate feedback that its local request was sent, but the game must establish one shared ownership result if the item is exclusive.

```mermaid
flowchart TD
    A["Two pickup requests"] --> B["Resolve shared ownership"]
    B --> C["Accepted player"]
    B --> D["Other player"]
    C --> E["Confirmed inventory grant"]
    D --> F["Reconcile local feedback"]
```

Define whether the losing player sees an attempted grab, a brief pending state or a rejection cue. Don't promise the item in a permanent inventory display before the result is established unless the feature has a clear reconciliation policy.

Test near-simultaneous requests under representative network conditions with engineering and QA. Verify that exactly one grant exists and both players eventually agree on ownership. This diagram specifies an outcome, not a transport or replication architecture.

## Test the age of the information used for a decision

A cooperative transport game shows the next departure window to both players. A route report is generated at simulation time 1000 ms and remains useful for 200 ms. A participant needs 80 ms after seeing it to choose and submit an action. Assume submission then takes 40 ms to reach the authority, with no other processing or presentation delay.

| Report delivery delay | Report age at accepted request arrival | Within the example window? |
|---:|---:|---|
| 20 ms | 140 ms | Yes |
| 60 ms | 180 ms | Yes |
| 80 ms | 200 ms | No |
| 100 ms | 220 ms | No |

This fixture uses an end-exclusive window: the request must arrive before simulation time 1200 ms. The 80 ms delivery delay leaves enough time for the participant to submit, but not enough for the request to reach the authority before expiry.

The relevant question is not simply whether the report arrives. It is whether the participant receives information early enough to make the intended decision under the actual evaluation rule.

A game could publish the report earlier, extend the window, allow a fresh request for current information or use another agreed timing contract. Those alternatives affect the mechanic differently. Do not treat the values in this example as recommended network budgets.

Ask engineering to establish which clocks and events are comparable. Designers should not subtract unrelated client timestamps as though they share a common timebase. QA can then record the observed delivery, input and authoritative resolution against the agreed fixture.

See [[Game Design/Multiplayer Design/Player Communication|information lifetime]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|timing contracts]].
