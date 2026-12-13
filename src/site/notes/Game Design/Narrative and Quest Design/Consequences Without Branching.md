---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/consequences-without-branching/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on recognizing player decisions through state, presentation and authored responses without duplicating whole story paths.

A quest always ends with the same ferry departing. That doesn't mean every player has the same experience. What they accomplished before departure can affect the world, the people they leave behind and how they understand the ending.

Don't confuse the endpoint with the consequence.

## Keep separate records of what changes

| Record | What it represents | Example |
| --- | --- | --- |
| Quest milestone | Required progression | Ferry is ready to depart. |
| Durable fact | Something the player accomplished | Pump was repaired. |
| World condition | A system or simulation result | Workshop remained dry. |
| Presentation | How the game communicates those facts | Dry equipment and a worker's acknowledgment. |

An authored scene can read those facts and react locally. You don't need to maintain a separate copy of the entire quest for each combination. But the facts that matter must survive the transition into that scene.

## Worked example: Harbor Relay departure

Use the rules from [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints\|Harbor Relay]]. With three starting work tokens, the radio takes one and two remain for optional tasks.

| Optional work completed | Workshop | Shelter | Beacon |
| --- | --- | --- | --- |
| None | Flooded | Closed | Unlit |
| Pump | Dry | Closed | Unlit |
| Shelter | Flooded | Open | Unlit |
| Beacon | Flooded | Closed | Lit |
| Shelter and beacon | Flooded | Open | Lit |

There are five legal ending profiles, including departing with unused tokens. These are world states, not five separately written endings.

In every profile the ferry departs. Keep one authored scene for the departure and use a small number of state-driven responses. The workshop can be dry or flooded. Residents can wait under cover or remain outside it. The beacon can be visible or dark. Each presentation change has a specific condition.

These examples describe consequences of this fictional prototype only. They don't imply that an unlit beacon causes injury or that a closed shelter causes anyone to miss the ferry. Don't introduce additional outcomes without writing their rules.

## Choose the acknowledgment that fits the decision

A player cannot always see the workshop from the ferry. A crew member could mention the condition after returning. The response needs to happen where the player can understand the connection. A delayed consequence isn't a problem if the game preserves the relevant fact until it matters.

A line thanking the player for opening the shelter should not play when the shelter is closed. A line saying the player protected everyone is also too broad if it implies outcomes the system doesn't track.

> [!WARNING] Don't promise consequences you can't preserve
> A shared ending is fine. Silently discarding a choice the game presented as a lasting commitment is not. If the player was offered an expressive response, a local acknowledgment may be enough. If they were offered a change to the world, preserve that change as long as the promise requires.

### Separate consequence coverage from spoken coverage

Return to the five Harbor Relay ending profiles. Suppose the departure scene can show all three relevant world conditions, but its available voice budget supports only one optional acknowledgment per departure. Choose a fictional priority rule: beacon acknowledgment first, shelter acknowledgment second, pump acknowledgment third. If no optional work was completed, use no optional line.

| Completed optional work | Spoken acknowledgment | Other required presentation |
|---|---|---|
| None | None | Default conditions |
| Pump | Workshop | Dry workshop |
| Shelter | Shelter | Open shelter |
| Beacon | Beacon | Lit beacon |
| Shelter and beacon | Beacon | Open shelter and lit beacon |

The last row is the important test. Prioritizing the beacon line must not close the shelter or erase the fact that it was opened. The underlying consequences remain independent of the line selection.

If the shelter cannot be seen from the departure location, provide another suitable acknowledgment when the player can observe it, such as a persistent record or a later response. A spoken budget is a constraint on delivery, not permission to discard a promised effect.

Test the same five profiles with audio skipped or unavailable. Required information must remain accessible through the project's supported channels. Decide which consequences need explicit confirmation and which are sufficiently evident in play. The scene should recognize what the player did without suggesting additional distant outcomes that the prototype never simulated.

## Specify the scene contract

```text
Required milestone:
Persistent facts consumed:
World conditions derived from those facts:
Shared scene content:
Conditional response for each fact:
Priority when several responses apply:
Save/load and revisit behavior:
Fallback when a character is absent:
What the player cannot change:
```

If responses overlap, establish a selection rule. It could show all three visual results and allow only one spoken acknowledgment based on relevance. Don't let the absence of an extra line incorrectly imply that its underlying effect did not occur.

## Test reconvergence

For the five profiles, verify the same departure milestone is reached. Verify each optional effect independently, including that unrelated work doesn't change it. Save and resume after each completed task if the game supports that flow. Retest the scene if you add another objective that reads the same facts.

The paper exercise checks the intended state model. A real build still needs tests for presentation, saving, timing, and player understanding.

Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest States and Dependencies]] for persistent state rules, [[Game Design/Narrative and Quest Design/Branching and Reactive Narratives\|Branching and Reactive Narratives]] for larger story structures and [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] for assessing the player's experience.

## Further reading

- Wardrip-Fruin, Noah, Michael Mateas, Steven Dow and Serdar Sali. [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369). DiGRA, 2009.
- [[Game Design/Narrative and Quest Design/Systemic and Emergent Storytelling\|Systemic and Emergent Storytelling]]

## Distinguish an acknowledged choice from a changed opportunity

A town may thank the player for repairing a generator regardless of whether the repair grants a new service. Acknowledgment communicates that the game noticed an action. A changed opportunity alters what the player can do.

For a fictional harbor, repairing power unlocks a night ferry; recovering a family keepsake changes the captain's greeting. Both can matter, but they fulfill different promises. If the quest describes the keepsake as a way to secure transport, a greeting alone may not fulfill that promise.

Write down the expected acknowledgment, mechanical consequence and persistence separately. Test both choices independently and together. If a player misses a greeting because they approach from another entrance, the ferry availability must not depend on hearing that line unless listening is an explicit requirement.

Use [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices|meaningful choices]] to evaluate whether the consequences match the decision communicated to the player.

## Verify a consequence at its point of use

A ferry departs in one shared scene. Before departure, the player may send a supply crate to the destination, consuming their only shipping permit. The crate travels independently and may arrive before or after the player. Assume a delivered crate allows a workshop to open, and the workshop has no other prerequisites.

| Crate committed | Crate arrived | Workshop available |
|---|---|---|
| No | No | No |
| Yes | No | No |
| Yes | Yes | Yes |

The commitment is durable immediately, but the promised opportunity depends on delivery. A departure acknowledgment can recognize the shipment without claiming that the workshop is already open. On arrival, a player whose crate is still in transit needs a way to discover its status.

If the workshop is the promised consequence, test it when the player actually tries to use it. A correct departure line is not sufficient evidence that the opportunity exists. Conversely, when the crate arrives, the workshop should become available even if the player missed the departure acknowledgment.

Specify how the shipment progresses when the destination is unloaded, if the game supports that behavior. Decide whether delivery is guaranteed or can fail. Failure would add another outcome to the contract and needs its own communication and recovery policy.

This fixture uses one shared departure scene and three reachable shipment states. The state count is not a measure of authoring cost. Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies|durable and temporary state]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|world persistence]] to identify where the consequence must remain valid.
