---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/music-rhythm/","dg-note-properties":{}}
---

# Music - Rhythm

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Music and rhythm games use musical timing, performance, sound or creation as part of interaction. A beat is a recurring pulse. A rhythm is a pattern of events in time, and a note chart is a sequence of cues that maps those events to actions.

Decide whether the player is performing a known sequence, improvising within rules or creating music. Each requires different feedback. A difficult chart should challenge timing or reading rather than hide its cues. When audio and visuals are out of sync, investigate output latency, input delay and chart timing with engineering. The distinction between acknowledging an input and communicating its result is covered in [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|the action feedback guide]]. It matters when the player tapped on time but the score arrives late.

### Prototype the timing contract

| Variable | What to test |
|---|---|
| Timing cues | Can players predict the next action? |
| Hit window | Does the accepted timing match intended difficulty? |
| Calibration | Can users compensate for their setup's latency? |
| Feedback | Does a miss identify an early, late or incorrect action? |
| Accessibility | Are alternate cues, inputs and practice options available? |

Chart a short musical phrase at multiple difficulty levels. Test the same chart on different audio devices and inputs. Avoid requiring color or hearing alone where alternatives can preserve the intended challenge. Microsoft's Xbox Accessibility Guidelines 103 and 107 are useful references for cue redundancy and input alternatives. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]].

**Games and related examples to study**

**Dance Dance Revolution (1998)**: Directional steps timed to a chart turn bodily movement into musical performance.

**Guitar Hero II (2006)**: Fret buttons, strumming and sustained notes adapt guitar performance into a readable chart.

**Beat Saber (2018)**: Directional cuts, obstacle avoidance and musical cues connect timing with motion and spatial perception.

## Separate a timing problem from a reading problem

Create an original eight-beat pattern at 120 beats per minute. Each beat is 500 milliseconds apart. The player taps on beats one, three, four and seven. A test hit window accepts inputs within 80 milliseconds on either side of each target. These are illustrative test settings, not general difficulty recommendations.

| Loop | Activity |
|---|---|
| Beat | Anticipate the cue, tap, perceive confirmation |
| Phrase | Read a pattern, perform it, adjust timing |
| Track | Combine learned phrases and evaluate the performance |

Start with the beat audible and a clear visual pulse. Then compare an audio-only cue, where appropriate, with a version that includes advance visual information. Offer accessible alternatives rather than assuming one sensory channel suits everyone.

Log the signed timing difference between judged input and target. If valid attempts repeatedly land about 60 milliseconds late, investigate whether display or audio latency explains the offset. A mixture of early and late errors around a particular syncopation suggests a different question about reading or anticipation. Neither pattern alone proves the cause.

Replay the same chart with calibration or a corrected device configuration, without changing the rhythm. If errors remain clustered at one transition, adjust cue lead time or practice that phrase. Widening every window might hide both a technical problem and an interesting musical challenge.

Use [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|the game feel practice exercise]] for input acknowledgement and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|feedback and state communication]] for the cues. Compare [[Game Design/Genre Dissection/Game Genres/Action\|Action]] when timing is only one part of a spatial decision.

## Distinguish a timing bias from inconsistent timing

For a short calibration test, record the signed timing error $e_i$ for each accepted or missed input that can be matched to a target. Positive values mean input was judged late.

$$
e_i=t_{input,i}-t_{target,i}
$$

The mean signed error estimates bias in this sample. The spread of the errors tells you how consistent the inputs are.

| Attempt | A error (ms) | B error (ms) |
|---|---:|---:|
| 1 | 55 | -55 |
| 2 | 60 | 50 |
| 3 | 65 | -65 |
| 4 | 60 | 70 |

Both sets are fictional. A averages 60 ms late, while B averages zero. B nevertheless varies substantially from attempt to attempt.

```mermaid
xychart-beta
    x-axis "Attempt" [1, 2, 3, 4]
    y-axis "Signed error (ms)" -80 --> 80
    line [55, 60, 65, 60]
    line [-55, 50, -65, 70]
```

A is the nearly flat line. B is the alternating line. A stable offset may be useful to investigate for calibration, but doesn't prove device latency is the cause. B suggests that merely shifting the timing window may not solve the problem. Check the cue, input device, timing reference and repeatability with engineering.

For an actual test, use more than four inputs and record misses as well as hits. Don't derive calibration only from the successful notes, since that hides errors outside the acceptance window.

# Dance

Dance games translate choreographed steps, poses or body movements into control. Some judge directional contact, while others estimate body motion from cameras or tracked controllers.

