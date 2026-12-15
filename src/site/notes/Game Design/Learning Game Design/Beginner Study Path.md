---
{"dg-publish":true,"permalink":"/game-design/learning-game-design/beginner-study-path/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with a practical exercise or study activity.

This is a practice route, not a course with a required number of weeks. Work at the pace that lets you build something and learn from it. You can use paper for most of these assignments. Use an engine when movement, timing or physical space is the question.

## Stage 1. Describe the rules

Pick one game you know. Write down three actions, the rules that govern them, a goal and what a player might do to pursue it. Use [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE]] and [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA]] to distinguish authored rules from behavior and experience. Don't treat the intended experience as a proven result.

**Make:** A one-page breakdown of one action, its eligibility, its effect and its feedback. Read [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|mechanics and game state]].

## Stage 2. Build one interaction

Create a door, switch, weapon or puzzle piece. Give it a meaningful condition, a successful result and a failure result. Use [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|player actions]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|feedback]].

**Make:** A paper or engine prototype with a test case for success, failure and cancellation. If the feature involves moving through space, read [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] before building levels.

## Stage 3. Design a space and a repeated activity

Use [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|gameplay loops]] to identify the activity players repeat. Put the interaction into a small level with a teaching moment, a choice and a payoff. Read [[Game Design/Level and Encounter Design/Greyboxing and Blockouts\|greyboxing]] and [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|teaching through level design]].

**Make:** A greybox or map with an expected route and an alternate route. Check that the player knows what they can do.

## Stage 4. Add a meaningful trade-off

Give the player a limited resource or two valid strategies. Try [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Signal Station]], [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|trade-offs]] and [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|balance models]]. Use [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|game math]] as needed.

**Make:** A table of rules and three contrasting play sequences. Identify an advantage and a cost for each choice.

## Stage 5. Test the actual experience

Use [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|research questions]] to identify one assumption. Watch one or more people play without coaching. Record what they did, not just what you hoped they would do. Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]] and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|root causes]].

**Make:** A short test record, one justified change and a second test. A small sample can reveal problems, but it won't establish how everyone will play.

## Stage 6. Connect the disciplines

Try the [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|Signal Crossing]] exercise. Combine movement, spatial decisions, resources, feedback and state. Record a small feature contract and a test result.

If you want to specialize, choose one path from here.

| Interest | Where to go |
|---|---|
| Movement and action | [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera Movement and Traversal Design]], [[Game Design/Combat Design/Combat Design\|Combat Design]] |
| Places and encounters | [[Game Design/Level and Encounter Design/Level and Encounter Design\|Level and Encounter Design]], [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]] |
| Systems and balance | [[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|Advanced Systems and Economy Design]], [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]] |
| Story and character | [[Game Design/Narrative and Quest Design/Narrative and Quest Design\|Narrative and Quest Design]], [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]] |
| Puzzles and generation | [[Game Design/Puzzle Design/Puzzle Design\|Puzzle Design]], [[Game Design/Procedural Content Design/Procedural Content Design\|Procedural Content Design]] |
| Shared play | [[Game Design/Multiplayer Design/Multiplayer Cooperative and Competitive Design\|Multiplayer Design]] |
| Implementation and tools | [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]], [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]] |
| Player understanding | [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design\|UX, UI and accessibility]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] |

If your first project is getting too large, return to one smaller interaction. You can learn more from a tiny feature you can actually test than from a large design document that never becomes playable.

## Turn each stage into a practice session

You don't need a timetable that promises you'll be a designer after six weeks. Set aside a manageable session for one problem, and give yourself a way to know whether you've made progress.

| Session | Work to do | Evidence to keep |
|---|---|---|
| Understand | Describe the rule and predict an outcome | Rule table or sketch |
| Build | Make the smallest playable version | Build, paper rules or spreadsheet |
| Check | Try the stated boundaries and failure conditions | Test cases and observations |
| Change | Improve one thing based on evidence | Before and after comparison |
| Transfer | Use the same concept in a different problem | Second example and your reasoning |

This approach is inspired by focused practice rather than just accumulating hours. K. Anders Ericsson, Ralf Th. Krampe and Clemens Tesch-Römer's *The Role of Deliberate Practice in the Acquisition of Expert Performance* (1993) examines structured practice aimed at improving performance. It doesn't establish a universal number of hours needed to become a game designer. If you can, have a more experienced designer review the actual work and suggest a specific next challenge.

