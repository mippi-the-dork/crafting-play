---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/systemic-and-physics-based-puzzles/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on puzzles built from reusable rules, simulated behavior and combinations of mechanics.

Give the player a rope, a pulley and a movable platform. A scripted puzzle might have one accepted attachment point that starts a canned animation. A systemic puzzle might let them attach the rope to any valid point and work with the resulting forces.

Both approaches can support an interesting problem. They have different production costs.

## Define the behavior players can rely on

Systemic design uses shared rules that apply across objects and situations. Physics-based puzzles rely on simulated effects such as motion, collision or force. A puzzle can be systemic without simulating realistic physics.

| Rule | Design question |
|---|---|
| Carry and place | Which objects can be moved, stacked or attached? |
| Force | How strongly does a push move objects of different mass? |
| Contact | What counts as touching, supporting or activating another object? |
| State change | Does heat, water or an electrical connection change a material? |
| Persistence | Which object states survive leaving and returning? |

A physical result can be difficult to repeat. If an object settles differently after two similar inputs, distinguish an intended sensitivity to skill from an unwanted dependence on frame timing or simulation instability. Work with engineering to identify tolerances and test relevant hardware and performance conditions.

## Compose rules to create new problems

Start with a principle, such as heavier objects resisting the same push more than lighter ones under the same conditions. Create a puzzle that teaches it, then combine it with a second principle, such as a slope or a moving support.

What does the combination reveal? If all it does is make the previous solution take longer, consider changing the layout. Let the designer discover unusual interactions during prototyping before committing to a long content schedule.

The more reusable the interactions are, the harder it can be to predict every legal combination. Decide which game states should be accepted as success. A machine that works using a different arrangement could be a great solution, not a bug.

Use [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|Systemic Design and Emergence]], [[Game Design/Puzzle Design/Unintended Solutions and Puzzle Exploits\|Unintended Solutions and Puzzle Exploits]] and [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]].

## Define success as a result rather than a specific object

A pressure plate requires a combined load of at least 10 gameplay weight units. Two blocks weigh 6 units each and another weighs 3. If the plate accepts summed weight from eligible objects, the pair of heavy blocks succeeds. One heavy block and the light block provide 9 and fail.

| Arrangement | Combined load | Activated? |
|---|---:|---|
| One heavy block | 6 | No |
| Heavy and light | 9 | No |
| Two heavy blocks | 12 | Yes |

If the design allows shared objects to activate the plate, don't reject a different valid arrangement just because the level designer expected the player to use one particular crate. If weight is counted through a stack, specify that rule rather than assuming the contact model provides it.

Test boundary values, stacked objects, objects falling on the plate and duplicate contact notifications. Decide how long the required load must remain stable before the gate responds if bouncing causes flickering.

See [[Game Design/World Design and Environmental Systems/Systemic Environmental Interactions\|Systemic Environmental Interactions]] and [[Game Design/Puzzle Design/Unintended Solutions and Puzzle Exploits\|Unintended Solutions and Puzzle Exploits]].

## Further reading

- Patrick Traynor, *System-Centric Puzzle Design in 'Patrick's Parabox'*, GDC (2024).
