---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/octalysis-framework/octalysis-framework/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page explains Yu-kai Chou's published gamification framework, with Crafting Play applications to game design. The audit prompts are design tools, not psychological measurements.

Octalysis is a gamification framework developed by Yu-kai Chou. It looks at eight proposed reasons people engage with an activity, from the satisfaction of learning something to the desire to avoid losing something they value. For group incentives and their unwanted pressures, see [[Game Design/Multiplayer Design/Social Systems and Player Behavior\|social systems]].

The distinction Chou makes between function-focused and human-focused design is a useful starting point. A progression system can work exactly as specified and still give players no good reason to care about it. Before adding another reward track, look at what the player gets out of the activity itself. [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward design]] distinguishes what makes an activity worth doing from what makes its payout attractive.

Although Octalysis was developed for gamification and behavioral design, it can be applied to video games too. A game doesn't need to be a live service, have an experience bar or even track progress to use it. Think of the framework as a vocabulary for examining motivation, not a proven taxonomy of all human motives or a formula for increasing retention. For a psychological theory backed by research on video games, compare it with the [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]].

## Use this model for a specific question

**Design question:** What makes an activity worth returning to, and what unwanted pressure does it create?

**Practical approach:** Describe the activity without its external rewards, then compare why a player might participate with and without those incentives. Examine the cost of declining participation.

**Limit:** An informal motivation audit does not establish a psychological score or predict retention.

For the next practical step, see [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement|Retention and Healthy Engagement]]. This short review method is a Crafting Play application, not an additional component of the published model.

### Evaluate an incentive and the cost of declining it separately

Imagine adding an optional rescue mastery challenge to Floodline Rescue. Compare it with a second proposal that removes an earned bonus when a player declines to repeat the encounter. Both might change participation, but they create different consequences for stopping.

| Proposal | Opportunity | Cost of declining |
|---|---|---|
| Original rescue | Make a meaningful route decision | No additional penalty beyond the encounter rules |
| Optional mastery | Demonstrate successful use of both routes across attempts | Forego the optional achievement |
| Repeat-or-lose bonus | Preserve an already earned bonus through repeated play | Lose the specified bonus |

This is an original incentive comparison, not a claim that Chou's drives predict the participation rate. Record what players report valuing, whether they understand the conditions and whether they can stop without unwanted pressure. Keep earned rewards and prospective rewards distinct when describing the cost.

Use [[Game Design/Frameworks & Models/PENS Model/PENS Model|PENS]] for questions about experienced need satisfaction and [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement|healthy engagement]] for evaluating whether return behavior serves the intended experience.

## The eight core drives

Chou arranges the drives around an octagon. Each drive has a number, which is useful shorthand when discussing systems with the team.

| Core drive | What motivates the activity | Example |
| --- | --- | --- |
| CD1: Epic Meaning & Calling | Taking part in something that matters beyond the immediate task. | Helping a settlement survive. |
| CD2: Development & Accomplishment | Learning, progressing and achieving a goal. | Finally beating a difficult time trial. |
| CD3: Empowerment of Creativity & Feedback | Making something, experimenting and seeing the result. | Constructing a vehicle from available parts. |
| CD4: Ownership & Possession | Caring about, collecting or improving something that feels like yours. | Restoring and customizing a home base. |
| CD5: Social Influence & Relatedness | Connecting with others, helping, competing or learning from them. | A friend teaches you a new tactic. |
| CD6: Scarcity & Impatience | Wanting something that's constrained or currently unavailable. | Deciding which of two routes to explore with limited supplies. |
| CD7: Unpredictability & Curiosity | Wanting to find out what might happen or what lies ahead. | Investigating an unfamiliar sound behind a door. |
| CD8: Loss & Avoidance | Trying to prevent an unwanted outcome or protect something valuable. | Returning safely from an expedition with the supplies you found. |

A mechanic can engage multiple drives. And two players can approach the same mechanic for entirely different reasons. Don't assign a drive just because a feature looks like a familiar example.

### CD1: Epic Meaning & Calling

Players sometimes care about the purpose behind a task more than the material reward. Repairing a bridge can be routine resource collection, or it can restore a route used by characters the player cares about. The difference depends on what the player understands about that world and what they're invested in.

Give players a way to see their contribution matter. This might be something as small as a previously isolated trader arriving in town. It doesn't require a story about saving the world. The meaning has to be supported by the game, not asserted in a quest description.

Watch for the mismatch between the fiction and the loop. If a game calls players protectors but rewards them for ignoring people in need, investigate what the mechanics actually encourage. See [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]].

