---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/sports/","dg-note-properties":{}}
---

# Sports

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Sports games adapt competition, physical abilities, rules and teamwork into player-controlled systems. Some reproduce a sport's detailed rules, while others use its recognizable structure to create new kinds of play.

Pick which parts of the real sport the player actually controls. Timing, aiming, positioning, strategy and team management can all matter, but forcing the player to control every detail may produce a confusing interface. Define which actions the game assists and what decisions remain the player's responsibility. Use [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|the intuitive controls guide]] to decide which athletic actions should be expressed through direct input and which the game should handle.

### Prototype the sporting exchange

| Variable | What to test |
|---|---|
| Control | Can a player perform their intended action? |
| Rules | Can they explain scoring, fouls or boundaries? |
| Opponents | Do they recognize useful counterplay? |
| Team AI | Do teammates respond to the situation predictably? |
| Match pacing | Does downtime support planning or just delay play? |

Prototype a short match or single scoring opportunity before building leagues, rosters and customization. Test beginners against experienced players and AI. A simulation of a real sport should specify the ruleset and season where necessary. See [[Game Design/Genre Dissection/Game Genres/Fighting\|Fighting]], [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]].

**Games and related examples to study**

**Madden NFL 24 (2023)**: Madden NFL 24 connects playcalling, execution and team management. EA's 2023 [gameplay deep dive](https://www.ea.com/inside-ea/news/madden-24-gameplay) describes passing, defensive behavior and playbook changes; its [franchise deep dive](https://www.ea.com/inside-ea/news/madden-24-franchise-mode) separately documents management features.

**NBA 2K24 (2023)**: NBA 2K24 combines positioning, shot timing, defensive choices and player abilities.

**MLB The Show 24 (2024)**: MLB The Show 24 uses batting, pitching, fielding and management with different control options.

## Prototype the decision before adding the roster

Build a small fictional court game with two attackers and two defenders. A player can carry the ball, pass or shoot through a target. Teammates move to defined support positions that change in response to the ball carrier.

The moment loop is read the positions, choose an action and execute it. A possession ends in a score, turnover or reset. A match gives the player repeated opportunities to adapt to how defenders respond.

| Situation | Intended decision |
|---|---|
| Defender blocks the direct route | Pass to the free teammate |
| Teammate is marked | Move to create space |
| Defenders leave the target unprotected | Attempt a shot |
| Possession changes | Transition from attack to defense |

Record why players choose to pass and how often teammates are available when needed. If passing is rarely useful, check whether defensive behavior creates actual space for teammates. Increasing pass speed may not fix the problem.

Compare a version with stationary support positions against one with context-sensitive support. Keep the input and scoring rules identical. Watch whether the player anticipates a teammate's movement rather than needing to directly control both characters at once. Review matches from beginners and practiced players before expanding to additional teams, abilities or sports rules.

See [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|the AI behavior practice exercise]] and [[Game Design/Multiplayer Design/Team Composition and Player Roles\|team composition and player roles]]. Compare [[Game Design/Genre Dissection/Game Genres/Fighting\|Fighting]] for individual exchanges.

## Measure decisions before measuring scores

For the fictional court game, suppose one player scores 4 times in 10 possessions and another scores 2 times in 5. Both convert 40% of their possessions. Their decision quality may still differ.

| Player | Possessions | Scores | Conversion |
|---|---:|---:|---:|
| A | 10 | 4 | 40% |
| B | 5 | 2 | 40% |

Record attempted passes, receivers that were available and the defender's position before each attempt. A low conversion rate might be caused by inaccurate shots, poor support positioning or an inappropriate decision to shoot. A small sample should not be treated as a stable skill ranking.

> [!TIP] Preserve the context of each possession
> Measure whether the player had a viable alternative at the moment they attempted the shot. More assists are not a substitute for evidence that passing created a better opportunity.

