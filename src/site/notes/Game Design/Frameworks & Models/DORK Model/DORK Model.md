---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/dork-model/","dg-note-properties":{}}
---

> **Status: In Development.** The DORK Model is an original Crafting Play framework created by Mippi. This page explains its four principles and how to put them to work.

You can build a mechanic that passes every functional test and still watch players use it in ways you didn't expect. The controls work, the damage numbers are correct, and the AI does what the spec says. But something about the experience is wrong. For a story-driven application of reliable decisions and communication, try [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]], which models how information and a limited resource affect player choice. [[Game Design/Combat Design/Combat Design Fundamentals\|Combat fundamentals]] provides ways to specify which player behaviors a fight should support before implementing it. In a shared game, [[Game Design/Multiplayer Design/Multiplayer Playtesting\|multiplayer playtesting]] helps reveal where the other players change those expectations. [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|Teaching puzzle mechanics]] explores how a demonstration can establish player expectations and how later puzzles can test them. For generated content, [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|designer intent and creative control]] looks at expressing these expectations as constraints without trying to dictate every outcome. [[Game Design/Game UX UI and Accessibility Design/Game UX Fundamentals\|Game UX fundamentals]] helps distinguish a challenge in the rules from a problem in how the player interacts with them.

DORK is a way to approach that kind of problem. It connects design intent, the relationships between mechanics, the reliability of the game and the timing of important moments. It also accounts for the work the team has to do to get there. When you're ready to turn that intent into something testable, use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications and system validation]]. [[Game Design/Level and Encounter Design/Level Design Fundamentals\|Level design fundamentals]] and [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|spatial pacing]] provide ways to investigate these questions in a level. [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|Research questions]] and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|diagnosis]] help test the assumptions behind those design choices.

| Principle | The practical question |
|---|---|
| Deliberate Design | Does this decision serve a clear purpose, and can the player act on it? |
| Organic Integration | Does the feature fit the rest of the game, or are we forcing the pieces together? |
| Reliable Consistency | Can people trust the way the game and the team operate? |
| Kairos Moments | Is this the right moment for an action, event or change to happen? |

You can use these questions alongside [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]], which separates rules, behavior and experience. DORK puts more emphasis on design judgment, expectations, timing and production practices. Treat it as a design lens, not a proven prediction of player behavior. The four principles can be used independently or together, depending on the problem.

If you want to examine a specific information or feedback problem, the [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] has a narrower focus. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] looks at player motivation and experienced psychological needs from a different perspective.

[[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|The 3Cs]] applies player expectations to the relationship between motion, view and input interpretation.

Use DORK as four related lenses when examining one design decision. These are not sequential production phases or a score. Use the four principles in the table above independently or together.

```mermaid
flowchart TD
    O["A design problem"] --> L["Apply DORK lenses"]
    L --> T["Prototype and observe"]
    T -.->|Revise| O
```

The linked headings throughout this chapter lead to dedicated articles. Read the short explanations here to understand their place in DORK, then follow the heading when you need implementation considerations, examples or a way to test that principle. You don't need to read every article before applying the model.

### Keep the four principles distinct during a review

The four principles describe different reasons to investigate the same design decision. They do not divide the work into four separate departments.

| Principle | Review artifact | Evidence to seek |
|---|---|---|
| Deliberate Design | Intent and proposed behavior | Whether the decision serves its stated purpose |
| Organic Integration | Dependency and interaction record | Whether the feature works with surrounding rules and production constraints |
| Reliable Consistency | Shared behavior and expectation contract | Whether comparable situations behave predictably for players and the team |
| Kairos Moments | Sequence and opportunity record | Whether the event occurs at a useful moment for the intended experience |

For example, in Floodline Rescue, communicating the future value of a battery addresses a deliberate choice; using that battery in another encounter concerns integration; communicating its availability consistently concerns reliability; and introducing the future opportunity before the route decision concerns timing. A single feature may require all four.

A review can conclude that a proposal serves its purpose but introduces an integration problem. Retain both findings rather than averaging them into a score. The next action is to resolve the conflict or revise the proposal, not to invent a numerical rating for DORK.

