---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/character-builds-and-specialization/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to combining abilities, equipment and progression into different ways of playing.

Two players pick the same character class. One uses movement and short-range attacks to get in and out quickly. The other sacrifices mobility to hold a position. If the game supports both approaches, their choices are more interesting than a competition over who found the highest damage number. In a group, those builds may also carry different responsibilities, so test them through [[Game Design/Multiplayer Design/Team Composition and Player Roles\|team composition and roles]].

A build is a configuration of abilities, stats, equipment and other choices that shapes how the player interacts with the game. Specialization gives a build strengths and weaknesses that matter in different situations.

## Define the play style first

| Build direction | What the player does | Possible weakness |
|---|---|---|
| Scout | Find routes and reposition quickly | Poor at holding a fixed point. |
| Defender | Control space and protect allies | Slow to respond to distant events. |
| Technician | Deploy useful devices and manage resources | Limited direct pressure when unprepared. |

These are hypothetical roles, not required classes. Different games define roles through skills, equipment, actions or a mixture.

What does the player want to be good at? The [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|player fantasy framework]] and [[Game Design/Narrative and Quest Design/Player Identity and Role\|player role]] can help you phrase a role as behavior rather than a label.

## Create meaningful constraints

Suppose a loadout has three points. A mobility ability costs two, a heavy defense ability costs two, and a repair ability costs one. A player can't equip mobility and heavy defense simultaneously, but either can be paired with repair. A point cost creates a choice if the alternatives support different situations. [[Game Design/Combat Design/Weapons and Ability Design\|Weapons and abilities]] describes the roles and interaction rules that make those combinations matter in play.

Use slot limits, opportunity costs, mutually exclusive talents or shared cooldowns when they produce the decision you're after. If there's a dominant combination, making each component more expensive might make experimentation harder without resolving the interaction.

## Evaluate combinations, not only individual stats

An ability that restores one energy per hit and an ability that hits several enemies can interact differently than either would alone. Determine whether restoration is per shot, per hit, per unique target or per attack event. An unintended loop may only appear when two valid components interact.

Test build performance across encounter types, player skill and progression stages. A build that excels in one boss fight might struggle in a long traversal section. If every encounter tests the same strength, specialization becomes a disguised ranking.

### Compare builds across a set of activities

Imagine three field-specialist loadouts with equal equipment budgets. One emphasizes carrying supplies, one emphasizes crossing difficult terrain and one offers a balance of both. In a fictional test gym, measure the time required to deliver a fixed parcel and to reach a survey point. Assume every loadout can complete both tasks.

| Build | Delivery time | Survey time |
|---|---:|---:|
| Carrier | 20 s | 40 s |
| Climber | 40 s | 20 s |
| Generalist | 28 s | 28 s |

For one delivery and one survey, the generalist takes 56 seconds, compared with 60 for either specialist. For three deliveries and one survey, the carrier takes 100 seconds, the climber 140 and the generalist 112. For one delivery and three surveys, the climber takes 100 seconds.

No build is universally fastest across these activity mixes. This assumes time is the only measured cost and ignores switching, risk and player preference. It illustrates why an isolated equipment comparison can be misleading.

Record which activities the actual campaign supplies and how often players can change equipment. If specialization is permanent, a player needs enough information about the future demands to make the intended commitment. If equipment can be changed freely before every task, the decision may instead become selecting the appropriate tool for each situation.

A build can also express a preferred play style without being the fastest. Evaluate its intended contribution alongside efficiency, and check whether the game gives that contribution a meaningful place.

## Support learning and change

Players often choose a talent before understanding the system that uses it. Consider previewing abilities, offering practice situations or allowing reasonably accessible respecialization. Expensive permanent choices can discourage curiosity, especially when a misleading description makes a poor choice irreversible.

In cooperative games, account for team composition and interactions. Don't assume that every build needs to perform every task equally well.

## Exercise

Give three loadouts the same three-point budget. Build two encounters with different demands. Predict which options each encourages. Check whether one loadout is strictly preferable across both and whether the player understands why. Use [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|balance and tuning]] to define the test before changing numbers.

## Specialize around different contributions

A field specialist can become skilled at observing creatures or skilled at constructing temporary protections. Both builds can support the same broad purpose of keeping a settlement safe.

| Build | Distinct contribution | Limit |
|---|---|---|
| Naturalist | Interpret subtle creature behavior from safe observation positions | Has fewer ways to control the environment |
| Engineer | Place temporary screens and redirect light from new positions | Needs more obvious evidence before committing a limited device |

Don't give the naturalist permission to see answers that the engineer can never learn through play. Don't give the engineer a universal screen that makes observation unnecessary. Both need enough information to act, while their strengths influence how they choose an approach.

Use two jobs with different terrain and creature behaviors. Ask players to complete one with each build, then offer a third job and let them choose. Watch whether they describe different reasons for approaching it.

A choice of build should communicate what changes about play, not only statistics. If the naturalist and engineer both perform the same action from the same position, the specialization may exist mostly in the menu.

In a cooperative version, give both specialists a way to contribute when their partner is absent. Don't create a mandatory pairing unless coordinating those two roles is a deliberate requirement.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Multiplayer Design/Team Composition and Player Roles#Let each specialist make a meaningful contribution\|team roles]].

## Check expression independently of optimization

If a medic build is always graded by damage output, players who want to protect teammates may have little scope to express that intention. Evaluate contribution against the role's purpose, while checking that the build doesn't invalidate other roles. [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints\|Player Expression and Constraints]] separates distinct player priorities from a single universal score. Aesthetic choices, mechanical specialization and role preference may overlap, but aren't interchangeable.

## Exercise: compare a build before and after its supporting condition disappears

A defender gains a benefit while protecting a nearby ally. The build performs well in a paired encounter but loses its defining effect when the ally is separated or defeated.

Compare solo, paired and temporarily separated situations. Decide whether the defender should retain a smaller independent contribution, gain a different action or deliberately depend on a partner.

Record which activities support each build and which restrictions are part of the intended specialization. Do not average all activities into one score without checking whether the build has any meaningful decisions in a required activity. See [[Game Design/Multiplayer Design/Team Composition and Player Roles|team roles]].

## Compare specialization against the actual activity mix

Two fictional builds have different performance profiles. A duelist completes a single-target encounter in 30 seconds and a crowd encounter in 90 seconds. A sweeper completes each in 50 seconds. Assume equal rewards, no travel time and the same number of encounters.

| Encounter mix | Duelist mean time | Sweeper mean time |
|---|---:|---:|
| 75% single target | 45 s | 50 s |
| 50% single target | 60 s | 50 s |
| 25% single target | 75 s | 50 s |

If the single-target fraction is p, the duelist's average time is 90 - 60p. The builds tie at p = 2/3 under these assumptions. Increasing the frequency of crowd encounters changes the relative value of a build without changing its stats.

This comparison does not establish equal survivability, enjoyment or utility to a team. Nor is the average of individual encounter reward-per-second ratios necessarily the rate earned across a complete sequence. Measure total rewards divided by total time when throughput is the question.

Inspect required encounters separately. An attractive average cannot compensate for a build that cannot complete mandatory content. See [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives|activity rewards]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates|progression gates]].
