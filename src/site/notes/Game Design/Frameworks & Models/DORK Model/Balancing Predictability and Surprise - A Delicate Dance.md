---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/balancing-predictability-and-surprise-a-delicate-dance/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is supporting guidance for the [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]], especially Reliable Consistency and Kairos Moments.

A predictable action can produce a surprising result. A fire source ignites dry wood, the burning wood blocks a route, and smoke draws a guard to the player. Each rule might be familiar, but the situation they create together is new. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Legend of Zelda - Breath of the Wild - Game Theory\|Breath of the Wild case study]] is a practical example of making combinations surprising without requiring every rule to be unpredictable.

Predictability and surprise aren't opposite ends of a single slider. You can have reliable rules and unpredictable outcomes at the same time. That's often what makes a systemic game worth experimenting with. [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|Randomness and uncertainty]] examines how predictable rules can produce uncertain decisions and outcomes.

## What should be predictable?

Players need enough knowledge to form plans, act deliberately and learn from the result. A strategy player may know how far a unit can move without knowing how an opponent will respond.

| Type of predictability | Example |
| --- | --- |
| Input and action | The same valid input requests the same action in comparable contexts. |
| Rules | A dry wooden object can ignite when exposed to a particular heat source. |
| State | A visible gate is open, closed or locked. |
| Outcome range | The player knows which possible outcomes a random draw can produce. |
| Expectations about opposition | An opponent follows recognizable rules, but can choose different actions. |

Predictability doesn't mean the most likely outcome must always happen. A player can make an informed decision about a risk without knowing whether the risk will pay off.

See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] for the communication and mental-model aspects of this problem.

## Sources of surprise

| Type | Example | What makes it useful |
| --- | --- | --- |
| Discovery | A new route through a familiar space. | Changes what the player understands or can do. |
| Emergent interaction | Two familiar mechanics create an unexpected result. | Can be understood through the rules already in play. |
| Random event | A new weather condition affects a resource plan. | Provides a meaningful change within an understandable set of possibilities. |
| Opponent behavior | An enemy uses a previously unseen tactic. | Gives the player an opportunity to learn or respond. |
| Narrative reveal | A character's earlier action acquires a different meaning. | Changes the player's interpretation of established events. |
| Rule exception | A special material reacts differently to fire. | The exception has a purpose and can be distinguished from the familiar rule. |

An adventure game's plot twist can surprise a player without changing the basic interaction rules. An unfamiliar enemy may create interest through a constraint or ability the player hasn't encountered. These are different design tools.

Peter Howell's [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536) (2011) explores the deliberate disruption of learned expectations. Use [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] to examine how a particular convention creates an expectation and how the design can challenge it.

## The social contract

When deciding how far to depart from an established pattern, look at which expectations the game asks the player to rely on. A door that normally contains supplies may contain a threat this time. If the player's dodge stops responding halfway through the encounter without a recognizable reason, the problem is different.

The first event changes an expected outcome. The second undermines a learned action unless the game establishes a deliberate state that explains it.

The social contract is a working idea within DORK's discussion of trust and consistency, not a demand that no rule can ever change. See [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]].

## A worked strategy example

Imagine a turn-based tactics game. Players learn that units have movement ranges and can take cover behind physical obstacles. The design team wants to introduce a new enemy that destroys cover.

| Stage | Design decision |
| --- | --- |
| Establish | Let players learn how normal cover works through earlier encounters. |
| Introduce | Present the new enemy and a credible indication of its destructive capability. |
| Challenge | Build an encounter where relying on cover alone is risky. |
| Respond | Preserve alternative ways to protect or reposition units. |
| Resolve | Show which cover was destroyed and allow players to use the new knowledge later. |

The surprise doesn't need to be hidden until the player loses a unit. It could be interesting to anticipate the attack and change plans. On the other hand, the first unexpected destruction might serve an intentional learning moment if the stakes and recovery are appropriate.

## Balancing the experience

There isn't a universal mix of predictable and surprising events. Some players enjoy predictable patterns because executing or optimizing them is satisfying. Others value exploration and discovery. A particular game might use long periods of familiarity, short bursts of novelty or an unusual rule from the beginning.

Consider the timing of a surprise, what information the player has, the cost of being wrong and the opportunity to adapt. A surprising weather shift in a simulation may work when the player has time to change their strategy. The same shift could feel unfair if its consequences are immediate, irreversible and unrelated to any recognizable rule.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|Emotional Pacing - Crafting Dynamic Player Experiences]] for the timing of changes and [[Game Design/Frameworks & Models/Emotioneering Model/Primary and Secondary Emotions\|Primary and Secondary Emotions]] for distinguishing surprise from excitement, fear or amusement.

During playtests ask what players expected to happen before explaining the result. If a surprise doesn't work, investigate whether the player formed the required expectation, recognized what changed and had a meaningful way to interpret or respond to it.

### A predictable rule can support an unpredictable result

In a tactical encounter, let an enemy select one of two clearly telegraphed attack patterns. The player knows how to respond to each, but doesn't know in advance which will occur. The uncertainty concerns the situation, not whether the controls will work.

Now make the same telegraph sometimes resolve into the opposite attack with no further information. The player can no longer reliably choose the response they learned. That might serve a specific deception mechanic if the game establishes how deception works, but it also risks making both observations useless.

Compare the two versions without changing the enemy's damage or attack frequency. Ask players what they expected before acting and how they would respond next time. If they can explain a new rule after the deception, it may have expanded their understanding. If they say the cue can't be trusted at all, investigate whether you've removed the basis for a meaningful decision. See [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]].


## Decide which uncertainty belongs to the decision

Imagine two routes through a fictional archive. One contains a known obstacle; the other contains a hazard selected from two possible types. Before entering either route, the player can inspect which protective tools are available.

| Information | Established before the choice | Revealed later |
|---|---|---|
| Tool behavior | Which hazard each tool counters | Whether the player executes the response correctly |
| Route rule | The unknown route contains one of two hazards | Which hazard is present |
| Consequence | Entering commits the player to the route | The resulting time and resource cost |

The player does not need to know the selected hazard beforehand to make a meaningful choice. They do need to understand what uncertainty they are accepting. If the protective tool sometimes fails against its designated hazard without an established exception, the uncertainty has moved from the situation into the rule itself.

Compare predictions before entering and after encountering the hazard. Ask whether the result gives the player a useful basis for a later decision. Use [[Game Design/Frameworks & Models/DORK Model/Navigating Genre Conventions|genre conventions]] when prior experience supplies expectations, and [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust|player trust]] when the game contradicts an established commitment.
