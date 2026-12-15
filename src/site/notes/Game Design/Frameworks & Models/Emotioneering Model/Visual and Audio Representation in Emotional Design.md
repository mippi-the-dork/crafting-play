---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/visual-and-audio-representation-in-emotional-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page focuses on how presentation supports emotional design. The proposed workflows and signal examples are Crafting Play guidance.

A locked door with blood on the handle, a distant sound behind it and a weak flashlight can give a player a reason to hesitate. The same door might just be a navigation problem if the player can't tell whether it can be opened.

Visuals and sound do at least two jobs in a game. They communicate information the player needs to act, and they help establish what a situation means or feels like. Those jobs sometimes compete.

Design should define the intended experience, the information players need and the constraints of the mechanic. Art and audio should have room to develop the presentation that serves those requirements. Agree on the problem together before prescribing every color, sound or effect.

## Visual representation

### Color and environment design

Color can establish contrasts, group objects, indicate changes of state and contribute to a scene's tone. It doesn't act as a set of universal emotional switches.

Jonauskaite and colleagues' 2020 study of color-emotion associations found common patterns across countries, alongside variation associated with language and geography. Those associations don't prove that painting a room blue will make a player calm or that red always produces anger.

Meaning depends on the game. A red light might indicate a threat in a sci-fi station, a friendly team in a competitive game or a warm place to rest in a snowy village. What the player learns from repeated encounters matters.

| Visual tool | Practical application |
| --- | --- |
| Color and contrast | Distinguish a threat from its surroundings or establish a recurring state convention. |
| Composition | Use geometry and framing to direct attention to a character, destination or change in the environment. |
| Scale | Change the relationship between the player and their surroundings. A large space can suggest wonder, exposure or isolation depending on context. |
| Material and wear | Show evidence of use, neglect, conflict or a change over time. |
| Animation and silhouette | Communicate intent, vulnerability, physical weight or an upcoming action. |

See [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Creating and Maintaining Consistent Visual Language]] for the communication side of this work.

### Lighting and shadows

Lighting influences what information is available and how the player discovers it. A dark corridor can create uncertainty when the player has a reliable way to investigate it. If the controls and navigable route are unreadable, the same darkness may create frustration.

Distinguish intentional uncertainty from a failure to communicate an action. An enemy can remain hidden while a usable doorway is still recognizable. In a combat encounter, a bright explosion shouldn't obscure the warning for an attack the player must respond to.

Test presentation in the actual playable camera and under relevant display settings. Screenshots don't reveal whether a shadow hides a ledge when the camera moves or an effect overwhelms an important signal.

## Audio representation

Sound can communicate events outside the player's view, establish the physical character of a space and change the meaning of an encounter.

| Audio tool | Practical application |
| --- | --- |
| Music | Establish a motif, build anticipation, support a transition or reflect a change in game state. |
| Sound effects | Communicate action, impact, movement, state changes and threats. |
| Environmental ambience | Give a space an audible identity, suggest activity beyond the player or establish a baseline against which changes stand out. |
| Spatial audio | Help indicate direction, distance or the apparent position of a sound. |
| Voice and performance | Communicate a character's intentions, attitudes, relationships and changes in behavior. |
| Silence and negative space | Remove or reduce familiar sounds so an important change becomes noticeable. |

Diegetic audio comes from within the fictional world, such as footsteps or a radio. Non-diegetic audio comes from outside that world, such as some musical scores or interface sounds. Both can communicate information or support emotional tone.

Interactive music and sound can change with game state. Audio might shift between exploration, investigation and danger states, for example. Define how those states enter, exit and interrupt one another. A player shouldn't hear a victory cue while an active threat still requires their attention unless the contradiction serves a deliberate purpose.

### Voice, dialogue and space

Voice acting, timing, pauses and delivery can make the same line carry different meanings. A companion's casual conversation can establish a relationship before a later change in the way they speak becomes significant.

Give the dialogue system room to handle interruptions, repetition and changing priorities. If an enemy attacks while a character is explaining an important part of the story, make sure both immediate danger and the relevant conversation are accounted for.

See [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|Forging Emotional Bonds - Player Empathy and Connection]].

## Designing signals together

Consider the station encounter from [[Game Design/Frameworks & Models/Emotioneering Model/Integration with Gameplay - Enhancing Emotional Engagement\|Integration with Gameplay - Enhancing Emotional Engagement]]. The player restores power, and a creature responds to the sound.

| Game state | Player needs to know | Possible visual and audio treatment |
| --- | --- | --- |
| Power is unavailable | The equipment isn't working and can be investigated. | Inactive indicator, equipment state and quiet machinery. |
| Switch is operated | The action has succeeded and may attract attention. | Change in equipment state, a distinct mechanical sound. |
| Creature approaches | There may be danger nearby, and the player can respond. | Moving silhouette or environmental disturbance, directional sound with an accessible alternative. |
| Shelter is reached | The immediate threat no longer has access to the player. | Readable door state, change in nearby activity or music. |

