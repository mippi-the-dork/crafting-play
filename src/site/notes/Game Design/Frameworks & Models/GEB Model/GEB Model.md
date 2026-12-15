---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/geb-model/geb-model/","dg-note-properties":{}}
---

> **Status: Needs Polish.** The published Gaming Educational Balanced (GEB) Model was proposed by Kim Martinez, María Isabel Menéndez-Menéndez and Andres Bustillo in 2022. This page explains the published rubric and then develops practical serious-game design guidance around it.

A serious game can be fun to play and still teach the wrong thing. Imagine a game that asks players to manage a wetland. If draining every pond earns the highest score, the game is teaching something through its rules, whether or not that was the designer's intention.

GEB gives evaluators a structured way to look at both gameplay and educational content. It builds on [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] and the Four Pillars of Educational Games (4PEG). It is an evaluation rubric that can also guide design, not a replacement for measuring learning.

## Use this model for a specific question

**Design question:** Can the player succeed without demonstrating the intended understanding?

**Practical approach:** Separate rubric-based product evaluation from evidence of learning. Compare a completion task with a novel transfer task; record which knowledge the learner actually needed.

**Limit:** A high rubric score is not an estimate of how much an individual learned.

For the next practical step, see [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|Testing Player Understanding]]. This short review method is a Crafting Play application, not an additional component of the published model.

## The published GEB scoring model

The authors divide the 100 available points between three areas. The following is an overview of the weights in their paper (Table 1), not a reproduction of the detailed scoring rubric.

| Area | Feature | Maximum points |
|---|---|---:|
| Game overview | Mechanics | 10 |
| Game overview | Dynamics | 10 |
| Game overview | Aesthetics | 10 |
| Game overview | Technology and UX | 10 |
| Educational content | Instructional strategies | 10 |
| Educational content | Backstory and production | 6 |
| Educational content | Realism | 6 |
| Educational content | AI and adaptivity | 6 |
| Educational content | Interaction | 6 |
| Educational content | Feedback and debriefing | 6 |
| Overall balance | Learning and fun | 10 |
| Overall balance | Can learn vs. must learn | 10 |
| Total | | 100 |

Game overview and educational content each account for 40 points. Balance accounts for 20.[^geb] The rubric distinguishes learning that players need to progress from optional learning they encounter along the way. A history game might require the player to understand supply routes to win, while letting them read optional documents about the period.

Use the paper's scoring instructions if you need comparable GEB results. The published metric was tested with three serious games and a limited group of evaluators. A high rating is not proof of learning, transfer to real-world tasks or suitability for every audience. Follow up with independent assessment.

### Worked evaluation example

Suppose a hypothetical educational game receives 28 of 40 points for game overview, 18 of 40 for educational content, and 12 of 20 for balance. Its total is 58 of 100. These are invented aggregate ratings to illustrate the arithmetic, not a validated assessment or a scored version of an existing game.

| Area | Example subtotal | What to investigate |
|---|---:|---|
| Game overview | 28/40 | Which controls, rules or experiences are working? |
| Educational content | 18/40 | Are practice, guidance and feedback supporting the target skill? |
| Overall balance | 12/20 | Is the learner using the target skill to succeed or just completing unrelated actions? |

The score tells you where to investigate, not whether people learned something. The normalized subtotals are 70%, 45% and 60% of their respective maxima. Educational content has the lowest relative subtotal, but that does not establish which individual rubric item needs attention or which change will improve learning. Inspect item-level evidence and disagreements before selecting a revision. Test transfer separately.

The sections below are Crafting Play's applied design guidance. They retain the original subjects of this page, but they are not presented as Martinez and colleagues' published rubric or a prescribed development process.

### Keep product evaluation and evidence of transfer separate

The published rubric allocates 40 points to game overview, 40 to educational content and 20 to balance. A product evaluation using the rubric and a learner assessment answer different questions. Do not interpret the total as a percentage of knowledge gained.

For an original transfer task based on Floodline Rescue, remove the familiar route names. A learner has 20 seconds and one charge. Route A takes 11 seconds and spends the charge; Route B takes 16 seconds and preserves it. A later mandatory task requires that charge, with no opportunity to replenish it. Both routes meet the immediate time constraint, but only B preserves the resource needed for the later task.

Ask the learner to explain both constraints before choosing. Then vary the deadline to 14 seconds without changing the later requirement. Neither route now satisfies both conditions. A learner who recognizes that infeasibility demonstrates something different from one who simply memorizes the slower route.

This is a fictional learning task, not a new rubric item or an assessment validated by the GEB authors. See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|testing player understanding]] and [[Game Design/Learning Game Design/Reading Game Design Research|research interpretation]] before generalizing from the result.

## 1. Overview:

Before choosing mechanics, define what the player ought to be able to do or explain after playing.

### 1.1 Objective:

The evaluation problem is twofold. Does the game work as a game, and does it give learners a reasonable opportunity to learn the intended material?

#### Integration of Disciplines:

Design defines the decisions and feedback. Educators define suitable learning goals and help test assessment. UX identifies barriers to interaction. Bring subject experts in before the rules are baked into the prototype.

For a flood-management training game, a subject specialist might reject a rule that lets a player eliminate flooding by simply building more pumps. A designer can keep the interesting resource allocation problem while changing the model so that downstream capacity matters. The educator identifies the target judgment and how to assess it, while engineering implements the agreed simulation. Decide who approves changes to the underlying model before producing content around it.

#### Focus on Serious Games:

Serious games serve a purpose beyond entertainment, including training, awareness and education. They do not all need a classroom setting or a conventional instructional structure.

