---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/onboarding-and-first-time-player-experience/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on the first-time player experience and teaching a game through play.

A new player starts the game and receives six messages about upgrades, currencies, movement, crafting and missions before they've done anything useful. None of the messages are wrong. The player simply doesn't have a reason to care about most of them yet.

Onboarding is the process of helping someone become capable of participating in the game. It includes the first visit, the first decisions and the introduction of unfamiliar systems later on.

## Teach at the point of need

Start with the action the player needs soon. Give them a situation where they can try it, see the result and use it again. A message explaining a dash may be useful immediately before a gap that can be crossed with a dash. A message about an upgrade system that won't matter for another hour is harder to retain.

| Stage | Example |
|---|---|
| Establish a goal | Reach the far side of a room. |
| Introduce a new action | Show the mapped dash input. |
| Give safe practice | Cross a short gap with low failure cost. |
| Test transfer | Offer a different route where dashing helps. |
| Reintroduce when needed | Provide a reminder or reference after a long absence. |

Don't assume that completing the tutorial means understanding the mechanic. A player might follow a prompt without knowing why it worked. Test whether they can make the same decision in a new situation without the prompt.

A teaching sequence creates a low-risk place to practice before asking the player to apply the rule under pressure.

```mermaid
flowchart TD
    A["Introduce a need"] --> B["Show an available action"]
    B --> C["Let player try in safety"]
    C --> D["Communicate outcome"]
    D --> E["Apply in a new situation"]
    E --> F{"Understood?"}
    F -->|"Not yet"| C
    F -->|"Yes"| G["Combine with another rule"]
```

## Support different starting points

Experienced players may want to bypass a basic lesson. New players may need more time, another example or an explanation of conventions the team considers obvious. Design the tutorial so that a skip doesn't silently omit a requirement needed to progress. Make controls, help and accessibility settings available before they are needed.

Test the complete first-time path, including startup, input choices, settings, profile creation where relevant, and the first meaningful gameplay decision. A player blocked in a menu never reaches the clever tutorial room you built.

See [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|Teaching Mechanics Through Level Design]], [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|Teaching Puzzle Mechanics]], [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]] and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game Usability Testing]].

Teaching someone the game does not automatically teach them community expectations. See [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]] and [[Game Design/Social and Community Systems Design/Mentorship and Helping Systems\|Mentorship and Helping Systems]].

## Teach a rule without requiring blind obedience

A player learns that a dash can cross a gap. If the only way forward is to press Dash when a prompt appears, completion establishes that the player followed the prompt. It doesn't show that they understand what the dash is for.

Build a safe introduction, then offer a second situation where the player needs to recognize the opportunity themselves. For example, they could choose between a short walking route and a faster dash route. Later, introduce a hazard that makes timing matter.

| Learning stage | What to observe |
|---|---|
| Demonstration | Can the player identify the action and input? |
| First attempt | Do they understand the result? |
| Transfer | Can they choose the action in a new situation? |
| Combination | Can they use it alongside another rule? |
| Recovery | Do they know how to retry or find help? |

Offer a hint after evidence of confusion, rather than immediately performing the decision for the player. The exact trigger depends on the game. Someone reading the room may be thinking rather than stuck.

## Support players returning to unfamiliar mechanics

A person might skip the tutorial because they played an earlier version. If controls or rules changed, they need a way to discover the difference. Keep a reference or optional practice area available. Restore appropriate settings and show the actual mapped inputs.

Test both a fresh account and a returning account with old equipment and progress. Use [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]] and [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention\|Cognitive Load and Attention]].

## Teach the role by giving the player a useful responsibility

An introductory mission for Marsh Warden could teach every button through a list of instructions. It could also give the player one small job that requires those buttons for a useful reason.

Place a reed grazer beside a practice crossing and another resident on the safe side. Explain what a lure does, show an observable reaction and let the player choose where to place it. Make a mistake recoverable. For a later crossing, remove the placement suggestion while keeping the creature behavior consistent.

| Stage | Assistance |
|---|---|
| Demonstration | Show the relationship between a sound and a creature's movement |
| Guided attempt | Explain the tool controls and show valid placement positions |
| Independent attempt | Preserve the signs, remove the answer |
| Recovery | Let the player observe an unsuccessful approach and try another |

The teaching sequence should distinguish the ability to operate the tool from the ability to use it well. A player who cannot understand a placement preview needs interface help. A player who can place tools but hasn't learned the creature rule needs a different kind of practice.

If the player never makes a decision until the third hour of the game, the first experience may teach them that the warden simply follows instructions. They may not realize the later game expects independent judgment.

Test with newcomers and people familiar with the genre. Offer useful assistance without assuming that everyone needs exactly the same explanation.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|the game UX practice exercise]].

### Separate prompted success from independent transfer

