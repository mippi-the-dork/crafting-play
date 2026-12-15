---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/shooter/","dg-note-properties":{}}
---

# Shooter

> **Status: Needs Polish.** This page is a living reference. The categories overlap and the examples are starting points for further study.

Shooters make aiming, firing and positioning central to how the player resolves challenges. Some demand fast execution, others reward patience, teamwork or resource management. A gun doesn't make a game a shooter by itself. Look at what the player spends their time doing and what they need to learn. [[Game Design/Level and Encounter Design/Encounter Design and Composition\|Encounter composition]] examines how threat placement and geometry support those activities. [[Game Design/Combat Design/Ranged Combat Design\|Ranged combat design]] develops how distance, aiming, travel and geometry affect fictional actions. [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive integrity]] and [[Game Design/Multiplayer Design/Network-Aware Game Design\|network-aware design]] cover additional concerns in an online shooter.

A weapon is a collection of decisions: effective range, damage, fire rate, recoil, spread, reload time, ammunition, movement during use and the feedback that communicates a hit. Prototype a useful contrast between two weapons before building a roster. A shotgun and rifle that perform identically at every range give the player little reason to switch.

Tune weapons against real encounters. Enemy movement, exposure time, level geometry, aim assistance, damage rules and player health change the value of the same shot. Give players readable confirmation of hits, misses and threats through [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]]. In multiplayer, work with engineering on latency, hit validation and replication. Don't use network assumptions as a substitute for testing. The [[Game Design/Theory/Case Studies/Call of Duty - Game Theory\|Call of Duty case study]] connects positioning and objective rules to decisions that depend on other players.

### Prototype the weapon and encounter together

| Variable | Design question |
|---|---|
| Effective range and spread | What makes the player move closer or switch weapons? |
| Exposure and reload time | When is it safe to commit to a shot or reload? |
| Hit feedback | Can players tell whether a shot landed, was blocked or missed? |
| Enemy mix and geometry | Which targets or routes change the value of each weapon? |
| Ammunition and recovery | Does the player gain or spend resources by taking a fight? |

Start with two weapons, a near target, a distant moving target and one obstacle. Repeat the encounter with varied health and ammunition. Try different inputs and accessibility settings. Record which weapons get used, not just average damage output. If one weapon is always the best answer, first work out whether the problem is the weapon or the encounter.

See [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] for related camera, combat and match structures. The [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|scoping blueprint]] can help identify which of these systems the first playable build actually needs.

**Games to study**

**DOOM Eternal (2020)**: Glory kills, chainsaw attacks and Flame Belch supply health, ammunition and armor respectively. Study how weapon mods and movement support switching between offensive goals.

**Halo: Combat Evolved (2001)**: Rechargeable shields, grenades, melee, a two-weapon limit and vehicles create distinct choices around engagements.

**Half-Life 2 (2004)**: The Gravity Gun, physical objects and first-person storytelling connect shooting with environmental interaction and authored pacing.

## Make weapon selection matter inside an encounter

Build an encounter with two approaches to an objective: a wide lane with intermittent cover and a close route with short sightlines. Supply two fictional weapons, one effective at extended range but slow to reload, and another effective nearby with quicker handling. Tune against a common target set.

| Loop | Decision |
|---|---|
| Exposure | Aim, fire, reposition or reload |
| Encounter | Choose an approach, manage ammunition and deal with threats |
| Mission | Adapt equipment to the next expected activity |

A short-range weapon should not merely be worse at all distances. Test enemy exposure windows and the time the player spends looking for a shot. Measure missed opportunities caused by reload timing separately from missed shots. Change only the long-range weapon's reload duration first.

If players use the long-range weapon everywhere, inspect the close route. Maybe its geometry never provides an advantage or target reactions make close-range action too risky. If that is the cause, changing weapon statistics alone may damage the experience on the wide lane.

Next, shift the cover positions without changing weapon values. If the preferred weapon changes with the geometry, you have evidence that the intended situational roles exist. For multiplayer, repeat the encounter with engineers' agreed network test conditions before treating local hit confirmation as representative.

