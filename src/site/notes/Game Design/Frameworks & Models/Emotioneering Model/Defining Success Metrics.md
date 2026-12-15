---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/defining-success-metrics/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page describes a practical measurement plan for emotional design. The examples are invented for illustration. The named research instruments have their own administration and scoring requirements.

Before a playtest, decide what you want to learn. If you're testing whether players feel attached to a companion, recording how many of them complete the mission is probably not enough.

A success metric is an operational measure of something you care about. You need to define what it measures, who it applies to, how you'll collect it and what decision it can inform. Some useful evidence isn't numerical at all. This is why the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy Workbook]] asks you to record evidence and competing explanations, rather than turning a single change in the completion rate into a design conclusion. For examples of measures used to compare mechanic variants, see [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|balancing and tuning]]. [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Measurement limits]] explains denominators, distributions and uncertainty in more detail. [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|Economy balance]] shows why averages and total currency supply can hide the experience of different player cohorts.

Start with [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|Defining Emotional Objectives in Game Design]]. An objective describes the experience you want to create. A metric is one way to investigate whether that experience occurred.

## Choosing evidence

Choose the audience and question before selecting a measure. [[Game Design/Frameworks & Models/Emotioneering Model/Creating Detailed Personas\|Personas]] can help describe relevant circumstances, but the fictional profile is not a participant or a measurement.

| Evidence | What it tells you | What it doesn't tell you |
| --- | --- | --- |
| Player report | How participants describe their experience or rate a defined aspect of it. | Every feeling they had during play, or a perfectly accurate account of why. |
| Observation | What a player did, what they noticed and where they hesitated. | Their internal feelings without further context. |
| Gameplay telemetry | Recorded events, sequence, time, attempts and other measurable aspects of play. | Why a player chose an action or whether they enjoyed it. |
| Physiological signals | Changes in physical activity such as heart rate or skin conductance. | A uniquely identifiable emotion or its cause. |
| Community feedback | Experiences people choose to share, including unanticipated reactions. | The prevalence of those experiences across the whole player base. |

Use more than one source where appropriate. Researchers often call this triangulation, which means comparing evidence collected in different ways to understand the same question.

Suppose a player looks frightened, stops moving and then backs out of a room. Perhaps they were afraid. They may also have been trying to identify a sound, struggling with the controls or taking a break. Looking at the game state and asking the player what happened gives the team a better basis for deciding what to change.

### Self-report and emotional intensity

Ask players about specific situations after they've experienced them. An immediate question can reduce reliance on memory, but it can interrupt the experience. A question at the end of a sequence avoids that interruption but may lose detail. Recorded gameplay can help participants recall what happened, provided they agree to being recorded.

For simple formative tests, a short ordered response scale can help. For instance, ask "How concerned were you about your companion during that sequence?" and offer responses from "Not at all concerned" to "Extremely concerned." Include a way to indicate that the question doesn't apply and an optional explanation.

Ask open questions first when you want to learn what a player felt without suggesting the answer. Avoid asking how much players enjoyed a scene intended to be uncomfortable. Enjoyment, emotional intensity and whether an experience was valuable are different questions.

The Self-Assessment Manikin (SAM), developed by Margaret M. Bradley and Peter J. Lang (1994), uses pictorial self-reports to assess valence, arousal and dominance. Valence describes how pleasant or unpleasant a reported reaction is. Arousal concerns activation, while dominance concerns how in control the person feels. These dimensions aren't the same as identifying a specific emotion.

For more specific questions about player experience, the [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] draws on research about autonomy, competence and relatedness. Vero Vanden Abeele and colleagues' Player Experience Inventory (PXI) distinguishes experiences related to game design features from psychological aspects such as mastery and immersion.

These are research tools with documented methods. Pick the one that addresses your question and consult the original publication before using or modifying it. A team-created survey isn't automatically validated just because it uses a similar scale.

### Physiological and expressive measures

Ravaja and colleagues (2004) studied reported emotional experiences and presence across four games. Physiological measurement is a different approach, and bodily activity isn't a direct readout of emotional content.

Heart rate can change with excitement, effort, anxiety and other factors. A facial movement can occur in different emotional and social contexts. Barrett and colleagues' 2019 review examines the limitations of inferring emotions from facial movements. Don't label a player as angry, sad or happy based on an automated expression classifier alone.

If a research question calls for physiological measures, work with someone who understands how to collect and interpret them. Get meaningful consent, establish the purpose, account for movement and other confounding factors, and avoid storing unnecessary recordings or sensitive data. Most small design playtests don't need biometric collection.

### Duration of emotional peaks

