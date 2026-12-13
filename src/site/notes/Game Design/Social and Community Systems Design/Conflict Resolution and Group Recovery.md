---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/conflict-resolution-and-group-recovery/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Not every disagreement is abuse. Two players might prefer different routes, disagree about loot or want different activity lengths. Some tension can make a social activity interesting. Unwanted contact and harmful conduct require different responses from ordinary strategy disagreements.

| Problem | Possible response |
|---|---|
| Different route goals | Visible options and agreement rule |
| Misunderstood task | Shared objective and status |
| Member unavailable | Substitute, safe pause or exit |
| Harassment | Immediate mute/block and report access |
| Repeated disruption | Restrict affected interaction and route to review |

A group vote can answer a legitimate design question. It can also let a majority repeatedly punish an individual for reasons unrelated to the game. Specify who initiates a vote, which actions are possible, visibility, cooldowns, exemptions and recovery rules.

```mermaid
flowchart TD
    A["Group problem"] --> B{"Safety concern?"}
    B -->|Yes| C["Protect<br/>affected players"]
    B -->|No| D["Offer coordination<br/>options"]
    D --> E["Resume or<br/>leave safely"]
    C --> F["Route for<br/>appropriate review"]
```

Never require a player to negotiate with someone who is harassing them. Give immediate protective tools independently of whether a formal review has finished.

Use [[Game Design/Multiplayer Design/Griefing Prevention and Player Safety\|Griefing Prevention and Player Safety]], [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]], [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]] and [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]]. Run a test where the party leader is the source of the problem. Can other players still find the tools they need?

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Resolve decisions without giving people unlimited power

Four players disagree about whether to continue into an optional encounter. The activity can be skipped without losing the current reward. A majority vote may be fine for choosing a shared route if everyone agreed to that rule when joining.

A vote to remove a player carries different consequences. The target might lose unfinished participation, access to a party or a deserved reward. Treat removal as a separate policy, with explicit reasons, limits and recovery. Don't automatically remove someone because they disagreed with the route choice.

| Conflict | Useful first response |
|---|---|
| Route preference | Show choices and time commitment |
| Strategy mistake | Clarify the shared state and retry |
| Incompatible time budget | Offer a checkpoint or safe exit |
| Disruptive communication | Protect the recipient and route serious concerns to review |

Provide alternatives before the conflict escalates. If a party can end at a checkpoint and retain completed rewards, players may not feel trapped in a disagreement over continuing.

Test a split vote, no response before the deadline and someone disconnecting during a vote. Also check that protected players can use mute or block without having to convince the rest of the group. See [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]].

## Choose a decision rule for a shared resource

Four players escort a wagon and have one repair kit left. Two want to use the kit on the wagon now, one wants to save it for the final stretch, and one is unsure. The group agreed before departure that a repair decision can be made at a checkpoint, with no penalty for abstaining.

Compare these possible rules before selecting one.

| Rule | What happens with a 2-1 vote and one abstention |
| --- | --- |
| Three of four required | No decision yet |
| Majority of votes cast | Repair approved 2-1 |
| Delegated repair role | Assigned role decides |
| Unanimous consent | No repair without all four agreeing |
| Timeout with no decision | Keep the kit and offer next checkpoint |

Each rule changes the experience. Majority of votes cast can keep play moving, whereas unanimity gives everyone a veto. Delegation can work if role authority was agreed in advance. An abstention is not an automatic yes.

For this prototype, choose the three-of-four rule. The timer ends without a decision, the kit remains and the group can reconsider at the next checkpoint. If one player leaves, cancel the pending vote and explicitly recompute eligibility before another vote. Do not silently convert it into the majority-of-votes rule.

### Resolve a group decision without overriding individual boundaries

A fictional four-person expedition permits an optional detour if at least three current members explicitly approve. Abstentions do not count as approval. The default is to continue along the original route.

| Responses from four members | Decision |
|---|---|
| Three approve, one declines | Detour approved |
| Two approve, one declines, one abstains | Original route |
| Two approve, two abstain | Original route |
| Four approve | Detour approved |

The decision rule applies to the team's route. It does not establish permission to move another participant's character, transfer their personal property or override their communication settings.

If someone leaves while voting, the original proposal is no longer a decision among the same four participants. One reasonable policy is to cancel and create a new proposal using the current membership. State the new threshold explicitly rather than allowing old responses to silently satisfy a different agreement.

Test an expired proposal, a tied decision and a member leaving before resolution. Distinguish the outcome of the shared vote from each participant's ability to decline unrelated personal interactions or leave the group.

A group decision can be legitimate even when not everyone prefers it. The social design problem is establishing the scope of that decision and preserving an appropriate recovery path for people who no longer wish to participate.

## Test decision and safety separately

- [ ] A tied vote preserves the agreed fallback.
- [ ] Leaving cancels or resolves a vote as declared.
- [ ] Repeated vote requests do not interrupt every action.
- [ ] A disagreement does not remove a participant's earned reward.
- [ ] Someone can mute, block or leave regardless of the vote result.

> [!WARNING] Do not put personal protection to a vote
> The wagon repair is a shared gameplay decision. The ability to stop unwanted contact belongs to the individual under the game's contact policy.

Use [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity#Specify ready-state changes\|the group revision test]] for membership changes and [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing#Write a test for each affected person\|the social test matrix]] to inspect repeated interruptions.

## Make the fallback playable when agreement cannot be reached

Four players escort a cargo cart through a fictional mine. At a junction, two prefer an optional salvage route and two prefer the direct route. The declared decision rule requires three approvals for the detour. The direct route costs four movement rounds and the detour costs seven; both lead to the next safe checkpoint.

A tied decision preserves the direct route, but that alone doesn't establish whether the players can continue. Suppose moving the cart requires two simultaneous operators. If both players who preferred salvage stop operating it, the two remaining players can still move the cart. If a third player leaves, the cart cannot move under that rule.

| Remaining willing operators | Can advance under this rule? |
|---:|---|
| 4 | Yes |
| 3 | Yes |
| 2 | Yes |
| 1 | No |
| 0 | No |

An approved route is not the same thing as a viable encounter. Define the recovery when participation falls below the minimum. A safe return to the previous checkpoint, a declared substitute or an orderly end to the activity may be appropriate. In this fixture, participants can end the expedition at the junction, retain previously earned rewards and forgo the unfinished delivery reward.

Don't infer agreement from someone continuing to move the cart. They may simply be trying to reach a safe exit. Avoid repeatedly prompting the same detour after the vote expires; reopening it should require a meaningful change in circumstances or an agreed reconsideration rule.

Test a tied vote followed by withdrawal, an approved detour followed by loss of an operator and a participant who uses personal protection tools during the decision. The ability to recover from a coordination failure must not depend on surrendering those protections.

See [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency|Interdependence and Shared Agency]] for minimum participation dependencies and [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity|Party Formation and Group Continuity]] for separate party and activity lifecycles.
