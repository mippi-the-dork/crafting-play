---
{"dg-publish":true,"permalink":"/game-design/learning-game-design/cross-discipline-design-practice-exercise/","dg-note-properties":{},"title":"Cross-Discipline Design Practice Exercise"}
---

> **Status: Needs Polish.** Working chapter with a practical exercise or study activity.

## Signal Crossing

A player has to restore a relay and leave a small industrial site. The exercise combines world navigation, an interaction contract, a limited resource and the information needed to make a choice. The model is deliberately small enough to test by hand.

Start at Camp with 2 charge. Locations are Camp (C), Fork (F), Workshop (W), Relay (R) and Exit (E). All connections are bidirectional when available, and movement costs one abstract action. There is no movement timing, randomness or combat in this model.

```mermaid
flowchart TD
    C["Camp"] --- F["Fork"]
    F --- W["Workshop"]
    F --- R["Relay"]
    W --- R
    R ---|"Relay restored"| E["Exit"]
```

## Define the rules

| Action | Rule |
|---|---|
| Move | Follow one available connection. |
| Recharge | At W, if charge is below 2, set it to 2. Costs one action. |
| Restore | At R, if relay is not restored and charge is at least 2, spend 2 and set restored true. Costs one action. |
| Inspect | At any place, read current charge and relay state. Free in this model, no state change. |

Track location, charge and restored. The start is (C, 2, false). The relay and exit gate do not reset. At E with restored true, the objective is complete. Invalid requests change nothing and don't count as actions. Movement is unavailable after reaching E in this exercise. You can stop at completion.

A new player should be able to tell the exit requires the relay, how much charge they have, and what the workshop does. Don't assume the diagram is their in-game map. Design cues for the actual prototype.

## Compare two routes

Find a route with and without the workshop, then count moves and restore actions. Repeat with one starting charge.

> [!EXAMPLE]- Reveal the routes
>
> | Route | Actions |
> |---|---:|
> | C, F, R, restore, E | 4 |
> | C, F, W, R, restore, E | 5 |
>
> The workshop is optional with full starting charge. Change the starting charge to 1 for a second variant. Now the player needs to recharge, and the shortest valid route is C, F, W, recharge, R, restore, E (6 actions).

## Make the prototype

- **World design:** sketch the five spaces and distinguish available routes from conditional routes. Read [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|topology]].
- **Systems design:** make charge and relay state visible. Use [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|resource flows]] to check the charge changes.
- **Technical design:** implement the restore request only once. Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] to define the accepted result.
- **UX and level design:** communicate the exit gate and workshop before the player commits to an approach. Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|wayfinding]] and [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|teaching]].

If you build it in an engine, use [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] to check how the player navigates the five spaces. The abstract action costs don't predict travel time.

## Test the rules and the experience

Verify that every reachable nonterminal state has some route to completion in both variants. Check that charge stays between 0 and 2, restoring cannot repeat, and the exit cannot be entered before restoration. The graph and rule table are authoritative.

Then watch a player enter the fork without telling them which route to take. Can they explain what the exit needs? Can they find where to recharge when the starting charge is 1? If they don't understand the gate, change its communication before changing the resource rule. Record one observation and one follow-up test.

These are two separate kinds of evidence. A valid graph doesn't prove that someone understands the map. Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|rule checks]] and [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|player testing]] for each.

## Variant: give the shortcut a resource cost

Start with the second variant, at Camp with 1 charge. Keep the original rules and graph except for the connection between Workshop and Relay. That connection now costs one charge whenever the player traverses it in either direction. It can only be used if the player has at least one charge. All other connections retain their original conditions.

The ordinary Restore action still needs two charge. The workshop still restores charge to two and costs one action when used. No other rule changes.

Before running the model, predict whether the shortest route changes and whether the player can still recover from a poor choice.

```mermaid
flowchart TD
    C["Camp"] --- F["Fork"]
    F --- W["Workshop"]
    F --- R["Relay"]
    W ---|"Costs 1 charge"| R
    R ---|"Restored only"| E["Exit"]
```

The fork route doesn't consume charge. The direct workshop-to-relay connection is shorter in movement actions, but it now has a cost that might prevent the player from restoring the relay.

> [!EXAMPLE]- Worked route
> C, F, W, Recharge, F, R, Restore, E takes seven actions. The player enters Relay with two charge, spends both to restore it, and exits.
>
> The shorter path from Workshop straight to Relay leaves only one charge, so Restore is rejected. The player can return through Fork to Workshop, recharge, then take the free-charge route.

### Check the new rules before making the level

- [ ] Starting with one charge, the exit can be reached.
- [ ] The Workshop to Relay shortcut consumes exactly one charge in either direction.
- [ ] An attempted crossing without charge doesn't move the player.
- [ ] Restore still requires two charge, and can't happen twice.
- [ ] Every reachable nonterminal state has a path to completion.
- [ ] The exit can't be entered before restoration.

Now separate the problems by discipline.