How long did the threat last? How long did a player report feeling tense? These aren't the same measure.

Record the actual interval of a gameplay event separately from a participant's account of their reaction. If a chase lasts ninety seconds, a player might report tension only in the first few seconds. Use their account and observed actions to evaluate where the experience changed. Don't count the full chase as ninety seconds of fear.

See [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|Emotional Pacing - Crafting Dynamic Player Experiences]] for ways to change the duration and frequency of situations without assuming emotions follow a fixed timeline.

## A worked measurement plan

Imagine a narrative adventure where the intended experience is concern for a companion and a meaningful choice about whether to help them.

| Field | Example |
| --- | --- |
| Objective | Players understand why their companion needs help and feel invested in the outcome. |
| Test population | People who match the intended audience and haven't seen the sequence before. |
| Primary evidence | Ask players to describe how they felt about the situation, before naming the target emotion. |
| Supporting measure | Ask about concern on a five-point scale with clearly described endpoints. |
| Behavioral context | Record who noticed the distress signal, what choices were available and what action they took. |
| Unintended reaction | Confusion about the objective, perceived unfairness or annoyance at forced dependence. |
| Review decision | If players don't recognize the situation, investigate communication. If they recognize it but don't care, investigate earlier relationship-building interactions. |

An **Empathy Index** might be tempting here. Don't construct a score by assigning points to helping actions and calling the result empathy. Helping is a behavior. It can have many motivations.

A **Narrative Resonance Score** could be useful as a local survey summary if the team defines what participants are actually rating. For example, report a distribution of answers to a question about how meaningful a scene felt. Don't combine unrelated emotion ratings and physical signals into an apparently precise psychological score without evidence that the combination measures the intended construct.

Community stories can illustrate meaningful connections and unexpected interpretations. Preserve the context and don't treat a selection of positive stories as a representative sample.

### Defining a decision criterion

Specify what will cause you to investigate a problem or change a build. Here's an illustrative formative test, not a universal benchmark.

| Measure | Example finding |
| --- | --- |
| Exposure | 10 of 12 participants reached the companion scene. |
| Comprehension | 6 of the 10 who reached it could explain the companion's situation accurately. |
| Concern | 4 of the 10 reported high concern on the defined scale. |
| Qualitative evidence | Several participants mistook the companion's disappearance for an AI bug. |

The denominator matters. Two people never reached the scene. Their absence shouldn't be hidden, and neither should they count as having failed to interpret a scene they didn't see.

This small test points to a communication failure worth investigating. It doesn't establish the population's concern rate or prove that fixing the warning signal will increase attachment. Test a clearer transition and look at comprehension, reported concern and unintended responses again.

For larger comparisons, agree on the outcome, the sample and a practically meaningful difference before collecting data. Report uncertainty and missing data. If you change the question or scoring between versions, explain why and don't compare the numbers as though they're identical measures.

## Ownership and iteration

Design owns the experience objective and uses the results to investigate feature changes. Games user research can help define the method, recruit participants and interpret qualitative evidence. Analytics and engineering own reliable instrumentation and data quality. Art, audio, narrative and other disciplines help diagnose the parts of the experience they own.

On a small team, one person may wear several of those hats. The responsibilities still need to be clear.

Collect feedback at points that serve the research question, not wherever an intrusive survey is easiest to implement. Revisit the measurement plan when the objective, build or audience changes, and record those changes rather than adjusting the benchmark to make results look better.

See [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] for structuring a review and [[Game Design/Frameworks & Models/Emotioneering Model/Post-Launch Assessment\|Post-Launch Assessment]] for using the same approach once a game is released.

## Separate the feeling from the source

When someone reports frustration, that word alone doesn't identify the design problem. Ask them to describe the moment, what they were trying to do and why it mattered. Two observers could see the same failure count yet hear very different explanations.

| Observation | Player's account | Candidate investigation |
| --- | --- | --- |
| Three attempts at a rescue | I couldn't tell which input worked. | Input feedback and signage |
| Three attempts at a rescue | I wanted to save both people. | Challenge and alternate strategies |
| Three attempts at a rescue | I hated having to repeat the dialogue. | Retry boundaries and pacing |

