---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/technical-design-practice-exercise/","dg-note-properties":{},"title":"Technical Design Practice Exercise"}
---

> **Status: Needs Polish.** Original timed interaction contract exercise.

## Capacitor Lock

Design a door operated by a charged tool. Test the rule contract with paper or a tiny script before you build animation or effects.

State is (charge, remaining, unlocked). Charge starts at 2, remaining starts at 0, unlocked starts false. Each step is one abstract decision tick. Valid state values for charge and remaining are integers from 0 to 2.

## Rules

Receive one command per tick. Apply the first matching rule, then run the end-of-tick update.

| Command | Condition and operation |
|---|---|
| Start | If not unlocked, remaining = 0 and charge >= 1, spend 1 charge and set remaining = 2. |
| Cancel | If remaining > 0, set remaining = 0. Spent charge is not refunded. |
| Recharge | If remaining = 0 and not unlocked, add 1 charge up to maximum 2. |
| Wait | No change from the command. |

Invalid commands make no change and still allow the tick to pass. After the command, if remaining > 0 reduce it by 1. When it reaches 0 through that countdown, unlock the door and set remaining to 0. Cancel setting remaining to 0 doesn't unlock it. Unlocked is permanent, and every command leaves that state unchanged.

| Step | Command | Expected state |
|---:|---|---|
| 0 | Initial | 2, 0, false |
| 1 | Start | 1, 1, false |
| 2 | Cancel | 1, 0, false |
| 3 | Start | 0, 1, false |
| 4 | Start (rejected, busy) | 0, 0, true |
| 5 | Recharge (rejected, unlocked) | 0, 0, true |

The lock's end-of-tick states are summarized here. Ready and Charging also depend on the charge value. The transition table, including rejected commands, is the full rule set.

```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Charging: Valid Start
    Ready --> Ready: Recharge or no change
    Charging --> Ready: Cancel, no refund
    Charging --> Unlocked: Countdown completes
    Unlocked --> Unlocked: Any command
```

## Test boundaries

Enumerate every reachable state and all four commands. Check charge bounds, countdown bounds, permanence and that completion can only occur through the countdown. A second Start while busy cannot spend another charge. Verify that from every nonterminal state there is some sequence that unlocks the door. Save and restore all three fields at the end of a tick and check that the next command produces the same result.

The model doesn't describe simultaneous commands, animation, real time, interruptions from other systems or save-file transactions. Write an extra contract before introducing any of them. [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|timing]], [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|contracts]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|test fixtures]] are useful while you implement the rules.

## Add competing commands without changing the countdown

The baseline receives one command per tick. Extend it to receive a set of distinct command requests. Each tick may contain any subset of Cancel, Start and Recharge, including an empty set. An empty set selects Wait.

For this variant, choose one command using the priority Cancel, then Start, then Recharge. All other requests in that tick receive a superseded result. Apply only the chosen command using the original eligibility rules, even if it is rejected. No lower-priority command is tried afterward. Then perform the original end-of-tick countdown exactly once.

| Tick | Submitted commands | Chosen | End state |
|---:|---|---|---|
| 0 | None | Initial | 2, 0, false |
| 1 | Start, Recharge | Start | 1, 1, false |
| 2 | Start, Cancel | Cancel | 1, 0, false |
| 3 | Start | Start | 0, 1, false |
| 4 | Start, Recharge | Start (busy) | 0, 0, true |
| 5 | Cancel | Cancel (unlocked) | 0, 0, true |

Notice tick 4. The Start command fails because the lock is busy, but the countdown completes on the same tick. The command result and the completion event are different outcomes.

```mermaid
flowchart TD
    A["Collect command set"] --> B["Choose by priority"]
    B --> C["Resolve chosen command"]
    C --> D["Advance countdown once"]
    D --> E["Report command and state results"]
```

With the baseline starting state, there are seven reachable end-of-tick states. The three possible submitted commands have eight subsets. Enumerating every reachable state against every subset gives 56 state and input cases.

Record a command outcome separately from the unlock event in a small test script. Verify that a rejected command doesn't spend charge, that a superseded request doesn't execute, and that a tick can't generate a second unlock after completion.

This is one authored policy, not a claim that Cancel should always win in games. Try changing priority or selecting the first eligible command instead. Those alternatives need their own trace and tests. A real multiplayer implementation would also need an authority and timing rule for collecting requests. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]].

## Variant: restore the lock between ticks

