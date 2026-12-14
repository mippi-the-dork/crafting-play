---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/accessibility-testing/","dg-note-properties":{}}
---

> **Status: Polished.** Introduction to identifying access barriers in game design. It is not a substitute for specialist accessibility review or applicable platform requirements.

A player can't react to a warning they can't perceive. They can't execute a required action if its input demands are incompatible with the way they play. Neither problem tells you whether the intended challenge is interesting. For coordination tools, see [[Game Design/Multiplayer Design/Player Communication\|player communication]] and test with voice disabled as a separate condition. [[Game Design/Puzzle Design/Puzzle Accessibility\|Puzzle accessibility]] examines the specific demands of reading clues, reasoning and manipulating puzzle objects. [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility design]] describes accommodations and where to involve relevant specialists before testing.

Accessibility testing investigates barriers that prevent people from perceiving, understanding or interacting with the game. Difficulty and accessibility overlap, but they aren't the same thing. A difficult puzzle can be accessible if a player has the information and tools needed to attempt it. [[Game Design/Combat Design/Telegraphing and Combat Readability\|Combat readability]] examines access to threat information even when other actions and effects compete for attention.

## Look at the actual gameplay task

| Barrier | Example | Test direction |
|---|---|---|
| Perception | Threat state communicated only by color | Try alternate signifiers and verify the state can be distinguished |
| Hearing | Required clue exists only in audio | Provide an equivalent cue and test comprehension |
| Motor interaction | Hold an input while repeatedly pressing another | Test the supported remapping and alternative interaction |
| Reading and cognition | Objective changes with no persistent record | Test whether a player can review and act on the current goal |
| Motion | Camera effects obscure motion or make play uncomfortable | Offer appropriate settings and verify the experience with those settings |
| Timing | Required action has an inflexible window | Test supported timing options against the design intent |

These are example directions, not a claim that one accommodation serves everyone. Ask people how they actually play and which barriers matter to them.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] helps establish consistent communication. [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game feel]] and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|wayfinding]] offer more concrete examples of interaction and spatial barriers.

## Use guidance, then test with players

Microsoft's [*Xbox Accessibility Guidelines*](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines) and [*Gaming and Disability Player Experience Guide*](https://learn.microsoft.com/en-us/xbox/accessibility/gadpeg) provide practical starting points for different barriers and interaction areas. Review the relevant guidance early and again as features develop.

A checklist can help discover missing support. It cannot establish that a particular person can complete a task with their preferred setup. Recruit people with relevant lived experience and support their participation. A simulation of a disability or a nondisabled tester turning off sound can help find some issues, but isn't a replacement for lived experience.

Don't ask participants to disable assistive technology or perform a task in a way that creates unnecessary discomfort. Let them stop, take breaks or request adjustments. See [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters\|participant recruitment]].

## Test mechanics with accessibility settings

A remapped control might work during regular movement but fail in a tutorial prompt. Reduced screen shake may remove a cue that was the only evidence of an impact. A larger interface could hide an important objective marker. Accessibility options touch game rules and feedback, not just settings menus.

Test settings during representative encounters, transitions, save/load, failure and recovery. Check that necessary cues remain available. Coordinate with QA and specialists on platform requirements and functional regression.

### Test combinations and recovery, not just isolated settings

Consider a required switch with two controls: a default hold and a supported toggle alternative. The toggle must obey the same range, eligibility and cancellation rules. A larger text setting must still show the cost and state of the action.

| Fixture | Expected behavior |
|---|---|
| Toggle, then leave range | Action cancels according to the specified rule |
| Toggle plus larger text | Cost, progress and cancellation remain readable |
| Reload after selecting toggle | Saved input preference is respected unless the player changed it |
| Cancel, then retry | No duplicate cost or stale completion |

The table is an invented functional test contract. It doesn't establish that the interaction is usable for any particular person. Test combined settings in real play, including what happens after a missed cue or interruption. Bring UX, QA and the relevant accessibility specialists into the review before committing to changes that affect supported configurations.

## Keep findings actionable and private

