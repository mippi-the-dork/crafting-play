---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/returning-players-and-catch-up/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A player returning after six months may have good reasons to return but no idea what to do next. Their inventory is unfamiliar, the map has changed and friends might be much further into progression.

Catch-up design helps someone reenter meaningful play without erasing previous accomplishments. It doesn't require giving everyone identical power.

| Barrier | Possible design response |
|---|---|
| Forgotten controls | Optional refresher and safe practice |
| Unfamiliar systems | Contextual change recap |
| Progression gap | Accessible activities with useful rewards |
| Social gap | Group activities across levels |
| Missed story | Recap or replay where feasible |
| Confusing equipment | Loadout help and reversible choices |

Don't dump every change into a modal. Give the player one useful next action, then let them find the rest as needed. Make the current goal visible and offer ways to recover from outdated builds.

## Test reentry

Prepare accounts from different versions. Give someone an old inventory and a returning-player scenario. Can they equip a working loadout, locate an activity and play with a friend? Don't coach them unless the test is about guided help.

Read [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience\|Onboarding and First-Time Player Experience]], [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]], [[Game Design/Multiplayer Design/Multiplayer Progression\|Multiplayer Progression]] and [[Game Design/Live Game Design and Operations/Seasonal Design and Progression\|Seasonal Design and Progression]]. Catch-up is a chance to restore agency, not punish people for time spent elsewhere.

## Separate access from power

Imagine a returning player with equipment strength 40 whose friends are playing encounters tuned for strength 70. Giving them a strength 70 item might solve the stat gap, but it doesn't explain three new mechanics introduced since they left.

One option is a cooperative reentry activity that teaches a new mechanic and grants equipment strength 55. A later challenge provides equipment strength 70. Another option is a mode with temporary normalized stats, where equipment is adjusted for that activity without changing permanent inventory.

| Approach | Helps with | Doesn't automatically fix |
|---|---|---|
| Permanent catch-up gear | Equipment access | Missing knowledge |
| Temporary normalization | Playing together now | Permanent progression |
| Optional refresher | Changed rules | Equipment or story gaps |
| Story recap | Context | Mechanical practice |

Make sure a player can understand why an older item no longer behaves as expected. Don't automatically destroy a saved loadout because a replacement is available. Give players a preview or reversible choice when feasible, particularly when changing existing builds.

Test someone returning after one update and someone returning after several major revisions. Give them the same goal: get back into meaningful play with a friend. Measure time to useful action as well as what they understand. Refer to [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Game State Across Saves and Sessions]] and [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

### Restore a useful activity before explaining every change

A fictional returning player has a saved character with a tool that remains supported, an obsolete mission reference and no knowledge of a newly introduced preparation mechanic. The player wants to join a friend for a short expedition.

A comprehensive list of every update since the player's last visit may be accurate but insufficient for that immediate task. Establish which facts need attention before the expedition and which can remain available on demand.

| Saved-state condition | Reentry requirement |
|---|---|
| Supported equipped tool | Preserve and explain its current capability |
| Obsolete mission | Resolve through approved migration or cancellation |
| New required preparation | Provide a relevant learning opportunity |
| Optional new activity | Make discoverable without blocking reentry |

Test the journey from loading the old account to accepting and completing an appropriate activity. Include returning players who prefer to explore alone rather than follow a prescribed catch-up route.

A catch-up reward might address a numerical requirement while leaving the player uncertain about the new rules. Temporary access, an introductory activity or a supported alternative route can address different barriers.

Keep permanent ownership and temporary assistance distinct. Do not remove a returning player's old equipment merely to simplify the reentry flow unless an approved migration requires it. The goal is to help players resume useful play while preserving legitimate progress and making changed commitments understandable.

## Build saved-account fixtures for reentry

Continue the strength 40 versus 70 example. Create three accounts with meaningful differences in their saved state. The aim is to isolate the reasons a player can't rejoin friends, rather than treating every absent player as a new player.

| Fixture | Starting condition |
|---|---|
| Recent return | Strength 55, current rules understood |
| Long absence | Strength 40, old equipment and rules |
| New account | No unlocked content or learned mechanics |

The long-absence account contains a favorite equipment set with a modified ability. Do not delete it when the player enters the normalized mode. When the player joins, show temporary effective strength 70 and make it clear this applies only within that activity. After leaving, restore the original permanent equipment state. If the activity grants a permanent reward, record and grant it separately.

During testing, give everyone the goal of joining the same friend's mission. Record time from login to the first meaningful action inside the mission, time spent reading menus, failed eligibility checks and whether the player can explain the new ability rule. After the mission, ask what equipment they actually own. Confirm their saved loadout still exists.

Compare a mode that immediately normalizes stats with one that requires a five-minute refresher. The refresher might delay the first shared encounter, but reduce confusion during it. Offer a skip where the player demonstrates the required knowledge or where the knowledge isn't necessary for the next activity.

Test an interrupted refresher, a friend joining midway through the reentry sequence and a player who declines catch-up equipment. All three are valuable cases because returning players have their own goals. A successful reentry isn't necessarily the fastest route to maximum equipment strength.

## Identify which prerequisite actually prevents reentry

A returning player wants to join a friend's expedition. The activity requires a supported travel tool, knowledge of a safety mechanic and a current expedition permit. In this fictional game, the returning account already owns a compatible tool but has neither the permit nor the knowledge.

The permit is earned by completing a short practice route. The route also teaches the safety mechanic. A second proposal grants a stronger tool immediately, while a third unlocks the expedition without a permit.

| Proposed response | Tool requirement | Permit requirement | Learning opportunity |
|---|---|---|---|
| Stronger tool grant | Already met | Unchanged | None |
| Practice route | Already met | Granted on completion | Included |
| Permit bypass | Already met | Waived | None |

The stronger tool might be desirable, but it does not remove the identified gate. Waiving the permit restores admission if the other enforced requirements are met, but it does not establish the player's understanding. Completing the practice route provides an opportunity to learn; it is not proof that learning occurred.

Suppose the route takes six minutes and the friend is available for only ten more minutes. A twenty-minute expedition is still impractical during that visit, even if the player can become eligible. A supported shorter shared activity may better serve the immediate goal without changing the long-term progression rules.

Prepare fixtures for a player with only the missing permit, a player with an obsolete tool, and a player who knows the mechanic but has not completed the new route. Compare the shortest valid path to an appropriate activity for each. If there is a knowledge-based skip, test how the game establishes eligibility without removing necessary accessibility supports.

This is a dependency review, not a recommendation to impose more gates. Consider removing a prerequisite when it no longer serves a useful purpose. See [[Game Design/Live Game Design and Operations/Seasonal Design and Progression|Seasonal Design and Progression]] for achievable progress and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility|Feature Rollouts and Compatibility]] for older account state.