Use [[Game Design/Learning Game Design/Game Design in Practice#Copy-ready change handoff|the change handoff]] to record the decision and [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|research questions]] to establish what evidence would change your mind.

### Choose a lens before you revise the mechanic

Consider a door that takes two seconds to open in a stealth game. A tester says that opening it feels bad. Four designers might propose four different fixes, all based on the same complaint.

| Observation in the build | First lens to investigate |
|---|---|
| The door doesn't create a meaningful risk or choice. | Deliberate Design |
| Every patrol route makes the same door irrelevant. | Organic Integration |
| Identical doors accept input at different distances. | Reliable Consistency |
| The alert cue comes after the player is committed. | Kairos Moments |

Each observation suggests a different first experiment. Reducing the opening time may help the last case but leave the other three untouched. Ask the tester to describe a specific attempt, inspect the actual state and choose a hypothesis before editing the parameter. The lens identifies what to investigate; it doesn't decide which implementation must change.

## 1. **Deliberate Design:**

Every feature needs a reason to exist. A player should be able to understand the possibilities the game offers, act with intent and recognize the response. That does not mean every game needs familiar controls or predictable outcomes. It means unfamiliar rules need a way for players to learn them.

### 1.1 Matching Expectations:

#### Aligning Design Decisions with User Expectations:
##### [[Game Design/Frameworks & Models/DORK Model/Player-Centric Decision Making\|Player-Centric Decision Making]]:

Start by identifying who you are designing for and which experience you want to support. A mobile racing game might benefit from familiar touch controls, but neither age nor platform tells you what every player wants. Observe the audience using the controls before committing to them.

##### [[Game Design/Frameworks & Models/DORK Model/Navigating Genre Conventions\|Genre Conventions]]:

Players bring expectations from other games. In an RPG, character development or taking on a role may matter more than a specific quest structure. You can deliberately break a familiar convention, but make sure the player has a way to understand the new rule. [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] covers that trade-off. [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]] gives a practical example of tracing deliberate economic decisions through a small set of consistent rules.

##### [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Consistent Visual Language]]:

Visual language is the pattern of cues that tells the player what an object means or what it can do. A dark visual style may serve a mysterious atmosphere, but interactable objects and dangers still need to be distinguishable. Test the cues with someone who has not been taught them.

#### Reducing Confusion by Implementing Design Elements:

##### [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Intuitive Controls]]:

A control is easier to learn when its relationship to the action makes sense. Steering a vehicle with a wheel can help, but existing habits, device access and the handling model also matter. Test the mapping rather than assuming the real-world analogy solves it.

##### [[Game Design/Frameworks & Models/DORK Model/Crafting Clarity - The Art of Clear Feedback Mechanisms\|Clear Feedback Mechanisms]]:

After a player acts, they need enough feedback to know what changed. That might be a sound, animation, icon, haptic response or combination. If the action was rejected, communicate why when the game calls for it.

##### [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]]:

Show the player what progress has been made and what remains when it matters. A mission progress indicator or an unlock requirement can support planning. Hidden rewards and discoveries may be more effective when the player does not know every detail.

##### [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic]]:

If an object reacts to fire in one room and not in the next, players need a way to understand that difference. The world can contain exceptions, mysteries and surprises. The rules need enough consistency to let players learn from their actions.

#### User-Centric Design Iterations:

##### **Feedback Integration:**

Collect observations, interviews and community reports. A repeated complaint can tell you where to investigate, but it does not necessarily tell you how to fix the problem. Decide what to test.

A report that a climbing interaction feels unreliable might come from three distinct events: the player doesn't recognize a valid hold, the held input isn't accepted, or the character loses the hold unexpectedly. Reproduce the reported situation and record which state changes actually occurred. If only the first problem exists, changing the movement rules may introduce additional problems without making the interaction more understandable.

##### [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Iterative Prototyping]]:

Prototype the uncertain part before committing to production. If players expect an attack to interrupt an enemy and it does not, test whether the problem is a rule, a cue or the expectation set by earlier encounters.

### 1.2 Intentional Player Actions:
#### Enabling Players to Take Actions with Deliberate Intent:

##### [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Clear Action Feedback]]:

When a player presses attack, tell them whether the input was accepted. Then communicate what the attack actually did. A sword swinging through an enemy with no hit reaction makes it hard to distinguish a miss, armor or invulnerability. Feedback supports control without having to reveal every hidden rule.

##### **Intuitive Control Mapping:**

Distinguish physical mapping from the meaning and eligibility of an action. Familiar mappings can reduce learning demands, but don't establish that the action behaves predictably across contexts. See [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes|Input Design and Control Schemes]] for device support and remapping.

For a character who can interact while standing still but cannot interact during a committed dodge, distinguish the control mapping from availability. Reassigning the interact button doesn't resolve inconsistent action eligibility. Test the same input in both states, then ask players whether they understand why the request was refused. A consistent mapping is easier to learn when the rules governing it are equally readable.

##### **Consistent Rule Application:**

Deliberate Design asks whether the player can intentionally choose an action. Reliable Consistency asks whether prior knowledge remains useful when that action is attempted elsewhere. A rule can be consistent but poorly communicated; a clear prompt can also describe an inconsistent rule.

Suppose a wooden barrier breaks when struck with a heavy weapon. A barricade built from the same material should either follow that rule or communicate a meaningful difference such as metal reinforcement. Test the exception in a new location without a tutorial. If authors need to override the rule for a story beat, record what players should expect and how the exception will be presented before the location is finished.

#### Allowing Flexibility for Subverting Expectations:

##### **Creative Player Choices:**

Leave room for solutions you didn't write into the walkthrough. If a player lures enemies onto a pressure plate instead of fighting them, ask whether the systems support that solution and whether it damages another part of the design. Useful improvisation is different from a broken rule.

If a player can move a box onto a pressure plate rather than standing on it, the alternative can be valuable because it follows established rules. Determine which outcome the puzzle needs to preserve. It might require the door to stay open, not necessarily require the character to stand on the plate. Prevent an alternate solution only when it breaks a meaningful constraint, rather than because it differs from the designer's original route.

##### [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]]:

A narrative choice can deliberately challenge an expectation, but its outcome should follow from the world and its characters. Branches can reconverge without erasing all consequences. You don't need a separate ending for every choice. Track the changes that matter.

##### **Dynamic World Reactions:**

Let decisions alter a system or relationship when doing so supports the experience. A destroyed bridge might change patrol routes or cut off supplies. Check what happens if the player returns later, saves, or approaches from the other side.

#### Social Contract and Creative Subversion:

##### [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Maintaining Player Trust]]:

The player is constantly building a mental model of the game, a working idea of how things behave. If a surprise breaks that model, give them a way to revise it. An unexplained failure can teach the player to stop trusting their own decisions.

##### [[Game Design/Frameworks & Models/DORK Model/Balancing Predictability and Surprise - A Delicate Dance\|Balancing Predictability and Surprise]]:

Predictability gives the player material to plan around. Surprise makes them reconsider that plan. A familiar enemy appearing in a new formation can change the challenge without changing the rules. You can also make a deliberately unreliable narrator part of the fiction, as long as the experience supports it.

##### [[Game Design/Frameworks & Models/DORK Model/Feedback Loop for Creative Choices\|Feedback Loop for Creative Choices]]:

Respond to unconventional solutions when they actually work. The reward might be a shorter route, a new reaction from an NPC or simply a clear confirmation of success. Don't reward every deviation with extra currency. That can make the reward system more important than the choice.

### 1.3 Designing for Enjoyment and Fun:
#### Prioritizing User Enjoyment:

##### **Engaging Game Mechanics:**

Identify the interaction you want players to enjoy and make it playable. For a jumping game, test the takeoff, airborne control and landing before adding a dozen obstacle types. Whether mastering a move, solving a puzzle or overcoming an enemy is enjoyable depends on what happens in play.

##### **Player-Centric Feedback:**

Feedback can make achievements and improvement visible. A clear timing grade after a difficult move tells the player more than a generic celebration. If the system rewards a mistake more strongly than a skilled action, investigate the relationship between the rule and the presentation.

##### **Balanced Difficulty Curve:**

A difficulty curve is the way demands change across play. It doesn't have to rise steadily. Players may need space to practice, recover or explore after a demanding encounter. Consider difficulty settings, assist options and the actual skill demands separately from accessibility.

#### Minimizing Friction as a Barrier to Fun:

##### **Accessible User Interface (UI):**

UI should make the next relevant action or piece of information easy to find. Count the steps required to equip an item and watch where players hesitate. Check contrast, text size, alternate cues and input access with UX and accessibility specialists. Don't confuse a clean-looking screen with a usable one.

##### **Clear Onboarding:**

Onboarding teaches a player how to begin using the rules. Introduce a mechanic in a situation where trying it makes sense. Then remove the prompt and see whether the player knows when to use it again. The second test often tells you more than a completed tutorial.

##### **Eliminating Punishing Mechanics:**

Punishment is not inherently bad design. Losing resources, time or progress can create meaningful stakes. Investigate punishments that do not teach anything, are hard to anticipate, or cost more than the design needs. Preserve intentional challenge.

Compare two checkpoint rules in a puzzle encounter. One sends the player back to the last relevant decision, while another repeats a long traversal section before they can reconsider the same puzzle. If the traversal has no bearing on the intended skill, the extra repetition may not serve the experience. Preserve the cost of a meaningful mistake while removing repetition that doesn't give the player a useful opportunity to learn.

#### Enjoyment Across the Game:

##### **Narrative Engagement:**

Give the player a reason to care about an action beyond the immediate reward when that serves the game. Characters, goals and consequences can change the meaning of a familiar interaction. A narrative moment doesn't have to stop play to work.

##### **Dynamic Player Agency:**

Agency isn't the number of options on screen. It is the player's ability to act with meaningful effects. If two approaches produce different risks or consequences, the decision may matter even if both reach the same destination. See [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]].

