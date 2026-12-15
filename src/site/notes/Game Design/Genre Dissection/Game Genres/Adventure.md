---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/adventure/","dg-note-properties":{}}
---

# Adventure

> **Status: Needs Polish.** This page is a living reference. The categories overlap and the examples are starting points for further study.

Adventure games often make progress depend on what the player understands about the world. Finding a clue, talking to someone, exploring a space or working out what an object does can be as meaningful as defeating an enemy. Inventory puzzles are one approach, not a requirement. The adventure label also overlaps with action, survival, narrative and exploration games. [[Game Design/Level and Encounter Design/Environmental Storytelling\|Environmental storytelling]] and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|wayfinding]] help make exploration and deduction possible. [[Game Design/Narrative and Quest Design/Quest and Mission Design\|Quest design]] connects investigation and exploration to playable objectives without reducing every discovery to a checklist. [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Clue design]] and [[Game Design/Puzzle Design/Logic and Deduction Puzzles\|deduction puzzles]] develop the reasoning side of those interactions.

Start with the information the player needs to reach their next goal. Plan where they can learn it, how they can revisit it and what happens if they get the clues out of order. A door that opens only after a conversation should have a reason within the fiction. Otherwise the player may keep trying keys instead of looking for the person they need. Use [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|consistent world logic]] to make experimentation worthwhile.

Investigation needs pacing. Too many unresolved leads can make a player lose track of the story. A journal, map or dialogue recap can give them somewhere to start without solving the puzzle. When mixing adventure with combat or platforming, test whether an interrupted investigation is easy to resume. Each system needs enough room to work. Use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|emotional journey mapping]] to plot what the player knows and feels at each discovery, including when they return to an unresolved lead.

### Prototype the clue chain

| Design question | What to check in a playtest |
|---|---|
| What does the player know? | Can they name a plausible next step without a designer prompting them? |
| What is visible and usable? | Can they distinguish a relevant object from decoration, and recover from a wrong guess? |
| What persists? | Does the journal remember clues correctly across dialogue, travel, death or a reload? |
| What happens out of order? | Can players discover an answer before the corresponding question, and does the world still respond sensibly? |

For a small prototype, build three spaces, two clues and one obstacle that can be examined before it can be solved. Have a tester leave and return to the obstacle. Watch whether they remember what they need and whether the solution makes sense to them afterward. If testing an action-adventure hybrid, add a short combat interruption and check if the clue chain survives it.

Use [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] to find neighboring approaches and [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] when the two loops compete for attention.

**Games to study**

**The Secret of Monkey Island (1990)**: The SCUMM verb interface and insult swordfighting turn object use and dialogue into puzzles. Study how repeated encounters teach the rules before the player needs to apply them.

**Outer Wilds (2019)**: A changing solar system and ship log support investigation across repeated time loops. Knowledge lets the player take a different route on the next attempt. Study how the rumor map preserves leads without prescribing a route.

**What Remains of Edith Finch (2017)**: Individual family stories use different controls and interactive vignettes. Study how the setting, mechanic and point of view work together without making every story an inventory puzzle.

## A playable investigation: the missing signal

A remote station has gone silent. The player can find a damaged antenna, interview a mechanic and read the maintenance log. The goal is to restore contact, not to collect three designated quest items.

| Discovery | Inference | Possible action |
|---|---|---|
| Antenna cable is intact | The problem may be elsewhere | Inspect the power supply |
| Mechanic reports intermittent outages | Failure may depend on another machine | Observe the generator cycle |
| Log records a mismatched switch position | Power is being routed incorrectly | Correct the routing |

The moment-to-moment loop is observe, interpret and try an action. The investigation loop connects clues to a new goal. Later investigations should let the player apply knowledge of the station rather than start from nothing.

Build two independent ways to learn that the generator is involved. Allow the player to solve the problem before meeting the mechanic. If the system checks whether the player spoke to the mechanic instead of whether the switches are correct, the apparent freedom is fictional.

Test the scenario with the log discovered first, last and not at all. Ask the player why they are going to the generator. If they say the objective marker told them to go there, you have evidence of navigation, not deduction. A hint that suggests looking for interrupted power is a different intervention from revealing the correct switch.

See [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|the quest design practice exercise]] for alternate quest states and [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|clue design]] for incomplete information. Compare [[Game Design/Genre Dissection/Game Genres/Puzzle\|Puzzle]] when the investigation itself becomes the main activity.

## Test clue order without scripting a single path

In the missing signal investigation, the switch setting is the actual solution. The log and mechanic are ways to learn it. Treating the clues as prerequisites adds a different rule.

| Clue order | Expected result |
|---|---|
| Log then mechanic | Either clue can lead to the generator. |
| Mechanic then log | Both discoveries remain useful. |
| Neither clue | A player who discovers the correct physical setting can still repair it. |
| Clue found after repair | Journal and dialogue recognize the completed repair. |

