---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/wayfinding-and-environmental-communication/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes about helping players understand and navigate a space.

A player walks past the door you spent two weeks building, follows a brightly lit corridor and ends up in a storage room with nothing useful inside. Your first instinct might be to add a waypoint to the door. Before doing that, look at what the level is already telling them. When the missed information is required to solve a puzzle, [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|clue design]] helps distinguish finding it from interpreting it. If the map changes between runs, [[Game Design/Procedural Content Design/Procedural Level and World Design\|procedural level design]] considers which navigation cues and relationships must remain readable. See [[Game Design/Game UX UI and Accessibility Design/Diegetic and Non-Diegetic Interfaces\|diegetic and non-diegetic interfaces]] for ways information can exist within or outside the fictional world.

Wayfinding is the process of determining where you are, where you want to go and how to get there. Navigation is the actual movement through the space. A player can know where they want to go without knowing how to reach it.

## Give the player a spatial vocabulary

Kevin Lynch studied how people organize their impressions of cities in *The Image of the City* (1960). His categories offer a useful starting point for thinking about game spaces, although a game level isn't a city and these aren't rules for every level.

| Element | Application to a game |
|---|---|
| Paths | Recognizable routes such as streets, tunnels or walkways |
| Edges | Boundaries that separate or connect areas, such as cliffs or canal walls |
| Districts | Areas with a distinct identity, such as a maintenance wing |
| Nodes | Places where journeys meet or change direction, such as a junction |
| Landmarks | Recognizable reference points, such as a tall antenna visible from several locations |

A landmark can help orient a player without being their destination. A tall tower visible from every angle might tell them which side of the district they're on. Two identical towers can create ambiguity unless the surrounding context distinguishes them.

## Communicate before the decision

Place information where the player makes a choice, not thirty meters after it. At a fork, the player might see an objective through a window, hear machinery from one direction or recognize a route from an earlier visit. [[Game Design/Combat Design/Telegraphing and Combat Readability\|Combat readability]] applies similar information principles under the pressure of several threats.

| Cue | Possible use | Potential failure |
|---|---|---|
| Geometry | A wide opening suggests a traversable route | A decorative opening looks usable |
| Light | Draw attention to an important area | Brightness points to something irrelevant |
| Sound | Suggest machinery, danger or an activity nearby | Direction is unclear or audio is disabled |
| Signage | Identify a destination or function | Text is unreadable or inconsistent |
| Motion | Help an active object stand out | Multiple moving objects compete for attention |

An affordance is an action that is possible in a particular relationship between player and environment. A signifier communicates that possibility. A handle can suggest a door opens, but the rules decide whether the player can actually open it. See [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|player actions]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]].

Avoid using color as the only distinction for important routes or hazards. Shape, icon, text, contrast, sound and layout can support one another. Test with supported accessibility settings and different camera positions.

## Guidance and exploration

Not every level should lead the player directly to the goal. Finding a route can be the point of a puzzle or an exploration game. The difference is whether the player has useful information to reason with.

A player who searches for a hidden path because they noticed a draft or a partially obstructed passage is engaged in a different problem from a player circling a room because a visible door inexplicably doesn't open.

Use a map, objective marker or hint system when it serves the game. There's no special merit in making people navigate without assistance. Make optional assistance meaningful and test whether its location, orientation and update timing match the actual world state.

## Exercise: find the junction

Build a junction with three exits. Choose a destination and give a player only the information they'd normally have. Watch where they stop, turn the camera or change direction. Ask what they thought was reachable after they play. Change one cue or sightline, then test with somebody who hasn't seen the first version.

## Show the cost before the player commits

In the original Signal Crossing paper exercise, a player can see all the connections in the diagram. That isn't what the player sees in a level. In [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], they start with one charge and need two to restore the relay. If the Workshop is hidden behind an unmarked door, the shortest valid route may be obvious to the designer and invisible to the player.

Make a rough blockout with a readable Fork, the Workshop branch and a visible goal. Show the recharge affordance before the player has to guess whether it exists. The relay itself can explain the missing resource without telling the player which exact route to take.

Test two versions with the same topology and resource rules. One may make the Workshop visible from the junction, while another uses a sign and an environmental cue. Observe the initial route, whether the player recognized recharge as an option and how they recover from a rejected request.

Level design owns spatial communication. Art helps establish a consistent visual language, UX defines the information the player needs at each moment, and systems design preserves the cost and rule. Don't lower the restore cost just because the first blockout hid the solution. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication#Communicate an attempt separately from success\|the feedback states]] and [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Variant: give the shortcut a resource cost\|the separate shortcut variant]].

## Test what a cue actually tells the player

In the Signal Crossing production variant, a visible relay can tell the player where they need to go. It doesn't necessarily tell them where to get the charge they need. A sign pointing to the Workshop may identify a route but still leave the recharge function unclear.

