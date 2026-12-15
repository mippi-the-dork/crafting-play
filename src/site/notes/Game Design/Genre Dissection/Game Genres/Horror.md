---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/horror/","dg-note-properties":{}}
---

# Horror

> **Status: Needs Polish.** This page is a living reference. The categories overlap and the examples are starting points for further study.

Horror describes the experience a game is trying to create, not a single mechanical format. Fear, dread, disgust, anxiety and vulnerability can come from a shooter, an adventure, a survival game or even a management game. The threat might be physical, psychological or social. [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial pacing]] helps create changes in anticipation, pressure and opportunities for recovery. [[Game Design/Narrative and Quest Design/Narrative Pacing\|Narrative pacing]] distinguishes story tension from mechanical intensity, especially when a quiet moment can be more unsettling than an encounter.

Decide what the player fears losing and what they can do about it. A threat that always kills immediately can become less frightening once the player understands the restart cost. A threat with readable but incomplete information lets players imagine consequences and make decisions under pressure. Use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|emotional pacing]] to vary anticipation, exposure and recovery. Constant alarm can turn into background noise.

Give players enough evidence to understand their options without revealing every threat. Audio, lighting, space, camera and controls need to support the same intention. Test fear separately from frustration. If players can't explain why they died or repeatedly miss a necessary interaction, the problem may be communication rather than difficulty. The [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] helps distinguish what a threat is actually doing from the player's understanding of it. Those don't have to match perfectly for horror to work.

### Prototype the threat

| Design choice | Trade-off to test |
|---|---|
| Threat visibility | Seeing the threat helps planning but can reduce uncertainty |
| Audio warnings | Useful for off-screen threats, but need alternatives and a way to distinguish competing sounds |
| Supply scarcity | Creates decisions, but excessive shortages can make recovery impossible |
| Safe spaces | Provide a chance to regroup, but can become an exploit if danger never follows |
| Failure cost | Builds stakes, but repeated lengthy restarts can turn dread into irritation |

A useful greybox exercise is a small route through three rooms with a threat that enters from two possible directions. Give the player one way to observe it and one way to avoid it. Test how they describe their decisions before and after a failure. Are they afraid of what might happen, or irritated because they don't know which action the game recognizes?

For further study, Alistair Hope's GDC talk [*Building Fear in Alien: Isolation*](https://www.gdcvault.com/play/1021852/Building-Fear-in-Aliens) (2015) discusses the design goal of a single threatening creature and a vulnerable player. Peter Howell's [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536) (2011) examines how disrupting learned expectations can be applied to horror. See [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] for adjacent labels.

**Games to study**

**Resident Evil (1996)**: Fixed cameras, limited inventory and ink-ribbon saves make movement and supply decisions consequential. Study how returning to a familiar room can feel different with fewer resources.

**Silent Hill 2 (2001)**: Radio noise, obscured spaces, disturbing creatures and environmental narrative support uncertainty and psychological interpretation. Study what the game reveals before a threat appears.

**Amnesia: The Dark Descent (2010)**: Darkness, sanity and hiding create pressure without conventional direct combat. Study how the player's need to see can conflict with the desire to remain concealed.

## A playable threat loop: the service corridor

The player needs to carry a fuse across a dark service corridor. They can hear a creature through the vents, see open vents in the ceiling and shelter in a maintenance alcove. The intended experience is anticipation followed by a decision to expose themselves, not a continuous chase.

```mermaid
flowchart TD
    A["Hear threat"] --> B["Seek evidence"]
    B --> C{"Cross or wait?"}
    C -->|Cross| D["Risk exposure"]
    C -->|Wait| B
    D --> F["Reach safety"]
    F --> A
```

Waiting means observing from shelter rather than risking exposure. Crossing puts the player in danger until they reach safety.

Use a short corridor with a single threat and no combat. Give the creature a patrol rule that changes when the player makes noise. Provide at least one cue before it enters the crossing. Build a second crossing where the same rule applies but the geometry changes.

