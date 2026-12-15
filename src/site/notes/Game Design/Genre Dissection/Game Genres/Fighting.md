---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/fighting/","dg-note-properties":{}}
---

# Fighting

> **Status: Needs Polish.** This page is a living reference. The categories overlap and the examples are starting points for further study.

Fighting games are built around the exchange between combatants. Reading an opponent, controlling space, committing to an attack, defending and responding are central to the play. Some focus on competitive duels, others on groups of opponents or expressive single-player combat. The categories below describe different rules, camera arrangements and combat structures.

Think in terms of startup, active and recovery frames. An attack has time before it can hit, a period where it can hit and a period before the player can act again. Those durations, reach, damage, movement, hit reactions and cancel rules define the trade between risk and opportunity. [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Action feedback]] has to communicate the result in time for the next decision.

Don't balance from damage values alone. Test what an attack lets the player do afterward, which moves punish it and whether the defender has a usable response. For online play, input latency and network behavior affect the same timing decisions. Coordinate with engineering early. Training tools, clear inputs and accessible alternatives can lower the barrier without removing the decisions that make the game deep. A local [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] model can help you reason about attack and defense choices, provided you define the timing, matchup and payoffs. It can't replace running those moves in the actual build. [[Game Design/Combat Design/Attack Timing and Commitment\|Attack timing]] describes the commonly used notions of startup, active and recovery windows.

### Prototype the exchange

| Parameter | What it affects |
|---|---|
| Startup and reach | Whether an attack can interrupt or punish an opponent |
| Recovery and cancel options | How much commitment the attacker makes |
| Hitstun and blockstun | How soon both sides can act after contact |
| Pushback and knockback | Whether a follow-up stays in range |
| Meter and damage scaling | The cost and payoff of extended sequences |

Begin with two characters, a basic strike, a slower long-range strike, a defense and a throw. Run a repeated matchup and record which attacks each player uses at different distances. An attack that is both safe and dominant at every range is a candidate for tuning. Check the defensive options before changing its damage.

For further study, Capcom's [Street Fighter 6 online manual](https://game.capcom.com/manual/SF6/en/ps5/page/2/3) describes Classic and Modern controls, as well as Dynamic controls, which are restricted to certain offline modes. The manual's control descriptions provide a starting point for studying input accessibility; training tools should be examined separately. It is useful for comparing input complexity with decision-making. See [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] and [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] when evaluating changes to established fighting conventions.

**Games to study**

**Street Fighter II: The World Warrior (1991)**: Six attack buttons, directional commands and character-specific moves create different ranges and punish opportunities. Study footsies, the contest for advantageous position, rather than treating the six buttons as high, middle and low attacks.

**Tekken 3 (1997)**: Limb-based attack inputs and sidestepping connect the control scheme to three-dimensional movement. Study how range and tracking shape the exchange.

**Guilty Gear -Strive- (2021)**: Roman Cancels let players modify attack sequences, while wall breaks change the spatial state of a round. Study how meter turns a commitment into a choice.

## Diagnose a defensive option using one exchange

Prototype a duel with a quick strike, a committed heavy strike and a guard. At a fictional fixed 60-step-per-second simulation rate, a blocked heavy strike leaves the attacker unable to act for 18 steps. The defender recovers from guard in 8 steps and has a quick strike with 6 startup steps.

The defender has 10 steps of advantage after recovering. If the quick strike reaches the opponent and hits at step 6, it can land before the attacker can act. Spacing, pushback and the actual frame convention still matter. Check the interaction in the build rather than treating arithmetic as a guaranteed punish.

| Loop | What the player learns |
|---|---|
| Exchange | Read range and commitment, choose an attack or defense, respond |
| Round | Adapt to the opponent's previous choices |
| Match | Recognize repeated habits and change the approach |

Try the same blocked heavy strike at contact range and at maximum reach. If the punish is available only at contact range, decide whether that is the intended relationship between spacing and commitment. Record actual recovery, distance and hit confirmation.

If new players always guard, don't immediately reduce guard's effectiveness. Find out whether they know the counterattack exists. Give them a short training situation with a reproducible opponent action. For experienced players, test whether the opponent has a reason to change their behavior once the punish is learned.

Read [[Game Design/Combat Design/Attack Timing and Commitment\|attack timing and commitment]] and use [[Game Design/Combat Design/Combat Design Practice Exercise\|the combat design practice exercise]] to specify and test the exchange. Compare [[Game Design/Genre Dissection/Game Genres/Action\|Action]] when enemies and spatial threats replace a single human opponent.