Separate three observations during a first-time test. Can the player identify the goal? Do they recognize the Workshop as a source of charge? Can they work out a route from where they are? If they reach the relay with one charge, note whether the rejection directs their investigation toward the missing resource.

Then test a return approach. A sign visible only to players coming from Entry won't necessarily help a player returning from Relay. Keep the physical routes and movement rules unchanged while comparing the placement of cues. Record what is visible from the actual camera, not the view from the editor.

See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|Testing Player Understanding]] for recording predictions and [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue design]] for evidence that must support a specific inference.

## Inspect the junction before changing the rules

- [ ] From each supported approach, identify what the player can see before choosing.
- [ ] Check that required routes and optional destinations have distinguishable cues.
- [ ] Observe a wrong turn and the information available for recovery.
- [ ] Repeat after changing lighting, camera height or other supported presentation settings.
- [ ] Separate a missed cue from a misunderstood cost or inaccessible route.

The [wayfinding chapter of The Level Design Book](https://book.leveldesignbook.com/process/blockout/wayfinding) discusses navigation cues and landmarks. Apply those techniques to the player's actual approach rather than judging a junction only from an overhead layout.


## Check whether the cue arrives before a commitment boundary

An environment contains a junction leading to a sheltered path and an exposed crossing. A sign near the crossing explains the hazard, but the player cannot read it until they have entered the threatened area. The information is accurate yet arrives too late to support the intended choice.

Distinguish three positions: the first place the cue becomes visible, the place where its meaning can reasonably be understood and the point where changing direction becomes costly or impossible.

```mermaid
flowchart TD
    A["Approach"] --> B["Cue becomes visible"]
    B --> C["Player can interpret cue"]
    C --> D["Route commitment"]
    D --> E["Consequence"]
```

The diagram shows the desired order for an informed choice. A deliberately surprising encounter may use a different order.

Suppose a player moves at a constant 4 m/s and a sign becomes readable three meters before the commitment boundary. The ideal travel time between those points is 0.75 seconds. Moving the readable position to eight meters away increases that time to two seconds. This is available travel time, not a universal estimate of how long players need to understand a sign.

Test the approach at different supported speeds, camera angles and from the return direction. If players can stop safely, the available interpretation time may not be limited to the moving interval.

Do not assume that a cue seen in the editor viewport is visible in the playable camera. Record when participants appear to notice it, what they believe it means and whether they can still act on it.

See [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition|camera framing]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|player observation]].

## Test whether the guidance reflects the current route state

A station has a main corridor and a service passage. Initially both reach the relay. A gate later closes the main corridor, leaving the service passage as the only legal approach. A static sign that correctly identified the main corridor still identifies its destination, but it no longer establishes a usable route.

| World state | Main corridor cue | Service passage cue |
|---|---|---|
| Both routes open | Destination and normal access | Alternate approach |
| Main gate closed | Destination plus visible restriction | Available alternate approach |
| Main gate reopened | Normal access restored | Alternate approach |

The sign doesn't necessarily need to change if the gate's restriction is readable before commitment. A navigation aid that explicitly promises a legal path, however, needs to account for the gate. If a map retains an explored connection, distinguish that memory from current route availability.

Test the gate closing while the player approaches, reopening while they are elsewhere and loading a checkpoint with the gate closed. Check the actual navigation aid and the environmental cues separately. If the player follows outdated guidance, determine whether the route state, information update or spatial placement is responsible.

See [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|environmental persistence]] and [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|critical paths]] for the corresponding state and recovery requirements.

## Further reading

- Kevin Lynch, [*The Image of the City*](https://mitpress.mit.edu/9780262620017/the-image-of-the-city/) (1960), chapter III.
- Don Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/donald-a-norman/the-design-of-everyday-things/9780465050659/), revised edition (2013).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [wayfinding chapter](https://book.leveldesignbook.com/process/blockout/wayfinding).

[[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|Camera framing]] affects how early a player can see a cue, while [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|traversal affordances]] connects environmental signifiers to actual movement permissions.

Use [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|large-scale navigation]] to link local cues to the wider world.

## Test whether a landmark distinguishes the return route

A landmark that works on the outward journey may not work when approaching from the opposite direction. A tall tower can establish general orientation without identifying which of two nearby doors leads back to safety.

Build a junction with two entrances and a single distant landmark. Ask players to visit a room and return without a waypoint. At each approach, record whether the landmark is visible, whether the exit is identifiable and whether players can choose before committing to a corridor.

Try a local signifier that differs by destination, such as a broken arch on the return route, while retaining the distant tower. The local feature identifies the connection; the tower establishes orientation. Neither needs to become a universal visual language unless the wider game teaches it consistently.

Test the fixture with the actual camera, including return approaches and occlusion from doors or nearby characters. An overhead screenshot can make a route look obvious even when its entrance is invisible during play.

See [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation|landmarks]] and [[Game Design/Level and Encounter Design/Greyboxing and Blockouts|blockout comparisons]].