A museum game that encourages visitors to investigate an exhibit and a workplace simulation that rehearses a procedure have different requirements. The museum activity might be successful when visitors ask informed questions. A procedural simulation needs evidence that the learner can perform the relevant sequence under appropriate conditions. Use the GEB rubric to review the playable experience, then assess the actual purpose separately.

### 1.2 Importance of Integration:

Treat play and learning as related design problems, rather than building a complete game and adding a quiz at the end.

#### Combined Effects:

If a water-management mechanic rewards reducing waste, the decision, outcome and lesson reinforce one another. If the system rewards collecting unrelated coins, the team has two competing objectives.

Imagine a fictional watershed with water entering from upstream, a treatment plant and a downstream habitat. The player allocates limited processing capacity before releasing water. If the highest score comes from running the treatment plant at full capacity regardless of incoming flow, the economy may reward an incorrect rule of thumb. Give the learner information about changing conditions, and review whether the most effective strategies are consistent with the intended lesson.

#### Whole-Game Approach:

Review rules, learner needs, presentation and assessment together. A prototype may have accurate content but controls that prevent learners from demonstrating what they know.

Create a small matrix of the target skill, the decision that uses it, the feedback that explains it and a way to test it outside the game. If a lesson appears only in a loading screen, it may be optional knowledge rather than a requirement of play. If a learner's failure comes from a difficult controller action, the assessment may be testing dexterity rather than the intended concept.

### 1.3 Alignment with Educational Goals:

State what learners should be able to do in terms you can observe.

For a game teaching map reading, an objective might ask the learner to select the correct route between two landmarks using a contour map. Finishing a maze by following an arrow does not demonstrate that skill. Decide how much time, which tools and what guidance will be available in the assessment. A subject expert can help distinguish a navigational shortcut from evidence of understanding terrain.

#### Learning Objectives:

For example, given three water sources, select the safest one and explain the relevant evidence. Avoid 'understand water safety' without defining what counts as understanding.

For the source-selection example, make two versions of the task with different labels, positions and water properties. A learner who selects the correct source in both and explains the relevant evidence demonstrates more than memorizing a location. Keep the standard appropriate to the audience and verify it with the educator. A simulated water decision must not be treated as certification of real-world safety.

#### Instructional Design Principles:

Instructional design is the planning of learning activities and feedback. Work from the task learners need to perform. Give them examples, guided practice and opportunities to try without help.

If the target is selecting an appropriate bridge support, start with a demonstrated comparison, then ask learners to choose a support with guidance, and finally present a new bridge without the same hints. Don't introduce the most complicated controls during the first independent assessment. Decide which help is part of practice and which help would change what the assessment measures.

### 1.4 Application to Serious Games:

Different purposes require different tests. A safety-training simulation and an awareness game should not automatically be judged by the same learning outcome.

#### Context of Serious Games:

Entertainment can help someone stay with a difficult task, but fun is not the only possible value. A rehearsal of an emergency may need to be uncomfortable or demanding.

A rehearsal of a difficult conversation may be more useful when it allows someone to try an alternative response and reflect on the result than when it awards a high score for agreeing with the designer. Use qualified subject experts for the relevant domain. Evaluate whether learners can explain the consequences of their choices without declaring one scripted performance a universally correct behavior.

#### Balancing Act:

If players can win without applying the lesson, inspect the reward structure. If the lesson interrupts all play, try teaching it through the decisions themselves.

In a circuit-learning game, a player might earn rewards for placing components rapidly even when they connect them incorrectly. Change the completion condition so it depends on a functioning circuit, then use speed only if speed serves the learning objective. An optional challenge for efficient layouts can remain separate from the core task. This lets the game reward experimentation without confusing activity with understanding.

### 1.5 Guiding Principles:

Use these practical questions alongside the published GEB rubric.

#### Usability and Engagement:

Watch a learner attempt an unfamiliar task without a designer explaining it. If they cannot find the controls, you have a usability problem, not necessarily a learning problem.

Give learners an easy way to inspect the available information before the scored task begins. For example, let them select and remove a bridge component in a sandbox without changing their assessment result. If they cannot operate the placement interaction, revise the interface or provide an appropriate alternative. Don't simplify the actual engineering relationship merely to compensate for an avoidable control problem.

#### Integration Without Interruptions:

Put useful knowledge inside the decisions that matter. A circuit puzzle can teach polarity through the behavior of its components rather than requiring a disconnected multiple-choice screen.

If a player must understand a river's changing flow, put the relevant quantities in the environment and make them affect the route or resource decision. A short explanatory panel may still be useful when a concept cannot be inferred from the simulation. Place that explanation where the learner needs it, and let them return to it during practice. Integration doesn't require removing every reading activity.

## 2. Components of the GEB Framework:

The following categories organize design work. They are not the formal GEB scoring categories listed above.

### 2.1 Game Design Principles:

Start with what players do, what changes in the game and what the experience feels like. [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] provides a useful way to separate those layers.

#### Player Experience:

Decide whether the intended experience is investigation, rehearsal, experimentation or something else. Enjoyment is one useful signal, not a substitute for evidence of learning.

#### Game Mechanics:

A mechanic is a rule or interaction the player can use. In a resource-management game, water availability should change the player's options in a way that is consistent with the intended lesson.

#### Narrative and Storytelling:

A story can give a decision a reason to matter. It can also distract from a technical exercise. Use [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] if choices need to produce different outcomes.

A water-management scenario might ask the player to supply three settlements from a limited reservoir. The story explains who needs the water, while the rule gives the learner practice interpreting demand and capacity. If the story rewards the learner for sending water to a particular character regardless of the calculations, it can teach a different lesson. Check whether narrative success and educational success require compatible decisions.

