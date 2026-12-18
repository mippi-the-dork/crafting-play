---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/pre-production/onboarding-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Project Marsh Warden MW-09 and its teaching situations are fictional examples. The exercises help you plan and investigate how players learn; completing the workbook does not establish that the game teaches effectively.

## How to Use This Workbook

### 1. Purpose & Mindset: Teach the Player to Play

Imagine a player entering your game for the first time. They move through the opening, press the buttons they're told to press, receive their first reward and arrive at the next encounter. According to the game, they've completed the tutorial.

The next encounter asks them to use the same mechanic in a slightly different way. Nobody tells them where to stand or which button to press. They don't know what to do.

What did the tutorial actually teach them?

The player may know which button performs an action without understanding what that action does, when to use it or why it is useful. They may have memorized a particular solution without understanding the rule behind it. Those are different levels of understanding, and each can be useful at different points in the experience.

Onboarding is the process of helping players become capable of participating in the game. A tutorial can contribute to that process, but onboarding also takes place through levels, encounters, feedback, experimentation, progression, other players and your game's existing conventions. It continues whenever the player encounters something they don't understand. A returning player learning a changed mechanic is as legitimate an onboarding concern as someone launching the game for the first time.

The job isn't to explain your entire game as quickly as possible. It's to provide the player with the information, opportunities and support they need when they need them, while preserving the experience you're trying to create.

Consider a stealth game in which players are supposed to observe a guard's patrol, decide when to move and take advantage of an opening. Showing a player which button crouches is reasonable. Highlighting the exact route and the precise moment they should cross may also help someone who is stuck. But if every encounter supplies those answers before the player can think about them, the onboarding is performing part of the gameplay on their behalf.

On the other hand, withholding all instruction doesn't automatically make the experience better. If a player cannot distinguish a guard's alert state because its only cue is an unfamiliar sound, expecting that player to discover the rule through repeated failure may be teaching them something you never intended: that the game is unreliable.

Decide what the player is meant to discover and what they need in order to discover it. Teach the operation of the game without unnecessarily taking away the decisions that make playing it interesting.

The mindset of this workbook is **build capability through play**:

- **Define the Learning Objective:** Establish what the player needs to understand, recognize or be able to do.
- **Create a Meaningful Need:** Introduce a rule in a situation where understanding it matters.
- **Make Practice Useful:** Let the player act, see the consequences, adjust and try again without an unreasonable cost.
- **Preserve the Player's Role:** Offer appropriate assistance without routinely replacing the decisions that make the game engaging.
- **Establish Understanding:** Investigate whether the player can apply what they've learned in a different situation.
- **Maintain the Experience:** Account for new features, returning players, accessibility and changes to existing rules.

Use [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience|Onboarding and First-Time Player Experience]] for the underlying concepts. This workbook applies them to the design of a specific onboarding experience, from its learning objectives to its verification and integration.

### 2. Prerequisites: What to Bring to This Session

- **An Intended Experience:** Bring the relevant Core Fantasy, Design Pillars, Core Loop and intended player decisions. What should the player eventually enjoy doing?
- **A Representative Activity:** Identify a playable situation or paper representation in which the player needs the rule. Identify the build or rule revision if one exists.
- **The Rules and Feedback:** Bring the mechanic contract, its inputs, expected outcomes, exceptions and relevant cues. Flag uncertain rules rather than teaching them as settled facts.
- **The Intended Players:** Identify who you want to support, what you reasonably expect them to know and any evidence about where they encounter difficulty. Don't treat genre familiarity and familiarity with your particular game as the same thing.
- **The Existing Entry Paths:** Record how players reach this activity, including skipping, replay, returning after an absence, additional modes or joining other players where applicable.
- **The Constraints:** Bring the available development time, supported inputs and accessibility requirements, content dependencies and the people responsible for implementation and verification.

If your game is still a prototype, you may not have an established audience or an opening sequence. That's fine. Treat those as hypotheses, use a representative learning situation and build only what you need to investigate it. Use the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook|Concept Stress-Test Workbook]] for uncertainty about the intended experience and the [[Game Design/Workbooks & Tools/Pre-Production/Prototyping Workbook|Prototyping Workbook]] for planning the smallest credible experiment.

If you're working on a released game, distinguish a new player's learning problem from a returning player's need to understand a changed rule. Don't require an experienced player to replay the whole opening merely because one system has been revised.

The designer owns the intended gameplay, learning requirements and the situations through which players acquire them. UX, UI, Accessibility, Audio, Art, Engineering and QA are important partners in how the experience communicates, functions and is verified. An inaccessible cue, an incorrect interaction state and a poorly sequenced encounter may all appear to the player as a tutorial problem. They do not necessarily need the same remedy or the same implementation owner.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Identify the underlying learning principle, why it matters and the problem you're trying to avoid.
2. **Stress-Test Audit:** Analyze & Evaluate. Inspect the player's situation, run the Red Flag Diagnostics and consider the resolution protocols. Distinguish an assumption from observed behavior.
3. **Spec Sheet Entry:** Extract & Document. Carry the learning requirements, candidate decisions and open questions into your Player Onboarding Brief.

### 4. Protocol: The Three Onboarding Action Paths

| **Action Path** | **When to use it** |
|---|---|
| **A. Preserve** | Evidence supports the intended capability. Retain the learning opportunity and protect it as other features change. |
| **B. Improve the Teaching** | The mechanic works and belongs in the experience, but its introduction, cues, practice or assistance aren't supporting understanding. |
| **C. Change the Sequence or Rule** | The learning requirement arrives at the wrong time, depends on knowledge the player doesn't have, or represents unnecessary complexity in the game itself. Compare alternatives against the intended experience. |

These paths aren't mutually exclusive across the entire game. You might preserve movement practice, improve the feedback for a tool and defer the introduction of a crafting system until players have a reason to use it.

A broken mechanic, obstructed camera or unavailable input can prevent a valid learning investigation. Verify those prerequisites with the relevant specialists before interpreting unsuccessful attempts as a failure to understand.

### 5. Recommended Execution Flow

Start with the capability you want to establish, not a list of tutorial popups. Define the playable opportunities for acquiring that capability. Sequence the dependencies, decide what help remains available and establish how you will distinguish following an instruction from learning a rule. Finally, connect the decisions to implementation, verification and continuing support.

Use the quick worksheet for a single mechanic and the five phases for a substantial opening or several dependent systems. Return to the relevant phase when new evidence invalidates an assumption. On a small team, one shared record may be sufficient; the phase entries are a way to organize the decisions, not a requirement to produce separate documents.

Our persistent example is **Project Marsh Warden**, a fictional game in which players read creature behavior and choose how to intervene. MW-09 examines a hypothetical initial patrol prototype and builds on the question introduced in MW-01: would recommending a sound lure placement help players learn or replace the decision they are supposed to make?

In this exercise, the player needs to reach a marked safe bank across a shallow channel occupied by a reed grazer. They have a sound lure that attracts the grazer's attention when it is within audible reach and the grazer's attention isn't already locked to another stimulus. The grazer changes orientation and an accompanying readable cue communicates its response. A lure doesn't make the player automatically safe. The player still needs to observe the creature and choose where and when to cross.

The first teaching situation offers two possible placements. One draws the grazer away from the crossing; the other draws it toward the crossing. A failed early crossing returns the player to the observation location and restores the lure. A later situation changes the layout while preserving the rule.

Use these as supplied fictional fixture requirements, not as evidence that a playable prototype or previous test actually exists. Decide what the player needs to learn before examining proposed solutions.

## Quick worksheet: define one learning objective

Use this card before writing text, creating a tutorial trigger or committing to a new teaching encounter.

```markdown
### Learning objective card
Project / decision ID / build or rule revision:
Intended player experience:
Capability to acquire:
Player's first meaningful need for it:
Prior knowledge and functional prerequisites:
Playable learning opportunity:
Observable demonstration of understanding:
Information or assistance available:
What must remain the player's decision:
Failure or recovery provision:
Evidence available / next verification question:
```

**Worked example:** MW-09 asks the player to use a sound lure to influence the grazer's position and create an opportunity to cross. The intended experience is reading the creature, not identifying a highlighted target. Assume the player can move, place a lure using their supported inputs and perceive an available equivalent of the grazer's response cue. Provide two possible placements and a safe place to watch the result. Both placements can attract the grazer; only one creates the desired crossing opportunity.

For the observable demonstration, ask whether the player can recognize that the lure influences the grazer's movement and use the relationship in a changed layout without a placement recommendation. Keep mapped controls, perceptible cues and appropriate accessibility accommodations available. Preserve the decision about where to place the lure and when to cross. If an early crossing fails, restore the lure and give the player a useful opportunity to reconsider.

The evidence question isn't simply whether the initial crossing can be completed. It's whether the player can use the relationship to make a new decision. No player evidence is available in this paper example.

If you can describe a requirement only as "show the player a tutorial about the lure," you haven't established the outcome yet. You're describing one possible way of delivering information instead of what the player should be able to do with it.

## Phase 1: Define the Learning Objectives

### Step 1: Concept Guardrail

When a feature has twelve rules, it doesn't necessarily follow that your onboarding needs twelve lessons. Some rules will be learned through ordinary interaction. Others may be relevant only in a later mode, or in a situation where their consequences become apparent.

Start with the activity and work backward. What will the player need to perceive, understand, decide and perform to participate in it?

Consider an equipment system. A player might need to know how to equip an item before the first combat encounter. They might need to understand how weapon reach affects their positioning when they first have a choice between weapons. They may have no reason to learn how to dismantle duplicate equipment until they own more than one item. Teaching all three at the same moment can make the information compete without giving the player a meaningful context for most of it.

Conversely, delaying a critical rule until after the player has already made an irreversible commitment can be equally problematic. If a purchase permanently spends a rare resource, relevant information about its consequences should be available before the purchase, not only after it.

