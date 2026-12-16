---
{"dg-publish":true,"permalink":"/game-design/analysis/cheating-and-how-game-design-can-help-prevent-it/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a design-focused working analysis. The ten categories are hypotheses for exploring incentives, not a validated psychological taxonomy or a way to identify individual cheaters.

A designer can't fix every kind of cheating by making the game more enjoyable. But we can reduce opportunities for unfair play, remove avoidable incentives and help players understand the rules. Security, online engineering, QA, moderation and platform teams need to be involved from the beginning. For the player-facing side of the problem, [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|the player trust guide]] examines the difference between fair rules, reliable communication and the player's confidence in both. [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy resilience]] develops the design specification for valid resource balances, item ownership and repeated transactions. Related design work includes [[Game Design/Multiplayer Design/Competitive Integrity\|competitive integrity]] and [[Game Design/Multiplayer Design/Griefing Prevention and Player Safety\|griefing prevention and player safety]].

Start by defining what counts as cheating in your game. An approved accessibility tool, a speedrun category that allows glitches, a private server mod and prohibited automation in ranked matchmaking are not the same activity. The rules of the mode and the effect on other players matter.

| Design's responsibility | Shared or specialist responsibility |
|---|---|
| Rules, incentives, progression, readable outcomes, clear mode boundaries and reporting UX | Security architecture, network authority, anti-cheat detection, incident response and evidence handling |
| Abuse scenarios and consequences agreed with stakeholders | Engineering implementation, privacy review, moderation and appeals |
| Playtesting the experience for honest players | QA testing for abuse, measurement and operational monitoring |

For instance, a competitive game should have a clear source of authority for important state such as scores and rewards. Valve's Steamworks documentation and Riot's 2020 VALORANT anti-cheat overview describe using server authority as one layer of defense. Server authority means the server validates the actions and decides the accepted game state, rather than simply trusting a player's device. It has technical and responsiveness trade-offs, so work through those with online engineering.

Read [[Game Design/Theory/Game Theory\|Game Theory]] for thinking about incentives and [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]] for how expectations can change across repeated interactions. These ideas can help generate hypotheses, but don't establish how often a particular motivation causes cheating.

## Machiavellianism

Some players value winning, rank or status above the rules. Machiavellianism is a specific personality construct, not a diagnosis we can infer from a match or a report. Treat the desire to win at any cost as a possible motivation.

### High-Level Concepts

Make team contributions matter. Balance competitive options and avoid rewarding individual stats at the team's expense. Recognize sportsmanship separately from competitive rank.

### Low-Level Concepts

Explain how rank changes and provide practice routes. Use adjustable difficulty in PvE or clearly labeled modes, not hidden changes to ranked rules. Design enforcement with security and trust teams.

### Examples and Hypothetical Solutions

