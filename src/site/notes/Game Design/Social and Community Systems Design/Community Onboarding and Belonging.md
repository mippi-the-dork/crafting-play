---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/community-onboarding-and-belonging/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Learning to play a game and learning to participate in its community are different tasks. The tutorial may teach how to swing a sword, but a new player joining a group might not know how loot is shared or whether they can ask questions.

## Teach the local rules

| Moment | What should be understandable |
|---|---|
| Before joining | Activity purpose, commitment and expectations |
| Joining | Who is present and what permissions apply |
| First interaction | How to communicate or opt out |
| First mistake | How to retry or ask for help |
| Leaving | What state or rewards persist |

The goal isn't to make every person talk. A player who prefers quiet participation should still be able to understand and complete activities. Give them communication alternatives where possible.

Introduce a group through low-risk activity rather than dropping people into a timed challenge where inexperience harms everyone. Use clear role descriptions, examples and optional mentoring. Don't assume an experienced player understands a specific community's customs.

Try joining your own prototype on a fresh account, with voice disabled. Can you find an activity, understand its expectations and leave without needing a friend to explain it? Then test with real newcomers.

Read [[Game Design/Social and Community Systems Design/Mentorship and Helping Systems\|Mentorship and Helping Systems]], [[Game Design/Multiplayer Design/Player Communication\|Player Communication]], [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]] and [[Game Design/Frameworks & Models/PENS Model/PENS Model\|relatedness in PENS]]. Victoria Tran's [*Designing Game Communities for Kindness*](https://gdcvault.com/play/1026782/Designing-Game-Communities-for) is further study.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Teach the first social decision

A first-time player enters a cooperative lobby with room labels such as casual, learning and expert. These words are only useful if they tell the player something about the experience they're agreeing to.

Show concrete expectations. A learning room might allow retries, optional guidance and no speed requirement. An expert challenge might state its required equipment and expected mechanics. Avoid implying that a badge guarantees someone's behavior.

| Newcomer question | Design response |
|---|---|
| Can I join without voice? | Show available communication methods |
| Will I slow everyone down? | Explain whether practice and retries are expected |
| Who gets the reward? | Preview participation and ownership rules |
| Can I leave? | State the effect on progress and the group |

Don't force players to disclose their experience level publicly to access basic activities. Let them choose a suitable activity and change their mind.

Test the lobby twice with new players. First, let them rely on labels alone. Then include concrete expectations and a practice activity. Compare whether they pick a suitable group and can explain how to leave. See [[Game Design/Social and Community Systems Design/Mentorship and Helping Systems\|Mentorship and Helping Systems]] and [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]].

### Let a newcomer inspect the commitment before joining

Imagine a player entering a harbor where three groups are recruiting for repair activities. All three offer useful participation, but their expected duration and coordination differ. A newcomer wants to help for a short period without using voice chat.

| Preview property | Why it matters |
|---|---|
| Expected activity | Understand what the group is doing |
| Approximate duration | Decide whether enough time is available |
| Communication requirements | Identify a compatible way to participate |
| Contribution and reward rules | Understand what the player is agreeing to |
| Departure policy | Know how to leave without an unexpected loss |

A preview does not need to expose private member information. It should communicate the relevant activity contract, supported by actual group settings or declared expectations.

Test a player who declines every listed group. They should retain ordinary access to supported solo activities and be able to inspect another group later. A successful onboarding flow does not require the player to join immediately.

Observe the first group activity after acceptance. Does the experience match its preview? If a room labeled learning expects expert execution, the problem may be a mismatch between the advertised commitment and actual behavior. Changing the label alone may not solve it.

Use a separate follow-up task to discover whether the newcomer can find another suitable activity independently. Distinguish understanding the available options from feeling personally welcome in the group. Both matter, but they require different evidence.

## Follow a voluntary first group activity

Imagine a small harbor repair game. Players can enter a practice dock alone or join a group repairing a bridge. The repair lobby previews the expected activity, communication options, reward ownership and exit policy. No voice or public experience declaration is required.

| Step | New player | Returning player |
| --- | --- | --- |
| Discover | Find learning activity | Find changed activity rules |
| Preview | Learn repair and time expectations | Compare changes to prior play |
| Join | Choose a role or observe | Select familiar or new role |
| Participate | Use signals and optional guidance | Relearn changed mechanics |
| Finish or leave | Know earned rewards and next step | Know what still persists |

Test the same activity with voice disabled. Show joint repair progress and meaningful signals such as "ready", "need help" and "stop". A silent player should not need to guess whether their action is helping. The team should also be able to distinguish no response from agreement.

If a newcomer declines an invitation, the dock remains accessible. A declined player can later start their own activity or choose another group. On leaving the bridge at a safe checkpoint, the player retains already earned rewards. Unfinished repair work follows the stated policy.

## Observe the first decision

```text
What the player expects:
What information they use to choose:
Whether the group requires optional communication:
How a request is declined:
What happens after a mistake:
What the player understands about leaving:
Evidence of a voluntary next interaction:
```

Test whether players choose a suitable activity and can explain the group rules, not whether they always accept an invitation. More invitations accepted does not automatically mean better belonging.

Link to [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity#Specify ready-state changes\|the party state test]] when defining the join flow and [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy#Use a contact policy matrix\|the contact policy matrix]] for protective defaults.

## Don't confuse joining with finding a suitable group

A community discovery screen can improve its join conversion while making the experience worse for newcomers. Imagine two versions of a lobby, each tested with 100 eligible participants who see the screen once. Version A emphasizes a prominent join button. Version B previews the activity's commitment and makes declining equally easy.

These are invented observations for an exercise, not measured player behavior.

| Observation | Version A | Version B |
|---|---:|---:|
| Players who join | 80 | 60 |
| Joined players who report a suitable activity | 40 | 45 |
| Players who decline | 20 | 40 |

Version A has an 80% join rate; version B has a 60% join rate. Among joiners, the reported suitability rates are 50% and 75%. Across all exposed players, the rates of joining and reporting a suitable activity are 40% and 45%.

Which version is preferable depends on the design objective. Neither table tells us whether declining players understood the choices, whether reporting was affected by social pressure, or whether people who joined felt able to leave. It also doesn't establish that the interface caused the difference.

Run a follow-up task with people who decline: ask them to find another activity, explain its requirements and identify how they would exit. Offer a private way to report mismatched expectations. Avoid collecting unnecessary personal information merely to measure belonging.

When you compare versions, keep the denominator visible. Measure understanding, appropriate selection and voluntary return separately from initial conversion. A player who knowingly chooses solo play may be an onboarding success even though they never join a group.

See [[Game Design/Social and Community Systems Design/Social Design Fundamentals|Social Design Fundamentals]] for individual and collective benefit, and [[Game Design/Social and Community Systems Design/Social Affordances and Consent|Social Affordances and Consent]] for the difference between an invitation and a commitment.
