---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/elemental-tetrad-model/elemental-tetrad-model/","dg-note-properties":{}}
---

> **Status: Needs Polish.** The core model is established. The production workflows and cross-framework mappings on this page are Crafting Play applications, with further case studies planned.

A perfectly tuned combat system can still feel terrible if the animation hides when an attack becomes dangerous. A beautifully lit level can be impossible to navigate. A great story can ask players to behave in a way the reward system actively discourages.

Jesse Schell's Elemental Tetrad gives you four ways to look at these problems. In [*The Art of Game Design: A Book of Lenses*, third edition (publisher information)](https://www.routledge.com/The-Art-of-Game-Design/Schell/p/book/9781138632059), Schell describes mechanics, story, aesthetics and technology as interdependent elements of a game. None automatically gets priority over the others. His diamond diagram arranges the elements by how visible they tend to be to the player, not by importance or by the order in which a team should build them.

## Use this model for a specific question

**Design question:** Are the game's rules, story, sensory presentation and technology supporting the same experience?

**Practical approach:** Review a representative playable situation with relevant disciplines. Identify an interdependency and agree on the shared requirement before assigning implementation work.

**Limit:** The four elements are not four departments, milestones or equal-sized production budgets.

For the next practical step, see [[Game Design/Game Design Production and Collaboration/Designing with Environment Artists|Designing with Environment Artists]]. This short review method is a Crafting Play application, not an additional component of the published model.

## The four elements

| Element | What it covers | Example in a stealth game |
|---|---|---|
| Mechanics | Rules, procedures, actions, objectives, state and consequences | Guards detect movement and sound |
| Story | Events, relationships, world context and meaning | The player is an escaped prisoner |
| Aesthetics | The sensory experience, including art, sound, presentation and feel | A guard's flashlight, footsteps and suspicious posture |
| Technology | The medium and tools that make the game possible | Sight queries, audio playback, controller, engine |

Technology isn't synonymous with a game engine. A deck of cards, a board, dice and the physical space used for a real-world game belong here too. Aesthetics isn't a synonym for visual quality. It's what the game looks, sounds and feels like. Story includes the sequence of events experienced by the player, not just scripted dialogue and lore. A game doesn't need a cinematic narrative to have events that matter.

The tetrad is a **model** of the game's makeup. You can also use it as a design lens, a way to interrogate an idea from a particular perspective. The diagnostic matrices, phase gates, audits and framework bridges below are applications developed for Crafting Play. They're not additional elements of Schell's original model.

### Distinguish sensory presentation from the experienced result

The flood warning in Floodline Rescue may be communicated through water movement, sound and lighting. In the Elemental Tetrad these are aspects of aesthetics. The tension a player might experience when interpreting the warning is closer to what [[Game Design/Frameworks & Models/MDA Framework/MDA Framework|MDA]] calls aesthetics. Using the same word does not make the definitions identical.

A useful cross-element review begins with a specific disagreement. Suppose the bridge looks unsafe because its geometry appears disconnected, but the authored rules allow traversal. Inspect the intended rule, environmental story, visible route and actual collision together. A different reward does not resolve an inconsistency between those elements.

If the bridge is intentionally dangerous-looking, preserve that tone while testing whether players can distinguish danger from impossibility. Work with the relevant disciplines on a shared requirement and test it in the actual playable space.

Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model|Clarity]] if the problem recurs across multiple routes. The Tetrad helps identify the interdependent elements; Clarity helps establish a reusable communication pattern. This is an original Crafting Play comparison, not a new element of the Tetrad.

### Relationships between the elements

There are six pairwise relationships worth checking. A decision can involve any number of them.

| Relationship | Practical question |
|---|---|
| Mechanics and story | Do the available actions, consequences and incentives support the intended role? |
| Mechanics and aesthetics | Can the player perceive rules, states and outcomes quickly enough to act? |
| Mechanics and technology | Does the implementation support the required behavior, accuracy and responsiveness? |
| Story and aesthetics | Does the presentation communicate the world, events and tone? |
| Story and technology | Can the team deliver required persistence, performance, dialogue and world changes? |
| Aesthetics and technology | Can the medium deliver the intended sensory experience within the actual budget? |

A single mechanic, such as a parry, may involve all four elements. The rule defines what timing counts, animation and audio communicate the opportunity and result, the implementation detects and resolves the attempt, and the story may establish why the character fights this way. Don't assign each element to a single department and assume its dependencies are handled.

## Cross-element ripple effects

When you change something, check which other parts of the game depend on it. Not every change requires work in every other element, but you want to know which ones actually do before the team commits.

