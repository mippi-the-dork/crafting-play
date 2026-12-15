---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/tabletop/","dg-note-properties":{}}
---

# Tabletop

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Tabletop games are played through shared physical or virtual components, rules and interactions. They include board games, card games, tabletop role-playing games, miniature games and other formats. A digital adaptation may reproduce the rules directly, alter them for a new interface or provide a tool for playing manually. The [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine exercise]] offers a small original paper exercise based on movement, constraints and state changes.

A major design advantage of tabletop prototyping is that players can test rules before expensive implementation. A designer can modify a resource value, move a token or change a turn structure between tests. But human adjudication can hide ambiguity that a computer must eventually resolve. Use the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] to turn a paper rules experiment into a question about the eventual game instead of treating a digital implementation as the first test.

### Prototype the rules

| Question | What to check |
|---|---|
| State | Can players identify what is public, private or unknown? |
| Actions | Can a player tell which moves are legal? |
| Timing | What happens when several effects trigger together? |
| Resolution | Can players resolve an unusual outcome without asking the designer? |
| Participation | Does each person contribute throughout a round? |

Build a small paper prototype and write an independent rules reference. Have a new group play without your explanation. Note what they disagree on and what needs automation in a digital version. See [[Game Design/Genre Dissection/Game Genres/Party - Board Games\|Party - Board Games]], [[Game Design/Genre Dissection/Game Genres/Strategy\|Strategy]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]].

