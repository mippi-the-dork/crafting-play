---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-content-authoring-tools/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing tools that help content designers generate, inspect and revise output.

A designer clicks Generate and gets a useful room layout. They move one doorway by hand. The next time they regenerate the neighboring area, the tool deletes the doorway and restores the old layout. [[Game Design/Game UX UI and Accessibility Design/UX Documentation and Production\|UX documentation]] covers the task flows and interaction contracts that make tool behavior predictable.

The tool may work as an algorithm. It doesn't work as an authoring workflow.

## Design the editing contract

Mixed-initiative generation lets the designer and the procedure work on the same content. The tool needs to distinguish persistent designer decisions from disposable generated output.

| Operation | Expected behavior |
|---|---|
| Generate | Produce an inspectable candidate using known inputs. |
| Preview | Show what will change without destroying the current work. |
| Pin | Protect selected content or relationships from regeneration. |
| Regenerate region | Change only the specified scope and compatible dependencies. |
| Edit | Preserve manual changes according to explicit ownership rules. |
| Validate | Explain which requirements pass or fail. |
| Accept | Commit a selected result to the intended asset or scene. |

If a pinned room conflicts with a new constraint, report the conflict. Don't silently remove the pin or overwrite an authored section.

## Show the designer what happened

A useful preview includes the generated result, inputs, relevant measurements and rejected choices where available. Make it possible to identify a module's source, its role and which rule selected it. A designer shouldn't need to read a random stream or step through code just to understand why two recovery rooms appeared next to each other.

Provide an undo path for editing operations. Keep generator version, settings and content dependencies with a saved candidate. Work with tools engineering to define how generated pieces refresh after source assets change and how manual overrides survive migration.

Before investing in a polished interface, walk a designer through a representative authoring task. Can they make a specific change, understand its effect, repeat a result and recover from a failed generation?

Use [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls\|Parameterization and Designer-Facing Controls]], [[Game Design/Level and Encounter Design/Level Design Documentation\|Level Design Documentation]], [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]] and [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]].

## Give a designer a safe regeneration workflow

A designer selects a beacon room and pins its reveal. They then want to replace everything before the beacon without moving its doorway or changing the exit.

A good tool session has an explicit scope.

- [ ] Preview the new approach and challenge.
- [ ] Highlight the pieces that will be replaced and the dependencies that will change.
- [ ] Preserve pinned relationships, including the entrance orientation.
- [ ] Validate the candidate and report any conflict.
- [ ] Accept the new version as one undoable operation.

A pin is not a promise that a valid candidate always exists. If every compatible approach violates a new restriction, report that the pinned configuration cannot be satisfied under the current rules. Let the designer decide what to relax.

The 2010 Tanagra paper by Gillian Smith, Jim Whitehead and Michael Mateas describes an example of mixed-initiative level authoring. Use it as inspiration for a collaborative tool, not as a requirement to replicate its underlying algorithm. See [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Data Identity References and Migration]] and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|Tool Workflow Testing and Adoption]].

## Further reading

- Gillian Smith, Jim Whitehead and Michael Mateas, *Tanagra: A Mixed-Initiative Level Design Tool* (2010).

The [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|feature ownership]] chapter helps separate decisions about authoring behavior from implementation and technical architecture.

[[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|Tool UX]], [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|validation]] and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|workflow testing]] support authoring tools beyond procedural generation.
