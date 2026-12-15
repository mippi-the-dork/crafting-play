---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/emotioneering-model/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Emotioneering is David E. Freeman's body of techniques for emotional depth and role identification in games, described in [*Creating Emotion in Games: The Craft and Art of Emotioneering*](https://www.peachpit.com/store/creating-emotion-in-games-the-craft-and-art-of-emotioneering-9781592730070) (published 2003, copyright 2004). The sections below are Crafting Play's applied emotional design guide, not a reproduction of Freeman's original technique taxonomy.

Imagine a companion who always tells you how much they trust you, but never relies on anything you do. Then imagine one who hands you the last medical supply because they remember you helped them earlier. The second interaction can tell us something about the relationship through play, without requiring a speech. The [[Game Design/Narrative and Quest Design/Narrative and Quest Design\|narrative and quest design study path]] puts those emotional techniques alongside playable objectives, character actions and consequences.

Emotional design is about the situations we create, what players can do about them and what those actions mean. Freeman's work explores techniques including giving supporting characters depth, making their relationships matter to the player, and deepening the player's identification with a role. His book is the source to consult for the original techniques. The linked publisher record identifies the out-of-print book and offers an authorized sample of Chapter 2, not the complete book. The broader planning, UX, analytics and production practices on this page are Crafting Play guidance.

Use this approach with [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] when tracing rules to experiences, and with [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] when exploring possible emotional and motivational responses. An emotional goal is a hypothesis. Players aren't obliged to feel what we wrote in the design document.

## A practical example of emotional complexity

In Chapter 2.15 of Freeman's book, he discusses situations where players can feel conflicted, including situations involving a friend or an enemy they have mixed feelings about. This gives us more to work with than simply aiming for happiness or sadness.

Here's an original design exercise. A rival who previously sabotaged your equipment is injured during a mission. You can use your remaining medical kit on them, keep it for your own squad, or try to reach help. The rival has also provided useful information in an earlier encounter. We have reasons to care about them and reasons not to trust them.

| Design element | What it contributes |
|---|---|
| Earlier actions | Establish competing reasons to trust or distrust the rival |
| Limited supplies | Make helping someone a choice with a cost |
| Available alternatives | Let the player respond in more than one way |
| Later consequences | Communicate the effect of the decision on the situation or relationship |

We don't need to tell the player that they are conflicted. The situation gives them the opportunity to weigh competing concerns. In a playtest, ask what each option meant to them and whether they understood its likely cost. If everyone keeps the kit because they don't know the rival exists until this scene, the issue may be setup, not the size of the reward.

This is Crafting Play's example, inspired by Freeman's discussion of emotional complexity, not a technique or scene copied from the book.

### How to use this guide

Freeman's original work is the starting point for thinking about emotionally meaningful situations and characters. The ten-part workflow below is Crafting Play's application of those ideas to production. It includes topics that aren't presented as Freeman's taxonomy, such as analytics, interface design and live operations.

Start with the emotional objective, then follow the parts of the workflow that address the problem you're working on. If a choice has no personal significance, begin with the relationship and context. If that context is already working but the response isn't readable, look at feedback and presentation. If the experience changes depending on player behavior, map those alternatives before trying to tune a single scripted sequence.

The [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|journey map]] and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|emotional objective]] are separate artifacts: the first follows the experience through play, and the second defines the conditions for an individual moment. Book references in this guide identify the original works or their official publisher records, not unofficial copies.

The linked section headings lead to more detailed chapters. Use the explanations here to understand how the subjects fit together, then follow the relevant heading when you need examples, production methods or exercises. The workflow is a reference you can enter at different points, not a series of steps that must all be completed in order.

For example, if the player already cares about a character but can't predict what a dialogue choice will do, start with the expectation and agency articles. Rewriting the character's backstory may add work without addressing the problem.

### Distinguish emotional intent, opportunity and evidence

Use the workflow to design conditions in which a player might experience something meaningful, not to prescribe how they must respond.

| Record | Example from the rival rescue exercise |
|---|---|
| Intended emotional opportunity | Weigh a prior relationship against an immediate cost |
| Authored conditions | The rival previously helped and harmed the player; medical supplies are limited |
| Observed behavior | The player chooses to keep the medical kit |
| Player's reported interpretation | The player explains why preserving the kit mattered |
| Unresolved question | Was the relationship understood, and did it influence the choice? |

The observed choice alone does not answer the unresolved question. A player might preserve supplies because of a tactical constraint, distrust, concern for another character or a misunderstanding of the rules. Do not assign a feeling or personality from the action.

If the proposed change concerns the relationship, keep essential costs and information equivalent between comparison conditions. If you change the mechanic, describe which emotional opportunity that change is intended to create or remove.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics|success metrics]] to choose evidence appropriate to the question and [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge|emotional and functional challenge]] to distinguish the demands of performing a task from those of interpreting the situation. These are Crafting Play applications, not additional named techniques attributed to Freeman.

## 1. [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|Define Emotional Objectives]]:

Write down the intended experience before choosing the dramatic scene or the mechanic that will carry it.

### 1.1 [[Game Design/Frameworks & Models/Emotioneering Model/Identifying Core Emotions\|Identify Core Emotions]]:

Name the feeling in ordinary language and describe the situation that might produce it.

#### **[[Game Design/Frameworks & Models/Emotioneering Model/Primary and Secondary Emotions\|Primary Emotions]]:**

Pick the main emotional target for a particular moment. Fear, joy, sadness, surprise and excitement describe different possibilities. A horror encounter may aim for apprehension before the threat appears, rather than a constant state of panic.

#### **[[Game Design/Frameworks & Models/Emotioneering Model/Primary and Secondary Emotions\|Secondary Emotions]]:**

Describe related feelings that add specificity. Relief after an escape feels different from amusement at an unexpected animation. Primary and secondary here are planning labels, not a claim that every emotion belongs to a fixed psychological hierarchy.

#### **[[Game Design/Frameworks & Models/Emotioneering Model/Considerations in Identifying Core Emotions\|Considerations]]:**