Define what movement the system detects and what it cannot observe. Give feedback on the actual detected input rather than pretending to evaluate the whole performance. Test calibration, available space, seated or alternative inputs and recovery from tracking loss. Keep score feedback encouraging without making physical ability a moral judgement.

**Games and related examples to study**

**Dance Dance Revolution (1998)**: Dance Dance Revolution uses timed step directions and pads.

**Just Dance (2009)**: Choreography and motion-based scoring favor following a performer over reading conventional note lanes.

**Dance Central (2010)**: Camera-based tracking and practice features illustrate a different movement interface.

# Music

Music games use music as a central activity or form of expression. A game can reward rhythm accuracy, performance, listening or musical invention, and need not use the same feedback for all of them.

Choose the relationship between input and sound. If players create a note, hearing it immediately may matter more than playing a pre-authored track. When a chart is authored to music, the arrangement should communicate which musical events the game expects players to follow. Budget licensing, recording and localization where applicable.

**Games and related examples to study**

**Dance Dance Revolution (1998) _(DDR)_**: Dance Dance Revolution connects stepping to charted musical events.

**Guitar Hero II (2006)**: Guitar Hero II maps music to simplified fret and strum inputs.

**Beat Saber (2018)**: Beat Saber connects music to spatially directed motion, creating a different form of performance.

# Beat-matching

Beat-matching games ask players to synchronize actions with musical events. Some use strict note judgments, while others give players freedom to align with a beat.

A note can arrive too early, too late or with the wrong input. Track those outcomes separately in testing. Define how timing windows change by difficulty and whether extra actions count as errors. Provide calibration and practice segments. Avoid making visual travel speed the only way to change difficulty.

**Games and related examples to study**

**Beatmania (1997)**: Key and turntable-style inputs represent distinct musical parts.

**Gitaroo Man (2001)**: Directional tracking and rhythm commands combine musical performance with authored encounters.

**Beat Saber (2018)**: Beat Saber uses approaching blocks and music to communicate where and when to move.

# Rhythm-based Combat

Rhythm combat ties attack, movement or defense to a musical timing structure. Combat needs both an understandable threat state and rhythmic cues, and the two can compete.

Decide which actions are restricted to a beat and which work outside it. A player must be able to distinguish missing a beat from selecting the wrong combat response. Enemies should telegraph attacks within the timing system, and damage feedback should not obscure the next beat. Test fast and irregular patterns. Compare [[Game Design/Genre Dissection/Game Genres/Fighting\|Fighting]] and [[Game Design/Genre Dissection/Game Genres/Shooter\|Shooter]].

**Games and related examples to study**

**Hi-Fi Rush (2023)**: Combat and world animation follow the musical pulse while timing rewards encourage rhythmic attacks.

**Metal: Hellsinger (2022)**: Shooting on beat interacts with score and musical intensity.

**Crypt of the NecroDancer (2015)**: Movement and enemy patterns follow beat-based turns, combining spatial tactics with rhythm.

# Instrument Simulation

Instrument simulations adapt playing an instrument through a specialized controller, standard inputs or audio analysis. Some reproduce a performance fantasy, while others aim to teach instrument skills.

Be clear about what the interaction represents. A plastic guitar button is not identical to pressing a real fret, and the ability to play a chart is not proof of musicianship. Real instrument detection requires feedback about note recognition, timing and tuning. Make practice and calibration separable from scoring.

**Games and related examples to study**

**Guitar Hero II (2006)**: Guitar Hero II uses a simplified guitar-shaped controller.

**Rock Band 3 (2010)**: Multiple instrument roles and Pro modes provide a comparison of simplified versus more detailed performance inputs.

**Rocksmith 2014 (2013)**: Real guitar input and practice tools provide a learning-oriented contrast to plastic-controller games.

# Karaoke Games

Karaoke games involve singing along to music, often with lyrics and pitch or timing feedback. Some are social performances, while others focus on measurable input accuracy.

Design for readable lyrics, timing cues and microphone calibration. Pitch detection doesn't measure every aspect of singing, and players may sing in a different octave or range. Consider duet handling and alternate difficulty settings. Social modes should allow players to participate without forcing public scoring or recording.

**Games and related examples to study**

**SingStar (2004)**: Microphone input and pitch cues connect singing to score and social play.

**Karaoke Joysound (2008 / 2011 releases)**: Song selection, lyrics and karaoke presentation offer a contrast between singing experiences and score-focused games.

