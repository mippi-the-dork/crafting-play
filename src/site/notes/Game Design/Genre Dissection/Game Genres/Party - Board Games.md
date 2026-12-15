---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/party-board-games/","dg-note-properties":{}}
---

# Party - Board Games

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Party and board games describe overlapping formats and social experiences rather than one genre. A party game emphasizes playing with other people in a shared social setting. A board game organizes play through a board or structured shared state, whether physical or digital. A complex strategy board game may not work as a casual party game at all.

Think about the group, not just the individual player. Setup, rule explanation, turn length and downtime affect the experience. A clever rule that takes twenty minutes to explain may be entirely appropriate for a deep strategy game but wrong for a group that wants to start playing immediately. The [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] provides one lens for examining how playing together can support or frustrate relatedness, rather than assuming that shared play automatically creates connection.

### Prototype one complete round

| Design choice | What to check |
|---|---|
| Onboarding | Can someone explain a playable first turn quickly? |
| Downtime | Do other players have meaningful things to observe or decide? |
| Fairness | Can someone recover from a poor early choice? |
| Social dynamics | Does interaction support the intended kind of conversation? |
| End condition | Can the group tell when the game ends and why someone won? |

Use a paper or simple digital prototype before committing to art and technology. Watch how players teach each other, interpret rules and react to the result. Compare [[Game Design/Genre Dissection/Game Genres/Tabletop\|Tabletop]], [[Game Design/Theory/Game Theory\|Game Theory]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]].

Donald X. Vaccarino, *Dominion* (2008), original published rulebook, provides a useful primary reference for the turn structure of deckbuilding rather than relying on a summary of the game.

**Games and related examples to study**

**Mario Party Superstars (2021)**: Board movement, stars, minigames and variable outcomes alternate shared decisions with individual challenges.

**100% Orange Juice (2013)**: Individual characters, cards, movement and dice combine board rules with player-specific abilities.

**Pummel Party (2018)**: Board traversal and competitive minigames create alternating interaction formats for a group.

## Find out who is playing between turns

Prototype a group game with four players moving cargo to shared docks. On a turn, one player chooses two cargo tokens and one dock. Other players can predict the destination for a point awarded only if the prediction is correct. Begin with open information and no eliminated players.

The immediate activity is choose, predict and reveal. A round ends once each person has chosen cargo. Across rounds, players learn patterns in one another's choices and adapt. Test whether predictions create enjoyable conversation or just a second task players ignore.

| Observation | Possible design problem |
|---|---|
| The active player spends a minute calculating | Choice complexity is too high for the social setting |
| Everyone watches but nobody predicts | The prediction has no interesting basis |
| One person directs every choice | Individual decisions may not be independent |
| A player falls far behind and stops trying | The remaining rounds offer no meaningful goal |

Start with tokens and a timer for observation, not an enforced turn limit. Record time actually spent choosing, waiting and reacting. Compare a version where predictions are simultaneous with one where the group takes turns declaring guesses. Keep the scoring and cargo choices unchanged.

One fast round may work because the group already knows the designer. Ask a second group to teach the rules to a newcomer. Watch for misunderstandings and whether players not currently winning still have meaningful things to do.

Use [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|the social design practice exercise]] for group relationships and [[Game Design/Genre Dissection/Game Genres/Tabletop\|Tabletop]] for independent rules testing. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] offers a way to investigate connection and agency without assuming all groups want the same social experience.

## Compare shared play time with waiting time

Four players take turns in a fictional delivery game. Each active turn lasts 20 seconds and no one else is allowed to act. A complete circuit takes 80 seconds. A person waits 60 seconds between turns.

$$
f_{active}=\frac{20}{80}=25\%
$$

That is a measure of formal activity, not enjoyment. Players may enjoy watching a rival make a difficult decision or chatting between turns. They may also be waiting for a task that they can't influence.

Compare a second version that lets players prepare their next route while another player acts. It can reduce idle waiting without making every decision simultaneous.

| Observe | Ask |
|---|---|
| People prepare routes in advance | Was preparation useful or did later turns invalidate it? |
| People talk through one another's moves | Is discussion enjoyable or does it take away ownership? |
| Turns end sooner | Is play clearer or are players being rushed? |

Keep the stop condition and number of rounds the same. Include people who need extra time for reading, decision-making or input. Use [[Game Design/Social and Community Systems Design/Social Design Fundamentals\|social design fundamentals]] to examine participation rather than optimizing only round duration.

# Board Game Adaptations

Board game adaptations translate a physical ruleset into a digital interface. The design challenge is to preserve the decisions while changing how players inspect the state, take actions and understand consequences.