Identify the capability at the point where the player needs it. A capability is something the player can understand or do that supports participation in the intended experience. "Learn the inventory" is too broad for a useful test; "recognize which equipment is currently active and change it before entering an encounter" gives you a behavior to inspect.

Distinguish three related concerns:

| **Concern** | **Example** |
|---|---|
| Operation | The player knows how to issue a lure placement input. |
| Rule understanding | The player expects an eligible grazer to investigate a lure within audible reach. |
| Gameplay application | The player uses the grazer's response to create a crossing opportunity. |

You might need to teach or verify all three, but not in the same way. A player who understands the rule but cannot activate the lure has a different problem from someone who activates it without knowing how it alters the creature's behavior.

The eventual application is the reason the operation and rule matter. This doesn't mean every underlying operation needs a lesson. Experienced controller users may already understand movement; players unfamiliar with the input scheme may need supported practice. Verify the assumption rather than forcing every player through an identical prerequisite.

Use [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention|Cognitive Load and Attention]] to examine concurrent information and decision demands. Use [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|Accessibility Design and Accommodations]] to identify barriers between the player and the intended capability.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Identify one representative activity. Describe what the player should be doing, why it matters and what decisions should remain theirs.
2. List the knowledge, perceptions and operations required to participate. Separate understanding the game from the ability to use its controls or perceive relevant information.
3. Work backward from the first meaningful need. Identify any prerequisite knowledge that must already be available before the player reaches that situation.
4. Specify what would count as understanding in observable terms. Look for a decision, prediction, adjustment or application rather than confirmation that a message was dismissed.
5. Identify what players can learn later, access as needed or reasonably discover. Don't make every menu, currency, upgrade or exception part of the opening by default.
6. Record the evidence behind your assumptions about the intended audience. Where information is missing, establish the next test rather than turning your assumption into a requirement.

#### Phase 1 Audit Table (Marsh Warden MW-09)

The fictional prototype needs the player to cross a shallow channel while interacting with the grazer. Consider the following capability map.

| **Capability** | **First meaningful need** |
|---|---|
| Move and orient | Reach an observation position and inspect the creature. |
| Recognize the grazer's response cues | Determine whether it is attending to a stimulus. |
| Place a sound lure | Introduce a stimulus while remaining at a safe observation position. |
| Understand lure influence | Predict how placement changes the grazer's movement. |
| Choose and evaluate a crossing | Use the response to attempt a route without assuming the lure guarantees safety. |
| Recognize an occupied grazer | Later cooperative situation with competing stimuli. |

The opening introductory fixture uses an available grazer and a lure within audible reach. It does not initially require the player to manage several concurrent stimuli. The occupied-grazer case will need its own identifiable cue and appropriate teaching opportunity before players are required to rely on that exception.

The earlier feature contract is still important. The lure has an eligibility condition concerning audible reach, even if every offered position in the first fixture is within reach. That first situation cannot establish whether the player understands the reach limitation. If later gameplay requires judging range, add a representative opportunity to compare reachable and unreachable placements. Do not infer a learned range rule from a fixture in which range never varies.

#### Worked exercise: identify what is actually learned

The team proposes an opening with the following events:

1. A message tells the player how to place a lure.
2. The player places it at a recommended position.
3. The grazer turns and moves away.
4. A highlighted route tells the player where to cross.
5. The player reaches the safe bank.

List what each event establishes. The player has operated the lure successfully if the implementation works. They've been exposed to the change in creature behavior. They've completed a crossing with both a placement recommendation and a route recommendation.

Have they demonstrated that they understand the relationship between placement and creature movement? Not necessarily. You haven't yet observed them making the relevant decision. They might understand perfectly, or they might simply have followed the recommendations.

For MW-09's later comparison, isolate the placement recommendation as the variable of interest. If one candidate also receives an explicit crossing route and the other doesn't, you've introduced another design difference. A comparison might still be useful for evaluating the whole teaching experience, but it cannot isolate the effect of recommending placement. For that reason, do not introduce a differing route recommendation in the two variants defined for this workbook.

Define the target capability more precisely: the player can observe the response to a lure and choose a placement suited to their crossing objective in a new arrangement. Later phases will establish the teaching situation and independent comparison. Recognizing a correct placement in the original arrangement alone isn't the target.

#### Transfer exercise: a mechanic isn't a learning objective

A racing game gives players a boost resource, a brake, a handbrake turn and a drafting bonus. The team proposes introducing all four before the first race begins.

Choose a representative first race. What does the player need to understand from the outset to drive in a reasonably intentional way? Which part of the experience provides a meaningful reason to introduce each additional mechanic? If drafting isn't relevant until the player is competing near other drivers, you may be able to teach it in that context.

Don't automatically remove instruction about braking because you want the player to learn organically. If the input is unfamiliar, provide a supported opportunity to discover how it works before an expensive mistake. Compare what the player can learn through practice with what they need to know before that practice is useful.

#### Red Flag Diagnostic 1.1: The Tutorial Shopping List

> **DIAGNOSTIC STATUS:** Answer YES if the onboarding is organized around features to explain rather than player capabilities; if success is defined by dismissing information or pressing a highlighted button without an opportunity to apply the rule; or if a required capability has no identified prerequisite, first meaningful need or observable demonstration. A YES identifies an instructional design risk, not proof that a particular player failed to learn.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: Player Capability Contract

For each indispensable capability, write the intended outcome as something the player can recognize, do or decide. Identify:

- The reason the capability matters to the intended gameplay.
- The information and inputs the player needs in order to act.
- A representative situation where the rule can be exercised.
- The observable behavior or evidence that would support understanding.
- Which decisions remain the player's responsibility.
- Which accommodations and references remain available.
- What has not yet been verified.

If you cannot identify how the capability contributes to gameplay, question whether the rule belongs in the opening or in the game at all. If the rule needs to be understood but the game provides no observable consequence of using it, review the feedback contract. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design Workbook|Feature Design Workbook]] if the mechanic itself has unresolved rules or unclear requirements.

A learning objective isn't a declaration that all players must complete the same sequence. It describes an outcome you want the experience to support. The path a player uses to acquire it can vary.

##### Protocol B: Prerequisite and Point-of-Need Map

For each capability, list what the player must already be able to perceive, understand or perform. Arrange the opportunities so the player can acquire prerequisites before the consequential decision. Avoid introducing requirements earlier than necessary merely because the associated feature is available.

If the first useful action requires several unfamiliar subsystems, compare options. Make unrelated demands temporarily less intrusive, provide a low-cost opportunity to practice the prerequisite, introduce the new system when it becomes relevant or simplify the mechanic itself. Preserve the decision that gives the activity its value.

When several entry paths exist, determine how each path provides the necessary information. A returning player, a cooperative participant joining a friend and a first-time solo player may need different introductions to the same capability.

