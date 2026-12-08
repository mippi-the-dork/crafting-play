---
{"dg-publish":true,"permalink":"/game-design/theory/game-theory/","dg-note-properties":{}}
---

> **Status: Overview.** This section is a study map for the mathematical field of game theory and how game designers can use it. Some topics below are planned for future development.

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
    - Explore [[Game Design/Multiplayer Design/Social Systems and Player Behavior\|player behavior]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]]. A dedicated treatment of strategic preferences and biases is planned.

- ### Risk and Reward in Games
    - Start with [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected outcomes]] and [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|trade-offs]]. Further work will address risk preferences in strategic models.

- ### Impact of Game Mechanics on Decision-Making
    - See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful decisions]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] for information, resources, timing and constraints.

## 4. Strategy Development and Implementation

- ### Building and Balancing Game Strategies
    - Study [[Game Design/Theory/Nash Equilibrium\|best responses and dominant strategies]] alongside [[Game Design/Combat Design/Defense and Counterplay\|counterplay]].

- ### Adaptive Strategies in Multiplayer Games
    - Start with [[Game Design/Theory/Repeated Games and Strategies\|repeated games]] and [[Game Design/Live Game Design and Operations/Live Balance Changes and Player Trust\|live balance changes]]. Further work will address changing strategies over time.

- ### Examples of Strategic Gameplay in Popular Games
    - Explore the [[Game Design/Theory/Analysis of Successful Game Designs\|case studies]] for worked examples with explicit players, choices and payoffs.

## 5. Game Balancing Through Game Theory

- ### Ensuring Fair Play and Competitiveness
    - Compare [[Game Design/Multiplayer Design/Competitive Integrity\|competitive integrity]] with [[Game Design/Multiplayer Design/Competitive Game Mechanics\|competitive mechanics]] and the strategic models above.

- ### Balancing Game Mechanics and Player Abilities
    - Start with [[Game Design/Combat Design/Combat Balancing and Tuning\|combat balancing]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|mechanic tuning]]. A dedicated treatment of strategic matchups across skill levels is planned.

- ### Case Studies of Game Balancing
    - Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] to test a change in one of the [[Game Design/Theory/Analysis of Successful Game Designs\|case-study models]].

## 6. Economic Models and Resource Management

- ### Economic Systems in Game Design
    - Start with [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals\|economy fundamentals]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]].

- ### Trade, Auctions, and Resource Allocation
    - See [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|scarcity and resource allocation]]. A dedicated treatment of bargaining and auctions is planned.

- ### Player Interaction through Economic Models
    - See [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|economy exploits]] and [[Game Design/Multiplayer Design/Shared Objectives and Resources\|shared resources]]. Further work will address asymmetric information in trade.

## 7. Artificial Intelligence and Game Theory

- ### AI Decision Making in Games
    - Start with [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|AI decision making]] for the distinction between strategic models and other approaches to AI behavior.

- ### Designing Intelligent and Adaptive AI Opponents
    - Use the [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|AI behavior practice exercise]] to test opponent behavior. A dedicated treatment of adaptive strategic opponents is planned.

- ### Future Trends in AI and Game Design
    - Planned: examine game-theoretic AI research and its practical limits.

## 8. Interactive Design Elements Influenced by Game Theory

- ### Branching Narratives and Player Choices
    - Planned: distinguish strategic interaction between characters from ordinary branching choices. See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]].

- ### Dynamic Game Environments
    - See [[Game Design/Theory/Repeated Games and Strategies\|repeated interaction]] and [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Legend of Zelda - Breath of the Wild - Game Theory\|the Breath of the Wild case study]]. Further work will address state-dependent strategic models.

- ### Player Engagement through Interactive Design
    - Planned: investigate how strategic choices affect behavior, without assuming they produce engagement.

## 9. Case Studies: Game Theory in Action

- ### [[Game Design/Theory/Analysis of Successful Game Designs\|Analysis of Successful Game Designs]]
    - Apply the ideas to selected games as design interpretations, not claims about the developers' methods.

- ### Lessons from Popular Video Games
    - Use the comparison method in [[Game Design/Theory/Analysis of Successful Game Designs\|case-study analysis]] to identify lessons worth testing.

- ### Interviews with Game Designers
    - Planned: add attributed developer interviews where available.

## 10. Future Trends and Innovations in Game Theory and Design

- ### Emerging Technologies and Their Impact
    - Planned: examine emerging research and tools with evidence of practical benefits.

- ### Predictions for Future Game Design
    - Planned: distinguish predictions from demonstrated results.

- ### Closing Thoughts and Encouragement for Aspiring Designers
    - Planned: collect study and practice suggestions.

## 11. Additional Resources

- #### Glossary of Game Theory Terms
    - Planned: define common terms. Start with players, strategies, information, payoffs, best responses and equilibrium.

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

- Osborne, Martin J., and Ariel Rubinstein (1994). [*A Course in Game Theory*](https://www.economics.utoronto.ca/osborne/cgt/). Authorized electronic-access site; see the chapters on strategic and extensive games.

- Osborne, Martin J. (2004). *An Introduction to Game Theory*. Oxford University Press.
- Nash, John F. (1950). [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48). Proceedings of the National Academy of Sciences, 36(1), 48-49.
