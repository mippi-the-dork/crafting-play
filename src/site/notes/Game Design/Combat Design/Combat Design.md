---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-design/","dg-note-properties":{}}
---

> **Status: In Development.** This is a study path for designing playable combat systems and encounters. Specialist work on competitive fighting games, tactical combat, multiplayer networking and large-scale simulations will be expanded separately.

An enemy swings at the player. The player dodges, recognizes an opening and lands a hit. For a few seconds, the rules, animation, sound, camera, level geometry and enemy behavior all have to agree on what's happening. If one of them doesn't, a perfectly reasonable damage value won't save the experience. When other people control the opposition or fight alongside the player, [[Game Design/Multiplayer Design/Multiplayer Cooperative and Competitive Design\|multiplayer design]] adds another set of decisions to consider. [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD design]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|feedback]] examine the information players need while performing those actions.

Combat design is the work of establishing those interactions, the decisions they create and the circumstances in which players use them. It includes the tools the player uses, the threats they face, what they know and how the game responds.

## Study path

| Chapter | What you'll practice |
|---|---|
| [[Game Design/Combat Design/Combat Design Fundamentals\|Combat Design Fundamentals]] | Establish combat intent, fantasy and scope. |
| [[Game Design/Combat Design/Combat Loops and Decision Making\|Combat Loops and Decision Making]] | Model the repeated decisions inside a fight. |
| [[Game Design/Combat Design/Attack Timing and Commitment\|Attack Timing and Commitment]] | Specify timing windows, recovery and cancellation. |
| [[Game Design/Combat Design/Telegraphing and Combat Readability\|Telegraphing and Combat Readability]] | Communicate threats, opportunities and outcomes. |
| [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|Hitboxes Hurtboxes and Spatial Combat]] | Connect collision, range, position and presentation. |
| [[Game Design/Combat Design/Damage Health and Survivability\|Damage Health and Survivability]] | Model damage, defense and survival without reducing combat to numbers. |
| [[Game Design/Combat Design/Melee Combat Design\|Melee Combat Design]] | Shape close-range actions, movement and commitment. |
| [[Game Design/Combat Design/Ranged Combat Design\|Ranged Combat Design]] | Design aiming, projectiles, distance and pressure. |
| [[Game Design/Combat Design/Weapons and Ability Design\|Weapons and Ability Design]] | Give tools distinct jobs and readable trade-offs. |
| [[Game Design/Combat Design/Defense and Counterplay\|Defense and Counterplay]] | Design proactive and reactive responses to threats. |
| [[Game Design/Combat Design/Enemy Archetypes and Behaviors\|Enemy Archetypes and Behaviors]] | Build enemies that produce understandable decisions. |
| [[Game Design/Combat Design/Enemy Group Composition\|Enemy Group Composition]] | Combine threats, manage attention and coordinate attacks. |
| [[Game Design/Combat Design/Boss Design\|Boss Design]] | Build a distinct challenge from the game's established language. |
| [[Game Design/Combat Design/Combat Encounter Pacing\|Combat Encounter Pacing]] | Arrange pressure, opportunities and recovery inside and between fights. |
| [[Game Design/Combat Design/Combat Game Feel\|Combat Game Feel]] | Investigate the response from input to perceived impact. |
| [[Game Design/Combat Design/Combat Balancing and Tuning\|Combat Balancing and Tuning]] | Compare tools and encounters under actual conditions. |
| [[Game Design/Combat Design/Combat Documentation and Production\|Combat Documentation and Production]] | Specify behavior, dependencies and team ownership. |
| [[Game Design/Combat Design/Combat Playtesting\|Combat Playtesting]] | Investigate execution, comprehension and experience. |
| [[Game Design/Combat Design/Combat Design Practice Exercise\|Combat Design Practice Exercise]] | Build and evaluate an original deterministic combat model. |

## Where this fits

Start with [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|mechanics and systems]] if you're new to designing actions and states. Combat encounters use the same objectives, routes and spatial relationships covered in [[Game Design/Level and Encounter Design/Level and Encounter Design\|level and encounter design]]. Resources, loadouts and progression build on [[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|economy and systems design]].

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] is particularly useful when several threats compete for the player's attention. [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK]] helps connect deliberate actions, reliable behavior, related systems and the timing of meaningful moments.

Combat isn't mandatory for games. These chapters deal with fictional game mechanics, not real fighting or weapon training. Some ideas, such as timing, readable pressure and counterplay, also apply to racing, sports and nonviolent encounters.

## Study the feel of contact

Use [[Game Design/Combat Design/Combat Game Feel\|Combat Game Feel]] for impact vocabulary and hit stop. [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] connects animation landmarks with collision and committed actions, while [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]] separates the result of an input from its presentation.

## Choose the kind of problem you're designing

If you're learning combat design, don't try to build a full character kit, ten enemies and a boss at the same time. Start with a single meaningful exchange. Then introduce a new rule that changes the best response.

