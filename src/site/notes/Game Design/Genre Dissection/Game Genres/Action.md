---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/action/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page covers action and six related branches, with examples drawn from particular games and modes. It is a working genre reference, not a definitive taxonomy.

# Action

Action games put a lot of weight on how the player executes a decision in real time. Position, timing, aiming and movement can matter as much as the decision itself. That doesn't mean there's no strategy. Deciding whether to close distance on an enemy is already a tactical decision. [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|Spatial metrics]] and [[Game Design/Level and Encounter Design/Encounter Design and Composition\|encounter composition]] help make execution and positioning matter in practice.

The categories below overlap. Arcade describes a style or heritage of play, Battle Royale describes an elimination format, and Stealth describes a way of approaching obstacles. They can coexist with [[Game Design/Genre Dissection/Game Genres/Shooter\|Shooter]], [[Game Design/Genre Dissection/Game Genres/Adventure\|Adventure]] or [[Game Design/Genre Dissection/Game Genres/Role-playing\|Role-playing]]. Read [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] for the approach to classifying games in Crafting Play. For a focused example of how routes and timing matter when other players are making decisions too, read [[Game Design/Theory/Case Studies/Upcoming Case Studies/Fortnite - Game Theory\|the Fortnite case study]].

### Attribute Breakdown

**Common defining tendency: Real-time execution and spatial decisions**

An action game usually asks the player to execute decisions as conditions change. Some games require a fast reaction, others give the player time to anticipate and plan. There is no specific reaction-time threshold that makes a game action.

**Associated and adjacent qualities**
- **Spatial collision and hitboxes:** A hitbox is the region used to determine whether an attack connects. A hurtbox is a region that can receive the hit. Visual meshes and gameplay collision shapes need not match exactly. Some attacks use traces, targeting rules or other representations instead of physical contact.
- **Attack timing:** Startup is the time before a move can hit, active time is when it can hit, and recovery is the time before the character can act again. Cancels let particular actions interrupt a move. Invincibility frames, or i-frames, specify a period when certain damage is ignored. These relationships can matter even if timing is measured in seconds rather than frames.
- **Resource management under pressure:** Ammo, stamina, health, cooldowns and ability meters create choices while the player moves or fights. A limited dash can make approaching a target risky. Decide which resources the player needs to track during an encounter and which can wait.
- **Feedback and game feel:** Hit-stop briefly freezes or slows action to emphasize contact. Sound, animation, effects and haptics help communicate impact and responsiveness. A large effect isn't necessarily readable. Provide alternate cues and reduced-motion options where appropriate. See [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]].
- **Threat telegraphing and pattern recognition:** A telegraph is a warning before an action occurs, such as a sword being drawn back before a swing. It gives the player information they can act on. Test the cue against other effects, camera angles and sound in the actual encounter. [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] is useful here.

### Hybridization Analysis

**Common hybrids:** Action-adventure, action RPG, action-platformer, action-shooter.

**Potential benefits**
- **Multiple time scales:** A short combat decision can support a longer objective such as exploring a level or building a character. The longer loop gives context to the moment-to-moment interaction.
- **Different forms of mastery:** Someone might win through precise execution, positioning or resource planning. Test whether strategic alternatives really offset an execution demand rather than just appearing to offer a choice.

**Design challenges**
- **Competing attention:** An inventory screen that asks the player to compare ten stats during a firefight may interrupt the intended demand. A pause, quick-select interface or deliberate safe area might help. See [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]].
- **Pacing changes:** A puzzle or dialogue can break combat momentum, or it can give the player a useful break. Decide why the rhythm changes and how the transition works.

### Genre Alignment Rationale (The "How" and "Why")

**Mechanics**
- **Rules and player actions:** Map movement, aiming, attacks and evasion to appropriate inputs. Buffering lets an input registered slightly early execute when the action becomes available. Cancels can allow earlier recovery at an explicit cost or under certain conditions. Don't add either just because other action games use them.
- **Risk and reward:** An aggressive position, expensive ability or long attack recovery can create vulnerability in exchange for a useful result. If the player cannot anticipate the cost or act on it, the risk might feel arbitrary.

**Narrative and aesthetics**
- **Storytelling:** Set pieces, environmental details and boss encounters can communicate events without taking control away. A deliberate pause may be equally appropriate if the player needs to process a reveal.
- **Art and sound:** Silhouettes, windups, distinct effects and directional sound can help the player read threats. Art and audio work with design to establish which information needs prominence. Test it under the busiest conditions, not just in an empty arena.

#### Space Invaders (1978)

##### **Why & How It Fits the Genre**

Tomohiro Nishikado's game, released by Taito, is a useful early action example. The player moves horizontally and fires at an advancing formation while managing a shrinking margin for error. The rules are simple, but where and when to shoot matters.

##### **Defining Mechanics**
- **Advancing enemies:** The formation shifts horizontally and drops toward the player at the edges. Shots must intersect enemies that are moving, so firing and positioning are linked.
- **Increasing speed:** As invaders are removed, the remaining formation moves faster. The original hardware behavior is associated with that acceleration, but the design lesson is the visible increase in pressure as the field clears.
- **Destructible cover:** Bunkers intercept shots and erode during play. Cover is a changing resource rather than a permanent safe spot.

#### Vanquish (2010)

##### **Why & How It Fits the Genre**

PlatinumGames' third-person shooter combines familiar cover with a suit that lets Sam boost across an arena and enter a slowed-time aiming mode. The player can use a barrier as a temporary position rather than treating it as the place to stay for the entire encounter.

##### **Defining Mechanics**
- **Boost:** Rocket-assisted sliding makes repositioning fast. It can close a gap, reach another angle or escape a deteriorating position.
- **Augmented Reaction mode:** AR mode slows the surrounding action and gives the player more time to aim. Manual and damage-related activation conditions provide different opportunities to use it.
- **Overheating:** Boost and AR use the suit's energy system. Overheating limits those tools until recovery. Spending everything for an attack can leave fewer options for the next threat, but it doesn't make the character literally defenseless.

