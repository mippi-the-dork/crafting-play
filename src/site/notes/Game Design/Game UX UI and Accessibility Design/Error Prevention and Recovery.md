---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/error-prevention-and-recovery/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on preventing unintended actions and giving players ways to recover.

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

## Help players recover

An error message should explain the relevant condition and a useful next step where one exists. "Action failed" tells the player less than "Requires two batteries. You have one." Don't disclose information that the game intentionally hides or cannot verify, though.

For a failed online request, explain whether the action was applied, rejected or remains pending. Avoid telling the player to repeat a transaction if the system cannot yet determine whether it succeeded. Work with engineering on duplicate-request protection, saved state and recovery.

A game may intentionally allow costly decisions, such as spending limited resources or choosing a permanent narrative branch. The cost is part of play when the choice is informed and deliberate. Make sure the interface doesn't accidentally introduce an extra risk unrelated to that decision.

See [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu Design and Navigation]], [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]], [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle Failure Recovery and Reset]], [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy Exploits and Resilience]] and [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]].

## Further reading

- Don Norman, *The Design of Everyday Things*, revised and expanded edition (2013).