| Prototype | What to find out | Study next |
|---|---|---|
| One threat, one attack, one defense | Can the player read and respond? | [[Game Design/Combat Design/Attack Timing and Commitment\|Timing]], [[Game Design/Combat Design/Defense and Counterplay\|defense]] |
| Two attacks with different openings | Does the player select between them? | [[Game Design/Combat Design/Weapons and Ability Design\|Tool roles]] |
| Two threats with different spatial demands | Does position create decisions? | [[Game Design/Combat Design/Enemy Group Composition\|Group composition]] |
| A fight with multiple routes | Does the level change the value of the kit? | [[Game Design/Level and Encounter Design/Encounter Design and Composition\|Encounter design]] |
| A fight with limited recovery resources | Does each decision affect later options? | [[Game Design/Combat Design/Combat Balancing and Tuning\|Tuning]] |

The order isn't a rigid production schedule. Use it to locate the question you haven't answered yet. Build the [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|3Cs]] alongside the combat prototype. A new camera can change what players see, a new controller can change which openings they can reach, and a new input context can change whether the same button performs the expected action.

For a concrete example, Mihir Sheth's GDC 2019 talk about *God of War* examines the redesign of combat in conjunction with a change in perspective. Kurt Loudy and Jake Campbell's [*Embracing Push Forward Combat in 'DOOM'*](https://www.gdcvault.com/play/1024940/Embracing-Push-Forward-) (GDC 2018) is useful for studying how systems can support an aggressive combat identity. Compare the design objectives rather than copying either game's numbers.

### Follow a single combat problem across disciplines

Imagine a fictional training arena where the player repeatedly loses integrity while attempting a charged action. The action is not necessarily too weak. The warning might be unreadable, the required position might be unavailable, or the action's commitment might exceed the opening.

Use the following sequence to diagnose the interaction rather than tuning every attribute together.

```mermaid
flowchart TD
    A[Define objective] --> B[Identify decision]
    B --> C[Check threat cue]
    C --> D[Check legal response]
    D --> E[Check timing and contact]
    E --> F[Check result and feedback]
```

Begin with [[Game Design/Combat Design/Combat Design Fundamentals|combat fundamentals]] and [[Game Design/Combat Design/Combat Loops and Decision Making|decision opportunities]]. If the player recognizes the threat but has no useful legal action, inspect [[Game Design/Combat Design/Defense and Counterplay|counterplay]] and [[Game Design/Combat Design/Enemy Group Composition|combined pressure]]. If the response is legal but doesn't resolve as expected, compare [[Game Design/Combat Design/Attack Timing and Commitment|timing]] with [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat|spatial contact]].

Use [[Game Design/Combat Design/Combat Playtesting|combat playtesting]] to distinguish observed behavior from the team's interpretation. Then record the approved change in [[Game Design/Combat Design/Combat Documentation and Production|the combat contract]]. The sequence is a diagnostic approach, not a mandatory production pipeline. Several disciplines may need to investigate together when the problem crosses their responsibilities.

## Inspect timing before tuning

Use [[Game Design/Combat Design/Attack Timing and Commitment#Interactive exercise: inspect an attack window\|the interactive attack window]] to compare windup, active and recovery boundaries, then compare [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests#Interactive exercise: test angle and range\|the directional test]] to see how one spatial condition changes eligibility. Neither model establishes whether combat feels fair or satisfying. Test the combined behavior in a representative encounter.

## Trace the complete exchange before adding content

A combat prototype can pass its damage tests and still fail as an encounter. The player must be able to receive relevant information, select a response, perform it under the current conditions and understand what changed.

Consider the repair drone trying to cross a gate while a hostile emitter periodically threatens the control panel.

| Relationship | Question to resolve |
|---|---|
| Intent and objective | Is disabling the emitter necessary, optional or irrelevant to opening the gate? |
| Information and eligibility | Can the player distinguish a safe operating window from a dangerous one? |
| Action and commitment | Can the panel operation finish, or be interrupted, within the available window? |
| Space and motion | Can the drone reach the panel and leave before pressure returns? |
| Result and feedback | Does the player know whether the gate opened, the action failed or a protection charge was spent? |
| Next state | Does the result create another useful decision or terminate the encounter? |

Build a minimal version with these relationships before commissioning a larger enemy roster. If the action requires a reachable position, use the [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry|spatial metrics]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration|movement metrics]] to establish that position. If the pressure changes over time, use [[Game Design/Level and Encounter Design/Encounter Design and Composition|encounter composition]] to verify that overlapping demands still permit a response.

A prototype may deliberately abstract one of these relationships. Record what the abstraction cannot establish. A paper model can prove the gate is reachable under its rules, but it cannot establish that an animated warning is readable in the actual camera. Keep that distinction when handing work to another discipline.

## Further reading

- Steve Swink, [*Game Feel: A Game Designer's Guide to Virtual Sensation*](https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282) (2009 copyright edition).
- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/x/Schreiber-Romero/p/book/9781498799577) (2021).
- Mihir Sheth, [*Evolving Combat in 'God of War' for a New Perspective*](https://www.gdcvault.com/play/1026085/Evolving-Combat-in-God-of), GDC (2019).

Combat features usually depend on several disciplines. [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|Feature ownership and decision making]] helps clarify who is responsible for each decision.

The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]] study path extends the combat material into perception, navigation, decisions and non-combat agents.

The [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|game mathematics]] study path covers [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|directional tests]], [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|geometry]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|damage distributions]].
