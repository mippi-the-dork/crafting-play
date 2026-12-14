---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/ux-documentation-and-production/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on making UX decisions visible and testable across the production team.

A mockup shows an inventory with a selected item and an Equip button. It looks finished. But it doesn't show how the player got there, what happens when the item is unavailable or where focus returns after the player cancels.

A screen layout is only part of the specification.

## Document the flow as well as the appearance

| Artifact | What it communicates |
|---|---|
| Task description | What a player needs to accomplish and why. |
| Flow diagram | Which screens or states can be reached and how. |
| Wireframe | Layout, grouping and relative priority without final visual assets. |
| State table | Available actions, results, failures and recovery. |
| Component contract | Shared behavior, labels, states and accessibility requirements. |
| Acceptance tests | Observable conditions that should hold in the implementation. |

A wireframe doesn't need polished art. Use it to answer questions about information and interaction before committing to production. Attach relevant state rules so the team knows how the layout changes when data or input changes.

## Assign responsibilities around the problem

Game design establishes the activity, rules, meaningful decisions and consequences. UX design investigates the player's task and interaction flow. UI art develops the visual language and presentation. Engineering implements the behavior and connects it to authoritative state. Accessibility specialists and user research help identify barriers and evaluate the experience. QA verifies the defined behavior across conditions.

These are typical responsibilities, not rigid department boundaries. A small team might have one person handling several of them. Decide who owns the decision and who needs to review the implementation.

When a gameplay rule changes, update the associated UI states, prompts, narration and tests. Shared components help avoid implementing the same focus, confirmation and error behavior differently on every screen. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] extends this idea into the game's broader rules and interactions.

See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]], [[Game Design/Level and Encounter Design/Level Design Documentation\|Level Design Documentation]], [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|Procedural Content Authoring Tools]] and [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Game UX Design Practice Exercise]].

Use [[Game Design/Game Design Production and Collaboration/Game Design Documentation\|design documentation]] to keep interaction contracts aligned with gameplay rules and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|acceptance criteria]] to make the states verifiable.

## Specify the state of a component, not just its layout

A tool card contains a name, equipment status and action. Several screens use the same card, but one uses a gray border for Locked and another uses gray to mean Equipped. The visual inconsistency is a symptom of a missing shared contract.

| State | Required information | Available action |
|---|---|---|
| Available | Name and relevant properties | Inspect or equip |
| Equipped | Name and equipped status | Inspect |
| Locked | Name and missing requirement | Inspect |
| Pending | Requested action and current status | Cancel if supported |
| Removed | Item no longer available | Recover to valid navigation context |

Describe how these states are communicated with text, visual cues and accessibility labels. The UI art team can choose presentation details within the agreed design language. Engineering connects the component to the actual state, and QA verifies the transitions.

### Specify a reusable interaction component by its contract

Imagine several screens that use an equipment card. The card shows the item name, its availability, its equipped status and an available action. Different screens may arrange the card differently, but the meaning of its states should remain consistent.

```text
Component purpose:
Authoritative data read:
Supported presentation states:
Available actions by state:
Focus and activation behavior:
Pending and rejected request feedback:
Accessibility and localization requirements:
Context-specific overrides:
Acceptance fixtures:
```

An item can be both inspected and equipped. It may also be locked and inspectable. Do not force these independent properties into a single visual state if doing so makes important combinations impossible to express.

For example, a Locked card can support opening details without allowing Equip. An Equipped card can show ownership and still allow inspection. A pending equipment request might temporarily disable another commit without hiding the current equipment.

Review the same component in inventory, preparation and reward preview screens. Identify which differences belong to the surrounding task and which would create contradictory interaction meaning.

A reusable component is not merely a shared graphic. It needs agreed data, actions and feedback so that teams can author new content without repeatedly deciding the meaning of fundamental states. UX and design own the interaction requirements, UI art owns the visual language, and engineering establishes the reusable implementation.

## Establish when a new component is justified

If ten menus need the same kind of selection, a reusable component can reduce repeated work and inconsistent behavior. But a component that tries to handle every possible interaction may become difficult to author and maintain.

Start with recurring tasks and shared semantics. Record allowed variation, supported inputs, layout behavior and known restrictions. Add examples and verification cases when the component changes.

Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] for shared design-language governance and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]] for authoring workflows.

## Exercise: document a request that completes after the menu closes

A player requests an equipment change, then closes the preparation menu before the result arrives. Specify whether closing cancels the request or simply hides its presentation.

If the request remains active, the confirmed equipment must update when it completes. Reopening the menu should show the current authoritative loadout rather than replaying an old success animation or submitting the request again.

Document pending, accepted, rejected and dismissed states separately. Design and UX establish the interaction contract; engineering owns the request lifecycle and authoritative state; UI art establishes the feedback language. Use one fixture to test closure, reopening and delayed rejection.

## Turn a state contract into acceptance fixtures

An equipment card can represent several independent facts: whether the item is owned, whether it is equipped, whether it can currently be equipped and whether a request is pending. A single enumeration such as Locked, Available or Equipped may be insufficient to express the combinations that matter.

For this fictional component, equipped implies owned. Equip is permitted only for an owned, unequipped and currently eligible item when no request is pending. Inspection is always permitted for displayed cards.

| Owned | Equipped | Eligible | Pending | Equip |
|---|---|---|---|---|
| No | No | No | No | Unavailable |
| Yes | No | No | No | Unavailable |
| Yes | No | Yes | No | Available |
| Yes | Yes | Yes | No | Unavailable |
| Yes | No | Yes | Yes | Unavailable |

Equipped and ineligible may coexist: an environmental restriction could prevent a new equipment change without removing the currently equipped item. Document this explicitly rather than allowing an art state to determine a gameplay rule.

Four Boolean fields produce sixteen theoretical combinations. Four combinations violate the stated ownership invariant because Equipped is true while Owned is false. Of the twelve remaining combinations, exactly one permits Equip under the declared predicate. These counts describe the specified Boolean contract; the actual system may impose additional reachability constraints.

For each supported fixture, record the visible item identity, state explanation, focus behavior, accessible action name and expected authoritative outcome. The implementation need not create twelve unique graphic treatments. It needs to communicate the relevant facts and provide the appropriate actions.

Use this contract in inventory and preparation screens. A change in visual presentation should not silently change eligibility. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|Feature Contracts and Gameplay Interfaces]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|Design Test Fixtures and Regression Checks]] for shared specifications and regression coverage.
