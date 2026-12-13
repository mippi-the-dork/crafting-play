---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-playtesting-and-abuse-case-testing/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A social feature can work perfectly in a playtest with friendly coworkers and break when people don't know or trust each other. Test ordinary play, misunderstandings, access barriers and deliberately disruptive behavior in controlled settings.

## Test the interaction contract

| Case | What to inspect |
|---|---|
| Help offered and accepted | Recipient retains useful choices |
| Help declined | No penalty or repeated contact |
| Shared item claimed twice | Ownership remains valid |
| Leader disconnects | Group can recover or leave |
| Multiple reports on one person | No automatic guilt assumption |
| Blocked contact tries another surface | Contact policy holds |
| Voice disabled | Essential information remains accessible |
| Small population | Queues remain understandable |

Abuse case testing asks how someone might misuse a supported interaction to cause unwanted outcomes. Keep these tests in approved environments with synthetic accounts, consent and appropriate specialist involvement. Don't expose real players to harmful behavior to test an unproven feature.

## Gather evidence from different groups

Watch strangers, friends and mixed-experience groups. Ask participants separately what happened. A confident group leader may describe a great experience while quieter players had little agency. Don't treat silence as agreement.

Read [[Game Design/Multiplayer Design/Multiplayer Playtesting\|Multiplayer Playtesting]], [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility Testing]], [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|Playtesting Fundamentals]] and [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|Live Experimentation and Guardrails]]. Write expected protective results and owner responsibilities for every safety-related test, not just whether the button fired.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

### Verify the recovery task, not just the protective button

A fictional player receives an unwanted invitation while preparing equipment. They decline the invitation, block further contact from that sender and return to their preparation task.

A narrow functional test checks whether the decline and block controls report success. A broader interaction test also checks whether the original equipment selection remains intact, the player can resume navigation and no new direct invitation from the blocked pair can interrupt the task.

| Test stage | Evidence |
|---|---|
| Preparation interrupted | Original task state recorded |
| Invitation declined | No shared action authorized |
| Block applied | Current contact policy updated |
| Preparation resumed | Useful selection and navigation restored |
| Subsequent permitted gameplay | Unrelated activity remains available |

Run the fixture with supported input methods and presentation settings. Include a delayed invitation that was already in transit before the block. It should not become an authorized interaction solely because an older request existed.

Use controlled test accounts and agreed safety procedures. Do not expose participants to actual abusive strangers simply to reproduce a known failure. A simulated unwanted contact can establish the interaction contract while a separate voluntary study examines whether the controls are discoverable.

Record the affected person's ability to resume the intended activity, not only the sender's rejection message. A protective feature can function technically while leaving the recipient with unnecessary recovery work. That distinction is important when deciding what to improve.

## Build a test around a specific promise

Take the promise that declining a help offer doesn't interrupt normal gameplay. A friendly internal test may confirm the decline button closes a popup. But a sender could issue another offer while the recipient is engaged in a movement action, or a pending offer could reappear after reconnect.

| Test condition | Expected evidence |
|---|---|
| Decline during movement | Input and movement remain available |
| Repeated offers | Defined request limits are enforced |
| Decline then logout | No unwanted active assistance after reconnect |
| Block during pending offer | Pending interaction ends under policy |
| Accept then leave | Shared action resolves or cancels safely |

Run these with scripted synthetic accounts in a controlled test environment. Check both the UI and the accepted interaction state. A popup that disappears while permission remains active is a hidden failure.

Write separate notes for design problems, implementation defects and conduct policy questions. A designer can change an incentive or clarify a rule, but shouldn't improvise moderation sanctions for real players.

For playtests with people, describe the scenario in advance, provide a way to stop and avoid asking participants to endure harmful interactions. See [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|Playtesting Fundamentals]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]].

## Write a test for each affected person