# Traditional 2D Fighter

Combat takes place primarily along a flat fighting plane even when the characters are modeled in 3D. Distance, jumping, blocking, cross-ups, throws and attack priority matter more than navigating around an opponent in depth.

Define a basic attack that controls space, an answer to jumps, a way to challenge blocking and a punish for predictable moves. These tools don't have to be equally available across the roster. If a character lacks one, test whether their alternative creates meaningful play. Use frame data, hitbox displays and recorded opponent behavior to investigate whether an apparent opening actually exists.

Combos can reward execution, but prolonged loss of control is also a pacing cost. Meter, damage scaling, defensive escapes and reset rules are possible tuning tools. Keep counterplay readable under [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|high information density]].

**Games to study**

**Street Fighter III: 3rd Strike (1999)**: Parrying changes how the defender responds to predictable pressure. Selectable Super Arts and EX moves create competing uses for meter.

**Guilty Gear -Strive- (2021)**: Roman Cancels, varied character mechanics and wall breaks create different offensive routes. Compare a safe basic sequence with a meter-spending extension.

**Mortal Kombat 11 (2019)**: Variations, Fatal Blows and Flawless Blocks create different preparation and combat decisions. Study how comeback resources change the value of taking a risk.

# 3D Fighter

Additional movement axes introduce the option of moving around attacks. Tracking, lateral movement, wall position, ring boundaries and camera orientation can change which moves are effective.

Decide which attacks follow lateral movement, how close-range overlap works and what happens when players move against an obstacle. An attack can animate beautifully and still be misleading if its collision volume extends in an unexpected direction. Debug hitboxes, facing and distances from each side of the arena. Test the same move near a wall and in open space.

The camera should preserve orientation without hiding the attacks the defender needs to read. More degrees of freedom increase animation, collision and AI work, so plan your [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|production scope]] accordingly.

**Games to study**

**Virtua Fighter (1993)**: Punch, kick and guard inputs and ring-outs establish a compact rule set with strong positional consequences. Study boundaries as offensive tools.

**Tobal No. 1 (1996)**: Free movement and grappling give close-range exchanges a different rhythm. Compare grappling commitments to ordinary strikes.

**Tekken 8 (2024)**: Tracking attacks, lateral movement and the Heat system interact with aggression and spatial position. Study which attack responses work at different distances and wall states.

# Wrestling

Professional wrestling games often simulate the spectacle and physical performance of a match as much as its tactical exchange. Grapples, reversals, body damage, pins, rope breaks, match types and performer identity can all contribute. Competitive rules and authored spectacle can coexist.

Choose how much control players have over holds, counters and dramatic turns. A long grapple animation can communicate power, but repeated uninterruptible sequences may slow the match. Design transitions, targeting and collision for multiple performers, objects and ropes before creating dozens of moves. If a mode supports multiple competitors, test interference and camera legibility.

Wrestling simulations overlap with [[Game Design/Genre Dissection/Game Genres/Sports\|sports games]] and fighting games. Mixed martial arts is a neighboring combat sport, not a synonym for professional wrestling.

**Games to study**

**WWE SmackDown! Here Comes the Pain (2003)**: Grapples, body damage and season play support both match tactics and wrestler fantasy.

**AEW Fight Forever (2023)**: Arcade-oriented matches, weapons, specialty matches and minigames offer a contrast to more simulation-heavy control schemes.

**EA Sports UFC 5 (2023)**: An adjacent MMA comparison. Ground fighting and damage that can lead to medical stoppages show how sports rules can reshape combat goals.

# Arena Fighting

Arena fighters emphasize movement and combat within a wider space. Items, environmental hazards, free movement, ranged attacks and several combatants may be part of the design.

Give the player a way to understand what is threatening them from outside the immediate camera view. Lock-on can simplify targeting, but it can also make switching opponents frustrating. Test camera occlusion, vertical differences and groups that concentrate on one player. Environmental destruction and interactive objects should have predictable effects on movement and damage.

A competitive arena needs viable routes and opportunities to recover from pressure. For a party-oriented game, spectacle and understandable reversals may be more important than strict duel symmetry.

**Games to study**

**Power Stone (1999)**: Collectible stones, environmental objects and items make positioning part of combat beyond attack range.

