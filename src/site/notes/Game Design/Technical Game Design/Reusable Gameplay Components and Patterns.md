---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/reusable-gameplay-components-and-patterns/","dg-note-properties":{}}
---

> **Status: Under Review.** Build shared interaction behavior with explicit variation points.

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

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].
