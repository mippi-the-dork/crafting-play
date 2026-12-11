---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/diagnosing-symptoms-and-root-causes/","dg-note-properties":{}}
---

> **Status: Polished.** A practical approach to design diagnosis, not a formal guarantee of finding a single root cause.

A tester dies at the same doorway four times. You could lower enemy damage. That may stop the deaths, but it might also remove the only interesting decision in the room. First find out what causes the failures.

A symptom is the behavior or experience you notice. A cause is a condition or relationship that contributes to it. In games, several causes may interact. You don't always need to identify one ultimate root cause before making a useful improvement.

## Work backwards from the moment

| Observation | Possible explanation | Discriminating test |
|---|---|---|
| Player dies before reacting | Warning may be unclear | Observe recognition and compare a clearer warning without altering damage |
| Player reacts but still dies | Timing window is too short | Measure response and increase warning duration |
| Player uses a valid defense but dies | Rule or collision doesn't work as intended | Reproduce the defense with a functional test |
| Player avoids the doorway entirely | Route or objective isn't understood | Ask them to locate the goal and inspect sightlines |
| Player reaches the doorway with no healing | Earlier encounters consume too many resources | Compare different starting resource states |

Each explanation predicts different behavior. The purpose of the next test is to make those predictions more distinguishable.

Use [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|system dependencies]] to trace which other rules can contribute to the symptom. Use [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]] if the problem only occurs in particular geometry.

This diagnostic loop starts with a recorded player behavior. It doesn't jump straight to changing a value.

```mermaid
flowchart TD
    S["Observed symptom"] --> H["List plausible causes"]
    H --> E["Choose evidence to collect"]
    E --> T["Run a focused test"]
    T --> Q{"Hypothesis supported?"}
    Q -->|"No or unclear"| H
    Q -->|"Yes"| C["Try one targeted change"]
    C --> R["Retest"]
```

## Avoid the obvious fix trap

If players miss a jump, increasing jump range might improve completion. But if the problem was that the landing looked unreachable, the change doesn't address the communication issue. It may also allow unintended shortcuts elsewhere.

Try to reproduce the condition without changing the game. Inspect the input, state and feedback. Then change the smallest relevant part and observe whether the predicted behavior changes. A bigger change may be worth it when several elements are inseparable, but record what changed.

## Triangulate evidence

Triangulation means checking a question from different types of evidence. A player report, video recording and event log can support different parts of the explanation.

Suppose the player says a gate ignored their input. The recording shows they pressed interact, and the event log reports a rejection due to insufficient energy. That establishes that the request was rejected for lack of energy, assuming the log is correct. Unclear rejection feedback is a plausible explanation for the report, not yet a demonstrated cause. It doesn't prove the cost itself was a good design. That's a separate question.

When evidence conflicts, investigate why. The log might be missing an event or the recorded input might belong to a different action.

### Distinguish a cue problem from a rules problem

In a fictional gate test, the player has one energy unit and the gate costs two. The request is correctly rejected. A clearer cue might explain the rejection but cannot make the gate affordable. Repeat the same request with two energy units and verify that it succeeds, then repeat the one-unit case with a clearer rejection cue.

The first comparison checks eligibility at the boundary. The second investigates whether players understand the rejection. Keep cost and eligibility unchanged in the cue test. If the two-unit request also fails, investigate the rules or their implementation before making a balance change.

## Consider whether the behavior is a problem

An unexpected route may be a satisfying use of the rules. A difficult puzzle may ask for exactly the reasoning players are attempting. Judge the behavior against its intended purpose, avoid removing meaningful challenge, and consider whether the issue blocks access to that challenge.

The [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] provides questions about intent and consistency. The [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check]] provides a structure for recording evidence, trade-offs and follow-up.

## Exercise: five possible causes

Pick one observed difficulty. List five possible contributing conditions without proposing solutions yet. For each, predict something you would see if it were true. Choose the cheapest test that would help distinguish at least two of them. Record a remaining alternative explanation even if the first change helps.

## Copy-ready diagnosis worksheet

Start with one event, not one preferred explanation. Add a row for any plausible competing explanation. This helps a team avoid changing a working mechanic because its result was hard to read.

