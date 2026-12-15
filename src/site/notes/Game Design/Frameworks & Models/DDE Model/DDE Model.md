---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dde-model/dde-model/","dg-note-properties":{}}
---

> **Status: Needs Polish.** The first three sections describe the published DDE framework. The production considerations in Sections 4-8 and the implementation checklist are Crafting Play applications, not extra pillars proposed by the authors.

A locked gate can be a line of code, a piece of environment art, a challenge the player needs to overcome, and an important moment in a story. Each discipline may describe the same gate differently. When the gate causes a problem, knowing which aspect to change matters.

Wolfgang Walk, Daniel Görlich and Mark Barrett proposed Design, Dynamics and Experience (DDE) in their 2017 chapter [*Design, Dynamics, Experience (DDE): An Advancement of the MDA Framework for Game Design*](https://link.springer.com/chapter/10.1007/978-3-319-53088-8_3). They build on #MDA, but broaden what counts as design and consider the player's experience over time more explicitly.

| Pillar | Design question |
|---|---|
| Design | What does the team directly create and change? |
| Dynamics | What happens as those things interact during play? |
| Experience | What does the player encounter, interpret, feel and think over the course of play? |

The three aren't production phases. You don't finish Design, then move into Dynamics, and finally start Experience. A designer can test the experience of a rough prototype before the art or code is finished. That experience leads to the next design decision.

The design categories belong to the same layer. Dynamics and experience develop through play, and observed experience can inform changes to the design.

```mermaid
flowchart TD
    D["Design: blueprint, mechanics, interface"] --> Y["Dynamics"]
    Y --> E["Experience"]
    E -.->|Evidence| D
```

## Use this model for a specific question

**Design question:** Which authored contribution is causing a problem in the unfolding experience?

**Practical approach:** Trace the blueprint, mechanics and interface contributions into a playable situation. Observe the resulting dynamics and compare first use with later use before assigning a change.

**Limit:** The layers are analytical distinctions, not a sequential production process.

For the next practical step, see [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration|Cross-Disciplinary Collaboration]]. This short review method is a Crafting Play application, not an additional component of the published model.

### Locate a change in the authored design and the unfolding experience

In Floodline Rescue, the player might reach the junction with no understanding of the battery's later use. The relevant problem might be in the blueprint, the implemented mechanics or the interface.

| Candidate cause | What to inspect |
|---|---|
| Blueprint | Is there an intended later opportunity to use the battery? |
| Mechanics | Is the retained resource actually available in that later situation? |
| Interface | Can the player perceive the opportunity before choosing a route? |

Hold the route costs and durations constant while comparing ways to communicate the later opportunity. Observe the actual decision and the later encounter, rather than evaluating only the junction in isolation. The player may interpret the trade-off differently once they have experienced a consequence.

DDE's Design categories are not the four elements in [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model|the Elemental Tetrad]]. Blueprint, Mechanics and Interface describe authored design within DDE; the Tetrad examines the interdependence of mechanics, story, aesthetics and technology. A single change can be investigated from both perspectives without treating their categories as exact equivalents.

This review procedure is a Crafting Play application of the published distinctions.

## 1. Design

The published framework divides Design into Blueprint, Mechanics and Interface. These are not department names. They tell us different ways a design exists.

| Published category | What's covered | Locked gate example |
|---|---|---|
| Blueprint | The planned world, rules, narrative and presentation | The town is under lockdown. The guards need a valid reason to open the gate. |
| Mechanics | Implementation of the game's abstract functionality | A permission check, interaction state, AI response and gate movement logic |
| Interface | Everything communicating the game in a perceptible form, beyond menus and HUDs | Gate geometry, guard dialogue, animation, sound and an interaction prompt |

Mechanics has a narrower, implementation-oriented meaning here than in some other models. Interface includes the presentation of the game world itself, not merely its software interface. Compare this with [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]], which treats mechanics, story, aesthetics and technology as intertwined aspects.

### 1.1 Conceptual Design

**Vision and theme.** Establish the experience you're trying to create and the world rules that support it. A fortress with careful security creates a different expectation from a welcoming village. The design of the gate should reinforce that expectation.

**Narrative framework.** Character arcs, motivations and the lore of the world belong in the blueprint when they affect play. A guard who helps a starving traveler might change the player's understanding of the faction. If the plan calls for the guard to recognize a favor, the feature needs a way to represent and communicate that relationship.

### 1.2 Mechanical Design

Identify the actual interaction, its conditions and its consequences. Innovation doesn't require a new mechanic for every feature. Sometimes a familiar interaction works in a new context.

