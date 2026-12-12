---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/level-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Polished.** Introduction to designing playable spaces. Examples are original unless attributed.

Imagine two identical enemies with the same behavior. Put one at the end of a long corridor and the other just around a corner. The player faces a different problem in each case. The enemies haven't changed. Their relationship to the player and the space has.

Level design is the work of shaping playable spaces and the situations that occur within them. A level might be a platforming room, a competitive map, a dungeon, a board-game tile layout or a district in an open world. Not every game organizes its space into discrete levels.

Establish [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] and representative [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] before authoring spaces that depend on them.

When a space is part of a larger network, start with [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|world topology]] and define the region's purpose before choosing local geometry.

## Begin with purpose

Before drawing rooms, write down what someone should be doing in the space and why. A good brief is specific enough to guide decisions but doesn't dictate every piece of geometry.

| Weak brief | More useful brief |
|---|---|
| Make an exciting factory | The player reads moving machinery, crosses a timed hazard and chooses a sheltered route or a faster exposed route. |
| Make a big arena | Both teams can contest a central objective, retreat and approach from more than one direction. |
| Make a scary corridor | The player anticipates a threat they can't yet see, then gets enough information to choose how to proceed. |

The purpose determines which [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|rules]] matter. If the jump is the star of the level, test its geometry early. If the experience is investigation, test what the player can deduce from the arrangement of clues.

## Space operates at several scales

A ledge changes a single movement decision. A room can establish a situation. A group of rooms can create a sequence of objectives. A region can support several ongoing activities at once. Don't assume all levels need the same structure.

| Scale | Example question |
|---|---|
| Interaction | Can the player reach the switch without fighting their camera? |
| Local space | Can they move between safe positions during an encounter? |
| Sequence | Does one room prepare them for the next? |
| Region | Can they form a mental map and choose where to go? |

A room can work on its own but fail in the sequence. If players always arrive with no healing, the room's challenge may depend on the preceding space rather than its population of enemies.

## Layout is not decoration

A layout gives you the relationship between areas, connections and barriers. An architecturally plausible building may be a poor playing space if every room has only one exit, or if useful cover blocks every view of the objective. A convincing location can also make a challenge more readable. Research real places when it helps you establish the logic of a fictional space.

Level designers often work closely with environment artists. Design owns the intended spatial gameplay and its validation, while art establishes visual quality and helps make the space convincing. Lighting, audio, narrative and engineering influence both. The precise split depends on the team's structure. Agree on decisions together, especially when changing collision or visibility would affect play.

## A level doesn't have to be a corridor

Open worlds, puzzle rooms and competitive arenas ask different questions. An open world may need clear local objectives without prescribing the next destination. A puzzle room may rely on carefully controlled access to information. A competitive arena may favor multiple approach routes whose value changes with player positions and the mode's goals.

Use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|player fantasy]] to identify the role the space supports and [[Game Design/Genre Dissection/Genre Dissection\|genre conventions]] to understand what players are likely to expect. Build around the actual game, not a template simply because it worked elsewhere.

### Build a small comparison before committing to the layout

Suppose a technician must choose whether to cross an exposed room or take a sheltered route. In one layout, a player can see both entrances from a safe junction. In another, the longer route is only visible after entering the exposed room.

Keep movement, hazards, objectives and route costs fixed. Observe where the player first discovers each route, what they know before committing and whether they can reconsider. A change in route preference may come from discovering an alternative, not from preferring its cost.

Define the conditions that must survive art production: reachable entrances, visibility from the approach, collision clearance, and the commitment point. The art team can redesign the room's appearance without changing those conditions. Use [[Game Design/Level and Encounter Design/Greyboxing and Blockouts|greyboxing]] and [[Game Design/Level and Encounter Design/Level Design Practice Exercise|Relay Annex]] to test the layout.

## Exercise: change only the space

Place a target and a movable obstacle in a small playable room. Keep the target, player's speed and available actions unchanged. Test three placements of the obstacle. Which placement makes the player move, which gives them a choice, and which makes the target difficult to see? Describe the effect without attributing an emotion you haven't observed.

## Make room for the intended decision

In Marsh Warden, the player is expected to observe a creature before deciding how to reopen a bridge. A layout that places the creature directly in front of the entrance and forces a reaction on arrival may never allow that kind of play.

| Space | Gameplay job |
|---|---|
| Arrival area | Show signs of a creature without immediately demanding a response |
| Observation ledge | Let the player compare the creature's position with the crossing |
| Bridge approach | Provide valid tool placement positions with different consequences |
| Alternate route | Let the player change the plan if the first approach fails |

Build the four spaces with simple shapes. Check sightlines from player height rather than from the editor camera. The observation position should expose enough of the situation to support a decision without revealing everything about the creature.

Test two layouts. In the first, the ledge exposes the creature and two placement positions. In the second, the approach is a narrow passage with nowhere to observe. Keep character capabilities, AI and tool rules unchanged.

If players act on information in the first layout but rush in the second, that may tell you more about the space than the creature. You could intentionally use the narrow layout later to challenge the player's preparation, provided the game has established a way to deal with it.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|environmental communication]]. Use [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|the level design practice exercise]] to test changes in geometry without changing the underlying rules.


## Distinguish a place to make a decision from a place to execute it

A player approaches a courtyard with two exits. The left exit is guarded, while the right exit requires a longer climb. The designer intends the player to compare these options before choosing an approach.

In one layout, both exits are visible from a sheltered balcony. In another, the player drops directly into the courtyard and encounters the guard before seeing the climbing route. The graph of connected locations can be identical while the available decision changes.

| Spatial function | Question to ask |
|---|---|
| Observation position | Can the player gather relevant information? |
| Commitment boundary | When does choosing a route expose the player to its cost? |
| Execution space | Can the character perform the intended action? |
| Recovery position | Can the player reconsider after an unsuccessful approach? |

These functions do not necessarily require four separate rooms. A corner, doorway or change in elevation can provide an observation position within the same space as an encounter.

Build two small blockouts with identical enemies, movement parameters and objectives. Move only the entrance and the position where the player first sees the alternate exit. Record what players notice before committing and whether their chosen approach changes. The test is about the conditions for a decision, not whether every player selects the same route.

If the intended experience is a sudden ambush, withholding information may be deliberate. The important distinction is whether the layout is producing the kind of decision the designer intended.

See [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication|wayfinding]] and [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|meaningful decisions]] for evaluating the available information and alternatives.

## Evaluate the route from the player's arrival state

A safe observation position is only useful if the player can actually reach it before committing. Suppose a courtyard has a sheltered entrance, a guarded shortcut and a longer maintenance passage. A player arriving from the previous room with a single traversal charge can use either route. A player arriving without that charge can only use the maintenance passage.

| Arrival condition | Shortcut | Maintenance passage |
|---|---|---|
| One charge, both entrances visible | Available | Available |
| No charge, both entrances visible | Unavailable | Available |
| One charge, maintenance entrance hidden | Available | Available but not yet discovered |

The last row isn't a different route graph. It is a different information state. A route can be mechanically available without being a practical option for a player who hasn't discovered it. Conversely, a visible shortcut may be unavailable because of a resource or ability restriction.

Test arrival from each supported entrance with the resources and capabilities the preceding content can actually leave the player with. A fixture that always resets to full resources may hide a progression problem. Use [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|critical paths]] to check the legal routes and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication|wayfinding]] to check whether players can discover them. Record the difference before changing the geometry.

## Further reading

- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [layout chapter](https://book.leveldesignbook.com/process/layout).