### CD2: Development & Accomplishment

Players can enjoy becoming better at something and overcoming a challenge. Acknowledging progress can help, but the number going up isn't necessarily the accomplishment.

A fighting game player who learns to punish a predictable attack has gained a skill. An experience bar can mark progression while that skill develops. If the experience bar grants success without requiring the player to learn, these two types of progress can come apart.

Make goals readable and let players understand why they succeeded. Build a way for someone to measure their own improvement, whether that's a time, a replay, a new strategy or the ability to finish an encounter they once struggled with. See [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]].

### CD3: Empowerment of Creativity & Feedback

This drive is about the ability to form an idea, try it and see what happens. Chou calls this a particularly important part of sustained engagement. For game designers, it points to the expressive space within a system and the feedback players need to explore it.

A level designer places a movable object, a heat source and a physical barrier. If the game has consistent rules for these elements, players might find several useful ways to combine them. Each successful experiment teaches them something that can carry into the next room.

Creative play needs enough structure to give experiments meaning. A thousand objects that all behave the same way offer less room for experimentation than ten objects that interact in useful ways. Show the result of an experiment and make it possible to try a different one. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] helps with communicating consistent rules, while [[Game Design/Frameworks & Models/DORK Model/Feedback Loop for Creative Choices\|Feedback Loop for Creative Choices]] looks at this feedback directly.

### CD4: Ownership & Possession

Ownership gives players a reason to care about an item, character, collection or place. Investment can be emotional, practical or both. A damaged sword that a player has repaired and carried across the whole game might matter more to them than the next statistically superior sword.

Give ownership a function. Customization can express a preference, and a collection can encourage exploration. Be careful with systems that turn attachment into a maintenance obligation. A player shouldn't need to log in every day to avoid losing access to something they've purchased or legitimately earned.

### CD5: Social Influence & Relatedness

Social motivation includes belonging, mentorship, recognition, cooperation, competition and the awareness of other people's behavior. These aren't interchangeable. A public leaderboard can encourage a player to improve while making another player feel unwelcome.

Start with the type of social interaction the game needs. A co-op puzzle may benefit from information being split between players. A competitive ladder needs appropriate opposition, fair rules and tools to deal with abuse.

Make it possible to participate without exposing players to unwanted interaction. Moderation, communication settings, reporting and sensible matchmaking are part of the design problem, not just features to add once a community exists.

### CD6: Scarcity & Impatience

Scarcity is about limited availability. In a survival game, a small supply of ammunition can create a meaningful decision about whether to fight or avoid an enemy. Limited room in an inventory can make choosing what to carry interesting.

The constraint needs a design purpose beyond making the player want relief. If the game interrupts normal play with a timer and offers a paid way to remove it, that's a different design from choosing what to spend a limited resource on within a challenge. Look at whether the wait creates a decision or simply prevents one.

Be transparent about availability, limits and real-money costs. Avoid manufactured deadlines and pressure that make it difficult for someone to make a considered decision.

### CD7: Unpredictability & Curiosity

The player wants to discover something that isn't known yet. Curiosity can come from a puzzle's unanswered question, a mysterious character, a fresh arrangement of enemies or a random selection of gameplay tools.

Separate uncertainty about the outcome from uncertainty about the rules. A card game's next draw might be uncertain while its scoring rules remain clear. If the player can't even tell what a card does, it's hard to plan around that randomness.

Repeated random rewards, especially when tied to real-money spending, introduce risks that don't follow from ordinary exploration or procedural variety. Don't treat a higher number of repeat purchases as evidence of a better experience. Provide clear information about costs and odds where relevant, meaningful spending controls, and consider removing paid chance mechanics entirely. See [[Game Design/Genre Dissection/Game Genres/Gambling\|Gambling]] for the distinction between gambling and other game mechanics.

### CD8: Loss & Avoidance

Players may act to avoid damage, losing a match, disappointing a character or forfeiting progress. The stakes can make decisions matter. A reasonably recoverable loss can lead to interesting stories and new plans.

A risk is meaningful when players understand what could happen and have some way to influence it. It doesn't have to be permanent to matter. If a player loses a resource because the game failed to communicate a rule, the loss may only teach them that they can't trust the system.

Distinguish tension within willingly accepted play from pressure to keep playing outside the game. A risky extraction is one thing. Threatening to erase a player's progress because they took a week off is another.

## Reading the octagon

Octalysis uses two axes to describe tendencies in the eight drives. These are conceptual classifications defined by Chou, not biological categories.