An injured companion may require assistance while the player is carrying equipment. Let the player put the equipment down, ask for help or take a different route if the intended experience involves choosing priorities. If the game silently rejects every action except one, the scene is an authored sequence rather than a decision. Make the actual available choices legible without pretending the game supports options it doesn't.

##### **Rewarding Exploration:**

A secret, shortcut, unfamiliar encounter or bit of world history can be its own reward. Decide what exploration is meant to offer. If every corner contains a collectible, the player may start clearing a checklist instead of wondering what is around the corner.

A player discovering a shortcut may value it because future trips become easier. A collectible placed at the end of the same route produces a different reason to explore. Test whether people are choosing routes out of curiosity, practical advantage or the desire to complete a list. Avoid placing collectibles everywhere if the intended behavior is reading the environment and developing knowledge of its layout.

### 1.4 User-Centric Decision Making:
#### Embracing User-Centric Design:

##### **Player-Centric Design Principles:**

Define the experience and audience before choosing the feature. What behavior do we want to support? What would make that behavior difficult or unappealing? Don't interpret player-centric design as a requirement to please everyone or implement every request.

##### **Empathy-Driven Design:**

Put yourself in the situation of someone encountering the game for the first time. You know which lever opens the gate because you built the level. A player may think it activates a machine. Observe that interpretation and examine the cues that led to it.

##### **Usability Testing:**

Give participants a task with a clear starting state and let them attempt it without coaching. Record misunderstandings, hesitation, mistakes and workarounds. Usability testing answers questions about comprehension and interaction. It doesn't establish whether the underlying game is fun by itself.

#### Gathering Player Feedback:

##### **Continuous Feedback Loops:**

Set up a repeatable way to turn observations into questions, decisions and retests. A report that a weapon feels weak might reflect damage, hit feedback, range or an animation delay. Investigate those possibilities before committing to a buff.

##### **Community Engagement:**

Community discussions can reveal scenarios the team hasn't encountered. A public forum can overrepresent experienced or frustrated players, though. Combine reports with playtests and other evidence, and work with community managers on moderation and expectations.

##### **Surveys and Analytics:**

Surveys capture what players say they think or feel. Analytics record selected behaviors in a particular build. A high quit rate at a mission could reflect difficulty, a bug, session length or something outside the game. Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] to choose measurements that address the actual question.

#### Adaptive Design:

##### **Agile Development Practices:**

Short development cycles can give a team opportunities to change course, but no particular process guarantees good design. Use a prototype, review or sprint to answer a specific question. Don't let the schedule turn a feature that hasn't been validated into a permanent commitment.

##### **Responsive Design Teams:**

Make it clear who owns a feedback issue and which disciplines need to be involved. Design can identify a readability problem, but animation or audio may own the best solution. Share a test that lets everyone judge whether the change worked.

##### **Transparency in Development:**

Communicate the intent behind important decisions when it helps players understand the game. A proposed feature is not a release commitment. Keep uncertainty visible and coordinate public messages with the people responsible for them.

## 2. **Organic Integration:**

A feature can work perfectly on its own and fight the rest of the game. Look at the interaction between systems, pacing and player goals. See [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] for a way to investigate those conflicts. On the development side, iteration allows good ideas to change instead of forcing an early plan to remain fixed.

### 2.1 Player Discoverability and Progression:

#### Facilitating Organic Discovery:

##### **Guided Exploration:**

Guide with the world where you can. A lit doorway, the sound of machinery or evidence of recent movement might suggest a route without a waypoint. Test whether players notice the cue and whether alternative sensory cues are needed.

At a junction, a visible landmark can communicate the route toward the objective while a distinct side passage invites exploration. Test whether players can return from the side route without losing their orientation. If the landmark only works from the original junction, it may guide a decision but not support navigation across the larger space. Adjust the layout or sightlines before adding persistent objective arrows.

##### **Emergent Storytelling:**

Emergent storytelling comes from events players encounter or cause through the rules. A rescue that succeeds because a bridge collapses behind the pursuers can become a story worth telling. Authored dialogue and set pieces can support those events, but aren't the same thing.

##### **Nonlinear Discovery Paths:**

Offer optional routes when their differences are useful. One path might expose a threat early while another conceals it but costs more time. Give the player enough information to distinguish the options. Nonlinear routes don't automatically produce a different experience on every run.

Two routes to a courtyard might reveal a dangerous guard from different perspectives. One gives a clear view of its patrol, while the other provides a nearby hiding place. The choice should have consequences beyond which corridor looks different. Record which information arrives before the player commits to each route and whether both paths remain understandable after the guard changes position.

#### Balancing Progression:

##### **Dynamic Challenge Scaling:**

Adaptive difficulty changes demands in response to some measure of performance. It can help if players are stuck, but it can also undermine mastery or make the rules feel inconsistent. Decide which adaptation is appropriate, its limits, and what the player should know about it.

##### **Organic Skill Growth:**

