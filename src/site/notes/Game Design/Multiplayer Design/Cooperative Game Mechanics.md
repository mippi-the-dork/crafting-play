---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/cooperative-game-mechanics/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to meaningful cooperation and shared success.

One person carries a key while the other opens a distant gate. That requires two people, but whether it's interesting depends on the decisions both people get to make. If the gate player stands still for most of the level, we've created a dependency without much gameplay.

Cooperation works when another person's presence opens possibilities, changes priorities or lets the group do something neither could accomplish in the same way alone.

## Give each participant a reason to act

| Pattern | Example | Common failure |
|---|---|---|
| Complementary actions | One player redirects a hazard while another crosses. | One role spends too long waiting. |
| Shared planning | Two players allocate limited equipment before an expedition. | The better-informed player makes every choice. |
| Mutual assistance | One player creates an opening for an ally. | Helping is always less rewarding than acting alone. |
| Flexible contribution | Players choose different useful tasks toward a shared goal. | One task produces nearly all the progress. |
| Recovery | Teammates can help a player return to the activity. | An unlucky player becomes a permanent spectator. |

The player who helps should still have something interesting to do. Rewarding assistance can recognize a contribution, but it won't automatically make the action enjoyable.

## Dependency versus obligation

A dependency is a rule that one action or outcome relies on another. A hard dependency cannot be bypassed under the relevant rules. A soft dependency makes the task easier, faster or safer with help, while leaving another route.

Hard dependencies can create strong coordination moments. They can also bring play to a halt when someone leaves, doesn't understand the task or wants to explore. Decide which dependencies define the experience and which merely make participation inconvenient.

[[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|Relay Pair]] uses two complementary roles, a shared battery and a four-round limit. The operator can enable a delivery by charging the battery while the courier commits a delivery request. Neither player's action is sufficient on its own.

## Design against the quarterback problem

Sometimes a highly experienced player starts telling everyone else exactly what to do. This is often called quarterbacking, especially in cooperative board games. Some groups enjoy that style of leadership. Others feel that their decisions have been taken away.

Consider information distribution, simultaneous decisions, role-local responsibilities and ways to support experimentation. Don't hide information solely to prevent conversation. The players still need enough information to make their own choices.

Watch the least active player during a playtest. What are they deciding? What are they learning? What would change if they stopped contributing?

### Compare synchronization demands with coordination opportunities

A fictional cargo lift requires two operators to engage their controls. Each control stays engaged for 0.6 seconds after acceptance. The lift activates when both accepted intervals overlap for at least 0.2 seconds. Ignore transport delays in this paper fixture.

If A engages at time zero, B must engage by time 0.4 seconds for a successful overlap, assuming B acts at or after A. Engagement at exactly 0.4 produces an overlap of 0.2 and succeeds under the inclusive minimum. Engagement at 0.5 produces an overlap of 0.1 and fails.

| B's accepted start | Overlap | Result |
|---:|---:|---|
| 0.0 s | 0.6 s | Success |
| 0.2 s | 0.4 s | Success |
| 0.4 s | 0.2 s | Success |
| 0.5 s | 0.1 s | Failure |

A narrower overlap tolerance makes coordinated execution more demanding without necessarily creating a more interesting planning decision. If the activity is about communication, provide readable readiness cues and a way to recover after a missed attempt. If precision is the intended challenge, measure whether the tolerance supports the expected participants and input methods.

Try a variant where each operator can engage and remain ready until the other arrives. That removes the same timing demand but may preserve the decision about which controls to activate. Compare the versions using players who communicate verbally and players who rely only on supported in-game signals.

Keep the paper rule separate from network implementation. The accepted start times need an agreed authority and resolution policy in an online build. See [[Game Design/Multiplayer Design/Network-Aware Game Design|Network-Aware Game Design]] for that contract.

## When players differ in skill

Avoid requiring the same execution skill from every role unless that's central to the experience. A stronger player can contribute in demanding situations without taking all the opportunities away from someone learning. Shared recovery and role flexibility can help.

See [[Game Design/Multiplayer Design/Team Composition and Player Roles\|team roles]], [[Game Design/Multiplayer Design/Player Communication\|communication]] and [[Game Design/Multiplayer Design/Matchmaking and Skill Differences\|skill differences]].

When designing dependencies, give each participant agency and a way to recover. See [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]] and try [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|Social Design Practice Exercise]].

## Design cooperation at more than one scale

Players can coordinate a single action, an encounter strategy or an entire expedition. You don't need every second of movement to require permission from someone else. Constant coordination can become exhausting and leave little room for individual mastery.