Use [[Game Design/Combat Design/Ranged Combat Design\|ranged combat design]] and [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|the level design practice exercise]]. See [[Game Design/Genre Dissection/Game Genres/Action\|Action]] for execution-focused problems that are independent of aiming.

## Compare the same weapon across different encounters

A fictional carbine does 20 damage per shot at its effective range. A single shotgun blast deals 60 at close range. Both can defeat a 60-health target, but the comparison changes when cover interrupts exposure or when the target retreats.

| Encounter condition | What the player must manage |
|---|---|
| Short uninterrupted exposure | Damage delivered before the target hides |
| Moving target across a corridor | Tracking and effective range |
| Two targets arriving successively | Ammunition and time before the next shot |
| Limited cover | Position and time spent exposed |

Test the same weapons against the same enemy in several spatial arrangements before changing damage values. If the shotgun is never useful because all encounters begin beyond its range, changing damage alone may never address the intended weapon identity.

> [!TIP] Change one part of the encounter
> Keep health, enemy behavior and weapon stats constant while changing the engagement distance. Record weapon choice and the player's reason for choosing it.

See [[Game Design/Combat Design/Combat Encounter Pacing\|Combat Encounter Pacing]] for the time between threats and opportunities.

# First-Person Shooter

First-person shooters place the viewpoint close to the character's eyes. The player usually aims through the camera, so viewing, movement and weapon control are tightly connected. This perspective can hide the player's own body, nearby obstacles and threats outside the field of view.

Decide how camera movement, weapon animation and recoil relate to the actual shot. A camera shake may communicate impact but should not destroy the player's ability to track a target. Test sensitivity, field of view, aim assistance and motion settings across supported inputs. Coordinate crosshair, hit confirmation and enemy reaction.

Design spaces around sightlines and approach options. A long corridor changes weapon value, while a corner or vertical route can change the advantage of entering a fight.

**Games to study**

**Doom (1993)**: Movement, ammunition, enemy groups, secrets and varied weapons create spatial decisions. The original aiming model differs from modern free-look controls.

**Halo: Combat Evolved (2001)**: Shield recovery and diverse enemy behavior support the rhythm of attack, retreat and reengagement.

**Half-Life 2 (2004)**: Scripted events, physics and the Gravity Gun demonstrate ways of delivering story and environmental play without constantly leaving the first-person viewpoint.

# Third-Person Shooter

Third-person shooters show the controlled character and the world around them. Seeing the avatar helps communicate animation, movement and cover, but the camera may allow players to see around obstacles before exposing the character.

Resolve the difference between camera aim and muzzle position. A crosshair on an enemy does not guarantee the weapon can shoot past a nearby railing. Communicate an obstructed line of fire before the player wastes ammunition. Test camera collision, shoulder switching and movement near corners.

The extra visibility supports melee, climbing and character expression. Make sure these different control states transition predictably, especially during combat.

**Games to study**

**Gears of War (2006)**: Third-person cover, close-range combat and Active Reload tie firing to movement and timing choices.

**Uncharted 4: A Thief's End (2016)**: Grappling, traversal, stealth and gunplay create encounters where route selection matters alongside aim.

**Control (2019)**: The Service Weapon and telekinetic powers combine shooting with moving through destructible and interactive spaces.

# Tactical Shooter

Tactical shooters emphasize planning, information, positioning and coordinated execution. High lethality is common but not essential. The player's best decision may be to wait, communicate or reposition rather than take the first available shot.

Give teams a vocabulary for communicating locations and threats. Map landmarks, penetration rules, gadgets, sound and sightlines make information useful. If a breachable wall looks identical to an indestructible wall, players must memorize rather than reason. Plan objectives so one dominant camping position doesn't erase other routes.

Test how a team recovers when a plan fails. Long rounds amplify the cost of early elimination. Design rules for spectators, reconnects, team damage and the experience of players without voice communication.

**Games to study**

