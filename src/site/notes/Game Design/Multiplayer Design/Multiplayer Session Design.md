---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/multiplayer-session-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on the boundaries of a multiplayer activity and the handling of interrupted participation.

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

### Specify when a seat can be reclaimed

Imagine a three-player expedition in which a disconnected participant's seat is reserved for thirty seconds. During that interval a substitute can operate the abandoned role, but a reconnecting participant retains the right to reclaim the seat. At expiration, the seat becomes available to a new participant.

```mermaid
flowchart TD
    A[Occupied seat] -->|Disconnect| B[Reserved seat]
    B -->|Reconnect in time| A
    B -->|Reservation expires| C[Open seat]
    C -->|New participant accepted| A
```

Use an explicit boundary: reconnect requests must be accepted before the expiration instant. At exactly thirty seconds the reservation has expired. A new admission and an old reconnect cannot both acquire the same seat.

The diagram describes seat ownership, not character position or reward credit. Define those independently. A substitute may complete work during the absence, and the returning participant needs the current objective state rather than a copy of the state from before disconnection.

Test a reconnect immediately before expiration, exactly at expiration and after another participant has filled the seat. Also test a reconnect while the substitute is performing a committed interaction. Decide how control returns without repeating or discarding an already completed effect.

Thirty seconds is an arbitrary value for this fixture, not a recommended reconnect window. Choose the actual policy around the activity's duration, participation needs and tolerance for interruption. Engineering owns admission and session recovery mechanisms, while design specifies the experience and permitted outcomes.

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

## Specify interruption without guessing intent

A player disconnects during a four-person cooperative rescue. The team reaches a checkpoint while that player's character is gone. If a reconnect simply recreates the player at their original position, the character might appear behind a gate that is now permanently closed.

Define what state belongs to the session and what can be restored for the participant. The character may need to return at a safe checkpoint using their last authoritative equipment state. Record already earned rewards separately so a second join doesn't issue them again.

| Event | Example cooperative policy |
|---|---|
| Disconnect | Reserve seat for 60 seconds |
| Rejoin before expiry | Restore at supported safe location |
| Grace expires | Release seat and offer a substitute |
| Original player returns after expiry | Follow normal join rules, no duplicate seat |
| Session resolves while absent | Award only verified eligible participation |

These are hypothetical values. A competitive mode may need a very different policy. For this example, accept rejoin requests resolved strictly before the expiry time. At expiry, release the seat before resolving a competing rejoin. A later request follows ordinary join rules. A different game might choose a different boundary, but it must be explicit.

## Separate ending the match from ending the party

A player can finish a match and still want to stay with their friends. Another may want to leave without being placed into the next queue. Don't use one automatic transition for both decisions.

Test result submission, voluntary rematch and returning to a party after a match is voided. The transition into rewards needs its own failure handling. A client disconnecting on the results screen should not be the thing that determines whether its already earned reward persists.

Use [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] to write the boundaries.

For shared and single-player activity boundaries, see [[Game Design/Core Mechanics and Systems Design/Game Modes and Activity Transitions|Game Modes and Activity Transitions]].

## Separate a participant's seat from their permission to act

A two-player repair session allows a substitute to control an absent participant's technician. The original participant retains their seat during the reconnect window. The substitute does not acquire permanent ownership of that seat.

Suppose a repair takes three seconds. The substitute starts it at time zero, and the original participant reconnects at time two. Choose a handoff rule before implementing the transition.

| Handoff policy | Repair at time three | Returning participant |
|---|---|---|
| Cancel uncommitted repair | Not completed | Can start another action after handoff |
| Finish the current repair before handoff | Completed once | Waits until the repair resolves |
| Transfer control of the in-progress repair | Completes if its requirements remain satisfied | Continues the existing action |

Each policy can be reasonable, but they offer different recovery experiences. Under the second policy, the original participant regains admission immediately while control remains temporarily with the substitute. Under the third, the repair must retain its original identity rather than creating another request for the same effect.

Specify who can start a new action during the handoff. If a substitute begins another repair after the returning player has reclaimed control, that request should not be accepted under a single-controller rule. An already committed result, however, should remain part of the shared session.

Test the returning participant immediately before completion, at completion and afterward. Check the current objective, control permissions and resource costs from both perspectives. Work with engineering on the transfer mechanism and QA on interruption fixtures.

See [[Game Design/Multiplayer Design/Team Composition and Player Roles|role responsibilities]] and [[Game Design/Multiplayer Design/Network-Aware Game Design|authoritative action contracts]].