#### Doom Eternal (2020)

##### **Why & How It Fits the Genre**

id Software's campaign uses combat to replenish combat resources. A player short on ammo can create another decision rather than simply retreat to find a pickup. The interaction between movement, enemy selection and resource needs gives the encounter its rhythm. [[Game Design/Combat Design/Combat Design Fundamentals\|Combat fundamentals]] examines the role of fighting within the intended experience of an action game.

##### **Defining Mechanics**
- **Arena navigation:** Double jumps, dashes and swing bars support movement across multiple levels of an arena. Routes matter because the player has to reach enemies, pickups and safer positions.
- **Resource cycling:** The chainsaw replenishes ammunition, attacking burning demons can provide armor, and Glory Kills on staggered enemies can restore health. These are linked resource opportunities, not a claim that every pickup must come from a finisher.
- **Enemy weak points:** Certain enemy attachments, such as an Arachnotron turret, can be disabled. The player can choose to reduce a specific threat rather than simply maximize damage.

### Comparison Summary

| Game | Structural focus | Key hook | Design lesson |
|---|---|---|---|
| Space Invaders | Advancing spatial threats | Formation speed and eroding cover | A simple rule can change pressure over the course of a session. |
| Vanquish | Mobility and aiming | Boost and AR share a limited resource | A mobility resource can make positioning an offensive and defensive decision. |
| Doom Eternal | Resource-driven arena combat | Combat replenishes resources | Resource acquisition can create a reason to engage rather than disengage. |

## A playable action loop: the moving platform rescue

Imagine an action game where the player crosses moving platforms to rescue stranded workers. One tool retracts a platform, another briefly stops its movement. The player should feel capable of reading moving hazards and committing to a route, rather than simply reacting faster than the machinery.

| Time scale | Decisions |
|---|---|
| Seconds | Judge the gap, choose a tool, jump or wait |
| Rescue attempt | Choose a route, reach a worker, return to safety |
| Later rescues | Learn new combinations of platform movement and tool use |

Prototype a single crossing with two routes: three small moving platforms or one long platform with a dangerous stop point. Give both routes the same destination and make the geometry visually readable. Avoid adding enemies until the crossing itself requires an interesting decision.

Suppose players repeatedly miss the long platform by a small amount. Log actual jump start, landing position and platform phase. Compare the moment the player initiates the jump with the animation and camera view. A landing that fails because movement was blocked is different from a correctly executed jump based on a mistaken estimate of the gap.

Try changing the stop tool's duration without changing the jump. If the player has time to stop every platform indefinitely, the timing problem disappears. If the tool expires before the player sees its effect, it becomes unreliable. The useful range is where using it changes the route decision without replacing execution.

Use [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|the traversal practice exercise]] to measure the crossing and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|the game feel practice exercise]] to separate action timing from presentation. Compare [[Game Design/Genre Dissection/Game Genres/Puzzle\|Puzzle]] if the primary challenge becomes figuring out the route rather than executing it.

# Arcade

Arcade originally refers to a place and a commercial form of play, but developers also use it to describe games built around immediately recognizable goals, repeatable attempts and score or survival mastery. These qualities aren't limited to games in cabinets. [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] separates a scoring rule, the behaviors it creates and the experience of mastery.

### Attribute Breakdown

**Common defining tendency: Short sessions and repeatable mastery**

A game with an arcade-style loop often gets the player into its main interaction quickly, then gives them reasons to try again. Limited lives, increasing speed and high scores are familiar conventions, not requirements. Campaigns and complicated skill ceilings can coexist with this style.

**Associated and adjacent qualities**
- **Escalating pressure:** Enemy behavior, stage hazards or game speed can change as the session progresses. The player needs to read those changes rather than merely repeat an input.
- **Pattern learning:** A repeated layout or recognizable enemy behavior lets players anticipate a threat. Timing still matters, but repeated attempts can replace reaction with prediction.
- **Lives and continues:** Limited attempts can make errors matter. On a home platform, shorter restarts or alternatives to a full reset may support learning rather than reproducing the economics of a coin-operated cabinet.
- **Score and feedback:** Readable score changes, sound cues and effects can distinguish successful actions from danger. A reward effect should not obscure the next obstacle.
- **Simple input schemes:** Some games rely on only movement and one or two actions. A short move list reduces the initial control burden, not necessarily the difficulty or accessibility of the game.

### Hybridization Analysis

**Common hybrids:** Arcade-platformer, arcade-shooter, arcade-puzzle, arcade-rhythm.

**Potential benefits**
- **Fast entry:** A clear objective and short setup can make a new attempt easy to start. Teach unfamiliar rules in play rather than assuming they are self-explanatory.
- **Repeatable goals:** A personal best, time survived or score leaderboard can give an encounter a purpose beyond completion. Visible progress can help players decide what to improve.

**Design challenges**
- **Repetition without learning:** If every attempt asks the player to make the same choices with no new information or opportunities for mastery, a score target may not be enough.
- **Difficulty and downtime:** A sudden spike or long reset can make practice expensive. Decide whether the cost of failure is part of the experience or an avoidable interruption.

### Genre Alignment Rationale (The "How" and "Why")

**Mechanics**
- **Rules and player actions:** Actions commonly map directly to movement, shooting, jumping or navigating a screen. Limit setup to what serves each attempt. Some arcade games still require loadouts, routes or complex techniques.
- **Risk and reward:** A multiplier, bonus item or risky close approach might reward precision or route choice. The amount of the reward and the cost of failure depend on the specific game.

**Narrative and aesthetics**
- **Storytelling:** An attract-mode sequence, character animation or visual theme can communicate context quickly. A narrative does not need to be absent to keep the main interaction immediate.
- **Art and sound:** Readable hazards and score information are particularly useful when players have little time to decide. Sprite art, vector graphics, neon and electronic music are common stylistic associations, not genre requirements.

