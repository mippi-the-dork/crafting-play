---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/designer-facing-tool-ux/","dg-note-properties":{}}
---

> **Status: Under Review.** Treat the content author as the user of an editor.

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

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
