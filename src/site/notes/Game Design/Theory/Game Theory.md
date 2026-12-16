---
{"dg-publish":true,"permalink":"/game-design/theory/game-theory/","dg-note-properties":{}}
---

> **Status: Early Development.** This section is a study map for the mathematical field of game theory and how game designers can use it. Some topics below are planned for future development.

Imagine two players choosing whether to attack or defend. Each player's best choice depends on what the other does. Game theory gives us tools for describing those decisions, the outcomes and the incentives behind them. For the design work beyond formal models, see [[Game Design/Multiplayer Design/Multiplayer Cooperative and Competitive Design\|multiplayer design]].

It isn't a synonym for game design theory. Game theory models strategic interaction between decision-makers. Game design also includes level design, game feel, narrative, accessibility and many other problems that a payoff model alone cannot solve. If you're looking for general design frameworks rather than strategic models, start with [[Game Design/Frameworks & Models/Frameworks and Models\|Frameworks & Models]]. For single-player decisions and ordinary system optimization without strategic interaction, see [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful decisions]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|balancing and tuning]].

Start with the definition and basic concepts below, then look at the case studies. For a useful formal starting point, identify the players, their available strategies, the information they have, and the payoffs they assign to possible outcomes. Treat any prediction as conditional on those assumptions, and test the design in play.

## 1. Introduction to Game Theory

- ### [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance\|Definition and Importance in Video Games]]
    - Learn the components of a strategic model and when it can help analyze a design.

- ### [[Game Design/Theory/Brief History of Game Theory in Game Design\|Brief History of Game Theory in Game Design]]
    - Trace the development of mathematical game theory and its application to games, without confusing the two histories.

## 2. Fundamental Concepts of Game Theory

- ### [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]]
    - Study stable strategy profiles where no player can gain by changing their strategy alone. Equilibrium is not a guarantee of fairness or a prediction of actual behavior.

- ### [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]]
    - Compare fixed-sum payoff models with games where the total payoff can vary.

- ### [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]]
    - Understand the distinction between formal coalitional models and individual strategic choices, including cooperation without binding agreements.

- ### [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]]
    - Explore how future encounters, information and incentives can change decisions.

## 3. Player Decision-Making

- ### Understanding Player Psychology
    - Explore [[Game Design/Multiplayer Design/Social Systems and Player Behavior\|player behavior]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]]. Two players may value the same outcome differently: one values rank, another wants to practice a new strategy. Ask what each player believes and values before assuming that a different choice is irrational. The [[Game Design/Theory/Case Studies/Among Us - Game Theory|Among Us case study]] distinguishes observed evidence from confidence.

- ### Risk and Reward in Games
    - Start with [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected outcomes]] and [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|trade-offs]]. Expected utility depends on the value assigned to an outcome, not merely its numerical reward. A player may prefer a reliable result to a larger uncertain one. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/Candy Crush Saga - Game Theory|Candy Crush Saga case study]] illustrates how a completion threshold can change the preferred action.

- ### Impact of Game Mechanics on Decision-Making
    - See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful decisions]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] for information, resources, timing and constraints.

## 4. Strategy Development and Implementation

- ### Building and Balancing Game Strategies
    - Study [[Game Design/Theory/Nash Equilibrium\|best responses and dominant strategies]] alongside [[Game Design/Combat Design/Defense and Counterplay\|counterplay]].

- ### Adaptive Strategies in Multiplayer Games
    - Start with [[Game Design/Theory/Repeated Games and Strategies\|repeated games]] and [[Game Design/Live Game Design and Operations/Live Balance Changes and Player Trust\|live balance changes]]. An opponent who observes your repeated behavior can change their response. A counter can become less valuable once the original strategy becomes uncommon. Record choices by matchup and experience instead of interpreting a changing aggregate selection rate as proof of equilibrium.

- ### Examples of Strategic Gameplay in Popular Games
    - Explore the [[Game Design/Theory/Analysis of Successful Game Designs\|case studies]] for worked examples with explicit players, choices and payoffs.

## 5. Game Balancing Through Game Theory

- ### Ensuring Fair Play and Competitiveness
    - Compare [[Game Design/Multiplayer Design/Competitive Integrity\|competitive integrity]] with [[Game Design/Multiplayer Design/Competitive Game Mechanics\|competitive mechanics]] and the strategic models above.