Ask why the experience matters to this player and this character, how it connects to the theme, and what might make the intended response unlikely. An audience can interpret the same act in different ways.

#### [[Game Design/Frameworks & Models/Emotioneering Model/Integration with Gameplay - Enhancing Emotional Engagement\|Integration with Gameplay]]:

Find a player action that can carry the feeling. A threat with a predictable patrol path can invite stealth and create tension as the player decides when to move. A cutscene about danger doesn't give the player that decision.

#### [[Game Design/Frameworks & Models/Emotioneering Model/Visual and Audio Representation in Emotional Design\|Visual and Audio Representation]]:

Work with art and audio to establish information and tone. A flickering light can limit the player's confidence about a space, while a distant sound can suggest a threat. Meaning depends on context, not a universal color or musical formula.

#### [[Game Design/Frameworks & Models/Emotioneering Model/Consistency Across Design Elements - Crafting a Cohesive Emotional Experience\|Consistency Across Design Elements]]:

Check how character behavior, rules, environment and feedback reinforce or intentionally challenge the intended experience. If the narrative says a companion is vulnerable but the simulation never allows anything to threaten them, discuss whether the difference is deliberate.

### 1.2 [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]]:

Draw a timeline of what might happen across a mission or session. Include quiet moments, optional paths, setbacks and repeated attempts. Don't assume all players take the same route or reach a beat at the same time.

### 1.3 [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|Player Empathy and Connection]]:

Give characters needs, contradictions and opportunities for interaction. Let a relationship develop through repeated behavior before asking the player to make a sacrifice. Control over a choice is not control over a person's emotional response.

### 1.4 Alignment with Theme and Genre:

Theme is the idea the work explores. Genre sets expectations about familiar structures and experiences. Neither dictates an emotion by itself.

#### [[Game Design/Frameworks & Models/Emotioneering Model/Thematic Consistency\|Thematic Consistency]]:

If the theme is responsibility, a mechanic that lets players choose between saving resources and helping a character can express it. Look for the theme in actions as well as dialogue.

#### [[Game Design/Frameworks & Models/Emotioneering Model/Genre-specific Emotions\|Genre-specific Emotions]]:

Horror often relies on uncertainty and threat, while adventure may invite discovery. Those are design tendencies, not genre requirements. Use [[Game Design/Frameworks & Models/DORK Model/Navigating Genre Conventions\|Navigating Genre Conventions]] to identify which expectations the game needs to establish or challenge.

#### **Narrative Integration:**

A character's response to an event can change how the player interprets it. Let narrative beats make sense in the context of what the player has done, and leave room for conflicting feelings.

A companion who promises to hold a door open can establish trust through action rather than additional dialogue. Later, the player may have an opportunity to reciprocate by diverting power to the companion's route. The emotional context depends on both moments being understandable. Test whether people remember the earlier help and whether they perceive the later choice as their own decision rather than a scripted requirement.

#### **Visual and Audio Consistency:**

Choose an art and audio direction that supports the scene and gives useful gameplay information. Intentional contrast can be powerful: cheerful music in a disturbing location may make the player uneasy.

A quiet medical station can support a sense of safety, but if the same alarm sound is used for decorative equipment and actual danger, the player may not trust that safety. Separate the mood-setting layer from the critical gameplay signal. Then test the scene both during quiet exploration and during the event that changes its state. Art and audio can create a deliberate contrast without obscuring what happened.

#### [[Game Design/Frameworks & Models/Emotioneering Model/Crafting and Navigating Player Expectations\|Player Expectations]]:

Identify the expectation before subverting it. The player must understand enough of the pattern for a deviation to carry meaning. Check interpretation across cultures and levels of genre familiarity.

#### **World-building and Atmosphere:**

World-building and environmental storytelling can imply what happened before the player arrived. A neglected room beside a carefully maintained one can communicate grief or duty without an exposition dump.

A workshop with unfinished repairs, labelled tools and a recently emptied workbench can imply that its owner left in a hurry. Place the evidence where the player has time and reason to inspect it. If understanding the owner's absence is required for a later decision, provide more than one opportunity to encounter the relevant information. Optional details can enrich the interpretation without becoming mandatory reading.

#### **[[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|Emotional Pacing]]:**

Decide when the game asks for attention, action or reflection. A tense encounter immediately followed by another may work for a chase, but obscure an important revelation. Timing depends on the intent.

#### **Player Agency and Theme:**

Give players choices that express the theme. A rescue that costs time or resources can create a conflict between safety and responsibility. If the choice has no effect, frame it as expression rather than promising a branching outcome.

In a rescue game about obligations to others, carrying a survivor may prevent the player from using a favored weapon. The situation expresses responsibility through a practical cost. If the design instead automatically removes the weapon in a cutscene, the same theme may be communicated narratively, but the player does not make that decision. Determine which part of the experience the player should own before creating the sequence.

#### **Iterative Theme Evaluation:**

Test whether people understand the theme in the playable sequence, not only in the script. Ask them what they think the scene is about before explaining the intended meaning.

For a story about responsibility, compare how the theme appears in optional resource decisions, required objectives and consequences. If the game's most profitable strategy repeatedly rewards abandoning people, that may complicate the theme in an intentional way or contradict it unintentionally. Ask players what they thought the game valued and which interactions led them to that conclusion. The answer can guide a mechanical revision as much as a narrative one.

#### **Cross-functional Collaboration:**

Design describes the desired behavior and experience. Narrative, art, audio and engineering contribute their own solutions. Agree on the problem before prescribing each department's implementation.

### 1.5 Quantifiable Emotional Metrics:

A metric measures something specific. Emotion is not directly observable through a playtime counter or facial expression alone. Distinguish ratings players give you, observations, and behavioral indicators.

#### [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Define Success Metrics]]:

Define a question and the evidence that could answer it. For example, after a companion's departure, ask players to describe what the relationship meant. A rating of concern can supplement the answer, but cannot establish an exact intensity of feeling.

#### **Feedback Mechanisms:**

Feedback about fictional character moods can be a useful mechanic. Don't confuse a character mood meter with a measurement of a real player's emotional state. Invite optional self-report after a relevant moment and review consent if collecting sensitive information.