| Change | Mechanics | Story |
| --- | --- | --- |
| Switch from desktop controls to motion VR | Revisit interaction reach, precision, movement and comfort | Check what physical agency fits the role |
| Change high fantasy to post-apocalyptic survival | Decide whether magic, scarcity and abilities still fit | New setting and character goals |
| Add inventory encumbrance | Carry limits, movement and trade-offs | Does burden fit the fantasy? |
| Move from stylized art to ray-traced lighting | Test visibility and actual responsiveness | Check whether tone benefits |

| Change | Aesthetics | Technology |
| --- | --- | --- |
| Switch from desktop controls to motion VR | Readable interfaces and spatial feedback | Tracking, rendering and performance |
| Change high fantasy to post-apocalyptic survival | Palette, materials, audio mood | Asset and content production implications |
| Add inventory encumbrance | Explain weight and movement changes | State, inventory, persistence |
| Move from stylized art to ray-traced lighting | New material and light targets | Profile GPU, hardware and fallback settings |

A different visual style doesn't demand a different mechanic, and photorealism doesn't require a particular frame rate. Test the actual consequences rather than assuming they follow from the change.

Take persistent fog in a combat area. The artist may want it to establish atmosphere, the designer may need enemies readable at range, engineering may be concerned about GPU cost, and narrative may want the fog to convey a specific environmental event. Those aren't four separate problems. Agree on what the fog is supposed to accomplish, build a test with enemies and relevant hardware, and decide together which compromises serve the game.

The original *Silent Hill* on PlayStation provides a helpful observation: fog limits what the player can see while supporting unease and uncertainty. That is a useful way to examine the relationship between presentation, visibility and platform constraints. It doesn't establish what motivated every technical or creative decision made by the developers.

One concrete way to use the tetrad after a proposed change. The four elements are interdependent, not four sequential stages of production.

```mermaid
flowchart TD
    A["Proposed change"] --> B["Check all four elements"]
    B --> C["Find affected dependencies"]
    C --> D["Prototype the risky interaction"]
    D --> E["Review evidence together"]
    E --> A
```

## The alignment and balance pipeline

Start with the experience, not a prescribed order of departments. A prototype might start with an animation, a story scenario, a new input device or a rule. The starting point can change as the project develops.

| Phase | Work to do | Evidence before increasing commitment |
|---|---|---|
| Pre-production | Define intent, likely driver and major risks across four elements | Clear design goals and an initial feasibility plan |
| Prototyping | Test the riskiest dependency with appropriate fidelity | Playtest and technical evidence addressing the question |
| Production | Integrate representative content, mechanics, presentation and narrative | A playable slice that demonstrates shared standards and content cost |
| Polish and release | Review behavior under worst-case conditions and fix regressions | Target hardware measurements, readability, state and accessibility checks |

See [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Aligning Player Expectations Through Iterative Prototyping]] for deciding what a prototype should answer. A greybox (a playable space built with simple geometry) can establish movement and level proportions. It can't validate every audio, narrative or visual question. Bring the appropriate disciplines in while the change is still cheap.

Avoid optimizing one measurement in isolation. A higher frame rate is useful, but not if the fix hides gameplay information. Better visuals aren't an improvement if the player can't see an essential path. Ask what matters most in the actual scenario.

## Game examples

These are design readings of observable features, not insider accounts of the teams' priorities or private engine architecture.

**Half-Life: Alyx**

- **Mechanics:** Physical object manipulation, reloading and gravity gloves
- **Story:** Alyx's resistance against the Combine
- **Aesthetics:** Embodied interactions and spatial presentation
- **Technology and design question:** VR tracking and controllers. What must change when physical reach becomes part of the interaction?

**Elden Ring* and *Dark Souls**

- **Mechanics:** Stamina, timing, spatial positioning, recovery of dropped currency under defined conditions
- **Story:** Different worlds and reasons for recurring conflict and death
- **Aesthetics:** Enemy poses, sounds, world art
- **Technology and design question:** Input, animation and collision. How do timing and presentation communicate danger?

**Returnal**

- **Mechanics:** Mobile third-person combat, projectiles, repeated runs and alt-fire
- **Story:** Selene and a repeating cycle on Atropos
- **Aesthetics:** Projectile contrast, haptic and audio feedback
- **Technology and design question:** Housemarque's 2021 developer account describes using two stages of a DualSense trigger for aiming and alt-fire. What happens with another input device?

**Cyberpunk 2077**

