---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/social-systems-and-player-behavior/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on group formation, social incentives and relationships over time.

An invitation from a friend changes the reason someone opens a game. They might be there to spend time with that friend, not to gain another level. If the game makes it hard for them to meet, share an activity or leave without hurting each other's progress, its social systems work against that reason to play.

## Social features create obligations

A guild goal might give people a reason to return and help one another. But if missing a daily task prevents the entire guild from getting a reward, the same system can put pressure on people who need to take a break.

Think about what happens when participation becomes inconsistent. Is it possible to contribute on a different schedule? Does the group lose access when one person leaves? Can players join an established group without having to catch up to months of obligations?

| Feature | Desired activity | Unwanted pressure to test |
|---|---|---|
| Friend invitations | Play together voluntarily | Repeated unwanted requests |
| Guild projects | Contribute toward a shared goal | Mandatory participation quotas |
| Mentorship | Help someone learn | Experienced players farming novices for rewards |
| Commendations | Recognize helpful behavior | Trading votes or chasing recognition |
| Persistent groups | Develop familiar relationships | Exclusion or control over access to content |

Make invitations understandable and easy to decline. Let players choose whether to make themselves available and leave groups without exposing private information to others.

Social identity isn't just a profile badge. It's how a person participates, what others recognize them for and which relationships they can maintain. See [[Game Design/Narrative and Quest Design/Player Identity and Role\|player identity]] and [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] for related concepts. Relatedness in that model concerns a sense of connection, not simply the count of people in a friend list.

Don't assume players will naturally teach one another the social expectations. Show available actions and their consequences, establish behavior rules and give people straightforward controls over interactions. [[Game Design/Multiplayer Design/Griefing Prevention and Player Safety\|Griefing Prevention and Player Safety]] covers the cases where interactions go wrong.

For a more detailed look at how people form and maintain relationships, read [[Game Design/Social and Community Systems Design/Social Design Fundamentals\|Social Design Fundamentals]] and [[Game Design/Social and Community Systems Design/Guilds and Persistent Communities\|Guilds and Persistent Communities]].

### Compare a shared goal with an individual attendance requirement

Imagine a six-member community project. Each participant may contribute at most one task per day. The project runs for five days and requires twenty completed tasks. Contributions persist and no particular person is required to participate every day.

The maximum possible contribution is thirty tasks. If two members cannot participate at all, the remaining four can still reach twenty by contributing each day. If three cannot participate, the maximum falls to fifteen.

| Active members for all five days | Maximum contributions | Goal feasible? |
|---:|---:|---|
| 6 | 30 | Yes |
| 5 | 25 | Yes |
| 4 | 20 | Yes |
| 3 | 15 | No |

This is different from requiring every member to complete every daily task. The shared total permits some scheduling flexibility, although a group with only four participating members has no margin for another missed contribution.

Consider whether that residual pressure serves the intended experience. A purely optional community activity may benefit from flexible timing, smaller milestones or a target adjusted to the supported participation model. Avoid using public absence indicators to pressure individuals into contributing.

Test the experience for a member returning after a break and for a group with irregular schedules. Observe whether participants can understand their contribution and whether the system encourages voluntary cooperation or unwanted obligations. A completed group objective does not establish that the social experience was healthy.

## Look at what a reward asks from the whole group

Imagine a community project where six members each need to contribute one task every day. If one member misses a day, the entire group loses its bonus. The design creates an incentive to pressure that member even if they were simply busy.

Compare it with a weekly target of 24 contributions across the group. Let each person contribute at most six, with no required daily attendance. The group can complete the target with four active contributors, and any individual can take time away. It still requires participation, but no specific person must appear every day.

| Rule | What the group might optimize |
|---|---|
| Everyone must attend | Getting every member online |
| Flexible shared target | Finding enough useful contributions |
| No contribution limits | Relying on the most active members |
| Personal goals plus shared target | Individual autonomy and shared progress |

This is a fictional example, not a recommendation for activity quotas. Set targets based on actual play time, desired cooperation and realistic participation. Don't penalize players for having different availability.

Social systems also affect who feels comfortable joining an established group. Let newcomers understand expectations before committing, and give groups ways to continue when people leave. See [[Game Design/Social and Community Systems Design/Guilds and Persistent Communities\|Guilds and Persistent Communities]], [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]] and [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement\|Retention and Healthy Engagement]].

## Exercise: review a shared reward when someone leaves

A three-player team completes two of three objectives. One member disconnects before the final objective. The remaining two finish the activity.

Compare three reward contracts: credit only players present at completion, credit recorded eligible contributions, or preserve an earned partial reward independently of final completion. Each creates different incentives and requires different persistent evidence.

Include a deliberate departure, a network interruption and a returning player. Do not assume that departure proves unwillingness to contribute. The rule should support the intended social relationship without making another player's connection a prerequisite for receiving every earned result.

## Further reading

- Fair Play Alliance and the ADL Center for Technology and Society, [*Disruption and Harms in Online Gaming Framework*](https://www.adl.org/resources/report/disruption-and-harms-online-gaming-framework) (2020).
- Richard M. Ryan, C. Scott Rigby and Andrew Przybylski, [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://doi.org/10.1007/s11031-006-9051-8) (2006).

## Make the benefit of a social feature independent of unwanted obligations

A four-person community can contribute to a shared workshop. Members receive a personal token for each completed contribution, while six contributions unlock a shared decoration. Each member can contribute up to two tasks during the event. Contributions persist when a member leaves. Assume tokens are earned on completion and the decoration does not grant gameplay power.

| Completed contributions by member | Shared total | Decoration unlocked? |
|---|---:|---|
| 2, 2, 2, 0 | 6 | Yes |
| 2, 2, 1, 0 | 5 | No |
| 2, 2, 2, 2 | 8 | Yes |

The personal token is independent of the group's completion. Someone who contributes once keeps that token even if the community misses the decoration. The group can reach the target without every member participating, but it still needs at least three contributors under these rules.

Now compare withholding every personal token until the decoration unlocks. That policy makes an individual's earned recognition depend on the rest of the community. It can increase pressure to participate even when the reward values have not changed.

Decide whether the group activity is intended to create a commitment between participants or provide an optional reason to play together. A shared target can serve both purposes, but the rules for leaving, missed participation and personal recognition should match the intended relationship.

Test the feature with synthetic schedules and ask participants how they would respond to a member who cannot join. Avoid assuming that completing the target indicates a positive social experience. See [[Game Design/Social and Community Systems Design/Guilds and Persistent Communities|persistent communities]] and [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement|healthy engagement]].
