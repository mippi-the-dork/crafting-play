---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/social-npcs-and-relationships/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on creating understandable social behavior and interactions.

A character refuses to trade because the player attacked a member of their group. Another character still offers help because they have a different relationship. The interesting part is how the player understands those distinctions.

## Model relevant relationships

| Fact | Possible effect |
|---|---|
| Faction membership | Shared access or hostility. |
| Personal relationship | Trust, willingness to help or refuse. |
| Reputation | Response to relevant known actions. |
| Current state | Availability, fear or urgency. |

A number isn't a complete personality. A relationship score can support decisions, but define what actions change it, who knows about those actions and what thresholds mean. A merchant shouldn't gain perfect knowledge of an event in a distant region unless the game establishes that information can travel.

### Separate a relationship threshold from its visible consequence

A fictional merchant uses an authored trust value from zero to ten. They permit ordinary purchases at every value but offer credit only at trust six or higher. A separate availability condition can suspend all transactions during an alarm.

| Trust | World condition | Purchase | Credit |
|---:|---|---|---|
| 5 | Ordinary | Allowed | Not allowed |
| 6 | Ordinary | Allowed | Allowed |
| 8 | Alarm | Not allowed | Not allowed |

The last result is not a change in the merchant's relationship. The world condition temporarily prevents the service. If the merchant uses the same refusal line for distrust and an emergency closure, the player may incorrectly conclude that they damaged the relationship.

Choose feedback that distinguishes the relevant cause. Not every internal value needs to be displayed numerically. The player does need a reasonable way to understand the consequence and whether a different action can change it.

Now reduce trust from six to five during an already accepted credit transaction. Decide whether the existing agreement remains valid or is canceled. The threshold for accepting a new agreement does not automatically define what happens to an existing one. Record the decision, its narrative justification and the required state change.

## Communicate consequences

A changed greeting or service refusal can help players understand the social state. Provide appropriate cues and ways to recover if the relationship affects required progression. If reconciliation is impossible, make the decision and consequences clear enough to support the intended experience.

Use different levels of behavior detail depending on role. A major companion may require specific dialogue and authored story states. A background resident may only need a few reliable responses to local conditions.

Work with narrative on motivations and dialogue. See [[Game Design/Narrative and Quest Design/Character Goals and Motivations\|character goals]], [[Game Design/Narrative and Quest Design/Dialogue Design\|dialogue design]], [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|narrative agency]] and [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|agent knowledge]].

## Test what the relationship actually changes

A town NPC starts friendly toward the player. If the player steals food, one relationship value decreases. That doesn't tell us whether the NPC refuses a trade, warns a guard or simply speaks differently.

Define the behavior thresholds and how they recover. If trust can move in both directions, a value near the threshold might repeatedly switch dialogue or behavior. One option is to enter distrust below 30 and leave it above 40. This is hysteresis, using separate boundaries to avoid rapid switching. The numbers are examples, not recommended values.

Make the relevant relationship cues observable without exposing every hidden value. Test theft, an attempted repair of the relationship and returning after a long absence. Use [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|NPC knowledge]] to decide whether the NPC witnessed the act. Use [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|narrative agency]] to decide what the resulting choices communicate.


For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Use more than a single friendship value where it matters

Imagine a merchant who trusts the player to repay debts but belongs to a faction that opposes the player's current mission. A single friendship score might hide that conflict. The merchant could remain willing to trade while refusing to provide information about the faction.

| Information | Effect on behavior |
|---|---|
| Personal trust | Willingness to lend equipment |
| Faction standing | Access to faction-controlled services |
| Knowledge of recent action | Response to a witnessed or reported event |
| Current fear | May temporarily refuse interaction regardless of trust |

These are possible dimensions, not a request to simulate a person's entire personality. Add a dimension only when it supports decisions the player can understand.

## Define how the NPC learns and how the player repairs a relationship

A player breaks a rule while no NPC is present. If that action affects global reputation immediately, establish why the world has that information. If only witnesses know, design the way reports change other NPCs' beliefs. The player needs enough feedback to understand the consequence without necessarily seeing every internal value.

A reconciliation task might restore access to a merchant without making the faction friendly. Keep the effect and its scope clear. If a required quest depends on a relationship threshold, provide an intended alternate path when the threshold can't be restored.

Test the same action with a witness, without a witness and with a delayed report. See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|AI Knowledge Memory and Beliefs]] and [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest States and Dependencies]].

## Exercise: prevent a delayed report from undoing reconciliation

An NPC receives a report of an earlier offense after the player completes a reconciliation task. If the report blindly subtracts trust, the repaired relationship may be broken again by an event already accounted for.

Choose whether reconciliation covers a specific incident or simply increases the current trust value. Under the first policy, a repeated report of that incident must not apply its penalty again. Under the second, the late report may legitimately change the relationship.

Record incident identity, who knows it and which consequences have been applied. Test duplicate reports and reports arriving out of order. The player's interpretation depends on the intended scope of reconciliation, not on the use of a particular AI architecture.


## Reconcile a specific incident without erasing unrelated history

A fictional village tracks a merchant's personal trust as a baseline of eight plus active incident penalties. The supported range is zero to ten. Incident A is worth minus three trust and incident B is worth minus two. Each incident can be applied only once when the merchant learns of it. Reconciliation for A removes only A's penalty and marks A resolved, even if the merchant has not yet received the report. A later duplicate or delayed report for resolved A cannot restore its penalty.

| Event | Active penalties | Trust |
|---|---|---:|
| Initial state | None | 8 |
| Merchant learns of A | A: -3 | 5 |
| Merchant learns of B | A: -3, B: -2 | 3 |
| Player reconciles A | B: -2 | 6 |
| Duplicate report of A arrives | B: -2 | 6 |
| Duplicate report of B arrives | B: -2 | 6 |

Compare a different event order: reconciliation for A occurs before either report arrives. Receiving A afterward has no effect under this policy, while receiving B reduces trust to six. The final result is the same as the first sequence.

If reconciliation were instead a general increase of three trust, it would not necessarily produce the same result. For example, reconciliation at trust eight would raise the clamped value to ten; later penalties for A and B would reduce it to five. These are two different meanings for reconciliation, not merely different ways of storing a number.

This fixture intentionally treats trust as a derived value from unresolved known incidents rather than applying irreversible changes to a clamped total. A real relationship system might also support positive events, decay or authored story changes. Define how those interact before combining them. Communicate whether the player has repaired a particular offense or improved the relationship more generally. See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs|knowledge and report identity]] and [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices|meaningful consequences]].