A bridge repair might involve three layers:

| Scale | Example decision |
|---|---|
| Individual | Choose which support to repair |
| Moment-to-moment teamplay | One person redirects pressure while another repairs |
| Encounter planning | Decide which route to make safe first |

Give people moments of independence between dependencies. That lets a teammate explore, practice an ability or prepare the next action without bringing the group to a stop.

## Make recovery interesting

Imagine a four-player rescue encounter. A player falls into a pit and can be pulled up by a teammate. If the rescue requires the remaining three people to hold buttons indefinitely, one mistake removes four people's gameplay until they solve a binary problem.

Instead, a rescue rope could require one player to secure a point, while the trapped player can climb or stabilize the rope and other teammates deal with nearby threats. Provide a fallback if the rescuer leaves. The recovery creates new choices without requiring the team to deliberately make mistakes to unlock the interesting part of the game.

Check whether the recovery is worth using. If restarting the encounter is always faster and safer, the feature may never become relevant. If recovery is too cheap, it may remove the intended risk.

Use [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]] to examine responsibilities and [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]] to establish how players return to useful play. In a test, record the number of meaningful decisions available to each participant during both success and recovery. Don't treat an equal action count as proof that everyone had equal agency.

## Interactive exercise: coordinate complementary actions

Two players choose one action for the same abstract tick. A player can cross only when the other holds the switch. Holding does not move the holder. Waiting has no effect. Choose both actions, then press Resolve to inspect the outcome.

```play-lab
cooperative-coordination
```

Try both crossing, both holding and then complementary actions. Only the last combination moves a player. The fixture does not model a complete crossing puzzle or a second switch. It isolates the dependency between roles. In production, test how players communicate readiness, switch responsibilities and recover when a partner chooses an unexpected action.

## Playable exercise: Signal Bridge

Both participants begin at Start. Advance moves from Start to Switch. To cross from Switch to Far side, the other player must already be at Switch and choose Hold, or already be on the Far side, where a permanent latch opens the gate. Wait and Hold do not move a player. Choose both actions before resolving; both moves use the positions before the turn. Reach the far side with both players within five turns. Mastery requires three turns or fewer.

```play-lab
signal-bridge
```

Try advancing both together from Switch. Neither crosses. Coordinate a holder and a crossing player, then use the latch to bring the remaining player across. This deterministic model has 3006 winning action sequences and 6 mastery sequences, counting distinct paired choices even when outcomes coincide. In production, communicate readiness and gate state before players commit. This fixture does not model networking or communication latency.

### Design analysis

The simultaneous resolution rule prevents one player's arrival from retroactively satisfying another player's crossing requirement. The permanent latch makes the dependency recoverable: the first crossing changes the rules for the remaining player. Without that latch or another way to transfer the holding responsibility, the second participant could become stranded. Compare both advancing from the switch with one holding and the other advancing. Distinguish the action selected from the action's actual effect. The five-turn deadline allows recovery from some coordination mistakes; mastery makes the minimum sequence matter.

### Twin gates scenario

Select Twin gates to coordinate across five locations. Players move from Start to Switch 1, through the first gate to Middle, then to Switch 2 and Exit. The first gate requires the other player holding at Switch 1 or already beyond it. The second gate requires the partner holding at Middle or Exit. All checks use positions at the beginning of the turn. Both players must reach Exit within seven turns; mastery requires six or fewer. There are 366 winning and 6 mastery paired-action sequences. Compare the permanent first latch with the active second dependency: one player must remain behind to support the other, then responsibility transfers to the far side.

### Experiment with the design

Change the turn limit, permanent latch and far-side hold rule. Without the latch or far-side holding, the first crossing strands the remaining player: no winning sequence exists. Enable far-side holding to restore completion by requiring the first player to actively support the second crossing. Compare both versions with the original latch. Mastery remains three turns. The change illustrates how an apparently small dependency can make a system impossible or introduce meaningful role switching.

## Further reading