Decide which rules should be automated and which actions need explicit confirmation. Keep the state readable after automated steps, especially when effects trigger during another player's turn. Test undo, reconnects, private information and situations that require several decisions. Use the original rulebook as the reference for the edition being adapted.

**Games and related examples to study**

**Ticket to Ride (2008 digital adaptation)**: Card collection and route claiming demonstrate how a shared board can be represented digitally.

**Root (2020 digital adaptation)**: Asymmetric factions need distinct turn structures and explanations while sharing one state.

**Wingspan (2020 digital adaptation)**: Card abilities and habitat actions use automation to handle rules that otherwise require manual bookkeeping.

# Card Games

Card games use a collection of cards to represent actions, information, resources or pieces. Cards can be drawn from a shared deck, constructed before a match or added to a deck during play. These formats make different demands on the player.

Design how information is distributed and how card effects resolve. Players need to understand timing, targets, hand limits and the cost of using a card. Decide how random draws interact with preparation. When building a deck construction system, test card combinations as well as individual effects. See [[Game Design/Genre Dissection/Game Genres/Role-playing#Deckbuilder Roguelike\|Deckbuilder Roguelike]].

**Games and related examples to study**

**Magic: The Gathering (1993)**: Deck construction, mana and interaction timing establish a complex competitive ruleset.

**Dominion (2008)**: Players construct decks during play, and adding a card changes the probability of drawing other cards.

**Slay the Spire (2019 full release)**: Single-player run-based deckbuilding combines card choices, enemy intents and encounter routing.

# Trivia

Trivia games ask players to answer questions about facts, associations or general knowledge. The social experience may depend as much on discussion, humor or uncertainty as recall.

Write questions with clear, verifiable answers. Consider alternate spellings and regional knowledge. Test whether time limits support the intended challenge or exclude people who understand the answer. Give useful correction rather than simply marking a response wrong. In team games, decide when discussion or private guesses are allowed.

**Games and related examples to study**

**You Don't Know Jack (series, including the 2011 edition)**: Humor and unexpected question framing make presentation part of the trivia experience.

**Trivia Crack (2013)**: Categories and short questions illustrate a compact competitive quiz structure.

**The Jackbox Party Pack (series)**: Various titles mix trivia with humorous prompts, deception or audience interaction. Specify the minigame under study. The [official joining instructions](https://www.jackboxgames.com/how-to-play) and [player-count reference](https://support.jackboxgames.com/hc/en-us/articles/15794756085015-How-many-players-can-join-each-game) distinguish joining a lobby from game-specific participation limits and audience support. These are living service references.

# Mini-games Compilation

Minigame compilations combine short activities with different rules, inputs or objectives. The overall experience depends on how quickly people can switch contexts and whether the games fit together.

Teach each activity just in time. Define a consistent vocabulary for start, success, failure and scoring so players aren't relearning the interface. Test whether one minigame disproportionately favors prior knowledge or a particular input. Use variation to change pace without exhausting players through constant explanations.

**Games and related examples to study**

**Mario Party (1998)**: Board turns lead into short competitive or cooperative minigames.

**WarioWare, Inc.: Mega Microgame$! (2003)**: Very brief prompts and reused input conventions make rapid interpretation part of the challenge.

**Wii Sports (2006)**: Several sports use shared motion-oriented hardware but different sporting actions.

# Social Deduction Games

Social deduction games give players different roles or information and ask them to reason about others' intentions. Discussion, voting, deception and observed actions can provide evidence.

Define what information is public, private or uncertain. Give honest players evidence they can discuss, and hidden-role players meaningful decisions beyond lying. Test silence, collusion, early elimination, new players and disruptive behavior. Clarify that deception is part of the fictional match, not permission for harassment. See [[Game Design/Theory/Case Studies/Among Us - Game Theory\|Among Us - Game Theory]].

**Games and related examples to study**

**Among Us (2018)**: Tasks, observed movement, discussion and voting connect physical evidence with social interpretation.

**Town of Salem (2014)**: Hidden roles and day-night phases provide different information and opportunities to act.

**Secret Hitler (2016, physical and digital adaptations)**: Hidden allegiances, policy outcomes and elections create uncertainty about other players' decisions.

# Casual Party Games

Casual party games emphasize straightforward participation and shared moments. They may be competitive or cooperative and can still offer deeper strategies. The label does not mean all players are inexperienced.

Design for a group with different skill levels and attention spans. A short round, clear explanation and quick return after elimination help people participate. Offer ways to play without a microphone, specialized equipment or extensive reading where appropriate. Test the experience of the person who loses repeatedly.

**Games and related examples to study**

**Mario Party (1998)**: Alternating board movement and minigames create shared competition with changing focus.

**WarioWare, Inc.: Mega Microgame$! (2003)**: Its short prompt-driven format provides a comparison for how quickly an activity can be understood.

**The Jackbox Party Pack (2014)**: Personal device input and a shared display support social participation across different activities.

# Word Games

Word games use spelling, vocabulary, association or linguistic constraints. In social play, discussion and shared cultural knowledge may matter as much as an individual solution.

Define accepted words, regional variants and whether players may challenge answers. Give feedback that distinguishes an illegal word from an unsuccessful strategy. Localize rules and dictionaries, not just interface text. See [[Game Design/Genre Dissection/Game Genres/Puzzle#Word Puzzles\|Word Puzzles]].

**Games and related examples to study**

**Scrabble (1948 commercial release, physical and digital versions)**: Letter values and board positions connect vocabulary with spatial and resource decisions.

**Wordle (2021)**: A shared daily puzzle invites comparison of attempts without requiring simultaneous play.

**Bookworm Adventures (2006)**: Word construction powers attacks within an RPG-like encounter structure.

# Strategy Board Games

Strategy board games rely on planning, competing goals and a shared ruleset. They may include chance, conflict, negotiation, trade, placement or cooperation. The challenge can emerge from other players as well as the board.

Design opportunity costs around actual turns. If a player has a single obvious move every round, additional actions may be unnecessary. Test opening advantages, player count and recovery from setbacks. Make rule interactions clear and establish how ties, simultaneous effects and end conditions work. See [[Game Design/Genre Dissection/Game Genres/Strategy\|Strategy]].

**Games and related examples to study**

**Catan (1995)**: Resources, trading, settlement and road placement connect territorial choices to player interaction.

**Gloomhaven (2017 tabletop release)**: Scenario goals, card-driven actions and cooperative campaign progression create tactical and long-term decisions.

**Scythe (2016)**: Action selection, territory, resources and asymmetric factions support strategic planning.

# Simulation of Traditional Board Games

Simulation of traditional board games reproduces the experience or rules of tabletop activity through digital tools. Some programs automate the game, while others provide a virtual surface and rely on players to enforce rules.

Choose which approach serves the audience. Full automation helps with learning or fast play, while manual manipulation supports custom rules and unusual scenarios. Test shared object ownership, hidden information and correcting mistakes. Do not assume a virtual tabletop and a dedicated digital adaptation are interchangeable.

**Games and related examples to study**

**Tabletop Simulator (2015)**: A virtual environment for manipulating pieces and playing many rulesets, with varying amounts of automation.

**Wingspan (2020 digital adaptation)**: A dedicated adaptation with automated rules and turn progression.

**Catan Classic / digital editions**: Several products adapt the same tabletop rules. Compare a specified version rather than assuming identical features.

# Board Game Adventure

Board game adventures use structured maps, scenario objectives, character progression and exploration. Campaigns may preserve consequences between sessions while remaining manageable as individual scenarios.

Plan the scenario state independently of campaign state. If an encounter ends early, the next scenario still needs understandable entry conditions. Give players ways to remember objectives and applicable rules. Test depleted resources, different party compositions and failed objectives.

**Games and related examples to study**

**HeroQuest (1989 original UK release, subsequent regional editions)**: Dungeon maps, character roles and scenario objectives represent a physical adventure structure.

**Hand of Fate (2015)**: Card-based encounters and a dealer frame an adventure with real-time combat. It is a digital hybrid rather than a direct board game adaptation.

**Gloomhaven (2021 digital full release)**: Cooperative scenarios, card actions and campaign progression adapt the tabletop adventure into a digital format.


## Preserve participation when a player misses a round

A fictional party game contains four short rounds. Each round offers a different task and awards points to participating players. A participant needs to step away during round two.

| Policy | Effect on the returning participant |
|---|---|
| Remove them from the entire match | They cannot rejoin the group activity |
| Pause everyone until they return | Other participants cannot continue |
| Allow reentry at a round boundary | They miss the round but can resume later |

These are alternative policies, not a universal ranking. A competitive board game with persistent strategic commitments may not permit temporary absence without changing the contest. A casual party game may value keeping the group together more than maintaining identical opportunities across every round.

Test joining, leaving and returning at the round boundary. Communicate how the score and eligibility rules handle missed rounds. Do not quietly award a returning player points for actions they did not perform or imply that everyone had the same number of opportunities when they did not.

Ask whether the group understands the policy and can continue without one participant having to interpret the rules for everyone. A successful social experience is not established solely by the final score.

Use [[Game Design/Multiplayer Design/Cooperative Game Mechanics|cooperative mechanics]] to examine interdependent participation and [[Game Design/Genre Dissection/Game Genres/Tabletop|tabletop design]] to specify the underlying turn and scoring rules.