See [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior#Record the sequence\|record the sequence]] for an observation method.

# Soccer - Football

Soccer games model or reinterpret passing, movement off the ball, shooting, defending and possession. A single controlled player operates within a larger team that may be controlled by AI or other players.

Design passing around player intent. A player should know who is targeted and why a pass failed. Test teammates' positioning on attack and defense, switching control and movement under pressure. Match tempo changes when the game assists precision or simplifies fouls. Choose how much the player needs to know about formations before becoming effective.

**Games and related examples to study**

**EA Sports FC 24 (2023)**: Passing, movement, tactics and player attributes interact across team-based matches.

**eFootball (2021 onward, successor to Pro Evolution Soccer)**: Compare player movement, possession and team building within a specific version.

**Rocket League (2015)**: An adjacent fictional vehicle sport. Ball control, positioning and rotation illustrate soccer-like team decisions without reproducing soccer rules.

# Basketball

Basketball games create decisions about shot selection, spacing, passing, defensive pressure and managing possession time. Some emphasize team play and simulation, others individual expression.

Tune shot feedback against location, pressure, timing and player abilities. A missed shot needs an understandable cause. Defensive movement should create useful choices rather than simply mirror the attacker. Test team AI off the ball and transitions when possession changes.

**Games and related examples to study**

**Double Dribble (1986 arcade release)**: A historical example of simplifying basketball action and presenting scoring moments.

**NBA Street Vol. 2 (2003)**: Stylized tricks and Gamebreakers combine scoring with expressive player actions.

**NBA 2K24 (2023)**: Shot timing, player attributes, team play and tactical choices provide a contrast with arcade-style basketball.

# Baseball

Baseball games connect separate phases: pitching, batting, baserunning and fielding. Each phase offers different timing and information decisions.

Define what the batter can read about a pitch and what the pitcher controls. If the result depends on both character attributes and timing, make the feedback distinguish them. Decide whether fielding and baserunning use automated assistance. Test rule edge cases, including force plays, substitutions and unusual base states.

**Games and related examples to study**

**Baseball Stars (1989)**: Team creation and sports progression sit alongside batting and pitching.

**Super Mega Baseball (2014)**: Stylized presentation and adjustable challenge support accessible control with tactical choices.

**MLB The Show 24 (2024)**: Different pitching and batting interfaces offer useful comparisons of execution and simulation.

# American Football

American football games organize competition around plays, downs, field position and possession. Planning a play and responding to what happens after the snap are related challenges.

Show the player the intended route and assignments, but allow adaptation when defenders respond differently. Test blockers and receivers separately from ball carrier control. Keep rules such as catches, tackles, penalties and clock management predictable. Consider how much time players spend choosing plays versus executing them.

**Games and related examples to study**

**Tecmo Bowl (1987 arcade, 1989 NES)**: Simplified play selection and controls make a compact interpretation of football.

**Mutant League Football (1993)**: Fictional violence and exaggerated rules create a distinct arcade alternative.

**Madden NFL 2004 (2003)**: Play selection, player control and features such as Owner Mode connect game-day decisions with management.

# Golf

Golf games revolve around selecting a shot, estimating distance, accounting for conditions and executing a swing. The player is usually planning against a course rather than directly opposing another player's movement.

Choose which swing variables the input controls and which are determined by equipment or character ability. Communicate wind, slope, lie and expected results. A shot estimate need not be exact, but its uncertainties should be learnable. Design putting as its own control and feedback problem.

**Games and related examples to study**

**PGA Tour Golf (1990)**: A historical digital adaptation of shot selection and course play.

**Mario Golf (1999)**: Character abilities, accessible swing inputs and stylized course features reinterpret golf.

**PGA Tour 2K23 (2022)**: Swing controls, club selection and course conditions support a more detailed approach.

# Tennis

Tennis games revolve around positioning, shot direction, timing and managing the opponent's response. The available choices change with the player's contact point and movement.

Tune anticipation alongside execution. A player in the wrong position should be able to understand why a chosen shot was difficult. Test lateral movement, approach shots, volleys and serves independently. If a shot can always force an unreturnable ball, investigate its risk, positioning and opponent response.

**Games and related examples to study**

**TopSpin 2K25 (2024)**: TopSpin 2K25 emphasizes timing, positioning and player attributes.

**Virtua Tennis 4 (2011)**: Virtua Tennis 4 combines accessible controls with varied surfaces, motion and shot placement.

**AO Tennis 2 (2020)**: AO Tennis 2 provides another simulation-oriented example of court positioning and player customization.

# Volleyball

Volleyball games structure play around passes, sets, attacks, blocks and team positioning. Success often depends on creating a good opportunity for the next teammate, not simply on hitting the ball harder.

Decide which team actions the player performs directly and which use AI assistance. Show where a ball is likely to arrive and which player is assigned to respond. Test rotations, simultaneous actions near the net and recovery from poor receptions.

**Games and related examples to study**

**Spike Volleyball (2019)**: Team formations, passing and attack timing adapt indoor volleyball into gameplay.

**Haikyu!! Cross Team Match! (2016)**: An adjacent licensed character-driven volleyball game. Compare character identity with rules and sporting actions.

**Super Volleyball (1989 arcade release)**: A historical arcade interpretation of serving, passing and attacking.

# Hockey

Hockey games combine skating, puck control, passing, shooting and defensive positioning. The movement model matters because momentum and changing direction affect both attack and defense.

Define control switching, puck possession and contact rules. Test whether opponents can read a pass or shot opportunity at speed. Use clear feedback for penalties, offsides and stoppages where modeled. Arcade formats can change these rules intentionally, but players still need consistent outcomes.

**Games and related examples to study**

**NHL 94 (1993)**: A classic example of accessible controls, passing and fast rink play.

**NHL Hitz 20-02 (2001)**: Exaggerated contact and simplified hockey create a different competitive rhythm.

**NHL 09 (2008)**: Skill Stick controls and team play provide a comparison of input expressiveness.

# Cricket

Cricket games combine batting, bowling, fielding and strategic use of overs, wickets and scoring opportunities. Different match formats substantially change pacing and risk.

Teach how a ball's trajectory and field placement affect the batting decision. Make timing and intended shot direction clear. Test whether different bowling deliveries produce recognizable responses. Decide how to represent match rules without demanding excessive knowledge from new players.

**Games and related examples to study**

**Brian Lara Cricket (1998)**: A historical reference for cricket batting, bowling and match presentation.

**Stick Cricket (2006)**: Simplified batting inputs illustrate a narrow, accessible interpretation of the sport.

**Cricket 22 (2021)**: Multiple control phases and match formats provide a broader simulation reference.

# Exergame

Exergames use deliberate bodily movement as an interaction method. They may incorporate balance, dance, gestures or exercise activities. They aren't interchangeable with medical or fitness interventions, and effectiveness depends on the person, activity and context.

Design motion tracking, calibration and safe space requirements as core interactions. Allow movement alternatives, breaks and adjustable intensity. Do not punish players for stopping or imply that a score measures their overall health. Test detection with varying bodies and abilities rather than assuming all players can perform the same gestures. See [[Game Design/Genre Dissection/Game Genres/Music - Rhythm#Dance\|Dance]].

**Games and related examples to study**

**Wii Fit (2007 Japanese launch)**: Balance board activities provide a study of physical input and feedback.

**Yourself! Fitness (2004)**: A guided exercise application with scheduled activities. Study communication and flexibility rather than assuming health outcomes.

**Ring Fit Adventure (2019)**: Movement-based inputs combine with RPG encounters, exploration and adjustable activity demands.


## Define what the player controls when possession changes

A fictional team sports prototype lets the player directly control one athlete. Other teammates move using AI. When possession changes, the player can either remain with their current athlete or request a switch.

| Situation | Proposed responsibility |
|---|---|
| Player-controlled athlete has possession | Player chooses the action and direction |
| Teammate receives possession | AI maintains a legal, useful receiving action until control changes |
| Opponent intercepts | Player can pursue, mark a threat or switch athletes |
| Switch requested during an action | Control transfers according to a documented transition rule |

Compare automatic switching to explicit switching with the same team behavior and rules. Automatic switching may reduce input burden, but it can also change the meaning of a held movement direction at the wrong moment. Explicit switching preserves a decision but may require additional attention during a fast exchange.

Record which athlete the player believes they control, what they intend to do and what the system executes. Test a pass, interception, unsuccessful switch request and recovery after a stoppage. A low scoring rate alone cannot distinguish poor tactical judgment from unexpected control ownership.

Use [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach|intuitive controls]] to specify transitions and [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture|AI decision architecture]] to define teammate responsibilities. The sport's rules establish the exchange; the input design establishes which part of it belongs to the player.
