---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/mda-framework/mda-framework/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page explains the original MDA framework and develops practical ways to use it.

You can tune a mechanic until it feels right in isolation and still get a game that plays wrong. The problem often lies in what happens when that mechanic interacts with the rest of the game. [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|Systemic design]] gives you tools for tracing those interactions, and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|balancing and tuning]] helps you test the effects of a parameter change. [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Controlled iteration]] can help establish which changes produced different behavior. [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]] offers a small original rule set for examining how specific mechanics produce different decision patterns.

The #MDA framework gives us three ways to look at that problem. Robin Hunicke, Marc LeBlanc and Robert Zubek presented it in [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/) (2004).

| Perspective | What you're examining | Example |
|---|---|---|
| Mechanics | The rules, data and algorithms that determine what the game does | A dodge costs stamina, and stamina recovers over time |
| Dynamics | What happens when those rules interact with players and each other | Players wait for an enemy to commit to an attack, dodge, then strike |
| Aesthetics | Qualities of the experience players get from play | Tension, satisfaction from a well-timed move, or frustration if the warning is unclear |

A designer can start with mechanics and reason toward the resulting experience. The player encounters the experience and behavior first, then learns the rules through interaction. You can also work backward from the experience you want. If the dodge is meant to make the player feel clever, identify what behavior would support that and what rules make it possible.

Sections 1 to 3 cover the original three-part framework. Sections 4 onward retain Crafting Play's practical applications and extensions. They aren't extra components of the published MDA model.

A simplified reading of MDA. The designer can modify mechanics, but the player's experience emerges through dynamics. A player may notice the experience first and infer the rules through play.

```mermaid
flowchart TD
    M["Mechanics: rules and components"] --> D["Dynamics: behavior in play"]
    D --> A["Aesthetics: experienced qualities"]
    A -.->|"Player perspective"| D
    D -.->|"Infer the rules"| M
```

### Compare the same rule from different frameworks

A battery-powered lift in Floodline Rescue requires one battery and takes 12 seconds. The bridge takes 18 seconds and consumes none. With 24 seconds available, the lift leaves 12 seconds of margin and the bridge leaves six. Both are feasible under the stated rules.

MDA separates those authored relationships from the behavior they may produce. Choosing the lift to preserve time is a possible dynamic. Tension or relief is an experience to investigate, not a property of the timer.

[[Game Design/Frameworks & Models/AGE Framework/AGE framework|AGE]] instead asks which actions form the evacuation activity. [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework|RMDA]] helps specify which entity responsibilities produce the behavior. [[Game Design/Frameworks & Models/DDE Model/DDE Model|DDE]] also considers the authored blueprint and interface and the experience as it unfolds. In [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model|the Elemental Tetrad]], aesthetics refers to the sensory qualities of the game rather than the MDA category of experienced responses.

These aren't interchangeable names for the same three boxes. Choose the framework according to the uncertainty you need to resolve. This comparison is a Crafting Play application, not an extension to the original MDA definitions.

## 1. Mechanics:

Start with the rules, not the intended feeling.

### 1.1 Definition:

Mechanics are what the game is set up to do. They include rules, data and algorithms, rather than the behavior that results when somebody actually plays. The same rule can produce very different play depending on what other rules it interacts with.

### 1.2 Implementation:

In software, mechanics might be represented by a movement routine, a resource table or a collision rule. In a board game, a rulebook and physical pieces can do the equivalent job. Design specifies the behavior and engineering helps decide how to implement it.

### 1.3 Player Interaction:

A button press is input. The action it triggers is the verb, such as jump or reload. The mechanics determine what the verb can do, when it is allowed and what happens to the game state.

Suppose a reload button accepts input during an attack. The input is the same whether reloading begins immediately, waits until recovery ends or is rejected. Those are three different mechanical rules. They affect how much the player can plan ahead and whether they can intentionally interrupt another action. Write the acceptance, cancellation and feedback conditions together so that the player can distinguish a rejected action from a missed input. See [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]] for the related control problem.

### 1.4 Core Gameplay:

Look for the actions and rules that players return to repeatedly. In a platformer, jumping, movement and landing may underpin the [[Game Design/Genre Dissection/Game Genres/Action#Platformer\|platforming]] loop. Supporting mechanics are still important when they give those actions context.

In a delivery game, the core loop may be selecting cargo, choosing a route, navigating and receiving payment. Fuel consumption supports the loop because it makes the route decision important. A decorative customization system may still serve expression, but it doesn't necessarily belong on the critical path of every delivery. Identify which actions recur and which ones only support them before deciding what to prototype first.

### 1.5 Balancing Act:

Tuning the amount of damage, recovery time or reward can change which actions are worthwhile. Decide what behavior you want first. Equal numerical values do not necessarily produce equally useful choices.

If two weapons deal 40 damage per second against a stationary target, they may still behave very differently in a real encounter. One can fire continuously while moving and the other requires a brief commitment. Compare the damage opportunities against enemies that move or interrupt the attack. The useful balance target may be distinct tactical roles rather than identical damage in a spreadsheet.

### 1.6 Rule Systems:

Scoring, collision, physics and AI decision rules can all be mechanics when they determine what the game does. The resulting encounter is a dynamic. A scoring algorithm is not the same as the player racing for a high score.

When an attack uses a hitbox, a stamina cost and a cooldown, all three rules contribute to what the player can do. Changing the cooldown may make the stamina rule irrelevant if stamina recovers before every new attack. Examine the rules together before balancing each in isolation. A useful prototype exposes the interactions and lets you observe whether the player has a reason to choose between available actions.

### 1.7 Player Agency:

Available actions create opportunities for agency, but the player also needs meaningful consequences and enough information to act on them. See [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]].

A bridge with two visually different routes isn't much of a decision if both take the same time, offer the same risks and lead to the same consequence. If one consumes a limited battery and the other exposes a slower companion to danger, the player has something to weigh. Check their understanding before interpreting the route statistics. A heavily favored option might indicate missing information rather than a lack of balance.

### 1.8 Evolution Over Time:

New abilities, altered rules and unlocks can give old mechanics new uses. Introduce them when the player has the knowledge to use them. Adding more rules for the sake of variety can make an existing system harder to read.

An unlock that allows a charged jump can make previously unreachable ledges accessible without replacing the original jump. The designer needs to know whether players can recognize those new opportunities in spaces they already understand. Test a familiar layout after the unlock and a new layout that requires it. If the charged jump simply becomes the best choice everywhere, the original jump may no longer provide an interesting decision.

### 1.9 Foundation for Dynamics and Aesthetics:

Mechanics make certain dynamics possible, which in turn can produce experiences. A stamina cost might discourage constant attacking, encourage pauses and create tension. Whether the player actually feels tension is a separate observation.

For a prototype about deliberate swordplay, establish an attack commitment, a limited recovery opportunity and an enemy cue. Watch whether players actually read the cue and choose when to commit. If the dominant behavior is repeatedly pressing attack, you have a dynamics problem to investigate before commissioning more dramatic effects. If deliberate timing occurs but the response still feels weak, examine presentation and the qualities of the control response.

### 1.10 Key Questions:

- What can the player do, and under what conditions?
- Which rules change the game state?
- How does the system respond to input?

## 2. Dynamics:

Now put those rules in a playable situation.

### 2.1 Definition:

Dynamics are the behavior of the game as its mechanics run and interact with player input over time. A rule says how far a dodge travels. A dynamic is the player baiting an attack and dodging into an opening.

### 2.2 Emergent Properties:

Some dynamics are anticipated, others emerge in play. A designer can intentionally encourage kiting, where players maintain distance while attacking, but interactions between enemy movement and range might also produce an unintended safe spot.

Imagine a door that blocks projectiles but remains open when the player stands in its sensor. A player discovers that they can repeatedly step in and out to attack without exposing themselves. Neither rule alone prescribes that tactic. Test it against the intended encounter: does it create a satisfying use of space, or remove the enemy's ability to respond? Preserve emergent strategies that support the experience rather than fixing them just because they weren't in the original design document.

### 2.3 Player-Generated Experiences:

Players take different routes, combine items and discover tactics that no single rule dictates. Observe those patterns rather than assuming the intended tactic is what everyone will use.

In a cooperative salvage game, players may divide work into scouting, transport and defense even though the rules never assign classes. Observe whether these roles remain voluntary, rotate when circumstances change or put one person in a repetitive supporting task. The useful dynamic is the coordination and negotiation between players. A rigid class system could accidentally remove that dynamic.

### 2.4 Flow and Engagement:

A challenge that matches a player's capabilities may support concentration and enjoyment, but it does not guarantee a flow state. Look at the rate of decisions, clarity of feedback and interruptions during play.

Compare two versions of a puzzle room. One makes players wait for a gate animation after each attempt, while the other lets them immediately see the result and revise their solution. Both require the same reasoning. The second version may preserve concentration better, but only test results can tell you whether the faster feedback improves the experience. Avoid calling completion time a measure of flow.

### 2.5 Narrative Progression:

The order in which events happen can produce a player's own story. A rescue that succeeds because another player runs out of ammo at the right moment can be memorable even if no one scripted that exact event. [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] covers authored consequences.

### 2.6 Adaptability:

An AI that changes tactics based on state can alter encounter behavior. Dynamic difficulty adjustment changes certain parameters in response to play. Neither means the game adapts well to every player.

If an enemy retreats when low on health, that is a state-dependent behavior driven by its rules. If a game reduces enemy health after three failed attempts, it modifies the challenge based on player performance. Test those mechanisms separately. An adaptive system that changes the rules without explanation can make learning unreliable if the player expects their previous solution to remain valid.

### 2.7 Feedback Loops:

A reinforcing feedback loop amplifies an initial change, while a balancing loop counteracts it. A kill rewarding equipment that makes more kills easier reinforces a lead. An increased maintenance cost for expanded territory can counteract it. These are different from the information feedback in [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]].

### 2.8 Pacing:

Pacing is the rhythm of demands, decisions and recovery. A wave of enemies followed by time to reload creates a different rhythm from a constant stream. Test how long the breaks need to be.

A player who has just spent their final magazine needs time to recognize what happened, reload and make a new plan. A fixed ten-second pause may work for one play style and interrupt another. Test a pause that ends when the player chooses to continue against one that advances automatically. The mechanics establish the pacing opportunities, while players determine how they use them.

### 2.9 Engagement Curves:

Plot encounter demands over time if the game needs alternating peaks and quieter moments. A chart of intended intensity is not a measurement of engagement. Check what players report and do during those moments.

Record the demand and the behavior at the same point in the session. A wave of five enemies is an authored demand. A player switching to cover, conserving ammunition or retreating is observed behavior. Their account of feeling overwhelmed is a separate piece of evidence. Keep these three records apart, especially when an encounter looks good on a pacing chart but plays differently.

### 2.10 Player Agency Impact:

The player can change how the game unfolds by acting on its rules. If choosing to sneak or fight changes enemy alerts, resource costs and later routes, it produces different dynamics. If both routes play identically, that choice offers less control over the outcome.

Count meaningful differences between outcomes rather than counting available buttons. If two attacks deal identical damage, require the same timing and have no other consequence, choosing between them may primarily express style. That can still matter. If the design claims tactical agency, a player should have a reason to select one attack under a particular condition and a reason to reconsider when that condition changes.

### 2.11 Key Questions:

- What happens when the mechanics interact?
- What patterns of play emerge?
- Which intended or unexpected behaviors appear over time?

## 3. Aesthetics:

The experience is what the player actually takes away from play.

