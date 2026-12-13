---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-content-authoring-tools/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing tools that help content designers generate, inspect and revise output.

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

### Make a regeneration preview a proposed change

A designer pins a beacon room and regenerates the approach. The preview contains a new route and moves two unpinned modules. It also changes an access requirement that a nearby authored interaction depends on.

Before applying the result, show which changes are proposed and whether the pinned decisions still hold. A preview that merely draws the resulting geometry cannot establish that the change is safe.

| Preview information | Designer question |
|---|---|
| Preserved module identities | Did my pinned work survive? |
| Replaced modules | What will be overwritten? |
| Changed requirements | Do connected activities still work? |
| Validation results | Can this result be committed? |

Keep the previously approved content available until the designer accepts a valid proposal. A failed generation should not destroy the existing arrangement. Undo needs to restore the relevant generated content, authored overrides and associated facts according to the tool's editing contract.

Test canceling the preview, accepting a compatible regeneration, rejecting an invalid regeneration and undoing the accepted change. Include a case where a pinned object no longer has a compatible neighbor.

The designer needs a readable explanation of that conflict rather than an automatic removal of the pinned decision. Engineering and technical design determine the representation and editor transaction behavior. The authoring tool's purpose is to give the designer control over the result without requiring manual reconstruction after each experiment.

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

## Exercise: identify what a lock actually preserves

A designer locks a room containing a reward and regenerates the neighboring rooms. The reward still exists, but its entrance is now inaccessible. The generator preserved the room's identity without preserving its gameplay purpose.

Specify whether a lock protects the room's contents, transform, connections, or access requirements. These are distinct promises. Show a conflict when an edited connection cannot coexist with a protected requirement rather than silently unlocking the room.

Test a successful regeneration, an impossible request and canceling a preview. The committed layout and its protected data must remain unchanged after a rejected or canceled request.

## Further reading

- Gillian Smith, Jim Whitehead and Michael Mateas, *Tanagra: A Mixed-Initiative Level Design Tool* (2010). [research group publication record](https://expressiveintelligence.github.io/publications/).

The [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|feature ownership]] chapter helps separate decisions about authoring behavior from implementation and technical architecture.

[[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|Tool UX]], [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|validation]] and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|workflow testing]] support authoring tools beyond procedural generation.

## Reject a stale preview without losing the designer's current work

A designer previews a regenerated approach while another team member changes the shared module contract. The preview passed validation when it was created, but that result refers to a particular version of the authoring inputs. Accepting it later may introduce a layout that no longer meets the rules.

For a simplified workflow, an approved layout has revision 12 and its rule contract has revision 4. Preview P is generated from both. The proposed layout keeps the pinned beacon and passes validation against those inputs.

| State when accepting P | Layout revision | Rule revision | Result |
|---|---:|---:|---|
| Nothing changed | 12 | 4 | Eligible for commit |
| Another layout edit occurred | 13 | 4 | Stale layout |
| A rule changed | 12 | 5 | Stale validation |
| Both changed | 13 | 5 | Both stale |

In this fixture, acceptance requires both recorded revisions to match the current inputs and the proposal to pass validation. A successful acceptance creates layout revision 13. Attempting to apply the same preview again is stale. Canceling or rejecting a preview leaves the current approved content untouched.

A real editor may support merging compatible edits instead of rejecting every stale proposal. That requires an explicit merge policy and validation of the merged result. A preview is not permission to overwrite a newer version just because its original candidate was valid.

Ask the tools and engineering teams to establish which inputs invalidate a preview, including asset dependencies and protected overrides. Show the reason for a stale result and offer to regenerate against current inputs without silently changing the committed layout. Test the workflow with overlapping edits as well as ordinary undo and cancellation. See [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration|stable identities]] and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption|workflow testing]].
