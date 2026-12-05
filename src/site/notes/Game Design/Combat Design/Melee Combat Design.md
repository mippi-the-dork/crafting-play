---
{"dg-publish":true,"permalink":"/game-design/combat-design/melee-combat-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working introduction to close-range combat design in fictional games.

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

## Exercise

Prototype three close-range actions against an enemy with two attack patterns. Give one action a shorter commitment and another greater reward at a cost. Test whether different openings encourage different choices. Add a second enemy only after the one-on-one interaction is readable.

## Further reading

- Mihir Sheth, *Evolving Combat in 'God of War' for a New Perspective*, GDC (2019).
- Steve Swink, *Game Feel* (2009 copyright edition).

[[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|Third-person camera design]] covers framing of the character and targets, including lock-on and close geometry.
