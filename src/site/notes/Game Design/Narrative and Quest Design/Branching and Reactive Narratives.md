---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/branching-and-reactive-narratives/","dg-note-properties":{}}
---

> **Status: Under Review.** Working notes on branching, reconvergence and state-driven responses.

A branch is a point where the narrative can follow different paths. Reactivity is the game's ability to respond to a relevant action or state. You can have a largely linear story with considerable reactivity, and a branching story that barely recognizes what players did.

## Choose the structure for the experience

| Structure | Useful when | Production concern |
|---|---|---|
| Linear sequence | Timing and information order matter | Players may resist enforced actions |
| Branch and reconverge | Choices alter a journey but share later content | Shared scenes must recognize relevant differences |
| Hub and spoke | Several activities can occur in flexible order | Return dialogue and prerequisites need handling |
| State-driven scenes | Content responds to facts rather than a single path | Eligibility, priority and combinations must be tested |
| Exclusive paths | Different outcomes are central to the experience | Content and testing costs increase |

These are patterns, not a ranking. The [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|existing narrative branching note]] introduces the design problem within DORK.

## Understand branch growth

If three independent choices each have two options, there are eight possible combinations of selections. If every combination needs unique scenes, production can grow rapidly. But eight possible combinations don't automatically require eight completely distinct scenes.

Use shared scenes when the same situation still applies. Store only facts that matter to later content and recognize the differences that were promised. A recipient-specific response might be enough for a small choice. A decision to destroy a town requires stronger acknowledgment if the game presents it as consequential.

## Reactivity and priority

A state-driven conversation may have different eligible lines. Define what takes priority when several conditions are true.

| Condition | Response |
|---|---|
| Quest resolved | Acknowledge chosen recipient |
| Quest abandoned | Acknowledge the decision to leave |
| Quest active and consulted engineer | Offer a reminder without replaying the first discussion |
| Quest active otherwise | Offer the initial conversation if eligible |

Check these against state rather than just the order in which the designer expects scenes to occur. A terminal state should prevent a stale pre-resolution line from appearing unless deliberately designed as a historical recollection.

## Exercise

Write a story with three binary choices. Draw all eight combinations, then identify what information each later scene actually requires. Create a shared scene with conditional acknowledgments. Verify that it doesn't contradict any permitted combination. Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest states]] to document the conditions.

## Further reading

- inkle, *Writing with Ink*, sections on choices, conditional text and variables.
- Noah Wardrip-Fruin and colleagues, *Agency Reconsidered* (2009).