| Position | Drives | General tendency in the framework |
| --- | --- | --- |
| Top (White Hat) | CD1, CD2, CD3 | Meaning, achievement, creativity and a sense of control. |
| Middle | CD4, CD5 | Ownership and social influence. Context determines how they feel. |
| Bottom (Black Hat) | CD6, CD7, CD8 | Urgency, uncertainty and avoidance of unwanted outcomes. |
| Left side (Left Brain) | CD2, CD4, CD6 | More extrinsic tendencies, emphasizing progress, possession and constrained availability. |
| Right side (Right Brain) | CD3, CD5, CD7 | More intrinsic tendencies, emphasizing expression, connection and curiosity. |
| Vertical center | CD1, CD8 | Meaning and avoidance occupy the top and bottom center positions. |

### White Hat and Black Hat motivations

White Hat drives are generally framed around experiences of empowerment. Black Hat drives are framed around experiences where the player can feel more urgency or less control. The labels aren't moral verdicts. A horror game uses uncertainty and the desire to survive to create exactly the discomfort its audience is looking for. A system framed around achievement can become coercive if the player is pressured into maintaining a streak.

| Consideration | White Hat tendency | Black Hat tendency |
| --- | --- | --- |
| What draws the player | Purpose, growth, expression | Uncertainty, constrained opportunity, risk |
| Potential design value | Ownership of decisions and meaningful accomplishment | Tension, discovery and consequential choices |
| Failure mode | Worthless achievements, vague purpose or overwhelming choice | Anxiety, unwanted obligation or disproportionate loss |
| Test | Do players independently value what they're doing? | Do they understand the stakes and voluntarily accept them? |

There's no required ratio between the two. An encounter might build fear, uncertainty and risk as it progresses, then offer safety, relief and accomplishment. Investigate whether the player values that experience on their own terms. Don't use the framework to engineer pressure just because it produces a short-term metric increase.

### Left Brain and Right Brain motivations

These are metaphors from the original framework. They do not describe which hemisphere of the brain produces a particular motive. They also don't map exactly to intrinsic and extrinsic motivation as SDT defines those terms.

| Design focus | Examples | Questions |
| --- | --- | --- |
| Progress and possession | Ranks, levels, unlocks, inventories | Does the reward recognize or open up something worthwhile? |
| Expression and experience | Experiments, exploration, social play | Is the activity itself worth doing? |

A reward can introduce someone to an enjoyable activity. For instance, unlocking a building tool could prompt a player to try construction, then the player may keep building because they enjoy experimenting. This is a useful way to think about the bridge between external incentives and intrinsic enjoyment. It isn't a guarantee that a reward will change a player's motive.

If an upgrade only allows a player to do the same task five percent faster, it may create spreadsheet progress without opening new decisions. Try a tool that changes how the player can approach the problem instead.

## Examples from shipped games

These examples apply the framework to observable mechanics. They don't establish intent, prove that a drive caused a game to succeed or tell us how every player feels.

**Minecraft**

- **Observable design:** Players collect materials, build structures and experiment with interacting systems. Survival introduces resource constraints and risks.
- **Possible drives:** CD3, CD4, CD7, CD8, and CD5 in multiplayer.
- **Design question:** Does the game provide enough direction to get started without removing creative options?

**Genshin Impact**

- **Observable design:** Exploration, character progression, limited-time events and a chance-based character and weapon acquisition system coexist.
- **Possible drives:** CD2, CD4, CD6, CD7.
- **Design question:** Separate the value of exploration and combat from purchase incentives and limited-time pressure. Can players comfortably ignore optional systems?

**Escape from Tarkov**

- **Observable design:** Players enter raids with equipment at risk and attempt to extract with items they've acquired.
- **Possible drives:** CD2, CD4, CD7, CD8.
- **Design question:** Do players understand what they stand to lose, why they failed and what they can learn?

**Balatro**

- **Observable design:** Players build combinations from a changing selection of cards and modifiers to meet rising score targets.
- **Possible drives:** CD2, CD3, CD7.
- **Design question:** Can players adapt to random options by making informed decisions, or are outcomes too dependent on inaccessible information?

A useful deconstruction starts with the activity, then identifies the reason different players might value it, the cost of participating and the player's alternatives. The same mechanic can involve multiple drives, including ones that conflict with each other.

## Four experience phases (Level 2 Octalysis)

Chou's second level of the framework examines the drives across four parts of the player's experience. Think of these as a way to break up your analysis, not a fixed schedule every game has to follow.