Agree on which signals are informational and which are atmospheric. When a signal matters to a decision, account for players who can't hear it, distinguish its colors or perceive it clearly in a busy scene. Depending on the game, use a compatible alternative such as a distinct shape, readable animation, captions, directional indicators or optional haptics. Avoid using color or sound alone when another channel can communicate the same essential meaning.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] offers a way to establish a consistent signal language across systems. Accessibility options can change how a signal is presented without requiring the player to interpret an entirely different game state.

### Preserve the information when presentation changes

In a maintenance station, the player must detect that a creature approaches from an adjacent corridor. The intended challenge is to decide whether to hide or take another route, not to identify an exact sound frequency or color.

| Condition | Information available |
|---|---|
| Audio and visuals | Footsteps and a moving shadow indicate nearby movement. |
| Audio unavailable | The movement is still readable through the shadow or an appropriate caption. |
| Visual cue obscured | Directional sound or a spatial indicator conveys the nearby movement. |
| Dialogue competing with the threat | The threat remains distinguishable, and required dialogue can be recovered. |

Test whether the player recognizes the proximity and possible direction of danger in each condition, while keeping the creature's position and behavior unchanged. Don't make an alternative cue reveal information beyond the original design requirement. A marker with the exact location could remove uncertainty if the original signal only communicates nearby movement.

Work with art, audio and accessibility specialists to determine feasible equivalent cues. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#The Four Primary Information Channels\|the four information channels]] and [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design\|the accessibility study path]] for related considerations.

## Examples from games

- Ori and the Blind Forest (Moon Studios) uses layered environments, lighting, movement, character animation and music to support exploration, loss and discovery. Look at how the presentation changes with the events of play.
- Hellblade: Senua's Sacrifice (Ninja Theory) uses binaural audio for voices as part of Senua's subjective experience. The studio's development diaries discuss these audio techniques. This is a specific artistic depiction, not a universal simulation of psychosis or a guarantee of empathy.
- Little Nightmares (Tarsier Studios) combines character scale, shadow, environmental sounds and Tobias Lilja's composed soundtrack. Listen to the contrast between relatively sparse sections and moments with distinctive music or sound. The score is present, even when ambient details carry much of a scene.

## Playtesting presentation

Test a rough version before committing expensive asset work. Ask players what information they noticed and what the situation meant to them, then look for differences between the intended emotional objective and their reported experience.

If the desired response isn't happening, investigate the underlying mechanics and context as well as the presentation. At the same time, don't use final game feel as the sole test of a greybox. Temporary art and sound can prevent a potentially useful mechanic from communicating what it needs to communicate.

Keep feedback actionable. "This doesn't feel scary" needs a follow-up question. Did the player feel too powerful? Did they recognize the danger? Did the sound give away every surprise? Each answer points toward different work.


## Preserve the distinction between information and atmosphere

A fictional underwater exploration game warns players that their oxygen supply is becoming low. The team wants the presentation to support urgency while leaving the remaining supply understandable.

Define the information before choosing the artistic treatment.

| State | Required information | Possible atmospheric treatment |
|---|---|---|
| Normal supply | Current supply is readable | Ordinary underwater ambience |
| Low supply | Supply is below the stated threshold | More prominent breathing |
| Critical supply | Immediate action may be necessary | Increased urgency in sound or animation |

Suppose the low threshold is at or below 30 percent and the critical threshold is at or below 10 percent. Critical takes precedence when both conditions are true. Check values immediately above, at and below each boundary; check that recovering oxygen updates the state rather than leaving an obsolete warning active.

A warning can remain understandable when music is disabled, sound is unavailable or effects are reduced. This does not mean every presentation channel must produce the same atmosphere. It means the essential information cannot depend exclusively on an optional effect.

Design owns the state meanings and necessary information. Art and audio develop the treatment with accessibility specialists and engineering. Use [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language|consistent visual language]] and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design|emotional objectives]] to keep those responsibilities connected.

## Further reading

- Jonauskaite, Domicele, et al. [*Universal Patterns in Color-Emotion Associations Are Further Shaped by Linguistic and Geographic Proximity*](https://pubmed.ncbi.nlm.nih.gov/32900287/). Psychological Science, 2020.
- Ninja Theory. *Hellblade: Senua's Sacrifice Development Diary 27: Senua's Soundscape*. 2017.
- Lilja, Tobias. *Little Nightmares (Original Soundtrack)*. 2017.
- Collins, Karen. *Game Sound: An Introduction to the History, Theory, and Practice of Video Game Music and Sound Design*. MIT Press, 2008.