[Overwatch endorsements](https://overwatch.blizzard.com/en-us/news/patch-notes/live/2018/6/) and [League of Legends Honor](https://www.leagueoflegends.com/en-us/news/dev/dev-honor-and-behavioral-systems-update/) are examples of social recognition, not evidence that commendations prevent cheating. A hypothetical fair play matchmaking pool needs validated signals, an appeal process and enough players to support it.

## Social Acceptance / Peer Influence

A player may believe that everyone in their group cheats and that honest play puts them at a disadvantage. The belief can matter even if it isn't true.

### High-Level Concepts

Set expectations for fair play in onboarding and community spaces. Recognize constructive teammates. Provide reporting rather than asking players to police one another publicly.

### Low-Level Concepts

Group achievements can support shared goals, but don't punish innocent teammates for someone else's misconduct without evidence. Publish aggregate enforcement outcomes where appropriate. Treat reputation scores as fallible signals, not proof of cheating.

### Examples and Hypothetical Solutions

Dota 2's [Overwatch replay review](https://www.dota2.com/newsentry/3025824821114909461) and the historical [Counter-Strike: Global Offensive Overwatch system](https://blog.counter-strike.net/overwatch/) illustrate peer-review tools. Dota's developer documentation describes using reviewer accuracy to help determine eligibility. A hypothetical Community Champions program could recognize mentoring without giving volunteers sanctioning powers. Guard against popularity contests and coordinated false reports.

## Lack of Consequences / Anonymity

If enforcement seems unlikely or accounts are disposable, a player may believe the benefits outweigh the consequences. Pseudonymity itself isn't misconduct.

### High-Level Concepts

Use clear rules, proportionate consequences and consistent enforcement. Account verification can raise the cost of creating replacement accounts, but it can also exclude legitimate players. Involve privacy, platform and security specialists before requiring personal information.

### Low-Level Concepts

Offer accessible reporting and an appeal route. Keep sensitive enforcement details and player identities private. Use server validation and anti-cheat detection as complementary defenses. Reputation can help prioritize review, but reports alone shouldn't trigger irreversible penalties.

### Examples and Hypothetical Solutions

Riot has used phone or [multi-factor verification](https://support.riotgames.com/en-us/valorant/account/riot-mobile-mfa-verification-for-valorant-faq) in particular competitive contexts. Don't assume all Valorant ranked players need a phone number. Valve's historical [CS:GO Trust Factor](https://blog.counter-strike.net/2020/02/28792/) is an example of account-based matchmaking. A hypothetical separate sanctioned pool ('Cheater Island') might limit contact with fair players, but needs safeguards against false positives and doesn't establish rehabilitation.

## Revenge / Frustration

Repeated losses, harassment or perceived unfairness may lead someone to justify retaliation. Sometimes players mistake skill, lag or a confusing mechanic for cheating. Neither frustration nor a loss proves motive.

### High-Level Concepts

Improve matchmaking where practical, communicate outcomes clearly and support positive interactions. Give players actionable feedback about what went wrong. Offer mute, block and report controls.

### Low-Level Concepts

Use training, adjustable PvE difficulty and moderated support where justified. Don't secretly change ranked difficulty to compensate for a player's losses. Handle disputes through accountable moderation rather than public votes on guilt.

### Examples and Hypothetical Solutions

Destiny 2's historical [Guided Games](https://www.bungie.net/7/en/News/article/46226) offered a route for experienced and newer players to group up. League of Legends has used [feedback on reports](https://support.riotgames.com/en-us/league-of-legends/security/player-reporting-guide-and-faq). A hypothetical Fair Play Ambassador could help explain rules or guide newcomers, but enforcement belongs to trained staff.

## Experimentation / Curiosity

Players often want to see what happens when they combine rules in unusual ways. That's not inherently cheating. The line is whether the activity violates the agreed rules or interferes with others.

### High-Level Concepts

Provide room for discovery through consistent systems, secrets, supported mods and opt-in sandboxes where they fit the game. Be clear about which modes allow modifications.

### Low-Level Concepts

Give immediate feedback on experiments, reward creative solutions and isolate test environments from ranked results or shared economies. Provide a responsible route for reporting defects.

### Examples and Hypothetical Solutions

Minecraft Creative Mode and Kerbal Space Program's [modding community](https://forum.kerbalspaceprogram.com/forum/36-ksp1-mod-development/) offer authorized ways to experiment. A hypothetical Discovery Lab could let players manipulate items and scenarios in a separate environment with no competitive or economy rewards.

## Perceptual Misalignment of Rewards Versus Effort Investment

A player may decide the time or skill required for a reward is unreasonable. They might bypass the work, quit or look for a different strategy. Those outcomes are distinct.

### High-Level Concepts

Explain reward conditions and let players plan progress. Offer flexible paths when they fit the design. Adjustable difficulty in suitable modes can make a goal attainable without changing the terms of ranked competition.

### Low-Level Concepts

Review time-to-reward across players with different schedules. Use meaningful milestones and clear reward scaling, not time spent alone. Check for incentives to idle, farm or coordinate unearned rewards.

### Examples and Hypothetical Solutions

Destiny 2's historical [milestones](https://www.bungie.net/7/en/News/article/47127) and Warframe's [Mastery Rank progression](https://support.warframe.com/hc/en-us/articles/218718097-Mastery-Basics) illustrate visible goals and different sources of progress. A hypothetical Effort Points system would need to reward meaningful activity, rather than raw hours or easily repeated inputs. Test whether it makes the original problem worse.

## Compensation for Confidence or Skills

A player may want the status associated with a skill they haven't yet learned. Others simply want to participate alongside friends. Don't equate a lack of skill or use of accessibility features with dishonesty.

### High-Level Concepts

Offer low-pressure practice, scalable PvE difficulty and matchmaking that balances opponent skill with factors like latency, queue time and parties. Teach rules in context.

### Low-Level Concepts

Give feedback that explains errors, role-specific practice and personal progress goals. Show improvement without making a player's identity or reputation depend entirely on rank.

### Examples and Hypothetical Solutions

Rocket League's [custom training packs](https://www.rocketleague.com/news/community-spotlight--training-packs-for-new-drivers) let players practice specific shots. Overwatch's original [Role Queue](https://overwatch.blizzard.com/en-us/news/23060961/) illustrates role-based matchmaking, not proof of less cheating. A hypothetical Skill Mastery system could reward demonstrated skills through optional exercises and cosmetics.

## Thrill Seeking

For some players, the excitement may come from breaking a rule rather than gaining a reward. Adding risk to ordinary gameplay won't necessarily replace that experience.

### High-Level Concepts

Use meaningful risk-reward choices, competitive events and changing environments if they suit the game's fantasy. Remember that high stakes can also increase the incentive to cheat.

### Low-Level Concepts

Use discoverable secrets, variable outcomes and recognition for legitimate feats. Avoid public notoriety as an unintended reward for prohibited conduct.

### Examples and Hypothetical Solutions

Fortnite live events and Dark Souls invasions illustrate different kinds of uncertainty and tension. A hypothetical Arena of Fate with items at risk would need opt-in participation, predictable rules, safeguards and careful economy testing. Don't assume permanent loss makes cheating less attractive.

## Power Fantasy / Escapism

Some players want to feel powerful or experiment without the game's usual constraints. That preference says nothing about their real-life confidence or mental health.

### High-Level Concepts

Support character growth, role-playing, custom difficulty and authorized power modes where appropriate. Keep advantages out of competitive spaces unless everyone agrees to those rules.

### Low-Level Concepts

Make the world respond to progression and actions. Provide optional creative spaces or safe zones where they fit the game, and make the boundaries between modes explicit.

### Examples and Hypothetical Solutions

Skyrim's open world and modding community and Minecraft Creative Mode offer different forms of player control. A hypothetical Hero's Journey could accelerate progression in a separate mode with different achievement or economy rules.

## Entertainment / Challenge Disenchantment

When players stop enjoying a challenge, they may look for a shortcut or a new way to play. They may also simply leave. Find out what they're reacting to before proposing more content.

### High-Level Concepts

Review difficulty spikes, monotony, narrative choice and whether existing modes satisfy the intended audience. Adaptive content may be useful but can turn into a maintenance burden.

### Low-Level Concepts

Offer meaningful short-term challenges, customization and changes in the world when they support the core experience. Don't use compulsory chores to disguise an uninteresting loop.

### Examples and Hypothetical Solutions

No Man's Sky updates and The Witcher 3's branching quests illustrate different ways of providing variety. A hypothetical world-impact event could let groups influence an outcome. Test whether coordination is enjoyable or creates new unfair incentives.

## In Conclusion

Use this section as a design review, not a promise to eliminate cheating. When a potential abuse case comes up, record it with the team.

| Question | What to record |
|---|---|
| What rule is being violated? | Mode, intended behavior and effect on other players |
| What's the possible incentive? | Rank, currency, status, curiosity or another plausible benefit |
| What evidence do we have? | Observed behavior, validated incident data, player reports or a hypothesis |
| What could design change? | Rule, reward, practice option, communication or mode boundary |
| Who owns prevention and response? | Design, security, engineering, QA, moderation or platform owner |
| How do we know the change helped? | Exposure to cheating, legitimate player experience, false positives, appeals and costs |

Don't judge success by ban counts alone. More bans could mean better detection, more attempts to cheat or both. Track affected matches, repeat offenses and the experience of affected players. Avoid using reports as a direct measure of guilt.

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] to record changes and their side effects. Some players will still seek unfair advantages regardless of the design. Keep testing against abuse throughout production.

## A report isn't a finding

Suppose a test set contains 10,000 player-matches, each independently labeled according to the competition's rules. A player-match is one player's participation in one match. In this hypothetical test, 100 contain a violation. A review system flags 90% of the violations and 1% of the legitimate player-matches.

| Actual state | Flagged | Not flagged |
|---|---:|---:|
| Violation (100) | 90 | 10 |
| Legitimate (9,900) | 99 | 9,801 |
| Total | 189 | 9,811 |

Only 90 of the 189 flags, approximately 47.6%, correspond to a violation. The other 99 are false flags. Ten violations are still missed. These are invented values, not estimates of any live anti-cheat system.

The probability of a flag given a violation isn't the probability of a violation given a flag. When actual violations are uncommon, even a small false-positive rate may produce a substantial review burden.

> [!WARNING] Don't turn a design metric into an enforcement rule
> Reports, unusual statistics and automated flags aren't interchangeable with established violations. Enforcement requires appropriate evidence standards, specialist review, privacy safeguards and a way to correct mistakes.

Track exposure to confirmed violations per eligible match, review outcomes per evaluated flag, time to resolution and the effect of changes on legitimate players. Use the same eligibility criteria and observation window when comparing cohorts. The [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement chapter]] covers denominators.

## Test the incentive, not the accusation

Imagine a competitive cooperative mode where an optional personal reward encourages players to ignore the team objective. Don't immediately classify that behavior as cheating. First establish whether the behavior is permitted. If it is, the reward structure itself may be the problem.

| Test condition | Design question |
|---|---|
| Personal reward only | Does the team objective lose participants? |
| Shared reward only | Can someone receive rewards without useful contribution? |
| Combined reward | Does useful support count even without a final hit? |
| Interrupted participation | Can a legitimate disconnect invalidate earned credit? |

Keep the map, opponent difficulty and objective rules fixed when comparing the reward conditions. Define useful participation before the test and inspect the actions behind the score. If a change reduces prohibited behavior but also makes legitimate play harder, include that cost in the decision.

See [[Game Design/Multiplayer Design/Competitive Integrity|competitive integrity]] for result contracts and [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing|abuse case testing]] for test fixtures.

## Specify what happens to a legitimate result

A cooperative match gives its participants 20 tokens on completion. A player disconnects after completing their assigned task, then rejoins before the match ends. The server confirmation arrives twice because the client retries its request. This isn't evidence of cheating.

Work with engineering to specify one reward grant per eligible player and result. Use a stable result identifier so repeating a confirmation doesn't create a new grant. The client should be able to recover its view of the accepted grant after reconnecting.

| Fixture | Expected result |
|---|---|
| Normal completion | One grant of 20 |
| Same accepted result delivered twice | One grant of 20 |
| Eligible player reconnects | One grant of 20 |
| Result not yet confirmed | No new grant, show pending |
| Ineligible player | No grant, explain the rule |

The important design decision is eligibility, including legitimate interruption and recovery. Engineering owns the authoritative transaction and security implementation. QA can exercise the repeated delivery and disconnect cases without teaching people how to abuse a live service.

See [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience|Economy Exploits and Resilience]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions|Game State Across Saves and Sessions]].