Social tests often need more than one viewpoint. Take the shared traversal boost in [[Game Design/Social and Community Systems Design/Social Affordances and Consent#Trace competing offers\|Trace competing offers]]. A is the sender, B is the recipient, and C observes the activity. All accounts are synthetic and are used in an approved environment.

| Condition | Sender A | Recipient B | Observer C |
| --- | --- | --- | --- |
| Valid offer accepted | Sees reserved action | Knows what is accepted | Sees permitted gameplay state |
| Decline | Receives neutral result | Retains full movement | No private refusal detail |
| Offer expires | Cannot start boost | Pending prompt closes | No change to movement |
| Block before commit | No approved action | Contact protected | No block notification |
| Reconnect after cancellation | No active reservation | No stale prompt | No phantom animation |

Specify exact preconditions before running each row. Clear prior offers, give the accounts the same map and rules, and establish range and permissions. Test the accepted state as well as the display. A missing prompt is not proof that the request cannot commit.

## Copy-ready social test case

```text
Interaction promise:
Actor, recipient and observer:
Preconditions and permissions:
Action and ordering:
Expected authoritative state:
Expected feedback for each participant:
Expected protection and recovery:
Evidence to collect:
Responsible owner:
```

For repeated unwanted offers, test the declared request limits without exposing real players to harassment. Include legitimate accessibility input patterns so the test does not accidentally penalize someone for interacting slowly or differently.

A product may need specialist safety testing beyond a designer's game mechanic fixture. Do not treat a table of expected outcomes as an approved conduct policy. See [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals#Trace a report without exposing a player\|the report flow]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|the fixture chapter]].

## Run the same case from both perspectives

A fictional guild inventory permits officers to approve requests for shared materials. The designer wants officers to manage limited resources without giving them an opportunity to strand a member's personal items.

Start with two synthetic members and one synthetic officer. Each member contributes three personal items to a common project, then requests withdrawal before the contribution becomes final. Run the same fixture twice, exchanging the member accounts. The expected result must depend on the stated permission and ownership rules, not the test operator's personal relationship with the officer.

| Observer | Evidence |
|---|---|
| Requester | Can see whether the request was granted, declined or pending |
| Officer | Can see available resources and authorized decisions |
| Other member | Doesn't receive private details of another person's request |
| QA | Can compare expected item ownership with the authoritative record |

Repeat with the officer absent, with a request arriving during approval, and after a permissions change. Use scripted accounts and fictitious identities; don't recruit someone to endure actual harassment or reveal private player information. A failed case is evidence about the product, not a judgment of the tester.

Link the result to the relevant [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership|ownership specification]] and record the safeguard that failed rather than only the visible symptom.

## Distinguish a test that fails from a test that never exercised the promise

A fictional game promises that blocking an account cancels a pending assistance offer. A regression test creates an offer, blocks the sender and checks that there is no pending offer. It passes. However, the offer might never have been created because the test accounts were outside the permitted interaction range.

A useful fixture establishes that the relevant action was possible before testing the protection.

| Stage | Required evidence |
|---|---|
| Establish | Both accounts eligible and within range |
| Positive control | Valid offer becomes pending |
| Intervention | Recipient blocks sender |
| Check | Pending offer no longer authorizes assistance |
| Negative control | Delayed acceptance cannot authorize assistance |
| Unrelated control | Recipient can still use ordinary movement |

If the positive control fails, the fixture is inconclusive for the cancellation promise. Investigate the setup rather than counting the missing offer as evidence of safety. If the protection works but movement fails, record a separate regression against unrelated gameplay.

Create a deliberately defective version of the toy state model in which a block fails to cancel a pending offer. The regression check should detect it. This is a useful way to examine whether the test distinguishes the intended rule from a plausible implementation defect. Do not introduce defective protections into a live environment.

Record the source revision, initial state, action order and observations that support each outcome. Distinguish passed, failed, inconclusive and not run. A specification review can establish that the expected rule is clear, but cannot establish that the actual service enforced it.

Use synthetic identities and approved environments, and arrange specialist involvement where safety or privacy is at issue. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy|Social Safety Defaults and Privacy]] for the policy and [[Game Design/Social and Community Systems Design/Social Affordances and Consent|Social Affordances and Consent]] for the relevant permission transitions.