### 2.2 Educational Principles:

Define the content, how learners will practice it and what evidence will count.

#### Learning Objectives:

Write goals that identify a task, conditions and a standard. A learner who memorizes a label may not know how to use the idea on a new problem.

Write an objective in the form: given a particular condition, perform a defined action and demonstrate a stated standard. For the bridge example, ask learners to choose an arrangement that supports a specified fictional load, and explain why. An educator or subject expert determines whether that task and standard are appropriate. Completion of an unrelated challenge cannot substitute for that evidence.

#### Instructional Design:

Plan examples and practice around the difficulty of the target skill. Expert learners may need less guidance. Avoid unnecessary repetition when someone can already demonstrate mastery.

Teach a relationship before asking learners to apply several relationships together. For a bridge-building exercise, compare two simple spans under the same load before adding material cost, weather or alternate support locations. The designer can then introduce combinations that require the learner to choose which principle applies. If failures begin only after the interface grows complicated, determine whether the new demand concerns structural reasoning or operating the tool.

#### Assessment Strategies:

Separate assessment inside the game from assessment outside it. High scores may measure reflexes, prior knowledge or familiarity with the interface.

Use an independent version of the bridge task with a different span and material budget. Ask the learner to predict a result before testing the structure. Success achieved by repeatedly changing parts until the system accepts them is not the same as a correct prediction. Record the first attempt separately from the final success and compare the explanation of the solution.

### 2.3 User Experience (UX) Principles:

User experience includes how people understand and operate the game, not just how menus look.

#### Usability:

Check navigation, readability, error recovery and input. If a learner cannot return to a previous instruction, an assessment may measure memory for menus rather than the target skill.

If a learner cannot tell which component is selected, a precise placement requirement may produce misleading results. Check whether the selection cue remains visible when the camera moves and whether an accidental placement can be undone. Test the controls using an unrelated practice task before asking the learner to demonstrate knowledge of the subject.

#### Engagement:

Observe persistence, experimentation and the reasons people stop. Compare that with what learners say. Long sessions can also mean they got stuck.

#### Feedback and Rewards:

Tell players what changed and why when they make a mistake. Rewards should reflect relevant progress rather than reward clicking through material. See [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]].

When a bridge fails, identify the span or joint where the modeled failure occurred and let the player inspect its relationship to the chosen structure. A red failure screen tells them the result but offers little basis for a revised prediction. Subject specialists should verify that the feedback describes the simplified model correctly and doesn't imply an unsupported real-world engineering conclusion.

### 2.4 Integration of Game, Education, and User Experience:

The three concerns can conflict. A realistic simulation may add complexity that isn't necessary for a beginner's task.

#### Balancing Act:

Prototype a simpler interaction and a more detailed one. Compare which teaches the intended relation without blocking participation.

#### Integration Without Interruptions:

A learner should have a reason to use the content in play. Optional background detail can stay optional, but essential knowledge should influence a meaningful decision.

A chemistry game could pause every few minutes for a question about substances, or make the player choose substances based on the properties that matter to the current task. Both approaches can be useful for different purposes. If the question interrupts planning without giving feedback relevant to the next decision, it is unlikely to help that particular activity. Test whether the information becomes useful during the next choice.

## 3. GEB Model in Action:

This is an applied production workflow, not the published authors' mandated sequence.

### 3.1 Conceptualization:

Resolve the target learning problem before estimating the size of the game.

#### Define Purpose:

Decide whether the goal is factual recall, procedural practice, judgment, awareness or transfer. That choice determines what the prototype needs to demonstrate.

A factual objective might ask players to identify a material's properties. A procedural objective asks them to use those properties in a particular sequence. A judgment objective might require a tradeoff between competing constraints. Build different assessments for these needs. If the game claims to teach transfer, plan a task that differs from the examples used during play.

#### Identify Target Audience:

Find out what players already know, how much time they have, where they will play and what accessibility support they need. Do not sort learners into fixed visual or auditory types.

Ask a small group of intended learners to attempt a representative task before building an elaborate tutorial. Document the prior knowledge they demonstrate rather than assuming their age or job title determines it. A learner familiar with geometry but unfamiliar with a controller may need input practice, while someone experienced with games may need subject instruction.

### 3.2 Design:

Build the smallest playable version of the learning problem.

#### Game Mechanics Design:

Turn the target skill into a rule the learner can investigate. For a bridge-building task, combine materials under a load and see where the structure fails. Confirm the simplified physics with an expert.

For a fictional bridge model, assign each support a load limit and define how the load is distributed. Make the relationship sufficiently visible that players can predict the effect of adding or moving a support. Confirm the abstraction with a specialist. A realistic-looking bridge is not a valid engineering model just because a physics simulation runs underneath it.

#### Narrative Design:

If a narrative is useful, let the player understand why a bridge needs to stand and who depends on it. Don't promise that a dramatic story automatically improves recall.

#### Interactive Elements:

Let learners try different configurations and observe the consequences. Interaction is valuable when it provides relevant information, not simply because it increases the number of clicks.

A simulated circuit that automatically snaps the only correct component into place can help a beginner see a working configuration. It cannot demonstrate that the learner could select the component independently. After guided practice, allow several plausible configurations and show their consequences. Use an independent task where the learner must explain the relationship rather than simply recreate the exact layout.

### 3.3 Development:

A prototype should answer a question, not just look like a finished feature.

#### Prototyping:

Greybox the bridge with simple shapes and a load indicator. Test whether learners can connect the change they made to the failure they observe.

