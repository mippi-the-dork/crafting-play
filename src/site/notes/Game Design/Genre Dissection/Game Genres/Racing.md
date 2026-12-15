---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/racing/","dg-note-properties":{}}
---

# Racing

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Racing games place movement, route choice and timing at the center of competition or performance. A race can be against opponents, a clock or the player's own previous attempt. Simulation, arcade handling, combat and vehicle customization are different ways to build on that structure.

A good handling model gives the player enough control to learn from mistakes. Tune steering response, acceleration, braking, traction, recovery and camera together. Decide which inputs should demand precision, how much the game should assist and what happens when the player loses control. Speed isn't a substitute for interesting corners. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/Mario Kart - Game Theory\|Mario Kart case study]] examines a different problem: how the positions and items of other racers change the value of your next action.

### Prototype a lap

| Variable | What to test |
|---|---|
| Handling | Can players predict how the vehicle responds to input? |
| Track | Do different corners reward different decisions? |
| Recovery | How much time is lost after a mistake? |
| Opponents | Can players understand the opportunities to pass? |
| Assists | Do different input and skill levels have workable options? |

Build a short track with a straight, a tight corner and a sweeping corner. Compare braking, entry angle and recovery across two vehicles before building more tracks. Test wheel, controller or keyboard inputs where supported. See [[Game Design/Genre Dissection/Game Genres/Simulation#Vehicle Simulation\|Vehicle Simulation]], [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]].

**Games and related examples to study**

**Mario Kart 8 Deluxe (2017)**: Mario Kart 8 Deluxe combines drifting, boost opportunities, items and track variation.

**Ridge Racer Type 4 (1998)**: Ridge Racer Type 4 centers fast cornering and drift-oriented handling within an arcade racing structure.

**Gran Turismo 4 (2004)**: Gran Turismo 4 emphasizes vehicle differences, licenses, track familiarity and handling calibration.

## Make two corners reward different driving decisions

Create a short time trial with a straight, a tight hairpin and a wide bend. Both corners lead onto a straight of equal length. Give the player one vehicle and a reset that returns them to the same starting point.

| Segment | Intended choice |
|---|---|
| Approach | Choose when to brake |
| Hairpin | Trade entry speed for a controlled exit |
| Wide bend | Maintain speed while managing the line |
| Next lap | Compare sector times and try a different approach |

Record entry speed, steering input, brake input, exit speed and time through each sector. The fastest lap may contain the slowest corner entry because early braking allowed a faster exit. Test which behavior your actual handling model rewards instead of prescribing a single correct driving style.

If holding full throttle is fastest around both corners while bouncing against walls, examine the collision penalty and the relationship between speed and steering. Do not automatically add a penalty. If vehicle contact is part of the intended arcade play, it may be valid. If the intended experience is precision driving, the rule is undermining that goal.

Try changing one variable, such as lateral grip, with everything else fixed. Check whether the two corners respond differently, and whether the camera reads changes at the new speeds. If both turn into the same decision, the track or the handling needs more contrast.

Read [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|vehicle handling and game feel]] and [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|the traversal practice exercise]]. Compare [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]] for fidelity decisions.

## Read split times instead of only lap times

For the short test track above, imagine two runs with the same total lap time. The following timings are hypothetical.

| Segment | Run A (s) | Run B (s) |
|---|---:|---:|
| Approach | 5 | 5 |
| Hairpin and exit | 6 | 8 |
| Sweeping corner and exit | 9 | 7 |
| Total | 20 | 20 |

```mermaid
xychart-beta
    x-axis ["A hairpin", "B hairpin", "A sweep", "B sweep"]
    y-axis "Seconds" 0 --> 10
    bar [6, 8, 9, 7]
```

The chart shows the two corners in isolation. A total time of 20 seconds conceals two different driving performances. The next question is why Run A handles the hairpin better but loses time through the sweeping corner. Inspect speed at entry and exit, braking input and corrections before deciding which handling parameter to tune.

> [!TIP] Compare the exit, not just the corner
> A faster entry can leave the vehicle poorly positioned for the next straight. End each measured segment far enough after the corner to capture the consequence of the exit.

# Simulative Racing

Simulative racing attempts to represent selected aspects of real vehicle performance and race operation. No simulation reproduces every variable. The desired fidelity depends on whether the audience is learning driving technique, motorsport strategy or simply enjoying a believable vehicle.

Coordinate physics, audio and input feedback. Tire grip, weight transfer and loss of traction need cues players can act on, whether or not they have a wheel. Calibrate against the intended reference conditions and test different setups. Offer driving aids and readable explanations rather than treating a difficult interface as realism.

**Games and related examples to study**