## Separate prevention, enforcement and recovery

Reducing the benefit of an unfair action, detecting a violation and repairing its consequences are different jobs. A design change can improve one without improving the others.

| Concern | Design contribution | Accountable specialist or shared owner |
|---|---|---|
| Prevention | Define valid results, reward eligibility and allowed assists | Online engineering and security validate and protect state |
| Detection | Describe valid edge cases and useful player-facing reporting | Security defines detection and evidence standards |
| Enforcement | Explain competitive consequences and their effect on play | Trust and safety, competitive operations and platform teams decide sanctions and appeals |
| Recovery | Define what an affected player should retain or recover | Engineering and live operations implement and reconcile results |
| Evaluation | Measure legitimate player friction and affected-match exposure | QA, analytics and security validate fixtures and measurement |

Agree on owners before launch; a small team may share roles, but each decision still needs an accountable owner. Riot's [Community Pact](https://www.riotgames.com/en/community-pact) is an example of explicit competitive behavior boundaries. Its [competitive mode FAQ](https://support.riotgames.com/en-us/valorant/gameplay/valorant-competitive-mode-faq) documents restoration of lost rank rating following confirmed cheating under the stated rules. This is an example of recovery, not proof of the effectiveness of detection.

### Worked example: repair the result without creating another unfair result