| Discipline | Design question |
|---|---|
| Systems | Is saving a movement action worth spending charge? |
| Level | Can a player recognize the cost before taking the shortcut? |
| UX | Is there a readable explanation when Restore fails? |
| Technical | Is movement committed only when the charge cost can be paid? |
| Narrative | Can the world explain why that particular connection drains charge? |

In this version, the shortcut is a trap for the mandatory goal before restoration rather than a useful pre-restoration trade-off. It may become useful under a different rule or optional goal, but don't pretend that it is already a balanced choice. That's a design finding.

Test a communication change without changing the charge rule first. Then try a second model with a different resource cost or an optional benefit and check the routes again. See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful trade-offs]], [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|wayfinding]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|reachability]] for the relevant concepts.

Keep your two variants separate. Save the rules, route table and test observations so another designer can reproduce the result.

See [[Game Design/Learning Game Design/Learning Game Design\|Learning Game Design]] for suggested starting points.

## Production variant: take Signal Crossing into a playable build

The earlier paper exercise remains unchanged. This is a separate playable variant using the original free movement connections and the one-charge starting condition. Do not use the costly shortcut variant for these tests. The player needs to visit the Workshop, recharge to two, restore the Relay and leave through Exit.

The player should understand where to go, what resources are needed and why the exit becomes available. The player is not being tested on their ability to wait for an animation.

### Agree on the gameplay contract

For this prototype, restoring the relay takes 1.2 seconds of uninterrupted interaction. That is an example starting value for tuning, not a recommended duration for every game. The interaction may be cancelled before completion by releasing the input or leaving the interaction range. The player must not spend charge or unlock the exit on cancellation.

| State | What the player can do |
|---|---|
| Ready | Request restoration with at least two charge and in range |
| Restoring | Continue or cancel the interaction |
| Restored | Use the exit, no further restoration requests |

At completion, verify the request still qualifies. Spend two charge, set the relay to Restored and make the exit available as one committed gameplay result. Temporary presentation progress is not persisted as a completed result. If the result can't be committed, return to Ready with no spend and communicate the reason. For the single-player prototype, no other interaction spends charge during restoration.

```mermaid
flowchart TD
    A["Ready"] -->|Valid request| B["Restoring"]
    B -->|Cancel or fail| A
    B -->|Commit| C["Restored"]
```

Rejected requests leave the current gameplay state unchanged. Repeated requests during restoration must not restart the interaction or spend resources. A second request after completion must not restore it again. Stop and restart the prototype from the initial state for another attempt.

### Give each discipline a useful problem

Each row is a responsibility in this example, not a mandatory studio job title. A small team may have one person filling more than one role.

| Owner | Deliverable |
|---|---|
| Design | Intended decision, charge rules, interruption and completion conditions |
| Engineering | Reliable state transitions and result events |
| Level design | Readable Workshop, Relay and Exit routes |
| Animation and art | Interaction progress and a readable restored device |
| Audio | Distinct accepted, cancelled and completed cues |
| UX and accessibility | Costs, availability, alternate feedback and supported inputs |
| Narrative | Objective wording that follows the actual restored state |
| QA | Reproducible tests for valid and invalid attempts |
| Production | Integration plan, dependencies and scope decisions |

Design can make a temporary animation or cue to test the behavior. That does not require design to own final animation, sound mixing or the runtime implementation. Discuss how much precision each team needs and share a test map before implementing the final assets.

### Run three integration reviews

**Review 1: the rules.** Use a rough relay model and temporary feedback. Approach with one charge, reject the request and recharge at Workshop. Start restoration with two charge, cancel, then retry and finish. Confirm the gate and charge agree with the committed result. Check repeated requests both during and after restoration.

**Review 2: the communication.** Replace placeholder cues with representative ones. Without telling a new player the solution, see whether they understand that the Workshop supplies charge, that a restoration is in progress and that the gate is open after completion. Test with sound unavailable and with supported input settings. If the player completes the interaction but cannot explain the gate state, treat that as a separate design question.

**Review 3: the handoff.** Ask another content author to place the relay and its exit connection in a second small layout, using the agreed setup guide. Make sure the original and new relay instances do not share restoration state by accident. Save and reload only settled states in this prototype. Testing saving during an active interaction is outside the current scope and would need an explicit rule before shipping a game that supports it.