### 3.1 Definition:

In MDA, aesthetics are qualities of the player's experience. The term is broader than visuals and audio. Compare [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]], where aesthetics is used for the sensory presentation of the game.

### 3.2 Player Experience:

The same encounter can be tense for one player and relaxing for another. Decide whose experience you are designing for and test it. What a player feels is not something the mechanic can guarantee.

A player who takes the fastest route through an escape sequence may be enjoying mastery. Another may simply want to get the sequence over with. Ask what they were trying to accomplish and what made the experience worthwhile or frustrating. Route time can support that discussion, but cannot tell you which kind of enjoyment occurred.

### 3.3 Eight Kinds of Fun:

The 2004 MDA paper presents eight kinds of fun as a vocabulary, not a complete taxonomy or a checklist every game must satisfy. Several can happen at once. The following explanations apply those categories to design.

### 3.4 Sensation:

Sensation is the experience of sensory pleasure. A satisfying acceleration curve, convincing impact sound or crisp visual change can support it. Good game feel also depends on input and response, not just polish.

Test a jump with identical collision and travel distance in two presentations. Change the anticipation, impact and camera response while preserving the actual timing of control. If players describe one as weightier, investigate which cues support that impression. If it also becomes harder to land accurately, account for visibility and input response before calling it an improvement.

### 3.5 Fantasy:

Fantasy is play as make-believe. A player might enjoy inhabiting the role of a detective, pilot or shopkeeper without needing a fantastical setting. What can they do in that role that makes it believable?

For a mountain rescue fantasy, the player might need to assess the weather, carry equipment and choose a safe approach. A dramatic uniform and helicopter model can establish context, but they can't substitute for meaningful actions that express the role. Decide what the player does that makes them feel like a rescuer, then test whether the rules actually support that activity.

### 3.6 Narrative:

Narrative is play as an unfolding story. It might come from authored scenes, character development or events players experience through systems. Give important moments space to register.

An extraction system can produce a story when the player must abandon valuable cargo to help a teammate. The rule makes the decision possible, the circumstances give it meaning and the later discussion is part of the experience. You don't need a cutscene for every variation. Clear consequences and persistent context may be enough for the player to make sense of their own story.

### 3.7 Challenge:

Challenge is the pleasure of overcoming demands. A difficult jump or a demanding deduction can be rewarding when players understand what they are trying to accomplish. Frustration is not evidence that challenge is working.

If a puzzle can be solved by recognizing a pattern, a time limit adds a different demand. It may create pressure, but can also prevent a player from demonstrating their reasoning. Test the puzzle with and without the limit. Decide whether the experience is about finding the answer, finding it quickly or managing both demands.

### 3.8 Fellowship:

Fellowship is the social experience of play. Coordination, rivalry and shared jokes can all help players feel connected. Putting people on the same server is not enough. Design opportunities to interact.

Two players carrying an object together might need to coordinate direction, speed and timing. If one player can do all the meaningful work while the other holds a button, the shared task may become frustrating. Give each person information and decisions that matter. Observe whether they communicate, trade roles or develop shared techniques, rather than judging cooperation from the number of connected players.

### 3.9 Discovery:

Discovery is the pleasure of finding something previously unknown. A hidden route, an unexpected enemy behavior or an unexplored system interaction can all serve it. Hints should preserve the opportunity to discover.

A hidden shortcut can reward observing the relationship between two rooms. A shortcut marked on the map before the player sees the environment changes the task from discovery to following directions. Let the player notice meaningful evidence, and reserve explicit guidance for situations where progress would otherwise be blocked. Test both the discovery and the recovery path.

### 3.10 Expression:

Expression is play as self-expression. Character customization, building, improvisation or choosing how to solve an encounter can let a player show something about themselves.

Compare a building system that offers ten cosmetic wall patterns with one that lets players choose different layouts for the same functional goal. Both may support expression, but they give players different ways to communicate taste or priorities. Consider whether shared spaces let players recognize those differences and whether the system permits useful variation without imposing one optimal design.

### 3.11 Submission:

Submission is play as a pastime. A familiar farming routine or a low-demand activity can be enjoyable when someone wants to spend time in a game without intense pressure. It is not a rule that the game must be meditative or passive.

A quiet gardening activity may give someone a predictable task between more demanding missions. Its value can come from familiarity, rhythm or the freedom to stop. If a harvest is lost whenever someone interrupts the activity, the mechanic introduces urgency that may conflict with the intended experience. Decide whether the routine is an obligation or a pastime and test the available stopping points.

### 3.12 Player-Driven Aesthetics:

Players bring different interests, skills and contexts to the same game. A game can support a combination of experiences without trying to appeal to everyone. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] gives another perspective on player experience and motivation.

A building sandbox can support expression through decoration, challenge through structural constraints and fellowship through collaborative construction. These may compete when the game forces every player to spend scarce materials on structural upgrades before decorating. Test whether optional constraints let different players pursue the experiences they value without undermining a shared world. Don't assume that a common activity corresponds to a common kind of fun.

### 3.13 Key Questions:

- What experience are we trying to support?
- What does play actually feel like to the intended audience?
- Which behaviors and sensory cues contribute to that experience?

## 4. Game Phases:

Game phases are a Crafting Play application of MDA. They help you examine changes in play over time.

### 4.1 Definition:

A phase is a segment of play with a particular function or set of demands. A phase might last seconds, a mission or an entire campaign.

### 4.2 Player Journey:

Trace what the player learns, does and feels from their first encounter to the end of a session or story. An endless or player-directed game may not have a fixed conclusion.

### 4.3 Structural Framework:

Use phases to examine how the rules and resulting behaviors change. The tutorial might restrict options that later encounters make available.

### 4.4 Dynamic Transitions:

A phase transition can be triggered by a milestone, a story event, a resource threshold or an action. Check that players can tell what changed when it matters.

