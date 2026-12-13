---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-hint-systems/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on optional guidance that helps players recover without unnecessarily solving the puzzle for them.

Someone's been looking at the right door for several minutes. They know it needs power, but they haven't realized that the lift no longer needs power once it reaches its destination. A message telling them to "find a power source" isn't useful. They already know that. [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention\|Cognitive load]] helps identify whether a player needs a reasoning hint or a more readable presentation of information they already have.

The hint needs to address the missing piece of understanding.

## Design a hint ladder

A hint ladder is a sequence of increasingly specific guidance. The player chooses how far along it to go. For the circuit example, one battery can power either a lift or a door, but not both at once. The lift stays at its destination after power is removed. Both sockets are reachable from the upper landing once the lift arrives, and the battery can be retrieved from the lift socket. The player needs to reach that landing and power the door.

| Level | Hint |
|---|---|
| Orientation | Inspect both sides of the power panel. |
| Relationship | The diagram shows which socket powers the lift and which powers the door. |
| Rule reminder | The lift stays raised without power. The door needs the battery in its own socket. |
| Next action | Try moving the battery from the lift socket to the door socket. |
| Solution | Give the full sequence, if requested and appropriate. |

Not every puzzle needs every level. The earlier hints should help someone continue thinking, not merely repeat the objective or tell them a position they can already see.

## Base the hint on the current state

A canned hint telling someone to place an object on a switch may be wrong if they've already done that. Check the player's actual progress against the conditions the hint assumes. In a multi-solution puzzle, guidance should be valid for the current arrangement or clearly explain how to return to a known state.

Make hints available on demand when possible. Time-based prompts can help some players, but time spent looking at a puzzle is not evidence of being stuck. They may be planning, away from the controls or using an accessibility tool. Let them disable or delay unsolicited help.

Write short hints with a clear referent. Test whether they reveal enough to produce a useful next action. A hint that names a different object than the player-facing UI introduces another problem.

If players regularly need the first hint to recognize a required object, fix the object or presentation rather than treating the hint as the solution to that design problem.

See [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]], [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle Playtesting]] and [[Game Design/Puzzle Design/Puzzle Accessibility\|Puzzle Accessibility]].

## Give a hint for the player's current state

In [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]], a player who hasn't collected either seal might need help recognizing that Circle mode leaves the southern seal accessible. A player who already has that seal needs a different hint.

| Current state | Possible next hint |
|---|---|
| Circle, neither seal | Check which seal can be reached in Circle mode. |
| Circle, southern seal collected | Inspect the switch. |
| Triangle, southern seal collected | Check which northern gates are now available. |
| Both seals collected | Find an open route to the exit. |

These hints assume the baseline puzzle and unlimited actions. They don't claim to provide the shortest route from every cell. If the player has used a different collection order, evaluate that state rather than selecting a message from an assumed walkthrough.

A solver can find a legal next step, but a useful hint may instead identify the relationship that player hasn't noticed. Offer a direct next action only when the requested assistance calls for it.

See [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]] and [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]].

## Give the smallest hint that repairs the missing knowledge

A player might need to know where to look, which relationship matters or how to carry out a step. Those are different hints. In Relay Workshop, a first hint could point out the load labels. A stronger one could ask what the active loads add up to. Only the last hint needs to identify a valid combination.

After a hint, offer another situation that uses the same rule without the hint. Don't count completing the suggested move as independent understanding. See [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Relay Workshop]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Testing Player Understanding]].

## Check the hint against the remaining budget

In the nine-action Switchyard Nine variant, take A, D, G, H, E. Four actions have been spent and the southern seal has been collected. Five remain. A direct requested next-action hint can recommend toggling at E. The sequence Toggle, F, C, F, I fits the budget exactly.

If the player moves from E back to D instead, only four actions remain. They can't complete the puzzle from that state within the limit. Telling them to inspect the switch would send them toward an impossible solution. Offer the documented restart instead, and explain that there aren't enough actions remaining.