#### Pac-Man (1980)

##### **Why & How It Fits the Genre**

Namco's maze game, designed by Toru Iwatani, makes spatial prediction central. There is no need for a large control set when the interesting decision is which route to take through changing threats.

##### **Defining Mechanics**
- **Distinct ghost behavior:** The ghosts have different targeting behavior, with shared mode changes and exceptions. Blinky tends to pursue, Pinky anticipates position, Inky uses a relationship involving Blinky, and Clyde changes behavior with distance. Learn the patterns rather than assuming each ghost follows a single rule at all times.
- **Power pellet reversal:** A power pellet can temporarily make ghosts vulnerable. The player can switch from avoiding them to pursuing them for points, then return to avoidance.
- **Maze clearing:** Collecting pellets while using junctions and wraparound tunnels creates route decisions. The player can use spatial knowledge to separate threats or plan an escape.

#### Super Hexagon (2012)

##### **Why & How It Fits the Genre**

Terry Cavanagh's game, with music by Chipzel, builds an entire survival challenge around moving in two directions. The difficulty comes from reading and executing under pressure rather than discovering a new control every stage.

##### **Defining Mechanics**
- **Rotational controls:** The player rotates a small shape around the center to align with gaps in incoming walls.
- **Short survival attempts:** A failure returns the player to another attempt quickly. That means practice can concentrate on recognizing patterns and timing instead of replaying long setup sequences.
- **Audiovisual rhythm:** Pulsing visuals, rotation and music create a distinctive sensory rhythm. The warning and gap still need to be readable within that presentation.

#### Crossy Road (2014)

##### **Why & How It Fits the Genre**

Hipster Whale adapts road-crossing into a repeatable distance challenge. Traffic, trains and water create different spatial and timing problems around a compact movement vocabulary.

##### **Defining Mechanics**
- **Directional hops:** On touch devices, a tap moves the character forward and directional swipes allow other hops. Movement is discrete so each hop commits to a new tile.
- **Generated lanes:** Successive lanes arrange obstacles such as cars, tracks and logs. The player must read a new arrangement rather than memorize a single fixed path.
- **Inactivity pressure:** An eagle can end a run when the player waits too long. The pressure changes the cost of endlessly waiting for a perfect opening.

### Comparison Summary

| Game | Structural focus | Key hook | Design lesson |
|---|---|---|---|
| Pac-Man | Maze navigation | Distinct ghost rules and temporary role reversal | Simple controls can produce complex routing when threats behave differently. |
| Super Hexagon | Timing and survival | Two-direction controls and quick retries | Limit the time between a mistake and another chance to learn. |
| Crossy Road | Distance chasing | Directional hops, varied lanes and inactivity pressure | A small input vocabulary can support changing spatial decisions. |

# Hack and Slash

Hack and slash often asks the player to close distance, commit to attacks and manage groups of enemies. Combos are sequences of attacks that connect or transition into one another. [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]] and [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] cover the input and response side of that experience.

### Attribute Breakdown

**Common defining tendency: Melee combat, often with combos**

Repeated melee attacks and weapon interactions are common. Some games emphasize attacking groups, others focus on duels or methodical weapon timing. Stylish ranks, loot and multiple weapons are possible additions.

**Associated and adjacent qualities**
- **Light and heavy attacks:** A quicker strike may trade reach, damage or stagger for a shorter commitment. Heavy attacks may cover more space or break defenses, but those relationships are design choices, not labels alone.
- **Launchers and aerial juggles:** A launcher moves a target into the air, where another attack may keep it airborne. Being airborne does not automatically make the player invulnerable. Define which threats can still hit.
- **Cancels and recovery:** A dodge or another move might interrupt recovery under defined conditions. An overly broad cancel can erase the cost of an attack, while a tight window can create an execution challenge.
- **Style scoring:** A score or grade can reward variety, continuous attacks or avoiding damage. The evaluator influences which moves players value. Check for repetitive ways to maximize the grade.
- **Weapon and skill progression:** New weapons, moves and ability upgrades can change the usable combat options. Teach the new moves and give them a reason to exist beyond greater damage.

### Hybridization Analysis

**Common hybrids:** Character action, action RPG, isometric roguelite, hack-and-slash adventure.

**Potential benefits**
- **Power fantasy:** Wide attacks and responsive impacts can communicate the ability to handle multiple enemies. The number of enemies alone doesn't create a satisfying encounter.
- **Execution mastery:** Players may develop skill through cancels, parries, weapon changes and movement. Make the relationship between input, timing and outcome consistent enough to practice.

**Design challenges**
- **Repetitive inputs:** If repeatedly pressing one button is effective and interesting alternatives are difficult to discover, players may never use the rest of the move set. Repetition can also be an intentional part of a lower-demand game.
- **Camera and visual load:** A group encounter can hide a windup behind the controlled character or an effect. Test off-screen threats, hit reactions, target selection and camera behavior together.

### Genre Alignment Rationale (The "How" and "Why")

**Mechanics**
- **Rules and actions:** Light and heavy attacks, launches, dashes, parries and special abilities can affect hit registration, poise, stagger and combo counters. Poise describes resistance to interruption or stagger. Define the conditions for each interaction.
- **Risk and reward:** A long finisher might deal more damage but commit the player to a vulnerable animation. A cancel changes that cost. Consider the positions of threats while the action is underway.

**Narrative and aesthetics**
- **Storytelling:** Combat can be part of character expression, a mythological adventure, fantasy or science fiction. Large bosses and cinematic introductions are common in some branches, not necessary for the genre.
- **Art and sound:** Slash trails, impact effects, animation and sound help communicate reach and contact. Make sure that visual intensity does not hide threats or overwhelm the player.

#### Devil May Cry 3: Dante's Awakening (2005)

##### **Why & How It Fits the Genre**