Suppose a defense encounter changes to evacuation when a generator loses power. Specify whether the player can restore power, which doors remain usable and when the new objective becomes available. A transition that changes the encounter rules without a readable state change can make players continue using an obsolete strategy. Review the transition between phases, not just the individual phases.

### 4.5 Engagement and Flow:

Changing demands and recovery time can support pacing. Matching challenge and skill is one consideration, not a guarantee of flow. See [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|emotional pacing]].

### 4.6 Examples of Game Phases:

These are examples of an authored arc, not mandatory stages in every game.

#### Introduction/Onboarding:

Give the player a safe opportunity to learn the basic rules and controls. Test whether they can use them without prompting.

Teach a rule through a small action and an observable result. In a stealth game, give players a safe way to compare walking and crouching past a guard before placing them in a high-stakes situation. Then change the room layout and see whether they can apply the same rule without reproducing a memorized route.

#### Rising Action:

Increase demands, introduce complications or build upon skills the player has already practiced.

Increase the demands by changing one relationship the player already understands. Add a second guard with an intersecting patrol before introducing an entirely different detection system. The player can reuse their knowledge while solving a more difficult problem. If the new situation requires an unexplained exception, it may be confusion rather than escalation.

#### Climax:

Bring important mechanics or conflicts together. A high point might be a boss encounter or a quiet but meaningful choice.

A climactic delivery might require the player to choose between the safest route and a route that delivers medicine sooner. Its significance comes from knowing the consequences, not from increasing the vehicle's speed. Let the situation draw on earlier practice and make sure the player can understand the outcome of their decision.

#### Falling Action:

Allow the consequences of the climax to play out. Give the player room to process the result.

#### Conclusion/Resolution:

Resolve the questions the game set up. Choices may affect the ending when the design supports branching outcomes.

### 4.7 Narrative Alignment:

Align gameplay demands with what is happening in the story where that helps the intended experience. A scene asking for grief may not land if players are busy looting under a countdown.

Suppose a companion is injured in a story scene. If the next playable sequence asks the player to chase optional loot while the companion waits indefinitely, that can weaken the urgency the scene establishes. It might also be an intentional decision to allow exploration at the player's own pace. Decide which experience matters, then test whether the player's behavior and interpretation fit the choice before introducing a countdown.

## 5. Player-Centric Approach:

These practices extend the player-facing perspective of MDA into day-to-day design work.

### 5.1 Player-Centered Design:

Start with the experience you want the player to have, then identify the behaviors and rules that could support it. Test the resulting experience instead of assuming your intent translated into play.

### 5.2 Understanding Player Motivations:

Observe what players choose and ask why. A genre label does not tell you everyone's motives. [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] can help turn assumptions into questions.

### 5.3 Tailoring Mechanics to Player Experience:

If the goal is tense exploration, a limited light source might encourage careful movement. It might also make the game unreadable. Tune against the desired behavior and player feedback.

Start by describing the decision a player should make in a dark room. Should they search each corner, manage a limited light source or avoid attracting attention? Those intentions may lead to different light and detection rules. If all three are implemented without a clear priority, the player may spend most of the session managing a flashlight instead of investigating the environment.

### 5.4 Dynamic Player Feedback:

Gather observations from playtests, interviews, surveys and support channels. Separate what people did from what they say they wanted and what you infer.

Record an observed action alongside the circumstance under which it occurred. A player might ignore a shield because its status indicator is unclear, because it consumes too much stamina or because they never encounter a useful defensive opportunity. Ask why they ignored it before deciding which rule to change. A feedback form alone would rarely distinguish these cases.

### 5.5 Adaptability and Personalization:

Control options, difficulty settings and alternate approaches can accommodate different skills or preferences. Choose options that preserve the experience you are building.

An aim-assist option can change how much precision is required without changing the enemy's attack schedule or the cost of an ammunition decision. If the intended challenge is resource planning, this might preserve more of the experience than lowering all enemy health. Identify which behavior the feature is trying to support. Then test whether the adjustment removes an unrelated barrier or removes the decision at the heart of the encounter.

### 5.6 Empathy in Design:

Consider what the player knows at the moment they make a decision. The explanation that is obvious to the developer may not be obvious to someone encountering the game for the first time.

A designer knows that a gate can be opened by redirecting power from another room. A new player sees a closed gate, three switches and an unfamiliar symbol. Their first action is not necessarily a sign of poor problem-solving. Before explaining the answer, ask what each switch appears to control. Compare their mental model with the actual circuit. The result can tell you whether to change the puzzle or the information available to solve it.

### 5.7 Balancing Challenge and Skill:

Tune demands relative to the player's skill and the intended experience. Some games deliberately ask players to be uncomfortable. Accessibility and readability are separate concerns from removing challenge.

If trained players complete a timing task comfortably but new players struggle, first check whether both groups understand the cue. For a challenge based on reaction, increasing the opportunity window may be appropriate. For a challenge based on planning, the better change may be making the upcoming event clearer. Keep the intended skill distinct from incidental demands.

### 5.8 User Experience as a Priority:

UX, or user experience, includes navigation, controls, readability and ease of interaction. Work with UX, accessibility and other disciplines to reduce barriers that do not serve the experience.

### 5.9 Long-Term Engagement:

New content or social systems may support continued play. First determine whether returning is desirable and what the audience values. Retention is not the same as enjoyment.

### 5.10 Iterative Design Process:

Use observed problems to form a design hypothesis, revise the rule or presentation, and test again. Player suggestions are useful evidence, not instructions you have to implement literally.

## 6. Iteration and Feedback:

Use MDA to investigate what is happening in play and decide what to change next.

### 6.1 Iterative Design Process:

Iteration is part of the original MDA approach. Move between mechanics, observed dynamics and the player's reported experience as you refine a system.

### 6.2 Prototyping:

Build the smallest representation that can answer your design question. A greybox, a rough level built with simple shapes, might test movement but not the sensory impact of a horror scene.

Use a paper representation if the question concerns resource decisions rather than game feel. Give the player a fixed set of tokens and two possible actions, then record how they spend the tokens. If you need to know whether a dodge responds at the right moment, use a playable prototype instead. Choose the fidelity that makes the relevant behavior observable.

### 6.3 Playtesting:

Watch people play without solving the problem for them. Record the build, scenario and participant context so you know what each test can actually tell you.

Before testing, name the desired dynamic and the evidence that might contradict it. An intended cycle of scouting and attacking might instead become a cycle of waiting for enemies to approach. Track where players stop, what they know and what actions are available. If the designer explains the correct tactic during the test, record that intervention separately.

### 6.4 User Feedback:

Feedback can come from interviews, surveys, community discussion and observation. A comment that a weapon feels weak might point to feedback, damage, timing or expectation. Investigate.

When a tester says an encounter is too slow, identify the portion they mean. Waiting for an enemy to become vulnerable, traveling to the encounter and choosing equipment are different activities. Record time spent in each, then ask which portion felt unproductive. Cutting the encounter's health values might remove a valuable tactical phase without addressing the original concern. Compare the same sequence after a focused change.

### 6.5 Adaptation and Adjustment:

Adjust the rule most likely to affect the observed problem. Compare behavior before and after. A change to presentation might be a better fix than changing mechanics.

If a slow weapon is never used, compare its availability, reach, commitment time and opportunities to interrupt enemies before raising damage. A damage increase might make it dominant in the one situation where it already works. A shorter recovery or a wider set of relevant situations may address the underlying reason that players avoid it.

### 6.6 Balancing Act:

Changing an ammo limit may alter combat rhythm, resource decisions and feeling of pressure. Track those effects together instead of adjusting every variable at once.

A new weapon that deals less damage per hit but attacks twice as often can change more than total damage. It may trigger on-hit effects more often, interrupt enemies and consume ammunition faster. Compare the original and proposed versions against the same encounter and record each downstream effect. A spreadsheet can establish expected rates, while the prototype reveals whether the differences create useful decisions or unintended strategies.

### 6.7 Continuous Improvement:

Revisit the design when new content, audience needs or changing conditions warrant it. More updates do not automatically improve a game.

### 6.8 Rapid Prototyping:

Use quick prototypes to compare hypotheses when the cost of building the final system is high. A disposable prototype is not a promise that the implementation will scale.

If you're comparing a stamina system with a cooldown system, build both around the same attack, enemy and space. A greybox is sufficient if the question concerns when players commit to an action. If the question concerns impact and responsiveness, the prototype needs enough representative feedback to support that judgment. Decide what must be believable for the test and what can remain temporary.

### 6.9 User-Centered Design:

Use representative players to check whether an interaction makes sense and meets its intended purpose. Don't assume the most vocal tester represents everyone.

### 6.10 Data-Driven Decision-Making:

Choose a measure that answers a question. A high completion rate might reflect understanding, excessive ease or a skip. Pair numbers with observation and see [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]].

Compare observations with a known denominator. Eight players spending a rare item out of ten who owned it means something different from eight out of a hundred. Account for whether players had the opportunity to act. Review the actual encounters and follow up in interviews before concluding that a higher use rate reflects a better experience.

## 7. Expanding the Model:

Use other design tools when the three MDA perspectives do not answer your question.

### 7.1 Broader View:

MDA offers a useful relationship between three perspectives, but it is not a complete production methodology. The topics below are Crafting Play extensions for applying it.

### 7.2 Broader Context:

The surrounding context matters, including platform, audience, budget, business model and distribution. Two games with similar mechanics may need different solutions.

### 7.3 Interdisciplinary Insights:

Psychology, sociology, anthropology and human-computer interaction can help frame specific questions. Use evidence appropriate to the question, not scientific terms to make a design preference sound proven.

A mechanic requiring the player to recognize an enemy's committed attack depends on timing, animation, sound and collision. Agree on which information is necessary before splitting the work across disciplines. If visual production changes the cue without preserving the timing contract, the original rule can remain correct while the resulting play changes. Design should describe and test the behavior, with implementation decisions made alongside the responsible specialists.

### 7.4 Cultural Considerations:

The same icon, theme or action can carry different meanings across cultures. Test interpretations instead of assuming a single audience is universal.

Consider a negotiation game that uses a hand gesture to indicate agreement. If players interpret the gesture differently, they may commit to a trade when they intend to decline it. The trade mechanic remains unchanged, but interpretation changes the observed dynamic. Work with localization and UX to test equivalent cues in context, including the actual confirmation and cancellation flow.

### 7.5 Technological Advancements:

New devices and technologies can change which interactions are practical. Prototype their use before assuming a new feature improves the experience.

### 7.6 Narrative and Storytelling:

Storytelling can be analyzed through the experience it produces and the systems that support it. MDA alone does not specify plot structure or writing technique.

### 7.7 Player Agency:

Agency requires meaningful opportunities to affect play. Examine what outcomes actually change, not how many actions are available.

A game offers three paths across a market. All three lead to the same encounter, but one lets the player gather information in advance, another spends a limited resource and the third preserves the resource at the cost of a longer route. Even though the paths reconnect, the decisions can matter. Check whether the encounter actually responds to the information, resources and time the player brings into it.

### 7.8 Ethical and Social Implications:

Consider the effect of reward schedules, monetization, social rules and access on players. A mechanic that increases time spent may still be harmful or conflict with player goals.

### 7.9 User Experience Design:

UX and accessibility work can reveal barriers that the three MDA categories alone do not diagnose. Offer equivalent cues or input options where appropriate.

### 7.10 Long-Term Engagement:

Long-term progression, community and updates may support returning play. Check the effects of changes on established players and new ones.

### 7.11 Market Trends:

Market research can inform expectations and constraints. Popularity alone does not establish that a particular mechanic caused success.

### 7.12 Player Communities:

Social systems influence how communities form and behave. Establish rules, feedback channels, moderation and support with the teams responsible for them.

## 8. Connecting the Perspectives:

This section retains the broader design perspective from the handbook, not a fourth MDA component.

### 8.1 Integrated Elements:

Trace a specific rule to an observed behavior and the reported experience. Mark any link in that explanation that remains hypothetical.

### 8.2 Player-Centric Focus:

When working backward from the experience, distinguish the player's own account from the designer's interpretation of their behavior. A player who avoids combat may be frightened, conserving resources or pursuing another goal.

### 8.3 Iterative Design Process:

Change the suspected relationship and compare the result with a baseline. Inspect nearby systems for unintended consequences before accepting the change.

### 8.4 Dynamic Player Engagement:

Engagement changes during a session and over the lifetime of a game. Examine specific contexts, such as first-time play versus mastery.

Imagine a survival loop in which every successful hunt creates enough food to ignore other food sources. More animals may increase activity without changing the decision. Instead, investigate storage rules, travel demands and the available alternatives. A different resource relationship may create more interesting planning behavior without requiring more content.

### 8.5 Emotional Impact:

Intended emotional impact is a hypothesis. [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|Defining Emotional Objectives in Game Design]] shows how to state an experience goal that can guide the work.

### 8.6 Narrative Integration:

Rules and story can support or deliberately contrast with each other. What matters is whether the contrast serves the intended experience.

### 8.7 Usability and Accessibility:

Test whether players can perceive information and perform the required actions. Alternative cues, remapping and reduced-motion options may help without changing the central rule.

### 8.8 Long-Term Engagement:

Decide whether the game needs replay, long-term mastery, social return or a satisfying ending. Those are different goals.

### 8.9 Cohesive Game Design:

If the individual elements work but feel wrong together, examine interactions. A powerful attack can still feel weak if enemies barely react.

### 8.10 Feedback Loop:

The team observes play, adjusts rules and checks experience again. This is a development feedback process, not necessarily a reinforcing or balancing loop within the game.

### 8.11 Player Empowerment:

Make consequences understandable. The player should know enough to make a meaningful decision without needing to know every hidden rule.

### 8.12 Adaptability to Player Styles:

Different approaches can give players room to express preferences. Keep the game's constraints meaningful and test whether alternatives actually work.

## 9. Application Across Genres:

Use the same three questions across genres, but give the answers room to differ.

### 9.1 Universal Framework:

MDA can be applied to many forms of play. It provides vocabulary for analysis, not a proof that one design method solves every genre problem.

### 9.2 Genre-Agnostic Mechanics:

Movement, combat and resource allocation appear across genres but can serve different purposes. A limited stamina meter in a racing game and a combat game need not create the same behavior.

### 9.3 Dynamic Dynamics:

Identify the behavior characteristic of the experience. In [[Game Design/Genre Dissection/Game Genres/Strategy\|Strategy]], anticipating another player's plans may matter more than rapid input. In [[Game Design/Genre Dissection/Game Genres/Action\|Action]], timing and positioning often carry more weight.

### 9.4 Aesthetic Variation:

A game can emphasize discovery, sensation or fellowship without belonging to one genre. Choose the experience based on the design intent and observe the result.

### 9.5 Narrative Flexibility:

MDA can help analyze scripted narratives, open-world encounters and competitive or co-op stories. Use more specific narrative methods to design branching structure when needed.

### 9.6 Player Engagement Strategies:

In [[Game Design/Genre Dissection/Game Genres/Horror\|Horror]], a limited resource might encourage cautious play and tension. In a strategy game, limited resources might encourage planning. The same mechanic can serve different aesthetics.

### 9.7 Innovation and Hybrid Genres:

Hybrid games combine systems that may compete for attention or reinforce each other. Use [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] to investigate the specific interactions.

Combining deckbuilding and action combat doesn't automatically produce a coherent game. Drawing cards can create interesting preparation choices, but stopping during every attack to read a hand may conflict with the intended combat rhythm. Prototype the point at which the two systems interact. The strongest hybrid often comes from a meaningful relationship between the mechanics rather than the number of genres represented.

### 9.8 Adaptability to Trends:

New conventions and devices may change which mechanics players recognize. Keep examining the actual game rather than assuming that a familiar genre label stays fixed.

### 9.9 Player-Centric Approach:

Define intended player experiences for each audience and scenario. Genre can suggest expectations, but verify them.

### 9.10 Educational and Serious Games:

An educational game can be analyzed using MDA, but enjoyment and learning transfer are separate outcomes. Test the learning goal directly. See [[Game Design/Genre Dissection/Game Genres/Educational - Informative\|Educational - Informative]].

### 9.11 Guiding Development Decisions:

When deciding between two implementations, compare the behaviors and experiences each could support, along with engineering cost and the evidence you can collect.

## Implementing #MDA:

Use the following checklist as a Crafting Play production aid. The original paper does not prescribe this checklist. Select the items relevant to the current design question.

### Understand the Basics:

- [ ] Make sure the team can distinguish the three perspectives.

### Define Core Mechanics:

- [ ] List the rules and interactions that shape the intended play.

### Map Dynamics:

- [ ] Describe the behavior each rule and combination can produce.

### Align Dynamics with Aesthetics:

- [ ] Connect expected behavior to the desired experience and identify possible mismatches.

### Player-Centric Analysis:

- [ ] Work backward from what players perceive and do.

### Iterative Development:

- [ ] Choose one hypothesis, change the relevant variables, and test again.

### Balance and Harmony:

- [ ] Identify which rule or interaction undermines the intended experience; do not assign numerical weights to the three analytical perspectives.

### Playtesting:

- [ ] Observe representative players using the system.