Use [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA#Exercise: build a relay acceptance matrix\|the relay acceptance matrix]] for a repeatable functional test and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness#Hand off the second placement\|the handoff test]] before treating this as reusable content.

### Change one condition after integration

Suppose the team wants to allow the player to let go of a button once restoration begins. This is a new interaction rule, not just an animation fix. Discuss whether the action should still cancel on leaving range, how a player stops an accidental activation, what supported hold and toggle modes mean, and how progress is presented.

Record the changed contract, affected partners, tests and evidence. Do not change the original paper exercise to hide the distinction. Compare the prototype versions before asking for production assets. See [[Game Design/Game Design Production and Collaboration/Managing Design Changes#Work through a shared rule change\|the rule change example]].

### Deliver the work

- A one-page feature contract, including excluded scope.
- A playable fixture or hand-executed state model for every functional case.
- One annotated player observation and a proposed follow-up test.
- A short list of ownership decisions and dependent work.
- A handoff record explaining how a second author can use the feature.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation#Copy-ready mechanic contract\|the mechanic contract]], [[Game Design/Playtesting Iteration and Evidence/Prototype Validation#Copy-ready prototype test card\|the prototype test card]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes#Copy-ready decision record\|the decision record]] instead of recreating those documents.

## Interactive exercise: test the route

Test the paper model above one action at a time. Start with one or two charge, and choose whether the Workshop to Relay connection costs charge. Changing either rule restarts the route. Inspect the shortest remaining path and try to reach Exit without wasting actions.

With one starting charge and free connections, the shortest route takes six actions: Fork, Workshop, Recharge, Relay, Restore, Exit. Enable the shortcut cost, then try the same route. It leaves one charge at Relay, so Restore cannot be completed. Return to Workshop, recharge and go through Fork instead. From a fresh start that free route takes seven actions.

This model counts abstract actions, not travel time. A valid shortest path does not prove that the player will recognize it in a real level. Compare [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|graphs and reachability]].

```play-lab
signal-crossing
```

## Interactive exercise: step through restoration

This smaller model isolates restoration from the route. Recharge supplies two charge as if the player had visited Workshop. Start requests restoration, and Advance adds 0.3 seconds of uninterrupted interaction. Four steps commit the restoration. Cancel or Leave range returns a pending attempt to Ready without spending charge.

Try to start with one charge, then recharge, start, advance twice and cancel. The relay is not restored and both units of charge remain. Start again, advance four times and try another request. The exit is now available, zero charge remains and the commit count is one.

These buttons intentionally expose rejected requests and step through logic rather than simulating actual controller input, animation or networking. Use [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA#Exercise: build a relay acceptance matrix\|the relay acceptance matrix]] for the corresponding test cases.

```play-lab
relay-restoration
```

## Inspect route eligibility and restoration progress

Signal Crossing now includes a schematic showing the current location and the authored connections, with a distinct label for the conditional shortcut cost. The exit remains conditional on restoration.

At the fork, predict the shortest remaining action count before moving toward the relay. Compare starting with one charge against starting with two, then enable the shortcut cost and repeat. A connected location is not necessarily an eligible destination.

Relay Restoration now shows four progress steps and a separate commitment count. Recharge, start, advance twice and cancel. Verify that the step indicators reset, charge remains two and no commit exists. Start again and advance four times. Only the final step spends charge and makes the exit available.

The two models isolate route planning and interaction commitment. They do not simulate the full integrated build. Use both to establish the rules before reviewing character, camera, controls, animation and level geometry together.

## Integration exercise: change a rule after the presentation is built

Use the separate production variant with free movement connections and one starting charge. The relay currently takes 1.2 seconds of uninterrupted interaction. Suppose the team proposes changing that duration to 0.9 seconds because players find the waiting period unnecessarily long.

The change is a hypothetical experiment, not a new rule for the original route or restoration models. Keep the two-charge cost, eligibility, cancellation policy and single committed restoration result unchanged.

| Test | Original duration | Proposed duration |
|---|---|---|
| Cancel at 0.8 s | No spend; Ready | No spend; Ready |
| Inspect uninterrupted attempt at 1.0 s | Restoring; no spend | Restored; two charge spent |
| Finish uninterrupted attempt at 1.2 s | Restored; two charge spent | Already Restored; no second spend |

Assume the simulation evaluates completion at the specified threshold and no competing interruption occurs at that same instant. If completion and interruption can coincide, establish their ordering before adding a boundary test.

Now write the smallest handoff that each discipline needs. Engineering needs the changed threshold and preserved commitment contract. Animation, audio and UX need to synchronize progress and completion feedback with the actual result rather than the previous duration. Level design needs to know whether the shorter commitment alters a relevant encounter or route. QA needs both the changed outcomes and the preserved invariants.

Test the gameplay result before judging the presentation. A progress cue that finishes at 0.9 seconds while the gate remains unavailable until 1.2 seconds is not evidence that the intended contract changed successfully.

For a player test, compare the two builds with equivalent rules and feedback apart from the duration and its necessary synchronization. Observe abandonment, repeated requests and comprehension separately from completion time. A shorter interaction is not automatically a better experience.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|change contracts]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression fixtures]] to document the experiment.

## Interactive exercise: Restoration Change Contract

```play-lab
restoration-comparison
```

Compare the original 1200 ms duration with the proposed 900 ms duration. Move the observation time across both thresholds, then schedule a cancellation. Each configuration begins with an eligible attempt and two charge. This comparison uses integer milliseconds and assumes completion wins a same-time cancellation; the original written production variant does not prescribe that ordering. At 900 ms, a cancellation therefore cancels the original attempt but not the proposed one. The exercise is a snapshot model, not a real-time input or animation simulation. It does not modify either existing interactive tool.