Ask the relevant implementation owners to identify supported controls, access requirements and state dependencies. A prerequisite should not silently exclude a player who uses an alternative supported input or accommodation. Use the same capability requirement across viable paths where appropriate, and verify those paths individually.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Learning objectives
Activity / intended experience:
Required player capability and why it matters:
First meaningful need / consequence of not knowing:
Prior knowledge / functional and access prerequisites:
Observable evidence of understanding or application:
Remaining player decisions:
Capabilities to introduce later or leave discoverable:
Alternative entry paths:
Evidence limitations / unresolved learning requirements:
Accountable owner / next verification question:
```

## Phase 2: Teach Through Play

### Step 1: Concept Guardrail

In a platformer, a message explains that jumping while moving allows the player to cover more distance. The statement is accurate. But if the first gap is identical to the second gap and both can be crossed by pressing the highlighted jump button, the player may never need to understand the relationship between movement and jumping.

Instead, give the player an opportunity to try the jump where its result is easy to see and failure costs little. Introduce a gap that gives them a reason to apply the relationship. Later, vary the starting position, distance or landing location while retaining the same underlying rules. The player has an opportunity to discover more than a sequence of inputs.

A playable teaching situation needs a reason to act, an available action and an understandable consequence. Depending on the intended experience, it can also provide a demonstration, explicit instruction, an opportunity to experiment, a useful failure and a chance to repeat a decision. You don't need every one of these elements in every situation. Sometimes a short explanation is clearer than forcing the player to discover an arbitrary convention through trial and error.

The point of teaching through play isn't to eliminate text, prompts or instruction. It is to make the information relevant to an activity the player can actually perform. A control prompt for an unfamiliar input can remove an unnecessary obstacle to the activity. An explanation of what a resource does can prevent an irreversible mistake. Neither requires supplying the answer to the meaningful gameplay question.

This is particularly important when designing an opening around a Core Fantasy. If your tactics game is about evaluating tradeoffs, its introductory encounters should provide an opportunity to evaluate a manageable tradeoff, not simply execute a scripted order. If you remove every decision from the opening, you aren't necessarily making the game more approachable. You may be withholding the very thing the player bought the game to experience.

Use [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design|Teaching Mechanics Through Level Design]] and [[Game Design/Puzzle Design/Teaching Puzzle Mechanics|Teaching Puzzle Mechanics]] for ways to structure playable encounters around a rule. Use the [[Game Design/Workbooks & Tools/Cross-Production/Finding the Fun Workbook|Finding the Fun Workbook]] if the introductory activity itself feels unrewarding even after the player understands it.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Select a learning objective from Phase 1. Identify a playable situation that creates a meaningful reason to use the capability.
2. Inventory the cues, inputs and consequences available before, during and after the action. Verify the intended action is functional in the current build.
3. Identify what information the player needs and what choice the player should make. Separate instruction about the available operation or rule from a recommendation of a particular solution.
4. Arrange a first opportunity to exercise the rule without an unrelated demand dominating the experience. Preserve relevant behavior where possible instead of creating a tutorial-only version of the rule.
5. Establish what happens on an unsuccessful attempt. Determine whether the player receives useful feedback, can revise their approach and can retry at a reasonable cost.
6. Design another situation that changes relevant circumstances without invalidating the underlying rule. Identify which part of the learning objective it gives the player an opportunity to apply.
7. Walk through the situations using different plausible player approaches. Note where the game rescues an incorrect action, makes an instruction impossible, teaches a false relationship or allows successful completion without the intended understanding.

#### Phase 2 Audit Table (Marsh Warden MW-09)

The initial teaching encounter is a shallow channel with a reed grazer nearby. The player needs to reach the marked safe bank and has access to a sound lure. In this first fixture, the grazer has no competing stimulus and both available placement positions are within audible reach.

| **Teaching element** | **Proposed situation** |
|---|---|
| Need | The marked bank establishes a reason to cross the channel. |
| Observation | A safe position lets the player inspect the grazer without immediately committing to a crossing. |
| Available action | Mapped input and appropriate feedback make lure placement available. |
| Consequence | The grazer orients toward and investigates the lure. |
| Variation | One placement draws the grazer away from the crossing; the other draws it toward the crossing. |
| Recovery | An unsuccessful early crossing restores the player to the observation position with the lure available. |
| Application | A differently arranged channel offers the same lure rule with the useful placement on the opposite side. |

Do not confuse the orientation cue with confirmation that the route is safe. It communicates the creature's response to a stimulus. The player must still evaluate position and choose when to move.

Both placements should attract the grazer under the fixture's conditions. If only the recommended position works because it has been specially scripted, the first encounter may teach the player that particular marked positions activate the lure. That isn't the relationship the later encounter needs them to understand.

#### Worked exercise: two ways to teach the same rule

For MW-09, compare two proposed teaching experiences.

**Candidate A: Recommended placement.** The player receives the mapped control information and observes the creature's response. The game also recommends the useful lure placement during the first encounter.

**Candidate B: Contextual information.** The player receives equivalent control and creature-response information, but the game doesn't recommend a placement. The player observes the situation and chooses one of the available positions.

Both candidates use the same first encounter geometry, available placements, lure behavior, cue availability, recovery rule and crossing objective. Neither candidate receives a special recommended crossing route. Both subsequently encounter an equivalent rearranged channel without a placement recommendation.

These are proposals for an experiment, not prescriptions for two supported game modes. Candidate A might help a player complete the initial encounter quickly. Candidate B might provide more opportunities to reason about the relationship. Candidate B might also create avoidable confusion if the available information is inadequate. Neither outcome should be assumed before testing.

Notice what is being changed. The recommendation changes the extent to which the player selects a solution. The control information and readable feedback are still supplied. Removing the recommendation doesn't mean removing access to the mechanic.

Before establishing the later comparison, check that the candidate fixtures expose the same underlying rule. If their implementations differ in lure range, creature reaction, cue timing or recovery, an observation about learning may instead reflect one of those differences.

#### Paper exercise: does the situation demonstrate the intended relationship?

Assume the following simplified fixture requirements. The lure attracts an eligible grazer at either placement, and the useful placement depends on the channel arrangement.

| **Situation** | **Lure at left position** | **Lure at right position** |
|---|---|---|
| First channel arrangement | Draws grazer away from crossing | Draws grazer toward crossing |
| Rearranged channel | Draws grazer toward crossing | Draws grazer away from crossing |

Read the table and identify what a player relying on the memorized instruction "put the lure on the left" would do in each situation. In the original layout, the instruction leads to a useful placement. In the second layout, repeating it creates a less useful creature position.

A player who understands the relationship has a reason to reconsider the position when the layout changes. That doesn't guarantee they complete the crossing: they might misjudge the timing, misunderstand a cue or have difficulty controlling their movement. Later verification must distinguish placement reasoning from the other demands.

The fixture doesn't yet teach the audible-reach limitation or the occupied-grazer exception because those conditions don't vary. Later situations need to introduce them if they are required for participation. Teach the rule that the lure influences eligible creature attention, not an oversimplified promise that a lure always produces a safe route.

#### Worked exercise: useful failure versus expensive failure

Suppose the player places the lure toward the crossing and rushes ahead. The grazer is now closer to the intended route.

What should happen if the attempt fails?

A reset that restores the observation location and the lure gives the player another opportunity to use the information they've acquired. A reset that removes their only lure and sends them back through a long introductory section may instead encourage them to seek a walkthrough or avoid experimentation.

For the fictional introductory fixture, keep the response readable and restore the failed attempt at low cost. Consider whether the player could benefit from seeing the creature's position relative to their chosen route or reviewing an existing cue. Don't immediately award completion simply because the player unsuccessfully attempted the action.

That doesn't require the production game to remove failure costs everywhere. In a later patrol, managing a limited supply of lures may be part of the Core Fantasy. Introduce that cost when players can understand the tool's operation and its tactical implications. If resource scarcity is part of the learning objective itself, retain a meaningful but appropriately bounded resource constraint during the exercise.

Also consider the player who succeeds using a different approach. If the encounter supports avoiding the grazer without placing a lure, that may be a valid expression of the game's agency. It is not necessarily evidence that the player understands lure influence. Provide another useful opportunity to learn the rule instead of labeling every alternative route an error. If a later activity genuinely depends on using the tool, establish a justified progression condition or supply another way to demonstrate the capability.

#### Transfer exercise: teaching through an everyday activity

A crafting game wants players to understand that different materials influence the durability and weight of equipment. The proposed tutorial forces them to craft a particular item using one highlighted ingredient and then closes the crafting interface.

Design a teaching opportunity in which they have a meaningful reason to consider the material. Give them a manageable set of options and useful feedback about the result. Preserve their ability to inspect the consequences. If the first item consumes a scarce material permanently, consider offering a reversible practice context or a low-cost first craft.

What part of the experience communicates the material tradeoff? What opportunity will the player have to apply it to a different item? Are you teaching a reusable relationship or a single recipe?

#### Red Flag Diagnostic 2.1: The Scripted Solution

> **DIAGNOSTIC STATUS:** Answer YES if progression primarily depends on following a specific instruction that supplies the intended gameplay decision; if the teaching encounter uses rules that contradict the subsequent game; if the consequences of different valid actions cannot be distinguished; or if an early failed attempt prevents the player from making a useful adjustment. A YES suggests the situation may teach a script, an incorrect rule or an avoidance strategy. Establish what's actually happening before replacing the encounter.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: Playable Teaching Sequence

Construct a sequence around the required capability. The sequence below is a useful starting point, not a universal prescription.

- **Establish a Need:** Give the player a reason to use the capability.
- **Introduce the Available Action:** Provide enough information for the intended player to act.
- **Make the Consequence Readable:** Show the relationship between the action and its result.
- **Provide Another Opportunity:** Change relevant circumstances while retaining the underlying rule.
- **Combine When Appropriate:** Introduce an additional rule once the player has had an opportunity to use the earlier capability.

Keep the game rules consistent where possible. If the instructional space uses different resource costs, failure consequences or simplified threats, communicate the distinction when it matters. A controlled practice area can be a legitimate abstraction, provided it doesn't lead the player to form a misleading expectation about the real game.

Ask Level Design to construct the meaningful encounter when spatial relationships are important. Ask UX, UI, Audio and relevant presentation owners to help make the cue and operation understandable. Ask Engineering and QA to verify the rules and supported states. The designer must be able to communicate the learning objective and intended decision without prescribing every implementation detail.

##### Protocol B: Feedback and Safe Failure

Identify what the player should be able to conclude from each representative attempt. Include successful use, an ineffective use and a case where the operation is unavailable or misunderstood.

For each attempt, establish:

- The actual outcome and relevant game state.
- The signal communicating the outcome and any supported equivalent.
- The information the player needs to reconsider their decision.
- The time, resource, effort or progress cost of failure.
- The available recovery or retry behavior.
- The conditions under which additional help becomes useful.

Distinguish a mistake the player can learn from and a failure caused by the implementation, inaccessible communication or an inappropriate demand. Don't interpret repeated ineffective input as evidence that the player is unwilling to learn. Inspect whether the action was possible, the feedback was available and the player could respond to it.

If reducing the failure cost allows the player to experiment and understand the rule, compare a bounded practice arrangement. If failure is already clearly understood and deliberately part of the experience, protect its role. Changing failure cost is itself a design decision, not an automatic onboarding fix.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Playable teaching sequence
Learning objective / referenced rule contract:
Situation and meaningful need:
Observation opportunity / available action:
Expected response / readable feedback and supported equivalents:
Player decision retained:
Representative successful and unsuccessful attempts:
Failure cost / recovery / retry:
Next situation and changed circumstances:
Known limitations or simplified practice rules:
Candidate differences and protected conditions:
Implementation owners / next verification question:
```

## Phase 3: Sequence, Assist and Adapt

### Step 1: Concept Guardrail

A mechanic can have an excellent teaching encounter and still be introduced at the wrong point in the game.

Imagine a new player who has just learned to move and use a tool. An encounter asks them to observe three enemies, manage ammunition, read a mission objective, interpret an unfamiliar environmental hazard and follow a dialogue instruction while navigating. They may understand each demand when considered separately, but struggle to manage them together.

You need to consider what the player can reasonably attend to in the situation. Simplify competing demands where appropriate without necessarily simplifying the capability you're trying to teach. When coordinating systems is the meaningful challenge, progressively give players opportunities to coordinate them. Don't just remove the coordination from every encounter.

Onboarding also needs to account for different kinds of players and entry conditions. A first-time player might benefit from a short introduction to a familiar genre's unusual controls. An experienced player may want to skip that introduction. A cooperative player might join after their friends have completed it. A returning player might understand the game's fundamentals but have no experience with a changed rule.

