---
{"dg-publish":true,"permalink":"/game-design/combat-design/melee-combat-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to close-range combat design in fictional games.

Melee combat often puts the player near the same threats they want to attack. That's an opportunity. Position, timing, direction, movement and commitment can all affect whether an attack is a good decision.

But if the attack automatically moves the player into range, hits everyone nearby and cancels immediately into defense, those relationships may disappear. That might fit a fast expressive game. It might not fit a game built around careful spacing.

## Build a small kit with distinct purposes

| Action | Possible purpose | Cost or limitation |
|---|---|---|
| Quick attack | Take a short opening | Low damage, limited reach. |
| Heavy attack | Commit to a larger payoff | Longer commitment or resource cost. |
| Sweeping attack | Respond to a group | Less value against an isolated target. |
| Gap closer | Reach a distant target | Can place the player in danger. |
| Launcher or displacement | Change an opponent's position | May have target or state restrictions. |

Labels don't define the behavior. A heavy attack could be fast but expensive. A sweep could be defensive rather than damage-focused. Establish the practical role before tuning its numbers.

## Decide how the player reaches a target

Hard lock-on selects a target and may constrain movement or camera behavior. Soft targeting helps interpret attack direction without an explicit lock. Free aiming gives the player more direct directional control. Games can combine these approaches.

Questions to resolve:

- How far may an action assist movement toward an enemy?
- What happens if that target moves, dies or becomes obstructed?
- Can the player change targets during a sequence?
- Does the assisted motion create a collision or fall risk?
- What happens in a crowd or at the edge of the arena?

If the game applies movement assistance, make its limits understandable. The player shouldn't be dragged off a safe ledge by an action they expected to use in place unless the movement was clearly communicated and intended.

## Design strings and commitment

An attack string is a sequence of actions connected by defined follow-up rules. Decide whether later attacks require timing, a successful hit, a specific input or a resource. A combo usually describes a connected sequence, but exact terminology varies by genre.

If a hit guarantees the next attack, test how long the target loses control and whether that matches the game. In competitive play, establish defensive opportunities and fairness with the relevant multiplayer and networking owners.

A faster attack isn't always more responsive. A clear, immediate start and predictable commitment can make a slower attack feel intentional. See [[Game Design/Combat Design/Attack Timing and Commitment\|attack phases]] and [[Game Design/Combat Design/Combat Game Feel\|combat feel]].

### Prototype a choice between a short string and a committed finish

Use a fictional close-range action that contacts after 150 ms and permits a follow-up at 250 ms. After that contact, the player can choose a short follow-up that contacts 100 ms after acceptance and returns control after 200 ms, or a committed finish that contacts after 300 ms and returns control after 500 ms. The short action deals two integrity damage and the finish deals five. Both start at the earliest follow-up time in this fixture.

| Follow-up | Contact from original start | Ready again |
|---|---:|---:|
| Short | 350 ms | 450 ms |
| Finish | 550 ms | 750 ms |

Suppose the target becomes unavailable at 600 ms and a new threat requires the player to begin defending at 500 ms. Both follow-ups can contact the original target, but only the short one leaves the player ready in time to defend without a cancel. If the new threat is absent, the finish becomes more attractive.

Use this comparison to decide what the branching string contributes. If the finish can always cancel into defense at no cost, its longer commitment may stop mattering. If the short option never has a useful advantage, it may only add another animation to the kit. Test the same actions after a miss, a blocked contact and a successful hit. Decide whether each outcome grants the follow-up permission.

## Exercise

Prototype three close-range actions against an enemy with two attack patterns. Give one action a shorter commitment and another greater reward at a cost. Test whether different openings encourage different choices. Add a second enemy only after the one-on-one interaction is readable.

## Make spacing matter if spacing is part of the promise

An attack has a useful range, and an enemy has a threat range. The space between those limits determines when the player can act safely, when they need to approach and when the target can respond. If attack assistance closes every gap automatically, those ranges may stop mattering.

Use a simple one-dimensional fictional fixture. An attack starts at x = 0, reaches 1.5 m forward, and may advance the character at most 0.5 m before contact. For a stationary point target at x = 1.9, the distance after full assistance is 1.4 m, within range. At x = 2.1, it is 1.6 m, outside range. This ignores actual hurt volume, motion during the attack and obstacles.

Test at 1.4, 1.5, 1.9, 2.0 and 2.1 m. Then place a wall or a drop in the approach path. A legal target doesn't guarantee that a legal path exists.

## Give sequences a reason to branch

A basic three-action string can be a good starting point. Try a shorter follow-up that permits earlier defense and a longer one that spends a resource for greater effect. Make the difference observable in a real opening.

Don't ask animation to author dozens of variations before you know why a player would choose them. Start with temporary poses and contact landmarks. Use [[Game Design/Combat Design/Attack Timing and Commitment\|timing]], [[Game Design/Camera Movement and Traversal Design/Character Design for Play\|character capabilities]] and [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|third-person camera design]] to test tracking, movement assistance and the information that remains visible during the sequence.

## Exercise: compare recovery against the remaining opening

An enemy leaves a 600 ms opening. A short attack contacts at 180 ms and permits defense again at 400 ms. A heavy attack contacts at 450 ms and permits defense at 800 ms. Both can land during the opening, but only the short attack returns control before the next threat begins.

| Attack | Contact margin | Defense margin |
|---|---:|---:|
| Short | 420 ms | 200 ms |
| Heavy | 150 ms | -200 ms |

Assume the next threat starts at the opening boundary and requires immediate defense. If its actual contact occurs later, the heavy attack may still be safe. Do not confuse the beginning of an enemy action with the deadline for the player's response.

Test the two attacks against the same enemy sequence, including a late start. The choice depends on commitment and the available opening, not just damage per second.

## Separate target selection, assisted movement and contact

A fictional close-range action can select a target within 2.5 m, advance the character by up to 0.5 m, and contact a stationary point target within 1.5 m of the final position. Selection does not guarantee contact. Assume the action advances only as far as needed to reach the target, up to its assistance limit. An obstacle may shorten that movement.

| Initial target distance | Available advance | Remaining distance | Contact? |
|---:|---:|---:|---|
| 1.4 m | 0.5 m | 1.4 m | Yes |
| 1.9 m | 0.5 m | 1.5 m | Yes |
| 2.0 m | 0.5 m | 1.5 m | Yes |
| 2.1 m | 0.5 m | 1.6 m | No |
| 1.9 m | 0.2 m | 1.7 m | No |

All five targets satisfy the selection distance. In the last case, an obstruction limits the advance to 0.2 m; the fixture assumes the obstruction constrains movement but does not independently block the contact test. A real wall may do both.

If the player sees the same targeting indication in all five cases, they may interpret selection as a promise of contact. Decide whether the indicator means selected, reachable by the current action or merely available for targeting. Keep those states distinct.

Test the selected target moving outside reach during startup, being removed before contact and standing beside a ledge. Define whether the action continues in the last valid direction, retargets, stops or cancels. Test against the actual movement constraints instead of treating target assistance as permission to move through geometry. See [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat|spatial contact]] and [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions|locomotion transitions]].

## Further reading

- Mihir Sheth, [*Evolving Combat in 'God of War' for a New Perspective*](https://www.gdcvault.com/play/1026085/Evolving-Combat-in-God-of), GDC (2019).
- Steve Swink, [*Game Feel: A Game Designer's Guide to Virtual Sensation*](https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282) (2009 copyright edition).

[[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|Third-person camera design]] covers framing of the character and targets, including lock-on and close geometry.
