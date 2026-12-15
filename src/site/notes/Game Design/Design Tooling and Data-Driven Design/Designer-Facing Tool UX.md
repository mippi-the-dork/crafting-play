---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/designer-facing-tool-ux/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Treat the content author as the user of an editor.

A property field for a combat angle accepts degrees but the preview uses radians. The data is technically editable, yet the designer has to mentally translate numbers before trusting the tool.

Good tool UX makes the expected input, actual behavior and result visible. Authoring mistakes should be recoverable. Editing a feature should not require the designer to know its private implementation details.

| Need | Useful tool behavior |
|---|---|
| Know what I'm editing | Clear selection, stable identity and visible units. |
| Compare alternatives | Live or explicit preview using known conditions. |
| Correct a mistake | Undo, reset or a clear recovery action. |
| Edit several objects | Show mixed values and exactly which fields change. |
| Find invalid data | Searchable diagnostic linked to the authoring object. |

Test destructive operations with realistic data. Duplicating an asset should not accidentally share mutable instance state. Undo should restore the affected state, not merely revert the displayed value. An editor preview should identify if it is approximate or uses different rules than the runtime.

Show advanced options where they help. Hiding everything behind a basic mode can make common tasks slower for experienced designers. Conversely, exposing every implementation field can invite combinations nobody intended to support.

Apply [[Game Design/Game UX UI and Accessibility Design/Game UX Fundamentals\|UX fundamentals]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] to the editor itself. Use [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|workflow testing]] before redesigning established workflows.

## Walk through bulk editing before shipping a tool

Imagine selecting five spawn points. Three use a default enemy definition, two use individual overrides. A bulk operation that changes enemy health should tell the author whether it edits the shared definition, replaces all five overrides or creates five new overrides.

```mermaid
flowchart TD
    A["Select several objects"] --> B["Show shared<br/>and mixed values"]
    B --> C["Choose field<br/>and edit scope"]
    C --> D["Preview affected objects"]
    D --> E{"Apply?"}
    E -->|"Yes"| F["Commit and<br/>permit undo"]
    E -->|"Cancel"| G["Leave data<br/>unchanged"]
```

Keep the selection stable across the operation if possible. Show which fields were modified and don't quietly reset unrelated overrides. A preview that displays new values but doesn't explain their scope can be worse than no preview at all.

Run a usability test with existing content, not a fresh demonstration asset. Ask an author to change one shared setting, preserve two overrides and undo the edit. Use [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|tool workflow testing]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|data identity]] to define what the tool must retain.


## Make overrides visible where they matter

A weapon family has a default reload duration of 2 seconds. Two weapon variants use that default and a third overrides it to 1.5 seconds. If an author selects all three, the field has mixed effective values.

A bulk edit to the default should take the inheriting variants to the new value while preserving the third variant's intentional override. Editing all selected overrides is a separate operation with different consequences.

Show where each value comes from: family default, local override or derived calculation. Give authors a clear way to reset a local override without deleting the definition. If a control is read-only because another value drives it, show that dependency.

Test multi-selection with real mixed data. Change the default, create an override, reset it and undo each operation. If undo restores the number but loses the original ownership of the field, it hasn't restored the same state.

See [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameters Units and Tuning Ranges]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]].

## Keep a preview separate from a committed edit

A designer drags a slider to preview a projectile's speed. Dragging generates many intermediate values. The useful undo action is usually one edit from the original speed to the final speed, not a separate history entry for each pixel of mouse movement.

Choose the transaction boundary. During a drag, show the candidate and update the preview at a supported rate. On release or Apply, commit the final value. On Cancel, restore the original state and any dependent data.

| Interaction | Expected outcome |
|---|---|
| Begin editing | Capture original value and edit scope |
| Drag or type | Preview candidate |
| Confirm | Commit valid result |
| Cancel | Restore original |
| Undo | Restore committed transaction, including overrides |

> [!WARNING] Don't confuse the preview with the game
> If a preview doesn't run the same collision or simulation rules, label the difference. A convincing visual result can still be wrong.

Test a canceled drag, an invalid typed value, a multi-selection with different overrides and undo after a successful commit. Make the focus and selection behavior predictable when using a keyboard as well as a mouse.

See [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|preview accuracy]] and [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|tuning controls]].

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Make bulk editing operations explicit

Three selected enemies have different movement speeds. A designer wants to make the entire group ten percent faster without eliminating their differences. An editor that shows a mixed value and accepts only an absolute replacement cannot express that intent in one operation.

| Original speed | Set to 6 m/s | Add 1 m/s | Multiply by 1.1 |
|---:|---:|---:|---:|
| 3 | 6 | 4 | 3.3 |
| 5 | 6 | 6 | 5.5 |
| 8 | 6 | 9 | 8.8 |

Each operation has a useful purpose. Absolute replacement makes the group uniform. Addition preserves absolute differences. Multiplication preserves ratios for positive values. The tool should communicate which operation is being performed before committing it.

Suppose the supported maximum is 8.5 m/s. Multiplying the third speed by 1.1 exceeds that limit. Decide whether the whole edit is rejected, the affected item is excluded or the value is clamped under an explicit policy. Silent clamping makes the authored ratio different from what the designer requested.

Show the selected count, proposed changes and any failures. Keep the original values available for undo. If the selection includes inherited values, clarify whether the operation changes their base or creates local overrides.

Test mixed selection, a single item, an invalid result and an undo that restores both the numbers and their inheritance state. Keyboard and mouse workflows should produce the same committed operation. See [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges|tuning ranges]] and [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules|validation rules]].

## Preserve context when the author is interrupted

A level designer selects six encounter spawners, previews a batch edit and receives a message about an unrelated bug. They inspect another actor and return to the tool. The original selection may have changed while the proposed edit remains open.

The tool needs a clear contract for whether a pending operation targets a captured selection or the current selection. Applying the preview to a different selection without indicating the change is particularly dangerous.

| State | Useful information |
|---|---|
| Preview created | Target IDs, operation and proposed values |
| Selection changed | Whether the original targets remain captured |
| Target deleted or changed | Which part of the preview is no longer valid |
| Apply requested | Exact targets and current validation result |

An author should be able to abandon the preview without altering content. If the tool supports retaining a captured selection, show how many targets remain valid. Revalidate before applying if the underlying content can change.

Test this workflow with a keyboard user and a mouse user. Change selection, undo an unrelated operation, delete a target and close the editor with an unapplied preview. Establish which state is restored on reopening.

Jakob Nielsen's [*10 Usability Heuristics for User Interface Design*](https://www.nngroup.com/articles/ten-usability-heuristics/) provides a general UX reference for visible system status, error prevention and user control. Apply those principles to the actual authoring task; they do not determine the correct selection contract on their own.

Do not confuse a persistent preference, such as the chosen display unit, with an uncommitted edit to gameplay data. Their recovery requirements differ.

See [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows|revision-aware workflows]] for related conflict handling.

## Exercise: interrupt a bulk edit

Create three objects A, B and C with speeds 3, 5 and 7 m/s. Preview adding 1 m/s to A and B, then select C before applying. Record the target IDs, original and proposed values, and whether the preview is invalidated or retains captured targets. Repeat with B deleted and with B changed by another operation. Test undo after a valid application. Under a captured-selection policy the first case affects A and B only; under an invalidation policy it affects none until a new preview is confirmed. Neither should silently affect C.