```mermaid
flowchart TD
    A["Pick a skill"] --> B["Attempt a small problem"]
    B --> C["Compare with expected result"]
    C --> D["Get useful feedback"]
    D --> E["Revise and try again"]
    E --> F["Apply it to another problem"]
```

## Check whether you're ready to move on

For Stage 2, imagine you're building a locked door. You might get the door working on the first attempt, but can you describe what happens when the key is absent, another request arrives while it's opening or the player cancels? Those are opportunities to learn, not reasons to keep adding features forever.

- [ ] I can explain what the feature is meant to do for the player.
- [ ] I can describe the success and failure conditions without opening the editor.
- [ ] I have a small example that another person can try.
- [ ] I've tested an edge case, a situation at the boundary of my rule.
- [ ] I can identify what I would improve and why.

Adapt this list to the work you're doing. For a paper model, a valid action sequence can be enough to verify the rules. For a movement mechanic, you'll want a playable build and evidence of how it feels.

Try explaining the feature aloud without relying on your notes. If you can explain it but can't build it, work on the implementation gap. If it works but you can't explain why players behave a certain way, use [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|a focused research question]]. If you can support both, try [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|Signal Crossing]].

## Learn to ask for feedback

Instead of sending someone a build with "What do you think?", give them a specific context.

For example, tell another designer that you're testing whether a player recognizes a locked route before reaching the gate. Ask them to watch someone play, or ask them to review when the cue becomes available. Don't explain the answer to the player beforehand.

Record the feedback as an observation or question, not a command to implement somebody else's suggestion. A player might request a map marker because the route is hard to recognize. A designer's job is to investigate that problem, not blindly add the marker. See [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|diagnosing root causes]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|design reviews]].

See [[Game Design/Learning Game Design/Learning Game Design\|Learning Game Design]] for suggested starting points.

If you want to study what happens after launch, start with [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] and practice with [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Live Game Design Practice Exercise]].


To study how players affect one another, start with [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] and try [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|Social Design Practice Exercise]].

## Keep a small record of what your prototype taught you

At the end of each practice session, write down the intended behavior, the result you observed and the next question. Include one rule or assumption that changed during the work.

A useful record might say: players could reach the exit but repeatedly missed the shortcut; changing the marker made the shortcut visible without changing movement rules; the next test is whether players understand its resource cost.

A finished prototype is useful, but so is a discarded version that helped you identify a better design. Keep enough evidence to explain why you changed direction. Avoid turning the record into a long production document when a few sentences and a screenshot establish the result.

See [[Game Design/Game Design Production and Collaboration/Iterative Design in Production|iteration]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes|prioritization]].

## Practice transferring a skill to a different problem

Completing a guided exercise establishes that you can work through that exercise. It does not yet establish that you can recognize the same design problem elsewhere.

After completing a stage, create a small variation that changes the context but preserves the principle you are practicing.

| Original exercise | Transfer task |
|---|---|
| Describe a door interaction | Describe how a crafting request is accepted or rejected |
| Tune a jump | Tune the response of a vehicle's steering input |
| Build two routes to an exit | Build two ways to acquire a required resource |
| Compare resource trade-offs | Compare time and tool expenditure for a repair |
| Observe a player learning a rule | Observe a different player applying a learned rule in a new situation |

Write your prediction before consulting the original exercise. Identify which parts of the old solution still apply and which assumptions no longer hold. A jump's useful acceleration profile, for instance, is not automatically a useful steering response.

If the new task is too difficult to complete, reduce its scope rather than returning to an unrelated tutorial. You can compare two steering curves on a simple test surface without building a racing game.

Keep a short record of what you transferred, where the analogy broke and what you would test next. This provides a more useful basis for selecting your next assignment than the number of chapters you have finished.

Use [[Game Design/Learning Game Design/Interactive Design Tools|interactive design tools]] for bounded practice and [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise|Signal Crossing]] when you are ready to investigate several connected disciplines.

## Copy-ready practice record

```
Skill to practice:
Small task and starting conditions:
Prediction before testing:
What I changed:
Observed result:
What the result does and does not establish:
Transfer task in a different context:
Next question:
```

Fill in the prediction before revealing a solution. If the result differs, explain which assumption failed rather than replacing the original prediction. Reuse the record on a second exercise and compare the underlying principle. Start with [[Game Design/Learning Game Design/Interactive Design Tools#Turn an interactive exercise into a useful experiment|guided practice routes]].