**Tom Clancy's Rainbow Six Siege (2015)**: Destructible surfaces, asymmetric objectives and operator gadgets create information and breach decisions.

**Squad (2020)**: Logistics, communication and coordinated roles connect individual firefights with a larger battlefield plan.

**Ready or Not (2023)**: Equipment selection, surrender, civilian safety and rules of engagement create decisions beyond eliminating targets.

# Arena Shooter

Arena shooters emphasize movement, combat routes and control of a bounded map. Pickups, weapon timing and spawn locations can matter as much as aim.

Build a map around intersecting routes that reward movement without leaving one player permanently in control. Health, armor, ammunition and high-value weapons can pull players into vulnerable positions. Tune travel time against pickup availability, and test whether the losing player has a realistic path back into the match.

Advanced movement can create a large skill gap. Teach useful basic routes before expecting players to learn jump techniques or geometry shortcuts.

**Games to study**

**Quake III Arena (1999)**: Item timing, strafe jumping, rocket jumping and movement routes make arena control a learnable skill.

**Unreal Tournament 2004 (2004)**: Dodging and alternate weapon fire illustrate arena combat. Its Onslaught mode provides a separate comparison with vehicle and territory objectives.

**Splitgate (2021)**: Portals create unusual lines of sight and movement routes within arena maps. Study how players communicate threats across connected surfaces.

# Hero Shooter

Hero shooters give characters distinctive abilities and often team roles alongside weapon combat. A hero's identity can emerge from movement, utility, damage, protection or healing rather than gun differences alone.

Build abilities around decisions the roster actually needs. Define each hero's effective range, role, counters, cooldowns and resource dependencies. Test compositions and interactions, not just isolated characters. An ability that seems harmless in a duel may become oppressive when combined with another team's crowd control.

Clear silhouettes, effects and audio matter when several heroes use abilities at once. [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] offers a way to examine communication under that kind of pressure. Set sustainable animation, voice, effects and balance budgets.

**Games to study**

**Team Fortress 2 (2007)**: Classes, objectives and abilities such as the Medic's ÜberCharge create interdependent team roles.

**Overwatch (2016)**: The original game's hero switching, ultimates and role interactions support team composition and counterplay analysis.

**Valorant (2020)**: Agent abilities and an economy combine hero identity with tactical shooting and round-based purchases.

# Cover Shooter

Cover shooters use protection and exposure as recurring combat decisions. A cover surface isn't just scenery. Its height, connections, direction, destructibility and threat angles affect what the player can do.

Define entry and exit rules, vaulting, blind fire, leaning and whether shots can hit exposed body parts. Make the transition into and out of cover responsive. If snapping to cover chooses the wrong object during a fight, the player loses control at the exact moment they need it.

Encounters need reasons to leave cover, such as flanking threats, grenades, objectives or changing lines of sight. Avoid making movement so dangerous that the best approach is always to wait behind the first available obstacle.

**Games to study**

**Kill Switch (2003)**: Cover movement and blind fire provide an early example of organizing shooter interactions around protected positions.

**Gears of War (2006)**: Cover-to-cover movement, Active Reload and enemy pressure create a recognizable combat rhythm.

**Tom Clancy's The Division (2016)**: Cover movement, skills and RPG equipment progression show how statistical power interacts with positioning.

# Precision Shooter

Precision shooters place greater weight on selecting a target, lining up a shot, planning exposure and managing the consequences. Some model range, gravity, wind, breathing or sound. Not every game needs the same degree of simulation.

Decide what information a player needs before firing and how they learn to correct a miss. A long-range shot can offer a meaningful calculation or a timing challenge, but obscuring the necessary information doesn't make the shot deeper. Offer clear feedback and tune the relationship between realism, session length and accessibility.

If the objective is stealth, a shot should change the situation through detection, movement or investigation rather than simply removing a target.

**Games to study**

**Sniper Elite 4 (2017)**: Sound masking, sightlines and optional ballistic complexity let players plan when and where to shoot.

