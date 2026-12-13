---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/branching-and-reactive-narratives/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on branching, reconvergence and state-driven responses.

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

### Count combinations that actually matter to a scene

Imagine a station with three persistent facts: the relay was restored, the courier was helped, and the maintenance record was read. Assume all three facts are independent. There are eight possible profiles. The station entrance scene needs only the relay fact because it determines whether the entrance is powered. The courier conversation needs the helped fact, while the technician's explanation needs the record fact.

| Content | Relevant facts | Distinct input profiles |
|---|---|---:|
| Entrance | Relay | 2 |
| Courier conversation | Helped | 2 |
| Technician explanation | Record | 2 |
| Combined state | All three | 8 |

The three content units don't need eight unique versions apiece. Each needs to recognize its own relevant difference. However, if the technician starts explaining a failure that the player already repaired, the relay fact becomes relevant to that conversation too. There are now four combinations to consider for the technician, even if one response can serve several combinations.

Draw the content dependencies before estimating the script budget. List the facts each scene reads, which facts it changes, and which combinations must produce distinguishable responses. Review shared scenes for implicit assumptions about how the player arrived.

The counts describe inputs, not a required number of lines or recording sessions. A single line may work for several states, while one state might require several lines. Use the model to identify the actual differences narrative needs to express rather than treating every possible history as an entirely separate story.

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

## Reconverge the scene, preserve the facts

Two routes reach the same station. In one, the player helps a courier. In the other, they take a shortcut and arrive first. The same entrance scene can still apply, but the courier's availability and the player's relationship with them may differ.

```mermaid
flowchart TD
    A["Approach station"] --> B{"Choose route"}
    B -->|Help courier| C["Store helped fact"]
    B -->|Shortcut| D["Keep fact unset"]
    C --> E["Arrival scene"]
    D --> E
    E --> F["Conditional acknowledgment"]
```

A shared scene must not erase a promised consequence. If the original choice changed an entire region, a single conditional greeting may not be enough. But if the choice only changed the journey and how someone feels about the player, sharing the arrival scene can be appropriate.

## Estimate content without confusing it with states

Four independent binary facts permit up to 16 combinations, assuming all combinations are reachable. A later scene might need only two of those facts, giving four relevant combinations for that scene. If each fact can be acknowledged independently, it may require fewer authored lines than a bespoke scene for every combination. Still test the lines together for contradictory meaning.

A rule-driven scripting tool can make this manageable. Inkle's [*Writing with Ink*](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md) documents choices, conditional text, variables and flow between sections. Use those tools to make the author's intent easier to express, not as a substitute for the game's authoritative quest state.

> [!WARNING] Don't merge away the choice
> Reconvergence saves duplicated content. It doesn't justify forgetting a consequence the player was promised.

See [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|choice promises]] and [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|state combinations]].

## Count states separately from authored scenes

The Harbor Relay exercise in [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Consequences Without Branching]] has five legal world profiles under its initial resource limit and one shared departure scene. It doesn't require five independently maintained script copies. It does require testing every legal profile against the shared scene and any response conditions. If an acknowledgment needs different wording for each combination, budget that content explicitly rather than assuming reactivity removes all authoring work.

## Interactive exercise: count branching and convergence

Compare a full tree with a structure that reconverges after each decision. Each stage offers the same number of choices, and every sequence is possible. A full tree authors a separate scene for each prefix of the choice history, excluding the initial scene. A convergent structure authors one shared scene per stage, plus any necessary conditional responses.

```play-lab
branch-convergence
```

Two choices across four stages produce 16 possible histories and 30 full-tree scenes. Four shared scenes can preserve those histories if the relevant facts survive convergence. If each choice needs a local response, that adds eight response variants in this example. These counts describe different units of work, not equivalent production costs. Cross-stage conditional dialogue and testing may still grow with the number of histories.

## Further reading

- inkle, [*Writing with Ink*](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md), sections on choices, conditional text and variables.
- Noah Wardrip-Fruin and colleagues, [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369) (2009).

## Reduce the combinations that a scene actually reads

The branching exercise counts possible histories, not the number of distinct responses a particular scene requires. Set two choices per stage and five stages: there are 32 histories and 62 tree scenes. A shared departure scene might read only whether the player rescued an ally and whether they kept a promise.

Those two independent Boolean facts permit four relevant profiles. If a promise cannot be kept without rescuing the ally, only three are reachable. Don't author a fourth response just because a spreadsheet enumerates every combination.

| Rescued ally | Kept promise | Reachable under this rule |
|---|---|---|
| No | No | Yes |
| No | Yes | No |
| Yes | No | Yes |
| Yes | Yes | Yes |

Choose the facts each scene needs, identify reachable profiles, then review the response for each. Keep the original history if another scene needs it. Discarding a fact from the response logic does not mean deleting it from the save.

See [[Game Design/Narrative and Quest Design/Consequences Without Branching|consequences without branching]].

## Preserve the distinction between a declined offer and an unseen offer

A station guide offers to escort the player across a hazardous yard. The player can accept, decline or reach the destination without ever meeting the guide. All three routes reconverge at the same arrival scene. Assume the guide is present there and knows whether they escorted the player.

| Offer history | Escort occurred | Appropriate acknowledgment |
|---|---|---|
| Never offered | No | Introduce the guide |
| Offered and declined | No | Recognize the earlier meeting |
| Offered and accepted | Yes | Acknowledge the shared journey |

A single Boolean recording whether the escort occurred distinguishes the successful escort from the other two histories, but cannot distinguish declining from never receiving the offer. If the arrival scene needs to recognize an earlier meeting, that information must survive convergence.

Under the stated rules, three histories require three distinguishable response conditions. A scene that only needs to know whether the escort occurred has two relevant conditions instead. Do not add a persistent fact just because a history exists; add it because some supported content needs the distinction.

Decide how an interrupted escort would fit before permitting it. Accepting an offer and completing the journey may then require separate facts. Do not treat the acceptance flag as proof that the guide arrived safely.

When reviewing a shared scene, group histories according to the facts it needs and look for contradictory acknowledgments within each group. Use [[Game Design/Narrative and Quest Design/Dialogue Design|dialogue conditions]] and [[Game Design/Narrative and Quest Design/Narrative Design Documentation|narrative documentation]] to preserve the distinctions that matter.