Introduce a new demand after players have practiced its component skills. A later platforming sequence might combine wall jumps and moving hazards the player has already learned separately. Watch for the players who don't understand the connection between the exercises.

Teach a moving-platform jump where a failed attempt has a small recovery cost. Later, combine the familiar timing pattern with a hazard that changes when the player should commit. If players fail the combination, observe which skill is missing before adding more introductory prompts. They may understand the platform but not the hazard. Keep opportunities to practice each component accessible during iteration.

##### **Living Game World:**

World changes can make a location worth revisiting. NPC schedules, changing resources or the consequences of a previous mission can all contribute. A full simulation is optional. Choose the smallest set of behaviors that supports the experience.

A shop closing at dusk can create useful planning decisions if players know when it will close and what alternatives remain. If the schedule only causes a long wait after discovering an unavailable shop, it may add inconvenience without creating interesting play. Specify the few world-state changes that actually affect choices and give the player a reasonable way to understand or recover from them.

#### Feedback and Iteration:

##### **Player-Generated Content:**

Players can shape a world through building, customization, authored levels or shared content. Decide what the systems allow and what happens when content conflicts with other players or rules. Shared content needs moderation, compatibility and support appropriate to its scope.

##### **Iterative World Design:**

Watch how people navigate a prototype before polishing the environment. Move a landmark, adjust a route or change the cue that sends players toward a goal. Compare the next test. A level can be visually finished and still be unclear.

##### **Balancing Exploration and Structure:**

Structure gives exploration direction. Freedom gives the player room to choose. A recognizable landmark, safe return route or optional side area can support both. Test whether the player knows enough to decide without prescribing every move.

### 2.2 Challenges and Emergent Gameplay:

When two systems interact, don't assume the only useful outcome is the one you originally designed. [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] distinguishes rules from the behavior that emerges when people play with them.
#### Organic Challenges:

##### **Mechanics-Driven Challenges:**

Build challenges around interactions the game is asking players to learn. If a game is about movement, a difficult fight might test positioning rather than require a new inventory minigame. A challenge that never uses the central mechanics may be intentional, but needs a reason.

##### **Contextualized Obstacles:**

Place an obstacle where it makes sense in the world and the play sequence. A collapsed bridge can create a traversal problem and tell the player something about the setting. A mechanically identical invisible barrier might be harder to understand.

##### **Player-Driven Difficulty:**

Let players influence how demanding an encounter is through choices such as route, equipment or timing. A dangerous shortcut may save time but expose them to a strong enemy. That trade-off works only if the options and consequences are legible enough to choose.

#### Embracing Emergent Gameplay:

##### **Dynamic System Interactions:**

Systems that share state can produce useful combinations. Fire spreads to flammable objects, which can change cover, enemy movement or available routes. Test edge cases as well as intended uses. A single unexpected interaction may become a new tactic or a serious exploit.

In a warehouse, a rolling cart can block a patrol route, cover a pressure plate or obstruct the player's escape. Each result follows from a shared movable object and other systems that recognize its state. Establish what happens if the cart is moved during an AI investigation or saved while occupying the plate. These edge cases determine whether systemic flexibility becomes reliable gameplay or an accumulation of fragile exceptions.

##### **Adaptable AI and NPCs:**

AI can respond to changed conditions through rules, state and perception. A guard that investigates a missing ally creates another problem for a stealth player. Build responses the player can learn and anticipate where the design requires it. More complex AI isn't automatically better AI.

A guard investigating a sound should have a defined response if the suspicious sound repeats while the guard is already investigating. Decide whether the investigation updates, queues, ignores the sound or escalates. A convincing reaction can still be frustrating if it prevents the player from predicting any useful opportunity. Test the behavior across consecutive events and with two guards that receive the same information.

##### **Player-Environment Interaction:**

Let actions change the properties of the environment if those changes produce useful decisions. Destroying a barricade can open a path for both sides. Check navigation, collision, state persistence and feedback with the relevant disciplines.

In a combat space, a breakable barricade can give the player a shortcut, expose an enemy and remove useful cover. Define which systems need to know the state changed. An AI agent navigating through the old obstacle or a save that restores destroyed cover can undermine the player's understanding. Test the original, destroyed and restored states with the relevant disciplines before using the pattern throughout a level.

#### Dynamic Iteration :

##### **Iterative Challenge Design:**

Test what players actually struggle with, not only whether they succeed. If they keep failing a dodge, the warning might be unreadable or the input window might be too tight. Change one candidate cause at a time when practical.

If players fail a jumping sequence at the third platform, don't begin by widening every landing. Record their takeoff position, whether the jump was accepted and where they believed the landing would be. Test the failed jump independently and in the full sequence. Fatigue, camera alignment and carryover momentum can change a challenge that worked perfectly in isolation. Choose the smallest change that addresses the observed cause.

##### **Dynamic Difficulty Adjustment:**

Dynamic difficulty adjustment is one possible response to variation in performance. It differs from authored progression, player-selected difficulty and difficulty choices made through play. Test the adaptation itself, including unusual cases such as players deliberately performing poorly.

##### **Player Stories and Experiences:**

A good emergent encounter can give a player something worth recounting. Replays, screenshots or shareable encounters may help if they fit the project. Make sharing optional and consider privacy and moderation rather than assuming players want to broadcast their play.

### 2.3 Natural Design Processes:

#### Encouraging Organic Design Processes:

##### **Iterative Ideation:**

An early idea should be allowed to change. Keep the problem and the intended experience visible while exploring different solutions. A new prototype that solves the same problem more simply might deserve to replace the original implementation.

##### **Collaborative Evolution:**

Invite the people who will implement and support a feature into its design discussion. An animator might identify a readable pose that removes the need for another UI icon. The designer still needs to evaluate whether the change solves the player-facing problem.

##### **Adaptive Prototyping:**

Build the prototype around the uncertainty you need to resolve. A greybox can test spatial movement, a paper exercise can test an economy and a rough sequence can test pacing. Change the prototype when the next question requires something different.

#### Naturalness and Coherence in Art:

##### **Organic Aesthetic Development:**

Art direction sets visual goals. Design communicates what the player needs to understand and do. Explore styles together in the context of play, rather than expecting a set of attractive standalone assets to make a readable scene.

##### **Storytelling Integration:**

Work with art and narrative to make the environment carry story information. An abandoned tool or damaged door can show what happened earlier. Check whether the clue is visible when players approach from likely routes.