### Aesthetic Validation:

- [ ] Compare reported experience with the intended experience and behavior.

### Adapt to Player Feedback:

- [ ] Investigate feedback, prioritize changes and test the results.

### Document Learnings:

- [ ] Record the build, changes, evidence and unresolved questions.

### Consider Expanding the Model:

- [ ] Use additional tools where MDA does not cover the problem.

### Genre-Specific Tailoring:

- [ ] Adapt examples and goals to the genre and audience without treating genre conventions as laws.

### Connecting the Perspectives:

- [ ] Check how rules, behavior, experience and broader production constraints interact.

### Address Industry Trends:

- [ ] Use evidence of current audience expectations instead of blindly following trends.

### Encourage Creativity:

- [ ] Test alternatives and retain useful unexpected behavior.

### Educational and Serious Games Considerations:

- [ ] Measure learning or other serious-game objectives separately from entertainment.

### User Experience (UX) Principles:

- [ ] Check readability, input access, usability and alternative cues with relevant specialists.

### Continuous Improvement:

- [ ] Choose post-release changes based on evidence and the team's ability to support them.

### Reflect on Expanding the Model:

- [ ] Review cultural context, ethical risks and unintended effects.

### Quality Assurance Across the Game:

- [ ] Coordinate with QA on reproducible functional tests and with playtesters on experience questions.

### Community Engagement:

- [ ] Collect community observations and communicate what changed.

### Mentorship and Knowledge Sharing:

- [ ] Ask a designer to trace a rule into behavior and experience using a worked example. See [[Game Design/Game Design Production and Collaboration/Design Leadership and Developing Designers|design leadership]] for developmental review.

### Documentation for Future Teams:

- [ ] Retain the rule-to-behavior hypothesis, evidence and decision in the feature record rather than duplicating the general documentation checklist.

### Long-Term Vision:

- [ ] Choose whether long-term play, replay or a satisfying ending serves the project.

### Ethical Design Principles:

- [ ] Evaluate incentives, player well-being, privacy and likely harms.

### Technological Integration:

- [ ] Prototype the technical option against the desired behavior with engineering.

### Interdisciplinary Collaboration:

- [ ] Consult relevant specialists and research for specific questions.

### Sustainable Development Practices:

- [ ] Assess production and environmental costs separately from the MDA analysis when relevant to the project.

### Player-Centric Metrics:

- [ ] Choose observable indicators, define their limits and pair them with player reports.

### Inclusivity and Diversity:

- [ ] Test barriers and assumptions with players of different backgrounds, skills and needs.

### Adapting to Market Dynamics:

- [ ] Re-evaluate audience expectations and constraints when the project context changes.

### Celebrate Successes:

- [ ] Recognize successful tested outcomes and share what the team learned.

## Worked example: a stamina-based dodge

Imagine a prototype where players can dodge twice before recovering stamina. They keep dodging before an enemy even starts an attack, then have nothing left when the actual strike comes.

| Perspective | Observation | Candidate change |
|---|---|---|
| Mechanics | Dodges cost stamina. The enemy starts attacks after a delay. | Test the stamina cost, recovery rate or warning duration separately. |
| Dynamics | Players spend their dodges early and get hit during recovery. | Observe whether a clearer windup changes when they dodge. |
| Aesthetics | Players report that damage feels arbitrary rather than tense. | Ask them to explain why they were hit after the next test. |

Don't assume the stamina meter is the problem. If players cannot read the enemy, making dodge cheaper might hide the issue rather than fix it. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] offer related ways to examine player expectations and feedback. Record the question and the results in the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]].

## Floodline Rescue: separate the rule from its effect

In the [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared Floodline Rescue example]], a player has 24 seconds to evacuate a survivor. The lift takes 12 seconds and spends a battery. The bridge takes 18 seconds and preserves it for later.

Imagine that every tester uses the lift, even when they understand both routes. You want players to weigh immediate safety against saving the battery. Instead, the rule combination is producing an automatic choice.

| Test version | Mechanics change | Predicted dynamics |
|---|---|---|
| A | Original rules | Players may prefer the extra six seconds of safety. |
| B | Lift takes 15 seconds | Players may give up the smaller time saving to keep the battery. |
| C | Original timing, show a later use for the battery | Players may plan beyond the current rescue. |

Run B and C as separate comparisons against A. Measure route choice, decision time and arrival time. After play, ask what players thought they were giving up and whether they felt tension or merely wanted to finish quickly.

If players didn't know the bridge was available, changing travel times is premature. [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM]] helps investigate their understanding, while [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] helps define how the game communicates the route state.

The MDA question isn't whether both routes receive equal use. It's whether the rules generate meaningful behavior and support the intended experience. A 90/10 split may be entirely reasonable if different player priorities or encounter states explain it. Try the [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|systems design practice exercise]] and use [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]] before treating a route distribution as evidence of enjoyment.

## Record a rule change without losing the intended experience

Use this record when handing a mechanic change to another discipline. In the stamina dodge example, the designer may intend to make commitment matter. Reducing available stamina is one possible change, but other rules may be responsible for the behavior.

```
Intended experience:
Rule under test:
Expected player behavior:
Alternative explanation:
Observation that would change the decision:
Affected systems:
```

One change could be to increase dodge recovery while preserving stamina. Another could be to reduce stamina while preserving recovery. Compare them separately. Record whether players change *when* they dodge, not merely how often they dodge. Use the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook#Quick worksheet: make a concept testable\|concept test card]] for a larger feature and the [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation#Copy-ready mechanic contract\|mechanic contract]] when specifying the agreed rule.

## Investigate a dominant strategy

Consider a small fictional encounter in which a player can attack or guard for each of six turns. Attacking earns two progress points. Guarding costs a turn but prevents the next enemy strike. The enemy strikes after turns two, four and six, and any unguarded strike costs three progress points.