Build two layouts with the same load and different support placement. Ask learners to predict the outcome before pressing the test button, then let them explain the result. If participants merely move pieces until they receive a success message, the prototype may need better feedback or a different task. Don't invest in final assets until the actual relationship is legible.

#### Iterative Refinement:

Test one revision against the previous version where practical. Separate failures in controls, rules and subject understanding. [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] offers a method for recording design risks and decisions.

### 3.4 Implementation:

Turn proven prototype behavior into a supported implementation.

#### Integration of Learning Content:

Check that representations and outcomes stay accurate as content expands. Have subject experts review exceptional cases, not only the tutorial.

Give each teaching scenario a record of the rule, target skill and expected outcome. When a content designer creates an alternate bridge, compare its assumptions with the original. Check whether a new material or decorative object introduces an unintended shortcut. An expert review of the tutorial doesn't validate every scenario assembled from the same components.

#### User Interface (UI) Design:

Show which inputs are available, which state changed and how to recover. UX, engineering and accessibility specialists help establish the interface and its implementation. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]].

A training simulation may use a simplified control panel to teach a process before introducing a representative machine interface. Document which controls are simplified and which behavior must remain accurate. If learners need to operate the actual panel later, include practice recognizing its labels and control states. The final task should not depend on mastering a fictional interface that won't be available during real work.

### 3.5 Evaluation:

Evaluate playability and learning separately. Both matter.

#### Assessment of Learning:

Use a baseline and an assessment aligned with the objective. Where transfer matters, test an unfamiliar problem rather than asking learners to repeat the game's exact solution.

A practice challenge might show a guide indicating which support is most useful. A subsequent assessment removes the instructional guide but preserves accessible controls and all meaningful task information. Compare independent predictions and explanations before and after practice. If the score improves only while the guide is visible, investigate what the learner has internalized. See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Controlled Iteration]] for designing a comparison.

#### User Feedback:

Observe confusion and ask open questions about choices. A player who says the game is easy may still be missing the point. Record the evidence and uncertainty.

If learners say the instructions are confusing, group the reports by the task and stage where they occurred. A learner unable to locate a control needs different help from one who can operate it but doesn't understand why a result occurred. Ask them to describe their reasoning, then check that explanation against the event record. A solution that improves task completion may still leave the conceptual misunderstanding untouched.

### 3.6 Deployment:

Deployment is part of the design context, especially when a school or workplace controls how the game is used.

#### Distribution:

Check device availability, install permissions, session lengths, accessibility and whether an internet connection is available. Choose distribution with those constraints in mind.

A classroom with shared tablets and twenty-minute sessions may require local save state, an easy restart and a clear handoff between learners. A home learning game may instead rely on longer independent sessions. Review the actual deployment conditions before promising online features or assuming every participant has headphones and uninterrupted access. Coordinate device management with the responsible organization.

#### Post-Launch Support:

Assign responsibility for updating subject content, compatibility and support. Changes to rules may invalidate an old assessment, so version the tests and note what changed.

If a simplified bridge model is corrected after release, previous assessment results may no longer be comparable to new ones. Record the affected tasks and model version. Work with educators to decide whether learners need to revisit specific exercises. Preserve appropriate records without collecting more information than the assessment requires.

## 4. Key Considerations:

Use the following concerns to examine the product, not as guarantees of an effective serious game.

### 4.1 Adaptability:

Adapt tasks to what the learner already knows and to barriers that have nothing to do with the skill.

#### *Rationale:*

The goal is an appropriate challenge and accessible ways of participating.

#### *Components:*

Offer adjustable pacing, repeatable instructions, multiple useful representations and graduated difficulty. Match the presentation to the content and accessibility needs, not to an unsupported learning-style classification.

### 4.2 Motivation:

Motivation matters because practice requires a reason to keep trying.

#### *Rationale:*

Distinguish interest in learning the task from interest in earning an unrelated reward.

#### *Components:*

Offer meaningful choices, feedback that shows progress and opportunities for mastery. Badges can record milestones, but a badge count does not establish competence. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] examines autonomy, competence and relatedness.

### 4.3 Accessibility:

An inaccessible game can prevent a learner from demonstrating knowledge.

#### *Rationale:*

Identify the likely barriers at the beginning of the project.

#### *Components:*

Test input alternatives, text size, contrast, captions, language and device requirements with representative users. Clarify whether time limits are part of the target skill or an avoidable obstacle.

## 5. Continuous Improvement:

Use a repeatable process to find the next problem worth solving.

### **Iterative Design Cycles:**

Pick a hypothesis, change the relevant interaction, test it, and record the outcome. Don't change every feature between comparable tests.

### **User Feedback Integration:**

Collect reports from learners and educators, but distinguish requests for features from problems in the current design.

### **Assessment-Driven Enhancements:**

If scores improved but independent performance did not, investigate what the scoring system is rewarding before adjusting the lesson.

Suppose players can correctly assemble a circuit in the game but cannot explain why moving a switch changes the result. Inspect which task cues they relied on. They may have followed colors or memorized a pattern. Add a new circuit layout that preserves the underlying relationship while changing its appearance, and ask for a prediction rather than awarding another completion badge.

### **Adaptation to Educational Trends:**

Adopt new teaching methods or technologies when evidence supports a specific need. Avoid rebuilding a working activity simply because a new platform exists.

## 6. GEB Integration with Educational Practices:

The term pedagogy means the practice and study of teaching. A designer does not need to invent it from scratch.

### 6.1 Pedagogical Alignment:

Use the teaching method that serves the skill, then build an interaction around it.

#### **Scaffolding:**

Scaffolding is temporary support that helps a learner attempt a task they could not yet do alone. Introduce a worked example, then a partially assisted attempt, then an independent problem. Remove the help as competence grows.