Capcom's character action game puts value on how a player fights rather than simply whether an enemy dies. The original release offered selectable Styles. On-the-fly Style switching was added in the 2020 Nintendo Switch Special Edition's Free Style mode, so those editions should not be conflated.

##### **Defining Mechanics**
- **Style selection:** Trickster, Swordmaster, Gunslinger and Royalguard provide different movement, melee, ranged and defensive options. Additional Styles become available later. Their selection rules depend on edition.
- **Stylish rank:** The score gives players reasons to vary moves and maintain offensive sequences rather than rely on one effective attack. Read the rules before comparing ranks across titles.
- **Weapon switching and juggling:** Launchers and weapon changes allow different attack sequences. The specific loadout and available moves depend on the version and unlocks. The useful design question is what gives each sequence a different purpose.

#### God of War II (2007)

##### **Why & How It Fits the Genre**

Santa Monica Studio's game combines wide-reaching melee attacks, magic and cinematic boss encounters. The chain blades let the player attack across space, which makes positioning quite different from a close-range duel.

##### **Defining Mechanics**
- **Blades of Athena:** Sweeping chain-blade attacks can hit groups from different positions. Reach and area coverage make crowd control central to the move set.
- **Contextual finishers:** Some weakened enemies and bosses offer prompts for execution sequences. Quick-time events, or QTEs, ask the player to perform indicated inputs during a sequence. They can communicate a dramatic finish, but the player must understand when and how to respond.
- **Orb economy:** Colored orbs communicate distinct resources, such as red orbs for upgrades and green or blue for health or magic. Enemy rewards and other pickups give the player reasons to engage and explore.

#### Hades (2020)

##### **Why & How It Fits the Genre**

Supergiant's action roguelite combines room-based combat with weapon choices, upgrades during a run and a story that continues across escape attempts. Not every weapon is melee, which makes it a useful example of overlap rather than a strict genre specimen.

##### **Defining Mechanics**
- **Dash, attacks and weapon aspects:** Movement, attacks, specials and casts interact differently across the Infernal Arms and their Aspects. Dash-strikes can change how a player approaches an enemy. Don't assume every dash attack has identical protection or timing.
- **Olympian boons:** Boons can alter actions through effects such as chain lightning, knockback or deflection. The chosen weapon and other upgrades change how valuable an option is.
- **Room combat:** Traps, walls, enemies and attack range influence positioning. Players may move to avoid a threat, create space for a ranged attack or use knockback against a wall.

### Comparison Summary

| Game | Structural focus | Key hook | Design lesson |
|---|---|---|---|
| Devil May Cry 3 | Style-based combat | Style choices and variation scoring | A performance system changes what counts as a successful attack sequence. |
| God of War II | Crowd control and set pieces | Chain-blade reach and contextual finishers | Weapon range and presentation support the intended role. |
| Hades | Run-based action combat | Weapon aspects and boons | Changing combat modifiers can create decisions between and within encounters. |

# Stealth

Stealth is largely about information. The player wants to know where a threat is, what it can perceive and what will happen if they are discovered. They don't necessarily need the full AI state. [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]] and [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]] cover how players learn such rules.

### Attribute Breakdown

**Common defining tendency: Managing detection and information**

Stealth emphasizes avoiding, delaying or manipulating detection. Silent elimination is one option among distraction, concealment, routing and social deception. Getting spotted might end a mission, create a new challenge or open another route.

**Associated and adjacent qualities**
- **Alert states:** Guards may patrol, become suspicious, investigate and enter combat or search. Show enough state changes for the player to understand why the response changed.
- **Sound and visibility:** Footsteps, impacts, voices, shadows and distance can influence perception. Decide what sound reaches an observer and how the player learns that rule. Avoid implying a particular sensing implementation is universal.
- **Concealment:** Shadows, tall grass, cover, ducts and disguises offer different forms of concealment. A disguise can change access rather than literally make a character invisible.
- **Lethal and non-lethal actions:** Disabling a guard, hiding a body, avoiding them or eliminating them can have different future effects. Whether body recovery or permanent elimination matters depends on the rules.
- **Distraction and gadgets:** A coin, whistle, bottle, lockpick, tranquilizer or optical camouflage can alter a guard's position, access or awareness. Test what happens when multiple distractions compete.

### Hybridization Analysis

**Common hybrids:** Stealth adventure, immersive sim, tactical shooter, social stealth.

**Potential benefits**
- **Anticipation:** A patrol about to intersect the player's route can create tension without combat. The player evaluates whether to wait, move or change the conditions.
- **Planning mastery:** A route that succeeds without detection can feel like a problem solved through understanding. The game may support improvisation when a plan fails.

**Design challenges**
- **Expensive failures:** Being discovered after a long infiltration can be discouraging if the cause is difficult to understand and the restart is costly. Decide whether recovery, checkpoints or a change in consequences fits.
- **Predictable routines:** Learnable patterns support planning. If the same routine makes every encounter trivial, add useful variation or interactions instead of making guards randomly inconsistent.

### Genre Alignment Rationale (The "How" and "Why")

**Mechanics**
- **Rules and actions:** Crouching, leaning, lockpicking, distractions, body movement and takedowns may interact with visibility, sound, suspicion and memory rules. Expose the information the player needs to act.
- **Risk and reward:** Avoiding a fight may preserve health, ammunition or alarm status, but it can cost time or route options. In a game where combat is viable, the player can choose based on the current problem.

**Narrative and aesthetics**
- **Storytelling:** Espionage briefings, overheard conversations and environmental clues can make gathering information part of play. Stealth can also appear in fantasy, horror or comedy.
- **Art and sound:** Lighting, sightlines, audio cues, indicators and guard animations help communicate danger. Low lighting is not a requirement. A bright social setting can make stealth a question of behavior and access.

#### Metal Gear Solid V: The Phantom Pain (2015)

##### **Why & How It Fits the Genre**