Record the time spent waiting, what the player is looking at before starting to move and whether they understand why the creature appeared. A player who refuses to leave a shelter may be frightened, or they may think the game has no viable opening. Ask them what they expect to happen if they leave.

If the creature always arrives after the player passes a hidden trigger, waiting cannot help. Either communicate that crossing commits the player to a chase or implement a threat state that rewards observation. Keep the choice consistent with the kind of vulnerability you're designing.

See [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|emotional pacing]] and [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|the AI behavior practice exercise]]. Compare [[Game Design/Genre Dissection/Game Genres/Shooter\|Shooter]] when reliable combat changes the balance of power.

## Separate waiting from being unable to act

In the service corridor exercise, compare two versions with the same enemy speed and route length. In one, the player hears an approaching creature before it reaches the crossing. In the other, the cue does not distinguish approaching from departing.

| What you observe | What to investigate |
|---|---|
| Player waits for the cue to recede | Does the player understand that threat movement creates an opening? |
| Player waits even when the route is clear | Can they identify a safe opportunity from the available evidence? |
| Player rushes through every attempt | Is waiting useful, or is failure cheap enough that timing does not matter? |

> [!EXAMPLE]- A player waits for a full minute. Is the horror working?
> Not enough evidence. Ask what they believe will happen if they leave the alcove. Compare their prediction with the current threat state. They may be anticipating danger, or they may think the exit is mechanically blocked.