Prototype early so you can see whether the operation creates the intended behavior. Introduce complexity when players have enough information to use it. If persuasion, bribery and disguise all open the gate, find out whether one option is so cheap that the others never matter. Balance is an iterative design task rather than a spreadsheet guarantee.

[[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework\|RMDA Framework]] is helpful when a discussion needs finer distinctions between operations and resulting behavior.

### 1.3 Visual and Audio Design

Art direction helps establish consistency, mood and readable objects. The gate's construction, guard uniforms and signage communicate its function before the player interacts. Audio can reinforce state changes or alert the player to events outside the camera.

Dynamic sound or music can respond to an encounter, but don't require a musical cue for every emotional beat. A dramatic sting may mislead the player if nothing important actually changed. Work with art and audio to determine which signals need priority.

### 1.4 User Interface (UI) Design

Interface includes the gate's material, its animation and sound, as well as any HUD prompts. A responsive menu doesn't solve an unreadable physical interaction.

Identify which feedback the player needs to form a decision, then validate it with people who haven't seen the design. Support different ways of receiving and acting on information. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]] for more practical diagnostics.

### 1.5 Technical Design

In DDE, code and the supporting technology are part of Mechanics. The design defines what must happen and what constraints matter. Engineering determines how to implement it with appropriate architecture, profiling, scalability and platform support.

For example, the designer can specify how the gate should behave if two players interact at once. Engineering can determine how the interaction is synchronized. Keep the responsibilities clear and agree on observable acceptance criteria. Modular data and reusable rules can support future features, but only introduce abstraction when the project benefits from it.

## 2. Dynamics

Dynamics describe the game in motion. A designer can change the authored pieces directly, but not every possible interaction among them.

A guard who verifies a pass can combine with a disguise system, a suspicion system and a crowd simulation. Different approaches then produce different behaviors. The team can observe those behaviors and change their underlying design. The exact sequence of actions in play isn't directly authored.

### 2.1 Player-System Interactions

Responsive controls make interaction predictable. Adaptive AI or changing environments may create new situations. A system can adapt using ordinary rules, not necessarily machine learning.

If guards respond to repeated suspicious behavior, players can learn to approach them differently. If they never understand why the response changed, the same system might feel arbitrary. Record the action, the relevant state and the response before tuning.

### 2.2 Emergent Gameplay

Systemic interactions can produce situations nobody wrote as a specific script. An alarm might draw guards away from a door, leaving an opening for a second player. That can become a player-generated story.

Ecological systems can create similar behavior through interacting needs, resources and hazards. But each additional interaction adds testing cost. Define which outcomes are desirable, which are acceptable surprises, and which break the game.

### 2.3 Player Progression

Character development, skill trees and meaningful choice change the options available over time. These changes can create new dynamics when combined with encounters and other systems.

Randomized challenges and adaptive difficulty may keep a mastered activity interesting, but don't erase learned rules without a design reason. A stealth specialist should still recognize how detection works after leveling up. See [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]] for the distinction between repeated strategic interactions and broader progression.

## 3. Experience

DDE replaces the MDA term Aesthetics with Experience. It includes a journey over time, not just an isolated feeling in response to a mechanic.

### Published components

The authors introduce the **Player-Subject**, drawing on Miguel Sicart's work. It's a conceptual player persona that operates within the game while still being influenced by the actual person's values, preferences and history. Someone might enjoy playing a fictional burglar without approving of burglary in everyday life.

They also introduce the **Antagonist**. The game, as encountered through its dynamics, can function as the counterforce to the Player-Subject. It doesn't need a literal villain. The opponent might be a puzzle, a storm or the consequences of the player's own commitments.

The chapter describes three overlapping journeys. The labels in parentheses are the authors' terminology, not literal claims about which parts of the brain perform these functions.

| Journey | Scope | Example |
|---|---|---|
| Senses (organoleptic) | What the player perceives through sound, visuals, touch and other sensory input | The gate slams shut and the controller vibrates. |
| Emotional (cerebellar) | Feelings experienced over time | Suspicion, frustration, relief or excitement |
| Intellectual (cerebral) | Decisions, thought and challenges | Working out who has the authority to issue a pass |

Player perception brings these experiences together. One player may enjoy figuring out the guard's behavior. Another may resent being stopped. Even an effectively implemented system doesn't guarantee any particular interpretation.

The game can present a challenge as a kind of story experienced through play. That doesn't mean every game needs a scripted plot. A match, an exploration route or a failed puzzle attempt can take on meaning through the sequence of events the player experiences.

