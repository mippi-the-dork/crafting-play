---
{"dg-publish":true,"permalink":"/game-design/theory/analysis-of-successful-game-designs/","dg-note-properties":{}}
---

> **Status: Under Review.** The case studies are working analyses, not claims about the developers' original intent or proof of what caused a game's commercial success.

Pick a game you know well. What decisions do you make repeatedly? What changes when someone else makes a decision? And what makes you want to try again? Those questions are related, but they don't all belong to the same field of study. [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|Playtesting fundamentals]] distinguishes observed play from conclusions drawn about the design.

[[Game Design/Theory/Game Theory\|Game Theory]] provides tools for analyzing strategic interaction, where the outcome depends on the choices of multiple decision-makers. It doesn't explain every reason a game works. Use the right tool for the design problem.

[[Game Design/Learning Game Design/Reading Game Design Research\|Reading Game Design Research]] explains how to distinguish documented game rules from design interpretations and hypothetical payoff models.

## Game Theory Principles in Successful Games

### Understanding the Core Concepts

#### Strategic Balance

Balance isn't a synonym for equilibrium. In game theory, a [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] describes a set of strategies where no player can benefit by changing their own strategy alone, given everybody else's choices. A game can have an equilibrium that's boring, unfair or hard to reach.

| Design concern | What to examine |
|---|---|
| Difficulty and reward | Does the challenge match the intended audience? Scaling RPG enemies may help preserve challenge but can also flatten the feeling of progression. |
| Risk-reward | In #Dark_Souls, committing to an attack creates an opening for punishment. Recovery time, damage and enemy behavior shape whether the commitment pays off. |
| Competitive balance | In #League_of_Legends, a champion's value depends on the matchup, team composition, skill level and game state. A 50% win rate alone doesn't establish fairness. |
| Accessibility and depth | #Chess has a relatively compact ruleset but enormous strategic depth. Learning the legal moves isn't the same as learning to play well. |

If an opponent reacts to a choice, model their possible responses. If the problem is a jump that's hard to time, measure inputs, timing and feedback instead.

#### Player Psychology

Players can care about winning, exploring, socializing, storytelling or expressing themselves, sometimes in the same session. See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] for a way to turn those interests into design goals.

- #World_of_Warcraft supports group mastery, exploration and social play.
- #Candy_Crush_Saga provides rapid feedback and progress toward puzzle goals. A reward isn't necessarily a positive feedback loop in the systems sense. A reinforcing loop amplifies a change, such as a lead creating resources that make further leads easier.
- #The_Last_of_Us uses characters and narrative stakes to give actions emotional context.
- #Among_Us creates social situations where trust, suspicion and deception change the value of a decision.
- #Minecraft gives players tools for building and personal expression.

Treat these as design observations, not fixed player categories or evidence that every player responds the same way.

### Key Elements of Successful Game Designs

#### Engaging Gameplay Mechanics

#The_Legend_of_Zelda: Breath of the Wild allows players to combine physical and environmental rules when solving problems. That's systemic design. When no strategic opponent is present, decision theory or ordinary problem-solving may describe the situation better than game theory.

#Dark_Souls asks players to read enemy behavior, manage stamina and commit to actions. A local model of attack and counterattack can be useful if it captures an actual strategic interaction, but the feel of the combat also depends on timing and animation feedback.

#Portal teaches the player to reason about space with a consistent set of rules. Its central puzzles are a good study in mechanic teaching and spatial reasoning, not proof that formal game theory drove its development.

#### Dynamic Multiplayer Interactions

In #Fortnite, the shrinking playable area changes the value of routes and positions as other players move. In #Overwatch, the value of a team composition changes with the map and opponents. In #Among_Us, information is unevenly distributed across roles, and what players tell each other changes their decisions.

Each provides a useful strategic question. Define the mode, rules, participants and information available before assigning payoffs.

## Case Studies: Highly Successful Games

These examples were selected for their teaching value, not ranked by sales or measured design quality. The former upcoming studies now have first drafts. They still need deeper research, examples and review.

