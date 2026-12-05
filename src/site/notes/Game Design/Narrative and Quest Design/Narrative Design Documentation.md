---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/narrative-design-documentation/","dg-note-properties":{}}
---

> **Status: Under Review.** Working documentation guide for playable narrative.

A quest document can describe a moving story and still leave the implementer guessing what happens if the player leaves halfway through. Narrative documentation needs to explain both what the story means and how the game behaves.

The right amount of detail depends on who's using the document and what decisions they need to make. See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specification]] for the same problem applied to systems.

## Keep intent and implementation connected

| Document | What it should establish |
|---|---|
| Narrative brief | Premise, player role, desired experience and story constraints. |
| Quest specification | Entry conditions, objectives, actions, state transitions and consequences. |
| Character brief | Goals, knowledge, relationships and behavior. |
| Dialogue or scene script | Lines, speakers, conditions, choices and staging requirements. |
| Content dependency list | Assets, locations, interactions and services required by the narrative. |
| Test matrix | Conditions, actions, expected states and observable outcomes. |

These can be sections of one small document. A larger project may need separate files maintained by different owners. Give each quest and conversation a stable identifier so references can survive a title change.

## Example quest specification

| Field | Last Transmission |
|---|---|
| Quest ID | LT_01 |
| Intent | Make the player decide how to use a limited communication resource. |
| Entry | Offered, one cell available. |
| Completion | Send a valid transmission while Active. Store recipient and consume one cell. |
| Optional context | Manifest inspected and engineer consulted, independent flags. |
| Abandon | Active to Abandoned, preserve cell and recorded facts. |
| Feedback | Confirm the selected message was received, not the distant outcome. |
| Dependencies | Radio interaction, optional manifest and engineer interactions, state persistence, objective presentation. |

The corresponding [[Game Design/Narrative and Quest Design/Quest Design Practicum\|practicum]] specifies the permitted actions and expected outcomes. If the narrative brief changes, update the state model and tests as part of the same change.

## Write conditions explicitly

"The engineer remembers your conversation" isn't enough to implement. Specify when the conversation records a flag, what conditions permit a later response, and how that condition is handled on a repeated interaction or after loading.

A character's private knowledge and a gameplay record aren't automatically equivalent. Document where facts come from and whether characters can reasonably act on them. [[Game Design/Narrative and Quest Design/Branching and Reactive Narratives\|Reactive narrative]] develops this distinction.

## Maintain the source of truth

Don't maintain conflicting copies of the same dialogue or objective text across spreadsheets, design documents and scripts. Decide which file or tool owns each field. Use references, exports or generated views where possible.

Track unapproved lines, missing recordings and placeholder content using explicit status fields. A placeholder is useful when everyone knows it's a placeholder.

## Exercise

Document a two-outcome quest on one page. Give it a stable ID, define the rules and write four acceptance tests. Hand it to someone else to prototype without verbal explanation. Every question they have about the intended behavior is useful feedback on the specification.

Link the approved quest rules to the wider [[Game Design/Game Design Production and Collaboration/Game Design Documentation\|game design documentation]] rather than duplicating shared decisions in several specs.

[[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Stable IDs]] protect references through dialogue or quest renames. [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Validation]] helps catch missing targets before playtesting.