**Hitman World of Assassination (Sniper Assassin mode)**: The mode, introduced with Hitman 2 (2018), provides an adjacent study of timed target opportunities, environmental interactions and concealment of evidence.

**Sniper: Ghost Warrior Contracts 2 (2021)**: Long-range objectives and supporting tools connect observation, positioning and execution.

# Run and Gun

Run-and-gun games combine firing with movement through stages, often with platforming and patterned enemies. A player needs to keep shooting while reading obstacles and choosing a route.

Tune firing direction, movement speed, jumping and enemy attack timing as one interaction. If a jump prevents aiming in the necessary direction, the level must account for that restriction. Use short challenges to teach each threat before overlapping them.

Manage checkpoint length and the cost of a failed attempt. A difficult boss can reward mastery, but forcing players to replay a long trivial section before every attempt adds delay rather than difficulty.

**Games to study**

**Cuphead (2017)**: Patterned bosses, movement, parries and weapon choices create simultaneous aiming and avoidance decisions.

**Contra III: The Alien Wars (1992)**: Rapid movement, weapon pickups and stage variations combine shooting with traversal demands.

**Metal Slug (1996)**: Weapon pickups, vehicles, animation and enemy placement give combat a strong stage-by-stage rhythm.

# Bullet Hell - Shoot Em Up

Bullet hell describes dense, patterned projectile threats, often within shoot 'em ups. Not every shoot 'em up is bullet hell, and bullet-hell patterns also appear in other genres. Dodging frequently matters as much as aiming.

Build patterns around the player's actual collision area, movement speed and visibility. Show the hitbox or use a readable visual equivalent. A dense pattern can be fair if safe paths are understandable and reachable. Test overlapping patterns, screen edges and visual effects that obscure bullets.

Scoring systems can encourage risk, such as grazing projectiles or keeping a chain. Ensure these optional goals don't accidentally make basic survival impossible for new players.

**Games to study**

**DoDonPachi (1997)**: Dense enemy fire and chaining scores offer separate survival and high-score goals.

**Ikaruga (2001)**: Polarity switching lets players absorb bullets matching their own color and changes the risk of attacks. Pair color with accessible differentiation when borrowing this idea.

**Enter the Gungeon (2016)**: A top-down roguelike shooter hybrid uses bullet patterns, dodge rolls and varied weapons in procedural runs.

# Twin-Stick Shooter

Twin-stick shooters separate movement direction from aiming direction, typically using two analog sticks or equivalent inputs. Players can retreat while firing toward a threat, which changes how enemies need to pressure them.

Tune movement and aim response separately. Dead zones, acceleration and aim assistance change how small corrections feel. Use enemy approach patterns and obstacles to create choices beyond walking in circles while holding fire.

Test cross-platform input equivalents and visibility when moving backward. Cooperation adds friendly-fire, shared screen and target-priority considerations.

**Games to study**

**Geometry Wars: Retro Evolved 2 (2008)**: Independent movement and aim, varied modes, smart bombs and enemy shapes create readable decisions under pressure.

**Resogun (2013)**: An adjacent side-view cylindrical shoot 'em up, not a conventional free-aim twin-stick shooter. Compare how its horizontal firing and ring-shaped space constrain routes.

**Helldivers (2015)**: Independent movement and aim, friendly fire, stratagems and cooperative objectives make positioning a shared concern.

# Light Gun Shooter

Light gun shooters use a pointing device or equivalent aiming interface to target onscreen threats, often with the camera following a prescribed route. Rail shooters overlap with this format but need not use a light gun.

Because the player may not control movement, encounter timing and target exposure become especially important. Establish where shots register and how targets enter the view. A rapid camera cut must leave enough time to identify the intended target and avoid unintended ones.

Plan device calibration, screen compatibility, reload inputs and accessible controller alternatives. Make sure the aiming implementation matches the hardware actually supported.

**Games to study**

**The House of the Dead 2 (1998)**: Rail movement, enemy target exposure and branching outcomes create a timed decision about which threats to eliminate.

