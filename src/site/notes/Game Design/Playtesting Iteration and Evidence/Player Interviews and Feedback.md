---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/player-interviews-and-feedback/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on interviews, self-reports and feedback.

A player tells you that the game needs more ammunition. That doesn't necessarily mean increasing ammunition is the right fix. Maybe they couldn't tell that a weak point existed. Maybe they spent twenty rounds because the hit feedback was unclear. Their experience matters, even if their proposed solution isn't the one you should build. [[Game Design/Narrative and Quest Design/Narrative Playtesting\|Narrative playtesting]] gives examples of post-session questions about goals, alternatives and expected story consequences.

An interview helps you understand what the player noticed, expected, tried and valued.

## Ask about a specific moment

| Leading or vague question | Better question |
|---|---|
| Was the warning too hard to see? | What information did you notice before entering the yard? |
| Did you like the combat? | Which moment in the fight stood out, and what happened? |
| Would a minimap fix it? | How did you decide which direction to go? |
| Was the door frustrating? | What did you expect when you interacted with the door? |
| Was that mechanic fun? | What were you trying to accomplish, and what made you want to keep going or stop? |

Start with open questions and use follow-ups for detail. When comparing variants, use the same prompts in each session. Avoid praising one kind of answer more than another.

Ask about likes and dislikes without implying that players need to justify them. People's reasons can differ, and not every player is interested in the same experience.

## Separate experience, interpretation and solution

A statement like "I didn't understand why the relay wouldn't activate" is useful reported experience. "The button should be bigger" is a suggested solution. Both belong in the notes, but they play different roles in deciding what to change.

Ask when the issue happened, what the participant expected and what information they had available. Compare that account with the recorded behavior. A player's description and their behavior can disagree for several reasons, including memory, ambiguous questions and the meaning they assign to an action. Don't assume either is automatically false.

## Surveys and ratings

A short questionnaire can collect comparable responses, particularly when you have a clearly defined construct and the same wording across sessions. A single rating of fun or difficulty is a rough self-report, not a direct measurement of every aspect of play.