- Tom Cadwell, [*Counterplay and Teamplay in Multiplayer Game Design*](https://gdcvault.com/play/1018158/Counterplay-and-Teamplay-in-Multiplayer), GDC (2013).
- Richard M. Ryan, C. Scott Rigby and Andrew Przybylski, [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://doi.org/10.1007/s11031-006-9051-8) (2006).

## Exercise cooperation without voice chat

A two-player exploration encounter contains a cargo lift and a flooded passage. One player can power the lift while the other redirects water. The lift is safe to use only while the flood level is low. Neither action requires a continuous button hold. Each player can change the shared state and see the effect of both actions.

Provide three cues: the lift's power state, the flood level relative to the safe range and a signal that someone is ready to ride. Use text or shape in addition to color. A signal doesn't start the lift automatically. The player operating it chooses when conditions are safe and can cancel before movement starts.

Test three groups: people who know each other, strangers using only pings and players with different levels of experience. Rotate who starts near the controls. Give them the same objective but no instructions for coordinating beyond the in-game cues.

Record which player notices the flood, how they communicate it and whether the other person adapts. Once the group succeeds, change the order in which power and water become available. The next attempt should require a new decision instead of repeating a memorized sequence.

> [!tip] Separate agency from workload
> A player who operates a switch twenty times may be doing less meaningful work than someone who chooses when it's safe to operate it once.

If one player provides every instruction, try moving some information to the other player's perspective. Don't hide information simply to force communication. They should be able to describe the state, understand what their partner needs and make an informed choice. See [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]] and [[Game Design/Multiplayer Design/Player Communication\|Player Communication]].

## Decide whether assistance is actually worth giving

In a cooperative salvage encounter, two players can retrieve separate crates in 12 seconds each, yielding one crate per player. If one helps the other open a heavy crate, it takes both players eight seconds and yields three crates for the team. The crate includes two parts for the opener and one for the helper under the proposed personal payout rule.

A helper gets one part in eight seconds instead of one part in twelve. In this specific encounter they have a reason to help, even without valuing the other player's reward. But add a five-second travel time to reach their partner and helping takes thirteen seconds. If the helper can complete another solo task after twelve seconds, the advantage may disappear.

| Tuning lever | What to check |
|---|---|
| Travel distance | Is arriving to help worthwhile before the job finishes? |
| Joint yield | Does the group gain enough to justify both participants' time? |
| Individual split | Does the helper receive a useful consequence? |
| Alternative job | What is the helper declining in order to assist? |

Don't automatically equalize every role's earnings per second. A player may enjoy taking responsibility for someone else or prefer a safer task. But if progression requires parts and helping consistently slows progression, the reward rule may undermine the feature.

Prototype the encounter with a personal payout, a shared payout and no currency reward for the help. Record whether players seek help, whether it arrives in time and whether they voluntarily switch roles. The [[Game Design/Theory/Cooperative vs. Non-Cooperative Games#Allocate a reward when each role contributes differently|coalition allocation exercise]] offers a related way to reason about joint value.

## Exercise: distinguish an open gate from successful coordination

Resolve Hold/Hold in the cooperative exercise. The gate opens, but neither player crosses. Resolve Cross/Cross: neither crosses because nobody holds the mechanism. Hold/Cross permits B to cross, while Cross/Hold permits A.

The revised result identifies the number of holders and which player crossed. It describes a single simultaneous decision, not persistent positions across several ticks. To design a multi-stage crossing, specify how players release the mechanism, exchange roles and recover from an interrupted action.

## Give the assisting player a decision that matters

Two players must deliver cargo through a yard. The carrier can move one crate per round. The partner can either open a shortcut or secure a recovery station. Opening the shortcut allows the carrier to deliver two crates in that round. Securing the station prevents the loss of one already delivered crate if an announced hazard occurs at the end of the round. Assume the carrier always attempts delivery and at least one previously delivered crate exists.

| Announced hazard | Partner action | New crates | Crates lost | Net progress |
|---|---|---:|---:|---:|
| No | Shortcut | 2 | 0 | 2 |
| No | Recovery station | 1 | 0 | 1 |
| Yes | Shortcut | 2 | 1 | 1 |
| Yes | Recovery station | 1 | 0 | 1 |

Without a hazard, the shortcut gives greater immediate progress. With a hazard, both actions produce the same net crate count. If losing previously delivered cargo also damages equipment or breaks a promise, the recovery station can become preferable, but that additional consequence must be specified rather than inferred.

This table alone does not establish an interesting choice during the hazard round. If every consequence is identical, the two options may be interchangeable. Add a meaningful difference only if it serves the desired cooperation, such as conserving scarce repair supplies or choosing which cargo to preserve.

Have the carrier communicate their intended action without taking control away from the partner. Rotate the responsibilities and test whether the assisting player can explain their own decision rather than merely repeat instructions.

See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|meaningful decisions]] and [[Game Design/Multiplayer Design/Player Communication|player communication]] for evaluating the options and information.
