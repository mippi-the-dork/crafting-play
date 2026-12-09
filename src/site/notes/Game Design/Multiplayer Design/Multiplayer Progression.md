---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/multiplayer-progression/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on persistent progress across multiplayer sessions.

Two friends finish the tutorial together. One plays for another 20 hours before the next evening. Now the second player cannot enter the same activity, and enemies suitable for one are no longer suitable for the other.

That's a progression problem with a social cost.

## Separate access, power and recognition

| Progression type | Example | Relationship to multiplayer |
|---|---|---|
| Power | Higher damage or health | Changes what players can accomplish |
| Access | Unlock a mission or mode | Determines who can play together |
| Options | Unlock an alternate ability | Changes available strategies |
| Recognition | A title or cosmetic | Shows achievement without necessarily changing power |
| Player skill | Learning timing or strategy | Changes performance without changing the character's stats |

A horizontal upgrade adds or changes options rather than simply increasing strength. That doesn't guarantee balance. A new mobility tool might bypass an entire objective even when its damage is unchanged.

Suppose a level 20 player helps a level 5 friend. If the veteran defeats every enemy instantly, the newcomer may never read a telegraph or use their own abilities. A scaling rule could reduce the veteran's damage to the activity's intended range. Test whether it also preserves meaningful choices, whether the veteran understands the change and whether either player receives useful rewards.

## Define who receives credit

An objective requires three repair actions. One player completes all three while another protects the room. The repair count alone misses the second contribution. Design credit rules around the actual activity, including supporting tasks and participation boundaries. Avoid rewarding a particular numerical signal if it can be increased without helping the group.

Specify whether progress belongs to the account, character, team or current session. If a shared campaign moves ahead while someone is offline, decide how that person can catch up or revisit an earlier objective.

For competitive play, separate permanent unlocks from skill ratings. A player with more unlocked options should not receive more rating points merely because they have spent more time playing. Decide what is allowed in each format and communicate those rules.

See [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|Progression Curves and Gates]], [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward Design and Incentives]], [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]] and [[Game Design/Multiplayer Design/Matchmaking and Skill Differences\|Matchmaking and Skill Differences]].

For live seasons, consider which progress persists and how players rejoin friends. See [[Game Design/Live Game Design and Operations/Seasonal Design and Progression\|Seasonal Design and Progression]] and [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]].


Persistent group roles and appreciation signals should not become mandatory progression gates. See [[Game Design/Social and Community Systems Design/Guilds and Persistent Communities\|Guilds and Persistent Communities]] and [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]].

### Separate temporary capability from permanent entitlement

A fictional expedition requires a climbing tool. Player A owns it permanently, but Player B has not unlocked it. The session grants B temporary access so both can use the same route. The tool has identical movement capabilities while available.

| Event | Permanent ownership for B | Session access for B |
|---|---|---|
| Before joining | No | No |
| Join eligible expedition | No | Yes |
| Leave expedition | No | No |
| Earn permanent unlock later | Yes | Independent of temporary grant |

Temporary access solves a participation requirement without necessarily advancing the player's personal progression. Define whether temporary equipment can earn mastery progress, contribute to unlock requirements or be used outside the supported activity. Those are separate decisions.

If the player leaves while using the tool, remove temporary access at a boundary that preserves a legal position. Revoking the capability in the middle of a required climb could create a recovery problem. Rejoining the same expedition should restore whatever session entitlement is still valid without duplicating permanent rewards.

Test a veteran joining a new player's session, a new player joining an advanced session and a player earning the permanent unlock while temporary access is active. The final entitlement must remain consistent regardless of the order of these events.

The design question is which progression differences should matter during shared play. Don't assume that normalizing every capability is the only inclusive solution. Alternate roles, supported routes and temporary equipment may preserve useful differences while allowing friends to participate together.

## Build different paths into the same session

A two-player adventure requires a grappling tool to reach a cliff route. A veteran owns the tool. Their friend hasn't unlocked it yet. You could stop the friend from joining, let them borrow the tool while in the session, or give the team a slower route that needs no grapple.

| Approach | Main trade-off |
|---|---|
| Personal unlock required | Clear progression gate, friends may be separated |
| Temporary loan | Shared access now, extra teaching and inventory rules |
| Alternate route | Everyone can participate, unlock has a different value |
| Veteran carries the friend | Fast access, fewer decisions for the newcomer |

Choose which part of progression matters in that activity. If earning the grapple is meant to teach a skill, temporary access needs appropriate onboarding. If ownership is merely a gate to prevent an overwhelming encounter, a guided route may accomplish the same goal.

Define what happens when the session ends. Loaned tools may expire without affecting permanent inventory. A player who earned a tool normally during the session should retain that ownership even when the temporary loan expires.

## Avoid scaling the decisions away

Suppose an enemy has 120 health. Increasing party size from two to four while doubling health from 120 to 240 preserves an ideal damage-per-player requirement if every player's damage and uptime are identical. But actual encounters aren't that simple. Four players may have more opportunities to interrupt attacks, revive allies or cover separate paths. They may also compete for space.

Consider enemy behavior, target selection and recovery as well as health scaling. Test whether newly joined players gain useful roles instead of only making enemies take longer to defeat. See [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]], [[Game Design/Multiplayer Design/Team Composition and Player Roles\|Team Composition and Player Roles]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|Progression Curves and Gates]].