Kojima Productions and Konami combine a large infiltration space with equipment, patrol behavior and consequences of previous tactics. The player can approach an objective from different directions and adapt a plan as circumstances change.

##### **Defining Mechanics**
- **Enemy preparedness:** Repeated tactics can affect the equipment and preparedness of enemies in subsequent missions. Helmets and night-vision equipment are examples of responses associated with repeated headshots and night operations. They are not evidence of an AI learning model in the machine-learning sense.
- **Fulton recovery:** Fulton devices extract eligible soldiers, resources and animals to support Mother Base. Conditions and upgrades affect whether extraction succeeds. The system gives an encounter a goal beyond elimination.
- **Close quarters combat and interrogation:** The player can restrain guards and request information, such as nearby positions or supplies. This links a close-range risk to useful knowledge.

#### Hitman World of Assassination (2016-2023)

##### **Why & How It Fits the Genre**

IO Interactive's modern trilogy began in 2016 and was consolidated under the World of Assassination name in 2023. Its social stealth lets the player manipulate a crowd and the rules of a location, rather than stay hidden in darkness.

##### **Defining Mechanics**
- **Disguise and enforcers:** A disguise changes which areas and actions seem plausible. Some characters can recognize the player through it, creating a different kind of threat than a guard with a sight cone.
- **Environmental opportunities:** The game lets players manipulate objects and situations to create deaths classified as accidents or otherwise conceal involvement. Exact classifications depend on mission rules. The design value is using the environment as a tool.
- **Mission Stories:** Guided chains of opportunities can teach how a location works. The player can follow one, adapt it or discover another approach, giving the same space different uses on replay.

#### Dishonored (2012)

##### **Why & How It Fits the Genre**

Arkane's game combines stealth with interacting systems and supernatural mobility. Its levels make vertical routes a meaningful alternative to moving along streets, but the player still operates within the level's actual boundaries.

##### **Defining Mechanics**
- **Blink and powers:** Blink, Dark Vision and Possession serve different movement, perception and infiltration purposes. Power costs and upgrades can affect which options remain available.
- **Chaos consequences:** Lethal choices contribute to the game's Chaos system, which affects aspects of the world and narrative, including the ending. The response reflects accumulated state rather than every individual kill directly changing the ending.
- **Vertical routes:** Balconies, windows, rooftops and other access points give players ways to avoid or approach guards. The powers matter because levels give them useful spatial problems to solve.

### Comparison Summary

| Game | Structural focus | Key hook | Design lesson |
|---|---|---|---|
| Metal Gear Solid V | Open infiltration | Equipment, preparedness and extraction | Revisit tactics as their costs and opportunities change. |
| Hitman | Social stealth | Disguises and environmental opportunities | Stealth can depend on permission and attention rather than shadow. |
| Dishonored | Systemic vertical infiltration | Mobility powers and Chaos | Different routes and consequences change the value of a tool. |

# Platformer

A platformer makes moving through the environment a central problem. A jump can be a route choice, a timing challenge or a tool for expression. [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]] is useful when tuning how inputs become movement.

### Attribute Breakdown

**Common defining tendency: Traversal through timing and positioning**

Jumping is common, along with climbing, dashing, swinging or landing on moving surfaces. Some platformers ask for tight precision, while others give room for exploration and expressive movement. The challenge is how the player gets somewhere, not just what they find on arrival.

**Associated and adjacent qualities**
- **Movement and forgiveness:** Acceleration, inertia, gravity and air control determine how movement responds. Coyote time allows a jump briefly after leaving a ledge. Jump buffering allows a slightly early input to execute when possible. These are deliberate timing rules, not physical simulation.
- **Levels and checkpoints:** Stages, branching routes, collectibles and checkpoints shape a journey. A checkpoint changes the amount of practice lost after failure.
- **Hazards:** Pits, moving enemies, spikes and crushing walls ask the player to predict positions over time. Introduce an obstacle where its behavior can be observed before demanding combinations.
- **Ability unlocks:** Double jumps, wall slides, dashes and grapples can extend movement or open previously inaccessible routes. Design the environment around their actual capabilities.
- **Execution windows:** Some obstacles use small timing windows. Others reward exploration or planning. Tune the window relative to the expected skill and what the player can see.

### Hybridization Analysis

**Common hybrids:** Action-platformer, puzzle-platformer, platform adventure, metroidvania.

**Potential benefits**
- **Readable skill development:** A player can often see that a jump was too early, too short or aimed at the wrong place. Clear feedback gives them material to improve the next attempt.
- **A small set of verbs:** Running and jumping can be accessible starting concepts, but familiarity is not universal. Give players opportunities to learn, remap inputs or use assist settings as appropriate.

**Design challenges**
- **Cost of a mistake:** A difficult sequence can be interesting when attempts are short. If one missed jump requires replaying a long section already mastered, the cost may obscure the intended challenge.
- **Control and camera dependency:** Input delay, inconsistent collision, camera framing and movement parameters can make the intended jump hard to execute. A floaty jump might serve another game, so test against the desired response rather than a universal feel.

### Genre Alignment Rationale (The "How" and "Why")

**Mechanics**
- **Rules and actions:** Movement, gravity, vertical impulse, maximum speed, air control and collision shape determine where the player can land. Check how wall climbing, stomping and mid-air abilities interact with those rules.
- **Risk and reward:** A narrow shortcut can reduce completion time or reach an optional collectible. A safe route offers a different demand. A meaningful choice needs the player to understand the route and possible penalty.

**Narrative and aesthetics**
- **Storytelling:** World details, character behavior and changes through a level can carry a story while the player moves. Platforming challenges can also serve narrative events.
- **Art and sound:** Make landing surfaces, hazards and foreground/background boundaries readable. Animation and sound can confirm jump, landing, contact and success. Bright colors are one option, not a requirement.

#### Super Mario Bros. (1985)

