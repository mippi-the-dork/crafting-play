---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/guilds-and-persistent-communities/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A persistent group, such as a guild or clan, gives players a place to return even when a particular activity ends. It can support long-term cooperation, teaching and shared goals. It can also make access to the game depend on a group's internal politics.

## Separate membership from authority

| Permission | Example |
|---|---|
| Member | Join eligible group activities |
| Organizer | Schedule events or invite under policy |
| Treasurer | Approve defined shared-resource withdrawals |
| Moderator | Manage group behavior within restricted scope |
| Owner | Change group settings and assign roles |

These are example roles, not a requirement. Give each the minimum power it needs and define how authority transfers, expires or is revoked. Don't treat social status as security permission.

The group needs rules for shared property, succession when leaders leave, inactive membership, voluntary exit and removal. A person leaving a guild should know which belongings are personal and which belong to the group. Make material changes visible to affected members.

### Separate membership changes from existing commitments

A fictional guild uses a communal workshop. A member reserves two shared components for an approved repair. Before the repair commits, their membership ends. The workshop has not consumed the components yet.

Specify what happens to the reservation, the member's personal inventory and any work already completed. In this fixture, membership is required to maintain a reservation. Departure releases the two components to the communal pool. Previously committed repairs remain intact and personal property stays with its owner.

| Property | On departure |
|---|---|
| Future workshop permissions | Revoked |
| Pending shared reservation | Released |
| Completed repair | Preserved |
| Personal items | Retained by owner |

A different guild contract might allow a departing player to finish a committed job. That requires an explicit exception and a clear boundary. It should not amount to indefinitely retaining authority over shared resources.

Test voluntary departure, removal by an authorized organizer and an interrupted membership update. Include an old workshop request arriving after the departure. The current permission state must govern new commitments.

These rules need to be understood before players donate or reserve valuable items. The guild's persistence should not depend on every contributor remaining a member forever. Establish the difference between a contribution to a community and a temporary commitment of personal property.

## Contribution without obligation

Offer several useful ways to contribute. A builder, mentor and occasional participant can all help a community without being ranked against one another by hours played. Consider flexible schedules and avoid creating obligations that punish teammates for someone taking a break.

Read [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]], [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]] and [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]]. Kraut and Resnick's [*Building Successful Online Communities*](https://mitpress.mit.edu/9780262528917/building-successful-online-communities/) is a research-based further reading source for membership, contribution, commitment and conflict.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Design for the day the founder disappears

A guild has a shared workshop with materials that members contributed. The founder stops playing. A new organizer can schedule activities but can't approve any workshop upgrades because those permissions belong only to the founder.

Decide whether important roles can be delegated, how succession occurs and what checks protect shared assets during a transfer. A reasonable design might require previously authorized officers to agree to a succession request after a declared inactivity period. The specific policy depends on the kind of community and what it owns.

| Event | Policy question |
|---|---|
| Officer leaves voluntarily | Which permissions end immediately? |
| Founder inactive | Who can request succession? |
| Shared upgrade pending | Can someone recover or finish it? |
| Member expelled | Which personal rewards and belongings remain? |

A guild bank needs permission checks at the time each transaction commits, not only when its UI opens. A player who was removed while looking at the bank shouldn't retain access because an old screen is still open.

Don't make core game progression depend on finding a friendly guild leader. Offer a reasonable independent access path where that fits the game's intended experience. Test a guild with only two active members and one with frequent leadership changes. See [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]] and [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery\|Conflict Resolution and Group Recovery]].

## Exercise leadership succession

Write down the permission structure of a fictional guild before creating the leadership transfer UI. The founder can approve workshop upgrades and name officers. Two officers can organize events and request succession, but neither can appoint a new founder alone. Ordinary members can contribute materials and leave without asking permission.

For this exercise, succession is allowed after 30 days of founder inactivity, requires approval from two distinct eligible officers and includes a seven-day review period. The founder can cancel a pending request by returning during review. These are illustrative policy choices, not universal recommendations.

```mermaid
flowchart TD
    A[Founder inactive] --> B[Officer request]
    B --> C[Second approval]
    C --> D[Review period]
    D --> E{Still eligible?}
    E -->|Yes| F[Transfer]
    E -->|No| G[Cancel]
```

| Test | Expected behavior |
|---|---|
| Same officer approves twice | Count one approval |
| Founder returns during review | Cancel pending transfer |
| Approving officer leaves | Invalidate their approval |
| Leader changes during upgrade | Keep project and inventory intact |
| Removed member has bank open | Reject new withdrawal |

Define the fallback for a guild with only one officer or no eligible officers. Requiring two votes without an escape route can permanently disable a group. A support-assisted recovery path is one option, but discuss its cost and verification requirements with support before promising it. A small group may instead be able to create a replacement guild without losing personal progress.

Design owns the permission contract, readable status and consequences for players. Service engineering owns authoritative membership and permission enforcement. Community and support teams own the policies for investigating contested ownership. Give them an audit record of the request, approvals and completed transfer without exposing personal account details to other members.

## Check whether the group can still govern itself

A permission structure can be secure against unauthorized changes and still leave a community unable to function. Consider a guild that requires two distinct eligible officers to approve a workshop expenditure. It has three officers at launch, but the number of active officers gradually falls.

| Eligible officers available | Distinct approvals required | Expenditure possible |
|---:|---:|---|
| 3 | 2 | Yes |
| 2 | 2 | Yes |
| 1 | 2 | No |
| 0 | 2 | No |

This example assumes all available officers agree. Availability is not agreement, and an offline officer need not lose their permissions merely because they are temporarily unavailable.

Separate routine operations from exceptional changes. Members might be able to schedule an ordinary expedition without approval, while disposing of communal property requires a quorum. A narrow spending allowance can preserve ordinary workshop use without allowing one person to liquidate the group's assets. For example, an authorized officer may spend at most three communal materials per day on predefined repairs. A request for four must use the higher approval path rather than being split to evade the limit.

Decide what happens when the quorum cannot be reached. A recovery procedure might include an inactivity threshold, a protected review period or a support-assisted transfer. Don't silently lower the quorum when an officer leaves; doing so may change the agreement under which members contributed property.

Exercise this policy with a two-member guild, a large guild with inactive officers and a guild whose members dispute a proposed transfer. Record which ordinary operations still work and which exceptional operations remain blocked. The goal is to preserve useful participation without undermining custody of shared assets.

See [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity|Party Formation and Group Continuity]] for temporary group authority and [[Game Design/Social and Community Systems Design/Social Affordances and Consent|Social Affordances and Consent]] for permission boundaries.
