---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/mentorship-and-helping-systems/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Helping another player should give them a chance to learn or accomplish something, not turn them into a resource for the helper. A powerful player who deletes every enemy might clear the objective but remove the beginner's opportunity to practice.

## Design the help, not just the reward

| Mechanism | Useful when | Guard against |
|---|---|---|
| Optional guidance | The learner has a question | Unwanted instructions |
| Shared practice | Safe repetition matters | The mentor completes all actions |
| Assistance request | Someone is blocked | Revealing unnecessary player information |
| Teaching role | A group wants guided learning | Gatekeeping or authority abuse |
| Recognition | Helpful behavior matters | Farming repeat encounters for rewards |

Help should be optional on both sides. Make it easy to end the interaction without penalizing the other person. If rewards encourage mentoring, test whether repeatedly creating low-level accounts or staging fake encounters defeats the purpose. Don't tie essential progression to accepting stranger contact.

### Preserve the learner's opportunity to practice

A fictional training encounter requires recognizing a shield opening and selecting a response. A mentor can reveal the opening, explain the rule or complete the attack themselves. All three forms of assistance might help the pair finish the encounter, but they leave different decisions to the learner.

| Help type | Learner's remaining task |
|---|---|
| Reveal opening | Interpret cue and choose response |
| Explain rule | Apply the rule in the current situation |
| Complete attack | Observe result, no execution required |

The appropriate help depends on what the learner requests. Someone seeking assistance to finish a difficult mission may reasonably prefer direct help. Someone practicing a mechanic needs an opportunity to perform it.

Provide a way to indicate the desired type of assistance before the mentor commits an action that removes the practice opportunity. A mentor should also be able to decline if the requested assistance is not something they want to provide.

Compare the first encounter with a later fixture using the same rule in a different arrangement. Record whether the learner recognizes the relevant cue and chooses a response independently, with the necessary access supports still available.

A completion reward for helping should not become evidence that learning occurred. The completion record and the learning observation serve different purposes. Avoid creating incentives to rush learners through the activity merely to satisfy a mentor's reward condition.

## Observe learning

Ask the learner to attempt a similar task without assistance afterward. Did they learn the rule, or did someone simply do the work? Avoid judging the mentor only by completion speed.

Use [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|Teaching Mechanics Through Level Design]], [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience\|Onboarding and First-Time Player Experience]], [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]] and [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing\|Social Playtesting and Abuse Case Testing]]. The paper exercise in [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|Harbor Crew]] includes a help action that still leaves the recipient control over the final contribution.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Decide when the learner needs to act

Imagine a mentor showing a beginner how to parry a shield attack. If the mentor defeats the enemy before the beginner attempts a parry, the objective completes but the skill isn't practiced.

Create space for the learner to act. The mentor might demonstrate the timing, then stand nearby while the beginner attempts it. A failed attempt should be recoverable. Offer a hint only when requested or when an agreed guidance setting allows it.

| Helping stage | Learner's decision |
|---|---|
| Request | Choose what kind of help is wanted |
| Demonstration | Watch or skip |
| Practice | Attempt the action |
| Feedback | Ask for a hint or retry |
| Exit | Continue alone or end the activity |

If rewards recognize mentors, don't award them on the basis of the beginner's failure or time spent in the group. That's an incentive to keep someone dependent. Recognition can instead be optional and separate from power progression.

Test the same learning objective with no mentor, a mentor who offers hints and a mentor who demonstrates. Ask the learner to solve a related encounter alone afterward. Use [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience\|Onboarding and First-Time Player Experience]] and [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|Harbor Crew]] to build a practice scenario.

## Measure what the learner can do afterward

Create two versions of a simple shield encounter. In both, the learner must recognize a windup and choose when to parry. Give a learner and mentor five attempts. In one version the mentor can defeat the enemy on the learner's behalf. In the other, the mentor can demonstrate, ping the windup or reset the practice target, but only the learner can complete the parry objective.

After the assisted session, ask the learner to face a second enemy with the same timing rule but a different animation. Remove all mentor input. Observe both whether they parry and whether they can explain the cue they used. If they memorized the first animation without recognizing the underlying timing rule, the second encounter may expose that gap.

| Measure | Record |
|---|---|
| Help requested | Demonstration, hint or intervention |
| Learner action | Who performed the critical action |
| Recovery | Whether a mistake permits another attempt |
| Transfer | Independent success on the new target |
| Choice | Whether help could be declined |

A mentor reward based only on completed encounters may favor completing objectives for others. A reward per failed attempt may favor keeping a learner in practice. Try the mechanics with the reward enabled and disabled. Watch what happens when the mentor wants the reward more than the learner wants assistance.

### Learner observation record

```text
Skill being practiced:
What the learner knew before:
Type of help requested:
Action the mentor performed:
Action the learner performed:
Recovery after failure:
Independent follow-up task:
What the learner understood:
Change to help permissions:
```

This record is also useful for ordinary cooperative playtesting. A group's objective completion may hide that only one person understands the mechanic. See [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]].

## Give the learner a way to take back the action

A mentor can demonstrate how to activate a puzzle mechanism. If demonstration immediately completes the learner's objective, the learner may never get a chance to practice.

Offer a distinction between explaining, demonstrating and completing the action together. A resettable practice fixture can allow demonstration without consuming the learner's only attempt. The learner should be able to decline or end assistance.

Test a mentor who moves too quickly, a learner who wants to retry and a learner who explicitly requests completion help. These are different legitimate needs. Record independent performance afterward only when learning was the stated objective.

See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|testing understanding]].

## Escalate assistance without replacing the learner's decision

A learner is practicing a repair puzzle with three controls. Their goal is to identify which control releases pressure before opening a valve. The mentor knows the solution. Repeated failure can justify offering more help, but it does not authorize the mentor to take over.

| Requested help | Mentor action | Decision retained by learner |
|---|---|---|
| Direction | Identify the relevant gauge | Interpret the reading and select a control |
| Explanation | Describe the pressure rule | Apply the rule to the current arrangement |
| Demonstration | Solve a separate practice fixture | Apply the demonstrated method independently |
| Completion | Perform an agreed action in the live fixture | Decide whether to delegate and what to do next |

Treat these as options rather than mandatory stages. An experienced player with an unfamiliar interface might want a demonstration immediately. Someone who already understands the rule may only need an accessibility adjustment. Assistance level is not a ranking of player competence.

Suppose the learner permits direction but rejects explanation. The mentor may offer explanation again only according to the agreed prompting policy; a failed attempt is not permission to reveal the answer. If the learner later requests demonstration, use a resettable example that preserves their live attempt. If they revoke help before a pending intervention, reject that intervention rather than treating the earlier request as permanent authorization.

In a playtest, give the learner a different arrangement with the same pressure rule afterward. Record whether they identify the gauge, interpret it and choose the correct control. Keep accessibility supports in place. Independent performance means no mentor supplying the decision, not removing tools a player needs to access the task.

Compare requested help, actual assistance and retained decisions. If mentors consistently supply more than requested, inspect the available actions, feedback and rewards before attributing the problem solely to their behavior.

See [[Game Design/Social and Community Systems Design/Social Affordances and Consent|Social Affordances and Consent]] for revocation and [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging|Community Onboarding and Belonging]] for making help discoverable without making it obligatory.
