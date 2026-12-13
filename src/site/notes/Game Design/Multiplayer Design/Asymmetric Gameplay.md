---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/asymmetric-gameplay/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on different player capabilities, perspectives and objectives.

One player can see a route but can't interact with its obstacles. Another can manipulate the obstacles but can't see the entire route. They have different jobs, and what they communicate changes the decisions available to both.

Asymmetry means participants don't have identical capabilities, information, positions, objectives or constraints. It isn't inherently a fairness problem. It is a design choice that changes what each role needs from the game.

## Choose what differs

| Asymmetric element | Example | What to specify |
|---|---|---|
| Capabilities | One role moves objects, another powers equipment. | Which actions each role can perform. |
| Information | Different participants see different parts of a situation. | What can be shared and when. |
| Objectives | One side seeks to protect, another to capture. | How both sides measure success. |
| Timing | One role acts first, another responds. | Order, decision windows and initiative. |
| Position | Different starting routes or access. | Distances, bottlenecks and recovery. |

You can combine these dimensions. A competitive mode may have unequal team sizes and different objectives. A cooperative activity may distribute information and actions across two players without any conflict between their goals.

### Compare decision opportunities across a complete activity

Imagine a two-player survey game with a navigator and an explorer. The navigator interprets a map and identifies a destination. The explorer selects a route and operates equipment at the destination. During travel, the navigator receives no new information until the next junction.

In a 60-second prototype, suppose the navigator makes two route recommendations in the first ten seconds and then waits for fifty seconds. The explorer makes movement and equipment decisions throughout the journey. Equal contribution to the objective doesn't necessarily mean both roles provide an equally engaging activity.

Give the navigator a useful observation during the journey, such as a changing crossing condition that can inform the explorer's next choice. Don't add a button that must be pressed every few seconds merely to make the navigator look busy. The new information should create an actual decision or a useful opportunity to communicate.

| Phase | Navigator's responsibility | Explorer's responsibility |
|---|---|---|
| Preparation | Interpret destination information | Select equipment |
| Travel | Identify changing access conditions | Choose and execute a route |
| Survey | Interpret collected readings | Position and operate the instrument |

This is one possible allocation of work, not a requirement that every role act continuously. Waiting can create anticipation, provide recovery or allow a player to observe the other person's performance. The problem is waiting without an intended purpose.

Have participants swap roles after the first run. Record when each player can influence the result, what information they need from the other person and whether the decision opportunities match the intended role fantasy. Don't infer equivalent enjoyment solely from identical rewards or completion credit.

## Evaluate each role's experience

For each role, describe the decisions it makes, the information it receives, the pressure it faces and the effect it has on others. Consider time spent acting and waiting.

Ben Kane's GDC presentation about asymmetric design in *Keep Talking and Nobody Explodes* is a useful study of communication as the activity itself. What matters for your design is whether information differences give both participants a reason to understand and communicate, rather than simply withholding information.

## Fairness doesn't require sameness

If a competitive mode has an attacker and defender, raw win rates for each role may reveal an imbalance. But review player experience, skill, map assignment and side-selection rules before interpreting the numbers.

A two-round format that swaps roles can reduce the effect of unequal starting advantages if other conditions are comparable. It doesn't eliminate all advantages. Learning during the first round, carryover resources, map differences and who acts first can affect results.

## Prototype the interaction

Give two players different action cards and one shared goal. The first player can spend energy to operate a machine. The second can supply energy or gather a required item. Test who has meaningful decisions every turn.

Now swap roles. Ask what each person found interesting and what felt like waiting for permission to play.

Use [[Game Design/Multiplayer Design/Team Composition and Player Roles\|role design]], [[Game Design/Multiplayer Design/Shared Objectives and Resources\|shared resources]] and [[Game Design/Multiplayer Design/Multiplayer Playtesting\|multiplayer playtesting]] to develop the next version.

## Map the differences before tuning them

In an attack-and-defend game, the attacker may have more mobility while the defender has stronger information and a shorter route to the objective. Increasing the defender's damage won't necessarily help if the real problem is that defending requires watching too many entrances at once.

| Lever | Attacker example | Defender example |
|---|---|---|
| Information | Scouts possible entrances | Receives alarms from known areas |
| Access | Chooses approach | Controls gates and routes |
| Time | Must act before deadline | Can deny progress until deadline |
| Resources | Limited breach equipment | Limited defensive repairs |

Changing one lever can change several parts of the experience. An extra entrance affects defender attention, attacker movement and the value of information tools. Test the interaction rather than comparing isolated ability strength.

## Make a role-swapped result meaningful

Suppose two teams play both sides of a capture mode under the same conditions, and captures are the scoring unit. Team A captures three objectives as attacker. Team B captures two as attacker. The result is A 3, B 2, assuming only attacker captures count and all objectives are equivalent.

Now imagine A had four minutes to attack and B had two. The comparison no longer controls for attack time. If you want a time-based tie-breaker, specify how completed and incomplete objectives are scored and which time matters before the match starts.

A swap doesn't automatically remove asymmetry. A team may learn the map during the first round or benefit from seeing the other team's strategy. Alternate starting roles during tests and reset resources unless carryover is part of the intended design.

For cooperative asymmetry, have people exchange roles without giving them a different objective. Ask each whether the other role had information they needed and if both roles could contribute to recovery. See [[Game Design/Multiplayer Design/Player Communication\|Player Communication]] and [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]].

## Further reading

- Ben Kane, [*Designing Asymmetric Gameplay For 'Keep Talking and Nobody Explodes'*](https://www.gdcvault.com/play/1023113/Designing-Asymmetric-Gameplay-For-Keep), GDC (2016).
- Tom Cadwell, [*Counterplay and Teamplay in Multiplayer Game Design*](https://gdcvault.com/play/1018158/Counterplay-and-Teamplay-in-Multiplayer), GDC (2013).

## Compare information quality as well as information access

A navigator can see whether a bridge is clear or obstructed. An explorer can choose the bridge or a safe detour. The bridge takes two rounds when clear and six when obstructed; the detour always takes four. Assume the bridge condition stays fixed during a trip and both routes reach the same destination.

| Bridge condition | Bridge travel | Detour travel | Faster route |
|---|---:|---:|---|
| Clear | 2 rounds | 4 rounds | Bridge |
| Obstructed | 6 rounds | 4 rounds | Detour |

If the navigator can communicate the current condition before the explorer commits, their information can improve the route decision. If it arrives after the explorer has committed to an irreversible route, the navigator may possess useful information without having useful influence.

Consider a report from a previous trip. If bridge conditions can change between trips, the report is historical evidence, not necessarily a current observation. Decide whether the navigator can refresh it, communicate its age or warn that the state is uncertain.

For a paper comparison with equally frequent clear and obstructed conditions, always choosing the bridge averages four rounds, as does always choosing the detour. Perfect current information permits a conditional choice averaging three rounds. This is an illustrative bound under fixed assumptions, not a prediction of how efficiently real players communicate.

Test both roles with current and outdated reports. Ask whether the navigator can judge what information is reliable and whether the explorer retains an understandable decision.

See [[Game Design/Multiplayer Design/Player Communication|communication]] and [[Game Design/Multiplayer Design/Network-Aware Game Design|network-aware design]] for information freshness, delivery and commitment timing.