**Time Crisis II (1997)**: Pedal-controlled exposure and a timer connect defensive cover with the pressure to shoot.

**Panzer Dragoon Orta (2002)**: A controller-based rail shooter, not a light gun title. Its lock-on and viewpoint changes are useful for comparing authored routes and target prioritization.

# Top-Down Shooter

Top-down shooters use an overhead or angled viewpoint that reveals the relationship between the player, threats and nearby space. The perspective can expose several threats at once but makes depth and collision interpretation different from first-person play.

Define how aim, camera and collision relate. Players need to see enemies far enough away to react, and projectiles should remain distinguishable from ground decoration. Directional facing, doors and walls can create interesting tactical blind spots even in an overhead view.

If the game is fast and lethal, tune restart speed and the amount of information available before entering a room. In an RPG hybrid, test whether upgrades preserve the need to position and aim.

**Games to study**

**Hotline Miami (2012)**: Lethal encounters, fast resets, masks and room routing encourage experimenting with entry and timing.

**Enter the Gungeon (2016)**: Procedural rooms, weapons, projectile patterns and dodge rolls combine repeated runs with combat execution.

**Alienation (2016)**: Classes, cooperative combat and loot combine overhead shooting with build progression.

# Extraction Shooter

Extraction shooters make entering an area, acquiring resources and escaping with them part of the central risk structure. The player often risks carried equipment or rewards if they fail to leave. The precise persistence and loss rules vary widely.

The extraction decision needs a reason to exist. If leaving early is always optimal, there is little incentive to explore. If escape is trivially camped, the final decision may feel predetermined. Use route alternatives, objectives, threat information and a meaningful trade between gained rewards and continued risk.

Persistent inventories connect matches to a larger economy. Test starting players, wealthy players, loss streaks, disconnects and team exploitation. Make clear what is at stake before a player enters a raid. See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] and [[Game Design/Genre Dissection/Game Genres/Adventure#Survival\|survival design]].

**Games to study**

**Escape from Tarkov (2017 beta)**: Its raid, equipment and extraction structure makes preparation and successful departure consequential. Study gear loss and the information needed to choose a route.

**Hunt: Showdown 1896**: The original Hunt: Showdown reached full release in 2019 and transitioned to the 1896 branding in 2024 (Crytek's [2019 PC release announcement](https://www.crytek.com/news/hunt-showdown-is-out-now-on-pc) and [August 15, 2024 launch announcement](https://press.crytek.com/a-new-era-begins-today-with-hunt-showdown-1896-out-now-on-pc-playstation-5-and-xbox-series-xs)). Bounties, sound, rival hunters and extraction create competing goals.

**ARC Raiders (2025)**: PvPvE extraction combines threats from other players and machines with resource recovery. Study how competing threat types affect the choice to leave.

[[Game Design/Camera Movement and Traversal Design/First-Person Camera Design\|First-person camera design]] and [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|third-person camera design]] explore view and input relationships that affect aiming and combat.


## Evaluate target priority rather than only damage output

A fictional arena encounter presents two target types. A support unit restores four health per second to a nearby defender; the defender attacks the player. Assume the defender begins at 20 health, the player's weapon delivers six damage per second continuously, and the support effect remains active while the support unit survives.

| Condition | Net defender health loss per second | Idealized time to defeat |
|---|---:|---:|
| Support effect active | 2 | 10 seconds |
| Support effect removed | 6 | 3.33 seconds |

If defeating the support unit takes three seconds, the second approach takes approximately 6.33 seconds in total under these assumptions. It may be preferable even before considering incoming damage. However, if reaching the support unit requires exposure to a different threat, the time comparison alone cannot establish the best tactic.

Prototype the encounter with both targets readable before increasing their health or damage. Observe whether players notice the relationship and choose targets deliberately. If players attack the defender indefinitely because they cannot identify the restoration effect, investigate feedback before changing the numbers.

Use [[Game Design/Combat Design/Combat Loops and Decision Making|combat decision making]] and [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback|action feedback]] to communicate the relationship between target choice and consequence.
