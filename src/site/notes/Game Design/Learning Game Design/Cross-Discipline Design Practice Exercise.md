---
{"dg-publish":true,"permalink":"/game-design/learning-game-design/cross-discipline-design-practice-exercise/","dg-note-properties":{},"title":"Cross-Discipline Design Practice Exercise"}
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
