---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to combat design as a playable discipline.

If the player is supposed to feel like an improvising survivor, giving them unlimited ammunition, instant healing and no reason to move might work against that fantasy. Those rules could be exactly right for a game about overwhelming power.

Before we decide how fast an attack should be, we need to decide what a fight asks of the player.

## Define the experience

Combat is a conflict expressed through playable rules. The player may be trying to defeat an opponent, survive until help arrives, defend a location, escape or secure a resource. Violence isn't required for every kind of conflict, and defeating every enemy isn't the only possible objective.

| Design intent | What the player might do | What could undermine it |
|---|---|---|
| Tactical deliberation | Assess options, plan positions and commit actions. | Choices with no differing consequences. |
| Speed and aggression | Keep moving and seize openings. | Rewards that favor waiting indefinitely. |
| Desperation | Manage limited supplies and avoid unwanted fights. | Abundant resources that erase the pressure. |
| Expressive mastery | Combine tools and adapt to opponents. | One sequence that beats every situation. |

Start with the [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|player fantasy framework]]. Then describe the actions that support the fantasy. A word like powerful doesn't tell us whether players should overpower enemies directly, manipulate the battlefield or outthink a difficult opponent.

## Establish the core responsibilities

Combat design defines the intended behavior of player actions, weapons, abilities, threats and responses. Enemy design defines how opponents pressure and respond to the player. Level design places those interactions in a playable situation. Animation, audio, VFX and engineering make the actions intelligible and functional.

These responsibilities overlap, but their questions are different. An animator shouldn't have to guess when an attack becomes dangerous. A designer shouldn't have to rewrite collision code every time an attack's timing changes. See [[Game Design/Combat Design/Combat Documentation and Production\|combat production]] for the handoff.

### Define success before defining damage

Suppose the repair drone prototype has a malfunctioning gate controller and a hostile emitter. The player wins by opening the gate, not necessarily by destroying the emitter. Give the first prototype three possible activities: move to a safe control panel, disable the emitter temporarily, or spend a limited protection charge to operate under pressure.

These options need consequences that support the intended fantasy. If the emitter can be destroyed from the entrance without cost, and nothing else happens until the player approaches, the supposedly improvisational encounter may reduce to a single safe routine. If the panel can never be reached without consuming a charge, resource management becomes a mandatory payment rather than a choice.

| Prototype question | Evidence |
|---|---|
| Is the objective understood? | Player can identify what ends the encounter. |
| Do the tools have distinct jobs? | Different situations produce different useful actions. |
| Is the risk readable? | Player can explain what might happen before committing. |
| Does the encounter allow recovery? | A mistake changes the situation without automatically ending every attempt. |

Start with the objective, then decide which opponent behaviors make it interesting. Combat is not required to be a damage race. This also helps distinguish content needed for the encounter from features that merely make the kit larger.

## Prototype the smallest meaningful fight

Start with one player action, one threat and one response. Give the enemy enough behavior to make the response matter. If the only way to win is to mash the attack button, decide whether that's the intended experience or whether something is missing.

Try a second threat before adding six weapons. Watch how the first action changes value when the situation changes. Use [[Game Design/Combat Design/Combat Loops and Decision Making\|combat loops]] and [[Game Design/Combat Design/Defense and Counterplay\|counterplay]] to describe what players are learning.

Mihir Sheth's 2019 GDC talk about changing the perspective of *God of War* is a useful study case for the relationship between a franchise's combat identity, its camera and its underlying systems. Don't treat a solution for one camera and game as a universal design rule.

## Exercise

Write a combat brief with three intended player behaviors, two unwanted behaviors and one encounter objective. Create a test with no final art. Ask whether a player has enough information to make the intended decision. Don't start adding content until you can identify the decisions the prototype actually supports.

## Describe the fight in terms of player behavior

A combat brief should tell the team what players are supposed to spend their attention on. "Fast and satisfying" won't tell an animator how much commitment an attack needs, or a level designer how much room the player should have to move.

Imagine an arcade game where you control a tiny repair drone fighting malfunctioning machines. You want players to reposition often, take short attack openings and choose when to spend a limited shield charge. That's enough to begin making decisions about the kit.

