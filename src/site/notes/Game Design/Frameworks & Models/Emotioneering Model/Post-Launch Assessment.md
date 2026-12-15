---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/post-launch-assessment/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a working guide to evaluating player experience after release. The example data is fictional and intended to demonstrate a design investigation.

After launch, the team gets to see how people play the game outside the controlled conditions of development. Some players will take routes nobody on the team anticipated. Others will arrive with expectations shaped by streams, reviews, friends or experiences with similar games. [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics\|Telemetry and analytics]] helps distinguish recorded behavior from explanations of that behavior.

Post-launch assessment is the process of comparing what happens in the released game with what the team intended to happen. Sales, concurrent player counts and retention can describe the game's commercial or participation outcomes. They won't independently tell you whether an encounter is frightening, a relationship is meaningful or the controls are understandable. In online games, the player experience is also affected by whether the rules are enforced fairly. [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|Cheating & How Game Design Can Help Prevent It]] discusses exposure to cheating and why ban counts alone are insufficient.

The aim isn't to keep everyone playing forever. A player who finishes a finite game and walks away satisfied can be exactly the outcome you wanted.

## Establish a baseline before launch

Use the [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|measurement plan]] to identify the experience you're trying to evaluate. Agree on the data you need, what it can tell you and who will review it. If you're evaluating an emotional objective, preserve the target from [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]] alongside any validated pre-release findings.

Track the build, platform, game mode and relevant changes. A new patch, a discount, a new audience or a platform release can change the composition of the player base. Comparing aggregate numbers alone can give a misleading impression of whether a design change helped.

Ian Livingston's chapter *Post-launch in Games User Research* (2018) discusses sources of information available after release and the strengths and limits of benchmarking. The following workflow is a practical application for a design team.

## Gathering feedback

| Source | What to look for | Limitations |
| --- | --- | --- |
| Gameplay events | Where players fail, repeat, leave or take alternate routes. | Events describe actions, not emotions or motives. |
| Voluntary surveys | Experiences participants report about defined moments. | Response bias, recall and differences in interpretation. |
| Interviews and playtests | Reasons for choices, misunderstandings and alternative experiences. | Smaller samples and possible effects of the test setting. |
| Community discussions and reviews | Unexpected experiences, recurring frustrations and examples of connection. | People who post are self-selected, and highly visible views may not represent everyone. |
| Support and QA reports | Bugs, accessibility barriers and reproducible technical problems. | Players may encounter issues they never report. |

Use only the data needed for a specific purpose. Communicate collection clearly, manage consent and access appropriately, and work with the responsible privacy and research teams when sensitive information is involved.

Community teams can help identify patterns and ask questions without making promises about future content. Q&A sessions, events or previews can be useful for communicating changes and inviting feedback if they fit the product. They aren't required for every game.

## Investigating a problem

Imagine a narrative adventure with a sequence where the player must choose whether to return for a companion. Pre-release tests suggest players usually understand the choice and care about the outcome. After launch, players report that the moment feels confusing.

| Initial observation | Next question |
| --- | --- |
| 300 of 1,000 players who reached the preceding checkpoint leave without reaching the scene. | Were they blocked, did they take an optional path, or did they stop for unrelated reasons? |
| 140 of the 700 who reached the scene choose to return for the companion. | What did the other players know about the situation, and what motivated their choice? |
| 50 people respond to a voluntary survey about the scene. Several mention an unclear warning. | Does the warning problem occur consistently across platforms, settings and player groups? |
| QA reproduces a missing warning under a specific checkpoint condition. | Can the team fix the state and verify other routes through the scene? |

These numbers are invented. They demonstrate why the team needs to define denominators and distinguish exposure from action. It would be wrong to say that only 140 of 1,000 players cared about the companion. Some never reached the choice, while others may have cared and still decided to leave.

A design issue might actually be an instrumentation problem or a bug. Verify that the event fires correctly and isn't counted twice. Check the game state, relevant logs and reproduction steps before redesigning the entire sequence.

## Turn findings into a development decision

1. **Compare with the objective.** What did the team intend, and what evidence suggests the experience differs?
2. **Isolate the problem.** Identify the specific version, encounter, player group and conditions associated with the finding. Keep alternative explanations open.
3. **Determine ownership.** A bug belongs with the relevant engineering or QA owner, an unclear objective may need design and UX, and a weak relationship setup may need narrative and gameplay work.
4. **Choose a proportionate change.** Fix the missing warning first. Don't rewrite the companion's whole story to address a state bug.
5. **Verify the change.** Reproduce the original issue, test the fix and check for unintended effects. Revisit the player experience through appropriate follow-up research.

