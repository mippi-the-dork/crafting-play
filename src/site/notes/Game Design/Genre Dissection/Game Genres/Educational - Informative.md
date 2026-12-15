---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/educational-informative/","dg-note-properties":{}}
---

# Educational - Informative

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Educational games are designed with a learning objective, rather than simply containing facts or depicting a believable world. Players can learn from entertainment games too, but an educational claim needs evidence beyond successful play. [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|Teaching puzzle mechanics]] provides a small example of testing transfer to a new problem, rather than just repeating a demonstrated answer.

Start with the skill or knowledge the learner should gain. Define what they should be able to do afterward and how play lets them practice it. A quiz attached to an otherwise unrelated game may reward recall without helping learners understand the underlying idea. Connect feedback to the reason an answer works. The [[Game Design/Frameworks & Models/GEB Model/GEB Model\|GEB Model]] evaluates gameplay and educational content separately, then examines their relationship. Use it to identify gaps, alongside a direct test of learning.

### Prototype learning, not just completion

| Design question | What to check |
|---|---|
| Objective | Can you describe what the learner should know or do? |
| Practice | Does the core action exercise that skill? |
| Feedback | Does it explain an error without simply revealing an answer? |
| Transfer | Can the learner apply the idea to a different problem? |
| Accessibility | Can learners with different needs participate? |

Test with the intended age group and a subject expert. Compare starting knowledge, performance during play and an appropriate follow-up task. Time played, score and enjoyment do not establish learning by themselves. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]]. Mimi Ito's *Engineering Play* (2009) provides historical context for educational games and their place in everyday life.

**Games and related examples to study**

**Where in the World Is Carmen Sandiego? (1985)**: Geographic and cultural clues drive a fictional investigation.

**Mavis Beacon Teaches Typing! (1987)**: Repeated keyboard tasks provide feedback on speed and accuracy.

**Brain Age: Train Your Brain in Minutes a Day! (2005)**: Short cognitive exercises and tracking illustrate practice design. Do not treat game performance or its marketing claims as evidence of general cognitive improvement.

## Test whether a player learned the concept

Design a fictional water distribution puzzle that teaches how a limited supply can be divided between competing demands. A reservoir supplies six units per turn. Two gardens need two units each and a workshop needs three. The player can store unused water.

The learning activity is to predict, allocate, observe and revise. A level ends once the player satisfies a sequence of demands. Later tasks change the quantities and layout, requiring the same reasoning in an unfamiliar setting.

| Test stage | Task |
|---|---|
| Before play | Predict whether six units can satisfy all three demands in one turn |
| During play | Allocate supply across three turns with a storage option |
| After play | Solve a new distribution problem without the original layout or hints |

The demands total seven, so the player cannot satisfy them all from six new units in a single turn. Stored water changes the problem if it is already available. Ask the learner to explain the constraint, not just identify a correct allocation.

If learners click every valve until a success animation appears, they may complete the level without understanding the shortage. Try having them predict the result before committing. Compare that with a version that immediately reveals the answer. Neither a faster completion time nor a higher score proves learning. Keep a subject expert involved when interpreting improvement.

Use [[Game Design/Frameworks & Models/GEB Model/GEB Model\|GEB]] to assess the relationship between the gameplay and learning objective. [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|The mathematics practice exercise]] illustrates how to make an underlying quantitative rule testable.

## Compare learning with completion

A review of serious-game studies by Wouters and colleagues found better learning and retention on average compared with conventional instruction, but did not find a statistically significant advantage in motivation.[^learning] The result does not establish that every educational game is effective, or that game completion measures knowledge.

Design a fictional water distribution exercise. Learners must supply two tanks from one pump without exceeding a pipe's capacity. Give them a second exercise after play with different pipe positions and capacities.

| Participant | In-game completion | New allocation task |
|---|---|---|
| A | Pass | Pass |
| B | Pass | Fail |
| C | Fail | Pass |
| D | Fail | Fail |

These invented records show why neither measure replaces the other. B may have learned the specific controls or followed a hint without learning the concept. C might understand the capacity constraint but struggle with the interface.