| Intended behavior | Supporting rule | What could go wrong |
|---|---|---|
| Reposition often | Attacks threaten different zones. | One safe position defeats every enemy. |
| Take short openings | Fast actions fit gaps between threats. | A long attack can always cancel without cost. |
| Save or spend protection | Shield charges run out. | The shield is required so often that saving it is impossible. |

Try removing one supporting rule at a time. If the behavior remains the same, the rule might not be doing the work you thought it was. It could still have another purpose. Identify that purpose before tuning the numbers.

## Build a first playable exchange

Use the actual input and camera, temporary shapes for attacks, a readable threat and just enough collision to test the interaction. Let the enemy survive long enough to offer another decision. Don't ask for polished art before settling the basic action contract.

Test the same exchange in open space and near a wall. The [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|3Cs]] are part of combat even when the attack system itself hasn't changed. Camera position can hide a threat, character braking can remove a safe response, and control mapping can redirect a dodge.

Use [[Game Design/Combat Design/Combat Game Feel\|combat game feel]] to refine the experience once the mechanical exchange works.

## Design the conflict around the role

A monster encounter in Marsh Warden doesn't need to end in a defeated enemy. It needs to resolve a danger that prevents safe travel. In a game about combat mastery, a fight might be the primary activity. In this prototype, fighting at the wrong time could be an unnecessary risk.

| Situation | Relevant skill |
|---|---|
| Grazer feeding beside the bridge | Read its behavior and divert it |
| Stalker investigating a light | Conceal the light and choose an approach |
| Creature moves unexpectedly | Recognize the change and recover |

The first creature should behave consistently enough for players to learn when a lure will matter. A recovery state gives the player a chance to make another decision instead of resetting immediately after every mistake.

A direct confrontation could be an option, but it needs an intentional job. If it is always faster, safer and more rewarding than observation, players may reasonably stop using the other tools. Don't blame the audience for choosing the path the game rewards.

Test a version where direct confrontation is not available and a version where it is. Compare the decisions players make, their understanding of the danger and whether they feel responsible for the outcome. If confrontation strengthens the intended experience, keep it. If it removes the distinctive work of being a field specialist, revise its relationship to the other options.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Combat Design/Combat Playtesting\|combat playtesting]].

## Compare the objective with the behavior the rules reward

Return to the repair drone. The objective is to operate a gate panel and exit. For a small paper comparison, assume the drone has six action units and one protection charge. Every action costs one unit. Three candidate plans are available from the initial state:

| Plan | Action cost | Protection spent | Emitter state at exit |
|---|---:|---:|---|
| Protected direct approach | 3 | 1 | Active |
| Sheltered approach | 5 | 0 | Active |
| Disable emitter, then operate panel | 4 | 0 | Disabled |

All three satisfy the gate objective. The protected route leaves three action units but no charge. The sheltered route leaves one action unit and retains the charge. The disabling route leaves two units and retains the charge. If disabling carries no other cost or consequence, it is strictly better than the sheltered approach on the stated resource outcomes.

That may be intentional. The designer might want players to learn how to disable emitters before approaching later machinery. If the desired behavior is to weigh several routes, give the sheltered approach an actual job rather than assuming its different appearance creates a trade-off. For example, a later alarm could respond to a disabled emitter, or the disabling action could require another scarce resource. Each addition needs to support the intended experience, not merely prevent a spreadsheet from having a dominant option.

Write down which outcomes matter to the player and which matter to the game. A high score, optional objective, retained resource or persistent change can alter the value of an otherwise identical victory. If the only valued outcome is opening the gate, all three plans are successful.

Use [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|meaningful decisions]] and [[Game Design/Combat Design/Combat Balancing and Tuning|combat tuning]] to compare those outcomes. The costs here are illustrative; build a representative encounter to determine whether players actually recognize and use the alternatives.

## Further reading

- Mihir Sheth, [*Evolving Combat in 'God of War' for a New Perspective*](https://www.gdcvault.com/play/1026085/Evolving-Combat-in-God-of), GDC (2019).
- Carlo Fabricatore, Miguel Nussbaum and Ricardo Rosas, [*Playability in Action Videogames: A Qualitative Design Model*](https://www.tandfonline.com/doi/abs/10.1207/S15327051HCI1704_1) (2002).