A fictional onboarding lesson asks the player to redirect power from a lamp to a lift. During the first activity, a prompt identifies the correct switch. During a second activity, another device needs power, but its layout differs. The second task preserves the same underlying power rule without identifying the switch.

Imagine twelve participants complete the guided activity. Nine independently solve the second task, two solve it after a reminder about the power rule, and one does not complete it.

| Result in second task | Count |
|---|---:|
| Independent solution | 9 |
| Solution after reminder | 2 |
| No solution | 1 |

Independent transfer is 9/12, or 75%. Total completion with the available assistance is 11/12, or approximately 91.7%. These fictional figures answer different questions and are not production acceptance targets.

Investigate the reason for each assisted result. A participant may understand the power relationship but fail to identify the new switch. Another may know which switch is available but misunderstand why the original device loses power. The appropriate revision differs.

Keep accessibility supports available in both tasks. Removing a required access aid is not a valid way to measure independent understanding. Remove only the guidance whose purpose was to teach the decision being evaluated.

The goal is to learn whether the player can apply the rule in another useful situation, not whether they can remember the exact sequence of buttons from the tutorial.

## Test whether prompts can be removed

A prompt that highlights the correct button can help a new player get started, but a sequence of prompts may be doing all the planning for them. Give the player a small unprompted decision after a guided action. Keep necessary accessibility cues available. Removing a control label isn't the same as removing the answer to a problem.

A player who can't remember a button assignment may understand the mechanic perfectly. See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Testing Player Understanding]] for gathering evidence of rule knowledge without grading a player's ability to recall your preferred controls.

## Interactive exercise: guided action versus transfer

Complete a guided shape-matching task, then apply the same rule to a different target without the answer being supplied. The first task names the correct action; the second retains the rule and target but removes the answer prompt.

```play-lab
onboarding-transfer
```

This tiny demonstration illustrates the difference in task structure. It is not a measurement of learning: the rule remains visible, the task is trivial and repeated attempts are allowed. In a playtest, record independent first attempts and distinguish remembered instructions from understanding. Retain required accessibility support.

For a guided project exercise, use the [Onboarding Workbook](/game-design/workbooks-and-tools/pre-production/onboarding-workbook/) to define learning requirements, plan teaching and assistance, investigate transfer and produce a Player Onboarding Brief.

## Further reading

- Celia Hodent, [*The Gamer's Brain, Part 2: UX of Onboarding and Player Engagement*](https://www.gdcvault.com/play/1023231/The-Gamer-s-Brain-Part), GDC (2016).
- Celia Hodent, [*The Gamer's Brain*](https://thegamersbrain.com/) (2017).

For the broader update context, see [[Game Design/Live Game Design and Operations/Live Game Design Fundamentals\|Live Game Design Fundamentals]].

## Exercise: vary the transfer task instead of repeating the answer

Complete the guided shape exercise and then the independent target. Reset and repeat. Notice that a repeated run can become a memory test rather than a fresh assessment of rule learning.

For a production tutorial about matching shapes, construct three transfer tasks: a new target with the same controls, a different arrangement of the available choices and a gameplay situation where the rule is useful without a direct instruction.

Record the first independent choice, whether the player asks for help and whether they can explain the rule. Retain accessible control labels and any necessary accommodations. Removing answer prompts is not the same as removing all information.

If the first task succeeds but the third fails, inspect whether the game communicates when the rule applies. See [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models|player learning]].

## Distinguish a successful first attempt from a successful assisted attempt

A fictional tutorial teaches players to route power from a generator to a machine. Twelve participants then attempt a different arrangement using the same rule. Seven solve it on their first independent attempt. Three more solve it after a rule reminder, one solves it after the correct connection is highlighted, and one does not complete the task.

| Outcome | Participants |
|---|---:|
| Independent first-attempt success | 7 |
| Success after rule reminder | 3 |
| Success after answer prompt | 1 |
| No completion | 1 |

The final completion rate is 11/12, or approximately 91.7%. Independent first-attempt success is 7/12, approximately 58.3%. Both describe the fixture accurately, but only the second describes first-attempt success without instructional assistance.

The distinction helps locate a teaching problem. Players who succeed after a rule reminder may need better recall or communication of when the rule applies. Players who need the answer highlighted may require another learning opportunity. Neither interpretation is established by the counts alone; investigate their actual reasoning.

Keep required accessibility features and ordinary control information available throughout. A screen reader, remapped input or readable control label is not an answer prompt. Define the instructional assistance being varied before observing the task.

Record the initial response, assistance requested or supplied, subsequent response and the player's explanation. Avoid counting repeated attempts as additional participants. The existing shape-transfer exercise demonstrates how prompted and independent tasks differ, not how much real participants learned.

Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|Testing Player Understanding]] for evidence of rule application and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing|Game Usability Testing]] to distinguish an execution barrier from a learning problem.