Don't confuse an accessible interaction with a hint that solves the learning task. A larger text label or alternative input method can stay available as support for access. A marker revealing the correct component might be temporary instructional guidance. Remove the latter gradually while keeping the former. Record what help was present when evaluating independent performance.

#### **Feedback Loops:**

Make the result of an action observable. A circuit should show where current cannot flow or a connection is wrong. Let the learner revise and try again. Feedback is not merely a reward animation.

#### **Cognitive Load Management:**

Working memory has limits. An elaborate HUD can consume attention needed for reasoning about the task. Reduce unrelated information while keeping the difficulty inherent to the skill. Test the effect, don't assume every simplification helps.

During a circuit exercise, a learner needs to see the source, connections and relevant component state. A decorative reward animation, constant notification stream and competing timer may require attention unrelated to the target relationship. Compare the version with those demands against a simpler one, keeping the actual circuit problem unchanged. Don't remove necessary information or complexity from the concept itself.

### 6.2 Differentiated Instruction:

Learners arrive with different knowledge, language, access needs and practice history.

#### **Varied Abilities:**

Offer task variants and adjustable input or pacing. Keep assessments comparable where required and document any accommodations that change what is measured.

#### **Preferences and Prior Knowledge:**

A preference for a diagram is not proof that someone learns better from diagrams. Pashler and colleagues (2008) found little support for matching teaching to fixed style categories. Use diagrams where spatial relationships matter, audio where sound matters, and alternatives where access requires them.

#### 3. **Adaptive Learning Paths:**

Adapt the next exercise based on evidence of performance. Allow a route back to earlier material and avoid placing learners on a permanent track after one mistake.

An adaptive game can offer an additional worked example after two incorrect predictions, but the reason for the mistakes may be a misunderstood label rather than missing knowledge. Provide a way to review instructions or choose a different practice problem. Use multiple observations before concluding a learner needs a particular path, and keep a route to the same independent assessment.

## 7. Evolving Educational Trends:

Evaluate new technology against the learning task and cost, rather than assuming novelty improves learning.

### 7.1 Technology Integration:

Different devices change what a player can see and do.

#### 1. **Augmented Reality (AR) and Virtual Reality (VR):**

AR overlays information on the physical environment. VR presents a simulated environment. Either may support spatial or procedural practice, but also introduces hardware costs, comfort issues and accessibility barriers. Compare with a simple screen-based prototype.

#### 2. **Gamified Learning Platforms:**

Gamification adds game elements to another activity. A serious game is a playable experience with another purpose. Points and badges may track practice without necessarily making the lesson effective.

A platform might award points for completing ten reading activities. Learners can optimize that reward by opening and closing lessons quickly unless completion is defined more carefully. Review whether a point indicates participation, practice or demonstrated understanding. Keep these meanings distinct. A progression system can encourage practice without claiming that its reward total measures learning.

#### 3. **Mobile Learning:**

Short sessions, touch controls, interrupted connectivity and small screens affect mobile learning. Save state and avoid losing progress when the app is interrupted.

A learner who stops halfway through arranging a circuit shouldn't have to start the entire activity again when the phone receives a call. Preserve the arrangement and distinguish an unfinished assessment from an incorrect answer. Test resuming while a hint is visible, before submitting an answer and after the result has been recorded. Work with engineering to determine which state needs to persist.

### 7.2 Data-Informed Design:

Decide what question the data should answer before collecting it.

#### 1. **Learning Analytics:**

Track relevant choices, attempts and independent results with appropriate consent. Completion rates alone do not measure learning. Keep records proportionate and protect learner privacy.

Track only the events needed to investigate the objective. For example, record the task, initial prediction, chosen arrangement, provided guidance and result. A second attempt after a revealed answer differs from an independent correct prediction. Aggregate counts without these conditions can hide why scores changed. Agree with the organization on data retention and access before collecting personal learner records.

#### 2. **Personalization Algorithms:**

A personalization system might offer an easier exercise after repeated mistakes. It cannot reliably infer a fixed learning style or a private emotional state from clicks. Give learners a way to override an inappropriate recommendation.

A system that detects repeated incorrect bridge predictions might recommend practice on load distribution. Make the recommendation explainable and reversible, with the option to skip to a different task. Don't use a few mistakes as a permanent classification of ability. An educator can help determine when the pattern is meaningful and when the recommendation would merely add unnecessary repetition.

#### 3. **Iterative Design with User Feedback:**

Combine telemetry, observation and learner feedback. Make the next design decision explicit and record what evidence would change your mind.

## 8. Ethical Considerations in Serious Game Design:

These are Crafting Play design and production considerations, not additional published GEB score categories.

### 8.1 Player Well-being:

Education may involve captive audiences, such as students required to use the software. Participation should not be treated as proof of enthusiasm.

#### 1. **Balanced Engagement:**

Offer sensible stopping points and avoid penalties for taking a break. Mandatory sessions should have appropriate length and evidence-based goals.

#### 2. **Consideration of Emotional Impact:**

Sensitive situations need content review and support from qualified people. Give learners context and ways to pause or opt out where appropriate. A serious game is not automatically a treatment.

#### 3. **Transparent Design Choices:**

Explain purpose, data use and assessment rules. If a score affects grades or workplace evaluation, the learner should know what is being measured.

A learner should know whether a scenario is illustrative, a practice exercise or a scored assessment. If the model simplifies materials or physical behavior, explain the scope of that abstraction before inviting real-world conclusions. Avoid making an assessment look like a certification unless a qualified organization has actually established that process.

### 8.2 Inclusivity and Diversity:

Review accessibility and representation as practical requirements, not as a single checkbox.