A global tutorial-complete flag is rarely enough to describe all of this. It might indicate which scene a player exited, not which capabilities they practiced, which systems have changed since then or what help they want now. Don't make unsupported assumptions about knowledge based solely on progress, hours played or the number of times someone has launched the game.

An assistance system should help the player overcome a barrier when they need it. Establish whether a hint provides access, communicates a rule, assists reasoning or supplies a solution. Those have different effects on the experience. A persistent cue equivalent or remapped input isn't merely an optional solution hint. A player using it may still be demonstrating completely independent understanding.

Give the player reasonable access to relevant information while respecting the decisions that make the activity valuable. Where appropriate, let them request more specific help rather than automatically interrupting their thought process because a timer expired.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Place the learning opportunities from Phase 2 into a proposed player journey. Identify the first relevant need and the dependency that justifies the order.
2. Identify competing attention and control demands at each introduction. Ask what can remain available on demand, be deferred or be introduced before a consequential situation.
3. Determine what support is continuously available, what is offered at a relevant moment and what additional help the player can request. Distinguish access support, ordinary game feedback, rule reminders and solution-specific guidance.
4. Identify the different entry paths to the relevant activity. Include skipping, replay, resuming, cooperative entry or re-entry following a changed rule where supported.
5. Establish the behavior when progress is interrupted, a requested hint isn't delivered, a required lesson is skipped or a player encounters a system out of sequence.
6. Record how the team will verify each relevant path and identify the conditions that require a progression block. Avoid unnecessary restrictions when a player can safely access the activity and learn in context.

#### Phase 3 Audit Table (Marsh Warden MW-09)

The fictional learning sequence can be separated into several useful opportunities. These are proposed situations rather than a mandatory number of stages or a prescribed duration.

| **Situation** | **Capability to support** |
|---|---|
| Reach the observation position | Operate movement and orient using supported controls. |
| Observe the grazer and available placements | Recognize relevant creature behavior and the crossing objective. |
| First lure encounter | Act, observe the response and use it to consider a crossing. |
| Rearranged channel | Apply the same relationship to a different layout. |
| Relevant range limitation | Understand that an out-of-reach stimulus may not produce the response. |
| Later occupied-grazer situation | Recognize that competing attention can limit the effect of an otherwise eligible lure. |

In the first encounter, both placements are within audible reach. If range is important to future decisions, introduce it in a later controlled situation where the player can observe the difference between an eligible and ineligible location. Don't try to verify range comprehension using the two original arrangements alone.

Likewise, don't introduce the occupied-grazer exception without communication. If the player has learned that eligible creatures investigate a lure, a later uncommunicated non-response can look like a contradiction. Make the occupied state readable. Give players an opportunity to notice the exception before relying on that knowledge during a more consequential activity.

Practice may revisit earlier capabilities rather than locking them into a strictly linear curriculum. If controlling movement and observing the creature require simultaneous attention in the actual game, establish manageable opportunities to combine those actions. Don't make the entire first patrol a series of disconnected control tests that never demonstrates what playing the game is like.

#### Worked exercise: establish assistance boundaries

For Marsh Warden, consider the following hypothetical layers of support. The distinction between layers is their effect on the player's decision, not whether the information appears as text, audio, an icon or something in the level.

| **Support** | **Purpose** |
|---|---|
| Mapped controls and perceptible creature cues | Enable participation and communicate the actual game state. |
| On-demand rule reminder | Restate that a lure affects an eligible grazer within audible reach. |
| Contextual reasoning prompt | Encourage the player to compare where the grazer may move relative to the desired crossing. |
| Placement recommendation | Suggest a specific location, reducing part of the placement decision. |

The first layer should remain available where needed. A player must not have to perform badly to gain access to their supported controls or a readable equivalent of the creature cue. The other layers may be appropriate at different times, depending on the intended experience and the player's request.

A rule reminder can help establish what the tool does without necessarily deciding how to use it. A contextual prompt draws attention to a relevant relationship. A placement recommendation goes further and offers a solution to the current situation.

You might offer more specific guidance if a player requests it, or if the game detects a pattern that suggests they would benefit from an offer of help. Avoid assuming that time spent observing, reading or planning means the player is stuck. Make automatic offers dismissible where appropriate and avoid repeating an offer immediately after it has been declined.

For the MW-09 comparison, Candidate A receives a placement recommendation in its first encounter; Candidate B does not. During the novel crossing, neither variant receives an automatic placement recommendation. Essential access, equivalent control information and ordinary creature feedback remain available. For the planned fictional test, optional solution assistance can be requested and its use is recorded. Phase 4 will distinguish independent application from assisted success.

The comparison isolates a guidance decision; it doesn't require permanently removing useful assistance from the product.

#### Worked exercise: handle different entry paths

Consider what happens when a player reaches the later patrol rather than the opening teaching encounter.

| **Entry path** | **Proposed behavior** |
|---|---|
| First-time solo player | Introduce the lure in a relevant low-cost situation before relying on it in a consequential encounter. |
| Experienced player skipping an introduction | Provide a clear route into play with current controls, cues and recoverable opportunities to practice. |
| Player resuming a patrol | Restore or safely re-establish the activity state and relevant objective. |
| New cooperative participant | Communicate the current goal, make supported inputs available and provide appropriate practice or assistance. |
| Returning player after a change | Surface the relevant changed rule at the point of need and offer a refresher. |

These are design requirements to investigate with the responsible disciplines. They do not mean every game mode must support joining in progress or that every session can be restored. Confirm what your game actually supports before designing around it.

If cooperative entry depends on the grazer's occupied state, a newly joined player may need an immediate explanation of that state. Requiring them to repeat the full solo introduction could delay participation without resolving their actual knowledge gap. Suppose the supported co-op patrol includes a place to safely observe competing stimuli. Use that opportunity to teach the relevant rule, with an optional recap of lure operation if needed.

If a competitive or cooperative activity genuinely requires a capability that a new participant cannot learn safely during the activity, consider an accessible practice opportunity or a clearly justified prerequisite. Don't assume that a completion flag verifies the capability. Conversely, don't create a mandatory skill examination merely because a tutorial can be skipped. Establish why the dependency is necessary and what alternatives are feasible.

#### Returning to a changed rule

A returning player previously learned that a grazer reacts to an eligible lure. Imagine a later revision changes how competing stimuli establish priority. Before the player makes a decision that depends on the new behavior, communicate the relevant difference and offer an opportunity to exercise it.

Don't treat all previously established knowledge as obsolete. Retain what is still valid, including the player's saved progress and supported preferences, subject to the actual migration requirements. Identify precisely which rule changed and how it affects an activity they want to perform.

Read [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up|Returning Players and Catch-Up]] for re-entry beyond mechanical learning, such as progression and loadout barriers. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Post-Launch Support Workbook|Post-Launch Support Workbook]] when changing onboarding interacts with already shipped progression, player commitments or a supported release.

#### Paper exercise: distinguish completion, interruption and re-entry

The fictional team plans an instructional progress condition for the first crossing. Before implementing it, inspect these representative conditions.

| **Condition** | **Question to resolve** |
|---|---|
| Player leaves before the first lure attempt | Can they resume or re-enter a situation where the tool is available? |
| Player fails after consuming the practice lure | Is the practice resource restored and the observation position usable? |
| Player completes via a different supported approach | Is the capability still required later, and where can it be learned if needed? |
| Player skips the introduction | Are the necessary controls and rule information still available? |
| Player changes supported input or cue settings | Can they use and interpret the mechanic without being trapped in a prompt expecting the previous configuration? |
| Player returns after rule revision | Are relevant current instructions available without invalidating unrelated accomplishments? |

The table is not a save-state specification. The expected player-facing outcomes need to be translated into supported state and implementation contracts with Engineering and QA. Verify repeated entry, interruption and relevant settings changes. If a player cannot satisfy a progression condition because the prompt is awaiting an unavailable input, fix the blocker instead of making the tutorial more explicit.

#### Transfer exercise: introduce systems when they become useful

A cooperative survival game introduces shelter building, farming, crafting, basic combat, an advanced weather system and group trading in its original opening sequence.

Rearrange the sequence for a first-time player who wants to explore with a friend. Identify which capabilities are indispensable for the first supported shared activity and which can be introduced later. Consider what a friend can teach socially, but avoid assuming every player will have an experienced teammate or that a teammate's instructions are always correct.

What happens to a player who joins after shelter construction is complete? What happens when they reach a new crafting recipe after skipping an earlier message? Where can they learn the crucial weather rule before it becomes consequential?

The exercise isn't asking you to make every activity accessible at every progression level. It's asking you to distinguish a deliberate gameplay progression requirement from a preventable gap in learning opportunity.

#### Red Flag Diagnostic 3.1: The One-Size-Fits-All Tutorial

> **DIAGNOSTIC STATUS:** Answer YES if all players must repeat the same introduction regardless of entry conditions; if skipping or interruption can remove necessary knowledge, resources or supported inputs; if solution help automatically overrides the intended decision or is confused with essential access; or if new rules are combined before the player has an appropriate opportunity to learn their prerequisites. A YES identifies a sequencing, assistance or entry-path risk that needs investigation.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: Layered Assistance and Optionality

Describe what help is available and when, rather than creating a single category called tutorial assistance.

Start by establishing persistent access and the normal feedback the rule requires. Identify relevant reminders or explanatory references. Then compare progressively more specific help when a player encounters difficulty, from a reminder of an available action to a contextual suggestion or an explicit solution.

Choose what fits the intended experience. Sometimes direct instruction is the most useful and least intrusive choice, particularly for an arbitrary input convention or an important irreversible consequence. Sometimes players value experimenting and solving the situation independently. Where assistance reduces a meaningful decision, make that distinction explicit in the design and test plan.

Establish trigger, repeat, dismissal, replay and cancellation behavior. If the game offers help automatically, verify that it doesn't repeatedly interrupt players who are thinking, communicating or deliberately trying an alternative. If help can be requested, verify the player can discover and operate the request path using supported inputs.

