---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/multiplayer-session-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on the boundaries of a multiplayer activity and the handling of interrupted participation.

A match doesn't begin at the first shot. It begins when people decide to join, select their roles and get ready. And the outcome isn't finished until the result has been recorded and the players know what happened. For generated sessions, [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|seeded generation]] considers how to repeat or inspect the content that participants received. See [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|error prevention and recovery]] for making the consequences of leaving a shared session understandable.

These transitions are part of the game.

## Define the lifecycle

| State | Typical decisions |
|---|---|
| Forming | Who can join, invite, select a role or change settings? |
| Ready | What must be true before the activity starts? |
| Active | Who can join, leave, pause or change roles? |
| Resolving | When are scores final and rewards determined? |
| Finished | Where do players go next? Can they stay grouped? |
| Interrupted | Can the activity resume, be replaced or end without a valid result? |

This is a design model, not a required implementation. A persistent world may have many activities at different stages instead of one global session state.

A four-person rescue mission requires a gate operator. That player disconnects. What happens if the gate is still shut? The team could wait for reconnection, transfer the role, use an alternate route or end the activity. Choose a rule that respects the intended difficulty and doesn't depend on teammates guessing what happened.

A possible session lifecycle. Interruption and resume rules are authored decisions, not assumptions about the networking implementation.

```mermaid
flowchart TD
    A["Forming"] --> B["Ready"]
    B --> C["Active"]
    C --> D["Resolving"]
    D --> E["Finished"]
    C --> I["Interrupted"]
    I -->|Resume| C
    I -->|End| E
```

## Decide what empty seats mean

A late join may be welcome in a casual exploration session and inappropriate in a tournament match. A bot substitute might preserve a cooperative objective, but in a competitive mode it could change the conditions under which a result was earned.

Write explicit rules for:

- Readiness timeouts and role availability.
- Voluntary departure, AFK (away from keyboard) and connection loss.
- Rejoin windows, reserved seats and substitution.
- Host departure or service failure.
- Eligibility for rewards and recording results.

Don't assume a disconnect is voluntary. Make the resulting state clear and give people reasonable recovery paths where the format permits.

Suppose a turn-based activity normally waits for both requests. A separate timeout rule could submit Wait for an absent participant after a defined interval. That changes the game. Test whether deliberately waiting out the timer grants an advantage or harms a teammate.

Use [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]] for shared state and [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]] for disputed results. [[Game Design/Multiplayer Design/Multiplayer Playtesting\|Multiplayer Playtesting]] covers testing interruptions rather than only successful matches.

[[Game Design/Camera Movement and Traversal Design/Top-Down Side-Scrolling and Fixed Cameras\|Constrained camera design]] addresses the shared-view questions that arise when multiple players use one screen.

Scheduled events and mixed client versions introduce extra session lifecycle requirements. See [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]] and [[Game Design/Live Game Design and Operations/Live Event Design\|Live Event Design]].


A party may survive several sessions. Define who can stay together and how a group can end an unwanted interaction in [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]] and [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery\|Conflict Resolution and Group Recovery]].