A companion might stop offering advice after the player repeatedly ignores them. Show enough behavioral context to make their response understandable without informing the player what they should feel about it. If the character simply stops speaking, players could interpret the silence as a dialogue bug. Use a relevant interaction, change in behavior or alternate response that gives the fictional relationship a readable consequence.

#### **Iterative Evaluation:**

Repeat a comparable test after a targeted change. Combine open-ended responses and structured ratings with observed choices. Strong results in one encounter don't prove the whole game has the intended tone.

#### **Adaptability:**

Change an objective when the original experience no longer serves the game or the audience. Document the reason so the team isn't tuning toward an obsolete target.

#### **Integration with Gameplay Analytics:**

Telemetry can tell us which routes people chose, when they paused or where they stopped. It cannot tell us why without other evidence. Pair relevant event logs with interviews or observation, and collect only what is needed.

A player spends several minutes beside an injured NPC before moving on. A telemetry event can establish that the character remained nearby, but it cannot establish concern. The player might have been checking inventory, waiting for an ally or away from the controller. Combine the event with the observed context and a neutral interview question. Avoid tagging a behavior in telemetry as a particular emotion when it only measures an action.

#### [[Game Design/Frameworks & Models/Emotioneering Model/Post-Launch Assessment\|Post-Launch Assessment]]:

Review feedback, support tickets and opt-in surveys alongside behavior. Reviews are self-selected and may emphasize unusually strong reactions. Don't infer retention caused by emotion just because the two appear together.

#### **Benchmarking Against Objectives:**

Compare observations against a documented target and baseline. A stronger concern rating might support a change in the companion sequence, but a lower completion rate might reveal an unintended obstacle.

If a revised encounter increases the proportion of testers who understand a companion's risk but does not change their self-reported concern, the two results should remain distinct. The improved explanation might establish a necessary condition for the emotional experience without guaranteeing it. Decide whether another test needs to address the relationship, the stakes or the presentation. Record the baseline alongside the revised result instead of selecting whichever measure looks more favorable.

#### **Continuous Improvement:**

Review the most informative evidence with the people responsible for the feature. Record which design change you plan to make and which test will tell you whether it helped.

### 1.6 Consistent Player Experience:

Consistency means that the player can understand how the experiences fit together. A sudden shift can be appropriate if the context supports it. Examine whether an apparent inconsistency comes from the story, timing, controls or feedback.

Consistency doesn't mean presenting the same emotion everywhere. If a companion normally waits while the player collects supplies but abruptly abandons them in a later encounter, that difference can be meaningful if the situation explains it. If it occurs only because the companion's behavior changes between level scripts, the player may interpret it as a bug. Agree on the baseline behavior before designing the exception. See [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic]].

### 1.7 Emotionally Resonant Moments:

A major reveal needs setup. Give the player something to understand, care about or anticipate before the payoff. Consider whether they can miss the setup, repeat the scene after failure or arrive with a different relationship history.

Give the player an opportunity to understand why the moment matters before adding spectacle. For example, a bridge collapsing is an obstacle. A bridge collapsing after the player helped a group cross it may be a loss of a shared achievement, or a reason to protect the next route. Which interpretation is plausible depends on the actions and relationships you established earlier. [[Game Design/Frameworks & Models/Emotioneering Model/Sustaining Emotional Peaks\|Sustaining Emotional Peaks]] covers how to build and resolve these moments.

### 1.8 Emotional Archetypes:

Familiar story patterns such as rivalry, loss and reconciliation can provide useful starting points. Their meaning varies across people and contexts. Avoid assuming a character's demographic identity tells you how someone will react.

Rivalry can be playful, threatening or a source of admiration depending on the relationship that precedes it. A challenger who respects fair victories sets up a different experience from one who sabotages the player. Decide which actions establish the relationship and which later events can change its meaning. Treat the archetype as a starting point for design, not a prediction of the player's emotions.

### 1.9 Iterative Refinement:

Adjust the experience based on actual observations, rather than changing it to match every preference. Compare an alternate version to the original when feasible.

### 1.10 Documentation and Communication:

Record the intended beat, player action, system state, information the player receives, possible variants and the test question. A small diagram or a playable reference can communicate this better than a list of adjectives.

A useful emotional brief describes the situation, the action the player owns, the consequence, the cues and the evidence you want to collect. Give each discipline requirements that it can implement without prescribing a subjective reaction. For a rescue, audio might communicate the last threat ending, while level design provides room to reassess and gameplay confirms the survivor's arrival. Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design#Turn an emotional objective into a production brief\|the production brief]] as a starting point.

## 2. **Understand Your Audience:**

An audience profile helps you decide what to test. It cannot predict every person's motivations.

### **2.1 Player Persona:**

A persona is a research-informed fictional profile used to communicate common needs or behaviors. It should remain provisional and should not replace research with actual players.

#### **Research and Data Gathering:**

Recruit relevant participants, ask about play context, experience, habits, interests and access needs. Gather demographic information only where relevant and appropriate. Don't infer preferences from demographics alone.

Recruitment for a stealth game could include players familiar with stealth systems and people who are comfortable with action games but new to stealth. Observe both groups using the same readable starting situation without requiring identical skill. Differences may indicate where genre conventions need explanation. Record access needs and experience relevant to the task, without inventing a demographic persona from a handful of anecdotes.

#### **Interviews and Surveys:**

Ask for examples of actual experiences: What did you do? What did you expect? What made you stop? Avoid asking leading questions such as 'Wasn't that scene sad?'

After a scene where a friend leaves the group, begin with an open question about what stood out. Ask what the player expected before the departure and what they think has changed afterward. If you also use an emotion rating, record the exact question and scale. A prompted rating and an unprompted explanation provide different kinds of evidence. Neither needs to be treated as the single correct response.

#### [[Game Design/Frameworks & Models/Emotioneering Model/Creating Detailed Personas\|Creating Detailed Personas]]:

Group recurring patterns and record which observations support them. Give personas a recognizable context and separate fictional details from evidence. Include conflicting cases rather than forcing all players into one profile.