Use the new task to check understanding, not recall of the same solution. Keep assistance and prior knowledge in the record. A subject expert should review the problem and what counts as a sound answer.

See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|testing player understanding]] and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|designing evidence]].

# Learning Adventures

Learning adventures place subject knowledge within an exploratory story or problem. The learner should use the target skill to make progress, not merely answer unrelated questions to unlock a cutscene.

Connect a fictional obstacle to the learning objective. If the learner needs to understand how a lever works, let them use and observe the lever before presenting a more complicated problem. Offer graduated hints and opportunities to practice. A narrative reward can motivate the next activity, but it should not obscure the feedback.

**Games and related examples to study**

**Logical Journey of the Zoombinis (1996)**: Characters with varying attributes create opportunities for grouping, pattern recognition and logical deduction.

**JumpStart 3rd Grade: Mystery Mountain (1996)**: Curriculum-related challenges sit within an authored rescue adventure.

**Prodigy Math Game (2011)**: Math questions connect to RPG-style encounters. Study the distinction between motivation to advance and evidence of mathematical understanding.

# Math Games

Math games let learners operate with quantities, relationships, patterns or formal symbols. Speed drills and conceptual problems support different learning objectives.

Decide whether the aim is procedural fluency, estimation or conceptual reasoning. Timers can be useful for practicing fluency but may hide understanding or penalize slower processing. Show alternate representations of a quantity or operation and explain mistakes in context. Confirm notation and difficulty with an educator.

**Games and related examples to study**

**Math Blaster Episode I: In Search of Spot (1993)**: Arithmetic practice is presented through action and progression challenges.

**Number Munchers (1986)**: Selecting numbers that meet a rule connects categorization and movement.

**DragonBox Algebra 5+ (2012)**: Manipulating illustrated symbols introduces relationships similar to algebraic transformations. Test transfer to conventional notation separately.

# Language Learning

Language learning games provide repeated opportunities to recognize, recall, interpret or use language. Vocabulary, pronunciation, grammar and conversational competence are distinct skills.

Place words in meaningful contexts and expose learners to more than one example. Recognition of a correct multiple-choice answer is not the same as recalling the word unaided. Provide pronunciation feedback where supported, but be clear about limitations of speech recognition. Consult fluent speakers or language educators for meaning, register and cultural context.

**Games and related examples to study**

**My Japanese Coach (2008)**: Vocabulary, writing and practice activities provide a structured handheld learning reference.

**Influent (2014)**: Exploring a space and selecting objects connects vocabulary to a visual context.

**Learn Japanese To Survive! Hiragana Battle (2016)**: Character recognition practice is embedded in RPG encounters.

# Science and Nature Exploration

Science and nature exploration games can expose players to scientific concepts, natural systems and observation. Fictional simulations can encourage curiosity without being accurate scientific models.

Identify the underlying concept and where the game simplifies or invents behavior. Let players predict, observe and revise. If a fictional animal or world follows invented rules, distinguish discovering those rules from learning actual biology or physics. Provide a way to examine or record observations.

**Games and related examples to study**

**Outer Wilds (2019)**: Fictional astronomical systems invite observation, experiments and inference. It is an entertainment adventure, not a validated astronomy curriculum.

**Subnautica (2018)**: An invented ecosystem encourages resource and habitat exploration. Distinguish game biology from actual marine science.

**Meadow (2016)**: Animal avatars, exploration and nonverbal interaction provide an adjacent nature-themed experience, not a verified biology lesson.

# History and Geography Learning

History and geography learning games use maps, locations, events, chronology or accounts of the past to frame decisions. Accuracy depends on the source and the scope of the model.

Distinguish primary sources, interpretations and invented content. A historical simulation may need to simplify events, but don't present a simplified outcome as inevitable or a single culture as interchangeable with another. Check place names, maps and claims with relevant experts. Test whether a learner can explain why a clue matters.

**Games and related examples to study**

**Where in Time Is Carmen Sandiego? (1989)**: Historical clues and time travel organize a fictional pursuit.