For a live game, a change may affect an economy, matchmaking pool or shared progression system. Consider dependencies and existing player investments. For a finished single-player game, a targeted accessibility or bug fix may be more appropriate than additional content.

See [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] and [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy Workbook]] for structuring the review.

After release, a design finding only becomes a useful change once the team checks the affected systems and verifies the result.

```mermaid
flowchart TD
    A["Report or observation"] --> B["Identify affected version"]
    B --> C["Confirm the problem"]
    C --> D["Choose proportionate change"]
    D --> E["Verify before release"]
    E --> F["Compare after release"]
```

## Monitoring and comparing versions

A dashboard can help identify unusual changes in gameplay events and survey results. It can't tell you that players are experiencing an emotional peak in real time unless you've collected appropriate evidence for that claim.

Track comparable measures across releases, and separate new and returning players where relevant. Review platform, experience level, region or other circumstances when they plausibly explain a difference and the data can be handled responsibly. Small groups and missing data can make comparisons unreliable.

A before-and-after comparison can be useful, but a difference might be caused by something other than the patch. An appropriate controlled comparison can help when it is feasible and ethical. Agree on the question and evaluation criteria first, and make sure variations don't expose players to unreasonable risks or unfair conditions.

If a change increases completion rates but reduces reported enjoyment or understandable agency, investigate the trade-off. More activity isn't automatically a better experience. See [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] and [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]] for different motivational lenses.

## Keeping the feedback loop useful

Assign a review cadence that matches the game and the team's capacity. A major live-service update might need frequent checks for severe issues. A completed game might need periodic review of support reports and a final retrospective.

Record the issue, evidence, decision, owner, build and verification results in a place the team can find. Communicate confirmed changes through the appropriate community or release channels. Don't promise to follow every request, and don't treat criticism of a feature as proof that the underlying design goal is wrong.

When players express attachment to a character or desire for more of a particular experience, consider whether further content serves the game's purpose. A finished story may be stronger when it stays finished. Record what the team learned and carry those findings into future designs.

## Separate a change in the game from a change in the audience

Suppose a chapter originally has a quiet opening followed by a difficult escape. A patch shortens the opening. Afterward, a larger proportion of players complete the chapter, but several reviews describe the escape as less meaningful.

The completion rate tells us something changed; it doesn't explain why. Returning players may already know the story and route, while first-time players may have lost context that the opening established.

| Compare | Question |
|---|---|
| First-time players, same route | Do they recognize the character and the reason to escape? |
| Returning players, same route | Does the shorter opening reduce unwanted repetition? |
| First-time players who leave early | Where does the task or story lose them? |

If you have permission to collect the relevant evidence, distinguish these groups in event data and voluntary follow-up. Don't infer a feeling from completion alone. Before proposing another patch, establish whether you can preserve context for first-time players while reducing repetition for returning players.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] for recording the evidence and [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|live experimentation]] for evaluating revisions.


## Keep the trigger for a design change separate from its success criterion

A fictional released adventure game receives reports that players feel abandoned when a companion disappears during a transition. The team considers adding a clearer departure cue.

| Stage | Record |
|---|---|
| Investigation trigger | Repeated reports of unexpected companion absence |
| Diagnosis | Determine whether the absence is intentional, a persistence defect or an unclear transition |
| Candidate change | Clarify the departure only if the transition is functioning correctly |
| Success criterion | Players recognize the absence and understand their next available action |
| Guardrail | Do not reveal an intentionally unresolved story outcome |

The number of reports can justify investigation without proving the cause. If the underlying problem is that the companion fails to load after a checkpoint, additional dialogue would address the wrong defect.

Compare the same transition before and after the change, with equivalent route and prior knowledge where possible. Distinguish first-time players from those replaying the scene. Preserve version information, the relevant game state and the player's own explanation.

If the cue improves recognition but spoils the later revelation, the change has met one requirement while violating another. Decide whether to revise or revert it rather than treating a single improved metric as approval.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics|success metrics]] for the evidence plan and [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails|live experimentation and guardrails]] for the release decision.

## Further reading

- Livingston, Ian. *Post-launch in Games User Research*. In [*Games User Research*](https://academic.oup.com/book/26677), edited by Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke. Oxford University Press, 2018.
- Drachen, Anders and Shawn Connor. *Game Analytics for Games User Research*. In [*Games User Research*](https://academic.oup.com/book/26677). Oxford University Press, 2018.

If the game remains in active development after launch, follow [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] and [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]] for version-aware evidence and recurring changes.