- ### Balancing Game Mechanics and Player Abilities
    - Start with [[Game Design/Combat Design/Combat Balancing and Tuning\|combat balancing]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|mechanic tuning]]. Measure whether a counter is available, understood and executable. A move that theoretically beats another may not be a practical response at the intended skill level. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/Mario Kart - Game Theory|Mario Kart case study]] explores the time available for counterplay.

- ### Case Studies of Game Balancing
    - Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] to test a change in one of the [[Game Design/Theory/Analysis of Successful Game Designs\|case-study models]].

## 6. Economic Models and Resource Management

- ### Economic Systems in Game Design
    - Start with [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals\|economy fundamentals]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]].

- ### Trade, Auctions, and Resource Allocation
    - See [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|scarcity and resource allocation]]. A trade can benefit both participants, even when their preferred prices differ. Compare each player’s alternatives if no agreement occurs. Treat bidding rules, information disclosure and settlement as design choices, rather than assuming that an auction will always produce a fair price.

- ### Player Interaction through Economic Models
    - See [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|economy exploits]] and [[Game Design/Multiplayer Design/Shared Objectives and Resources\|shared resources]]. If one player knows an item’s condition and the other does not, the usefulness of a price depends on what the buyer can verify. Define what information is public, how ownership transfers and how mistakes are resolved. See [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership|shared ownership]].

## 7. Artificial Intelligence and Game Theory

- ### AI Decision Making in Games
    - Start with [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|AI decision making]] for the distinction between strategic models and other approaches to AI behavior.

- ### Designing Intelligent and Adaptive AI Opponents
    - Use the [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|AI behavior practice exercise]] to test opponent behavior. An adaptive opponent needs observable inputs and a bounded set of responses. Separate discovering the player’s pattern from deciding how the opponent should react. Test whether the response is readable and still allows the player to learn.

- ### Future Trends in AI and Game Design
    - Strategic search is useful when another participant’s response matters. Its computational cost grows with the choices and depth considered. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/Chess - Game Theory|chess case study]] illustrates why search budget matters. Evaluate decision quality, response time and predictability separately.

## 8. Interactive Design Elements Influenced by Game Theory

- ### Branching Narratives and Player Choices
    - A branch is strategic when the consequences depend on another decision-maker’s response. Choosing an existing authored branch is not sufficient. For example, a negotiation can include a credible refusal, while simply choosing which room to visit is a planning decision. See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]].

- ### Dynamic Game Environments
    - See [[Game Design/Theory/Repeated Games and Strategies\|repeated interaction]] and [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Legend of Zelda - Breath of the Wild - Game Theory\|the Breath of the Wild case study]]. A change in terrain, resources or timing can alter the available actions and the value of each response. Recalculate the model when those conditions change instead of reusing the same payoff table.

- ### Player Engagement through Interactive Design
    - A strategic decision can be deep but inaccessible or tedious. Test whether players can identify their options, anticipate responses and learn from the outcome. Measure willingness to try another strategy, not merely time spent playing.

## 9. Case Studies: Game Theory in Action

- ### [[Game Design/Theory/Analysis of Successful Game Designs\|Analysis of Successful Game Designs]]
    - Apply the ideas to selected games as design interpretations, not claims about the developers' methods.

- ### Lessons from Popular Video Games
    - Use the comparison method in [[Game Design/Theory/Analysis of Successful Game Designs\|case-study analysis]] to identify lessons worth testing.

- ### Interviews with Game Designers
    - Planned: add attributed developer interviews where available.

## 10. Future Trends and Innovations in Game Theory and Design

- ### Emerging Technologies and Their Impact
    - When evaluating strategic simulation tools, distinguish a demonstration of a model from a production-ready workflow. Start with a small fixture whose answer you can calculate independently. Assess whether the tool identifies a problem a designer can actually address.

- ### Predictions for Future Game Design
    - Separate possibilities from evidence. A model that predicts a useful strategy under simplified rules may not predict behavior in a live game with different preferences, communication and implementation costs.

- ### Closing Thoughts and Encouragement for Aspiring Designers
    - Start with one consequential choice in a familiar game, then change one payoff or information rule. Explain how the model’s prediction changes and compare it with a playtest. Use the [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance#Record the assumptions before solving|model card]] to keep track of assumptions.

## 11. Additional Resources

- #### Glossary of Game Theory Terms
    - **Player:** a modeled decision-maker. **Strategy:** a complete plan for available decisions. **Payoff:** the value assigned to an outcome. **Best response:** a strategy that maximizes payoff given others’ strategies. **Equilibrium:** a profile of strategies satisfying a specified stability condition. **Information:** what a player knows when choosing. A [[Game Design/Theory/Nash Equilibrium|Nash equilibrium]] is one particular equilibrium concept.

- #### Further Reading and Resources
    - Start with John Nash's 1950 paper and Martin Osborne's introductory text. Further citations appear in individual concept pages.

- #### Game Theory Software and Tools
    - Start with [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|spreadsheet models]] and [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|simulation]]. A dedicated comparison of equilibrium-solving tools is planned.