- **Mechanics:** Cyberware, hacking, combat and dialogue choices
- **Story:** V, Johnny Silverhand and the biochip
- **Aesthetics:** Dense city environments, sound and interface
- **Technology and design question:** CD Projekt RED identified REDengine as the game's technology. UE5 was announced for later projects, not as the engine of the released game. How do streaming, quest state and visual density support different approaches?

The technology column is deliberately not a specification of proprietary internals. You can learn a lot from playing a game without guessing its exact networking model, collision solver, GPU particle count or timing code. A full technical case study needs the developer's own account or direct measurements.

## The player's focus changes

A beginner might be trying to understand the controls, an experienced player might be refining a combat strategy and another player might be returning for the story. These aren't universal stages where everyone moves from aesthetics to mechanics to technology.

| Element | When learning | When building experience | When pursuing mastery |
|---|---|---|---|
| Mechanics | Understand available actions | Combine rules and manage resources | Discover counters, advanced strategies and edge cases |
| Story | Understand the situation | Follow goals and relationships | Revisit outcomes or explore alternative interpretations |
| Aesthetics | Recognize signals and routes | Read patterns in busy situations | Distinguish subtle states and timing |
| Technology | Use comfortable, stable controls | Rely on consistent performance | Tune settings and evaluate responsiveness |

A player who loves narrative may remain focused on story for the entire campaign. A competitive player may care deeply about input behavior from the first match. Plan onboarding, optional detail and settings around the people playing your game, not a fixed progression of attention. See [[Game Design/Frameworks & Models/DORK Model/Player-Centric Decision Making\|Player-Centric Decision Making]] and [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]].

## Anti-patterns and pillar disconnects

| Problem | Example | What to investigate |
|---|---|---|
| Ludonarrative dissonance | A story about restraint rewards indiscriminate combat | Are incentives, character intent and the intended contradiction aligned? |
| Narrative railroading | A choice appears to permit a route that the story ignores | Does the player understand what they can influence? |
| Tech-driven gimmick | A device feature is mandatory but adds no useful interaction | Could it serve a purpose or be optional? |
| Visual-performance choke | Effects overwhelm the performance budget | Profile CPU and GPU before deciding what to change |
| Form over function | Beautiful scenery makes enemies or routes unreadable | Test signal priority, contrast and occlusion |
| Weightless impact | A strong attack gives little indication of contact | Check timing, animation, sound and state changes |

Ludonarrative dissonance refers to a perceived conflict between gameplay and narrative. It can be intentional. Railroading is about the gap between promised choice and actual control, not whether a game is linear. [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] and [[Game Design/Frameworks & Models/DORK Model/Balancing Predictability and Surprise - A Delicate Dance\|Balancing Predictability and Surprise - A Delicate Dance]] explain those distinctions.

## Greybox audit workflow

1. Record the symptom in a specific situation.
2. Trace the action, rules, state, presentation, context and implementation.
3. Test the most plausible cause rather than guessing the responsible department.
4. Make a small change and repeat the test, including related interactions.

| Playtest observation | Possible causes | First test |
|---|---|---|
| Players mash buttons | Input acknowledgment, attack windows, unclear target state | Record input-to-outcome trace and compare expected feedback |
| Players get lost | Missing landmarks, inconsistent routes, camera orientation | Test paths with recognizable blockout cues |
| Mission goals feel unimportant | Weak stakes, poor reward links, insufficient context | Play the mission with revised objective context |
| Combat feels unresponsive at peak density | CPU or GPU load, input queue, simulation, animation | Profile a busy encounter and compare timing against a quiet one |
| Players feel cheated by attacks | Hit region, unclear telegraph, buffering, intended timing | Review actual attack events and player perception, then tune for this encounter |

Don't impose universal wind-up times, hit-stop lengths, frame rates or deterministic networking requirements. The appropriate implementation depends on the game. See [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]], [[Game Design/Frameworks & Models/DORK Model/Crafting Clarity - The Art of Clear Feedback Mechanisms\|Crafting Clarity - The Art of Clear Feedback Mechanisms]] and [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]].

### Designer greybox checklist

Mechanics

- [ ] Are the core actions working and readable enough for the current test?
- [ ] Do the rules create the intended decisions and consequences?
- [ ] Are costs, restrictions and recovery rules understandable?

Story

- [ ] Does the player understand relevant goals and stakes?
- [ ] Do the events fit the intended role and scope of agency?
- [ ] Does the space support the planned environmental storytelling?

Aesthetics

- [ ] Are paths, meaningful objects and threats distinguishable?
- [ ] Can the player recognize important states at the intended distance and pace?
- [ ] Does feedback communicate action and outcome through usable channels?

Technology