#### **Empathy Mapping:**

An empathy map organizes what a player says, does, thinks and may feel. The last two categories often require inference, so label them as such. Use it to find questions for research rather than to assign emotions to people.

##### **Components of Empathy Mapping:**

| Component | What to record | Example for a fictional stealth-game learner |
|---|---|---|
| Persona identification | Relevant experience and context | New to stealth games, plays short sessions |
| Goals and motivations | What the player is trying to accomplish | Reach the exit without being spotted |
| Pain points and challenges | A specific observed obstacle | Cannot tell whether an enemy heard the footstep |
| Emotional responses | Reported or hypothesized feelings | Says the warning was confusing, possible frustration |
| Touchpoints and interactions | Where the response occurred | First patrol, after using a door |
| Contextual factors | Setting, access or session constraints | Playing with sound muted |
| Empathy statements | A provisional player-centered need | I need to know whether I have been detected |
| Player experience journey | The sequence, including alternate routes | Enter, observe, move, miss warning, get caught |
| Iteration and refinement | Evidence to gather next | Test a visual signal alongside the audio cue |

The example is invented for teaching. In a real study, separate direct quotations from interpretation and do not record private details unnecessarily.

##### **Benefits of Empathy Mapping:**

The map makes a problem visible to people who weren't at the playtest. It links a specific action to the surrounding context, exposes assumptions and helps the team decide what to investigate. It doesn't measure emotional experience on its own.

#### **Behavioral Patterns:**

Look for patterns in approaches, session length, choices and quitting points. Consider alternative explanations for the same behavior, such as interruption, accessibility or prior experience.

If players repeatedly avoid a particular room, compare whether they recognized its purpose, expected a threat or found an alternate route more useful. A pattern can be helpful even when the underlying reason is still uncertain. Create a test with an altered cue while preserving room contents and access cost. If avoidance persists, the cause may be less about the information presented than the action the room requires.

#### **Prioritize Emotional Factors:**

Ask which experience players came for and which they found. A player may want sustained tension in one session and a relaxed social experience in another.

#### **Integration with Game Design:**

Convert useful observations into design questions and prototype work rather than adding a persona document to every task.

##### **Cross-Functional Collaboration:**

Invite design, narrative, UX, art, audio and engineering to examine the same evidence. Agree on the desired change without dictating each discipline's solution.

##### **Early Involvement in Design Process:**

Use the map early to identify which core interaction needs testing. Validate major assumptions before building expensive scenes.

##### **Align with Design Goals:**

Compare a stated player need with the game's actual goal. A difficult survival game may intentionally deny safety, but it should still let players understand the risk.

##### **Iterative Refinement:**

Version the map as evidence changes. Note who was represented in each test, and which questions remain open.

##### **Influence Narrative and Characters:**

If players don't understand why an NPC acts a certain way, test a short interaction that makes their goal apparent. Don't assume a longer backstory solves the issue.

##### **Inform Gameplay Mechanics:**

Use the stealth example to test a clearer detection-state signal. Compare failure explanations and behavior before changing enemy difficulty.

##### **Visual and Audio Design:**

Ask art and audio to explore ways to signal detection while maintaining the tone. Provide a non-audio equivalent for an essential sound cue.

##### **Player-Driven Design:**

Let the player choose how to approach a situation where appropriate. Record how much the outcome changes and which choices express a role rather than branch the story.

##### **Regular Playtesting:**

Include representative players and ask them to describe what happened in their own words. Record when and why they changed their approach.

##### **Adaptability to Player Feedback:**

Respond to the problem behind a suggestion. A request to remove patrols might be about unpredictability rather than the presence of enemies.

A player who asks for a companion to stop talking may dislike the frequency of repeated instructions rather than the character. Check when the dialogue occurs and whether the player has already learned the relevant information. Compare a version with fewer repeated lines while keeping the character's important interactions intact. This addresses the feedback without prematurely removing the relationship the design is trying to establish.

##### **Consistent Emotional Tone:**

Check whether changes in tone are intentional and supported by the situation. Contrast is useful, but repeated unplanned interruptions can obscure a beat.

##### **Communication and Documentation:**

Keep the map, observations, test build and resulting design decision accessible to the team. Mark evidence separately from hypotheses.

##### **Educate Team Members:**

Walk the team through one example and explain how an observed obstacle becomes a test question. Don't require every discipline to adopt the same research terminology.

#### **Iterative Refinement:**

Revisit personas when testing reveals new behavior or a neglected audience. A new preference doesn't necessarily mean you need a new persona.

#### **Cross-functional Collaboration:**

Share the profile with relevant disciplines and ask what assumptions it makes about their work. Let research and UX specialists help interpret the evidence.

#### **Documentation and Accessibility:**

Use a shared, accessible location and a named owner for the profiles. Archive older versions so you can understand what changed.

### 2.2 [[Game Design/Frameworks & Models/Emotioneering Model/Exploring and Identifying Player Motivations and Goals\|Player Motivations and Goals]]:

Players may seek competition, discovery, social connection, mastery, escape or story. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] and [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] offer different ways to discuss those motivations. Do not treat either as a complete classification of individuals.

### **2.3 Gaming Habits and Preferences:**

Check platforms, session lengths, familiarity and genre habits. A game that relies on long uninterrupted scenes may not fit a player who can only play in short sessions.

### **2.4 Social Dynamics:**

Understand whether people play alone, with friends or with strangers. A cooperative mechanic can create different experiences in a trusted group and in a public match.

A shared rescue mechanic may invite trust when one friend carries another across a dangerous crossing. In an unfamiliar public group, the same reliance can become a source of anxiety if the other person can intentionally drop them. Give people appropriate control over participation and ways to recover from unwanted behavior. Test both familiar and unfamiliar groups before interpreting cooperation as evidence of attachment.

### **2.5 Accessibility Considerations:**

Recruit for accessibility needs and varied experience levels. Consider input, reading, hearing, vision and cognitive demands. Don't assume difficulty is the same as inaccessibility.

### **2.6 Cultural and Demographic Factors:**