For the unlimited baseline, the same detour doesn't prevent completion. Include the active rule variant and remaining actions when deciding which hint applies. See [[Game Design/Puzzle Design/Puzzle Design Practice Exercise#Check the remaining action budget at a decision|the budget example]] and [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset|recovery]].


## Distinguish a shortest-route hint from a reasoning hint

In Switchyard Nine, a solver can calculate the minimum remaining action count from the player's current state. It can also identify which legal actions lead to states with one fewer required action.

That information is useful for an optional solution guide. It does not necessarily reveal which relationship the player has failed to understand.

```mermaid
flowchart TD
    A["Inspect current puzzle state"] --> B{"Can a goal still be reached?"}
    B -->|No| C["Explain recovery or restart"]
    B -->|Yes| D["Identify missing understanding"]
    D --> E["Offer relevant rule or clue"]
    E --> F["Provide next action only if requested"]
```

The missing understanding may not be identifiable from state alone. A player standing at a switch could be planning, exploring, confused by the mode indicator or deliberately attempting a longer route. The hint system should avoid pretending it knows the player's thoughts.

Provide a ladder that begins with relevant information and escalates to explicit assistance if the player requests it. If the player has already collected the southern seal, a hint about how to obtain that seal is unnecessary.

When an action budget exists, verify that any recommended next action leaves a winning continuation. In unlimited mode, an optimal route is not the only legitimate route.

Record the hint level and the state in which it was offered. See [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces|remaining-action distances]] and [[Game Design/Puzzle Design/Puzzle Playtesting|assistance records]].

## Make repeated hints useful without escalating automatically

A player requests a hint about a gate, reads it, then closes the panel to inspect the room. Reopening the hint should not necessarily reveal the answer. The player may simply need to reread the original information.

Separate reviewing the current hint from requesting more assistance. Preserve the current hint level while the relevant puzzle state remains valid. If the player solves part of the puzzle, update the content to reflect the remaining problem.

Test opening, closing and reopening the hint; requesting escalation explicitly; and changing the puzzle state between requests. Record whether the player received a reminder, a stronger clue or a direct solution. This makes assistance data more meaningful than a single hint count.

See [[Game Design/Puzzle Design/Puzzle Playtesting|puzzle playtesting]].

## Further reading

- Randy Smith, [*Helping Your Players Feel Smart: Puzzles as User Interface*](https://www.gdcvault.com/play/1333/Helping-Your-Players-Feel-Smart), GDC (2009).

## Verify that an action hint preserves a winning continuation

Consider a small deterministic puzzle with five states: Entry, Junction, Relay, Alcove and Goal. Every move costs one action. Entry leads to Junction. From Junction the player can activate Relay or inspect Alcove. Relay leads to Goal. Alcove leads back to Junction. Reaching Goal ends the attempt. The only legal moves are those described here.

At Junction, the player has two legal choices. Their remaining minimum completion costs, including the recommended action, are two actions through Relay and four through Alcove.

| Actions remaining at Junction | Relay recommendation | Alcove recommendation |
|---:|---|---|
| 1 | Cannot finish within budget | Cannot finish within budget |
| 2 | Preserves a solution | Cannot finish within budget |
| 3 | Preserves a solution | Cannot finish within budget |
| 4 | Preserves a solution | Preserves a solution |

If the player requests help finding evidence in Alcove, the hint system should not recommend entering it when only two actions remain unless it also explains that doing so sacrifices the current attempt. An unlimited-action variant does not have that conflict.

A hint can be legal without being appropriate to the active completion or mastery requirement. Check the state, the remaining budget and the rule variant before displaying action-specific guidance. If the player has already exhausted the completion budget, offer the documented recovery policy rather than promising that the next action will solve the puzzle.

For a reasoning hint, describe the relevant relationship without necessarily selecting an action. The shortest route is not automatically the most educational route. See [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces|remaining solution distances]] and [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset|recovery policies]].