**GeoGuessr (2013)**: Street imagery invites inference from signs, roads, architecture and other geographic clues. Avoid treating any stereotype as a reliable rule.

**Oregon Trail II (1995)**: Travel decisions, supplies and hazards frame a historical journey. Study its abstractions and omissions alongside historical sources.

# Puzzle-based Learning

Puzzle-based learning ties solving a problem to practising a concept. A successful answer should demonstrate something about the target skill, even if the activity is playful.

Identify what learners need to infer and allow them to experiment with it. A puzzle can teach a rule within the game yet fail to teach the intended external concept. Provide a bridge to a new context, such as changing the numbers, representation or scenario. See [[Game Design/Genre Dissection/Game Genres/Puzzle\|Puzzle]].

**Games and related examples to study**

**Human Resource Machine (2015)**: Instruction sequences and branching introduce programming-like reasoning through a limited machine model.

**DragonBox Numbers (2015)**: Manipulating number representations provides concrete practice with quantities and relationships.

**Baba Is You (2019)**: An entertainment puzzle about manipulating rules. It can be used to discuss logical reasoning, but educational transfer needs evidence.

# Interactive Storybooks

Interactive storybooks combine written or spoken narrative with actions such as selecting objects, choosing paths or turning pages. The learning goal might concern reading, comprehension, vocabulary or participation.

Keep interaction tied to the story's meaning when comprehension is the goal. Too many disconnected animations can interrupt attention. Offer accessible text, narration, replay and pacing controls. If a choice changes the story, let learners understand the relationship between action and outcome.

**Games and related examples to study**

**Living Books: Just Grandma and Me (1992)**: Illustrated pages and selectable elements support exploration of a narrated story.

**The Fantastic Flying Books of Mr. Morris Lessmore (2011)**: Its interactive adaptation connects visual narrative and touch interactions.

**Florence (2018)**: An adjacent interactive narrative where short gestures and puzzles express relationship moments rather than teach reading formally.

# Educational Simulations

Educational simulations allow learners to practise decisions within a modeled system. Fidelity should match the skill being taught and the consequences of mistakes.

Define the real procedure or concept, consult experts and specify which parts are simplified. Give learners a safe space to experiment, then teach how simulated outcomes differ from real ones. Assess performance with a suitable external task. A simulator is not automatically a substitute for professional instruction. See [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]].

**Games and related examples to study**

**Microsoft Flight Simulator (1982 original series entry)**: Aircraft operation and navigation provide a reference for learning through simulation, with fidelity depending on version and configuration.

**SimLife: The Genetic Playground (1992)**: Simulated organisms and ecosystems allow experimentation with modeled relationships.

**Kerbal Space Program (2011 early access, 2015 full release)**: Launch and orbital planning illustrate simplified physical relationships, including staging and trajectories.

# Creativity and Art Education

Creativity and art education games help learners explore visual or musical tools, techniques and expressive choices. A creative task can support several valid outcomes.

Offer immediate feedback, undo and reusable examples. Avoid forcing one prescribed aesthetic when the goal is exploration. If the goal is a particular technique, explain what the technique does and encourage experimentation beyond the sample. Distinguish subjective evaluation from measurable tool use.

**Games and related examples to study**

**Mario Paint (1992)**: Drawing, stamps and music tools support playful experimentation.

**Art Academy (2009 original digital lessons)**: Guided drawing and painting exercises introduce techniques in an interactive format.

**Passpartout: The Starving Artist (2017)**: Creating art and responding to fictional customers provide a creative economy, not an objective assessment of artistic skill.

# Health and Lifestyle Education

Health and lifestyle games may communicate information, encourage reflection or support routines. They should not promise treatment, diagnosis or health outcomes that have not been established.

Work with qualified subject experts and make the limits of the experience clear. Protect sensitive information, make participation voluntary and accommodate different abilities. Reward understanding or chosen actions rather than shame, pressure or claims about a person's health. Evaluate the intended outcome separately from engagement.

**Games and related examples to study**

**Re-Mission (2006)**: An entertainment-style game created to support young cancer patients. Assess any clinical claims against the actual research rather than assuming success from play.