### 3.1 Emotional Engagement

Moral dilemmas and emotionally significant events work when their context and consequences matter to the player. The presentation of an encounter, including weather, ambient storytelling and sound, can change its meaning without changing the underlying operation.

Make room for mixed reactions. [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]] discusses emotional complexity, and [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] offers another vocabulary for examining engagement. Neither guarantees emotion through a prescribed mechanic.

### 3.2 Player Satisfaction

Rewards might recognize progression, mastery, exploration or social contribution. Rare achievements can mark optional accomplishment, but don't assume scarcity automatically makes a reward satisfying.

Readable progress and feedback help players understand the consequences of their actions. Feedback loops between players and the development team are a separate process from the feedback that the game provides during interaction. Both can inform improvement, but they operate at different timescales.

### 3.3 Reflective Experience

After a meaningful decision, give players a chance to understand its consequences if that serves the experience. An epilogue, visible change in the world, or replay may give context to a choice.

Player-generated stories and creations can also extend the experience beyond authored events. Community sharing creates new opportunities, but also introduces moderation, attribution and discoverability work.

### A worked feature trace

Here's a hypothetical prototype that demonstrates the relationships in the three pillars.

| Step | Gate encounter |
|---|---|
| Blueprint | Player should feel clever for arranging passage without fighting. |
| Mechanics | Pass, disguise and bribery checks grant access under different conditions. |
| Interface | Signs and guard dialogue communicate restrictions and suspicious behavior. |
| Dynamics | Players repeatedly bribe the guard because money is abundant. |
| Experience | The encounter feels like paying a toll rather than outsmarting security. |
| Revision hypothesis | Make bribery carry a distinct consequence and make other routes readable. |

Test whether players understand the alternatives and why they choose them. If nobody notices the disguise option, raising the bribe cost may only increase frustration. [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] helps inspect that difference between systemic possibilities and player interpretation.

## 4. Adaptability and Evolution

The following five sections are production applications of DDE rather than a continuation of the original taxonomy. Not every game needs online services, social systems, adaptive AI or new technology. Scope them around the intended experience.

| Consideration | Production question |
|---|---|
| Content updates and expansion | Can new levels, characters or challenges fit the established rules without invalidating existing content? |
| Feature introductions | Which dependencies, saves, tutorials and existing balance assumptions will a new feature affect? |
| Player-driven evolution | Can choices alter story, world state or available opportunities in a meaningful way? |
| Player preferences | Which options, difficulties or modes help the audience play on their own terms? |
| Technological advancements | Does a new platform or technology serve a real experience goal at a sustainable cost? |
| Community feedback | What evidence points to the underlying problem rather than just the suggested solution? |
| Scalability and compatibility | What performance and supported-device constraints affect the feature? |
| Iterative development | Which hypothesis can the next prototype test? |
| Live services | Is there a sustainable staffing, moderation, maintenance and content plan? |
| Adaptive learning systems | For a serious game, does adjustment improve the learning objective rather than just task completion? |

A patch is a change to Design that may alter Dynamics and Experience. A new enemy ability can turn an established strategy into a poor option. Don't test just the new ability. Revisit the systems it affects.

## 5. Social Interaction and Connectivity

### Multiplayer and cooperative gameplay

Shared objectives, complementary roles and individual rewards can encourage cooperation. Competitive systems establish opposing incentives. Define how players communicate and what information teams need, then look for incentives to abandon or exploit teammates. [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]] helps separate formal strategic models from gameplay genres.

### Community building, communication and content

Guilds and clans can support repeated encounters and social bonds. Chat, voice, pings and group finding have different accessibility and safety requirements. Player-created content sharing and social media integration can help players discover others' work, but shouldn't require disclosing personal information to participate.

### Social challenges, events and tournaments

Team challenges and achievements can recognize cooperation. Events and tournaments may give players goals beyond progression, but require fair rules, scheduling, moderation and operational support. Avoid creating obligations that punish people for having a life outside the game.

### Player trading and economy

Trading creates opportunities to specialize but can also create scams, abuse or incentives that undermine ordinary play. Simulate and test resource creation and sinks, price visibility, transfer rules and recovery from exploit behavior before launch.

### Social impact on storylines

Group decisions may change a shared world or unlock different narrative paths. Establish who gets to decide, whether changes persist for other players and how conflicting choices are represented.

## 6. Ethical and Responsible Design

Use DDE to examine how a feature can affect people, not just how it performs in an engagement report.