Use the original one-command rules. Save the complete state after tick 1, when Start has spent one charge and the remaining countdown is 1. The saved state is (1, 1, false). Restore that state in a fresh instance before submitting the next command.

| Next command | Expected end state |
|---|---|
| Wait | 1, 0, true |
| Start | 1, 0, true |
| Cancel | 1, 0, false |
| Recharge | 1, 0, true |

Start and Recharge are rejected while busy, but the countdown completes as normal. Cancel prevents completion. No restored instance spends another charge merely because it loaded an in-progress action.

### Verify restoration

- [ ] Restoring records does not advance the clock.
- [ ] State after restore matches the saved state.
- [ ] The next command and countdown match uninterrupted execution.
- [ ] Restoring an already unlocked state does not emit a new unlock event.
- [ ] Invalid saved combinations are rejected or normalized under a documented policy.

> [!EXAMPLE]- Challenge: compare every reachable state
> There are seven reachable end-of-tick states under the original rules. For each state and each of the four commands, compare the restored model with the uninterrupted model. That gives 28 comparisons.

This is a test of the rule model, not proof of reliable file storage. See [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|persistent state]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|test fixtures]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

## Variant: distinguish command rejection from tick completion

Keep the original one-command rules. Add an observation record for each tick containing the chosen command, whether it was accepted, charge spent and whether an unlock event was emitted. Wait is always an accepted no-op in this variant; other commands after unlocking are rejected. Recharge at maximum charge is accepted but changes nothing. No observation changes the underlying state rules.

| Starting state | Command | Accepted? | Charge spent | Unlock event? | Ending state |
|---|---|---|---:|---|---|
| (2, 0, false) | Recharge | Yes | 0 | No | (2, 0, false) |
| (2, 0, false) | Start | Yes | 1 | No | (1, 1, false) |
| (1, 1, false) | Start | No | 0 | Yes | (1, 0, true) |
| (1, 1, false) | Cancel | Yes | 0 | No | (1, 0, false) |
| (1, 0, true) | Wait | Yes | 0 | No | (1, 0, true) |

A rejected Start can occur on the same tick as a successful unlock. The interaction prompt can communicate that a new operation was rejected while the door's feedback responds to completion of the previous one.

```mermaid
flowchart TD
    A["Resolve command"] --> B["Record command outcome"]
    B --> C["Advance countdown"]
    C --> D["Record unlock if newly completed"]
    D --> E["Publish state and observations"]
```

Enumerate the seven reachable states and four commands. Across the resulting 28 cases, exactly six emit an unlock event and exactly two spend charge. Verify that no case does both: a successful Start leaves one tick remaining, and completion occurs later. Loading an unlocked state must not recreate the historical event.

> [!EXAMPLE]- Challenge: find every completion case
> The two reachable charging states have zero or one charge and one tick remaining. Start, Recharge and Wait advance the countdown in each. Cancel does not. That gives six completion cases.

The observation record is an educational fixture, not a prescription for an event bus or a real-time engine. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event ordering]] and [[Game Design/Technical Game Design/Debugging Gameplay Behavior|debugging gameplay behavior]].

## Extension: distinguish an accepted command from a changed state

Return to the Capacitor Lock variant above. An accepted Recharge at maximum charge doesn't change the state, and an accepted Wait can advance an existing countdown. These are not equivalent observations.

Using the existing command and countdown order, start at (2, 0, false) and execute Recharge, Start, Wait, Wait.

| Command | Ending state | State changed? |
|---|---|---|
| Recharge | (2, 0, false) | No |
| Start | (1, 1, false) | Yes |
| Wait | (1, 0, true) | Yes |
| Wait | (1, 0, true) | No |

All four commands are accepted under the preceding variant; only the first Wait produces an unlock event. Compare three separate observations: command acceptance, state change and event emission.

Write an acceptance fixture that would fail if the initial Recharge granted an unlock, or if the last Wait replayed one. Don't change the original state machine to implement the observation. See [[Game Design/Technical Game Design/Debugging Gameplay Behavior|debugging traces]].

## Interactive exercise: Capacitor Lock

```play-lab
capacitor-lock
```

Start, save the state, then Start again. The second command is rejected but the original countdown completes and emits one unlock event. Restore and Cancel instead: the door remains locked and the charge already spent is not refunded. Save and restore do not advance the simulation; Commands processed counts all commands entered in this session, including those before restoration. Reset clears the session and saved state.

The tool implements the single-command observation variant above, not the competing-command variant. The saved state is an in-memory copy, not a disk save. If the tool is unavailable, reproduce the sequence with the tables above.