| Study | Design question | Maturity |
|---|---|---|
| [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Legend of Zelda - Breath of the Wild - Game Theory\|The Legend of Zelda - Breath of the Wild - Game Theory]] | How systems combine and when an opponent model is useful | First draft |
| [[Game Design/Theory/Case Studies/Upcoming Case Studies/Fortnite - Game Theory\|Fortnite - Game Theory]] | Route choice and competition over resources | First draft |
| [[Game Design/Theory/Case Studies/Upcoming Case Studies/World of Warcraft - Game Theory\|World of Warcraft - Game Theory]] | Group coordination and personal incentives | First draft |
| [[Game Design/Theory/Case Studies/Upcoming Case Studies/Chess - Game Theory\|Chess - Game Theory]] | Perfect information and opposing outcomes | First draft |
| #The_Sims [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Sims - Game Theory\|The Sims - Game Theory]] | Time, needs and shared objects | First draft |
| [[Game Design/Theory/Case Studies/Minecraft - Game Theory\|Minecraft - Game Theory]] | Emergence, commons and server rules | Developed study |
| [[Game Design/Theory/Case Studies/Upcoming Case Studies/League of Legends - Game Theory\|League of Legends - Game Theory]] | Team coordination and local incentives | First draft |
| #Call_of_Duty [[Game Design/Theory/Case Studies/Call of Duty - Game Theory\|Call of Duty - Game Theory]] | Map control and team objectives | Developed study |
| #Civilization [[Game Design/Theory/Case Studies/Upcoming Case Studies/Civilization - Game Theory\|Civilization - Game Theory]] | Diplomacy, opportunity cost and victory conditions | First draft |
| [[Game Design/Theory/Case Studies/Among Us - Game Theory\|Among Us - Game Theory]] | Hidden roles, bluffing and trust | Developed study |
| [[Game Design/Theory/Case Studies/Upcoming Case Studies/Candy Crush Saga - Game Theory\|Candy Crush Saga - Game Theory]] | Chance, planning and reward design | First draft |
| #Mario_Kart [[Game Design/Theory/Case Studies/Upcoming Case Studies/Mario Kart - Game Theory\|Mario Kart - Game Theory]] | Item counterplay and position-dependent opportunities | First draft |

### Brief Analyses of Game Theory Application in These Games

#### Balancing and Reward Systems

In Fortnite Battle Royale, players may choose between a crowded loot location and a quieter route. The best choice depends partly on where others land. In League of Legends, champion, item and objective changes can alter the relative value of strategies. Patch results need to be examined by context, not just averaged across everyone.

Distinguish an incentive (what makes an action attractive) from a reward (what the game gives afterward). A reward can create incentives that undermine team play if players earn more for individual stats than helping their team.

#### Player Interaction and Strategy

Among Us is useful for studying information and signaling. Players make decisions based on observed actions and claims that may be truthful or deceptive. World of Warcraft group encounters are useful for studying coordination and contributions toward a shared goal. Formal cooperative game theory has a more specific meaning than teammates cooperating. See [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]].

#### Resource Management and Decision Making

Civilization games ask players to trade immediate production for future advantages while considering rival civilizations. The Sims asks players to allocate limited time and manage needs. Some Sims interactions can be modeled as coordination problems, but budgeting time alone is a decision problem, not necessarily a strategic game.

## Best Practices Derived from Successful Games

### Integrating Game Theory Effectively

#### Balancing Challenge and Skill

Difficulty options and dynamic difficulty adjustment can be useful when they serve the intended experience. In a racing game, changing an AI opponent's behavior can keep a race close, but invisible assistance can also undermine trust. Skill-based matchmaking can help find comparable competitors, subject to queue time, connection quality, parties and the game mode. Neither guarantees a fair match.

#Celeste illustrates how individual challenges can teach skills that later rooms combine. Look at where players fail, whether they understood the obstacle, and whether they improve on another attempt.

#### Encouraging Diverse Play Styles