Keep the amount of threat information intentional. See [[Game Design/Frameworks & Models/SSM Framework/SSM Framework#Keep the actual world state and the player's belief separate\|the mental model comparison]] for the record format.

# Survival Horror

Survival horror connects fear to resource scarcity and vulnerable decisions. Limited ammunition, healing, inventory space or safe locations can make avoidance as valuable as combat. The player doesn't have to be powerless. [[Game Design/Combat Design/Damage Health and Survivability\|Damage and survivability]] considers how limited protection and recovery can support vulnerability without making every fight mandatory.

Balance the cost of encountering a threat against the reward for dealing with it. If defeating everything produces more supplies than it consumes, scarcity may disappear. If avoidance always works without cost, combat becomes irrelevant. Give players ways to estimate the risk, prepare and recover. Compare [[Game Design/Genre Dissection/Game Genres/Adventure#Survival\|survival systems]].

Test consecutive encounters, not just isolated rooms. A supply economy needs to survive missed pickups and imperfect combat. Save and checkpoint rules affect willingness to explore, so make sure the punishment fits the intended tension.

**Games to study**

**Resident Evil 2 (2019 remake)**: Inventory, crafting, ammunition and the pursuing Tyrant make routing and resource allocation matter. Study opportunities to avoid or revisit enemies.

**Silent Hill 2 (2001)**: Limited supplies, exploration and uncertain spaces combine survival systems with psychological horror.

**Amnesia: The Dark Descent (2010)**: Light sources and hiding support survival without making shooting the primary answer. Study the competing value of safety and visibility.

# Psychological Horror

Psychological horror builds unease through interpretation, uncertainty, memory, identity or distorted perception. It can use physical threats, but the player is often questioning what events mean as much as whether they can survive them.

Establish a consistent baseline before changing it. A familiar corridor that changes subtly can create doubt because the player knows what to expect. If everything is already random, the change has less meaning. Decide which rules remain reliable so the player can continue making decisions. See [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]].

Handle sensitive themes with care. Mental illness is not a synonym for violence or evil. For disorientation, consider motion settings, flashing effects and other accessibility options. A game can unsettle the player without making its controls or real-world safety unreliable.

**Games to study**

**Silent Hill 2 (2001)**: Environmental clues, creature imagery and character behavior invite interpretations of the story. Distinguish interpretation from explicit mechanical rules.

**Amnesia: The Dark Descent (2010)**: Perceptual effects and sanity interact with threat exposure and darkness. Study how feedback communicates escalating danger.

**Layers of Fear (2016)**: Shifting interiors and repeated spaces make architectural expectations part of the experience. Study what must stay recognizable for a change to be meaningful.

# Paranormal Horror

Paranormal horror uses threats or phenomena outside ordinary explanations, such as ghosts, curses and hauntings. Investigation, rituals, evidence gathering and restrictions on interactions can give the player a way to reason about supernatural events.

Write the supernatural rules from the designer's perspective even when the player sees only a fraction of them. Define when phenomena occur, which evidence they leave and what protective actions actually work. When clues are probabilistic, avoid requiring a guess from evidence that never appeared. Cooperation adds communication and differing viewpoints, which may create tension without additional enemies.

Keep uncertainty about the entity distinct from uncertainty about whether the interaction worked. A tool should provide an understandable response even when the result is inconclusive.

**Games to study**

**Phasmophobia (2020, early access)**: Cooperative ghost investigation combines evidence tools, changing threat states and communication. Study how players compare incomplete observations before making a diagnosis.

**Visage (2020)**: Domestic spaces, darkness, sanity and different haunting chapters build dread from familiar surroundings.

**Fatal Frame II: Crimson Butterfly (2003, also Project Zero II)**: The Camera Obscura, film and camera upgrades turn looking directly at ghosts into a defensive action. Study the conflict between exposure and effectiveness.

# Monster Horror

Monster horror centers on a creature or group of creatures whose behavior creates dread. Anatomy, senses, movement, attack patterns and environmental access determine whether its presence changes player behavior.

Define what the monster can detect, where it can travel and which actions expose the player. Give it tells that can be learned, while preserving enough variation to keep players attending to the threat. More clever AI is not automatically more frightening. A simple rule that interacts with the environment can produce interesting situations.

Test the threat across room layouts and against repeated actions. If hiding always defeats it, tension disappears. If nothing reliably breaks pursuit, the player may stop trying. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] for communicating threat states and [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] for conflicts between combat and stealth.

**Games to study**

**Dead Space (2008 and 2023 remake)**: Limb targeting, a diegetic interface and kinesis change how players engage enemies. Study how silhouette and bodily damage affect target priority.

**Alien: Isolation (2014)**: Stealth, sound distractions and the motion tracker support encounters with a mobile threat. Study observable behavior rather than assuming the AI learns from an individual player.

**Amnesia: The Bunker (2023)**: Sound, generator fuel and flexible interaction options connect preparation with the risk of attracting a creature.

# Zombie Horror

Zombie horror uses undead or infected threats to create danger through numbers, persistence, infection or the breakdown of familiar society. Different games emphasize attrition, cooperation, escape or simulation.

Individual enemies can have simple behaviors while groups create spatial problems. Plan chokepoints, alternate routes, detection rules and how players recover when surrounded. Infection introduces a different type of cost from health loss. Make the onset, treatment or permanence clear enough to support planning.

In a shooter hybrid, tune the relationship between the horde, special threats and ammunition. In a survival simulation, persistent world state and time become part of the threat.

**Games to study**

**Resident Evil 2 (2019 remake)**: Repeated encounters with durable zombies make a corridor an ongoing resource and routing decision.

**Left 4 Dead 2 (2009)**: Hordes, special infected and the AI Director create variation across cooperative campaigns. Study attacks that separate teammates and how the group responds.

**Project Zomboid (2013, early access)**: Survival simulation, injury, infection risk and persistent consequences make avoidance and preparation meaningful even outside direct combat.

# Lovecraftian Horror

Lovecraftian or cosmic horror often draws on unknowable forces, forbidden knowledge and the smallness of human understanding. It doesn't require a specific monster shape or a sanity meter. The term refers to a tradition associated with H. P. Lovecraft, not a requirement to reproduce his worldview.

Design the relationship between learning and danger. More information might help the player act while revealing a disturbing implication. Give enough practical rules to support decisions even if the larger phenomenon remains incomprehensible. If knowledge only punishes the player for investigating, consider why they would continue.

Perception effects and unreliable narration can serve the theme, but don't make accessibility settings or real files part of a damaging trick.

**Games to study**

**Eternal Darkness: Sanity's Requiem (2002)**: Multiple protagonists, magic and simulated interface disruptions connect historical investigation with unreliable perception.

**Call of Cthulhu: Dark Corners of the Earth (2005)**: Investigation, pursuit, injury and perceptual effects combine vulnerability with sections involving combat. Study the transition between these forms of play.

**Dredge (2023)**: Fishing, cargo arrangement, day-night cycles and panic make choosing when to return to harbor a risk-management problem.

# Found Footage Horror

Found footage borrows the feeling of recorded evidence, often through a camera, body-mounted view, restricted visibility or presentation artifacts. It is a presentation approach that can sit over several game genres.

A camera can be more than an overlay. Night vision, recording, battery use and limited field of view can create meaningful decisions. But visual noise, camera shake and lens effects may hide the exact interaction the player needs. Test in motion and make discomfort-reducing settings available.

Think about why the character is recording and whether that premise changes what the player does. A convincing aesthetic is not the same as a useful mechanic.

**Games to study**

**Outlast (2013)**: Camcorder night vision and limited batteries make looking into darkness a resource decision while supporting the recorded-footage presentation.

**Blair Witch Volume I: Rustin Parr (2000)**: A historical comparison based on the Blair Witch film property. Study how an established found-footage horror premise is adapted into third-person game exploration.

**BODYCAM (2024)**: An adjacent example drawn from tactical shooter play, rather than evidence that body-camera presentation alone defines horror. Its body-camera presentation is useful for comparing field of view, movement and visual legibility.

# Slasher Horror

Slasher horror builds tension around a pursuing killer and the vulnerability of potential victims. Isolation, escape, hiding and confrontation can drive both authored stories and asymmetric multiplayer.

Decide how pursuit starts, how information is shared and what breaks contact. In asymmetric games, both sides need meaningful decisions even though their powers differ. A survivor caught early should not have to spend most of a long match waiting without input unless the mode justifies it. Test spawn patterns, camping, coordinated teams and inexperienced killers.

In an authored game, the player needs to understand the stakes of decisions before a character faces permanent consequences. See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]].