Coordinate presentation and access requirements with the relevant specialists. Use [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing|Accessibility Testing]] for establishing evidence about accommodations and relevant player access needs. Don't remove essential support to create a supposedly more rigorous learning test.

##### Protocol B: Accessible Re-entry and Progress Boundaries

Map the supported ways players reach the learning situation. Establish for each path what needs to be known, what state is required to participate, how the information remains available and what happens when the player leaves or returns.

Separate instructional progress, feature access and gameplay progression requirements. Exiting a tutorial scene may be a sufficient record of scene completion, but doesn't imply that all capabilities have been verified. A meaningful gameplay prerequisite may be justified independently of the tutorial. If it prevents access to an activity, communicate the condition and provide a supported way to meet it.

Review interruption, repeated input and changes in supported controls or cue settings. Plan relevant recovery conditions with Engineering. QA should be able to verify the expected behavior, including alternative paths and negative cases.

Where the game has changed, identify the prior knowledge that remains useful and the new requirement that must be introduced. Prefer a scoped reintroduction over replaying unrelated content. Link the change to its authoritative rule contract and record which existing teaching situations, tips, help resources and acceptance cases need revision.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: Sequencing, assistance and re-entry
Learning objectives and dependency order:
Point of need / competing demands:
Supported continuous feedback and access equivalents:
Action or rule reminder / contextual help / solution assistance:
Offer or request triggers / repeat / dismiss / replay:
First-time, skip, cooperative and returning entry conditions:
Resume and recovery behavior / state dependencies:
Required gameplay progression boundaries and rationale:
Cases requiring a changed-rule refresher:
Relevant implementation owners / unresolved verification:
```

## Phase 4: Verify Understanding and Transfer

### Step 1: Concept Guardrail

You run a playtest and discover that nearly everyone completes your first tutorial. Very few players become stuck. They follow the directions, perform the necessary actions and move into the game.

When asked what would happen if they used the same ability in a slightly different situation, several cannot make a reasonable prediction. Some are surprised when the game doesn't highlight a solution next time.

What did your completion metric tell you?

It told you that those players could complete that particular encounter under the conditions you provided. That's useful evidence about the immediate experience, but it doesn't establish that they acquired the capability they will need later.

Transfer is the application of learned knowledge or a learned capability in another situation. If you are teaching a rule, design an opportunity for the player to encounter that relationship in a different context. Keep the rule intact while changing circumstances that require the player to reconsider their decision.

Consider a puzzle in which a player learns that a battery can be moved between machines. If the second puzzle uses the same arrangement, memorizing the original solution can be enough. If the second puzzle changes which machine needs power, the player has a reason to apply the relationship rather than repeat the route. The alternate arrangement should not require a new, unintroduced rule that makes it impossible to tell why the learned capability was or wasn't used.

Successful transfer is not the only evidence of learning. A reasonable prediction, deliberate adjustment following a mistake or recognition of an applicable rule can help you investigate what the player understands. Likewise, failure to complete a new encounter can have several explanations. A player might understand the relevant rule but struggle to execute the action, perceive another signal or manage a newly introduced demand.

Don't turn a learning investigation into a judgment about the player. You're trying to learn what the design communicates and supports, not establish whether someone deserves to play the game.

Different objectives require different evidence. If the capability is operating a menu, an independent change of equipment in a representative context may be enough. If the capability is choosing a useful equipment configuration, menu operation is only a prerequisite. If the capability is retained knowledge after returning to a game, an immediate transfer test alone cannot establish that it has been retained.

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Playtesting Workbook|Playtesting Workbook]] to plan the comparison and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|Observing Player Behavior]] to separate what you actually see from your interpretation of it.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Select a specific learning objective and its playable teaching opportunity. Record what evidence would support the intended capability, and what could produce the same outcome without understanding.
2. Define a representative transfer situation. Retain the rule and necessary access, while changing the relevant decision context. Identify any new demand that could confound the comparison.
3. Record the build, rule revision, candidate differences, supported inputs and feedback, reset behavior, test window and conditions under which help may be requested.
4. Select participants appropriate to the learning question. Record relevant prior exposure. If comparing candidates, establish an assignment approach and avoid inadvertently giving one group more familiarity with the situation.
5. Define outcomes before reviewing the results. Distinguish instructional completion, unaided decision-making, assisted success, recognition or prediction, non-attempt, interruption and missing observations. Decide how each outcome will be recorded.
6. Make the activity functional and accessible. If a required action or cue doesn't work, record the invalidating condition and investigate it with the responsible owner. Do not hide missing observations or assign them to an outcome category they do not belong to.
7. Observe the activity before intervening. Record any tester intervention, including an unplanned explanation or suggested solution. Don't withhold necessary support just to preserve a cleaner measurement.
8. Compare the available evidence with the intended capability. Identify what can reasonably be concluded, competing explanations, what remains unverified and the next decision or investigation.

#### Phase 4 Audit Table (Marsh Warden MW-09)

The team wants to investigate whether recommending a lure placement helps players learn the relationship or encourages dependence on a specific solution.

The proposed comparison uses first-time participants in two teaching conditions. Candidate A recommends the useful placement during the first crossing. Candidate B provides the same mapped controls, readable creature feedback and relevant information, without recommending a placement. Geometry, rule behavior, recovery and the intended objective are held constant between candidates.

Both groups subsequently encounter an equivalent rearranged channel. The useful lure placement is on the opposite side relative to the first situation. Neither group receives an automatic placement recommendation in the novel crossing. Optional solution assistance is available if requested and its use is recorded. Essential input support and accessible cue equivalents are available in both conditions.

| **Measure** | **What it tells us** |
|---|---|
| First crossing completion | Whether the player completes the instructional situation within the agreed test window. |
| Prediction before the novel attempt | Whether the player anticipates the creature's response to a specified candidate placement in the changed context. |
| Independent novel crossing | Whether the player completes the changed situation without requesting or receiving solution assistance during that attempt. |
| Optional solution assistance request | Whether the player requests more specific guidance during the changed situation. |

For this comparison, present a candidate placement in the novel arrangement and ask the player to predict whether the eligible grazer will move toward or away from the crossing. Record the predicted direction before the attempt. A correct prediction matches the fixture's response rule and geometry; it isn't a prediction that the crossing is guaranteed to be safe. Accept an accessible equivalent response such as selecting or indicating the expected direction rather than requiring spoken explanation. Use an equivalent probe and timing in both candidates. Avoid revealing the solution through the question itself. If asking the question changes the way players approach the subsequent attempt, account for that possibility and consider a separate observation that doesn't require a prior verbal probe.

Optional solution assistance in the test is deliberately separate from control remapping, accessible cue equivalents and other support essential for participation. The observation of an independently successful crossing must not disqualify someone for using their supported input or feedback settings.

#### Fictional MW-09 comparison packet

The supplied paper exercise includes 16 participants per teaching condition. These numbers are invented for this workbook. No actual experiment was conducted.

| **Observed outcome** | **A (16)** | **B (16)** |
|---|---:|---:|
| Complete first crossing within test window | 15 | 13 |
| Independently complete novel crossing | 8 | 12 |
| Correctly predict grazer response before novel attempt | 9 | 12 |
| Request optional solution assistance during novel crossing | 5 | 3 |

The test harness offers the novel crossing to all 32 participants, including those who didn't complete the first crossing. The first crossing is not used as an eligibility filter. All countable outcomes in the supplied packet are available; each participant is counted once per measure.

For the paper fixture, define independent completion conservatively as successful completion without requesting or receiving solution assistance during the novel attempt. Anyone requesting optional solution assistance is excluded from this measure even if they later finish; someone receiving an unsolicited solution is also excluded. Essential access support does not count as solution assistance. This is a measurement convention for this fixture, not a judgment about a player's understanding. In a real investigation, retain request, delivery and subsequent action separately.

These are separate measures, not disjoint categories that can be added together. The same participant could complete the first crossing, correctly predict the grazer's response and then fail to cross independently. The table doesn't supply the individual-level relationships necessary to determine which participants did each of those things.

#### Paper exercise: compare the results before proposing a change

For each condition, calculate the proportion completing the first crossing and independently completing the novel crossing. Use all 16 participants assigned to that condition as the denominator for these fictional measures.

| **Measure** | **A** | **B** | **B - A (pp)** |
|---|---:|---:|---:|
| First crossing completion | 15/16 (93.75%) | 13/16 (81.25%) | -12.5 |
| Independent novel crossing | 8/16 (50%) | 12/16 (75%) | +25 |
| Correct novel prediction | 9/16 (56.25%) | 12/16 (75%) | +18.75 |
| Optional solution assistance request | 5/16 (31.25%) | 3/16 (18.75%) | -12.5 |

The differences in the final column are in percentage points (pp), not relative percentage changes. A common mistake would be to calculate independent transfer using 15 participants for A and 13 for B because those are the initial completion counts. That would describe a different comparison and exclude some of the people who were given the later opportunity. For the supplied harness the intended denominator is 16 in both conditions. In an actual study, if participants withdraw, the next encounter is not offered or observations are missing, preserve those distinctions rather than silently treating every unavailable outcome as a successful or unsuccessful attempt.

What does this example suggest? Candidate A has more initial completions in the given window. Candidate B has more independent novel completions and more correct predictions. Candidate B also has fewer solution assistance requests. This raises a useful question about the tradeoff between helping someone get through the initial encounter and supporting their ability to make a later decision.

It does not establish that Candidate B is universally preferable, that the recommendation causes dependence in a real population, or that players enjoy B more. The fictional sample is small and aggregate. Even in a real comparison you would need to inspect recruitment, prior experience, assignment, fixture validity, observation quality, accessibility and relevant individual behavior before interpreting the difference.

There isn't enough information here to calculate total novel completion, including assisted successes. The five assistance requests in A do not necessarily represent five additional successful crossings. The same applies to B's three requests. Don't invent those outcomes to make an attractive completion statistic.

#### Worked exercise: reconcile contradictory evidence

The team sees the initial completion figures and proposes Candidate A for the opening. Someone else sees the independent transfer figures and argues for removing all instructional support.

Both proposals need more consideration.

The original experience is about interpreting creature behavior and making a decision about how to intervene. A recommendation may help players understand how the tool is used in context. It may also make it unnecessary for them to reason about placement in that situation. A less supported encounter could provide more opportunities to learn the relationship, or it could leave some players without the information they need.

A responsible next step is to compare the actual approaches that players took. Inspect whether they watched the grazer, understood the consequence of the action, relied on the recommendation, experimented with another location or encountered a control or cue problem. If the available record cannot establish those behaviors, qualify the explanation as a hypothesis and plan the observation.

Consider a candidate that preserves the readable rule and available control information but offers a placement recommendation only when requested or when appropriate help is accepted. Verify the revised offer and dismissal behavior, and compare both completion and transfer. That would be a new candidate with a new assistance policy; its expected benefit cannot be inferred as a measured result from the two existing conditions.

Also establish how players experienced the activity. Someone who successfully applies the lure rule may dislike waiting for creature movement. Someone who enjoys the first crossing may still struggle to use the relationship later. Use relevant experience evidence alongside the learning measures instead of claiming that the candidate with the higher transfer figure is automatically more fun.

The fictional decision is to investigate layered help while preserving the observation and placement decision, not to finalize the onboarding from this table alone.

#### Transfer exercise: separate learning from execution and preference

An action game introduces a parry. A player can describe the intended timing relationship and correctly recognize the attack signal but repeatedly presses the control too late. Another successfully parries several times in the introductory encounter but struggles when the enemy uses a differently timed attack. A third demonstrates appropriate timing in the alternative encounter but says that parrying isn't an activity they enjoy.

Identify at least one plausible explanation and verification question for each case. Does the player understand the signal? Can they execute the input? Does the later encounter use the same relationship or introduce an uncommunicated exception? Does mastering the mechanic contribute to the intended experience?

Do not assume that a successful parry by itself establishes understanding. Do not assume that an unsuccessful parry establishes misunderstanding. Inspect the relevant conditions before deciding whether to improve teaching, modify the execution demand or reconsider the underlying activity. If access requirements contribute to the execution problem, involve the relevant specialists rather than treating access as a measure of competence.

#### Red Flag Diagnostic 4.1: The Completion Metric Trap

> **DIAGNOSTIC STATUS:** Answer YES if the evidence of learning is exclusively tutorial completion, button presses, time spent or messages dismissed; if the transfer situation relies on a memorized solution, introduces an unsupported new rule or removes necessary access; if assisted and independent outcomes are combined without distinction; or if participants, missing observations and denominators are not accounted for. A YES shows that the evidence may not answer the learning question. It does not establish that players failed to learn.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: Independent Transfer Comparison

Describe the capability and the learning opportunity. Identify the changed decision context that lets the player apply a consistent rule without requiring a memorized placement, route, sequence or answer.

Establish candidate differences and protected conditions before reviewing the results. The comparison must retain any information and access needed for the intended capability. Define what counts as ordinary game information, what counts as solution assistance and when requests, delivery and tester intervention are recorded. A requested hint may not be delivered successfully; record the distinction. When multiple changes are tested together, be honest that the comparison evaluates the combined experience, not the isolated effect of each individual change.

Record the applicable denominators, observation windows and incomplete or invalid cases. If a new situation is too demanding for reasons unrelated to the capability, revise the fixture or add a more targeted observation. If the final game requires several rules to be combined, test that combined application separately.

Where the intended outcome includes remembering the capability after an absence, plan an appropriate delayed or returning-player observation. Don't infer durable retention from successful immediate application.

##### Protocol B: Evidence Reconciliation and Iteration

Compare completion, independent application, assistance requests and representative observations against the intended capability. Identify competing explanations for contradictory results and the evidence that would distinguish them.

- **Preserve:** Retain an effective teaching opportunity when evidence supports the intended behavior.
- **Improve Teaching:** Revise the cues, context, recovery or assistance when the mechanism works but the learning opportunity doesn't meet the need.
- **Change Sequence or Rule:** Reconsider dependencies, complexity or the activity itself when the learning demand doesn't justify its contribution to the experience.
- **Investigate:** Identify the smallest credible next comparison when available evidence is insufficient.

The first three are the workbook's action paths; investigate is the disposition when evidence does not yet justify choosing one. None is a label for players. Keep the rationale, candidate version, open questions and protected experience in the record. Establish what evidence is needed before changing the wider onboarding or releasing a candidate. Use [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|Diagnosing Symptoms and Root Causes]] when the observed behavior doesn't yet establish the mechanism behind a problem.

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Understanding and transfer investigation
Learning objective / current build and rule revision:
Teaching candidate(s) / exact differences / protected conditions:
Novel situation / changed circumstances / functional prerequisites:
Participant eligibility / prior exposure / assignment:
Outcome definitions / comparison window / denominators:
Access, ordinary feedback and solution assistance policy:
Initial completion / independent application / assisted outcome:
Predictions, observed approaches and competing explanations:
Non-attempts / invalid or missing observations / limitations:
Decision or next investigation / evidence required / owner:
```