Test culturally specific cues and representations with people who know the context. Avoid treating broad demographic categories as predictors of emotion.

### **2.7 Player Feedback and Reviews:**

Look at recurring feedback in relevant games and compare it with your own tests. Online reviews don't necessarily represent the intended audience or the reasons other players stopped.

Players may describe the same ending as sad, frustrating or satisfying for different reasons. Group reports according to the actual events and choices that preceded them, not just the emotional label. Someone who missed a required clue may have experienced an apparently arbitrary outcome. A person who understood the consequence and chose it knowingly may have a very different account of the same scene.

### **2.8 Market Trends and Competitor Analysis:**

Study competing games for solutions to comparable problems. Popularity does not establish which design decision worked, or whether it fits your project.

### **2.9 Technology Adoption:**

Check the devices and controls your audience actually has. Novel hardware may enable new interactions but narrow access and increase support costs.

### **2.10 Emotional Resonance:**

Ask players which moments they remember and why. An understated interaction may matter more than an expensive cinematic. Observe differences between audiences.

### **2.11 Community Engagement:**

Study how players communicate, share strategies and find groups. Don't assume a visible community speaks for everyone, and include safety and moderation in social feature planning.

Observe how a game's social structure gives players reasons to return or help each other. A shared build project can produce pride and belonging, but it can also make players feel responsible for work they didn't agree to do. Review participation rules and recovery options with community specialists. Include feedback from people who avoid the group activity rather than relying entirely on its most enthusiastic members.

### 2.12 [[Game Design/Frameworks & Models/Emotioneering Model/Understanding Player Archetypes for Tailored Gaming Experiences\|Player Archetypes]]:

Archetypes describe useful recurring behaviors, not immutable player types. A person can seek different experiences across games or even across sessions.

## 3. **Narrative Design:**

Story gives context to decisions and consequences. Narrative and gameplay can support each other without every outcome being authored as a separate cutscene.

### **Story Arc:**

Map the main beats and the range of player routes through them. A quiet moment can give a major revelation space to register. Test the sequence in play, not solely as a screenplay.

A story arc can require an outcome without requiring one route through it. In an investigation, the player needs to understand that a witness has withheld information. They might reach that conclusion through a document, a contradiction in dialogue or another witness. Define the minimum facts needed at the next beat and what can remain optional. This lets narrative and level design decide how to stage discoveries without quietly making every clue mandatory.

### **Character Development:**

Define what a character wants, what they fear, what they do under pressure and how that changes. An NPC can reveal more through a contradictory action than through an explanation of their entire history.

A character's change is strongest when there is a believable difference in how they respond to an equivalent situation. A cautious companion refuses to enter danger early on. Later they volunteer to scout after the player has demonstrated that retreat is possible. The two behaviors can use the same AI capabilities, with different conditions. Record which prior events support the change and what happens if the player hasn't experienced them.

### [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Player Agency]]:

Give choices a consequence where the experience calls for it. A moral dilemma works best when the alternatives are understood enough to matter. Multiple endings are one option, not a requirement. See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] for the cost and structure of branching.

## 4. **Gameplay Mechanics:**

Rules can create an emotional situation even when there is no spoken dialogue.

### **Emotion-Driven Gameplay:**

For fear, try a threat that forces the player to choose when to move. For pride, consider a skill that can be learned and expressed. Test how the mechanics actually change behavior rather than assigning a feeling to each verb.

Compare two rules for a medical kit. In one version, spending it is required to advance. In the other, helping a rival consumes the same kit the player might need later. The second version gives the player an opportunity to weigh another person's needs against their own. It can produce concern, resentment or no emotional investment at all. Test whether players recognize the rival and the cost before adjusting the outcome. [[Game Design/Frameworks & Models/Emotioneering Model/Integration with Gameplay - Enhancing Emotional Engagement\|Integration with Gameplay]] examines how rules support such situations.

### **Player Choices:**

A meaningful choice should affect something players value, whether that is resources, relationships, risk or expression. Check that the consequences are readable and proportionate.

When a player can abandon or help a survivor, clarity about the possible consequences matters more than showing an exact moral value for each option. They need to understand the likely danger and their possible responses. They don't necessarily need a prediction of every later story event. This distinction lets you preserve uncertainty without making the choice arbitrary.

### **Interactive Emotional Feedback:**

Let the world and characters respond to what happened. A companion's change in behavior can communicate a relationship shift. Make the feedback understandable without telling the real player how they must feel.

The survivor might later open a route for the player, showing that help had a lasting consequence. Compare that with a message awarding ten relationship points. Both can communicate a changed state, but they invite different interpretations. Test whether players recognize the connection without asking leading questions. If they don't, revisit the timing or the way the world responds.

## 5. **Aesthetics and Atmosphere:**

Presentation shapes what players notice and how they interpret a situation. It also carries gameplay information.

### **Visual Design:**

Work with art to use lighting, composition, scale, movement and color to establish a mood. Preserve visibility of important interactions. Color preferences and associations vary.

In a shelter that has been abandoned, the useful visual question might be which activity stopped unexpectedly. A meal left untouched can suggest interruption, while an empty storage shelf could imply scarcity. Leave room for interpretation unless a particular fact is required for a gameplay decision. The lighting may establish atmosphere, but critical objects still need to be readable in the player's actual camera view.

### **Audio Design:**

Work with audio to decide what the player needs to hear, what the sound implies and when silence is useful. Offer alternative signals for important information. A louder score isn't a guarantee of greater emotion.

A station's warning alarm might stop once power is restored, but silence can also be interpreted as a failed sound effect. Establish the alarm's relationship to the state earlier and communicate the change through an appropriate second channel. Work with audio to decide what the player should notice and how the cue competes with speech or threats. See [[Game Design/Frameworks & Models/Emotioneering Model/Visual and Audio Representation in Emotional Design\|Visual and Audio Representation in Emotional Design]].

### **Environmental Storytelling:**

Use objects, damage, placement and traces of prior activity to tell a story the player can discover. Make sure important clues can be found and interpreted within the intended route.