#### 1. **Representation in Content:**

Consult people with relevant lived experience and subject knowledge. Avoid presenting one character as representative of an entire group.

#### 2. **Accessibility Considerations:**

Check whether all learners can access instructions, operate the game and demonstrate the target skill. Include assistive technology and alternate input in tests where appropriate.

#### 3. **Culturally Sensitive Design:**

Localize meaning, examples and context, not only text. Verify assumptions about institutions, measurements, language and cultural conventions before release.

## 9. Case Studies and Best Practices:

Look at both the quality of the experience and evidence for the intended educational result.

### 9.1 Exemplary Implementations:

The published GEB study evaluated Sym, Actual Sunlight and Neverending Nightmares to investigate games addressing mental illness. These are useful starting points for comparing the rubric's categories, not proof that playing the games improves mental health.

#### Iterative Design Strategies:

Compare successive builds and identify what changed, what was observed and whether the lesson was retained. A polished final product rarely reveals which iteration solved the problem.

#### Innovative Approaches:

When a technique works in one setting, ask what conditions made it useful. A novel simulation might be effective for spatial reasoning but unnecessary for vocabulary practice.

#### Alignment with Learning Objectives:

Examine what the game asks learners to do to progress. Then compare that with an independent task. Look for unintended shortcuts.

### 9.2 Learning from Failures:

An unsuccessful result is useful if you can identify what failed.

#### Post-Mortem Analysis:

Review the original goal, scope, assumptions, playtest evidence and observed outcome. [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy Workbook]] provides a postmortem structure.

#### Adapting to Player Feedback:

If learners ask for fewer instructions, determine whether they are already proficient or whether the instructions are poorly timed. Test both explanations.

Try presenting the same instruction before the task in one version and at the first relevant decision in another. Keep the practice problem and available help unchanged. Record whether learners can apply the principle without prompting on a new layout. If both groups perform similarly but the second spends less time looking for the correct control, the timing change may have improved usability without changing learning.

#### Refinement of Assessment Strategies:

Check whether an assessment measures the desired skill, whether it can be gamed, and whether input or reading demands distort the result.

A learner may memorize the correct answers if the same exact problem appears before and after practice. Use a new problem requiring the same principle and comparable difficulty. Keep the assessment conditions stable and document any help offered. If the goal is retained knowledge, schedule an appropriate follow-up assessment with the educator rather than interpreting immediate success as evidence of long-term retention.

## 10. Community Engagement and Collaboration:

Educators, learners and developers may have different definitions of success. Resolve the differences before promising outcomes.

### 10.1 Stakeholder Collaboration:

Assign a named decision owner for the intended game experience and for the learning objectives.

#### Educator Involvement:

Educators help define suitable tasks and interpret assessment. They should participate early, especially when the game will be used alongside a curriculum.

#### Subject Matter Expert Consultation:

Ask subject experts to review rules and outcomes, not simply factual text. A technically accurate glossary cannot rescue a misleading simulation.

#### Learner-Centric Design:

Observe representative learners, including people who struggle with the task. Test with them instead of inventing personas based on age or background.

### 10.2 Community Feedback:

Support channels need a plan for triage, consent and response.

#### Open Channels for Feedback:

Provide suitable routes for educators, families and learners to report problems. Protect children and sensitive information in the process.

#### Impact Assessment:

Pair feedback from the community with appropriate learning assessments. Positive comments are useful but cannot establish an educational effect on their own.

#### Contextual Relevance:

Adapt local examples, language and implementation constraints with the communities involved. Keep the intended learning principle intact where possible.

## 11. Future Directions and Adaptability:

These are possible future development directions, not a prediction of what all educational games will become.

### 11.1 Emerging Technologies:

Choose the lowest-cost technology that can answer the design question.

#### AI Integration:

AI may offer practice variations or hints, but generated material can be wrong. Use expert-reviewed content, validation and a fallback when the system cannot provide trustworthy feedback.

#### Extended Reality (XR):

XR includes AR and VR. It may support rehearsal where physical practice is impractical. Compare fidelity, accessibility and transfer with less expensive alternatives before committing.

#### Gamified Learning Platforms:

Platforms can schedule practice, record milestones and support spaced review. Avoid ranking learners by behavior unrelated to mastery.

### 11.2 Lifelong Learning:

Learning can happen in professional training, hobbies and daily life as well as schools.

#### Continuous Skill Development:

Offer progressively demanding tasks with chances to revisit earlier skills. Where possible, check retention after a meaningful interval.

#### Critical Thinking Emphasis:

Give learners conflicting evidence, alternative explanations and decisions with consequences. Ask them to justify their choices instead of simply matching an answer.

#### Beyond Formal Education:

Design for the context in which the learner will use the knowledge. A workplace rehearsal, hobby simulation and public-awareness game require different objectives and constraints.

## Implementing the GEB:

Use the following checklist to guide development decisions, not to calculate a second GEB score. Start with the target knowledge or skill, then select the relevant gameplay, instructional and production checks. Use the published scoring guide for formal rubric evaluation and a separate assessment for learning outcomes.

#### Understand the GEB Framework:

- [ ] Locate the published rubric and distinguish its scoring categories from local design practices.

#### Define Purpose and Learning Objectives:

- [ ] Define the purpose and an observable learning objective.
- [ ] Choose an independent assessment of that objective.

#### Identify Target Audience:

- [ ] Identify prior knowledge, access needs and play context.
- [ ] Recruit representative learners for tests.

#### Integrate Pedagogical Principles:

- [ ] Plan useful support, practice and feedback.
- [ ] Provide appropriate task variations without fixed learning-style labels.