| Area | Practical consideration |
|---|---|
| Fair monetization | Make prices and terms understandable. Avoid confusing costs, disguised purchases and coercive pressure. |
| Privacy | Collect only information needed for a defined purpose, with appropriate consent and safeguards. |
| Representation and cultural sensitivity | Include relevant perspectives and review characters, language and context with qualified collaborators. |
| Accessible design | Consider barriers before features are locked in, and validate changes with affected players. |
| Mental health | Avoid claims that a feature improves mental health without evidence. Provide tools for managing participation and breaks. |
| Transparent choices and consent | Explain consequential commitments and allow meaningful control over optional systems. |
| Anti-harassment and content moderation | Plan reporting, blocking, moderation, appeals and abuse prevention with the responsible team. |
| Sustainable design | Account for operating costs, energy and production workload. Don't create a live service that depends on permanent crunch. |
| Educational impact | Define learning objectives, test transfer when appropriate, and avoid treating play duration as evidence of learning. |

The designer should define intended behavior and identify risks. Legal, privacy, trust and safety, accessibility and engineering specialists need to help establish appropriate requirements for their domains.

## 7. Accessibility and Universal Design

Accessibility is a design constraint throughout Blueprint, Mechanics and Interface, not just a menu feature.

| Area | Options to consider |
|---|---|
| Inclusive gameplay | Flexible objectives, practice, adjustable challenge and support for different play styles |
| UI accessibility | Readable type, scalable text, contrast, navigation order and input focus |
| Input and motor accessibility | Remapping, hold/toggle alternatives, adjustable timing, control sensitivity and alternate input devices |
| Visual accessibility | Color-independent cues, appropriate contrast, scalable indicators and motion controls |
| Auditory accessibility | Subtitles, captions for relevant sounds, channel volume controls and visual equivalents |
| Universal design | Make broadly useful options available without requiring the player to disclose a disability. |

Test with people whose access needs differ. Work with specialists and the relevant platform requirements. No single checklist makes a game universally accessible, and some options can change gameplay. If they do, decide which contexts require consistent competitive rules and which can support personal adjustment.

Accessible practices, industry guidance and player contributions change over time. Train the team, record access decisions and revisit affected areas during updates.

## 8. Innovative Technologies and Experiences

Novel technology is only useful when it serves the design. The following are examples of decisions that benefit from a DDE-style trace.

| Technology or technique | Opportunity | Constraint to test |
|---|---|---|
| Virtual reality (VR) | Spatial interaction, physical presence | Comfort, locomotion, reach, tracking and alternate control options |
| Augmented reality (AR) | Situated interaction with the real world | Safety, tracking reliability, privacy and environmental variation |
| Artificial intelligence (AI) | Opponent behavior, procedural variation, testing or authoring support | Predictability, authorial control, performance, privacy and failure cases |
| Interactive storytelling | Story changes that respond to player choices | State tracking, content scope and conflicting consequences |

Prototype the interaction with representative hardware where possible. A novel interaction might be exciting for a few minutes, but fatigue or motion discomfort could make it unsuitable for the intended session length. Use feedback to decide what to retain. Don't equate novelty with engagement.

## Implementing the DDE

This is a Crafting Play working checklist, built around the published three pillars and the broader production considerations above.

### Understand the DDE Framework

- [ ] Establish the intended audience and experience, and explain the three published pillars.

### Identify Design Components

- [ ] Identify Blueprint, Mechanics and Interface decisions, predicted dynamics and experience hypotheses.

### Explore Adaptability and Evolution

- [ ] Decide whether the experience needs to change in response to the player or over time.
- [ ] Identify which saves, systems and content will be affected by updates or new features.

### Promote Social Interaction and Connectivity

- [ ] If social play serves the design, test incentives for teamwork, competition and communication.
- [ ] Establish the necessary community features and their associated operational and safety costs.

### Incorporate Ethical and Responsible Design

- [ ] Identify likely risks to people and consider participation controls.
- [ ] Review monetization, privacy and potential well-being impacts with the appropriate specialists.

### Embrace Accessibility and Universal Design

- [ ] Identify barriers for players with different abilities and needs before locking feature requirements.
- [ ] Evaluate visual, auditory, motor and input access with representative players.

### Explore Innovative Technologies and Experiences

- [ ] Identify whether VR, AR, AI or another approach serves a specific experience goal.
- [ ] Test the simplest useful version against a more conventional alternative.

### Seek User Feedback and Iteration

- [ ] Observe players and collect feedback throughout development.
- [ ] Record how each iteration changes the predicted dynamics and observed experience.

### Align with Educational Practices (if applicable)