##### **Why & How It Fits the Genre**

Nintendo's side-scrolling platformer uses a small move set across increasingly varied obstacles. World 1-1 is worth examining for the way geometry, enemies and items give the player opportunities to learn through movement.

##### **Defining Mechanics**
- **Variable jump height:** The length of a jump-button hold affects the jump's height. That makes clearing a low obstacle different from reaching a high platform without adding another action.
- **Power-up transformations:** Mushrooms change Mario's size, Fire Flowers provide a ranged attack when applicable, and Stars grant temporary invincibility. Those changes alter how the same space can be approached.
- **Momentum and gravity:** Running speed and airborne control affect horizontal reach. The player learns when to build speed, when to brake and how to land on a moving threat.

#### Celeste (2018)

##### **Why & How It Fits the Genre**

Celeste pairs a demanding climb with Madeline's story about anxiety and self-acceptance. Its room-scale challenges give players short problems to practice, while the movement rules can combine into much more complex sequences.

##### **Defining Mechanics**
- **Directional air dash:** The dash can be directed along eight directions. Ground contact and specific refills restore it, with other rules depending on the situation. Grabbing a wall alone isn't a general dash-refill rule.
- **Wall-climbing stamina:** Climbing consumes limited stamina in normal play. The player needs to plan when to climb, jump or move to another surface.
- **Short restarts and Assist Mode:** Dying normally returns the player to a nearby room start or checkpoint with little delay. Assist Mode provides ways to adjust demands, including game speed and dash assistance. The point is to give players control over barriers, not to declare one difficulty correct for everyone.

#### Super Mario Odyssey (2017)

##### **Why & How It Fits the Genre**

Nintendo's 3D platform adventure combines authored challenges with open exploration in its kingdoms. Moving well helps players find and reach optional objectives even when the route isn't prescribed.

##### **Defining Mechanics**
- **Cappy and capture:** Throwing Cappy can attack, provide a movement opportunity or capture certain creatures and objects. Captures offer different capabilities, such as alternate forms of movement or attacks.
- **Kingdom exploration:** Power Moons give players reasons to explore locations and complete small challenges. The game also contains directed sequences and gates, so open exploration does not mean the absence of structure.
- **Movement combinations:** Rolls, dives, wall jumps and cap throws can be chained. Experienced players can use the toolkit to reach a goal in ways that differ from the straightforward route.

### Comparison Summary

| Game | Structural focus | Key hook | Design lesson |
|---|---|---|---|
| Super Mario Bros. | Side-scrolling traversal | Variable jump height and power-ups | The same move can solve different spatial problems. |
| Celeste | Precision and short practice cycles | Directional dash, climbing and quick restart | Keep the cost of practicing a difficult interaction in mind. |
| Super Mario Odyssey | Exploratory 3D movement | Cappy and capture abilities | A flexible movement toolkit gives the environment more possible uses. |

# Battle Royale

Battle Royale matches use elimination and a shared space to create different pressures as the field narrows. Winning the match and surviving an individual encounter are related but different objectives. [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]] explains why an elimination format doesn't by itself establish the mathematical payoffs.

### Attribute Breakdown

**Common defining tendency: Elimination until a winner remains**

Many participants enter a contest, and elimination narrows the field until a player or team wins. Limited initial equipment, scavenging and a changing safe area are common ways to structure this, but some variants use respawns, different starting equipment or other objectives.

**Associated and adjacent qualities**
- **Scavenging and loadouts:** Players may acquire weapons, armor, attachments and healing supplies during the match. Random availability can change routes and initial fights. Not every mode starts with an empty inventory.
- **Contracting play area:** A boundary can move inward and impose damage or other costs outside it. This changes the value of locations and travel routes. It is one way to bring surviving competitors together.
- **Elimination and revives:** A solo elimination may end the match for that player. Team modes may allow downed players to be revived or eliminated teammates to return under specific rules. Distinguish those mechanisms.
- **Entry location:** Dropping from a shared transport can create an early route decision. A crowded landing might offer contested loot, while a remote landing may cost travel time.
- **Third-party engagements:** An outside player or team can enter a fight already underway. Noise, consumed resources and damaged opponents change the opportunity. Players need to consider threats beyond the opponent in front of them.

### Hybridization Analysis

**Common hybrids:** Battle royale shooter, hero shooter, survival and crafting hybrids, spellcasting action.

**Potential benefits**
- **Changing match rhythm:** Looting, travel and encounters can alternate. The narrowing field changes the pressure to move and makes a quiet moment potentially valuable.
- **Unscripted sequences:** Other teams, changed routes and loot availability can produce survival stories without a prescribed encounter sequence. The same map may play differently from match to match.

**Design challenges**
- **Early elimination and randomness:** A short fight after a long queue or drop can make another attempt expensive. Random loot also changes what the player can respond with. Consider timing, initial access and recovery rules.
- **Mid-game lulls:** A large map can produce long stretches without useful decisions. Tune travel options, area changes, information and incentives against observed match behavior, not just player count.

### Genre Alignment Rationale (The "How" and "Why")

**Mechanics**
- **Rules and actions:** Inventory, map awareness, pings, aiming and rotations may matter. A rotation is a move between positions to reach safe space or a better angle. The list of required actions depends on the game's mechanics.
- **Risk and reward:** A contested drop, rare item or strong position can offer value at the cost of exposure. Loot tiers and armor values are game-specific. The player must be able to evaluate whether the risk serves the match goal.

**Narrative and aesthetics**
- **Storytelling:** A location's history or changing environmental state can provide context, and seasonal changes can alter the world. The core match story often comes from the sequence of encounters players experience.
- **Art and sound:** Footsteps, gunfire, visible danger and clear sightlines give players information about threats. Provide usable alternatives when important information would otherwise rely exclusively on sound or color.

#### PUBG: Battlegrounds (2017)

##### **Why & How It Fits the Genre**