#### Balance Game Elements:

- [ ] Identify whether the target skill is necessary, optional or unrelated to successful completion.
- [ ] Check for an alternative strategy that permits success without the intended understanding.

#### Create Engaging Game Mechanics:

- [ ] Prototype a mechanic tied to the target task.
- [ ] Compare alternatives using observed behavior.

#### Craft Compelling Narrative:

- [ ] Give learning tasks appropriate narrative context.
- [ ] Check that the story does not obscure the relevant decisions.

#### Design User-Friendly Interface:

- [ ] Test navigation, input, feedback and recovery.
- [ ] Consult UX and accessibility specialists where needed.

#### Utilize Data-Informed Design:

- [ ] Define the evidence needed before collecting data.
- [ ] Review consent, privacy and interpretation of results.

#### Emphasize Player Well-being:

- [ ] Provide reasonable stopping points and appropriate content support.
- [ ] Avoid penalizing breaks or treating mandatory participation as engagement.

#### Encourage Inclusivity and Diversity:

- [ ] Review representation, context and access with relevant users.
- [ ] Check that accommodations preserve the intended learning task where possible.

#### Learn from Case Studies and Failures:

- [ ] Compare documented examples and their limitations.
- [ ] Record what failed and which evidence supports the diagnosis.

#### Collaborate with Stakeholders:

- [ ] Include educators, subject experts and learners early.
- [ ] Assign decision ownership.

#### Engage with the Community:

- [ ] Create safe feedback channels and a triage process.
- [ ] Recheck the product with learners after changes.

#### Anticipate Emerging Technologies:

- [ ] Test a new technology against an existing alternative.
- [ ] Check its implementation and support cost.

#### Promote Lifelong Learning:

- [ ] Where transfer beyond the game is an explicit learning goal, identify a relevant independent task and the conditions under which it will be assessed.

#### Commit to Continuous Improvement:

- [ ] Review play and learning outcomes after changes.
- [ ] Record decisions, content versions and follow-up tests.

## Floodline Rescue: can players win without learning?

The [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue prototype]] is an entertainment scenario. Imagine adapting it for a classroom exercise whose learning objective is comparing resource costs and time constraints. It isn't a simulation of real flood evacuation, and its fictional route rules should not be taught as safety guidance.

The player starts with 24 seconds. The lift takes 12 and spends a battery. The bridge takes 18 and preserves it. In later examples, vary the available time and resource requirements.

| Scenario | Time available | Later resource need | Expected reasoning |
|---|---:|---|---|
| Original | 24s | Battery useful later | Both routes can succeed. Compare cost and time margin. |
| Short deadline | 15s | Battery useful later | Only the lift fits the deadline. |
| Longer deadline | 30s | Battery required after rescue | The bridge can preserve a resource needed for the next task. |

If the player always uses the lift, they might finish the original rescue without evaluating any trade-off. The third scenario tests a consequence of that habit.

GEB's distinction between optional learning and learning needed to succeed is useful here. Review the published rubric for the game overview, educational content and overall balance. Then assess the learning goal separately. Give learners an unfamiliar scenario with different numbers, no route labels from the game, and ask them to explain which route is viable and why. This tests whether they can apply the idea beyond the original layout.

Don't call a successful transfer test a GEB score. The rubric evaluates the game's design characteristics, while the transfer task provides evidence about what the learner understands. See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful trade-offs]] and [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|the game mathematics practice exercise]].

## Distinguish the rubric from the learning test

Two fictional training games achieve the same 58-point aggregate score. Their strengths differ.

| Area | Game A | Game B | Maximum |
|---|---:|---:|---:|
| Game overview | 28 | 22 | 40 |
| Educational content | 18 | 28 | 40 |
| Overall balance | 12 | 8 | 20 |
| Total | 58 | 58 | 100 |

The aggregate score alone cannot identify which intervention is needed. Review the item-level evidence. Game A might need better practice of the target skill, while Game B might offer lessons that don't affect successful play. These are plausible questions, not conclusions inferred from the subtotals.

```mermaid
flowchart TD
    A[Define learning goal] --> B[Review game rules]
    B --> C[Apply rubric]
    C --> D[Test new task]
    D --> E[Compare evidence]
```

A learner who can solve a new version of a problem without the game's usual prompts gives better evidence of transfer than a high completion rate on the practiced version alone. Record the actual task, the assistance provided and the success criterion. See [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses#Write a testable prediction\|the prediction worksheet]].

## Compare two designs with the same completion rate

The following fictional classroom pilot compares two versions of a circuit-learning game. Each version has ten learners. The purpose is to investigate task interpretation, not to establish a statistically reliable comparison.

| Outcome | Version A | Version B |
|---|---:|---:|
| Completed the game | 9 | 9 |
| Correctly predicted a new circuit before play | 3 | 3 |
| Correctly predicted a new circuit after play | 4 | 7 |
| Used the correct relationship in an explanation afterward | 4 | 6 |

Version A highlights the next component to place. Version B demonstrates the relationship first, then asks the learner to choose a component from several valid arrangements. Both versions can produce high completion. The independent task asks a different question: can the learner apply the relationship to a new example? More learners succeeded in the second sample, but the sample size, prior knowledge, task differences and test conditions would need scrutiny before making a broader claim.

```mermaid
xychart-beta
    x-axis ["A1", "B1", "A2", "B2", "A3", "B3"]
    y-axis "Learners" 0 --> 10
    bar [9, 9, 4, 7, 4, 6]
```

A and B identify the two versions. The numbers identify the measure: 1 = completion, 2 = correct prediction after play, 3 = correct explanation. These counts are example observations, not GEB ratings.

