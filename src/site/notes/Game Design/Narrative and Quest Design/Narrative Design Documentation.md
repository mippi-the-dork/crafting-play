---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/narrative-design-documentation/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working documentation guide for playable narrative.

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

| Field | [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]] |
|---|---|
| Quest ID | LT_01 |
| Intent | Make the player decide how to use a limited communication resource. |
| Entry | Offered, one cell available. |
| Completion | Send a valid transmission while Active. Store recipient and consume one cell. |
| Optional context | Manifest inspected and engineer consulted, independent flags. |
| Abandon | Active to Abandoned, preserve cell and recorded facts. |
| Feedback | Confirm the selected message was received, not the distant outcome. |
| Dependencies | Radio interaction, optional manifest and engineer interactions, state persistence, objective presentation. |

The corresponding [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|exercise]] specifies the permitted actions and expected outcomes. If the narrative brief changes, update the state model and tests as part of the same change.

## Write conditions explicitly

"The engineer remembers your conversation" isn't enough to implement. Specify when the conversation records a flag, what conditions permit a later response, and how that condition is handled on a repeated interaction or after loading.

A character's private knowledge and a gameplay record aren't automatically equivalent. Document where facts come from and whether characters can reasonably act on them. [[Game Design/Narrative and Quest Design/Branching and Reactive Narratives\|Reactive narrative]] develops this distinction.

### Record the promise made by a consequential choice

A quest specification often identifies which variables change but leaves the later acknowledgment implicit. For a choice that spends a unique resource, document the promise and its delivery as well as the transition.

```markdown
Choice ID:
Player-facing option and intended meaning:
Facts visible before commitment:
Eligibility and resource cost:
Accepted state change:
Immediate acknowledgment:
Promised later consequences:
What remains unknown:
Required fallback or revisit behavior:
Owners and acceptance cases:
```

For Last Transmission, the accepted transition records the recipient and consumes the cell. The immediate acknowledgment confirms receipt. It must not imply that a settlement was evacuated or a repair was completed because neither distant outcome exists in the prototype.

If the team later adds a scene showing the repair crew arriving, update the consequence contract. Decide what makes that scene eligible, whether arrival is guaranteed and which earlier choices affect it. Don't silently reinterpret an existing receipt confirmation as proof of a new world outcome.

Use the record when handing the quest from design to writing, UI, audio and engineering. Each discipline needs the same approved meaning, but not necessarily the same technical detail. A localization note may explain why a line uses uncertain language. A QA case may require that the unselected recipient does not receive a message.

Review the record when changing a prerequisite or reward. A small implementation edit can change what an option promises. Stable identifiers help maintain the connection between approved intent, authored content and verification evidence.

## Maintain the source of truth

Don't maintain conflicting copies of the same dialogue or objective text across spreadsheets, design documents and scripts. Decide which file or tool owns each field. Use references, exports or generated views where possible.

Track unapproved lines, missing recordings and placeholder content using explicit status fields. A placeholder is useful when everyone knows it's a placeholder.

## Exercise

Document a two-outcome quest on one page. Give it a stable ID, define the rules and write four acceptance tests. Hand it to someone else to prototype without verbal explanation. Every question they have about the intended behavior is useful feedback on the specification.

Link the approved quest rules to the wider [[Game Design/Game Design Production and Collaboration/Game Design Documentation\|game design documentation]] rather than duplicating shared decisions in several specs.

[[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Stable IDs]] protect references through dialogue or quest renames. [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Validation]] helps catch missing targets before playtesting.

## Write the expected behavior at the edge of the story

A one-page quest specification can be enough to start production. What it needs is a clear separation between the authored intent, the runtime state and the evidence used to verify it.

For each consequential action, record its prerequisites, state changes, resource changes, presentation and recovery rules. Keep dialogue IDs stable so a script edit doesn't break a reference to recorded audio. If the effect changes, document that change before assuming an existing line still fits.

Use this checklist during a quest review. In a vault it can be marked as you work, while on a published reference page it serves as a checklist to copy into your own project.

- [ ] Every required action has an explicit completion condition.
- [ ] Early and out-of-order completion have a policy.
- [ ] Each irreversible choice communicates its cost before acceptance.
- [ ] Optional information is not falsely presented as required.
- [ ] Dialogue and journal entries read the correct underlying facts.
- [ ] Abandonment and reset behavior are defined.
- [ ] Save and load preserve the accepted outcome.
- [ ] Each commissioned asset has a purpose and an owner.
- [ ] Repeated events cannot grant the same reward twice.

Don't fill the spec with every line of final dialogue if the dialogue database already owns it. Reference the stable identifiers and include only the material needed to explain the decision. See [[Game Design/Narrative and Quest Design/Narrative Implementation and Production\|production]] and [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]].

## Exercise: trace a changed narrative condition to its consumers

A quest originally requires the player to repair two pumps before departure. A revision makes the second pump optional. The objective text is updated, but the departure gate and completion dialogue still require both.

Record the changed rule and enumerate its consumers: eligibility, objective state, journal text, dialogue selection, rewards and saved progress. Each may legitimately use a different condition, but that difference must be intentional.

Add acceptance cases for departure after one repair and after two repairs, including a save created under the previous rule. Use [[Game Design/Technical Game Design/Game State Across Saves and Sessions|save compatibility]] to agree on how existing progress is interpreted.

## Track the conditions behind a recorded line

A station quest has a line that says "Both pumps are running." Its original eligibility requires both pumps to be restored. A revised quest allows departure after either pump is restored, without changing the physical behavior of the pumps.

| Pump A | Pump B | Departure permitted under revised rule | Original line accurate? |
|---|---|---|---|
| Off | Off | No | No |
| On | Off | Yes | No |
| Off | On | Yes | No |
| On | On | Yes | Yes |

The new departure condition is not a suitable replacement for the line's original condition. The line describes a more specific fact than the revised quest milestone.

Maintain a small record of the claims a line makes, alongside its stable identifier and eligibility. For this example, the recorded line asserts two operational pumps. A shared alternative such as "We can leave now" asserts departure eligibility instead. Neither line needs to be rewritten merely because the other exists.

When a rule changes, identify which content consumes that rule and which content describes a related but different fact. A reference search for the changed condition is a useful starting point, but review the meaning of the dependent content as well.

Give QA the four combinations above rather than asking them to replay a preferred walkthrough. Include subtitles, translated lines and any journal summary that makes the same claim. This is a documentation fixture, not a requirement to maintain a second dialogue database.

See [[Game Design/Narrative and Quest Design/Narrative Implementation and Production|production handoff]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration|stable content references]].