**Games to study**

**Dead by Daylight (2016)**: One killer against four survivors, objectives, rescue and threat cues such as the terror radius create different information problems for each side.

**Friday the 13th: The Game (2017)**: Its historical multiplayer design combined counselors, Jason and multiple escape plans. Study the tension between coordinating and drawing attention to a group.

**Until Dawn (2015)**: Branching decisions and Don't Move sequences make suspense depend on action as well as narrative choice. Study whether the player understands the available response.

# Gothic Horror

Gothic horror uses settings and themes such as decay, inheritance, isolation, ruined architecture, obsession and forbidden acts. It can support action, adventure or role-playing mechanics rather than requiring one specific loop.

Build the setting around repeated motifs that mean something to play. A locked family wing might communicate a past event, a spatial goal and a threat at once. Use lighting, sound and composition to direct attention without making all dark surfaces equally important. See [[Game Design/Frameworks & Models/Emotioneering Model/Thematic Consistency\|Thematic Consistency]].

Distinguish oppressive atmosphere from repetitive punishment. A player may feel vulnerable while having powerful combat tools if the world, costs and consequences support that feeling.

**Games to study**

**Castlevania: Symphony of the Night (1997)**: Castle exploration, supernatural enemies and transformation support gothic fantasy as well as Metroidvania play.

**Bloodborne (2015)**: Gothic settings, trick weapons, aggressive Rally recovery and Insight combine dread with action RPG decisions.

**Darkest Dungeon (2016)**: Stress, party position, expeditions and estate management connect gothic themes with long-term resource consequences.

# J-Horror

J-Horror describes a broad Japanese horror tradition and its influence, not a mechanical checklist. Ghost stories, everyday spaces, folklore, technological media and lingering uncertainty can appear in it. Avoid treating Japanese culture as a single aesthetic or implying that all Japanese horror follows the same rules.