**SuperBetter (2012)**: Game-like quests and personal goals illustrate a self-directed wellbeing tool, not a substitute for medical care.

**Pokémon Smile (2020)**: A toothbrushing-themed experience illustrates routine support, not evidence that game scores measure dental health.

# Advergame

Advergames are games created to promote a brand, product or campaign. Advertising is their purpose, not their genre. A game can be entertaining while also containing a commercial message.

Make sponsorship and the advertising purpose clear, particularly for young audiences. Avoid hiding purchases, making commercial choices mandatory for progress or presenting promotions as educational facts. Review privacy, consent and applicable rules with qualified specialists. The Federal Trade Commission's [2023 staff recommendations concerning blurred advertising and children](https://www.ftc.gov/news-events/news/press-releases/2023/09/ftc-staff-paper-details-potential-harms-kids-blurred-advertising-recommends-marketers-steer-clear) provide a starting point for consumer protection review, not a complete compliance checklist.

**Games and related examples to study**

**Chex Quest (1996)**: A branded shooter adaptation illustrates a promotional game using an existing action structure.

**Pepsiman (1999)**: A recognizable brand character is placed within obstacle-dodging and running stages.

**I Love You, Colonel Sanders! A Finger Lickin' Good Dating Simulator (2019)**: A promotional visual novel adopts dating-sim conventions and comedic storytelling.

## Test conceptual change separately from game progress

Gauthier and Jenkinson compared a molecular biology serious game with a similar interactive simulation in a randomized trial. Their 2018 analysis reported that the game version enhanced productive negative experiences and limited exploratory interactions relative to the comparison simulation. Their result is specific to the activity and controlled study conditions. It doesn't establish that every game mechanic improves learning.

For an educational game, test the intended subject knowledge independently of the score. If the lesson is a capacity constraint, give learners an unfamiliar allocation problem where the correct reasoning is needed, not another picture of the same room. A subject expert can help judge whether the new task measures the desired knowledge. See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Testing Player Understanding]] and [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|Productive Failure and Experimentation]].

Reference: Gauthier, Andrea and Jodie Jenkinson. [*Designing productively negative experiences with serious game mechanics: Qualitative analysis of game-play and game design in a randomized trial*](https://doi.org/10.1016/j.compedu.2018.08.017). Computers & Education, 127, 2018.


## Verify transfer without repeating the teaching example

A fictional educational puzzle teaches that a container cannot exceed its capacity. In the teaching scene, a basket holds at most six objects. Four objects are already present, so two more can be added.

| Assessment task | What it investigates |
|---|---|
| Repeat the same basket problem | Recall of the demonstrated answer |
| Use a container of capacity nine with five objects inside | Application of the same relationship to new numbers |
| Use a vehicle with four occupied seats and seven seats total | Transfer to a different surface context |
| Explain why another object cannot fit when full | Understanding the constraint |

The numerical answers to the first three tasks are two, four and three respectively. A learner might correctly repeat the basket answer while failing the new tasks. Equally, difficulty reading the vehicle illustration may interfere with a learner who understands capacity.

Keep the mathematical relationship constant when changing presentation. Offer accessible ways to understand the relevant quantities and avoid requiring unrelated vocabulary or motor skills to demonstrate the learning objective.

Record prior knowledge, whether assistance was given and the learner's explanation. If evaluating instructional effectiveness rather than simply testing usability, involve a subject expert and use an appropriate comparison design. Completion and enjoyment are useful observations, but they do not establish learning on their own.

Use [[Game Design/Puzzle Design/Teaching Puzzle Mechanics|teaching puzzle mechanics]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] to plan the evidence.

[^learning]: Pieter Wouters, Christof van Nimwegen, Herre van Oostendorp and Erik D. van der Spek (2013), [*A Meta-Analysis of the Cognitive and Motivational Effects of Serious Games*](https://doi.org/10.1037/a0031311), Journal of Educational Psychology 105(2), 249-265, abstract and moderator analyses. The comparison combines studies with differing instructional contexts.
