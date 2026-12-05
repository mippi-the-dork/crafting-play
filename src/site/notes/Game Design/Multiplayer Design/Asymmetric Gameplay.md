---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/asymmetric-gameplay/","dg-note-properties":{}}
---

> **Status: Under Review.** Working notes on different player capabilities, perspectives and objectives.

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

## Further reading

- Ben Kane, *Designing Asymmetric Gameplay For 'Keep Talking and Nobody Explodes'*, GDC (2016).
- Tom Cadwell, *Counterplay and Teamplay in Multiplayer Game Design*, GDC (2013).
