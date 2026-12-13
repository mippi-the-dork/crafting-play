---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/reporting-moderation-and-appeals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Reporting gives someone a way to ask the responsible team to review behavior. It isn't a substitute for immediate protection, and a report is an allegation, not proof.

## Design the player-facing flow

```mermaid
flowchart TD
    A["Report or safety concern"] --> B["Offer immediate protection"]
    B --> C["Submit with relevant context"]
    C --> D["Authorized review"]
    D --> E["Apply policy outcome"]
    E --> F["Communicate permitted result"]
    F --> G["Appeal route where applicable"]
```

The review can result in no action, an intervention or escalation. The reporting player should not be required to wait for a ruling before muting or blocking. Avoid showing private details about another person's account or the underlying investigation.

| Requirement | Why it matters |
|---|---|
| Easy access | Reporting during or after an activity |
| Clear categories | Capture the kind of concern |
| Minimal evidence | Avoid unnecessary personal data |
| Receipt | Confirm submission, not guilt |
| Review ownership | Trained authorized decision-makers |
| Appeal path | Correct mistakes and explain relevant process |

Don't automatically punish someone because several players report them. Coordinated false reports are possible, and raw counts lack context. Safety and moderation specialists define policy and review standards. Designers shape the interactions and recovery experience. Engineering and security own evidence protection and access controls.

Read [[Game Design/Multiplayer Design/Griefing Prevention and Player Safety\|Griefing Prevention and Player Safety]], [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]] and [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing\|Social Playtesting and Abuse Case Testing]]. Test reports after a match, accidental duplicate submissions and the case where the reporter blocked the reported player.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Give the report a useful context

A player reports unwanted chat after a match. They may remember the behavior but not the exact account name. The match result already knows the participants, so let them select a recent participant without asking them to type an identifier.

Offer relevant categories and a description field where appropriate. Explain what context is submitted, keep private information restricted and provide a receipt. The report should not publicly announce who sent it.

| Outcome of an action | What the player should understand |
|---|---|
| Report accepted | The concern has been submitted |
| Network error | Submission wasn't confirmed, retry may be safe |
| Contact blocked | Applicable contact restrictions take effect |
| Review complete | Only permitted outcome information is shared |
| Appeal submitted | The appropriate review process has begun |

Avoid designing public punishment feedback that lets a group infer which person reported them. A report ID can help support locate a case without exposing the contents to other players.

Electronic Arts' [*Positive Play Charter*](https://www.ea.com/commitments/positive-play/charter) and its [account restriction appeal documentation](https://help.ea.com/en/articles/security-and-rules/locked-banned-suspended-accounts/) are examples of distinguishing conduct expectations, protection and enforcement processes. They aren't a substitute for policies tailored to your game. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]] and [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]].

## Trace a report without exposing a player

In this hypothetical multiplayer game, A reports unwanted contact from B after a match. A chooses to block B at the same time. The report and block are distinct operations. The block takes effect according to the approved contact policy, whether or not the report succeeds.

| Stage | Player-facing result |
| --- | --- |
| Submit | Show what will be sent |
| Receipt | Confirm accepted report ID |
| Triage | No public declaration of guilt |
| Review | Restricted to authorized staff |
| Decision | Share only approved outcome information |
| Appeal, where available | A separate reviewed process |

The receipt lets A know the concern was accepted, not that B was found responsible. If the report response is lost, retry with the same submission identity or provide a safe route to check receipt. Do not create duplicate cases from one request by accident.

A review may establish a policy violation, determine that the evidence does not support one, or require more information. The designers do not define sanctions alone. Safety, privacy and moderation specialists own decisions about evidence requirements, authorized access, retention and review policy. Do not specify a universal retention duration or appeal entitlement without their guidance.

### Separate receipt of a report from a finding

A player submits a report about unwanted contact after an expedition. The interface confirms that the report was received. That acknowledgment does not establish that a violation occurred or that a particular enforcement action will follow.

| Stage | What the interface can establish |
|---|---|
| Draft | Report has not been submitted |
| Pending submission | Receipt not yet confirmed |
| Received | Report recorded for the declared process |
| Reviewed | Review completed, subject to disclosure policy |
| Appeal submitted | A separate review request has been received |

The labels and allowed disclosures depend on the actual moderation service. A game should not promise a particular investigation result from the submission screen or reveal private evidence about another participant.

Give the reporting player access to supported protective controls independently of the review timeline. Blocking contact or leaving an unwanted session should not require a finding first. Likewise, a person appealing an enforcement decision should receive a clear description of the available process without being encouraged to contact the reporter.

Test a failed submission, a repeated submission after a delayed acknowledgment and a return to the reporting history. Distinguish the authoritative receipt from the local animation that acknowledges input.

Design owns the player-facing clarity and supported protective actions. Moderation, trust and safety, legal and service owners determine review, retention, disclosure and appeal policies. Verify those policies with the responsible team rather than inventing a universal response schedule.

## Review the experience from both sides

- [ ] The reporter can obtain protection without waiting for review.
- [ ] The reporter can distinguish submitted from unconfirmed.
- [ ] Other participants cannot see who filed the report.
- [ ] The reported person receives only the information permitted by policy.
- [ ] The appropriate review or appeal route is discoverable when offered.
- [ ] A closed case does not silently lift an individual's block.

Test a false report in a synthetic environment, alongside duplicate submissions and a genuine report. Verify that staff tools and player-facing responses distinguish these cases without exposing protected evidence.

Use [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy#Use a contact policy matrix\|the contact policy matrix]] and [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing#Write a test for each affected person\|the social test matrix]] when specifying protection and review.

## Recover from a corrected decision without erasing independent protections

A fictional game restricts a player's access to ranked competition after an authorized moderation review. A later appeal overturns that decision. During the restriction, another player independently chose to block contact with the affected account.

The appeal changes the reviewed enforcement outcome. It does not grant permission to remove another player's block. Likewise, it does not necessarily remove a separate restriction established under an unrelated reviewed case.

| State | Before correction | After correction |
|---|---|---|
| Ranked restriction from case A | Active | Lifted |
| Independent restriction from case B | Active | Active |
| Another player's block | Active | Active |
| Case A review record | Original decision | Corrected decision recorded |

In this fixture, case B restricts public chat rather than ranked participation. Ranked access becomes available again if all other eligibility requirements are satisfied. Public chat remains restricted. Direct contact with the person who blocked the account remains prohibited under the current contact policy.

Consider the player who tries to queue while the corrected decision is still propagating to the gameplay service. Define a recoverable pending state rather than claiming that access is restored before it actually is. Repeated delivery of the same correction must not issue repeated compensation or overwrite an independent restriction.

What happens to missed seasonal rewards is a separate product and policy question. Do not automatically grant every reward the player might have earned or promise a particular remedy without the responsible team's approval.

Test an overturned decision, an upheld decision and a correction that arrives after another restriction has taken effect. Use synthetic accounts and authorized fixtures. Design owns the understandable recovery experience; moderation and legal specialists own the correction policy, and engineering owns authoritative enforcement and reconciliation.

See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy|Social Safety Defaults and Privacy]] for independent contact restrictions and [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery|Conflict Resolution and Group Recovery]] for preserving recovery paths.
