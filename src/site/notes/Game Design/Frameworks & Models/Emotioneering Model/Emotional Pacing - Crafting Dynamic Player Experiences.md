---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/emotional-pacing-crafting-dynamic-player-experiences/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page is Crafting Play guidance for planning, implementing and testing emotional pacing.

A horror encounter that keeps the player under constant threat for forty minutes might stop being frightening well before it ends. That doesn't mean it needs a cutscene or slower enemies. The player may need a recognizable change in the situation, a moment to think, or a new reason to be afraid. [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial pacing]] applies this idea to the arrangement of areas and their transitions.

Emotional pacing is the design of the timing, duration, frequency and transitions of emotional experiences throughout play. It's related to encounter pacing and narrative pacing, but they aren't the same thing. An action sequence can be mechanically demanding without being emotionally intense. A quiet conversation can be emotionally demanding without requiring complicated inputs. If a sequence overwhelms the player with simultaneous tasks rather than the intended pressure, use [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|the Hybridization Collision Matrix]] to isolate that particular problem.

Think of pacing as the relationship between the situations players encounter and how those situations develop over time.

## What we're actually pacing

| Design variable | Example | What to investigate |
| --- | --- | --- |
| Emotional quality | Curiosity, dread, fear, relief. | Does the feeling support the experience you're aiming for? |
| Intensity | A distant threat compared with an immediate attack. | Can the player distinguish an escalation from ordinary activity? |
| Frequency | How often enemies interrupt exploration. | Does repetition make the threat predictable or exhausting? |
| Duration | Time spent escaping a dangerous area. | Does the situation remain meaningful throughout that period? |
| Transition | Moving from a fight to a conversation. | Does the player understand what changed and why? |
| Mental load | Tracking enemies, resources and traversal hazards. | Can the player still make useful decisions? |

These variables interact. Increasing the number of threats might raise tension for one player and make another player stop caring about any individual threat. Use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]] to identify the planned moments and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] to check how players recognize changes in state.

## Building the rhythm through play

A common starting pattern is setup, escalation, resolution and recovery. These aren't mandatory phases or fixed time intervals. It's a way to discuss which conditions change and why.

| Phase | Possible implementation in a horror encounter |
| --- | --- |
| Setup | Establish a threat through traces, disturbances or a credible warning. Give the player a goal. |
| Escalation | Bring the threat closer or restrict available options while preserving readable ways to act. |
| Resolution | Give the player an opportunity to escape, overcome the threat or deal with its immediate consequences. |
| Recovery | Let the player assess what happened, make preparations and choose how to proceed. |

Recovery doesn't mean removing all interest. A quiet room can provide narrative context, an interesting resource decision or an opportunity to explore. The player can shift from immediate danger to curiosity without the game grinding to a halt.

Sometimes a quiet section should be uncomfortable. A deserted familiar space might be more disturbing than a loud chase. Vary the type of demand, not simply the volume of the music or the number of enemies.

### [[Game Design/Frameworks & Models/Emotioneering Model/Sustaining Emotional Peaks\|Sustainability of Emotional Peaks]]

Look at how long a moment continues to give the player something meaningful to respond to. Once a chase becomes a predictable sequence of identical jumps, simply extending it can dilute its effect.

Change the situation when there's a reason. The player might lose access to a familiar route, reach an apparent refuge, discover something about the threat, or need to make a difficult decision. More intensity isn't always the answer.

Allow genuine resolution where appropriate. If every apparent safe area immediately turns into another trap, players may stop believing the game's safety signals.

### Character development and reveals

A revelation can change the meaning of several earlier experiences. Establish the information or relationship that makes it matter, then give the player time to understand what has changed.

In a narrative adventure, a companion might have been helping the player for a long time before the player discovers their reasons for doing so. The reveal carries more weight if their earlier behavior supports the new information. A sudden explanation doesn't fix a character whose behavior never made sense in play.

See [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|Forging Emotional Bonds - Player Empathy and Connection]].

## Pacing when the player controls the clock

A player may stay in a room, fail repeatedly, spend time checking an inventory or enter a conversation while an enemy is nearby. An authored timeline that assumes the player always advances at a certain rate won't account for these behaviors.

Use game state rather than an arbitrary timer when the emotional setup depends on something the player has actually done. For instance, triggering a reveal after the player has investigated the relevant clue may work better than triggering it thirty seconds after entering a room.

Adaptive systems can adjust encounter frequency, available recovery time or the presentation of information based on readable gameplay conditions. But they don't know how the player feels just because the player's health is low or they stopped moving. Treat these conditions as design proxies and test the resulting experience. Allow difficulty and accessibility options where appropriate, and avoid overriding choices without clear reason.

| Playtest symptom | Possible cause | First thing to test |
| --- | --- | --- |
| Players stop reacting to a repeated scare. | The setup has become predictable. | Change the context or remove repetitions. |
| Players rush past a meaningful reveal. | An unresolved gameplay goal is demanding attention. | Resolve the immediate threat or place the reveal in a different context. |
| Players describe recovery as boring. | No meaningful activity is available. | Add an optional low-pressure decision or discovery. |
| Players report exhaustion. | Too much sustained demand, too few useful breaks, or repetitive failure. | Adjust frequency, recovery conditions or encounter demands. |
| Players feel lost after a sudden transition. | The new state isn't communicated. | Improve the environmental, narrative or mechanical handoff. |

