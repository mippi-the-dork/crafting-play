---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/error-prevention-and-recovery/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on preventing unintended actions and giving players ways to recover.

The player meant to equip a weapon. They pressed the adjacent Salvage button and lost the weapon permanently. The interface performed exactly what the input requested, but it didn't support what the player intended to do.

A slip is often an execution error when a person's goal is correct. A mistake involves an incorrect plan or understanding. The distinction helps determine whether to improve control placement, explain the consequences or change the rule.

## Match safeguards to the consequence

| Action | Appropriate design consideration |
|---|---|
| Toggle a reversible setting | Show the new value immediately. |
| Equip a different item | Allow the previous choice to be restored easily. |
| Spend a rare resource | Show the cost and output before commitment. |
| Delete a save | Use an explicit, understandable confirmation. |
| Leave a shared session | Communicate effects on rewards and group progress. |

Don't add a confirmation to every interaction. Players can become accustomed to accepting dialogs automatically. Put safeguards where they prevent meaningful losses. For reversible actions, undo may be more useful than asking for permission each time.

### Make undo a defined action rather than a promise

A fictional equipment bench lets the player replace a tool immediately. The previous tool remains in storage, and no resource is consumed. The interface offers Undo until another equipment change occurs or the bench closes.

```mermaid
flowchart TD
    A[Equip new tool] --> B[Record previous tool]
    B --> C{Undo still eligible?}
    C -->|Yes| D[Restore previous tool]
    C -->|No| E[Explain unavailable undo]
```

Now imagine that the previous tool can be sold while the bench remains open. Undo cannot restore an item the player no longer owns unless the game explicitly supports reversing the sale as well. Recheck the relevant ownership condition before presenting or accepting Undo.

| Event | Expected undo behavior |
|---|---|
| Equipment changed once | Restore prior owned tool |
| Another equipment change | Replace previous undo record |
| Prior tool sold | Reject restoration without changing equipment |
| Bench closed | Clear this temporary undo opportunity |

These are proposed rules for this fixture, not a universal undo policy. A production game might maintain a deeper history or support an explicit inventory transaction reversal.

The interface needs to distinguish correcting a selection, reversing a committed action and recovering from an unavailable reversal. Show the affected item and the current result. Do not silently substitute a different tool because the original is missing.

Test the normal undo, an expired undo and an undo rejected by a changed condition. Design determines the permissible recovery. Engineering and UX establish how the recorded action, eligibility and feedback are implemented consistently.

## Help players recover

An error message should explain the relevant condition and a useful next step where one exists. "Action failed" tells the player less than "Requires two batteries. You have one." Don't disclose information that the game intentionally hides or cannot verify, though.

For a failed online request, explain whether the action was applied, rejected or remains pending. Avoid telling the player to repeat a transaction if the system cannot yet determine whether it succeeded. Work with engineering on duplicate-request protection, saved state and recovery.

A game may intentionally allow costly decisions, such as spending limited resources or choosing a permanent narrative branch. The cost is part of play when the choice is informed and deliberate. Make sure the interface doesn't accidentally introduce an extra risk unrelated to that decision.

See [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu Design and Navigation]], [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]], [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle Failure Recovery and Reset]], [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy Exploits and Resilience]] and [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]].

## Make the cost of the safeguard proportional to the action

A player adjusts camera sensitivity ten times while finding a comfortable value. A confirmation dialog after each adjustment interrupts the task. Immediate preview, a visible current value and a Reset option may support that task better.

Now compare it with deleting a character save. The cost of a mistaken activation is much higher and reliable recovery may not exist. Identify the affected character or slot, state what will be lost and require a deliberate action. Don't rely on a red button alone.

| Error type | Possible response |
|---|---|
| Wrong target selected | Preview target and allow correction |
| Reversible preference change | Show result and provide reset |
| Invalid resource request | Explain the missing requirement |
| Irreversible action | Explain consequence before commitment |
| Unknown transaction outcome | Check authoritative result before retrying |

Microsoft's [XAG 115](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-115-error-messages) addresses error messages and destructive actions. Use it as guidance alongside the actual game's recovery rules.

## Test an interrupted recovery

Suppose a player changes a display setting and can no longer see the interface. A timed revert may help if they don't confirm the new setting. Make sure the confirmation time is adequate and the recovery doesn't depend entirely on the inaccessible display.

In a networked inventory flow, Undo needs a defined transaction. It may not be possible to reverse a trade after another player has spent the item. Don't advertise an undo that can't be honored. See [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] and [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]].

## Don't confuse a safeguard with the lesson

Automatically correcting a bad machine combination can be useful in a tool whose purpose is to keep a workshop running. In a game where the task is to understand the load relationship, that same correction can hide the consequence of the player's prediction.

Try a reversible rejection that keeps valid settings and explains the constraint instead. Keep the safeguard if the original action could cause serious unintended loss. Learning the rule isn't a reason to remove essential access or recovery options. See [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|Productive Failure and Experimentation]].

## Interactive exercise: Undo eligibility bench

```play-lab
undo-contract
```

Equip B, then Undo. Repeat the equipment change, sell A and attempt Undo again. The old record still identifies A, but ownership no longer permits restoration. Notice that the rejected action leaves B equipped. Closing the bench clears the undo record. This fixture deliberately allows an invalid Undo request so you can inspect the rejection; a production interface may disable it and explain why. Compare the feedback to the actual eligibility rule, not merely whether the button was pressed.

For recoverable application of configuration changes, see [[Game Design/Game UX UI and Accessibility Design/Game Settings and Player Preferences|Game Settings and Player Preferences]].

## Further reading

- Don Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/), revised and expanded edition (2013).

## Preserve a recoverable draft when commitment is rejected

A fictional workshop lets players configure three independent machine settings before applying them together. The committed settings are A=2, B=3 and C=4. The player drafts A=5, B=3 and C=7. Applying the draft costs six credits, but the player currently owns only five.

For this fixture, the application is all-or-nothing. A rejection must not change the committed settings or deduct any credits. It also should not destroy the player's valid draft just because the transaction cannot currently be afforded.

| State | A | B | C | Credits |
|---|---:|---:|---:|---:|
| Committed before attempt | 2 | 3 | 4 | 5 |
| Draft | 5 | 3 | 7 | Not charged |
| Committed after rejection | 2 | 3 | 4 | 5 |
| After obtaining one credit and successfully applying | 5 | 3 | 7 | 0 |

The rejected action can explain the one-credit shortage and retain the draft. Let the player revise, cancel or return after obtaining the missing resource. If a prerequisite changes while they are away, revalidate the draft before committing it.

Distinguish invalid draft values from valid values that cannot currently be applied. The former need correction; the latter may become eligible later. An interface that resets everything on either rejection imposes reconstruction work unrelated to the gameplay cost.

Test duplicate Apply requests, an unknown transaction outcome and a requirement changing after the preview. Do not allow a second independent charge until an unknown result has been reconciled. The exact settlement mechanism belongs to engineering; design specifies the supported player outcomes.

See [[Game Design/Game UX UI and Accessibility Design/Game Settings and Player Preferences|Game Settings and Player Preferences]] for draft and applied state, and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]] for committed ownership.