**Let's Sing 2024 (2023)**: Different song and multiplayer formats support a comparison of individual and shared performances.

# DJ Simulation

DJ games adapt mixing, crossfading, arrangement, scratching or performance into game interactions. A rhythm chart and a creative mixing system are different approaches.

Define what the player controls directly and where the game automatically maintains synchronization. If a transition is corrected automatically, make that behavior recognizable. Experimentation should produce audible differences without punishing exploration. Budget music assets, rights and transitions around the format.

**Games and related examples to study**

**Beatmania (1997)**: Beatmania uses turntable-style controls and charted actions.

**DJ Hero (2009)**: Crossfader, buttons and scratching inputs adapt performance into rhythm challenges.

**Fuser (2020)**: Combining musical stems supports creative mixes and performance goals, relying on automated musical alignment.

# Music Creation

Music creation games give players tools to produce sounds, arrangements or compositions. Some provide playful constraints rather than full professional editing.

Design for immediate, useful feedback. A player should hear what changed when placing a note or swapping a loop. Undo, playback, editing and saving let players iterate. Consider sharing permissions and asset licensing if user creations can be distributed. Musical constraints can help beginners explore without implying that every possible composition must follow them.

**Games and related examples to study**

**Mario Paint (1992, Music Composer mode)**: Graphical note placement and instrument symbols make composition approachable.

**KORG DS-10 (2008)**: A synthesizer and sequencer on handheld hardware offer a more tool-oriented example.

**Incredibox (original web launch 2009, later versions)**: Combining vocal loops and characters supports playful arrangement with synchronized sound.

# Gesture-based Rhythm Games

Gesture-based rhythm games use touches, swipes, controller motion or tracked body gestures as time-sensitive input. The shape and direction of movement can be part of the intended challenge.

Define the measurable gesture and acceptable variation in its performance. Test where gestures overlap, where sensors lose tracking and where players may be unable to reach targets comfortably. Make both timing and directional errors understandable. Keep visual effects below the density at which the next cue becomes invisible.

**Games and related examples to study**

**Elite Beat Agents (2006)**: Touch targets, traces and timing rings adapt musical cues to stylus actions.

**Beat Saber (2018)**: Beat Saber uses directional cuts and tracked motion. Its [official beatmap terminology](https://beatsaber.com/documentation/terminology/index.html) documents directional blocks, map types and song offsets. Use it to distinguish chart structure from device tracking and scoring.

**Lanota (2016)**: Notes around a changing circular field make spatial reading and gesture timing central.

# Story-driven Rhythm Games

Story-driven rhythm games use music or rhythm challenges to carry or interrupt an authored narrative. The story can affect the music, and musical performance can change the pace of the story.

Plan the relationship between story beats and playable tracks. If a narrative scene delays retrying a difficult chart, provide a reasonable skip or checkpoint. Musical themes can identify characters or locations without making the plot depend on musical knowledge. Test whether pacing works for both first attempts and repeated play.

**Games and related examples to study**

**Hi-Fi Rush (2023)**: Hi-Fi Rush integrates character story, musical environments and rhythm-based combat.

**Neon White (2022)**: An adjacent action-platformer whose music, story and speedrun pacing are worth comparing. It is not a beat-timed rhythm game.

**No Straight Roads (2020)**: Music-themed characters and combat encounters connect an authored story with musical attacks and presentation.


## Separate rhythmic difficulty from simultaneous input demand

A fictional rhythm prototype runs at 120 beats per minute. The beat interval is 0.5 seconds. One chart places a single action on every beat; another places two simultaneous actions on every beat. A third places individual actions on the beat and halfway between beats.

| Chart | Action cues per second | Distinct cue times per second |
|---|---:|---:|
| One action each beat | 2 | 2 |
| Two simultaneous actions each beat | 4 | 2 |
| One action each half beat | 4 | 4 |

The latter two charts have the same action density, but they ask for different kinds of coordination. Simultaneous actions can require additional input combinations, whereas the half-beat chart reduces the time between decisions. Neither is automatically harder for every player.

Use the same sound, cue visibility and timing tolerance to isolate the difference. Record missed cues, incorrect combinations and timing errors separately. Test input devices and accessible alternatives that support the intended challenge without requiring an unnecessary physical gesture.

Choose which kind of complexity belongs in the learning progression. Increasing both cue density and simultaneous input demand at once makes it difficult to identify the cause of a failed attempt.

Use [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback|clear action feedback]] to distinguish accepted input from its judged result and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework|player fantasy]] to decide whether performance, improvisation or expression is the focus.
