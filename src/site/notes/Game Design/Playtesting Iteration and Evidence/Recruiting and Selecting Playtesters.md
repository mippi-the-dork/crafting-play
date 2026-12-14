---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/recruiting-and-selecting-playtesters/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on participant selection and responsible preparation for playtesting.

Testing with your team is fast. But people who built the game already know how it works. They may also know which parts are unfinished and unconsciously compensate for them. If you're testing onboarding, those aren't the players you need. [[Game Design/Multiplayer Design/Multiplayer Playtesting\|Multiplayer playtesting]] adds group familiarity and role composition to the recruitment decisions. [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Usability testing]] needs participants with relevant experience and access needs for the particular task.

Recruit participants based on the question you're asking, not just who happens to be available.

## Define useful participant characteristics

| Question | Relevant characteristics |
|---|---|
| Can someone learn the controls? | First-time players, relevant device experience, familiarity with genre conventions |
| Does an advanced mechanic support mastery? | Players with appropriate prior skill or training |
| Can a cooperative encounter support communication? | Groups with different experience and familiarity with each other |
| Can players use the game with alternative controls? | People who actually use relevant devices or adaptations |
| Do players return after a long break? | Returning players with comparable prior exposure |

Don't turn these into rigid stereotypes. A player who rarely plays shooters might be excellent at spatial puzzles. Record experience relevant to your test.

Use a short screening questionnaire that asks about actual behavior and experience, not whether someone likes your idea. Avoid disclosing the specific hypothesis in a way that tells the participant what answer you want.

### Match recruitment to the comparison

Suppose you're comparing two first-time tutorials, with eight controller players and eight mouse and keyboard players available. If input method matters to the task, don't put every controller player in version A and every mouse player in version B. One possible plan assigns four of each group to each version, randomly within each group.

That balances the recorded input method, not all differences between the players. Sixteen people still aren't necessarily enough for a population estimate. If a participant has already played either tutorial, don't fill an empty first-time slot with them. Report the missing session and recruit another eligible participant if possible.

Keep the selection conditions and assignment record separate from the player's contact details. See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]].

## How many people?

A few sessions can uncover serious problems worth fixing. They cannot establish the prevalence of those problems across your audience. There is no universal number of players that validates a design.

Recruitment and sample size depend on the question, diversity of the relevant audience, expected variation, the consequences of a wrong decision and the method. A short formative test can be useful even with a small convenience sample if the limitations are explicit. For a population estimate or controlled comparison, plan sample size and analysis with someone qualified to do that work.

Repeated sessions with the same player aren't independent evidence from new players. If you test onboarding with a returning participant, you're testing something different from their first experience.

## Make participation voluntary and accessible

Tell participants what they'll do, the expected time, any recording and how the data will be used. Agree on compensation in advance and don't make it contingent on giving positive feedback or completing a frustrating task. Let people stop or skip questions without pressure.

Collect only information necessary for the study. Use participant IDs in notes, keep contact information separate and restrict access to recordings. A coded ID is not necessarily anonymous if it can be linked back to a person.

Follow your organization or institution's consent, privacy and safeguarding procedures. Research involving minors, sensitive content or other special circumstances needs appropriate oversight. Don't improvise those arrangements to fill a session.

Ask people what setup makes participation possible rather than demanding a medical explanation. See [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]].

## Record who wasn't included

If your sample uses only mouse and keyboard players, it may not tell you much about the controller experience. If participants all know the game, don't report their performance as first-time comprehension.

A limitation is useful information for the next session. The point is to make a decision with known evidence boundaries, not a participant list that looks impressive.

## Exercise: recruit for a question

Choose a prototype and write three inclusion criteria directly related to the research question. Write one criterion you can remove because it doesn't matter. Identify groups you haven't represented and decide which ones need to be included in the next round. Write a short invitation explaining the activity and the voluntary nature of participation.

## Copy-ready recruitment brief

```text
Decision the test informs:
Relevant experience and prior exposure:
Supported input and access arrangements:
Inclusion and exclusion criteria, with reasons:
Recruitment method and assignment:
Session demands and recording:
Voluntary participation and compensation:
Groups not represented:
```

Ask only for details that affect the study. A question about which input methods someone uses is more useful here than a broad demographic profile.


## Keep recruitment balance separate from assignment balance

A team wants to compare two versions of a traversal tutorial. It recruits twelve participants: six who regularly play similar action games and six who rarely do. The intended comparison is between tutorial presentations, not between prior experience levels.

Suppose all six experienced participants receive A and all six less experienced participants receive B. Even with equal group sizes, any difference could reflect prior experience rather than the tutorial.

| Assignment plan | A experienced / less experienced | B experienced / less experienced |
|---|---|---|
| Confounded | 6 / 0 | 0 / 6 |
| Balanced within experience groups | 3 / 3 | 3 / 3 |

For the second plan, assign participants to versions within each experience group using a predetermined random procedure. This is an example of blocked assignment. It helps prevent the particular imbalance you chose to control, but it doesn't guarantee balance on every relevant characteristic.

Don't invent increasingly narrow recruitment categories until every participant belongs to a unique group. With a small exploratory study, record important differences and make appropriately limited claims.

Prior exposure to the specific mechanic may matter more than general genre familiarity. Define what counts as prior exposure before recruiting. If you discover that someone has already played the tutorial, apply the planned handling rule and report it.

See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] for assignment choices and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] for interpreting small samples.

## Further reading

- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).
- Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke (editors), [*Games User Research*](https://academic.oup.com/book/26677) (2018).

## Track the difference between recruitment and observed participation

A fictional study recruits eight players with prior genre experience and eight without it. Two experienced participants cancel before testing. One less experienced participant stops before the measured task begins.

| Group | Recruited | Started measured task |
|---|---:|---:|
| Experienced | 8 | 6 |
| Less experienced | 8 | 7 |
| Total | 16 | 13 |

The recruited sample was balanced, but the observed task sample is not. If the team reports eight participants per group, it conceals the actual denominator.

Record cancellations, exclusions, withdrawals and technical interruptions using the planned categories. Do not pressure participants to remain merely to preserve a balanced table. Avoid collecting unnecessary personal explanations for withdrawal.

If replacing participants is appropriate, define the replacement and assignment procedure before inspecting outcome differences. A replacement can restore a planned count without establishing that the original missing participants would have responded similarly.

Report the characteristics relevant to the research question and the limits of recruitment. A convenience sample can be useful for finding a usability problem without supporting a claim about its prevalence in the target audience.

See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|denominators and missing outcomes]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|assignment]].