#### Coherent Communication:

##### **Clear and Organic Communication:**

Write a design decision in terms of behavior, constraints and expected results. Rather than asking for a 'more polished dodge', specify whether the issue is movement distance, input acceptance, readability or recovery.

##### **Transparent Decision-Making:**

Record why a decision was made, what evidence supported it and which alternatives were considered. Then someone revisiting it can tell whether its assumptions still apply. This is especially useful when the people who made the original decision have moved to other work.

#### Embracing Collaboration:

##### **Cross-Disciplinary Collaboration:**

Agree on shared interfaces between disciplines. If a destructible wall changes paths, design needs the intended behavior, art needs the available visual states, and engineering needs to understand collision and navigation requirements.

##### **Team Coordination:**

Coordination means everybody knows what they are responsible for and how their work affects the other parts. A shorter recovery animation may affect combat tuning, animation transitions and network behavior. Review the change together.

### 2.4 Structured yet Organic:
##### **Structural Balance:**

Design pillars and constraints exist to protect the experience, not to freeze every early idea. A project can have stable rules at the point where systems depend on them while leaving other areas open to experiment.

Suppose a traversal mechanic is still being tuned, but level designers need to build jump distances around it. Agree on a range the levels can support and identify which aspects remain experimental. This lets the team continue developing content without pretending that every early tuning value is final. If the mechanic needs to change outside that range, review the dependent levels before committing to the change.

##### **Flexibility in Design Evolution:**

Make changes where the evidence points rather than trying to make every feature infinitely flexible. When a change affects another system's assumptions, identify the dependency and migration or retest needed.

##### **Natural Flow in Gameplay:**

Look at the transition from one activity to another. If players spend more time fighting menus than planning an attack, they may be dealing with unnecessary interaction friction. But a deliberate planning pause might be the desired rhythm in another game.

##### **Evolving Design Principles:**

Principles can change when the game you are actually building turns out to differ from the original concept. Record why a pillar or constraint changed and review its effects on decisions already made. Don't revise principles merely to justify a problematic feature.

##### **Nature-Inspired Coherence:**

Nature can suggest patterns worth exploring, such as branching paths, layered rhythms or interdependent resource cycles. Translate the pattern into an actual rule or readable structure. Natural systems can be complicated, unstable and difficult to interpret, so nature itself isn't proof of good design.

##### **Guided Evolution:**

Set boundaries for experiments. Define what an iteration is meant to preserve and what can change. If a prototype starts developing a different player fantasy, discuss whether that is a useful change of direction or a distraction.

##### **Adaptability to Emergent Gameplay:**

Observe unexpected strategies before fixing them. An unintended traversal technique might open interesting choices, or it might bypass every important obstacle. Decide whether to retain, constrain or correct it based on how it affects the intended game.

If players launch an object down a slope and discover an effective transport method, compare it with the intended progression. It might support ingenuity and reward understanding of the physics. If it bypasses every required delivery condition, inspect that condition rather than banning all object movement. Review how the tactic is communicated, repeated and supported across content.

### 2.5 Early Failure as a Natural Aspect:

##### **Cultural Embrace of Failure:**

A prototype that disproves an idea can save the team a great deal of work. Make it safe to report those results. That doesn't mean every failure is useful. A test needs a question and a reliable way to observe the outcome.

##### **Learning Opportunities:**

After a failed test, identify what the evidence actually tells you. A movement prototype might fail because the idea isn't compelling or because the input was broken. Separate the design result from implementation problems before abandoning the idea.

For a failed stealth prototype, record whether players knew that crouching changed detection range and whether the detection rules operated correctly. If the answer to either question is no, you haven't adequately tested the planned decision. Fix the prerequisite and repeat the test before deciding the stealth mechanic itself lacks value. A failed experiment can be useful without being evidence against the entire concept.

##### **Iterative Design Mindset:**

Treat design as a cycle of questions and tests, not a series of permanent decisions. Keep versions where useful. A good result in one encounter may fail in a different context, so check the intended range of use.

##### **Risk-Taking Culture:**

Take risks where the potential learning or experience justifies them. Define the timebox, what you need to know and when you'll stop. Keep expensive production dependencies out of an experiment until you understand them.

##### **Communication Transparency:**

Report the failed scenario, expected result, actual result and uncertainty. Avoid assigning blame to the person who built the test. A clear report makes it easier for somebody else to reproduce or challenge the result.

##### **Celebrating Growth from Failure:**

Recognize when an experiment changed a team's understanding of the problem. The value is the learning and the better decision, not the failure itself. Don't turn repeated avoidable mistakes into a celebration.

##### **Continuous Improvement Loop:**

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] to turn a recurring issue into a hypothesis, candidate fix and test. When a change creates another problem, record that relationship. The goal is to learn, not merely to keep iterating forever.

## 3. **Reliable Consistency:**

Reliability is about the player and the team. If a door behaves one way in one encounter and differently in the next, the player needs a reason they can understand. If a designer cannot reproduce a bug in a build, the team needs reliable tools and processes. Design defines the player-facing requirements. Engineering, QA, production and support own their respective decisions with design.

### 3.1 Player-Centric Assurance:

#### Consistent User Experience & Usability

##### Consistent User Experience:

Reliability means the player can learn how the interaction works and use that knowledge somewhere else. Random outcomes, changing conditions and intentional exceptions can be part of a consistent system. The rules governing them still need to make sense.

##### Usability Testing:

Test a task across different contexts, not only the best-case version. If an inventory tooltip works when the player is safe but becomes unreadable under combat pressure, the problem may be context rather than the tooltip itself.

#### Responsive Updates & Anticipation

##### Responsive Updates:

Review proposed updates against what players currently know and depend on. An update that fixes an issue for beginners could remove an established expert technique. Decide whether the change is intentional and communicate it when necessary.

##### Anticipating User Expectations:

Look at the expectations established by the controls, genre, earlier encounters and presentation. A player may expect a second jump after seeing a familiar animation. If that assumption is incorrect, decide whether the cue or the rule should change.

#### Feedback Management & Support

##### Feedback Channels:

Give players a clear route for reporting issues. Ask for information that makes a report actionable, such as platform, build and reproduction steps. The design team should receive relevant findings without having to monitor every channel.

##### Customer Support Reliability:

Support owns the process for helping players resolve issues. Design can supply intended behavior and known edge cases, and engineering can investigate defects. An issue should have a route to the right owner without requiring the player to diagnose it.

##### Transparency in Communication:

Explain relevant rules, corrections and known problems. If a change has not been approved or tested, communicate uncertainty rather than announcing it as a promise.

### 3.2 Development Team Dependability:
##### Effective Communication and Collaboration:

Agree on intended behavior and ownership before splitting a system across disciplines. Put important decisions where affected people can find them. A verbal agreement that never reaches the implementation team is not a reliable handoff.

##### Version Control Systems and Project Management Tools:

Version control records changes and helps teams collaborate. Git and project management tools such as Jira or Trello serve different purposes. Choose tools with the team responsible for the pipeline, and agree on how to track work, changes and the build under test.

##### Cultivation of a Culture of Accountability:

Accountability means owning an agreed outcome and raising problems before they become surprises. It does not mean pretending an uncertain estimate is a guaranteed deadline. Production helps manage schedule and risk while each discipline owns its decisions.

### 3.3 Continuous Learning and Adaptation:
##### Learning Culture Implementation:

Give people time and opportunities to learn the skills the project needs. A designer may need to understand how a state machine works without becoming responsible for maintaining the engine. Share knowledge that reduces dependencies and makes collaboration easier.

##### Cutting-Edge Training Program:

Training should solve a real problem. A short session on the team's encounter tools may save more time than teaching everyone a new technology. Decide where deeper specialization is valuable and where working knowledge is enough.

##### Cultivating Adaptive Mindsets:

Be willing to revise an approach when it stops serving the project. New tools and methods deserve evaluation against the team's actual constraints. Stability can be more valuable than switching to something newer.

### 3.4 Reliable Tools and Practices:
##### Strategic Tool Selection:

Tools should help the team build, test and maintain the work. Evaluate a candidate against the tasks people actually do, including restore, collaboration and failure cases. Engineering or tools specialists own technical decisions with input from the people using them.

##### Proactive Software Maintenance:

Software and hardware need maintenance, but updating everything as soon as a new version appears can break a production pipeline. Plan updates with the responsible teams. Test compatibility on a safe branch or environment and keep a rollback route.

##### Coding Standards and Best Practices:

Engineering owns code standards and implementation practices. Designers working in visual scripting or data tools also benefit from naming conventions, understandable graphs and documented assumptions. Agree on standards appropriate to the work.

##### Version Control Implementation:

Record changes in version control and understand the team's branching, review and recovery procedures. Binary assets may need different collaboration practices from text files. Don't rely on a shared folder as a substitute for a tested recovery process.

##### Test-Driven Development:

Test-driven development means writing a test of expected behavior before implementing the code that satisfies it. It is one engineering practice, not a way to prove that a mechanic is fun. Design can help specify observable acceptance criteria, and engineering chooses the appropriate testing approach.

##### Continuous Integration:

Continuous integration runs agreed checks when changes are integrated into a project. A successful build doesn't prove the game design works. Automated checks can verify specific behavior, while QA and playtests investigate other parts of the experience.

##### Tool and Technology Training:

Teach people how to use the tools in the actual pipeline. Include how to verify a result, report a bug and recover from a mistake. Update instructions when the tools change rather than relying on an old recording that no longer applies.

### 3.5 Consistent Player-Team Interaction:
##### Reliable Player Feedback Channels:

Choose a few maintained feedback channels and explain their purpose. A bug report form, community discussion and research session collect different kinds of information. A consistent channel makes follow-up easier.

##### Prompt Customer Support:

Support and production should agree on priorities and escalation routes. A broad outage calls for a different response from a balance suggestion. The team should avoid promising response times it can't support.

##### Transparent Communication Practices:

Tell players what changed, which known issues remain and where they can get help. Keep public statements consistent with the build and the team's approved plans.

##### Community Engagement Platforms:

Maintain community spaces appropriate to the game and the audience. Forums, social media and official communities can support discussion, but each needs rules, moderation and ownership. A player should not need inside connections to report a problem.

##### Feedback Integration into Development:

Translate feedback into issues, questions or opportunities. Record evidence and which part of the team should investigate it. Decide what to act on according to impact and the design goals, rather than the volume of a discussion alone.

##### Iterative Transparency in Development:

A work-in-progress update can help players understand why a decision changed. Be clear about what is still experimental, what is committed and what has shipped. Coordinate with the people responsible for external communication.

### 3.6 Dependable Update Releases:
##### Scheduled Release Planning:

Plan releases around readiness, dependencies and the team's ability to support them. A predictable schedule can help players plan, but a date should not override important stability, security or accessibility issues.

##### Rigorous Update Testing:

Test updates against the intended behavior and affected systems. Check regression cases, save compatibility and what happens when the player encounters existing state. QA and engineering determine suitable test coverage with design. Plan a rollback or recovery path.

If a progression update changes the cost of an ability, test players who already own the ability as well as those who unlock it after the update. Check saved state, access requirements, feedback and downstream encounters using that ability. The intended new behavior may work in a new game while creating a confusing or invalid state for returning players. Agree on the affected systems and recovery plan before release.

##### Transparent Release Communication:

Publish clear notes that match the actual changes. Explain player-facing effects that may not be obvious, especially if established strategies or controls change. Communicate dates and availability only when the appropriate teams have confirmed them.

##### Player-Informed Release Planning:

Use player feedback to identify problems and opportunities for future releases. Consider how often the issue occurs, its impact, the affected players and the cost of a change. Not every highly requested feature serves the same game.

##### Proactive Issue Resolution:

Watch for problems following a release and route them to the appropriate owners. A design regression may need a tuning fix, while a crash or data loss needs engineering and QA. Escalate according to impact and communicate known workarounds when appropriate.

##### Adaptive Release Strategies:

If a release produces unexpected behavior, investigate and adjust the plan. Consider targeted fixes, feature flags or rollback where technically appropriate. Production, engineering, QA and publishing coordinate the decision rather than leaving it to design alone.

## 4. **Kairos Moments:**

Kairos is used here to mean choosing the right moment, not just a particular time on a clock. A new ability can work well once the player understands what problem it solves, and fail if introduced before that problem is apparent. Timing can be authored, triggered by game state or chosen by the player. See [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|Emotional Pacing - Crafting Dynamic Player Experiences]].