Existing research instruments have specific questions, scoring and use conditions. Jari Takatalo, Jukka Häkkinen, Jyrki Kaistinen and Göte Nyman discuss psychological perspectives on experience in [*User Experience in Digital Games*](https://www.intechopen.com/chapters/5728). That work is a reminder that cognition, emotion and motivation can be related but distinct, not a reason to invent one combined experience score.

Don't modify a published questionnaire and claim its original validation still applies. If you make your own simple question, label it as such. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|success metrics]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]].

### Record the prompt as part of the answer

A player says the gate feels unfair after being asked if it felt unfair. Another uses the same word without prompting. Both reports matter, but the questions weren't equivalent.

In a fictional test, ask "What did you expect to happen when you pressed interact?" Record the reply and ask which information supported that expectation. If you need a rating afterward, define what the scale means and allow the player to say the question doesn't apply.

Don't treat a missing rating as a zero. Don't turn a summary of your interview notes into a direct quotation. Separate what was said from your interpretation, and retain the prompt and relevant context.

## Feedback after public release

Forum posts, reviews and support tickets can reveal serious issues or new hypotheses. They aren't a random sample of every player. People with especially strong experiences may be more likely to respond, and platform context matters.

Record what version and mode the feedback refers to. Look for reproducible patterns and compare with other evidence, while respecting players who are affected even if their issue is uncommon.

## Exercise: interview before fixing

After someone plays a prototype, ask them to describe one specific moment of confusion, satisfaction or surprise. Ask what they expected before it occurred and what they learned afterward. Write down their proposed fix separately. Form two competing explanations of the experience and choose one follow-up test instead of immediately implementing their suggestion.

## Find out what success meant to the player

Two players reopen the same bridge in Marsh Warden. One describes the satisfaction of figuring out which creature behavior to exploit. The other describes the relief of seeing people use the crossing again. Their actions may have been similar, but they valued different parts of the result.

Ask about the experience before presenting your intended fantasy. Otherwise you may teach the tester the vocabulary you want to hear.

| Avoid asking | Try instead |
|---|---|
| Did you feel like an expert? | What did you notice before choosing your tool? |
| Was protecting the village satisfying? | What mattered to you about finishing the job? |
| Was the creature too confusing? | What did you expect it to do when you placed the lure? |
| Did you enjoy the learning curve? | What would you do differently if you played that again? |

Compare these answers with the sequence of events. If a player says they chose a lure based on evidence, you might see them checking the tracks first. If they actually followed a glowing marker, ask which information they used rather than assuming they are mistaken or dishonest.

Sometimes a tester values something the team didn't intend. That is useful evidence, not an automatic instruction to change the project. Discuss whether that experience reinforces the design direction, reveals a better one or would require an incompatible game.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Support more than one fantasy without losing the game\|supporting more than one fantasy]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior#Separate intent from successful execution\|the observation example]].

## Ask what the player wanted to do

When a player says a decision didn't matter, ask what they expected to influence and what changed. Avoid telling them which ending was intended to be better. Their account might reveal a missing action or an effect that was present but not communicated. Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|the agency review]] to pair that account with a check of the actual state.


## Investigate a contradiction between what a player says and does

A player describes a puzzle as easy, but the observer recorded several unsuccessful attempts and a long pause before the solution. It is tempting to decide that the interview is unreliable or that the observed behavior proves the puzzle is difficult.

The two records may describe different aspects of the experience. A player might find a puzzle easy to understand but slow to execute. They might enjoy experimentation and not consider incorrect attempts failures. They might also be comparing it with a much harder puzzle they played previously.

Ask about a specific moment rather than challenging the player's assessment.

| Neutral prompt | What it helps investigate |
|---|---|
| What were you trying to achieve here? | The goal behind the action |
| What did you expect that switch to do? | The player's prediction |
| What made you try another approach? | Their interpretation of the result |
| What did you mean when you called it easy? | The meaning of the rating |

Avoid asking whether the player was frustrated when you haven't established that they were. A suggested emotion can shape the response.

Record the observed sequence, the participant's account and your interpretation as separate fields. You may discover that the long pause was caused by the player planning a solution rather than being lost.

A contradiction can be a useful finding even when you cannot resolve it within the session. Choose a follow-up that tests the alternative explanations. See [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|observation]] and [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|research hypotheses]].

## Further reading

- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).
- Steve Bromley, [*Interviewing players*](https://academic.oup.com/book/26677/chapter-abstract/195456659) (2018), in *Games User Research*.
- Jari Takatalo, Jukka Häkkinen, Jyrki Kaistinen and Göte Nyman, [*User Experience in Digital Games*](https://www.intechopen.com/chapters/5728) (2008), in *Human Computer Interaction*.

## Compare spontaneous feedback with prompted feedback

A participant finishes a combat encounter and mentions difficulty finding the target. Later, the moderator asks about sound, camera motion and attack feedback. The participant then reports that a warning sound was difficult to distinguish.

Both observations may be useful, but they arose under different conditions. The second response should not be recorded as though the participant raised the sound issue independently.

Suppose four of twelve participants mention a warning problem before a specific prompt. After the prompt, five more mention it, two report no difficulty and one gives an unclear response.

| Response context | Count |
|---|---:|
| Spontaneous report | 4 |
| Additional prompted report | 5 |
| No difficulty reported | 2 |
| Unclear response | 1 |

Nine participants report the problem at some point, but only four do so spontaneously. Neither count directly measures the number who actually failed to recognize the warning in play.

Keep the prompt wording and its position in the session. Compare reported experience with the relevant actions, not with a preferred solution. If an interview introduces the correct rule, do not subsequently classify the participant's use of that rule as independent learning.

See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|learning evidence]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|observation records]].