Study what a particular work is trying to make frightening and how it reveals a threat over time. A narrow hallway, a repeated sound or a glimpse through another viewpoint can create dread with fewer overt attacks. Where folklore or cultural practices matter, research the specific context rather than borrowing symbols at random.

Translated text, sound cues and presentation also affect interpretation. Review localization and accessibility early.

**Games to study**

**Fatal Frame II: Crimson Butterfly (2003, also Project Zero II)**: Twin sisters, a haunted village and the Camera Obscura connect supernatural encounters with exploration.

**Siren (2003, also Forbidden Siren)**: Sight-jacking, which lets players view through other characters' eyes, and a fragmented timeline change how a player gathers information.

**Corpse Party**: Versions of the game, including the 2008 and 2011 releases, use disturbing audio, exploration and multiple possible outcomes. Compare versions explicitly before attributing a mechanic.

# Character Horror

Character horror is a useful local label for horror built around memorable threatening characters, often a mascot, toy, animatronic or seemingly friendly figure. It overlaps with mascot horror and monster horror rather than defining a separate ruleset.

A recognizable threat needs behavior as well as visual identity. Give each character a distinct relationship to space, sound, movement or interaction. If they all pursue the player in the same way, changing the model alone doesn't give the next encounter a new problem.

Contrast an inviting or familiar setting with its threatening state. Use consistent character cues to build anticipation, then vary how players encounter them. Episodic games also need to balance recurring motifs with new mechanics and realistic asset budgets.

**Games to study**

**Five Nights at Freddy's (2014)**: Security cameras, limited power and door controls make observation and resource use part of staying safe.

**Bendy and the Ink Machine (2017, episodic launch)**: An animation studio setting, the Ink Demon and interaction tools combine mascot imagery with exploration and threat.

**Poppy Playtime (2021, episodic launch)**: Toy characters, the GrabPack and VHS recordings connect recognizable threats with spatial puzzles and environmental story clues.

[[Game Design/Camera Movement and Traversal Design/Camera Design Fundamentals\|Camera design]] can control what the player knows about nearby space. Distinguish deliberate information constraints from unreadable interactions.

[[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI perception]] and [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|search behavior]] help define readable threats and escape opportunities.

## Exercise: compare threat uncertainty with interaction uncertainty

Build a small fictional corridor with two hiding locations and a patrolling creature. In version A, the player knows how to hide but cannot see the creature's exact position. In version B, the creature's location is equally uncertain, but the hiding interaction is poorly communicated.

Keep patrol behavior and hiding permissions constant. Record whether players recognize hiding locations, attempt the interaction and correctly understand its result. Ask which uncertainty contributed to the experience.

The first version can support tension through an unknown threat. The second may add confusion about the player's own capabilities. Both can produce hesitation, so hesitation alone does not establish which experience you created.

See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs|AI knowledge]] and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics|emotional measurement]].


## Distinguish a safe state from a temporary absence of danger

A fictional horror encounter has a locked refuge and an ordinary alcove. The creature cannot enter the locked refuge under the stated rules, but it can search the alcove. Both spaces might be quiet at the moment the player enters.

| Location | Current threat visible? | Threat can enter? |
|---|---|---|
| Locked refuge | No | No |
| Ordinary alcove | No | Yes |
| Exposed corridor | Possibly | Yes |

If the intended experience requires recovery, the refuge needs a dependable state that the player can learn. Silence alone should not promise safety. If the design later introduces an exception, establish what changed rather than making every earlier cue meaningless.

Test entry, retreat, a creature searching nearby and a checkpoint reload. Record whether the player understands the distinction before relying on it. A player may remain anxious in a refuge despite recognizing its rules; their emotional report is distinct from whether the state contract worked.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences|emotional pacing]] to plan recovery opportunities and [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search|stealth detection and search]] to specify the creature's permitted behavior.
