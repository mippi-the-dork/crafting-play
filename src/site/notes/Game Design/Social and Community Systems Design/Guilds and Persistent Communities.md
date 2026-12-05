---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/guilds-and-persistent-communities/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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

## Contribution without obligation

Offer several useful ways to contribute. A builder, mentor and occasional participant can all help a community without being ranked against one another by hours played. Consider flexible schedules and avoid creating obligations that punish teammates for someone taking a break.

Read [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]], [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]] and [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]]. Kraut and Resnick's *Building Successful Online Communities* is a research-based further reading source for membership, contribution, commitment and conflict.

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