- [ ] Work with subject experts to define learning objectives and relevant teaching methods.
- [ ] Provide appropriate practice and multiple ways to access instruction without assuming fixed learning styles.

### Stay Informed about Evolving Educational Trends

- [ ] Evaluate educational technology in terms of learning objectives and production constraints.
- [ ] Use relevant evidence, including appropriate analytics, without treating engagement as proof of learning.

### Consider Ethical and Responsible Design Practices

- [ ] Revisit the player impact of feature changes during production.
- [ ] Verify that pricing, privacy, consent and other safeguards still meet the project's requirements.

### Learn from Case Studies and Best Practices

- [ ] Examine comparable designs, distinguishing published evidence from retrospective analysis.
- [ ] Record failed experiments and what they taught the team.

### Engage with the Community and Stakeholders

- [ ] Consult educators, specialists, players or community representatives where their perspectives matter.
- [ ] Provide a suitable way for players to report problems and assess the game's effect in its intended context.

### Anticipate Future Directions and Adaptability

- [ ] Anticipate maintenance and supported platform changes without overbuilding for hypothetical needs.
- [ ] For learning-oriented projects, evaluate whether skills transfer beyond the immediate task when that is an objective.

[[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] provides a structure for investigating an existing design. [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] helps turn an early idea into a testable hypothesis.

## Floodline Rescue: review the experience as it unfolds

In the [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue scenario]], the player has 24 seconds to take a survivor to safety. The lift is faster but consumes a battery. The bridge takes longer and preserves it.

The blueprint describes why the station is flooding, who needs help, what's at stake and the intended choice. The mechanics define the timer, travel and battery rules. The interface includes the visible water, lift controls, survivor movement, sound and any HUD information. These are all parts of Design in DDE.

Now look at what the experience becomes over time.

| Moment | Sensory experience | Thought and possible feeling |
|---|---|---|
| Arrive at junction | Water audible below, two visible routes | Assess options, anticipate danger |
| Choose route | Battery slot or bridge entrance | Weigh resource cost against time |
| Travel | Survivor follows, water continues rising | Track progress, feel urgency |
| Reach safety | Refuge closes against water, survivor recovers | Recognize success, possible relief |

Timing matters. Suppose the survivor thanks the player before reaching refuge because a dialogue trigger fires as the route starts. That changes the sensory and emotional journey even though the rescue rules are correct. Or a long forced camera shot cuts across the decision window and prevents the player from assessing the routes.

Capture a recording of the whole sequence, not just a screenshot of the junction. Annotate when information arrives, when decisions occur and when the player reports a change in feeling. [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|The Elemental Tetrad]] helps review dependencies across disciplines, while DDE gives you a way to inspect how the authored elements turn into the experience over time. See [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|emotional journey mapping]] and [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|the cross-discipline exercise]].

## Compare the experience at different points in play

The first use of a mechanic and its twentieth use are different parts of the design problem. In Floodline Rescue, an unfamiliar battery reader can make the first choice difficult even if the route tradeoff is trivial after players learn the rule.

| Stage | Evidence to gather |
|---|---|
| First encounter | Can the player explain what consumes power? |
| Repeated encounter | Do players adapt when the power budget changes? |
| Unfamiliar situation | Can they use the same rule to plan a new route? |

Keep the underlying interaction consistent across these tests. A tutorial that solves the choice may make the first result look better without improving the later experience. Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior#Copy-ready observation record\|the observation record]] to compare outcomes at each stage.

## Apply this lens to a production problem

Trace a feature across disciplines, then review the experience that results rather than evaluating each deliverable in isolation. Try [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration#Review a feature where every part works alone\|Review a feature where every part works alone]] for a practical example. Test the result rather than assuming the model predicts it.

## Further Reading

- Walk, Wolfgang, Daniel Görlich and Mark Barrett (2017). [*Design, Dynamics, Experience (DDE): An Advancement of the MDA Framework for Game Design*](https://link.springer.com/chapter/10.1007/978-3-319-53088-8_3). In Oliver Korn and Newton Lee (eds.), *Game Dynamics*, pp. 27-45. Springer.
- Hunicke, Robin, Marc LeBlanc and Robert Zubek (2004). [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/).
- Sicart, Miguel (2009). [*The Ethics of Computer Games*](https://mitpress.mit.edu/9780262516624/the-ethics-of-computer-games/). MIT Press (publisher record; paperback edition).
- Schell, Jesse. [*The Art of Game Design: A Book of Lenses*](https://www.routledge.com/The-Art-of-Game-Design/Schell/p/book/9781138632059), third edition.