**iRacing (2008 launch)**: Organized online racing and vehicle behavior support a study of race procedure, competition and driver consistency. The [official race-entry guide](https://support.iracing.com/support/solutions/articles/31000133590) and [iRating explanation](https://support.iracing.com/support/solutions/articles/31000133523) document service-level participation and skill matching; these are living documents, not records of the 2008 launch build.

**Assetto Corsa Competizione (2019)**: Assetto Corsa Competizione focuses on GT racing, vehicle setup and changing track conditions.

**Automobilista 2 (2020)**: Automobilista 2 offers varied vehicles and circuits. Study how changing vehicle type affects the same cornering decisions.

# Arcade Racing

Arcade racers prioritize accessible, expressive driving over detailed replication of vehicle mechanics. Simplified drift behavior, boosts, spectacular obstacles or forgiving collision can create a distinct handling fantasy.

Define a small set of maneuvers players can understand and intentionally execute. Avoid hidden input rules that create inconsistent results. Test how often a collision ends a competitive opportunity and whether shortcuts create meaningful risk. A simple control scheme can still support a demanding skill ceiling.

**Games and related examples to study**

**Out Run (1986)**: Branching roads, traffic and time pressure create choices without a simulation-heavy model.

**Split/Second (2010)**: Event-triggered destruction connects track awareness and attack timing.

**Forza Horizon 5 (2021)**: Open-world driving, varied events and adjustable assists blend accessible play with more detailed vehicle modeling.

# Kart Racing

Kart racers often combine approachable driving, compact tracks, boosts and items. Racing skill and interactions with opponents both influence outcomes.

Tune handling before items. A race must provide interesting route and timing decisions even without a pickup. Define how items affect players at different positions and make incoming threats readable. Test whether a defensive response is available without making items irrelevant. For local multiplayer, review split-screen readability and differing skill levels.

**Games and related examples to study**

**Super Mario Kart (1992)**: Super Mario Kart uses drift, items and compact circuits to combine driving and positional interaction.

**Crash Team Racing (1999)**: Timed boost techniques reward repeated practice while items influence race position.

**Mario Kart World (2025)**: Connected routes and varied racing formats offer a good comparison with traditional separate circuit tracks.

# Motocross

Motocross racing emphasizes motorcycles on uneven terrain, jumps and changing traction. Managing speed before a jump and maintaining balance can matter as much as ordinary cornering.

Make landing outcomes predictable enough to learn. Tune bike orientation, acceleration, braking and contact with terrain together. A jump should communicate the takeoff opportunity and potential landing area. Test overlapping racers, obstacles and camera movement at speed.

**Games and related examples to study**

**Excitebike (1984)**: Lane choice, jumps and engine heat make a simple input scheme produce meaningful timing choices.

**Motocross Madness (1998)**: Varied terrain and jumps illustrate spatial challenges in 3D motorcycle racing.

**MX vs. ATV Reflex (2009)**: Player control of rider movement and vehicle handling adds decisions about balance and terrain.

# Formula 1 Racing

Formula 1 games model or reinterpret single-seater professional racing. Tire behavior, qualifying, race strategy, pit stops and rules may matter alongside speed.

Decide which team and race management decisions the player controls. A tire strategy only matters if wear, grip and pit loss create different outcomes. Show enough information for informed decisions without flooding the driver during demanding corners. Use a specific season's rules when designing a licensed simulation.

**Games and related examples to study**

**Grand Prix 2 (1996)**: A historical study of race simulation, car setups and driving aids.

**F1 2020 (2020)**: Driving and team management in My Team connect on-track performance with development.

**F1 23 (2023)**: Race formats, driving assists and story presentation provide different entry points to the same motorsport setting.

# Off-road Racing

Off-road racing uses terrain variation, slopes, loose surfaces and obstacles to change vehicle behavior. Some adjacent games focus on vehicle recovery and hauling rather than racing.

Make surfaces read differently and behave consistently. A muddy patch should communicate expected traction before the player commits to it. Test vehicle mass, clearance and recovery on alternate routes rather than tuning only a flat road. Avoid making one route permanently optimal across all vehicle types unless intended.

**Games and related examples to study**

**MotorStorm (2006)**: Different vehicle classes make route selection meaningful on muddy and uneven courses.

**MudRunner (2017, related to Spintires and SnowRunner)**: An off-road driving simulation rather than a conventional racer. Study traction, winching, load and route planning.

**Dirt 5 (2020)**: Surface variation, weather and arcade-oriented races offer a contrast to detailed terrain simulation.

# Street Racing

Street racing adapts urban roads, junctions, traffic and recognizable landmarks into competition. Many games combine events with customization, exploration or fictional police pursuits.

Design race lines that make sense at speed. Street furniture and traffic need readable silhouettes and enough warning to react. Distinguish event restrictions from ordinary free driving. If pursuit and racing overlap, test whether the additional threats create decisions or simply interrupt the race.

**Games and related examples to study**

**Need for Speed: Underground 2 (2004)**: Need for Speed: Underground 2 connects street events, vehicle customization and city exploration.

**Midnight Club 3: DUB Edition (2005)**: Midnight Club 3: DUB Edition uses urban routes, shortcuts and vehicle variety.

**Burnout Paradise (2008)**: Burnout Paradise makes an open road network and intersection choices part of event navigation.

# Rally Racing

Rally racing often involves timed runs through stages rather than a group of cars fighting for position on a circuit. Surface conditions, notes from a co-driver and managing mistakes are important design variables.

Match the timing of route warnings to vehicle speed and expected reaction time. Pace notes need to be understandable and consistent. A difficult corner is useful when the player can anticipate it and choose an entry speed. Test damage and recovery against the intended stage length and ensure assist settings are explained.

**Games and related examples to study**

**DiRT Rally 2.0 (2019)**: DiRT Rally 2.0 uses stage times, surface changes and damage across repeated rally runs.

**EA Sports WRC (2023)**: Longer stages and different vehicles support a comparison of preparation and consistency over a route.

**Richard Burns Rally (2004)**: Richard Burns Rally emphasizes detailed handling and the consequences of mistakes on rally stages.

# Drag Racing

Drag racing compresses competition into acceleration, gear changes, launch timing and setup along a short course. The decisions before the race may matter as much as those during it.

Make a clear distinction between vehicle capability and execution. Players should understand whether a failed run came from poor timing, traction, configuration or an opponent's stronger setup. When progression affects power, test whether the same action remains meaningful for different vehicles.

**Games and related examples to study**

**NHRA Drag Racing (1998)**: Study the presentation of drag racing procedure, launch and vehicle preparation.

**Need for Speed: Underground (2003)**: Its drag mode adapts shifting and avoidance to an arcade street racing format.

**CSR Racing (2012)**: Simplified launch and shifting combine with vehicle progression. Consider which decisions actually affect an individual race.

# Watercraft Racing

Watercraft racing makes waves, momentum and water contact part of route and vehicle control. The driving surface can change during the race.

Teach players how watercraft respond to turning, jumping and landing. A wave that changes trajectory should be visible or otherwise communicated. Test obstacle avoidance and camera orientation across uneven contact conditions. Tune recovery so loss of control does not necessarily end the run.

**Games and related examples to study**

**Wave Race 64 (1996)**: Wave Race 64 uses waves, buoy routes and watercraft handling.

**Hydro Thunder Hurricane (2010)**: Hydro Thunder Hurricane combines high-speed water routes, boosts and dynamic obstacles.

**Riptide GP: Renegade (2016)**: Riptide GP: Renegade connects watercraft racing with stunts, upgrades and varied courses.

# Aerospace Racing

Aerospace racing is a descriptive category that includes futuristic hovercraft, flying vehicles and antigravity racers. They do not all model aircraft or orbital flight. Removing ordinary road traction changes the movement problem.

Decide whether movement remains constrained to a track or allows flight through 3D space. Tune acceleration, banking, lateral movement and speed perception. At high speeds, cues need enough advance visibility. Test collision recovery, motion discomfort and whether braking or route planning still matters.

**Games and related examples to study**

**F-Zero (1990)**: Hovercraft, high speeds and track hazards make racing about control and route precision.

**Extreme-G (1997)**: Futuristic motorcycles, speed and weapons provide a comparison with ordinary vehicle racing rather than aerospace simulation.

**Redout (2016)**: Antigravity motion and track geometry create handling and visual anticipation challenges.

[[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|Acceleration, braking and momentum]] and [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|camera framing]] are useful when studying vehicle control and advance visibility.


## Evaluate a corner through its exit, not just its apex

A fictional test track has a tight corner followed by a straight. Two driving approaches trade time in the corner against speed on exit. Assume the following measured times are hypothetical prototype data, with identical start and end markers.

| Approach | Corner segment | Following straight | Combined time |
|---|---:|---:|---:|
| Late braking | 3.0 s | 6.2 s | 9.2 s |
| Earlier braking | 3.5 s | 5.3 s | 8.8 s |

The first approach is faster through the corner by half a second, but the second gains nine tenths on the straight. Across the combined segment, the second is faster by four tenths. A timing gate placed immediately after the apex could encourage an approach that loses time over the complete sequence.

Use equivalent vehicles, starting speeds, track conditions and assist settings when comparing approaches. Record speed at the exit and the driver's explanation of their intended line. Check repeated attempts rather than interpreting a single mistake as evidence that a handling model is poor.

If the following segment is another tight corner instead of a straight, repeat the comparison. The preferred approach can change with the geometry ahead. This is why a track needs decisions that relate to neighboring segments rather than a collection of isolated obstacles.

Use [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum|acceleration and momentum]] to investigate handling and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework|player fantasy]] to decide how much driving precision the experience should demand.