These are invented records to illustrate the method. Don't convert the categories into a diagnostic score or assume the account captures every cause. Frome's [*Eight Ways Videogames Generate Emotion*](https://dl.digra.org/index.php/dl/article/view/325) (2007) offers a descriptive way to separate performance, story, presentation and other aspects of play. Use [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|the challenge exercise]] to test a proposed cause with a small build change.

## Make the comparison denominator explicit

Imagine two versions of a fictional rescue encounter. In each version, 20 participants reach the rescue decision. In version A, 12 voluntarily describe concern for the companion when asked afterward; in version B, 15 do. All 40 participants answer the same question.

$$
p_A = \frac{12}{20} = 0.60, \qquad
p_B = \frac{15}{20} = 0.75
$$

The difference is 15 percentage points in this illustrative sample. It isn't proof that the change reliably increases concern across the audience.

If only 15 people in version B answered the question, reporting 15 of 15 as the proportion reporting concern, without stating that only 15 of 20 answered, would obscure the five missing responses. Keep the number eligible, the number who answered and the number reporting the target feeling distinct.

| Measure | What to record |
|---|---|
| Opportunity | Reached the comparable decision |
| Response | Answered the same voluntary question |
| Interpretation | Described the target feeling in their own words |
| Context | Explained what contributed to the feeling |

Report the wording and classification method alongside the result. Check whether different reviewers classify the same response similarly. A small difference in reported feeling may be less important than the reason players gave for it. See [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|research questions]] before setting the success criterion.


## Retain incomplete evidence in the comparison

Imagine a fictional playtest with two versions of a rescue encounter. The team asks each participant who reaches the refuge whether they understood the survivor's outcome. Some players leave before the refuge or decline the question.

| Recorded outcome | Version A | Version B |
|---|---:|---:|
| Reports understanding | 12 | 15 |
| Reports uncertainty | 4 | 3 |
| No usable response | 4 | 2 |
| Participants | 20 | 20 |

Among usable responses, reported understanding is 12/16 (75 percent) in A and 15/18 (83.3 percent) in B. Relative to everyone assigned a version, confirmed understanding is 12/20 (60 percent) and 15/20 (75 percent). These answer different questions.

If every missing response could have been either understanding or uncertainty, the possible understanding proportions for all assigned participants range from 60 to 80 percent in A and 75 to 85 percent in B. The intervals overlap. These are missing-response bounds, not statistical confidence intervals.

Do not silently count missing responses as failures or successes. Record why the evidence is unavailable where possible. A player who leaves before the refuge may need a different investigation from a participant who reaches it and declines to answer.

Use [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] to review the denominators and [[Game Design/Frameworks & Models/Emotioneering Model/Post-Launch Assessment|post-launch assessment]] to consider how missing evidence changes in a released game.

## Further reading

- Bradley, Margaret M. and Peter J. Lang. [*Measuring Emotion: The Self-Assessment Manikin and the Semantic Differential*](https://pubmed.ncbi.nlm.nih.gov/7962581/). Journal of Behavior Therapy and Experimental Psychiatry, 1994.
- Ravaja, Niklas, Timo Saari, Mikko Salminen, Jari Laarni, Jussi Holopainen and Aki Järvinen. [*Emotional Response Patterns and Sense of Presence during Video Games: Potential Criterion Variables for Game Design*](https://research.aalto.fi/en/publications/emotional-response-patterns-and-sense-of-presence-during-video-ga/). NordiCHI, 2004.
- Barrett, Lisa Feldman, Ralph Adolphs, Stacy Marsella, Aleix M. Martinez and Seth D. Pollak. [*Emotional Expressions Reconsidered: Challenges to Inferring Emotion From Human Facial Movements*](https://pubmed.ncbi.nlm.nih.gov/31313636/). Psychological Science in the Public Interest, 2019.
- Vanden Abeele, Vero, Katta Spiel, Lennart Nacke, Daniel Johnson and Kathrin Gerling. [*Development and Validation of the Player Experience Inventory: A Scale to Measure Player Experiences at the Level of Functional and Psychosocial Consequences*](https://www.sciencedirect.com/science/article/pii/S1071581919301302). International Journal of Human-Computer Studies, 2020. See the [PXI project's publications](https://playerexperienceinventory.org/pub) for related instruments and research. These links identify the published work, not permission to reproduce or modify questionnaire items.

For released games, define version, eligibility and guardrails before comparing outcomes. See [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]] and [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|Live Experimentation and Guardrails]].

## Distinguish emotional intensity from a useful emotional outcome

A horror prototype produces stronger reported tension after a cue is removed. That change might support the intended uncertainty, or it might make the player unable to understand how to avoid a threat.

Pair the emotional report with evidence about the player's available decisions. Ask what they believed was happening, what they intended to do and whether they considered the result fair. Record the route and any assistance provided.

A stronger feeling is not automatically an improvement. If the intended experience is suspense while planning an escape, tension caused by an unusable interaction is a different result. Define the target and the unacceptable alternatives before the comparison.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping|journey mapping]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] to keep the emotional objective separate from the measure.