### **4.1 Strategic Timing in Design:**

##### Narrative Choreography:

Choose story beats based on what the player has experienced and what they already know. A betrayal lands differently if the player has spent time relying on the character. Check whether the scene is competing with combat or other demands.

A survivor's confession might be more meaningful after the player has helped them than before the relationship exists. Gate the opportunity on the relevant interaction rather than a fixed elapsed time. If the player misses the encounter, decide whether the scene should move to another valid location, remain optional or be replaced with another means of communicating the information. The timing depends on what the player knows, not just where they are in a script.

##### Gameplay Rhythm:

Alternate demands and recovery when that serves the experience. A few seconds after a tough encounter might give the player time to reload, explore, or process what happened. Do not insert downtime simply because a pacing diagram says you need it.

In a defend-and-repair encounter, the quiet period doesn't need to last exactly ten seconds. It needs to give the player a reasonable opportunity to read the damage, choose a repair and commit to it. Advance when the objective is resolved or a clearly communicated limit expires. Test someone who performs the expected repair immediately and someone who needs time to understand it. [[Game Design/Combat Design/Combat Encounter Pacing\|Combat Encounter Pacing]] explains how to examine pressure and recovery independently of enemy count.

##### Cinematic Synchronization:

Decide when a cinematic takes control, what the player loses access to, and how control returns. A scene can lose its effect if it interrupts an action the player had a reason to finish. Coordinate camera, animation and audio with the responsible teams.

Suppose a door-opening cinematic runs when the player completes a repair, but the player is still holding an object that must be carried through the door. Design the handoff: confirm the repair, preserve the object's state, move the camera only if appropriate and return control at a point where the action makes sense. If a cutscene can be skipped, the same gameplay state must be reached when it ends or is skipped. Coordinate this contract with cinematic, animation and engineering.

### **4.2 Contextual Decision-Making:**

##### Narrative Alignment:

Make a choice matter to the situation rather than adding a choice just because the scene needs interaction. The player does not need immediate proof of every consequence, but they need the opportunity to understand the stakes.

##### Adaptive Dialogue Systems:

Use conditions, flags or branching dialogue to respond to previous choices when it serves character or story. Track what the game knows. An NPC responding to something that did not happen undercuts trust. [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] covers the structure.

A companion wants to comment on a ruined building. The player may be fighting, navigating a narrow ledge or already walking away. Give the line a priority and an expiry condition. A nonessential observation can wait or expire, while an important fact needs an alternate delivery method. [[Game Design/Narrative and Quest Design/Objective Design and Communication\|Objective Design and Communication]] helps decide which information must survive the interruption.

##### Strategic Challenges:

Make the timing of a choice part of its value. Closing a gate early might protect an ally but block reinforcements. The decision is meaningful if the possible consequences are understandable and differ.

In a tactical prototype, the player may see a reinforcement arrive while planning an attack. If the reinforcement appears after their choice is committed, it changes the consequence. If it arrives before commitment, it changes the decision. Decide which situation you intend, then telegraph the event accordingly. A useful test compares both timings with the rest of the encounter unchanged.

### **4.3 Player-Driven Kairos:**

##### Decision Impact on Narrative Flow:

Player decisions can change what happens immediately or much later. The timing of the consequences is part of the design. Show enough feedback to help the player understand the relationship when it matters.

##### Dynamic Environments:

Let the world respond where the design benefits. An altered patrol route or changed relationship can create an opportunity the player chooses to act on. A fully simulated ecosystem is not necessary if a small set of rules produces the right situations.

A moving platform that departs immediately upon arrival can punish the player for inspecting the destination. Let its departure depend on the intended challenge: a predictable cycle if timing is the skill, or an explicit player action if the ride is meant to provide a choice. Describe what happens if the player jumps off, reenters or arrives late. A moving environment shouldn't be unreliable simply because it's dynamic.

##### Customizable Endings:

Multiple endings can express the consequences of choices across the game. They are optional, not a requirement for meaningful player-driven moments. Test whether different outcomes are supported by the preceding state and story.

### **4.4 Effective Time Utilization:**

##### Iterative Kairos Planning:

Identify the conditions that make a moment work. Test the sequence, then change its placement, warning or trigger based on evidence. A prototype can reveal that the player is not ready for a beat that reads well on paper.

A playtest might show that the final rescue decision occurs before players understand why the survivor matters. Don't commission a new ending first. Try moving the moment until after an earlier interaction, or changing the earlier setup. Review whether the decision has gained meaning while its rules remain unchanged. Save the test outcome in the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]].

##### Flexible Development Timelines:

Allow room for iteration where the effect is uncertain. Production and the team decide how much time can be spent. If you cannot build the original sequence, test a smaller version that retains the intended experience.

##### Dynamic Release Strategies:

The timing of a content release can affect what players know and expect. Coordinate with production, publishing, community and support. Do not promise a release or modify the schedule without checking readiness.

### **4.5 Striving for Excellence:**

##### Iterative Excellence Refinement:

Test whether the intended moment actually works. Refine the cause, not merely the visual or audio effects. A player who did not understand why a character left may need a different setup rather than a longer cinematic.

##### Balancing Ambition and Feasibility:

Find the smallest implementation that supports the intended impact. Design owns the experience goal. Work with the other departments on feasibility and cost. A dramatic moment that never ships cannot serve the player.

##### Player-Centric Excellence:

Evaluate what the player knows, can do and experiences at the moment. Use observed behavior and player reports. The size of the production effort does not establish the value of the moment.

Compare a perfectly synchronized animation that stalls the player's next action with a slightly less elaborate animation that allows an appropriate follow-up. The stronger choice depends on the intended feel and timing. Test the action at normal play speed and under pressure before asking animation to add detail. Give the team the desired response and acceptable constraints rather than assuming production polish alone will solve the design problem.

### Diagnose which lens needs the work

The same symptom can have different causes. Imagine that players never use a companion's boost ability when crossing a gap.

| Lens | A possible problem | Next test |
|---|---|---|
| Deliberate | The boost provides no useful choice over a normal jump. | Compare routes and costs after players understand both. |
| Organic | Using it interrupts the movement and companion systems in a way that feels unrelated to the challenge. | Observe the transition from movement to the boost and back. |
| Reliable | The companion only responds under conditions players can't identify. | Repeat with equivalent states and check eligibility and feedback. |
| Kairos | The opportunity expires before the player can recognize or act on it. | Vary when it becomes available without changing the rules. |