Further reading: Katie Salen and Eric Zimmerman, [*Rules of Play: Game Design Fundamentals*](https://mitpress.mit.edu/9780262240451/rules-of-play/) (2003), for a shared vocabulary of rules and play across physical and digital games. Consult the particular game rulebook when examining a specific mechanic.

**Games and related examples to study**

**Pandemic (2008)**: Cooperative roles and escalating infection create shared priorities on a map. [Z-Man Games' official Pandemic page](https://www.zmangames.com/game/pandemic/) provides the current product description and links to its rulebook and variants; check the relevant edition before comparing exact rules.

**Ticket to Ride (2004 tabletop release)**: Route goals and card collection connect private objectives with competition for shared routes.

**Arkham Horror: The Card Game (2016)**: Cooperative scenarios, deck construction and campaign consequences combine narrative and card-based decisions.

## Find timing ambiguity before writing the digital rules

Build a paper cooperative game with a rescue crew, a hazard track and two action cards. Repair reduces the hazard by one. Reinforce prevents the next increase. At the end of each round the hazard rises by one, and the crew loses if it reaches five.

| Rule timing | Specification |
|---|---|
| Choose | Each player picks a card |
| Reveal | Cards become public at the same time |
| Resolve | Resolve Repair first, then Reinforce |
| Round end | Hazard rises unless prevented, then the loss condition is checked |

The action loop is select and resolve. A round changes the shared problem. A scenario requires the group to spend several rounds progressing toward a rescue rather than merely preventing loss. Give each player a separate rescue action in the prototype so they must choose how to contribute.

Test the edge case where the hazard begins at four and one player repairs while another reinforces. Can two independent groups reach the same result using the rule sheet alone? What happens if two Reinforce cards are played? Decide whether protection stacks or is a single pending state. Then try changing the timing of the loss check from round end to after each effect and document the difference.

A facilitator can silently make these decisions at a physical table. A digital system cannot rely on that improvisation. Record disputed interpretations and revise the rules before implementing the card animations.

Use [[Game Design/Technical Game Design/Technical Design Practice Exercise\|the technical design practice exercise]] to specify state and timing, and [[Game Design/Genre Dissection/Game Genres/Party - Board Games\|Party - Board Games]] to consider group participation.

## Decide how the game resolves an interrupted turn

A paper delivery game gives each player two actions. A player reveals a card that allows a second player to move a shared token before a delivery is resolved.

If the delivery was legal when chosen but not after the interruption, what happens?

| Possible rule | Consequence |
|---|---|
| Recheck on resolution | The interrupt can invalidate a delivery |
| Commit when selected | The interrupt affects only later actions |
| Refund invalid action | The player can choose a different legal action |

None is automatically correct. The first makes interruption consequential. The second protects commitments. The third can preserve flexibility, but needs a rule for what information carries into the new choice.

Before implementing a digital version, resolve the following boundary conditions.

- [ ] Two reactions are available at the same time.
- [ ] The target becomes unavailable during a reaction.
- [ ] An action costs a resource before its effect resolves.
- [ ] A player has no legal action remaining.
- [ ] The end condition is reached during an interrupt.

Write the rule in a form a different person can adjudicate without asking you. Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation#Copy-ready mechanic contract\|the mechanic contract]] to distinguish a legal attempt from a committed outcome.

# Digital Board Games

Digital board games represent board-like rules through software. Some adapt physical games, while digital-native titles use the format without needing a physical original.

Use the interface to expose state and legal actions rather than hide the entire ruleset. Automate repeated bookkeeping but show the effect of each important action. Test animation speed, information access and turn order. A digital-native game can have complex calculations that would be impractical to resolve manually.

**Games and related examples to study**

**Armello (2015)**: Digital-native board movement, cards, character abilities and multiple victory approaches combine board-game conventions with automated systems.

**Gremlins, Inc. (2016)**: Card actions and shared board interactions provide a digital-first competitive structure.

**Scythe: Digital Edition (2018)**: An adaptation of a physical strategy game with automated handling of its shared rules.

# Tabletop RPG Adaptations

Tabletop RPG adaptations translate role-playing rules or traditions into digital experiences. A human game master can interpret unexpected actions, while software needs explicit systems or authored alternatives.

Decide which character attributes, checks, actions and narrative choices the adaptation supports. Explain how digital rules differ from the tabletop edition. Test nonstandard builds, conflicting status effects and the order of quest actions. Do not imply that every possible tabletop action can be handled by software. See [[Game Design/Genre Dissection/Game Genres/Role-playing\|Role-playing]].

**Games and related examples to study**

**Baldur's Gate 3 (2023)**: A Dungeons & Dragons adaptation combines rule-based abilities, dice, authored quests and environmental interactions.

**Pathfinder: Wrath of the Righteous (2021)**: Pathfinder-inspired character building and combat rules support extensive progression choices.

**Solasta: Crown of the Magister (2021)**: Fifth-edition-inspired combat, lighting and vertical positioning illustrate the implications of implementing tabletop rules in digital spaces.

# Card Game Adaptations

Card game adaptations translate card effects, deck handling and timing into digital systems. A digital-native card game can also borrow tabletop conventions without adapting a specific physical ruleset.

Use software to handle timing, target validation and effect resolution, but provide enough explanation for players to understand what happened. Private hands and public board state need clear separation. Test simultaneous triggers, invalid targets and effects that change the rules. Distinguish digital-only mechanics from the source game.

**Games and related examples to study**

**Magic: The Gathering Online (2002)**: A digital implementation of card collection, deck construction and timing-heavy interactions.

**Gwent: The Witcher Card Game (2017 beta, 2018 full release)**: A standalone digital card game adapted from an in-game card activity rather than a traditional physical card game.

**Hearthstone (2014)**: A digital-native card game using automated calculations, generated effects and approachable interaction conventions.

# Virtual Tabletop Simulators

Virtual tabletop simulators provide shared tools for running tabletop games remotely. They may include maps, tokens, dice, character sheets, voice or automated actions. A tool is not itself a particular game.

Support the game host's authority to adjust the state and adjudicate unusual events. Define permissions for private information, shared pieces and annotations. Test reconnects, ownership changes and undo. Give hosts a clear way to recover from automation errors, and ensure players can interact using accessible inputs.

**Games and related examples to study**

**Tabletop Simulator (2015)**: A virtual physical surface for pieces, cards and user-created games.

**Roll20 (2012)**: Browser-based tabletop tools for maps, dice, sheets and remote participation.

**Foundry Virtual Tabletop (2020)**: A configurable virtual tabletop with system-specific rules support and community extensions.

# Turn-based Strategy Board Games

Turn-based strategy board games organize actions into turns or phases and reward planning under shared constraints. Some emphasize negotiation and hidden intentions, others territorial control or asymmetric roles.

Write an explicit turn sequence and determine when players can respond to another's action. Test opening advantage and the effect of turn order. If an action takes several minutes, investigate what other players can do while waiting. Make end conditions and tie resolution understandable. See [[Game Design/Genre Dissection/Game Genres/Strategy#Turn-Based Strategy\|Turn-Based Strategy]].

**Games and related examples to study**

**Diplomacy (1959)**: Negotiation and simultaneous orders create a contrast with sequential turns. It uses phases rather than a simple alternating turn structure.

**Root (2018 tabletop release)**: Asymmetric factions follow different action rules while competing in a shared space.

**Small World (2009)**: Territory, faction abilities and decline decisions change which positions are worth holding.

# Multiplayer Board Game Simulations

Multiplayer board game simulations provide several people with a common board state, whether they play locally, online or asynchronously. The rules may be automated or manually enforced.

Decide how to handle private information, simultaneous choices, missing players and reconnection. A local shared-screen game has different visibility requirements from a remote match. Provide clear turn notifications without demanding constant availability. Test a match that is interrupted and resumed.

**Games and related examples to study**

**Tabletop Simulator (2015)**: Tabletop Simulator offers shared virtual pieces and support for community rulesets.

**Catan Universe (2017)**: Digital adaptation with online matches and automated rules.

**Wingspan (2020 digital adaptation)**: Shared game state and automated scoring illustrate how tabletop bookkeeping can be handled digitally.

# Classic Tabletop Game Adaptations

Classic tabletop adaptations recreate or reinterpret familiar games such as chess, checkers or traditional card and board games. Their appeal often depends on players already understanding the underlying rules, although new players still need guidance.

Identify the exact variant and make deviations visible. An animated capture can be entertaining without changing chess rules, while another version may introduce new abilities. Provide legal-move feedback, readable pieces and options for pacing. Test draw conditions and rare rule cases.

**Games and related examples to study**

**Battle Chess (1988)**: Animated pieces reinterpret the presentation of chess while retaining recognizable movement rules.

**Clubhouse Games: 51 Worldwide Classics (2020)**: Multiple traditional games show the value of consistent input, rule explanations and game-specific interfaces.

**Risk: Global Domination (mobile release 2015, Steam release 2020)**: A digital adaptation of territorial competition with automated turns and battle resolution.

# Cooperative Board Games

Cooperative board games ask players to work toward a shared goal. Competition may come from a rules-driven opponent, a scenario, a timer or limited resources. Cooperation doesn't require every participant to have identical information or abilities.

Give each player a useful contribution without making one experienced player dictate every action. Consider simultaneous choices, personal information or role-specific decisions. Test shared resource use and different group sizes. An automated opponent should have understandable rules even if its next action is uncertain.

**Games and related examples to study**

**Pandemic (2008)**: Specialist roles, infection and limited actions require coordinated priorities across the map.

**Forbidden Island (2010)**: Roles and flooding tiles connect cooperation with an evolving board state.

**Spirit Island (2017)**: Asymmetric spirit powers, invader phases and local threats encourage shared planning across distinct capabilities.


## Test the written rule without the designer at the table

A fictional board game gives each player two actions per turn. Opening a supply crate costs one action and awards one supply. A bonus card permits a player to open a crate without spending an action. The initial written rule does not say whether the bonus still applies when no actions remain.

| Test case | Proposed rule to verify |
|---|---|
| Open a crate normally with one action remaining | Spend the action and receive the supply |
| Attempt ordinary opening with no actions remaining | Reject the action |
| Use the bonus with one action remaining | Consume the bonus; retain the action |
| Use the bonus with no actions remaining | Allowed until the player explicitly ends the turn |

The last case requires a separate decision about when the turn ends. If a digital adaptation ends the turn automatically when the action count reaches zero, the stated bonus rule cannot work as intended without a documented exception or confirmation step.

Give the written rules, tokens and bonus card to another group. Ask them to resolve the four cases without the designer supplying an interpretation. Record disagreements and update the rule before implementing the digital version.

Then test the same cases in the implementation, including restoring a saved game at the end-of-turn boundary. This helps distinguish a missing rule from a defect in enforcing an established rule.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic specifications]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|testing player understanding]] to make the result reproducible.