| Strategy | Attack points | Strike penalties | Final progress |
|---|---:|---:|---:|
| Attack every turn | 12 | 9 | 3 |
| Guard before each strike | 6 | 0 | 6 |
| Guard once, attack otherwise | 10 | 6 | 4 |

These are deliberately simplified numbers. Each guard protects one strike, and the table assumes every guard happens immediately before a strike. The intended dynamic is reading the schedule and preparing for danger. A player may instead memorize the schedule without considering any other option. That isn't necessarily bad, but it is different from responsive tactical play.

Try varying when the strike occurs while making its warning reliable. Preserve the attack and guard values. The next test can tell you whether players respond to the warning or repeat the previous schedule.

> [!example]- Worked reasoning
> If players still attack through every strike, don't immediately increase the penalty. Check whether they noticed the warning, whether they know guarding prevents the next strike and whether the final progress is meaningful to them. Changing a mechanic won't solve an information problem by itself.

Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] to investigate the warning and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] to compare the two rule sets.

## Exercise: balance isn't a single number

Two fictional weapons are tested against a target with 100 health. The target does not move or retaliate in this first test. A weapon begins ready, and its damage is applied immediately when fired. No critical hits or reloads occur.

| Property | Hammer | Needle |
|---|---:|---:|
| Damage per hit | 25 | 10 |
| Interval between hits | 1 s | 0.4 s |
| Sustained nominal damage per second | 25 | 25 |
| Hits to defeat target | 4 | 10 |
| Time from first hit to defeat | 3 s | 3.6 s |

The two weapons have the same nominal damage per second, but the first test produces different defeat times because both begin with a hit at time zero and damage arrives in discrete events.

Now introduce a second rule. Every successful hit interrupts an enemy action for 0.15 seconds. Against a single enemy, assuming uninterrupted hits and no overlapping interruption windows, the hammer nominally occupies 15% of the time with interruption while the needle occupies 37.5%. The weapon relationship has changed without altering either damage rate.

> [!example]- What would you test next?
> Compare an enemy that attempts a long interruptible attack with an enemy that has brief attack windows or cannot be interrupted. Record the player's opportunity to attack, the enemy's completed actions and damage actually received. Equal nominal damage doesn't guarantee equal encounter behavior.

Use the damage comparison as a starting point, not as a target for making both weapons identical. Decide whether one is meant to reward commitment and the other pressure. Preserve the distinct purpose if the resulting trade-offs serve the game.

## One rule change, different dynamics

Imagine a cooperative game in which two players are carrying supplies through a station. Each player can lock a nearby door for five seconds with one charge. The charge returns when both players reach a checkpoint.

In a narrow corridor with one pursuing enemy, locking a door behind the pair creates a temporary safe route. One person might carry supplies while the other covers their retreat. In a room with two routes, the same door rule can split the pair if the player behind the door doesn't know which route the other has taken.

| Context | Possible behavior | Experience to investigate |
|---|---|---|
| One route, shared retreat | Coordinate the lock and move together | Fellowship, relief |
| Two routes, split team | Lock early and pursue separate goals | Tension, confusion |
| Reusable alternate route | Save the charge for a different threat | Discovery, strategic choice |

These aren't guaranteed outcomes. The layout is part of the mechanical context, and each resulting pattern needs to be observed. If players keep splitting unintentionally, first check whether they understand the door's state and their partner's location. Then test a rule change, such as allowing an early release, against the intended commitment.

### Look at the same situation from both perspectives

```mermaid
flowchart TD
    A["Player: locked out"] --> B["Observed: team splits"]
    B --> C["Rule: lock lasts 5 s"]
    C --> D["Designer: test early release"]
    D --> E["Observe the next attempt"]
```

Working backward from a reported experience helps us form a hypothesis; it doesn't establish causation. If the player was already trying to explore alone, a lock may not be the reason the team separated. Record which player pressed the control, when their partner arrived and what they were trying to do.

The original MDA paper uses the designer and player perspectives to describe the relationship between mechanics, dynamics and aesthetics.[^mda-perspectives] This door comparison is an applied example. Use [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|player trust]] to examine expectations established by earlier interactions.

[^mda-perspectives]: Hunicke, LeBlanc and Zubek (2004), [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/), section "MDA in Detail", p. 2 of the paper (the diagram comparing the designer and player perspectives).

## Apply this lens to a production problem

Trace a change to a rule through interacting systems and investigate the resulting behavior and experience. Try [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence#Change the shared rule rather than scripting an exception\|Change the shared rule rather than scripting an exception]] for a practical example. Test the result rather than assuming the model predicts it.

## Exercise: trace the same rule through different situations

A fictional defense game awards one resource whenever an enemy is defeated. In an open arena, players can choose to pursue enemies or protect a vulnerable objective. In a narrow corridor, every enemy approaches the objective along the same route.

The reward mechanic is identical. The first layout may encourage a tension between pursuing resources and maintaining defense; the second may make the two goals coincide. Neither behavior nor the resulting experience can be inferred from the reward rule alone.

```mermaid
flowchart TD
    A["One resource per defeat"] --> B["Open arena"]
    A --> C["Narrow corridor"]
    B --> D["Pursuit versus defense"]
    C --> E["Pursuit and defense coincide"]
    D --> F["Test competing priorities"]
    E --> G["Test sustained defense"]
```

Keep the rule constant and prototype both spaces. Observe target selection and objective exposure, then ask players how they experienced the decisions. The predicted dynamics in the diagram are hypotheses, not guaranteed outcomes. This is an original application of the MDA lens. See [[Game Design/Level and Encounter Design/Encounter Design and Composition|encounter composition]].

## References

- Hunicke, Robin, Marc LeBlanc, and Robert Zubek (2004). [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/). AAAI Workshop on Challenges in Game AI.

The application sections, checklist and hypothetical examples are Crafting Play interpretations.