**War of the Monsters (2003)**: Climbing, destructible city spaces and large bodies create combat around landmarks and environmental opportunities.

**Naruto Shippuden: Ultimate Ninja Storm 4 (2016)**: Lock-on movement, substitution resources and leader changes let players focus on character abilities within a larger combat space.

# Beat 'em up Fighting

Beat 'em ups usually ask the player to fight groups across a stage. The challenge comes from spacing, crowd control, target selection and moving through enemy waves rather than reading one opponent alone.

Give enemies distinct attack tells, ranges and movement patterns. A group of individually fair enemies can still create an unavoidable hit if every attack starts at once. Tune the encounter as a group, including off-screen attacks, stun duration, weapon pickups and escape options. See [[Game Design/Genre Dissection/Game Genres/Action#Hack and Slash\|hack and slash]] for related combat design.

When adding co-op, check how players share camera space, resources and crowd control. Two players can keep an enemy locked in hit reactions unless the encounter has ways to recover. Avoid solving that problem only by increasing enemy health.

**Games to study**

**Double Dragon (1987)**: Cooperative play and usable weapons create decisions around positioning and shared threats.

**Fight'N Rage (2017)**: Parries, combos and branching routes combine execution with replayable encounter decisions.

**Streets of Rage 4 (2020)**: Special attacks can spend recoverable health, encouraging a risky offensive follow-up. Wall bounces also change combo possibilities near the edge of a stage.

# Weapon-based Fighting

Weapons define the shape and timing of attacks. A long sword, spear or axe may have different reach, recovery, threat angles and defensive options. A weapon's animation and collision must agree closely enough for the opponent to judge distance.

Prototype with distinct reach bands and attack timings before tuning individual damage values. Test attacks at the furthest valid contact point, near the opponent and against walls. Disarm, weapon switching and guard damage add states that require animation, feedback and recovery rules.

A weapon fighter can use 2D planes, wider arenas or team combat. Decide how much the player should read the weapon itself versus stance indicators or explicit input cues.

**Games to study**

**Soulcalibur VI (2018)**: Eight-way movement, distinctive weapon ranges, Reversal Edge and Critical Edge create layered positional choices.

**Samurai Shodown (2019)**: High-damage commitments, disarming and Lightning Blade can make a single poor read costly. Study the difference between threatening an attack and using it.

**For Honor (2017)**: Directional guard, guard breaks and feints create exchanges centered on reading and changing commitments.

# Martial Arts Fighting

Martial arts games draw on identifiable techniques, movement and defensive principles from combat disciplines or stylized interpretations of them. Authentic-looking motion does not automatically mean realistic rules or accurate instruction.

Decide which aspects of technique matter in play: range, weight transfer, timing, stance, counters or grappling. Keep animations clear enough for the intended pace and ensure a defensive response works against the contact volume, not merely the pose. Consult animation and relevant subject expertise when authenticity is part of the promise.

There is a trade-off between detailed simulation and learnable inputs. Give players a reason to distinguish techniques, rather than making every move an interchangeable damage animation.

**Games to study**

**Virtua Fighter 5 Final Showdown (2010 arcade release)**: Punch, kick and guard inputs interact with throws, weight classes and character-specific techniques. Study the different outcomes of the same input by character and situation.

**Dead or Alive 5 Last Round (2015)**: Strike, throw and hold relationships create a counter system, while danger zones change positional value.

**Sifu (2022)**: A related single-player action beat 'em up. Structure, deflects and aging connect martial arts execution with longer-term consequences.

# Tactical Fighter

Tactical fighting is a useful description for combat that rewards prediction, positioning, resource management and deliberate commitment. It isn't a widely agreed standalone genre, and tactical depth also exists in fast fighters.

Reduce the input burden if the goal is to expose the decision-making itself. A simplified command still needs meaningful timing, range and counterplay. For turn-based hybrids, the action economy (how much a participant can do per turn) and visible consequences replace some real-time execution demands. Don't confuse slower play with deeper choices.

Use [[Game Design/Genre Dissection/Game Genres/Strategy#Turn-Based Strategy\|turn-based strategy]] comparisons to study readable consequences and competing options. Test whether experienced players can explain why they selected a move, not just whether they memorized the correct answer.

**Games to study**

**Fantasy Strike (2019)**: Simplified inputs and Yomi Counters, performed by releasing controls when anticipating a throw, expose prediction and spacing without complex command motions.

**Duelyst (2016)**: A strategy comparison rather than a conventional fighter. Grid position and card choices show how spatial tactics can combine with constrained actions.

**Into the Breach (2018)**: Another strategy comparison. Telegraphed enemy intent and displacement make prediction and board manipulation the basis of combat decisions.

# Platform Fighter

Platform fighters use platforms, jumping, positioning and knockback as central combat tools. Many emphasize removing opponents from a stage rather than simply depleting a health bar, although rules vary.

Tune knockback, directional influence, air control, recovery moves and stage boundaries together. A weak hit near an edge can matter more than a powerful attack at center stage. Test how each character returns from offstage, including the opportunities for an opponent to intercept them.

Competitive stages and casual stages can have different goals. Hazards and items may add variety, but they change how players interpret skill and fairness. Make those options explicit and investigate stage-specific problems.

**Games to study**

**Super Smash Bros. Melee (2001)**: Damage percentages, recovery, directional influence and techniques such as wavedashing and L-canceling create movement and timing depth.

**Rivals of Aether (2017)**: Parrying and character-specific elemental mechanics shape control of platforms and space.

**MultiVersus (2024)**: Its team-oriented combat provides a historical study of partner abilities, movement and cooperation in a platform fighter.

# Tag Team Fighting

Tag fighters give a player control of multiple characters or allow teammates to enter and leave combat. Team composition, assists, switching, meter and off-screen resources add decisions to the ordinary fight.

Define what a character can do while inactive and what it costs to reenter. An assist that covers every unsafe attack may erase the opponent's opportunity to respond. Test assist cooldowns, recovery, overlap, damage scaling and how players identify the active target. Study teams as combinations, not just as individually balanced characters.

Readable effects are especially important with several attacks on screen. Training tools should expose assist timing and the transitions between characters.

**Games to study**

**Marvel vs. Capcom 2: New Age of Heroes (2000)**: Three-character teams, assists and delayed Hyper Combos give players reasons to plan move sequences across the roster.

**Dragon Ball FighterZ (2018)**: Autocombos, Super Dash, assists and Sparking offer entry points and advanced team routes. Study how a simple input can still require situational judgement.

**Tekken Tag Tournament 2 (2012)**: Tag Assaults and solo-versus-team options change combo, recovery and team management decisions while preserving three-dimensional fighting.

## Measure a response window in frames

For a hypothetical attack blocked by an opponent, suppose the attacker can act again after 18 frames and the defender after 12 frames. The defender has a six-frame advantage.

$$
18-12=6\ \text{frames}
$$

| Defender action | Startup (frames) | Fits before attacker recovers? |
|---|---:|---|
| Quick strike | 4 | Yes |
| Heavy strike | 9 | No |

For this simplified example, the first active frame occurs at the stated startup time and the attacker can defend as soon as recovery ends. Distance, invulnerability, hitboxes, input buffering and same-frame resolution can change the result. At 60 simulation frames per second, six frames last 0.1 seconds. Do not assume the simulation frame rate matches the display refresh rate.

> [!EXAMPLE]- Why doesn't the quick strike punish?
> If the blocked attack pushes the defender outside the quick strike's reach, the timing can be favorable without a successful punish. Test the available response at the actual spacing.


## Compare the decision before balancing the damage

A fictional fighter has a quick strike and a slower advancing strike. The opponent can block or retreat. The quick strike starts in four simulation frames and reaches one unit; the advancing strike starts in eight frames and reaches two units. Assume fixed opponent spacing until the attack connects for this isolated comparison.

| Starting distance | Quick strike in reach? | Advancing strike in reach? |
|---|---|---|
| 0.8 units | Yes | Yes |
| 1.5 units | No | Yes |
| 2.5 units | No | No |

Suppose the opponent has a six-frame recovery window. The quick strike can punish at 0.8 units under the simplified timing assumptions. At 1.5 units, the advancing strike reaches but does not fit the window. Increasing its damage does not resolve that timing problem.

Test spacing and timing independently before changing damage, meter cost or other rewards. Then add actual movement, collision, active frames and opponent responses. The useful decision may be whether to punish immediately or reposition for a later exchange.

Use [[Game Design/Combat Design/Combat Design Fundamentals|combat fundamentals]] and [[Game Design/Genre Dissection/The Convention Subversion Framework|convention subversion]] to distinguish deliberate departures from familiar defensive rules from inconsistent response windows.