## Phase 5: Integrate and Maintain Onboarding

### Step 1: Concept Guardrail

Onboarding is part of the game, not an isolated presentation layer you finish once and never visit again.

Imagine that, during late production, a designer changes an ability from single use to a cooldown. The combat system is updated, its description is rewritten and the new version is judged an improvement. The opening encounter still tells the player that the ability can be used only once.

Even if the gameplay works correctly, the onboarding now contradicts it.

The same problem can happen when a level layout changes, a supported input is remapped, a previously optional feature becomes a requirement or an accessibility setting changes how critical feedback is presented. The people responsible for those changes may not realize the introduction depends on them.

Treat the learning experience as a maintained dependency of the gameplay rules. Record which instructional situations, help resources, cues, progression conditions and verification cases depend on a mechanic. When that mechanic changes, the team should be able to identify the affected work rather than discovering an obsolete lesson during a release playthrough.

Establish ownership without assuming Design needs to implement every solution. Design typically owns the learning objectives, meaningful gameplay decisions and intended outcomes. Level Design, UX, UI, Audio, Art and Accessibility may own portions of the player-facing experience. Engineering owns the relevant implementation contracts. QA verifies the supported scenarios and helps investigate defects. Production coordinates capacity, dependencies and release obligations.

A small team can combine these responsibilities. The distinction is still useful: someone must own the intended experience, someone must make it work, someone must check that it works and someone must coordinate the change.

Also distinguish technical acceptance from learning validation. QA can verify that a cue appears in the appropriate state, that a lure is restored and that a player can re-enter an interrupted scene. Those checks are necessary to support the intended experience. Passing them does not prove that the player understands the rule or enjoys the activity.

Use [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|Acceptance Criteria and Working with QA]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness|Feature Handoff and Release Readiness]] to communicate the design outcomes and dependency checks to the people delivering them.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Collect the agreed capability requirements, teaching situations, assistance behavior, entry paths and investigation outcomes from the earlier phases.
2. Associate each with its current authoritative rule, content, control mapping, feedback and relevant saved or session state. Mark unresolved or provisional decisions rather than presenting them as approved contracts.
3. Assign accountability for the player-facing outcome and the implementation and verification work. Identify who needs to be consulted before dependent behavior changes.
4. Write representative acceptance cases describing expected observable behavior. Include interruption, retry, skipped introductions, alternative supported inputs and feedback, and cases where a tutorial triggers or should not trigger.
5. Distinguish implementation verification from evidence supporting the learning objective. Specify which tests require actual players and what evidence is still missing.
6. Identify changes that require a new or revised teaching opportunity. Establish a supported reintroduction path for affected returning or cooperative players where relevant.
7. Review the scope and cost of maintaining the proposed onboarding. Avoid producing a separate expensive bespoke tutorial for every content variation where consistent reusable cues and teaching opportunities could serve the intended outcome.

#### Phase 5 Audit Table (Marsh Warden MW-09)

The fictional team has a provisional teaching plan and a proposed comparison. The learning requirement is to understand eligible lure influence and apply it to a changed crossing arrangement. Actual learning evidence is still pending.

| **Dependency** | **Player-facing requirement** |
|---|---|
| Lure rule | Supported eligible placements produce the defined creature response. |
| Initial and novel layouts | The useful placement differs while the relevant rule is retained. |
| Creature behavior and cues | The player can perceive the applicable response using supported feedback settings. |
| Practice recovery | An unsuccessful early crossing restores the observation position and available lure. |
| Assistance | Control information and ordinary rule feedback remain available; solution help follows its applicable candidate or approved policy. |
| Entry and progress state | A supported resume, skip or re-entry path provides the required actions and information without an unintentional dead end. |

If the team changes the audible reach of the lure, both fixtures need to be reviewed. A position that previously attracted the grazer might become unreachable. If the two teaching candidates cease to expose equivalent behavior, an apparent change in learning outcomes can reflect a new mechanical difference. Update the affected layout or intended learning opportunity, the rule description and the verification case before interpreting such a comparison.

#### Worked exercise: write acceptance before marking a lesson finished

Use the following representative fictional acceptance cases. They aren't a complete QA test plan and no result has been observed yet.