Suppose a fictional ranked game has an accepted result of minus 18 rating for a legitimate player. The next match awards 12. A specialist review subsequently establishes eligibility for restoration of the original 18. Starting at 100 rating, the player has 82 after the first match and 94 after the second; applying the restoration once produces 112. A second delivery of the same restoration must leave the rating at 112.

| Test fixture | Expected player-facing result |
|---|---|
| Review pending | Explain that the existing result is still in effect |
| Restoration confirmed | Show a separate +18 correction and explain why |
| Correction delivered again | No additional rating change |
| Ineligible result | No correction; provide appropriate policy and support context |
| Correction received after reconnect | Display the accepted rating and correction history |

The values and policy are fictional. Do not infer that every competitive game should reimburse every loss. Specify eligibility, interaction with seasonal resets and rank boundaries, and how changes are communicated. Security and operations establish the evidence and authorize corrections; design specifies the player-facing contract. QA tests duplicate, delayed and interrupted delivery in an isolated environment.

### Measure exposure instead of treating enforcement volume as success

In two fictional observation windows with 20,000 eligible matches each, confirmed affected matches fall from 200 to 120. The observed affected-match rates are 1% and 0.6%, a decrease of 0.4 percentage points, or 40% relative to the first window. This is not necessarily a decrease in actual cheating: changes in detection coverage, review delays or the population can alter the measured rate.

Record review maturity and eligibility consistently before comparing windows. Track affected-player experience, corrected results, incorrect sanctions, appeals and legitimate play interruptions alongside enforcement counts. Riot's [2020 reporting discussion](https://playvalorant.com/en-us/news/dev/valorant-anti-cheat-cheater-reported/) describes reports as inputs to specialist review, rather than proof of wrongdoing.

See [[Game Design/Live Game Design and Operations/Live Incident Triage|incident triage]], [[Game Design/Multiplayer Design/Competitive Integrity|competitive integrity]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]].

### Further reading

- Riot Games, [*VALORANT Anti-Cheat: What, Why, and How*](https://playvalorant.com/en-gb/news/dev/valorant-anti-cheat-what-why-and-how/) (2020). A developer account of layered cheat prevention, detection and measurement.
- Valve, [*Anti-cheat and Game Bans*](https://partner.steamgames.com/doc/features/anticheat), Steamworks Documentation. Technical recommendations and enforcement scope.
- Riot Games, *Community Pact*. Examples of distinctions among prohibited competitive behaviors.