- [ ] The player can inspect an obstacle before finding its clue.
- [ ] The world acknowledges an early solution.
- [ ] Failed attempts give enough feedback to revise an inference.
- [ ] Revisiting a clue cannot undo the completed repair.

The last case matters when content is replayed or loaded in a different order. For the state contract, see [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|the quest design practice exercise]].

# Point-and-Click

Point-and-click describes an interaction format as much as a genre. Players select locations, characters and objects, often using context-sensitive verbs or an inventory. The design work sits in the relationship between what looks interactive, what actions are possible and what state the puzzle is in.

Build puzzles around a chain of reasoning, not a chain of arbitrary clicks. If a crank opens a hatch, show evidence of the connection before the player tries it. Give a useful response to plausible wrong actions. Don't make pixel hunting the main source of difficulty unless that is the intended challenge. Hotspot highlighting and keyboard or controller alternatives can help without revealing the answer. See [[Game Design/Frameworks & Models/DORK Model/Crafting Clarity - The Art of Clear Feedback Mechanisms\|clear feedback]].

When pairing the format with branching dialogue or timed action, make sure the cursor, interaction targets and text remain usable under pressure.

**Games to study**

**The Secret of Monkey Island (1990)**: Explicit verbs and inventory combinations make the player's options visible. Study where a verbal response is enough to explain an unsuccessful action.

**Grim Fandango (1998)**: A related graphic adventure, not a conventional point-and-click game in its original release. Its character-relative controls and physical inventory interaction are useful contrasts when studying the cost of replacing a cursor.

**Machinarium (2009)**: Illustrated thoughts, reach constraints and environmental mechanisms communicate puzzles with little written dialogue. Study how animation signals what can be reached and why an interaction fails.

# Graphic Adventure

Graphic adventures present the world visually rather than relying primarily on textual descriptions. A scene can carry clues through composition, character animation, dialogue and objects. That doesn't require one camera style or control scheme.

Art, narrative and design need a shared plan for what each scene communicates. Separate interaction cues from decoration and don't rely on a tiny prop that changes meaning after an unnoticed dialogue choice. For branching stories, document each choice's state changes, its feedback and whether later scenes can afford to acknowledge it. See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]].

Cinematic presentation can strengthen character moments, but long transitions and repeated animation make experimentation expensive. Test the time between choosing an action and getting its result.

**Games to study**

**The Secret of Monkey Island (1990)**: Illustrated spaces, dialogue and inventory actions establish the relationship between visual clues and puzzle logic.

**Grim Fandango (1998)**: The protagonist turns his head toward points of interest and retrieves items from his coat. Compare this diegetic feedback with persistent hotspot markers.

**The Walking Dead: Season 1 (2012)**: Timed conversations and decisions help create pressure in character interactions. Study which consequences are immediate and which depend on later narrative acknowledgement.

# Interactive Fiction

Interactive fiction uses language as a major part of play. Parser-based games interpret typed commands against a world model. Choice-based games present written options, sometimes alongside maps, statistics or images. Both can support exploration, puzzles and branching stories, but the input problem is different.

For a parser, account for synonyms, objects with similar names, pronouns and understandable rejection messages. The player shouldn't have to guess the author's exact word. For choices, make clear whether an option describes an intention or guarantees a particular outcome. Keep persistent state and the language used to describe it in sync. A decision can be ambiguous on purpose, but confusion about the interface itself needs a reason.

Writing every branch is costly. Recombine paths where appropriate while preserving the consequences that matter. See [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|scope planning]] and [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]].

**Games to study**

**Zork I: The Great Underground Empire (1980)**: Commands, directions, inventory and light availability define a navigable text world. Study how the grue and darkness turn textual feedback into a resource problem.

**Anchorhead (1998)**: Investigation in a gothic setting combines parser puzzles with accumulating story clues. Study the difference between information the player knows and information the world requires them to act on.

**80 Days (2014)**: Route choices, time, money and travel events interact. Study how the same narrative system can support different itineraries without writing a fully separate game for every route.

**Further reading:** Graham Nelson, The Inform Designer's Manual, fourth edition (2001), discusses the parser and world model. Use it as a production reference rather than a rulebook for all interactive fiction.

# Survival

Survival systems make continued safety depend on managing threats and resources over time. Hunger, temperature, health, shelter, equipment condition and scarce supplies are common tools. They aren't mandatory. Survival can be a game loop in its own right or a layer over [[Game Design/Genre Dissection/Game Genres/Horror#Survival Horror\|survival horror]], action, simulation or exploration.

Start with a cycle the player can understand: identify a threat, prepare, take a risk, then recover. Each resource should create a distinct decision. If thirst and hunger always run out together and use identical remedies, one may add maintenance without adding depth. Weather and injuries should have readable causes, and players need ways to plan around them.

