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
