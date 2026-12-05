---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/technical-design-practicum/","dg-note-properties":{}}
---

> **Status: Under Review.** Original timed interaction contract exercise.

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

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].
