---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/competitive-integrity/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on competition rules, result validity and fair treatment.

A match can be mechanically balanced and still feel unfair. A player might lose after an unclear tie-breaker, receive a penalty for a server outage or discover that the winning strategy depended on an unintended map exploit.

Competitive integrity concerns whether a result is earned under the stated rules and whether those rules are applied consistently.

## Write the result contract

| Situation | Specify |
|---|---|
| Tie | Draw, overtime or defined tie-breaker |
| Simultaneous scoring action | Ordering, shared credit or tie handling |
| Disconnected participant | Rejoin period, substitution and result policy |
| Server failure | Whether to resume, void or record the result |
| Confirmed exploit or cheat | What changes immediately, what needs review |
| Rule or balance update | Which version governs an active match |

A tie-breaker suddenly revealed at the end of a 30-minute match is a poor place to teach a rule. Make the deciding condition visible before players commit to a strategy.

Separate a legal but dominant tactic from an exploit that violates an intended rule, and separate both from evidence of intentional cheating. A strong strategy may require balance changes. An exploit may require a fix and clear communication. Restrictions on accounts require an appropriate review and appeal policy, not a designer guessing intent from a loss streak.

The design team can identify what a system permits, set the intended rules and specify player-facing feedback. Engineering and security handle technical protections. Operations, QA and player safety specialists help investigate incidents and decide how to handle affected matches.

### Separate a provisional result from a committed result

Imagine a contest where the final capture appears on both clients, but the session loses its connection before the scoring authority confirms the match outcome. The visual score is useful feedback, but it does not by itself establish that a final result has been committed.

```mermaid
flowchart TD
    A[Match ends] --> B[Resolve official score]
    B --> C{Result confirmed?}
    C -->|Yes| D[Record final result]
    C -->|No| E[Apply interruption policy]
    D --> F[Deliver result and credit]
```

A project may support a pending result, a voided match or another explicitly documented outcome. Those policies should be chosen before production relies on ranked rewards.

The final result and the reward delivery can also have different lifetimes. If the result was committed before a player disconnected, reconnecting should recover that result according to the rules. It should not start another match settlement simply because the original reward animation was interrupted.

Test a disconnect before official resolution, after resolution but before acknowledgment, and after acknowledgment. Verify the same match identity across the records and player-facing presentation. A report or disputed result should enter the appropriate review process rather than automatically reversing an otherwise committed outcome.

Design establishes what constitutes a valid contest and which interruption outcomes are permitted. Engineering, service operations and the relevant integrity team establish reliable persistence and investigation procedures. Players need an understandable status, not an explanation of private security internals.

## What players can verify

Give players enough information to understand the outcome, without exposing information that would compromise other participants or security. A match record can show the rules version, objective scores and whether a result was voided. It doesn't have to expose private reports or technical detection methods.

The [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|cheating prevention chapter]] looks at prevention from the design side. [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]] addresses conflicting views of shared state, and [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|player trust]] covers the consistency of expectations and feedback.

Fair outcomes and safe social interactions are related but different goals. See [[Game Design/Social and Community Systems Design/Sportsmanship and Competitive Social Design\|Sportsmanship and Competitive Social Design]] and [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery\|Conflict Resolution and Group Recovery]].

## Define which result survives an interruption

Imagine a two-round match. The first round ends with A leading 4 to 2. During round two, the service fails before a result can be confirmed. The first round score exists in the authoritative record, but the complete match does not.

| Policy | Consequence |
|---|---|
| Resume from verified checkpoint | Retains prior progress if restoration is reliable |
| Replay the interrupted round | Preserves first round, may change later decisions |
| Void the match | No competitive result, even though some progress was valid |
| Award based on current score | Risks rewarding an incomplete contest |

You need to choose a policy in advance. If the system can't distinguish service failure from voluntary departure reliably, don't infer misconduct solely from the missing connection. Match outcome policy and account enforcement policy can be different.

## Test the deciding instant

A timed contest accepts scoring actions before an authoritative cutoff. At 9.990 seconds a valid score request is resolved, at 10.000 seconds the window closes. If the rule is end exclusive, an otherwise valid score resolved exactly at 10.000 doesn't count. If the game uses action initiation instead, it needs a different definition and evidence of when initiation occurred.

Specify the basis for evaluation before testing. Check a simultaneous score from each team, a delayed result, a repeated score request and a client displaying a result before it is confirmed. Where outcomes are irreversible, work with engineering to make the transition from active match to final record unambiguous.

Use [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]] and [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]] to define the timing contract. Review the player-facing explanation in [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]].

## Separate the contest result from the investigation

A fictional ranked match ends with Team A winning 5 to 4. One participant is reported after the result is recorded. The report is a request to investigate, not a finding. Decide separately what happens to the result, the participants' progression and any account action.

| State | What needs to be defined |
|---|---|
| Result recorded | Who can see the result and whether it's provisional |
| Investigation open | Whether rank changes are held or applied normally |
| Violation confirmed | Which competitive outcomes can be corrected |
| No violation found | Preserve legitimate results |
| Decision reversed | Restore affected records and explain the correction |

A correction to the standings doesn't necessarily make affected players whole. They may have lost an opportunity to qualify or spent limited entry resources. Define the recovery rule before the first ranked season rather than improvising a different remedy for each incident.

Design owns the competitive consequences and player explanation in collaboration with the enforcement and operations owners. Security and moderation determine evidence requirements; engineering owns authoritative records and implementation. See [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It|cheating prevention]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|recovery and compensation]].

## Apply corrections to the affected result rather than replaying settlement

A competition awards three standings points for a win, one per team for a draw and none for a loss. Two teams finish a match with A winning. A later authorized review changes the official result to a draw. Both teams have already received the original standings points.

| Result version | A's match contribution | B's match contribution | Change from previous version |
|---|---:|---:|---|
| Original win | 3 | 0 | A +3, B +0 |
| Corrected draw | 1 | 1 | A -2, B +1 |
| Same correction delivered again | 1 | 1 | No change |

The correction replaces the contribution from that match. It does not award an additional draw on top of the original win. The total contribution changes from three points to two because the scoring rule awards a different total for a draw.

A later legitimate match should retain its own result. If A earns another three points after the original match but before the correction, its combined contribution becomes four, not one. Do not restore the entire standings record to an earlier snapshot and discard unrelated progress.

This example assumes an additive standings system. A skill rating that depends on the order of prior outcomes may require a different correction procedure. Work with the ranking and service owners to determine the appropriate reconciliation.

Design specifies the permitted correction, player-facing status and consequences. Enforcement specialists authorize review outcomes, and engineering maintains the authoritative records. Test repeated corrections, unrelated subsequent matches and recovery after interrupted delivery. Use [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|recovery and compensation]] and [[Game Design/Multiplayer Design/Multiplayer Progression|progression ownership]] to trace the affected results.