Test the economy under different conditions, including a badly prepared player and a player who stockpiles everything. An unrecoverable failure can be appropriate, but make the risk and consequences understandable. Crafting and construction also require inventory, persistence and content budgets. See [[Game Design/Genre Dissection/Game Genres/Sandbox - Open World#Open World Crafting\|open world crafting]].

**Games to study**

**The Long Dark (2017)**: Cold, fatigue, food and equipment condition interact during journeys. Compare the survival sandbox with the authored Wintermute story when studying pacing and preparation.

**Green Hell (2019)**: Body inspection, injuries and survival needs require attention to both surroundings and character condition. Study whether each treatment decision communicates its cause.

**Don't Starve (2013)**: Darkness, seasons and resource scarcity change the value of preparation. The stylized presentation makes it useful for separating readable survival rules from realistic simulation.

# Metroidvania

Metroidvanias build exploration around spaces that become traversable as the player gains abilities, equipment or knowledge. The map is often interconnected rather than strictly linear. Backtracking becomes meaningful when old routes acquire new uses, not merely because the player must walk through them again.

Treat each new ability as both a challenge-solving tool and a way of reinterpreting earlier spaces. Teach it in a safe situation, then use it in different contexts. Mark or visually distinguish blocked paths so a player can remember where to return. Use [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]] to help players understand that a previously inaccessible area may now be reachable.

Sequence breaks, shortcuts and optional routes are valuable design opportunities. They can also break triggers, cutscenes and boss assumptions. Decide which are supported and test progression with unexpected ability orders. When crossing into [[Game Design/Genre Dissection/Game Genres/Role-playing#Action RPG\|action RPGs]], avoid making a statistical upgrade invalidate an entire set of traversal challenges.

**Games to study**

**Super Metroid (1994)**: Ability gates, shortcuts and the optional X-Ray Scope encourage revisiting rooms and experimenting with boundaries. Study how the map teaches potential routes without explaining every secret.

**Castlevania: Symphony of the Night (1997)**: Equipment and transformations interact with exploration of the castle and its inverted counterpart. Study the difference between character power and access.

**Hollow Knight (2017)**: Charms, Soul, traversal abilities and the recoverable Shade connect exploration with combat risk. Study the routes between benches, bosses and newly reachable regions.

# Visual Novel

Visual novels place written dialogue and narration at the center of their presentation. Portraits, backgrounds, music, choices and occasional puzzle systems can support the story. Some are largely linear, while others have routes, relationship variables or multiple endings.

Plan the information a player needs to make a choice and what they can reasonably infer from its wording. A choice that appears to comfort a character but unexpectedly causes an unrelated route lock may feel arbitrary. Hidden state can be useful, but provide enough consistent characterization to support inference. Consider saves, text history, skip controls, readable typography and revisiting previous scenes.

Budget route-specific writing, voice work, art and localization. Reusing scenes across routes is often necessary, but test the resulting combinations of relationship state and prior knowledge. See [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|player empathy]] and [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]].

**Games to study**

**Steins;Gate (2009)**: Phone Trigger interactions and D-mail decisions weave route selection into the story's technology and conversations. Study how the interface makes player decisions part of the fiction.

**Doki Doki Literature Club! (2017)**: Poem choices and changes to the presentation play with established visual novel expectations. Study how the game introduces its normal interface before disrupting it, and distinguish fictional interface events from real file safety.

**Phoenix Wright: Ace Attorney (2001)**: Evidence presentation and pressing testimony combine written scenes with investigative reasoning. Psyche-Locks are introduced in the sequel, Justice for All, not the first game. See Shu Takumi's 2002 development diary, republished by Capcom in 2014 as [Unlocking Psyche-Locks: A New Gameplay Mechanic Is Born](https://news.capcomusa.com/lets/browse/unlocking-psyche-locks-a-new-gameplay-mechanic-is-born).

[[Game Design/Camera Movement and Traversal Design/Traversal Mechanics and Abilities\|Traversal mechanics]] and [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|environmental communication]] help connect exploration to character capabilities.

[[Game Design/World Design and Environmental Systems/Exploration Loops and Discovery\|Exploration loops]] and [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|landmarks]] support discovery across a connected world.


## Separate discovery from authorization

A fictional investigation asks the player to enter a maintenance room. A note identifies which cabinet contains the access card; a second clue explains why the cabinet was moved. The player might find the card by searching before reading either clue.

| Player state | Proposed access rule |
|---|---|
| Neither clue read, card absent | Cannot open the room |
| Both clues read, card absent | Cannot open the room |
| Card acquired before clues | Can open the room |
| Card acquired after clues | Can open the room |

In this version the access card authorizes entry. The clues support discovery but are not mandatory flags. If the quest instead requires both clues to establish that the player understands a particular fact, document that different requirement and make it readable.

Test all four states, then revisit the clue locations after opening the room. Check that the quest does not regress or grant duplicate rewards. A player who finds a solution early has not necessarily bypassed the intended experience; they may have explored successfully. Conversely, finding the card does not prove they understood the story.

Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest states and dependencies]] for the progression contract and [[Game Design/World Design and Environmental Systems/Exploration Loops and Discovery|exploration loops]] to decide whether the clues support meaningful investigation.
