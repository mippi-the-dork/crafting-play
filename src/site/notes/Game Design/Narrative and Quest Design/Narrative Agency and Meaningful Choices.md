---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/narrative-agency-and-meaningful-choices/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on designing meaningful narrative choices and consequences.

Agency isn't the number of branches on a dialogue graph. It's the ability to act with intent and see that the action makes a meaningful difference within the game. The game can constrain a choice and still support agency. It can also promise a hundred choices that have no recognizable effect.

Noah Wardrip-Fruin, Michael Mateas, Steven Dow and Serdar Sali's [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369) (2009) investigates agency through the relationship between what players want to do and what the game supports. That makes the player's expectations and the underlying rules important.

## What does a choice affect?

| Choice type | Possible consequence |
|---|---|
| Tactical | Use a risky approach to solve the immediate problem. |
| Expressive | Respond with empathy, anger or restraint. |
| Relational | Gain or lose a character's trust. |
| Strategic | Commit scarce resources to one future outcome. |
| Interpretive | Decide what a clue means or whom to believe. |

A choice can have more than one purpose. A dialogue response may express an attitude and unlock a new way to complete a quest. See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful decisions]].

## Make the commitment intelligible

Suppose one transmission can warn a settlement or call a repair crew. Both goals are understandable. The player doesn't need to know the exact final outcome, but should know that the remaining power supports only one transmission.

If the game labels the options "settlement" and "crew" without explaining what a message accomplishes, the choice may be arbitrary. If it presents both as reversible and silently prevents the second, it misrepresents the commitment.

Uncertain outcomes are valid when the uncertainty serves the design. Distinguish incomplete information about the world from incomplete information about the rules.

### Make the cost knowable even when the outcome is uncertain

Imagine two possible uses of a single communications cell. One sends a warning to a settlement. The other sends a fault report to a repair crew. In both cases the game can establish that a message was received, but it doesn't simulate whether the settlement evacuates or the crew arrives.

The player can make an informed commitment without knowing the distant outcome. They need to know that the cell is consumed, that the recipients are mutually exclusive and what each message contains. The uncertainty concerns what happens next, not whether they accidentally spent the resource.

| Information | Needs to be established before commitment? |
|---|---|
| Only one cell remains | Yes |
| Selected recipient | Yes |
| Sending excludes the other recipient | Yes |
| Whether distant people act on the message | Not necessarily |
| Whether the station eventually recovers | Not necessarily |

An interface can communicate these distinctions without revealing a hidden optimal answer. Describe the immediate action accurately and avoid promising a result the game cannot establish.

Test a participant's prediction before commitment in a dedicated comprehension fixture. After the action, ask what they believe has happened and what remains uncertain. Keep that test separate from an unprompted run because asking about consequences can influence the choice itself.

If players disagree about whom to help, that can be entirely appropriate. If they disagree about whether they can send another message because the rules were unclear, investigate the communication. Meaningful ambiguity in values is different from an unintended ambiguity in action availability.

## Acknowledgment matters

A shared ending doesn't automatically invalidate earlier decisions. A character can remember how the player treated them even if both paths reach the same location. A resource choice can change the journey even when the same quest ends.

That acknowledgment should match the promise made by the choice. A major sacrifice followed by one irrelevant line may be insufficient. An expressive response may need only a small, believable acknowledgment. Don't imply every dialogue option changes the world if it doesn't.

## Exercise: audit one conversation

List all choices, the information available at commitment, the immediate consequence and the later consequence. Mark choices that exist only to express a response. Decide whether their presentation matches their actual role. Change one misleading option rather than adding another branch.

## Decide what the choice promises

An expressive choice can be meaningful even when it doesn't change quest progression. A player might choose whether to reassure a colleague or admit they're frightened. Both lead to the same next task, but the character's response helps establish the relationship.

A strategic choice makes a different promise. If the player is told a battery can power either medical equipment or a radio, they expect the selected use to have a consequence. A shared scene afterward can work, but it should account for which device received power.

> [!NOTE] Agency isn't the same as branch count
> A small number of understandable choices can support more agency than dozens of options that lead to indistinguishable results.

Noah Wardrip-Fruin, Michael Mateas, Steven Dow and Serdar Sali examine the relationship between a player's desires and the actions a game supports in [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369) (2009). Use that relationship to check whether a choice is communicating an action the game can actually resolve.

## Audit the promise and acknowledgment

| Choice | Before commitment | Immediately after | Later, if promised |
|---|---|---|---|
| Reassure colleague | Attitude expressed | Colleague responds | Relationship cue if tracked |
| Spend battery on radio | Cost and alternative known | Message sent | Relevant recipient response |
| Leave station | Understand remaining obligation | Objective abandoned | World remembers departure if supported |

A long-term consequence can remain uncertain. Don't confuse that uncertainty with hiding the fact that the action consumes a unique resource. Use [[Game Design/Narrative and Quest Design/Objective Design and Communication\|objective communication]] to explain the commitment and [[Game Design/Narrative and Quest Design/Branching and Reactive Narratives\|reactivity]] to recognize the consequences without unnecessarily duplicating scenes.

## Separate influence over events from influence over the ending

A scene can have a fixed ending while allowing the player to decide what to preserve along the way. Name the scope of the promise. If the choice concerns the workshop, the ending needn't change as long as the workshop does. [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Harbor Relay departure]] provides a small state model and a reconciliation test. Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] to see whether players connect the effect to their action.

## Exercise: distinguish control over a decision from control over its result

A player can decide which bridge receives the last repair crew. The weather may still prevent the selected bridge from opening on schedule.

State what the choice guarantees: allocation of the crew, an increased chance of opening, or actual access. If the choice guarantees access, a later random failure contradicts that promise. If the player is choosing how to allocate uncertain assistance, the uncertainty belongs in the decision.

Test acknowledgment even when the desired outcome does not occur. The player should be able to connect their action to the crew's assignment without being told that they controlled the weather.

## Further reading

- Janet H. Murray, *Hamlet on the Holodeck* (1997; [MIT Press paperback edition, 1998](https://mitpress.mit.edu/9780262631877/hamlet-on-the-holodeck/)).
- Noah Wardrip-Fruin, Michael Mateas, Steven Dow and Serdar Sali, [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369) (2009).
- [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]].

## Distinguish an alternative from an unavailable commitment

A relief station has two supply units. The player can allocate one unit to the clinic or two to the shelter. Allocations are permanent for this visit. Neither service can receive a partial delivery, and a service cannot receive its allocation twice.

| Current allocation | Units remaining | Clinic available? | Shelter available? |
|---|---:|---|---|
| Neither | 2 | Yes | Yes |
| Clinic | 1 | Already supplied | No |
| Shelter | 0 | No | Already supplied |

Both options are genuine at the initial decision. Once the player supplies the clinic, the shelter remains a relevant need but is no longer an available commitment. An interaction can still let the player ask about the shelter or express regret without implying that they can complete a second delivery.

A response labeled "Supply the shelter" should not silently become an expression of sympathy when its requirement fails. If circumstances can change between showing a choice and committing it, recheck its eligibility and explain why it is no longer available.

Test the sequence in both orders, including repeated requests. The allocation must be recorded only once per service and the resource balance must never become negative. The designer can still choose whether the remaining unit has a later use; that is a separate promise.

The intended dilemma is which service to support, not whether the interface will honor its label. See [[Game Design/Narrative and Quest Design/Objective Design and Communication|objective communication]] and [[Game Design/Narrative and Quest Design/Quest States and Dependencies|commitment and state dependencies]].