PUBG helped popularize a standalone battle royale built around landing, scavenging and tactical survival. The classic large-map format is useful for examining how distance, exposed terrain and limited information affect the player's choices.

##### **Defining Mechanics**
- **Ballistics and equipment:** Weapons can differ in projectile behavior, recoil and range, and armor provides protection under game-specific rules. A player can value cover and position as much as available firepower.
- **Blue Zone:** The Blue Zone changes the safe area over phases and imposes costs outside it. Rotating early may secure a position, while waiting can make a route more dangerous.
- **Drop and landing:** Players choose when to leave the transport and where to land. That affects early access to supplies, travel and the chance of running into others.

#### Spellbreak (2020)

##### **Why & How It Fits the Genre**

Proletariat replaced conventional guns with elemental gauntlets and movement based around spellcasting. This is a historical example from its original service. In 2022 the developer announced the end of development and plans to close its servers in early 2023.

##### **Defining Mechanics**
- **Elemental combinations:** Players equipped elemental gauntlets. Spells could interact with other spells, so a cloud, fire or ice effect might become a new threat through another player's action.
- **Mana and movement:** Levitation and spellcasting affect the use of space and resources. Mobility changes attack angles and makes vertical awareness part of combat.
- **Runes and equipment:** Runes provided additional active abilities, such as flight or invisibility. Equipment and other upgrades could influence movement and combat choices. Specific effects varied across updates.

#### Fortnite (2017)

##### **Why & How It Fits the Genre**

Epic's Battle Royale includes a build-enabled format where players can create geometry during a fight. Zero Build removes that mechanic. Keeping those modes distinct helps identify how building changes the other systems.

##### **Defining Mechanics**
- **Structural building:** In build-enabled play, collected materials can be used to create walls, ramps, floors and roofs. Open terrain can become cover or a route to higher ground.
- **Loot tiers:** Colors and item information communicate differences between available weapons and supplies. Tier names and availability vary by season and mode. Don't assume rarity alone tells you which weapon serves a particular situation.
- **Live events and map changes:** Updates and events have changed locations, objectives and movement opportunities. The value of a familiar route or tactic may change when the map does.

### Comparison Summary

| Game | Structural focus | Key hook | Design lesson |
|---|---|---|---|
| PUBG | Tactical survival | Drops and the Blue Zone | Moving to a safe position can be as important as fighting. |
| Spellbreak | Elemental combat | Interacting spells and runes | Changing the attack tools changes what players must anticipate. |
| Fortnite | Survival shooting with or without building | Player-created structures and rotating content | Compare modes to see how a mechanic changes spatial decisions. |

# Survivor-like

Survivor-like games often put the player's attention on positioning and upgrades instead of individually firing every attack. The power curve and enemy waves interact to create a changing demand over a run. This overlaps with [[Game Design/Genre Dissection/Game Genres/Passive\|Passive]], [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]] and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]].

### Attribute Breakdown

**Common defining tendency: Survive waves while building power**

Swarming enemies, upgrades during a run and automated or simplified attacks are common. Some games offer manual aiming or different pacing. A steep increase in power is a recognizable pattern, not a requirement for literal exponential growth.

**Associated and adjacent qualities**
- **Automated weapons:** Attacks may trigger on cooldowns or under other rules. Attack speed, area and projectile count change where a weapon is useful. Automatic firing can reduce input demands without removing positioning decisions.
- **Experience and pickups:** Defeated enemies may leave experience or materials behind. Moving to collect them can trade safety for progress, leading to a level-up or other purchase opportunity.
- **Build combinations:** Weapons, passive modifiers and upgrades can change each other's effects. An area increase might matter more to a wide attack than to a focused one. Specific evolution recipes are game-specific.
- **Power curve:** Early survival may require careful movement, while later upgrades allow the player to handle more enemies. Tune growth against wave pressure. A build that outpaces all threats can change the game into waiting.
- **Wave and timer structure:** Runs may use timed stages, rising enemy counts, bosses or separate waves with breaks. Some end at a set goal, others allow continued play.

### Hybridization Analysis

**Common hybrids:** Survivor-like, roguelite, bullet heaven or bullet hell, action RPG.

**Potential benefits**
- **Visible feedback and progress:** Experience pickups and upgrades make results visible. The player can compare a new attack with the previous behavior. That is a design relationship, not proof of a particular neurological response.
- **Different input burden:** Movement-focused controls can give the player more attention for route and build decisions. Visual readability, timing, motor demands and input alternatives still determine accessibility.

**Design challenges**
- **Visual and technical load:** Many enemies, effects and projectiles can hide the player's position or a warning. Set presentation and performance targets with engineering and art, and examine low-performance cases.
- **Late-run repetition:** If a build removes all threat early, the player may have little reason to move or choose for the remaining time. Consider whether that's an intended reward or a pacing problem.

### Genre Alignment Rationale (The "How" and "Why")

**Mechanics**
- **Rules and actions:** Moving, collecting pickups, choosing upgrades and opening chests may interact with spawn curves, item slots and attack timing. Some games also use active aim, shops or other inputs.
- **Risk and reward:** Moving toward dropped experience can accelerate growth but expose the player to crowds. The ability to escape depends on movement, damage and crowd-control rules.

**Narrative and aesthetics**
- **Storytelling:** A character unlock, quest, setting or bestiary can provide reasons to try another run. Retro horror and fantasy are common visual associations, not requirements.
- **Art and sound:** Make enemy locations, damage, upgrades and pickups legible under heavy load. Repeated effects can be satisfying, but they should not obscure information or require uncomfortable motion or flashing.

#### Vampire Survivors (2022)

##### **Why & How It Fits the Genre**

poncle's game helped popularize the modern survivor-like pattern. It makes choosing equipment and moving through crowds central to combat. Earlier games also explored similar ideas, so it is not useful to claim that the entire pattern began here.