Different roles, loadouts and approaches can support different player goals. #Minecraft offers distinct modes, and #Mass_Effect offers decisions that influence parts of the story. Each option comes with testing, content and maintenance costs. Don't add a mode or branch solely to claim variety.

#### Adaptive and Responsive Game Design

For live games such as Fortnite or Overwatch, seasonal events, balance patches and new content can change what players consider worthwhile. Measure the effects of each change where possible. Community feedback tells you what players noticed or care about. Telemetry tells you what the instrumented behavior was. Neither alone explains why it happened.

| Question | Practical check |
|---|---|
| Does one choice crowd out others? | Compare usage and outcomes across matchups and skill bands. |
| Did the patch change the intended behavior? | Compare comparable pre- and post-patch conditions and note other changes. |
| Are players avoiding a feature? | Watch them try it. Ask why they stopped. |
| Do events improve variety or create pressure? | Track opt-outs, return behavior and player reports, not just participation. |

### Leveraging Player Psychology

#### Understanding Player Motivations

#Dark_Souls supports mastery through repeated attempts and difficult victories. #The_Elder_Scrolls V: Skyrim offers places and quests players can discover at their own pace. #Final_Fantasy_XIV provides social and cooperative activities. #The_Witcher 3: Wild Hunt offers character-driven quests and role-playing decisions.

Look for the specific actions that support the experience instead of assuming all players of an RPG want the same thing.

#### Creating Immersive Experiences

Story choices in Mass Effect can carry consequences across games. Environmental details in #Bioshock_Infinite communicate parts of its setting without stopping play for exposition. #Red_Dead_Redemption_2 uses animation, sound and world responses to build a sense of place. The Last of Us gives players reasons to care about what happens to characters. Immediate action feedback and longer progression can support immersion too, but an immersion-breaking interface or grind can undo those effects.

**Try this on your own game.** Use two cases above to identify one decision players make, the information they use and the payoff they expect. Write a competing explanation for why the feature works. If your explanation is strategic, sketch a small payoff matrix and state its assumptions. If it concerns feel, narrative or learning, choose a playtest that can distinguish those explanations. Use [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy Workbook]] to record the observation, evidence and limits.

## Compare the decision, not the reputation of the game

A useful case study starts with a specific question. For example, why would someone commit to a shared task when they aren't sure their teammate will help?

| Case | What makes cooperation uncertain? | Possible design lever |
|---|---|---|
| [[Game Design/Theory/Case Studies/Upcoming Case Studies/League of Legends - Game Theory\|League of Legends]] | A teammate may prefer another objective or arrive late | Coordination cues and timing |
| [[Game Design/Theory/Case Studies/Among Us - Game Theory\|Among Us]] | Another player may have opposing goals that aren't known | Evidence and communication |
| [[Game Design/Theory/Case Studies/Upcoming Case Studies/World of Warcraft - Game Theory\|World of Warcraft]] | Individual priorities may conflict with group responsibilities | Contribution rules and feedback |

These are different problems even though they all involve cooperation. More information may help teammates coordinate. In a social deduction game, removing too much uncertainty may undermine the reason to talk to each other.

When you write your own analysis, try separating what you observed from what you inferred.

- **Situation:** What were the game state, mode, version and available actions?
- **Observation:** What did each player actually do?
- **Interpretation:** What incentive or information could explain that behavior?
- **Alternative explanation:** Could experience, input difficulty or a confusing cue explain the same behavior?
- **Test:** Which isolated rule change would let you compare the explanations?

A popular game isn't evidence that any one mechanic caused its success. Use the case study to form a design hypothesis you can investigate, not as proof that you should copy the mechanic.

See [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|design hypotheses]], [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observing behavior]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]].

### Further reading

- Martin J. Osborne, *An Introduction to Game Theory* (2004).
- Katie Salen and Eric Zimmerman, [*Rules of Play: Game Design Fundamentals*](https://mitpress.mit.edu/9780262240451/rules-of-play/) (2003).
- Robin Hunicke, Marc LeBlanc and Robert Zubek, [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/) (2004).
- The individual case studies list sources for the game-specific rules and their illustrative models.