The Clarity Model can help if players don't recognize that the boost is available. Emotioneering can help if the act of depending on the companion should matter to their relationship. Neither replaces the DORK question of whether the feature belongs in the experience at all.

## Applying DORK to a design problem

Imagine you're building an action game with a heavy enemy that can be interrupted by a well-timed counter. In the first playtest, several players keep attacking during the windup, then complain that the enemy hits them through their attack. The combat rules may be working exactly as implemented. The experience is still failing.

| Principle | Question to investigate | Candidate test |
|---|---|---|
| Deliberate Design | Do players know when an enemy is vulnerable to an interrupt? | Compare a revised windup and feedback cue with the original. Ask players to explain what happened after an attempt. |
| Organic Integration | Does the counter work with stamina, weapon recovery and encounter layout? | Try the same enemy in a narrow space and a larger arena, with different weapons and stamina states. |
| Reliable Consistency | Does the cue communicate the same rule every time? | Reproduce the counter from different positions and game states. Check whether the rules and feedback agree. |
| Kairos Moments | Has the player had a chance to learn the counter before facing pressure from other enemies? | Introduce the enemy in a controlled encounter, then combine it with another threat. Observe whether players transfer what they learned. |

Use the four lenses to locate the uncertainty, not to generate four simultaneous changes. If the cue is understood but the action is rejected, inspect eligibility and timing before adding another tutorial. If the counter succeeds in isolation but fails in a crowded encounter, investigate integration. Record which lens informed the decision and what evidence would contradict it. The [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] is useful before building the feature, and the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] can help investigate it in an existing build.

When a design change affects established player expectations, [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|managing design changes]] helps the team track the consequences across features rather than changing one interaction in isolation.

[[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI perception]] and [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|agent knowledge]] help establish trustworthy NPC behavior without making agents omniscient.

## Use the lenses when tuning feel

A player says an action feels heavy. Deliberate Design asks whether the commitment serves the intended decision. Organic Integration asks how the motion, view, rules and feedback fit. Reliable Consistency asks whether the same input has predictable results in comparable states. Kairos Moments asks whether the timing of contact, confirmation and returning control supports that moment. These are related lenses, not mandatory tuning phases.

[[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]] gives you the diagnostic stages and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]] provides a controlled example that separates eligibility from confirmation delay.

## Floodline Rescue: make a decision worth keeping

In the [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue example]], the lift costs a battery and takes 12 seconds. The bridge takes 18 seconds for no battery cost. The player has 24 seconds to reach safety with the survivor.

Suppose someone proposes awarding extra currency if the player takes the bridge. Before implementing that request, put the decision through the four DORK lenses.

| Lens | Question to resolve |
|---|---|
| Deliberate Design | Is the desired behavior resource planning, or are we trying to make both routes equally popular? |
| Organic Integration | Does a currency payout fit the rescue and the existing economy, or is the saved battery already the reward? |
| Reliable Consistency | Will players understand why the apparently slower route earns more? Do similar resource choices follow compatible rules? |
| Kairos Moments | When should the player learn the value of the saved battery, and when should its later opportunity occur? |

The first useful change might be communicating the future battery use before the route decision. That would give the player a reason to consider it without introducing an extra currency.

Record the decision as a hypothesis: making the battery's future value readable will lead more players to consider the bridge without increasing confusion or undermining the urgency of the rescue. Keep the travel times and costs unchanged for that first test. Watch for hesitation, route choice and whether the player can explain what they intended to save.

DORK isn't a score that tells you which feature wins. These four principles help you identify what needs to be true for a decision to fit the game. [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA]] can help test the resulting behavior and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] can help establish the information language. See [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|the Concept Stress-Test Workbook]] and [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise\|the design production practice exercise]].

## Exercise: preserve the player's trust when a rule changes

A fictional maintenance level introduces green control panels that open adjacent doors. Later, one panel is connected to a damaged circuit. Pressing it cannot open the door until power is restored.

| Lens | Questions for this exception |
|---|---|
| Deliberate Design | Does the interruption create a useful repair decision? |
| Organic Integration | Can existing power and door systems support it? |
| Reliable Consistency | Does the panel communicate its unavailable state? |
| Kairos Moments | Does the player learn the change before committing to the route? |

If the only difference is that the panel silently stops working, players may treat the exception as a bug. A damaged cable, an unavailable state and a persistent power indicator can give the player a reason to investigate. Those are possible presentations, not separate gameplay rules.

Create three fixtures: normal powered panel, damaged circuit before repair and repaired circuit. Test them in an unfamiliar order after teaching the normal interaction. Include the case where power is lost while the player is standing beside the panel.

> [!tip] Preserve the useful exception
> If the repair task is worth keeping, don't remove it simply because a tester expected the door to open. Find out whether the exception was readable, whether the task was understood and whether the consequence fit the intended experience. An unexpected result can be useful when the player can learn from it.

Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] to examine the information contract and the four DORK lenses to decide whether the exception belongs in the larger design.

## Apply this lens to a production problem

Use the model's review questions to identify the specific decision that needs revisiting. Try [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback#Decide whether disagreement is about goals, evidence or solutions\|Decide whether disagreement is about goals, evidence or solutions]] for a practical example. Test the result rather than assuming the model predicts it.

## Review one change through all four lenses

Imagine a cooperative exploration game in which a player can open a shortcut for the whole team. The shortcut currently becomes available immediately, even while another player is crossing the original route. A proposed change delays activation until the next checkpoint.

| Lens | Question to investigate |
|---|---|
| Deliberate Design | Does the delay support a meaningful decision, or merely postpone the reward? |
| Organic Integration | Does activation fit the route, checkpoint and shared progression rules? |
| Reliable Consistency | Can every teammate understand when access actually changes? |
| Kairos Moments | Is the checkpoint a useful moment to introduce the new route, or is the opportunity already gone? |

The lenses can identify different problems with the same proposal. Don't average their answers into a score and assume the higher-scoring design wins. Identify the conflict and decide which player experience matters in this situation.

Test immediate and checkpoint activation using the same route layout. Record the action, shared access state and each player's interpretation. See [[Game Design/Multiplayer Design/Shared Objectives and Resources|shared objectives]] and [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts|shortcuts]].
