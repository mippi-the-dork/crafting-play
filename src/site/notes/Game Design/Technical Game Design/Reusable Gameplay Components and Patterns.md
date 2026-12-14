---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/reusable-gameplay-components-and-patterns/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Build shared interaction behavior with explicit variation points.

Three doors need to open differently. One slides, one rotates and one dissolves. They might share the same locked, opening, open and closing states even though their presentation differs.

A component is a reusable unit of functionality that can be attached to or composed into another object. The exact implementation depends on the engine. A pattern is a recurring solution to a problem, not necessarily a code class.

## Separate common and specific behavior

| Shared behavior | Authored variation |
|---|---|
| Resolve an open request | Required key or permission ID. |
| Enter and leave movement states | Duration, animation or motion implementation. |
| Report whether a passage is usable | Clearance rule or blocker configuration. |
| Expose the result to other systems | Feedback assets or message targets. |

Be careful with inheritance, where one type derives behavior from another. It's convenient until a small change to the parent affects dozens of unrelated children. Composition can help, but it also introduces interactions between parts. Explicit compatibility rules and owner responsibilities still matter.

Create more than one authored example before deciding you have a reusable component. What varies in those examples? What should never vary? If the second use case needs an exception, identify whether the interface is missing a legitimate concept or whether the use case deserves its own behavior.

See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|the Clarity model]] for shared vocabulary and rules, [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|smart objects]] for agents interacting with reusable world objects, and [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|authoring validation]] for protecting content from invalid combinations.

## Build a shared interaction without forcing every object into one behavior

Consider a door, a lift and a bridge. Each accepts an activation request, may require power and reports when it is usable. Their movement and failure conditions differ.

| Shared responsibility | Object-specific implementation |
|---|---|
| Check activation requirement | Key, power source or access permission. |
| Track an operation | Slide door, move lift or extend bridge. |
| Confirm usable state | Passage clear, platform arrived or bridge connected. |
| Announce result | Appropriate animation, sound and navigation update. |

Agree on the shared contract before deciding how to structure the code. A lift might legitimately need a destination argument that a door doesn't. Don't add a dozen unused settings to every door just to make the lift fit an oversized abstraction.

Prototype two or three actual use cases and see which relationships repeat. Engineering owns the runtime architecture. Technical design helps define supported authored variations, expected results and useful test fixtures.

See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|Data-Driven Gameplay Definitions]].

## Define compatibility between reusable components

A reusable damage receiver accepts health changes, a shield component absorbs some incoming damage, and an invulnerability component rejects damage during a dodge. Simply placing all three on an actor doesn't establish the order they run in.

Consider this fictional policy: check immunity, then resolve shields, then commit health. With 10 incoming damage and 6 shield points, a vulnerable actor loses 6 shield and 4 health. An invulnerable actor loses neither.

| Composition | Expected result |
|---|---|
| Health only | Lose 10 health |
| Health and shield | Lose 6 shield and 4 health |
| Health, shield and immunity | No change while immune |
| Shield without a receiver | Invalid in this example |

Expose supported combinations and reject unsupported ones before content is placed across dozens of levels. The damage owner should coordinate those rules rather than having each component independently subtract health.

Robert Nystrom's *Game Programming Patterns*, particularly the [Component chapter](https://github.com/munificent/game-programming-patterns/blob/master/book/component.markdown) (author's public manuscript), is useful background on separating responsibilities across reusable objects.

See [[Game Design/Combat Design/Damage Health and Survivability\|damage rules]] and [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|authoring validation]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

## Make combinations part of the authoring contract

A shared interaction component supports a prompt, a power requirement and a timed activation. Designers can combine it with a door or a healing station. The door needs an access result; the station needs a resource transfer. A shared activation mechanism doesn't imply a shared gameplay outcome.

Describe the stable behavior and the supported points of variation.

| Shared behavior | Authored variation |
|---|---|
| Recognize a valid interaction request | Target-specific prerequisite |
| Start and cancel a timed activation | Duration and interruption policy |
| Report activation completion | Feature-specific operation |
| Publish the confirmed result | Appropriate feedback and presentation |

When a new object needs a new outcome, ask whether the existing completion contract can support it. If the shared component starts accumulating special checks for doors, healing stations, crafting stations and every future object, the team may have placed their responsibilities in the wrong location.

Avoid exposing a setting for every possible implementation detail. A designer needs to select a meaningful interruption policy, not necessarily choose an internal scheduling mechanism.

Build a small representative authoring scene with two supported objects and one deliberately invalid configuration. Verify that tuning the first object does not alter the second, and that an invalid prerequisite is detected before play where possible. The scene becomes a reference for new users of the component.

Use [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules|authoring validation]] and [[Game Design/Technical Game Design/Technical Prototyping and Feature Hardening|feature hardening]] before distributing the component across content.

## Exercise: test two instances against shared configuration

Place two healing stations using the same definition. Each starts with three charges. Use station A once. Station A should have two charges and B should still have three if charges belong to individual stations.

Now change the shared definition to four starting charges. Specify separately what happens to newly created stations, existing stations and stations restored from a save. Updating a default is not necessarily a refill operation.

The fixture distinguishes reusable configuration from mutable instance state. Record which values are authored once, which are initialized per instance and which must persist. Engineering can choose the storage mechanism without changing the intended ownership.

## Specify how incompatible authoring choices are handled

A reusable interaction component supports either a single-use reward or a repeatable service. A level author accidentally enables both a repeatable activation policy and a one-time reward policy. Depending on the intended design, that combination might be invalid or represent a legitimate service with an introductory reward.

Do not resolve the ambiguity by letting the last edited setting win. Document supported combinations.

| Activation | Reward | Example policy |
|---|---|---|
| Single use | Once | Supported |
| Repeatable | Every use | Supported |
| Repeatable | Once | Supported only when explicitly configured |
| Single use | Every use | Redundant; normalize or reject |

For this example, the third row requires a distinct introductory-reward configuration. Test authoring validation, the first use, the second use and restoration after saving.

The designer should see a meaningful explanation of an invalid combination rather than an internal implementation error. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]].