##### **Defining Mechanics**
- **Automatic attacks:** Weapons fire according to their own rules while the player controls movement. The player can take advantage of an attack's range, direction or timing.
- **Evolution:** Certain weapons can evolve when their required conditions are met, often involving a compatible passive item and chest. Whip and Hollow Heart are an example associated with Bloody Tear. Requirements vary by weapon and mode.
- **Timed survival:** Many standard stages build toward the 30-minute endpoint and the appearance of Red Death. It is not literally inescapable in all builds or modes, and the game has other stage structures and options.

#### Halls of Torment (2023)

##### **Why & How It Fits the Genre**

Chasing Carrots uses a pre-rendered look associated with late-1990s action RPGs, combined with horde survival and progression. It entered Early Access in 2023 and released version 1.0 in 2024.

##### **Defining Mechanics**
- **Retro presentation:** The isometric visual style communicates a different fantasy from many brightly colored survivor games. Maintaining readable enemies and attacks still matters.
- **Quest and unlock progression:** Achievements and quests can unlock items, abilities or other options across attempts. That creates longer-term decisions alongside survival within a run.
- **Traits and blessings:** Character choices, traits during a run and persistent upgrades alter stats and abilities. The player chooses how to develop the build rather than simply repeat the same attack.

#### Brotato (2022)

##### **Why & How It Fits the Genre**

Blobfish uses short arena waves separated by shops. The game entered Early Access in 2022 and version 1.0 released in 2023. The default automatic firing supports movement and build decisions, and manual aiming is an option.

##### **Defining Mechanics**
- **Multiple weapons:** Characters can commonly equip up to six weapons, with character-specific restrictions and exceptions. Weapons can differ in range, attack behavior and stat scaling.
- **Wave and shop rhythm:** Waves have varying durations rather than every wave lasting 60 seconds. The player collects materials, then spends them between waves on weapons and items. The shop provides time to evaluate the next build decision.
- **Character specialization:** Characters such as Mage, Gladiator, Pacifist and One-Armed alter the rules or stats of a run. A useful upgrade for one character can be a poor fit for another.

### Comparison Summary

| Game | Structural focus | Key hook | Design lesson |
|---|---|---|---|
| Vampire Survivors | Continuous horde survival | Automatic attacks and evolving weapons | Growth and enemy pressure determine the changing value of movement. |
| Halls of Torment | Horde survival and retro RPG associations | Quests, traits and class differences | Presentation and long-term progression can support a distinct player fantasy. |
| Brotato | Short wave-based arena combat | Multiple weapons and interval shops | Separating combat and build decisions changes pacing and attention. |


## Preserve the action challenge as mastery improves

A fictional platforming encounter requires a player to cross three moving platforms. Each crossing uses the same jump, but the timing demands differ. The first platform pauses at the departure point, the second moves continuously and the third changes direction midway through its path.

| Crossing | What the player must learn | What should stay dependable |
|---|---|---|
| First | Judge the jump's reach | Jump height and input response |
| Second | Anticipate a moving landing point | Air control and collision rules |
| Third | Account for a change in platform velocity | The same jump and landing rules |

Suppose the second crossing offers a 0.4-second departure window every two seconds. The third offers a 0.2-second window every two seconds. Narrowing the window increases timing precision, but does not necessarily introduce another decision. Changing the movement pattern may instead require the player to interpret a different situation.

Test a version that only narrows the departure window and another that retains the wider window while changing the platform behavior. Record what players observe, when they commit and why they miss. If a player understands the pattern but consistently misses the input, that is a different problem from failing to understand where the platform will be.

Use [[Game Design/Camera Movement and Traversal Design/Traversal Mechanics and Abilities|traversal mechanics]] to establish the movement contract and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework|the fantasy framework]] to determine whether increased execution demands support the intended experience.

## Further Reading

Fabricatore, Carlo, Miguel Nussbaum, and Ricardo Rosas (2002). [*Playability in Action Videogames: A Qualitative Design Model*](https://doi.org/10.1207/S15327051HCI1704_1). Human-Computer Interaction, 17, 311-368.

This qualitative study uses player data to examine the design of entities, scenarios and goals in single-player action games of the period. Its results are a different kind of evidence from the illustrative genre comparisons above. It does not establish a universal definition of action games.

Selected developer and publisher material for the game examples:

- Bandai Namco Entertainment. *PAC-MAN* official character guide and history.
- Terry Cavanagh. *Super Hexagon*. Official game site.
- Hipster Whale. *Crossy Road* classic press kit.
- PlatinumGames (2017). [*Get up to speed with our VANQUISH crash course!*](https://www.platinumgames.com/official-blog/article/9334) Official developer blog.
- Bethesda Softworks (2020). *DOOM Eternal: Demon Slaying 101*. Slayer's Club.
- Araujo, Yuri (2020). *Keep it Stylish with Devil May Cry 3 Special Edition's new Free Style mode for the Nintendo Switch version*. Capcom News.
- Supergiant Games (2020). *Hades: Latest Updates*. Official update notes.
- IO Interactive. *Game Features*. HITMAN World of Assassination official site.
- Maddy Makes Games / Celeste development team. [*Celeste Changelog*](https://www.celestegame.com/changelog.html), including version 1.4.1.0.
- Proletariat (2022). *On the Future of Spellbreak*. Official game announcement.
- Epic Games. *Fortnite Zero Build*. Fortnite documentation.
- poncle. *Vampire Survivors*. Official game description, and *Operation Guns FAQ* (2024).
- Chasing Carrots. *Halls of Torment*. Developer-published Steam description.
- Blobfish. *Brotato*. Developer-published Steam description.

The comparisons are Crafting Play's design interpretations, not claims about the developers' unreported intentions. Game-specific examples reflect the identified releases or modes where known. Exact balance values, version-specific details and historical origin claims should be checked against the relevant build or original documentation before being used as production requirements.

For action-oriented games, [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] are a useful way to study how controls, the playable subject and camera interact.
