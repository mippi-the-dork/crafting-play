---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/sportsmanship-and-competitive-social-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Competition asks players to oppose each other under shared rules. It doesn't require players to dislike one another. Design makes it easier or harder to treat opponents as people.

## Keep competition about the game

| Mechanism | Design question |
|---|---|
| Win/loss feedback | Does it explain the result without humiliating someone? |
| Post-match interaction | Is contact voluntary and easy to leave? |
| Team rewards | Do they encourage objective work or blame? |
| Emotes | Can they be used to repeatedly target another player? |
| Rematch | Does everyone understand and accept the commitment? |

Don't equate frustration at a fair loss with harassment. A player can be disappointed without another person being abusive. But competitive stakes can create incentives for blame, exclusion or disruption. Evaluate how the game's rules and presentation affect those interactions.

## Recognize useful play

Suppose a teammate holds a route while others score. A reward system that counts only kills makes the useful defensive action invisible. Recognize meaningful contributions where appropriate, but avoid adding a high-stakes public score to every interaction.

Read [[Game Design/Multiplayer Design/Competitive Game Mechanics\|Competitive Game Mechanics]], [[Game Design/Narrative and Quest Design/Objective Design and Communication\|Objective Design and Communication]], [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]] and [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]]. Further study: Jeffrey Lin's [*Enhancing Sportsmanship in Online Games*](https://www.gdcvault.com/play/1020389/Enhancing-Sportsmanship-in-Online) (GDC Vault) and Fair Play Alliance's panel [*Impact of Social Systems and Game Design on Player Interactions*](https://www.gdcvault.com/play/1026493/Impact-of-Social-Systems-and).

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Reward the objective without turning teammates into judges

A team-based escort objective advances while someone stays near the payload. A flank player intercepts enemies before they reach the group. A scoreboard that only counts eliminations may show a poor picture of both roles, particularly if the flank prevents fights rather than winning lots of them.

Useful feedback can describe what the player did without turning every action into currency. Show time contesting the objective, successful defensive actions or other relevant events where those measures actually describe the role. Don't assume any count is a complete measure of contribution.

| Feedback choice | Behavior to test |
|---|---|
| Elimination totals | Chasing opponents instead of escorting |
| Objective time | Standing near the payload when leaving would help |
| Optional recognition | Appreciation or pressure to exchange votes |
| Team result | Cooperation or frustration at invisible effort |

You can't repair every incentive by adding another score. Sometimes a clearer shared goal and better feedback about why the team succeeded are enough.

Playtest the same scenario with different feedback presentations while keeping the actual rules fixed. Observe which roles people choose next and ask what they thought their teammates contributed. See [[Game Design/Multiplayer Design/Competitive Game Mechanics\|Competitive Game Mechanics]] and [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]].

### Make the post-match interaction optional and understandable

Imagine a team contest that ends with a shared objective score. The results screen offers a short summary of each player's useful contributions and an optional opportunity to thank a teammate. Participants can leave immediately or inspect additional details.

| Results element | Purpose |
|---|---|
| Official score | Establish contest outcome |
| Contribution summary | Explain relevant actions |
| Optional thanks | Express appreciation |
| Leave control | End participation without another obligation |

A player who does not send thanks should not be treated as having judged their teammates negatively. An appreciation feature is not a required vote on whether everyone behaved appropriately.

Consider a defender whose work prevented interruptions but produced few visible eliminations. Their contribution summary can describe the supported defensive actions without pretending to calculate the player's entire value to the team. Avoid public labels that encourage teammates to assign blame based on an incomplete metric.

Test a close loss, a decisive win and a match where a participant leaves before inspecting the results. Observe whether the summary helps people understand the contest rather than shifting attention toward criticizing particular teammates.

Protective communication controls and reporting should remain available where supported. The design can encourage respectful interaction without requiring a handshake, praise or further contact from someone who wants to disengage. Competitive closure should establish the result and offer a useful next step, not create a new social obligation.

## Compare contributions during the same escort encounter

Build a 60-second section of an escort map. The payload advances at one meter per second while an uncontested teammate occupies its radius. The opposing team has a short approach route and a longer flank. Four players on the escorting team can take different jobs. Keep scoring, map layout and combat rules unchanged when you compare feedback presentations.

| Role | Useful action to observe |
|---|---|
| Escort | Keep payload moving when safe |
| Defender | Stop an enemy from contesting |
| Flanker | Delay reinforcements |
| Disengaging player | Preserve resources for the next fight |

An escort who stands in the radius for 35 seconds might move the payload 30 meters if it's contested for five of those seconds. Giving 35 points for proximity would credit the contested period exactly the same as progress. Giving 30 points for movement would better describe progress, but would still miss the defender who made it possible. Neither number is a complete player evaluation.

For the flank, distinguish an interception that protects the objective from an elimination that occurs far from the fight after the payload has stalled. They may be identical events in the kill feed. Their usefulness depends on context. For the disengaging player, record whether retreat allowed a regroup or simply left the rest of the team without help.

Test two variants:

- Variant A displays eliminations and objective proximity time throughout the match.
- Variant B displays team progress and a short private summary of relevant actions after the match. It doesn't publish an individual contribution rank.

Assign comparable groups to the variants and rotate their starting roles. Ask them what a teammate did that helped the objective before showing the event log. Record objective abandonment, unnecessary chasing, helpful callouts, recovery after losses and unwanted blame. Don't use the absence of reports as proof that players felt comfortable.

> [!note] Reward usefulness without demanding constant proof
> Sometimes the best decision is to wait, hold a position or avoid a fight. A metric that rewards only visible actions may encourage players to create problems in order to solve them.

Jeffrey Lin's [*Enhancing Sportsmanship in Online Games*](https://www.gdcvault.com/play/1020389/Enhancing-Sportsmanship-in-Online) (GDC 2014) is a publicly available developer talk on facilitating positive interactions. The escort test here is a separate design exercise, not a reproduction of Riot's study.

## Make a conceded contest a legitimate outcome

A fictional team contest has five minutes remaining. One team is far behind and wants to end the match. Its members disagree about whether the remaining time is useful practice or an unwanted commitment. The game needs to distinguish a legitimate concession from an individual abandoning the match.

For this exercise, each team has four players. After a declared checkpoint, three affirmative votes can concede on behalf of the team. The opponent receives the win under the normal contest rules. Abstentions are not approvals, and a failed proposal cannot immediately be reopened.

| Responses | Contest outcome |
|---|---|
| Three yes, one no | Concession |
| Two yes, two no | Continue |
| Two yes, two abstain | Continue |
| Four abstain | Continue |

The numbers are illustrative policy choices. A concession should not automatically label a player unsporting, and a vote to end a contest should not become a vote to punish a teammate. Preserve the official result separately from any authorized conduct review.

Consider the incentives introduced by rewards. If conceding grants the same repeatable participation reward as playing a full match, a coordinated group may have reason to concede immediately whenever the checkpoint allows. If conceding removes every previously earned reward, players may feel compelled to remain in an unproductive contest. Evaluate both behaviors alongside legitimate reasons to leave.

Test the losing team's ability to initiate and decline a concession without exposing unnecessary individual voting details. Test the winning team's result screen and a player who needs personal protection regardless of the vote. A respectful conclusion does not require mandatory post-match contact.

See [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery|Conflict Resolution and Group Recovery]] for scoped group decisions and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals|Reporting Moderation and Appeals]] for independent conduct review.