A workshop can tell the story of a rushed escape through abandoned tools and a route blocked from the inside. If the player must know which exit was used, ensure the required clue lies along an available route and can be inspected. Optional details can reward curiosity without making progress dependent on noticing every prop. [[Game Design/Level and Encounter Design/Environmental Storytelling\|Environmental Storytelling]] covers how to make the environment a source of discoverable information.

## 6. **Player Feedback and Rewards:**

Feedback communicates what changed. Rewards give a reason to value an outcome. Neither should be treated as a direct readout of the player's emotions.

### **Feedback Systems:**

Show the result of an action promptly enough for the player to associate it with what they did. [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] explains the relationship between action, outcome and feedback.

### **Reward Structure:**

Choose rewards that support the intended experience. A relationship scene may be more appropriate than experience points after a rescue. Avoid rewarding behavior that contradicts the theme.

Imagine a rescue that awards extra currency for finishing quickly. Players may learn to leave a slow companion behind if that saves time, even when the story emphasizes mutual care. Compare a completion condition that requires both characters to reach safety with one that measures the player's speed alone. Test which actions people prioritize. Don't remove a reward simply because it's numerical. Review the behavior it makes worthwhile.

### **Dynamic Feedback:**

Feedback can respond to game state, player choices and accessibility settings. Do not claim to detect a real player's emotional state from behavior alone.

A character can respond to the player taking a dangerous shortcut by commenting on the chosen route. Use the actual gameplay state to select the line rather than claiming the player felt scared. Provide an alternative line when the same route is revisited under different circumstances. Work with narrative and audio to determine which responses can be interrupted, repeated or omitted without losing important context.

## 7. **User Experience (UX):**

UX encompasses how players understand, control and navigate the experience.

### **Uninterrupted Immersion:**

Reduce friction that doesn't serve the design. A tense inventory decision may be intended, while a confusing menu layout is not. [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] provides more ways to examine information problems.

A repair interface may be a deliberate point of vulnerability when the player needs to decide whether it's safe to stop. A menu that hides the threat without warning creates a different problem. Decide which information should remain available while the repair is in progress, and give the player a deliberate way to cancel. Review the interaction in its gameplay context, not only in a UI mockup.

### **Accessibility:**

Support access to the intended experience through alternative inputs, captions, readable text and configurable effects. Test these options instead of assuming emotional intensity requires a particular sensory effect.

If a player is supposed to realize that a previously safe room is now occupied, footsteps alone may not convey that fact to everyone. A visible disturbance or caption can communicate the meaningful information without revealing the occupant's exact location. Test whether the alternatives preserve the intended uncertainty and available responses, rather than trying to make every presentation identical. See [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design\|Game UX, UI and Accessibility Design]].

### **Adaptive Design:**

Adjust challenge or support based on relevant performance if it serves the game. Provide clear options for players to control adaptations. Don't assume the system knows their emotional needs.

In a suspense sequence, a player may spend longer inspecting a room because they're curious, because they missed a clue or because they are concerned about the threat. Automatically increasing enemy pressure whenever they stop might undermine all three. Use observable conditions that relate to the intended challenge, such as repeated failed interactions, and offer support without claiming to know the player's emotional state.

## 8. **Testing and Iteration:**

The goal is to learn what actually happened in play and why.

### **Player Testing:**

Observe players without explaining the intended emotional outcome beforehand. Ask neutral questions afterward. Record the sequence and conditions so that the finding can be reproduced.

Suppose a player rushes a planned farewell scene. They may feel uncomfortable, may not care about the character, or may believe a timer is still running. Observe the preceding activity and ask what they thought was happening when they left. If the timer was their concern, increasing the scene's emotional intensity won't solve the misleading state. Keep the observed action separate from the interpretation.

### **Iterative Design:**

Compare one targeted change against the earlier build. If a scene is confusing, first investigate the missing information rather than amplifying its drama.

Start with a version where the survivor introduces themselves immediately before the rescue. In the next version, let the player and survivor solve a small shared problem earlier. Keep the rescue conditions unchanged. Compare whether the relationship is recognized and whether that changes what the player considers when choosing a route. This helps investigate the setup without confusing it with difficulty tuning.

### **Quantitative Metrics:**

Use structured self-report where appropriate and combine it with observations. A completion count, replay or session length can support an interpretation, but cannot establish a specific emotion.

If six people in a test say a reunion surprised them, record what they mean by surprise and what happened in their playthroughs. A count can organize observations, but it doesn't tell us whether that surprise was welcome. Small formative samples help identify problems to investigate. They aren't a reliable estimate of how every future player will react. [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] provides a more detailed evidence workflow.

## 9. **Community and Social Elements:**

Other people can become part of the experience. That adds benefits, unpredictability and responsibility.

### **Shared Experiences:**

Provide opportunities for cooperation, shared discovery or friendly competition if they fit the game. Avoid assuming everyone wants to share publicly.

### **Community Building:**

Give people ways to form groups, communicate and manage unwanted interaction. Community and moderation teams help establish reporting, safety and escalation.

A cooperative camp may give players a place to rest, discuss plans or share supplies. Make contributing and leaving understandable, especially when players can affect someone else's resources. If the social system rewards constant attendance, a player who wants time away may feel obligated rather than connected. Decide what participation should mean and which controls support voluntary interaction.

### **Emotional Events:**

A shared event can create anticipation or collective accomplishment. Consider time zones, accessibility, opt-out and whether someone who misses the event is disadvantaged.

### **Continuous Engagement:**

Give people reasons to return because the experience is worthwhile, not because they fear losing progress. Monitor whether social systems are rewarding exclusion or harmful behavior.

## 10. **Post-Launch Support:**

A change after launch can affect an established relationship between players and the game. Keep track of what players have learned to expect.

### **Emotional Updates:**

New content can change a character, tone or relationship. Check how the update fits earlier choices and what a returning player needs to understand.

### **Responsive Development:**

Triage reports, distinguish bugs from design disagreements and identify the test that will inform a response. Don't turn the loudest feedback into a rule change without examining its effect on others.

### **Community Involvement:**