| Phase | Question | Example design work | Evidence |
| --- | --- | --- | --- |
| Discovery | Why would someone try the game? | Show the actual fantasy and activities in the game accurately. | Expectations match what the player experiences. |
| Onboarding | Can the player understand the game and start interacting? | Teach a usable rule and give the player a safe opportunity to apply it. | Players can explain and use the rule independently. |
| Scaffolding | What supports continued participation once the basics are understood? | Create goals, varied decisions and room to develop skills or relationships. | Players choose worthwhile next steps without constant prompts. |
| Endgame | What interests experienced players after familiar goals are exhausted? | Provide mastery, expression, optional community play or an appropriate ending. | Players can find meaningful goals, or stop satisfied. |

A five-hour single-player game can end. There's nothing wrong with players finishing an experience they enjoyed. A game with ongoing progression may need to revisit onboarding each time it introduces new systems.

A common failure is designing the first ten hours around acquiring upgrades, then removing the only reason to play once the player reaches the cap. Understand whether the activity has value without the upgrade before you start adding new tiers. For more on learning and mastery, see [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]].

## Common failure patterns

| Pattern | Symptom | What to investigate |
| --- | --- | --- |
| Chores trap | Players participate to avoid forfeiting a reward and describe participation as work. | Remove the penalty for absence and test whether the activity has value by itself. |
| Gambling vortex | Chance-based reward pursuit dominates the activity, sometimes alongside escalating spending. | Examine purchase pressure, odds communication and harms. Consider fixed rewards or non-purchased randomness. |
| Artificial scarcity | Players are blocked by a timer or limit unrelated to meaningful play. | Does the constraint support a decision or merely an incentive to pay or return? |
| Empty spreadsheet | Players optimize a numerical upgrade without experiencing new decisions. | Try progression that changes available tactics or provides feedback on actual learning. |
| Progression cliff | Players lose interest immediately after reaching a cap. | Are there meaningful activities beyond the reward track, or is completion the appropriate outcome? |
| Pay-to-win devaluation | Paid advantages undermine the perceived value of skill or time invested. | Preserve fair competition and communicate purchase effects clearly. |
| Unguided sandbox | New players don't know what to try. | Demonstrate a few interaction possibilities, then allow exploration. |
| Toxic social environment | Harassment, exclusion or conflict make participation unpleasant. | Improve moderation and player controls, and review the rules that reward harmful behavior. |

## Auditing a game with Octalysis

1. Define a specific behavior or experience to investigate, such as players completing the tutorial but not trying a second encounter. Collect both behavior and player explanations.
2. Map plausible drives to the actual mechanic and player activity. Note conflicts and competing explanations.
3. Look for reliance on one kind of motive. Is a player making an enjoyable choice, chasing an external outcome, or acting to avoid pressure? Map how this differs across phases and player groups.
4. Make a design change, test it and compare the results. Include measures of satisfaction, fairness and ability to stop alongside activity metrics.

Chou's Octalysis tool uses numerical estimates for the strength of drives. A team can use those estimates to organize discussion, but a drawn octagon or its score isn't a validated measurement of motivation. Document why you assigned each estimate, who made it, and how confident you are. Don't compare scores between games as though they're objective quality rankings.

| Observed pattern | Possible explanation | Next step |
| --- | --- | --- |
| Players collect every reward | Enjoyment of a collection, completion goals or fear of missing out | Ask what would happen if they skipped one. |
| Players stop once rewards run out | Lack of interest in the activity or satisfaction with completion | Observe voluntary play without another reward available. |
| Players avoid co-op | Preference for solo play, poor matchmaking or social anxiety | Ask players about their preference and review the circumstances of disengagement. |
| Players abandon a complex system | Poor onboarding, misaligned goals or uninteresting decisions | Observe them attempting a task and ask them to explain the options. |
| Play sessions become longer | Enjoyment, social commitments, difficulty stopping or confusion | Look at voluntary stopping points and player reports, not duration in isolation. |

See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] for choosing evidence and [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] for organizing an audit.

### Octalysis design review checklist

- [ ] The game offers an activity or purpose players can value independently of rewards.
- [ ] Progress and achievement are understandable and reflect meaningful accomplishments.
- [ ] Players can experiment and receive useful feedback on their decisions.
- [ ] Scarcity and loss have a valid design purpose and the stakes are clear.
- [ ] Chance-based systems don't obscure cost, odds or the player's available alternatives.
- [ ] Players can take breaks and stop without disproportionate penalties or financial pressure.
- [ ] Ownership and progression support interesting decisions rather than only numerical accumulation.
- [ ] Onboarding and social features support informed, safe, voluntary participation.
- [ ] The team checks player explanations and experience across phases, not just participation metrics.

## Combining Octalysis with other frameworks