```markdown
### Diagnosis card
- Build, fixture and starting state:
- Expected outcome:
- Actual event:
- Evidence (recording, log or reproducible steps):
- Player explanation, if known:
- Candidate cause A / predicted event / test:
- Candidate cause B / predicted event / test:
- Candidate cause C / predicted event / test:
- Result and remaining uncertainty:
- Owner and next action:
```

| First question | Next check |
|---|---|
| Did the game follow its own rules? | Reproduce the event with a known input and state |
| Did the player perceive the outcome? | Compare the same rule with a readable cue |
| Did they understand the choice? | Ask for a prediction before action |
| Did they dislike an understood result? | Test the trade-off against the intended experience |

A problem can have more than one cause. A clear cue might improve comprehension without improving a poor risk/reward choice. When you change either, record a functional check and an experience check. Carry the finding into [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook#Quick worksheet: turn a symptom into a decision\|the health check]] or use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation#Copy-ready mechanic contract\|the mechanic contract]] to clarify the intended rule.

## Check which explanation the player is using

A player repeatedly operates an inactive console. They might think it controls the wrong machine, believe it needs a longer hold, or expect a delayed result. Each explanation suggests a different fix.

Use a small situation in which two plausible explanations would predict different results. Observe what the player expects before making the change. If they know exactly what should happen but the input isn't accepted, inspect the system before changing the lesson. The [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Relay Workshop example]] introduces this kind of test.


## Use a contrasting case to distinguish two plausible causes

Players regularly miss a jump between two platforms. One explanation is that the jump distance is too demanding. Another is that the landing platform is hard to distinguish from the background. Increasing jump distance and highlighting the platform simultaneously may improve success without revealing which problem mattered.

Create contrasting conditions while preserving the relevant traversal rules.

| Condition | What changes |
|---|---|
| Baseline | Original platform and jump |
| Readability candidate | Landing platform is easier to distinguish |
| Tuning candidate | Jump is more forgiving |
| Combined candidate | Both changes |

Record where players aim, when they initiate the jump and whether they reach the intended platform. A player who jumps toward the wrong surface presents a different problem from one who aims correctly but consistently falls short.

```mermaid
flowchart TD
    A["Observed missed jump"] --> B{"Intended landing identified?"}
    B -->|Unclear| C["Investigate readability"]
    B -->|Yes| D["Inspect execution and constraints"]
    C --> E["Test contrasting candidate"]
    D --> E
    E --> F["Review behavior and outcome"]
```

The diagram organizes an investigation, not an automatic diagnosis. Aiming can be affected by control mappings, camera behavior and other variables. The two causes may also interact: a readable platform can help a player time the jump.

Keep the original scenario available and check whether the candidate improves the intended decision without making unrelated traversal problems worse. See [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting|movement tuning]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]].

## Interactive exercise: choose the next investigation

A playtest records that players were hit while trying to dodge. That observation does not establish whether they recognized the attack, chose the wrong defense, pressed too late or encountered an implementation issue.

```play-lab
playtest-interpretation
```

Select the next step. Separately observing recognition and execution can help distinguish plausible explanations before choosing a tuning change. It is not the only valid investigation; an input trace or a controlled cue comparison may also help. The exercise favors gathering discriminating evidence over prematurely committing to a particular fix.

## Further reading

- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).
- Pejman Mirza-Babaei, [*Reporting user research findings to the development team*](https://academic.oup.com/book/26677/chapter-abstract/195460088) (2018), in *Games User Research*.

For movement-related symptoms, [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement tuning]] identifies which character, camera and control values might help isolate the cause.

When an NPC fails to move or act, trace [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]], [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decision selection]] and [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|navigation]] separately.

## Exercise: identify evidence that would change your next action

The interpretation exercise asks what to investigate when players are hit while attempting a dodge. After selecting an answer, the tool now explains the distinct evidence that would support a recognition or execution problem.

For a real test, create a record with the identifying cue, first defensive input, eligibility result, contact and recovery. Compare an attempt where the player never identifies the attack with one where they identify it but cannot execute the defense.

The appropriate next change may differ even when both players take damage. Record what would disconfirm your preferred explanation before modifying the feature. See [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|research questions]].