- [ ] Does representative content meet the agreed performance and stability targets?
- [ ] Are input, timing and control options suitable for the intended activity?
- [ ] Do physics, AI, persistence and networking behave as required in supported configurations?

## Connections to other frameworks

The tetrad doesn't have to replace another framework. It asks a different question from each. The following bridges are Crafting Play suggestions, not formal mappings published by the original authors.

| Framework | How to use it alongside the tetrad |
|---|---|
| [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] | Examine actions, gameplay and experience, then check which elements support each |
| [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] | Design shared signals, gameplay components and rules so the elements communicate reliably |
| [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] | Explore which instincts and emotions an interaction might call on, then test whether the elements support them |
| [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] and [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework\|RMDA Framework]] | Trace relations between formal rules, play behavior and experience. MDA's aesthetics refers to experiential responses, not just audiovisual presentation |
| [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] | Investigate whether the game supports autonomy, competence and relatedness rather than assuming a particular element satisfies them |
| [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]] | Consider motivational design patterns and their consequences without assigning each drive to a single element |
| [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]] | Develop and test emotional objectives across the four elements |
| [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] | Review deliberate intent, integration, reliable rules and timing across disciplines |

For example, a cooperative rescue mechanic might support relatedness through shared goals, communication and mutual assistance. That requires the mechanics, story, presentation and technology to work together. No single element is responsible for creating the feeling.

## Lenses for a design review

Schell's Lens of the Elemental Tetrad invites designers to consider the four elements together. Use the questions below as local extensions of that lens, not as a numbered list of Schell's published lenses.

| Review lens | Question |
|---|---|
| Tetrad | Do all four elements support the intended experience? |
| Mechanics | What does the player do, and what changes because of it? |
| Story | What gives the action context or meaning, if needed? |
| Aesthetics | What can the player perceive, and how does the action feel? |
| Technology | What does the medium make possible, and where are the limits? |

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] or [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] to record unresolved dependencies, the evidence needed and who owns the next test.

## Floodline Rescue: align all four elements before tuning

The [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue prototype]] gives the player 24 seconds to evacuate a survivor. The lift takes 12 seconds and consumes a battery. The bridge takes 18 seconds and preserves the battery.

Say the bridge is presented as a broken structure because the art team received an earlier version of the level layout. The mechanic allows passage and the player believes it doesn't. That is not a reason to increase the reward for crossing.

| Element | What must agree with the design |
|---|---|
| Mechanics | Both routes permit the survivor to travel under the specified costs and timing. |
| Story | The station's condition explains why each route is available or restricted. |
| Aesthetics | The bridge looks passable, and the lift communicates its power requirement. |
| Technology | Navigation, collision, interaction and timekeeping support both routes. |

Invite the relevant disciplines to review the junction together. The level designer owns the spatial design, but may need a programmer to investigate survivor navigation and an environment artist to correct the broken-looking bridge. The narrative designer can establish what the survivor knows without turning dialogue into the only source of essential information.

Don't assume every discrepancy is a conflict. A route can look dangerous and still be usable. If the player needs to distinguish danger from impossibility, the game must support that distinction.

Use [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM]] to examine the player's interpretation and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] to establish reusable cues. Schell's four elements give you a way to notice the dependency before assigning work. The [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|cross-discipline practice exercise]] is a good way to rehearse this kind of review.

## Apply this lens to a production problem

Use a representative playable slice to inspect whether mechanics, story, aesthetics and technology support each other. Try [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices#Choose the readiness question before adding polish\|Choose the readiness question before adding polish]] for a practical example. Test the result rather than assuming the model predicts it.

## Further reading

- Jesse Schell, [*The Art of Game Design: A Book of Lenses*](https://www.oreilly.com/library/view/the-art-of/9781466598645/), second edition, chapter The Game Consists of Elements, especially the four basic elements and Elemental Tetrad discussion. Chapter 5, pp. 51-53, Figure 5.3 and Lens 9.
- Robin Hunicke, Marc LeBlanc and Robert Zubek, [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/) (2004).
- Housemarque, [*How Housemarque Created Returnal's Immersive DualSense Controller Effects*](https://blog.playstation.com/2021/05/13/how-housemarque-created-returnals-immersive-dualsense-controller-effects/) (2021).
- CD Projekt RED, [*New Witcher Saga Announced. CD PROJEKT RED Begins Development on Unreal Engine 5 as Part of a Strategic Partnership with Epic Games*](https://www.cdprojekt.com/en/media/news/new-witcher-saga-announced-cd-projekt-red-begins-development-on-unreal-engine-5-as-part-of-a-strategic-partnership-with-epic-games/) (2022).