| Framework | Focus | How to use it alongside Octalysis |
| --- | --- | --- |
| [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] | Mechanics, story, aesthetics and technology | Check whether all design elements support the purpose and incentives presented to players. |
| [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] | Autonomy, competence and relatedness | Test whether the incentive supports those needs or creates pressure that frustrates them. |
| [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] | Actions, gameplay and experience | Trace how a player's action and the game's response connect to the hypothesized drive. |
| [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] | Mechanics, dynamics and aesthetics | Trace how rules create patterns of behavior and experiences that may support a motive. |

These are different frameworks with different origins. Don't merge their categories into a single psychological model. Use the one that helps you formulate a testable question about the problem in front of you.

## Quick diagnostic lenses

| Lens | Question | First thing to inspect |
| --- | --- | --- |
| White Hat and Black Hat | Do players value the activity, or feel trapped by its consequences? | How the game handles participation and stopping. |
| Left Brain and Right Brain | Are rewards separate from the activity, or does play have its own appeal? | What remains when the reward is no longer available. |
| Experience phases | What changes as players become familiar with the game? | Expectations, learning, choices and what happens at completion. |
| CD3 (creative feedback) | Can an informed player express an idea and test it? | Available systemic interactions and how the game communicates their consequences. |

## Floodline Rescue: audit the incentive before adding another one

In the [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue example]], the player chooses between spending a battery to save time or taking the longer bridge and keeping it for later. The rescue already provides several reasons to participate.

Imagine a producer asks for a bonus streak that resets if the player fails to rescue someone. Before adding it, use Octalysis to inspect the motives the feature might support or interfere with.

| Core drive | Possible contribution to the rescue |
|---|---|
| CD1: Epic Meaning and Calling | Helping someone because the situation matters to the player |
| CD2: Development and Accomplishment | Learning the routes and improving execution |
| CD3: Empowerment of Creativity and Feedback | Discovering useful plans and seeing their effects |
| CD5: Social Influence and Relatedness | Coordinating or caring about another character |
| CD8: Loss and Avoidance | Wanting to protect the current survivor or preserve an earned streak |

A deadline inside the rescue and a penalty for not returning tomorrow are different design choices. The first can support a bounded challenge. The second may create pressure outside the play session. A longer streak doesn't establish that the rescue became more enjoyable.

Compare the base encounter with an optional mastery goal, such as demonstrating two successful routes across separate attempts. Let players stop without losing prior progress. Investigate whether they return because the activity still interests them or because they're afraid of losing a reward.

Octalysis can help you name proposed incentives. It doesn't establish the psychological effect of a particular implementation. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] offers a separate research-based perspective on need satisfaction, and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]] examines how the payout changes decisions. See [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement\|healthy engagement]].

## Check whether an incentive displaces the original reason to play

In a fictional rescue encounter, players receive a commendation for getting a survivor to safety. A second version grants a commendation for finishing quickly, whether the survivor makes it out or not.

| Question | Rescue commendation | Speed commendation |
|---|---|---|
| What is rewarded? | Survivor's safe arrival | Short completion time |
| What might players stop doing? | Taking unnecessary risks | Helping the survivor |
| What should we observe? | Rescue attempts and tradeoffs | Abandoned rescues and route choice |

> [!WARNING] More engagement is not proof of a better incentive
> A reward can make a player repeat an action while undermining the experience the action was meant to support. Check what behavior the reward actually encourages before increasing its value.

Include the behavior that would make you remove the incentive in your test plan. That gives the design team a decision rule instead of a list of desirable motivations.

## Apply this lens to a production problem

Investigate whether an incentive supports the reasons players want to return or adds unwanted pressure. Try [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement#Choose a second measure that tests the design intent\|Choose a second measure that tests the design intent]] for a practical example. Test the result rather than assuming the model predicts it.

## Further reading

- Chou, Yu-kai. *Actionable Gamification: Beyond Points, Badges, and Leaderboards*. 2015.
- Chou, Yu-kai. [*The Octalysis Framework: 8 Core Drives of Gamification*](https://octalysisgroup.com/octalysis-framework/). Author's online framework documentation.
- Chou, Yu-kai. [*4 Experience Phases of a Player's Journey*](https://yukaichou.com/gamification-examples/gamification-4-experience-phases-of-a-game/). Author's online framework documentation.
- Ryan, Richard M. and Edward L. Deci. [*Intrinsic and Extrinsic Motivations: Classic Definitions and New Directions*](https://doi.org/10.1006/ceps.1999.1020). Contemporary Educational Psychology, 2000.