Record the barrier, task, conditions, impact and a proposed next test. Don't include medical details or diagnoses unless there is a necessary and appropriately consented reason. Describe a change in terms of the supported interaction.

A rare observed blocker can deserve immediate attention if it prevents access to a required action. Don't use the frequency of complaints as the only priority. See [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes\|prioritization]].

## Exercise: examine one required task

Choose an important interaction. List the information a player must perceive, the decisions they must make and the inputs they must perform. Examine whether any requirement relies on a single channel or input pattern. Design an alternative that preserves the intended challenge and test it with relevant players when possible.

## Test the same interaction with different access needs

Use the relay test map in [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]]. The goal is to recharge and restore, not to prove that the player can use one particular cue or input. Establish the supported configurations with the appropriate owners. The following is a small example set, not an accessibility certification.

| Setup | Evidence |
|---|---|
| Sound disabled | Player can identify acceptance, cancellation and completion |
| No reliance on color | Player distinguishes ready from restored |
| Supported alternate input | Same resource and gate rules apply |
| Larger supported text | Cost, progress and recovery information remain readable |

Check the actual build rather than only reading the UI mockup. QA can reproduce failures under known settings. User research can investigate the experience with participants who use relevant access options. Design, UX and responsible specialists assess the findings together. A tester using sound disabled is not a substitute for involving players with relevant access needs.

Record the barrier, setting, task and consequence. An unreadable mandatory action deserves attention even if few participants encounter it. See [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations#Keep the gameplay meaning available without sound\|the cues example]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes#Copy-ready decision record\|the decision record]].


## Test whether an accommodation preserves the intended information

An encounter warns of an attack from outside the camera's view using a directional sound. The game supports a visual alternative. A test confirms that the visual indicator appears, but that alone doesn't establish that it communicates the required information.

Identify what the player needs to know to make the decision. In this example, they need to recognize an incoming threat, distinguish its direction and have a useful opportunity to respond.

| Test condition | Evidence to examine |
|---|---|
| Audio available | Threat recognition and direction interpretation |
| Audio unavailable, visual alternative enabled | Equivalent actionable information |
| Multiple simultaneous warnings | Whether indicators remain distinguishable |
| Camera or HUD configuration changes | Whether the alternative remains visible and usable |

Work with players who use the relevant accommodation where possible. Don't assume that simulating a disability establishes the experience of people who live with it. A functional check with audio muted can identify missing information, but it is not a substitute for evaluating the supported experience with relevant participants.

The visual alternative need not copy the sound's presentation. It needs to preserve the information required for the intended decision. If it provides additional information, evaluate whether that affects the game's intended challenge rather than removing necessary access.

Record access barriers separately from ordinary mistakes. Protect participant privacy and avoid asking for medical information that is unnecessary for the research question.

See [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|accessibility design]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|understanding tests]].

## Further reading

- Microsoft, [*Xbox Accessibility Guidelines*](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines) (living developer guidance).
- Microsoft, [*Gaming and Disability Player Experience Guide*](https://learn.microsoft.com/en-us/xbox/accessibility/gadpeg) (living developer guidance).
- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).

Test supported camera and movement options with the relevant users. [[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|Motion comfort and accessibility]] covers the specific interaction concerns.

## Separate access to a decision from execution of that decision

A timing-based defense requires the player to identify an approaching attack, select a response and execute it before impact. A supported remapping option may make the input physically accessible without making the warning understandable.

Review each stage separately.

| Stage | Example evidence |
|---|---|
| Information | Player can identify the warning using supported presentation options |
| Decision | Player can distinguish the appropriate responses |
| Input | Player can issue the chosen command using their configured controls |
| Result | Player can determine whether the defense succeeded and recover from failure |

Consider a fictional test with six eligible attacks. The player identifies five warnings, attempts a defense on four of those and executes three successfully. Three successful defenses do not establish that three warnings were inaccessible. One warning was not identified, one identified warning did not lead to a defense attempt, and one attempt did not succeed.

Investigate these observations separately. Do not infer why a participant declined to act without further evidence. Review the supported accommodation with relevant participants and the responsible accessibility specialists.

See [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|opportunity records]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|accommodation design]].