### Create a learning evidence record

Use this alongside the published GEB rubric. It is a Crafting Play worksheet, not a replacement scoring system.

```text
Learning evidence record
- Intended skill and audience:
- Conditions and success standard:
- Representative decision in play:
- Help available during practice:
- Independent assessment task:
- Baseline evidence:
- Subsequent evidence:
- Alternative explanation:
- Model limitations:
- Next design change:
- Educator or subject expert review:
```

> [!warning] Check what the game is teaching
> A high GEB score can identify promising features and balance, but it doesn't prove learning occurred. Use an independent task aligned with the actual objective.

## Separate procedural success from understanding

Consider a fictional machine-diagnosis exercise. The machine stops because a cooling valve closes. The learner can inspect a temperature reading, a pressure reading, and the valve position before choosing a corrective action. Three repair buttons are available.

| Evidence | What it may establish | What it cannot establish alone |
|---|---|---|
| Restarts machine after four attempts | Learner can eventually complete this task | Correct diagnostic reasoning |
| Selects correct repair on first attempt | Correct choice in this instance | Whether the choice was a guess |
| Identifies relevant readings before choosing | Evidence of a reasoning process | Whether the process transfers |
| Explains a different fault using the same principle | Evidence of transfer to that task | Long-term retention |

In a second scenario, the valve remains open but the pump fails. Instead of repeating the previous repair, the learner needs to recognize why the evidence differs. The task should represent the target concept, not require a hidden trick in the interface.

A useful assessment rubric can describe observable evidence:
- Identifies the relevant readings before changing the machine.
- Distinguishes at least two possible faults using those readings.
- Selects a repair consistent with the evidence.
- Explains why an alternative repair would not resolve the observed fault.

Have a subject expert review the hypothetical machine and rubric before applying them to any real training context. This exercise is a design example, not a procedure for operating equipment. The rubric is separate from the published GEB scoring system.

## When the same result hides different learning

Imagine a fictional tile-based water-routing game. Players must direct six units of water to a reservoir. A narrow channel accepts two units and a wide channel accepts four. Each channel can feed the reservoir independently. A full reservoir is the completion condition.

Learner A examines the channel capacities, then selects both channels. Learner B presses every open gate until the reservoir fills. Both complete the level. They haven't necessarily demonstrated the same understanding.

```mermaid
flowchart TD
    A["Reservoir fills"] --> B["Inspect choice"]
    B --> C["Reasoning"]
    B --> D["Trial and error"]
    C --> E["New layout"]
    D --> E
```

Present a second task where the reservoir needs six units but the available channels have capacities of one, two and five. The learner must select channels without exceeding the required amount. There is one valid combination: one and five. Keep the channel inspection controls familiar and change their positions so the earlier motor sequence no longer works.

Ask the learner to explain why the three channels together would deliver too much. A correct selection plus a relevant explanation is better evidence of the intended skill than level completion alone.

> [!tip] Test the skill again later
> An immediate new layout can provide evidence of transfer within the game. If remembering the principle matters, present a new layout after a separate activity or at a later session. Don't describe that as real-world transfer unless you've assessed the corresponding real-world task.

### Keep the assistance policy visible

| Test condition | What you can investigate |
|---|---|
| Capacities always visible | Applying the rule with access to evidence |
| Capacity labels become visible on inspection | Whether learners know what information to seek |
| Solution highlighted after an incorrect answer | Recovery during guided practice |
| No solution hint on a fresh layout | Independent application under those conditions |

Decide with the educator which condition matches the learning objective. A hint can be a useful part of a learning activity without being appropriate in an independent assessment. Don't remove accessible presentation or alternative controls just to make the assessment harder.

Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] when comparing assistance policies. Keep the underlying capacity rules stable so you know which change you're evaluating. These tasks are Crafting Play examples, separate from the formal GEB rubric.

## Apply this lens to a production problem

Separate completing an activity from demonstrating the intended understanding in a new situation. Try [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding#Exercise: Relay Workshop transfer test\|Exercise: Relay Workshop transfer test]] for a practical example. Test the result rather than assuming the model predicts it.

## Further Reading

- Martinez, Kim, María Isabel Menéndez-Menéndez, and Andres Bustillo (2022). [*A New Measure for Serious Games Evaluation: Gaming Educational Balanced (GEB) Model*](https://doi.org/10.3390/app122211757). Applied Sciences, 12(22), 11757. For the formal scores, consult Table 1 and the supplementary rubric.
- Rooney, Pauline (2012). [*A Theoretical Framework for Serious Game Design: Exploring Pedagogy, Play and Fidelity and their Implications for the Design Process*](https://arrow.tudublin.ie/ltcart/28/). International Journal of Game-Based Learning, 2(4), 41-60. A separate framework covering teaching, play and how closely a simulation represents its intended subject.
- Pashler, Harold, Mark McDaniel, Doug Rohrer, and Robert Bjork (2008). [*Learning Styles: Concepts and Evidence*](https://pubmed.ncbi.nlm.nih.gov/26162104/). Psychological Science in the Public Interest, 9(3), 105-119. A review of the evidence required to justify matching instruction to learning-style categories.
- Dillon, Roberto (2013). *Serious Games and Fun: An Analysis*. International Journal of Innovative Research and Development, 2(5), 1046-1063. An application of the [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] to serious game examples.

[^geb]: Martinez, Menéndez-Menéndez and Bustillo (2022), [*A New Measure for Serious Games Evaluation: Gaming Educational Balanced (GEB) Model*](https://www.mdpi.com/2076-3417/12/22/11757), Section 2.2 and Table 1. Supplementary File S1 contains the detailed scoring rubric.
