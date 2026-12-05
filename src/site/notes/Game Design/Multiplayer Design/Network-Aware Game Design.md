---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/network-aware-game-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working introduction to network constraints from a game designer's perspective. Implementation belongs to the engineering team.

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

## Test state changes under stress

Include duplicate requests, delayed requests, disconnects during a reward grant, two players using the same object and a correction after a locally predicted action. Check both views against the authoritative result. Discuss timing budgets, recovery behavior and failure feedback with engineering and QA.

See [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Mechanics Rules and Game State]], [[Game Design/Combat Design/Attack Timing and Commitment\|Attack Timing and Commitment]], [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared Objectives and Resources]] and [[Game Design/Multiplayer Design/Multiplayer Playtesting\|Multiplayer Playtesting]].

## Further reading

- Epic Games, *Networking Overview for Unreal Engine* and *Networking and Multiplayer in Unreal Engine*, versioned product documentation. Useful for seeing how one engine approaches these concepts.

Network assumptions that are not yet verified belong in [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk\|development dependencies and risk]]. The designer specifies player-facing behavior while engineering evaluates the technical approach.

The [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs contract]] helps clarify intended movement and camera responses before discussing network behavior with engineering.

Agree how [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI simulation detail]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental state]] affect authoritative gameplay with the relevant engineering owners.

Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|gameplay contracts]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|message ordering]] to define accepted requests and confirmed results. The networking implementation remains an engineering design question.
