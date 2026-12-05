---
{"dg-publish":true,"permalink":"/game-design/learning-game-design/cross-discipline-design-practicum/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with a practical exercise or study activity.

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

| Route | Actions |
|---|---:|
| C, F, R, restore, E | 4 |
| C, F, W, R, restore, E | 5 |

The workshop is optional with full starting charge. Change the starting charge to 1 for a second variant. Now the player needs to recharge, and the shortest valid route is C, F, W, recharge, R, restore, E (6 actions).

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

See [[Game Design/Learning Game Design/Learning Game Design\|Learning Game Design]] for suggested starting points.