| **Scenario** | **Expected observable behavior** |
|---|---|
| Eligible lure at first-arrangement left position | Grazer investigates the lure and moves away from the crossing; relevant response cue is available. |
| Eligible lure at first-arrangement right position | Grazer investigates the lure and moves toward the crossing; no hidden tutorial-only rule prevents this placement. |
| Eligible lure at novel-arrangement right position | Grazer investigates the lure and moves away from the crossing under the same relevant rule. |
| Eligible lure at novel-arrangement left position | Grazer investigates the lure and moves toward the crossing. |
| Unsuccessful early crossing | Player is returned to the observation position with a usable lure. |
| Candidate A initial encounter | Placement recommendation is delivered under its defined condition; the remaining supported decision is available. |
| Candidate B initial encounter | Equivalent ordinary control and creature feedback is supplied, without an automatic placement recommendation. |
| Novel crossing in either candidate | Ordinary feedback and essential access persist; no automatic placement recommendation is supplied. Optional requested solution assistance is recorded. |
| Supported input or cue setting changes | The relevant operation and information remain available using the supported configuration. |
| Supported interruption or re-entry | Player can resume or reach an appropriate valid situation with necessary state and information; no inaccessible tutorial-only progress gate. |

The result of the first four cases depends on the specified fixture geometry, audible reach and available attention. They test the intended behavior of the implementation in those circumstances, not a universal rule that a particular side is safe. Neither placement guarantees that a crossing attempt is safe.

The last two cases need clarification from the relevant implementation owners about actual supported settings and resume behavior before they become executable tests. Avoid writing a release requirement that assumes the game supports a feature just because it would be convenient for the tutorial.

After implementing and verifying the fixture, run the planned learning investigation separately. A correct implementation of Candidate A and Candidate B does not establish a preference between them.

#### Worked exercise: the new exception

Suppose the team introduces a creature with an occupied attention state that prevents the usual lure response. The rule is meaningful in the cooperative patrol the team wants players to encounter later.

A designer changes the creature's behavior and the visual effect on the lure. QA can verify that the tool does not redirect a creature whose attention is locked. But the introductory message still implies that the creature always follows the lure.

Don't solve this solely by adding the entire advanced rule set to the first screen. Inspect when the player genuinely needs to understand the new distinction. Retain the early practice with an eligible grazer, and communicate the limitation accurately without unnecessarily expanding the first learning demand. Add a representative later situation in which the player observes the occupied state and sees the useful distinction between available and unavailable attention.

Players who have completed the original introduction may also encounter the revised requirement. If the change affects a released version, surface a relevant refresher at the point of need and preserve useful prior learning. Establish which active activities, supported sessions or already-earned player resources need protected behavior. Coordinate a safe release with the responsible team, using the [[Game Design/Workbooks & Tools/Production & Maintenance/Post-Launch Support Workbook|Post-Launch Support Workbook]] where appropriate.

If the change affects existing practice layouts, prompts, feedback and help resources, update them with the new rule contract. Don't leave an outdated explanation in a help screen because the opening was already revised.

#### Transfer exercise: preserve the mechanic, change the content

A puzzle game has twenty variations of a powered-door mechanic. Initially the team designs a unique explanation for each room. A late change establishes that two batteries can power a different set of compatible sockets, and every explanation needs revision.

Identify what information can be communicated consistently through socket behavior and feedback across the content family, what belongs in a reusable rule reference and what each room needs to communicate about its unique arrangement. Keep meaningful exceptions explicit.

The player should learn a rule they can use in new arrangements; the team should maintain a contract it can reuse in those arrangements. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Content Design Workbook|Content Design Workbook]] when introducing or maintaining a reusable family of teaching situations. Reusable content shouldn't mean identical solutions. It should retain the applicable rules and provide appropriate variation.

#### Red Flag Diagnostic 5.1: The Forgotten Lesson

> **DIAGNOSTIC STATUS:** Answer YES if a change to a mechanic, cue, control, layout or progression requirement can invalidate existing teaching without an identified dependency; if no one owns the learning outcome, implementation or verification; if technical completion is treated as proof of learning; or if returning players may encounter changed rules without an appropriate opportunity to understand them. A YES identifies an integration and maintenance risk rather than proof that the current opening is ineffective.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: Production Integration and Acceptance

Create traceable relationships between learning objectives, the current game rules, representative teaching and transfer opportunities, existing help resources and player-facing progression behavior. Keep the source of each rule identifiable instead of duplicating its entire specification in several separate instructional documents.

For each target capability, identify the accountable owner, implementation contributors, verification cases, state and content dependencies and unresolved requirements. Coordinate release decisions with the appropriate owners. If implementation validity, accessibility or learning evidence is still missing, establish the necessary next action and any resulting scope limitation.

Write QA acceptance around observable behavior, including meaningful failed attempts, supported alternatives and cases that should not trigger an instructional intervention. If a player has skipped or declined a lesson and re-enters a supported activity, ordinary controls and rule feedback should remain available; the decision to offer a reminder or repeat instruction must follow the approved policy, not the existence of a generic completion flag. Distinguish those cases from the playtest evidence needed to understand how the experience teaches. A technically correct lesson can still lead the player to form the wrong expectation.

##### Protocol B: Reintroduce and Reverify

When relevant gameplay or content changes, identify which learning requirements have changed and which remain valid. Review the existing introductory situations and the subsequent contexts where players need the rule. Update the source contract, affected help resources, triggers, fixture requirements and verification cases accordingly.

Design a targeted reintroduction only where players need it. Consider contextual reminders, optional refreshers and low-cost opportunities to apply a changed rule. Preserve compatible progress and prior accomplishments. Account for supported alternative entry paths, including those that bypass the original opening.

Verify the changed implementation, recheck the relevant teaching and transfer conditions and retain access support. If the new design creates a different capability requirement, investigate that requirement rather than treating previous tutorial completion as proof of understanding.

If an update invalidates previous evidence, retain the record of what was tested and identify the scope that needs re-examination. Don't silently carry a learning approval from one rule revision to another.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Onboarding integration and maintenance
Capability / current authoritative rule and build:
Teaching and transfer situation references:
Dependent controls, cues, content, help and state:
Accountable outcome owner / implementation and QA owners:
Representative acceptance cases / supported alternative entry:
Implementation verification / outstanding blockers:
Actual player-learning evidence / open questions:
Change triggers / affected instructional resources:
Re-entry and refresher requirements / protected prior progress:
Integration decision / next review / remaining scope:
```

## Supporting Worksheet: Assistance and Transfer Test Card

Use this worksheet when you're considering adding, removing or modifying guidance for a particular learning opportunity. It is also useful when an existing tutorial has a high completion rate but subsequent gameplay suggests that players aren't applying the rule.

Begin with the learning objective rather than the assistance feature. A recommendation may be helpful because it tells the player how to operate an unfamiliar control, because it communicates a rule or because it gives them the solution to a decision. Separate those functions so you can investigate the useful part without unnecessarily removing the others.

Don't use this card to remove features that are necessary for access. Verify the supported inputs and readable feedback in both teaching and transfer situations. If your question concerns access itself, establish a suitable investigation with the relevant specialists and players rather than treating an inaccessible condition as a valid control group.

```markdown
### Assistance and transfer test card
Project / capability ID / rule revision:
Meaningful decision the player should make:
Current teaching opportunity:
Observed issue / evidence / plausible explanations:
Persistent access, controls and ordinary feedback:
Candidate A guidance:
Candidate B guidance:
Single intended difference or combined change under investigation:
Protected rules, content, recovery and comparison conditions:
Novel decision context / retained underlying rule:
Automatic offer / player request / dismissal / replay behavior:
Independent success definition / assisted success definition:
Observation window / eligible population / prior exposure:
Prediction or behavior probe / intervention policy:
Non-attempt, interruption and missing-observation handling:
Technical acceptance prerequisites:
Decision criteria / interpretation limits:
Result / next investigation / accountable owner:
```

**Worked example:** MW-09 examines the difference between an initial recommended lure placement and contextual information without that recommendation. Preserve the ordinary creature cues, mapped controls, available placements and recovery rules. In the novel encounter, change which placement draws the grazer away from the crossing, not the underlying response rule. Allow optional solution assistance on request and record it in both conditions. For the MW-09 measure, an independently successful crossing involves neither requesting nor receiving solution assistance during the novel attempt; supported control and feedback accommodations remain available.

The paper evidence in Phase 4 suggests a tradeoff between initial completion and later independent completion. It doesn't establish that all recommendations are harmful. A useful next candidate offers more specific help when requested, while retaining the underlying information and decision. Compare that candidate in a credible fixture before approving it. The existing paper exercise supplies no evidence about the new candidate.

## Master Deliverable: The Player Onboarding Brief

### How to Synthesize Your Results

The purpose of the Player Onboarding Brief is to communicate what you're helping players learn, how the game provides that opportunity and what evidence will support the design decision. It shouldn't become another complete specification of every rule in the game.

For an individual feature, the brief may be no more than a few learning objectives, a representative practice opportunity and an agreement about what needs to be verified. For an entire opening or a substantial system introduction, it may reference several feature contracts, levels, content families and investigations.

Use the phase entries you created rather than repeating the work. Attach the relevant assistance and transfer card when you're comparing a guidance policy or a teaching candidate. Keep the rules in their appropriate authoritative specifications and reference those records here. If you're changing a rule to make it easier to learn, record the proposed change and why it preserves the intended experience.

State which items are requirements, which are candidate solutions and which are supported by evidence. A proposed learning situation is not a verified teaching situation. Technical acceptance and learner validation are separate decisions.

```markdown
# [Project] - Player Onboarding Brief

## Identification and intent
Project / capability or decision ID / build and rule revision:
Intended audience and supported entry paths:
Intended player experience / relevant gameplay decisions:
Accountable design owner / contributing disciplines:
Evidence status / decision scope:

## 1. Learning objectives
Required capability / first meaningful need:
Prior knowledge / supported inputs / access requirements:
Observable demonstration of understanding:
Decision that remains with the player:
Capabilities deferred or available on demand:
Unresolved prerequisites:

## 2. Playable teaching sequence
Authoritative rule / relevant mechanic contract:
Teaching situation / available action / consequence:
Feedback and supported equivalents:
Representative success and failure / recovery cost:
Later situation / changed circumstances:
Practice-specific differences from ordinary gameplay:

## 3. Sequence, assistance and re-entry
Learning order / dependencies / competing demands:
Persistent access and ordinary feedback:
Rule reminders / contextual help / solution assistance:
Offer, request, repeat, dismissal and replay conditions:
First-time, skip, resume, cooperative and returning paths:
Justified progression boundaries / recovery obligations:

## 4. Understanding and transfer
Question / teaching candidates and exact differences:
Protected conditions / transfer situation:
Eligibility / prior exposure / assignment / observation window:
Independent and assisted outcome definitions:
Participant observations / denominators / missing evidence:
Interpretation / alternative explanations / experience evidence:
Disposition / next comparison / acceptance of remaining uncertainty:

## 5. Production integration and maintenance
Dependent rules, cues, controls, content and state:
Outcome owner / implementation and verification owners:
Representative acceptance and regression cases:
Implementation readiness / learning-validation status:
Change triggers / instructional resources to revisit:
Re-entry or changed-rule requirements:

## Decision and remaining obligations
Agreed direction and authority:
Alternatives rejected or deferred / rationale:
Evidence references and limitations:
Outstanding requirement / owner / next action:
Release or integration conditions / next review:
```

### Worked example: Marsh Warden MW-09

The following is a completed paper brief using the previous phases. It illustrates how the findings fit together. The game, observations, candidates and proposed production decisions are fictional; no actual player test or implementation validation is being claimed.

#### Identification and intent

**Decision:** MW-09, initial patrol prototype. The game asks players to observe the reed grazer, predict the consequence of a sound lure and make their own decision about how to create a crossing opportunity. The learning question is whether recommending the lure placement helps establish that capability or replaces the decision temporarily.

**Audience:** First-time players of this hypothetical prototype. Their experience with similar games is not assumed to be identical. The initial investigation uses equivalent first-time teaching conditions; skipping, cooperative entry, returning players and changes to supported settings require separate checks.

**Accountability:** The gameplay designer owns the intended observation and placement decision. Level Design owns the fixture layout in collaboration with gameplay design; the relevant UX, UI, Audio, Art and Accessibility contributors establish readable feedback and appropriate guidance. Engineering owns implementation and state behavior, QA verifies the agreed cases, and Production coordinates scope and dependencies. These are illustrative roles, not assigned real staff.

#### 1. Learning objectives

The player should recognize that an eligible grazer responds to a sound lure and use that relationship to consider a useful placement in a different crossing arrangement. The first meaningful need occurs when crossing the shallow channel.

Prerequisites include reaching an observation position, performing the placement input and perceiving the relevant creature response. The evidence includes predicting the expected direction of the grazer's movement before a novel attempt and making a useful placement decision in that changed context. Record them separately: prediction supports the rule-understanding question, while successful crossing also depends on timing and movement.

The intended final learning experience retains the placement and traversal decision; Candidate A temporarily recommends a placement as a comparison condition. The first fixture is deliberately limited to available attention and reachable positions. It does not establish knowledge of the audible-reach boundary or the occupied-grazer exception. Introduce those requirements in separate relevant situations if later patrols depend on them.

#### 2. Playable teaching sequence

The player has a marked safe bank, an observation location, a functional sound lure and two possible placements. Both positions are within audible reach and the grazer's attention is available. In the first arrangement, left draws the grazer away from the crossing and right draws it toward the crossing. The novel arrangement reverses their usefulness while retaining the response rule.

Readable orientation and accompanying cue information communicate the grazer's response, not guaranteed route safety. The player must still choose where and when to cross. An unsuccessful introductory crossing returns the player to a usable observation position and restores the lure.

Candidate A recommends the useful placement in the first encounter. Candidate B gives equivalent ordinary information without that recommendation. Neither supplies a different route recommendation. Both use equivalent inputs, feedback, geometry, response and recovery behavior. The novelty of the second layout gives players a reason to reconsider placement rather than repeat a memorized instruction.

#### 3. Sequence, assistance and re-entry

Establish movement and observation, introduce the lure when the player has a reason to use it, provide a useful retry and offer another arrangement. Keep actual game feedback, mapped controls and supported access equivalents available. Reserve introduction of the range limitation and competing attention for representative later situations.

A rule reminder, a contextual reasoning suggestion and a placement recommendation may support different needs. The candidate comparison isolates the initial recommendation as far as the supplied fixture permits. Both novel encounters omit an automatic placement recommendation while allowing requested solution assistance under equivalent conditions. Record requests and tester intervention separately from ordinary access and feedback.

If the final game permits a player to skip, join or resume, make the necessary controls, cues and rule information available through those supported paths. If an activity requires additional knowledge of the occupied state, provide an appropriate learning opportunity before relying on it. Existing accomplishments shouldn't unnecessarily be reset to reintroduce a changed rule. Exact skip, resume and cooperative contracts remain open with Engineering and QA.

#### 4. Understanding and transfer

The supplied fictional packet has sixteen participants in each condition, all offered the novel crossing regardless of initial completion. The counts are per measure. For this fixture, an independent success involves neither requesting nor receiving solution assistance during the novel attempt.

| **Evidence** | **Candidate A** | **Candidate B** |
|---|---:|---:|
| First crossing completion | 15/16 | 13/16 |
| Independent novel completion | 8/16 | 12/16 |
| Correct novel prediction | 9/16 | 12/16 |
| Requested optional solution assistance in novel crossing | 5/16 | 3/16 |

Initial completion is 93.75% in A and 81.25% in B, a difference of -12.5 percentage points for B relative to A. Independent novel completion is 50% in A and 75% in B, a difference of +25 percentage points.

The supplied example raises a question about guidance and later application. It does not tell us whether an individual who requested help ultimately completed the novel crossing or whether an individual with a correct prediction succeeded. The individual behavior record, participant characteristics, actual implementation validity, enjoyment and wider generalizability are unverified.

The proposed disposition is to investigate a candidate with available rule information and optional progressively specific help. A placement recommendation could be offered on request rather than supplied automatically. Preserve the intended observation and placement decision and retain essential access. This candidate needs its own test; no result is claimed for it. Don't remove all teaching information or approve a final opening based on this fictional comparison.

#### 5. Production integration and maintenance

Before running an actual comparison, establish that both reachable placements produce the intended response, the two arrangements differ only as specified and the grazer state does not silently contradict the exercise. Verify that the early reset restores a usable lure, the feedback is available using supported settings, the initial recommendation appears only in the applicable candidate and requested help is recorded.

QA and Engineering establish observable implementation results. Design and the relevant test contributors establish the separate learning evidence. No implementation test has been run for this paper example.

When lure range, attention priority, layout, control behavior or cue presentation changes, review the teaching and transfer fixtures, instructions and relevant acceptance cases. If a new version changes a rule a previously taught player relies upon, communicate the difference at the point of need and provide a suitable opportunity to apply it. Protect existing compatible state and progress.

**Decision and remaining obligations:** The brief supports preparation of a bounded playable investigation, not release approval. Resolve the actual supported entry and recovery requirements, implement and verify the fixtures, establish participant eligibility and the comparison procedure, investigate the relevant behaviors and experience, and reassess the guidance decision with the appropriate owners. If the underlying rule changes, review the scope of any earlier learning evidence before carrying it forward.

## Carry the onboarding brief between workbooks

The relevant next workbook depends on the issue you're solving, not the order in which you found this collection.

- Use the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook|Concept Stress-Test Workbook]] if the intended player experience or the need for a mechanic is still unclear.
- Use the [[Game Design/Workbooks & Tools/Pre-Production/Prototyping Workbook|Prototyping Workbook]] to define a minimal experiment that supports a credible teaching and transfer investigation.
- Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design Workbook|Feature Design Workbook]] to resolve or communicate observable rules, inputs, cues and acceptance requirements. Reference the rule contract rather than duplicating it here.
- Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Playtesting Workbook|Playtesting Workbook]] when you have a learning question, a representative fixture and a need to establish credible evidence.
- Use the [[Game Design/Workbooks & Tools/Cross-Production/Finding the Fun Workbook|Finding the Fun Workbook]] if players can participate but the activity itself isn't producing the intended experience. Learning a rule and enjoying its use are separate considerations.
- Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Content Design Workbook|Content Design Workbook]] when a learning opportunity needs to become a repeatable family of content rather than a series of identical solutions.
- Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Post-Launch Support Workbook|Post-Launch Support Workbook]] when an onboarding change affects existing player commitments, supported versions and saved progress.

Use the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] to select the next investigation or deliverable.

## Before you close the onboarding review

- [ ] The learning objectives describe capabilities that matter to the intended gameplay rather than lists of features to explain.
- [ ] The necessary inputs, feedback and prerequisites are available at the point of need, or an unresolved access or implementation requirement has an identified owner.
- [ ] There are meaningful opportunities to act, observe consequences, reconsider a decision and apply the relevant rule in a changed context.
- [ ] Assistance supports the intended experience without unnecessarily performing its central decisions for the player. Essential access remains available.
- [ ] Supported alternative entry, interruption, recovery and re-entry requirements are explicit.
- [ ] The comparison distinguishes instructional completion from independent application, accounts for assistance and missing evidence and keeps enjoyment separate from learning.
- [ ] Implementation acceptance, actual learning evidence and outstanding verification are recorded separately.
- [ ] Ownership and change dependencies are established, including which teaching opportunities must be reconsidered when rules or content change.

You're finished with the workbook for now when the team has enough information to make the intended onboarding decision and has recorded what still needs to be learned. That may mean you are ready to prepare an experiment rather than ship an opening.

Onboarding isn't successful just because the player has finished being instructed. It's successful to the extent that it helps players participate in the intended experience and gives them an opportunity to make the decisions that make your game worth playing.