## Pick a model based on the problem you're trying to solve

If you're new to strategic models, don't try to read the entire history before applying one. Start with a design problem you can describe in a few sentences and pick the smallest model that captures it.

| If you're asking... | Start here |
|---|---|
| Is there an option that beats every other choice? | [[Game Design/Theory/Nash Equilibrium\|Best responses and equilibrium]] |
| Can both sides benefit from the same outcome? | [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Payoff structures]] |
| Would a smaller group leave for a better reward? | [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Coalitions and agreements]] |
| Does today's choice change tomorrow's behavior? | [[Game Design/Theory/Repeated Games and Strategies\|Repeated interaction]] |
| Is the player making a choice under uncertainty without a strategic opponent? | [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|Expected value and outcome distributions]] |
| Does the player know enough to make the choice? | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] |

Build a small payoff table, then give those choices to two testers. Write down their understanding of the situation before showing the calculated result. If their behavior differs from the model, find out whether they valued different things, misunderstood a rule or found an option you hadn't considered.

For hands-on practice, start with the [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|multiplayer design practice exercise]] or the [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|social design practice exercise]]. The [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|game mathematics practice exercise]] is useful if the calculations themselves are unfamiliar.

### Look beyond a simultaneous payoff table

- [[Game Design/Theory/Nash Equilibrium#A threat can appear stable until someone tests it|Credible threats]]: An opponent can react after you commit.
- [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance#Make a decision with incomplete information|Incomplete information]]: A cue changes what you believe about an opponent.
- [[Game Design/Theory/Cooperative vs. Non-Cooperative Games#Allocate a reward when each role contributes differently|Coalition allocation]]: Specialized roles create unequal contributions.
- [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games#Include the cost of competing|Net payoffs]]: Fighting consumes some of the prize's value.
- [[Game Design/Theory/Repeated Games and Strategies#Does knowing the final round change the strategy?|Finite repetition]]: Everyone knows the match is about to end.

The exercises use fictional values so you can change one assumption at a time. For a project, replace them with documented rules and evidence from the actual game. The [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance#Record the assumptions before solving|model card]] gives you a place to start.

## Further Reading

- Osborne, Martin J., and Ariel Rubinstein (1994). [*A Course in Game Theory*](https://www.economics.utoronto.ca/osborne/cgt/). Authorized electronic-access site; use the [table of contents](https://www.economics.utoronto.ca/osborne/cgt/TOC.html) to locate chapters 2–3 for strategic and mixed strategies, 6 for sequential decisions, 8 for repeated games and 13–14 for coalitional models.

- Osborne, Martin J. (2004). [*An Introduction to Game Theory*](https://www.economics.utoronto.ca/osborne/igt/). Oxford University Press. The author's companion page identifies the introductory level, prerequisites and reading sequence.
- Nash, John F. (1950). [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48). Proceedings of the National Academy of Sciences, 36(1), 48-49.

## Decide what belongs in the model before choosing the mathematics

Suppose you're designing a cooperative extraction game. A team must choose when to leave a dangerous area. Consider three versions of that decision.

| Situation | Useful starting model |
|---|---|
| A single player chooses a route with a known hazard probability | Decision under uncertainty |
| Two players choose independently whether to wait for one another | Strategic interaction |
| A team leader assigns everyone to routes to minimize total travel time | Constrained optimization |

The activity looks similar in all three cases. What changes is who makes the decision, what the outcome depends on, and whether another decision-maker can respond. If the hazard itself learns and responds to the player's choices, the first model may need to change. If teammates cannot actually follow the leader's assignment, the third model has omitted a relevant constraint.

Before choosing a mathematical technique, write a sentence identifying the decision you want to improve. Then identify the smallest unit that can make an independent choice. A team can be treated as one player in a match-level model without assuming its members share identical objectives in a separate contribution model.

Try the same exercise on a feature you are developing. Make one assumption explicit, remove it, and identify whether the existing model still answers your question. See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] and [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance#Record the assumptions before solving|the model card]].