## Examples from games

Use these examples to study how design elements can create pacing, not as proof of a specific internal production method.

| Game | Design behavior to examine |
| --- | --- |
| The Last of Us (2013) | Threat, scavenging, traversal and conversations create different demands on attention. |
| Journey (2012) | Environment, movement, music and encounters with others provide shifts in experience without conventional dialogue. |
| Life is Strange (2015) | Player decisions, dialogue and discoveries can change the meaning of later scenes. |
| God of War (2018) | Combat, traversal and conversations provide opportunities for Kratos and Atreus' relationship to become established over time. |
| Undertale (2015) | Encounters and the player's approach to them change the tone and consequences of play. |
| Red Dead Redemption 2 (2018) | Travel, camp life, missions and character interactions let players move between different kinds of demand. |

## Reviewing the pacing

Build a rough playable sequence before polishing individual high points. Agree on the intended experience with the disciplines involved. For an encounter, gameplay and level design might own the rules and layout, while audio, art and narrative provide signals and context. Production can help manage dependencies.

Ask players about specific moments in a follow-up interview. Look at their actions, their reported experience and the actual game state separately. Try changes to duration, order or transitions before assuming a moment needs more effects. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] and [[Game Design/Frameworks & Models/Emotioneering Model/Considerations in Identifying Core Emotions\|Considerations in Identifying Core Emotions]].

## Keep the emotional arc connected to decisions

Marsh Warden can begin with quiet observation, move to a moment of risk while a tool is deployed, and end with relief when the crossing becomes safe. These moments aren't simply a schedule of music and lighting changes. They follow what the player is doing.

```mermaid
flowchart TD
    A["Observe safely"] --> B["Spot danger"]
    B --> C["Choose approach"]
    C --> D{"Result clear?"}
    D -->|No| B
    D -->|Yes| F["Resolve danger"]
    F --> G["See consequences"]
```

If the result isn't clear, the player needs a way to clarify the state or recover before making another attempt.

A creature might move closer before the lure takes effect. This can create tension if the player knows what to watch for and understands their escape options. If the feedback is delayed or contradictory, the same moment may be frustrating because they cannot tell whether the tool worked.

Test the sequence without an elaborate soundtrack first. If the decisions and consequences are understandable, audio and presentation can support the intended change in pressure. They shouldn't be responsible for convincing players that their decision mattered when the game state says otherwise.

Vary the timing of later encounters. A familiar grazer might be a quick job, while a new combination of terrain and creature behavior requires more observation. The game doesn't need to reproduce the same emotional pattern at every crossing.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design#Choose an emotional moment without prescribing a reaction\|the emotional objective example]].

## Pace opportunities when the player decides when to move

A player approaches a ruined gate and hears an approaching patrol. They might spend two seconds crossing, wait behind cover or explore a nearby room before moving. A fixed sequence of dramatic cues that assumes they cross immediately can get out of sync with their actions.

```mermaid
flowchart TD
    A["Hear patrol"] --> B["Observe or wait"]
    B --> C["Commit to crossing"]
    C --> D["Reach safety or encounter threat"]
    D --> E["Recovery opportunity"]
```

Instead of timing every cue from the moment the player enters the area, decide which ones follow actual changes in the situation. The patrol may continue according to its simulation, but a relief cue can depend on reaching a protected space. If the player retreats, the encounter should still make sense.

Test a fast crossing, a long wait and a retreat. Check whether warnings remain useful, whether the player can read a change in threat and whether the recovery opportunity occurs at the appropriate moment. This doesn't require every sound to be reactive. It requires the presentation to remain consistent with what the player is experiencing.


## Separate a scheduled transition from a recovery opportunity

A fictional encounter ends when the player secures a door. The next threat is scheduled to arrive 20 seconds later. The team wants the interval to give players time to understand what happened and prepare.

Compare three players who need 8, 20 and 32 seconds to inspect their equipment and choose a route. They have 12, 0 and -12 seconds of preparation margin respectively under the fixed schedule. These are hypothetical task durations, not measurements of emotional recovery.

| Timing policy | Consequence |
|---|---|
| Fixed 20-second interval | Predictable schedule, but preparation may be interrupted |
| Next threat begins at a deliberate exit | Player controls when the next encounter begins |
| Threat begins after preparation or a 35-second limit | Preparation has a bounded opportunity, but the limit still matters |

Choose the policy according to the intended activity. If preparation under time pressure is the challenge, interruption may be desirable. If the interval is supposed to support reflection, a rigid schedule may undermine it.

Test players who finish quickly, take their time or ignore preparation entirely. Observe whether the transition follows an understandable rule and ask whether the interval served a purpose. Do not infer relief from the amount of time spent in the room.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Sustaining Emotional Peaks|sustaining emotional peaks]] to review the significance of the following encounter and [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity|spatial pacing]] to implement the transition.

## Further reading

- Cole, Tom, Paul Cairns and Marco Gillies. [*Emotional and Functional Challenge in Core and Avant-garde Games*](https://research.uca.ac.uk/4117/). CHI PLAY, 2015.
- Mekler, Elisa D., Stefan Rank, Sharon T. Steinemann, Max Valentin Birk and Ioanna Iacovides. [*Designing for Emotional Complexity in Games: The Interplay of Positive and Negative Affect*](https://doi.org/10.1145/2968120.2968126). CHI PLAY workshop paper, 2016.
