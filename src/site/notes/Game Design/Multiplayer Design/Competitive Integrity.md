---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/competitive-integrity/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on competition rules, result validity and fair treatment.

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

## What players can verify

Give players enough information to understand the outcome, without exposing information that would compromise other participants or security. A match record can show the rules version, objective scores and whether a result was voided. It doesn't have to expose private reports or technical detection methods.

The [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|cheating prevention chapter]] looks at prevention from the design side. [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]] addresses conflicting views of shared state, and [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|player trust]] covers the consistency of expectations and feedback.

Fair outcomes and safe social interactions are related but different goals. See [[Game Design/Social and Community Systems Design/Sportsmanship and Competitive Social Design\|Sportsmanship and Competitive Social Design]] and [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery\|Conflict Resolution and Group Recovery]].