Invite useful feedback without promising to implement every request. Explain changes and limitations through the appropriate community channels.

When a story update changes the outcome of a popular character's relationship, gather reports about which earlier events players remember and how they interpreted the change. Don't assume that a negative reaction is necessarily a failure, or that a positive one justifies every narrative choice. Separate communication issues, unintended state problems and legitimate differences in interpretation before deciding whether to revise the experience.

### **Long-Term Emotional Engagement:**

Provide meaningful reasons to revisit the experience where appropriate. Some games are complete after one playthrough. Long-term retention isn't the only measure of a successful emotional experience.

## 11. Important Notes

Treat this as a set of design questions rather than a required checklist for every genre or project.

### Flexibility:

Adapt the method to the intended experience. A word puzzle may only need a few specific emotional targets, while a narrative RPG may need a detailed relationship map.

### Collaboration:

Design and narrative establish intent with the creative lead. Art, audio, UX, engineering, research and accessibility specialists contribute their expertise. Bring in qualified subject experts when dealing with sensitive material.

## Implementing Emotioneering:

Use this checklist selectively. Begin with the emotional opportunity being designed, identify the player action or situation that supports it, then select the relevant checks. The checklist is not an emotional measurement instrument. Record observed behavior, player reports and unresolved questions separately.

### Identify Core Emotions:

- [ ] Name the intended feeling for each important beat.
- [ ] Describe related or conflicting feelings that might arise.

### Emotional Journey Mapping:

- [ ] Sketch the emotional changes across the sequence.
- [ ] Include alternate player routes and timing.
- [ ] Include quiet, intense and transitional moments.
- [ ] Check the map against playtest observations.

### Player Empathy and Connection:

- [ ] Give characters or situations a reason to matter.
- [ ] Identify where the player can act on that relationship.
- [ ] Establish relevant character history.
- [ ] Test how choices affect understanding and attachment.

### Alignment with Theme and Genre:

- [ ] Describe how the theme appears in rules and story.
- [ ] Identify relevant genre expectations.
- [ ] Check environmental cues and tone.
- [ ] Test intentional deviations from expectations.

### Quantifiable Emotional Metrics:

A count of choices, retries or session minutes measures behavior, not emotion. A self-report scale measures a participant's response to a question under particular conditions. Do not combine unlike measures into a single emotional success score without a justified method.

- [ ] Define an observable question and evaluation method.
- [ ] Collect appropriate player self-report.
- [ ] Use telemetry only as behavioral evidence.
- [ ] Compare player responses with the stated target.

### Consistent Player Experience:

- [ ] Plan transitions, including intentional contrast.
- [ ] Check the relationship between rules and presentation.
- [ ] Test the pacing of a playable sequence.
- [ ] Investigate inconsistencies before changing them.

### Emotionally Resonant Moments:

- [ ] Identify the moments that need setup and payoff.
- [ ] Check the buildup and opportunities for reflection.
- [ ] Make relevant foreshadowing discoverable.
- [ ] Test what players actually remember.

### Emotional Archetypes:

- [ ] Identify relevant story patterns.
- [ ] Consult people familiar with cultural context.
- [ ] Avoid claims of universal emotional response.
- [ ] Research what different players interpret.

### Player Persona:

- [ ] Use the provisional profiles established under Understand Your Audience to choose recruitment and test questions.
- [ ] Revise their assumptions when representative observations contradict them.

### Story Arc:

- [ ] Map story beats to likely player actions.
- [ ] Include highs, lows and alternate routes.
- [ ] Check character arcs against what players do.
- [ ] Revise based on observed understanding.

### Character Development:

- [ ] Define character goals, fears and relationships.
- [ ] Design changes in behavior over time.
- [ ] Connect important actions to the relationship.
- [ ] Use conflict only where it serves the experience.

### Player Agency:

- [ ] Identify where the player can influence events.
- [ ] Make meaningful consequences understandable.
- [ ] Scope branching and expressive choices appropriately.
- [ ] Test alternate paths.

### Emotion-Driven Gameplay:

- [ ] Find a rule that supports the desired experience.
- [ ] Prototype the interaction.
- [ ] Observe its effect on behavior.
- [ ] Revise based on evidence.

### Player Choices:

- [ ] Check what the player can express through the choice, including when the ending remains fixed.
- [ ] Test whether the consequence is attributed to the player's decision. Apply the Player Agency checks above to available influence and alternative paths.

### Visual Design:

- [ ] Specify the required information and intended atmosphere; compare interpretation in context. Use [[Game Design/Game Design Production and Collaboration/Designing with Visual Effects|visual effects collaboration]] for the presentation contract.

### Audio Design:

- [ ] Specify the intended emotional contribution and essential cue meaning. Use [[Game Design/Game Design Production and Collaboration/Designing with Game Audio|audio collaboration]] for timing, competing signals and sound-off verification.

### Feedback Systems:

- [ ] Communicate the consequence of the action.
- [ ] Test player understanding.
- [ ] Tune timing and presentation.
- [ ] Investigate unexpected reactions.

### Reward Structure:

- [ ] Tie rewards to the relevant experience.
- [ ] Test the behavior they encourage.
- [ ] Check for unwanted incentives.
- [ ] Review whether rewards support the theme.

### Uninterrupted Immersion:

- [ ] Check whether rules, story and presentation support the intended experience.
- [ ] Investigate interruptions and avoidable friction.
- [ ] Test changes rather than assuming all friction is bad.
- [ ] Coordinate with implementation owners.

### Accessibility:

- [ ] Identify access needs and barriers.
- [ ] Test with representative participants.
- [ ] Review input, presentation and cognitive demands.
- [ ] Consult accessibility specialists.

### Player Testing:

- [ ] Observe representative players.
- [ ] Ask neutral questions.
- [ ] Compare self-report with observations.
- [ ] Record the next hypothesis and test.

### Iterative Design:

- [ ] Choose one change worth testing.
- [ ] Revisit the emotional objective as evidence changes.
- [ ] Record assumptions and trade-offs.
- [ ] Coordinate changes with relevant disciplines.

### Shared Experiences:

- [ ] Provide optional opportunities for shared experiences.
- [ ] Consider privacy and sharing controls.
- [ ] Test group experiences and timing.
- [ ] Review reports of unwanted interaction.

### Community Building:

- [ ] Provide useful, safe social tools.
- [ ] Plan moderation and reporting.
- [ ] Listen to players who do not participate publicly.
- [ ] Respond to harassment and exclusion.

### Emotional Updates:

- [ ] Check new content against existing story and tone.
- [ ] Test returning and new player routes.
- [ ] Gather appropriate community feedback.
- [ ] Review outcomes after release.

### Responsive Development:

- [ ] Triage and investigate player feedback.
- [ ] Review the evidence before changing a rule.
- [ ] Coordinate with community and support teams.
- [ ] Explain decisions where appropriate.

### **Flexibility:**

- [ ] Adapt the questions to the type of game.
- [ ] Reassess assumptions when context changes.
- [ ] Avoid treating trends as a design requirement.
- [ ] Record trade-offs across disciplines.

### **Collaboration:**

- [ ] Involve the right specialists for the problem.
- [ ] Agree on the intended experience.
- [ ] Share evidence and decision ownership.
- [ ] Consult qualified experts on sensitive material.

## Floodline Rescue: give the player a reason to care

The [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue prototype]] asks the player to move a survivor to refuge under a deadline. The lift is quick and consumes a battery. The bridge is slower and preserves the battery.

The rules can support urgency, but they don't establish a relationship. If this survivor is introduced at the junction with a label that says Rescue Target, the player may feel little beyond the challenge of finishing on time.

Consider two versions that leave the route mechanics unchanged.

| Moment | Functional version | Relationship-driven version |
|---|---|---|
| Before the junction | The survivor joins the player. | The survivor has previously helped the player through a small obstacle. |
| At the junction | A waypoint indicates the refuge. | The survivor recognizes the route and shows concern about the incoming water. |
| At safety | A completion message appears. | The survivor checks on the player and responds to the outcome. |

The second version offers the player a reason to interpret the rescue as an act of care or reciprocity. It doesn't guarantee that they will. Avoid treating gratitude as a purchase or telling a player how they're supposed to feel.

If you test the relationship intervention, keep essential route information equivalent between versions. Otherwise, different success rates may come from better instructions rather than a stronger connection. Observe whether the survivor's identity influences how players describe the experience, not just whether more players complete it.

This is a Crafting Play application inspired by Freeman's character and emotional design work, not a named technique from his book. [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11]] can help identify candidate motivations, and [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|emotional bonds]] examines the relationship itself. Try applying the approach in [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|the quest design practice exercise]].

## Map the opportunity for an emotional response

```mermaid
flowchart TD
    A[Build relationship] --> B[Present choice]
    B --> C[Allow judgment]
    C --> D[Show consequence]
    D --> E[Allow reflection]
```

The diagram describes authored opportunities, not a sequence of emotions every player will experience. For the Floodline Rescue example, the survivor's earlier behavior establishes context for the decision to spend the battery.

| Moment | Designer's question |
|---|---|
| Before the choice | Does the player have a reason to care? |
| During the choice | Is there enough time and information to weigh the options? |
| After the choice | Can the player recognize what their decision changed? |

If the player never understood the survivor was in danger, increasing the intensity of the music won't repair the missing information. First test the player's understanding, then investigate how presentation and consequences affect their response.

## Exercise: compare an emotional opportunity without changing the outcome

Two versions of a fictional rescue have identical routes, time limits, resource costs and rewards. In version A, the player encounters the survivor only when the rescue begins. In version B, the survivor has previously helped the player escape a hazard. The rescue's mechanical outcome doesn't change.

| Observation | Why record it |
|---|---|
| Player's explanation of the survivor's role | Checks whether the previous interaction was understood |
| Time spent considering the rescue options | Identifies a behavior to investigate |
| Route selected | Records the actual decision |
| Reason given for the route | Helps distinguish efficiency, care and other explanations |
| What the player remembers afterward | Identifies which details stood out |

Don't infer an emotional response from the length of the decision alone. A long pause can reflect uncertainty about the controls. Compare the observed behavior with the player's explanations and whether they understood both options.

> [!example]- Interpret an unexpected result
> If players in both versions choose the quickest route, their behavior is identical at that decision point. They may still describe very different reasons for doing so. If version B produces a clearer sense of obligation but no route difference, that is useful evidence about the relationship, not a failure to alter the route.

A follow-up test might examine whether the relationship changes the player's decision when helping carries a known cost. Preserve the possibility that some players value efficiency and others value the relationship. You are investigating whether the design gives them a meaningful emotional opportunity, not requiring a particular response.

## Apply this lens to a production problem

Connect emotional objectives and character relationships to the actions and consequences available in a playable quest. Try [[Game Design/Narrative and Quest Design/Narrative and Quest Design#Keep the meaning of a choice when story paths meet\|Keep the meaning of a choice when story paths meet]] for a practical example. Test the result rather than assuming the model predicts it.

## Further Reading

- Freeman, David E. (2003, copyright 2004). [*Creating Emotion in Games: The Craft and Art of Emotioneering*](https://www.peachpit.com/store/creating-emotion-in-games-the-craft-and-art-of-emotioneering-9781592730070). New Riders. See Chapter 2.15 for emotional complexity, and consult the full book for Freeman's other named techniques and examples involving character depth and role identification.
- Dillon, Roberto (2010). [*On the Way to Fun: An Emotion-Based Approach to Successful Game Design*](https://www.routledge.com/On-the-Way-to-Fun-An-Emotion-Based-Approach-to-Successful-Game-Design/Dillon/p/book/9781138427891). A K Peters (publisher and purchase information). A different framework for analyzing emotions and motivations in games.
- Fullerton, Tracy (2024). [*Game Design Workshop: A Playcentric Approach to Creating Innovative Games*](https://www.routledge.com/Game-Design-Workshop/Fullerton/p/book/9781032607016). 5th edition. CRC Press (publisher and purchase information). A practical approach to player experience goals, prototyping and testing.
