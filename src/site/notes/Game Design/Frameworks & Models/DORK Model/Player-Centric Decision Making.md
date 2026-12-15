---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/player-centric-decision-making/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page is a foundation for player research and design decisions. More research methods and case studies are planned.

Player-centric design means making design decisions with a working understanding of the people who are going to play the game. It doesn't mean designing a game by committee or giving players everything they ask for. [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observation]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|player interviews]] help you develop that understanding without asking players to design the solution.

Under Deliberate Design in the [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]], the intended experience gives you direction and player research helps you find out whether you're getting there. If the two disagree, you need to understand why before deciding what to change.

## Understand the audience

Start with the experience you're trying to make. Who might want it, what do they bring to the game, and what might get in their way?

| Factor | What to learn | What not to assume |
|---|---|---|
| Age | Reading level, content suitability and relevant life circumstances | Older players avoid difficult games or young players prefer action |
| Gender | Whether your presentation or research is excluding part of your audience | Gender determines preferred mechanics or themes |
| Region and language | Language, cultural context, payment and connectivity needs | Everyone in a region shares the same tastes |
| Experience | Familiarity with controls, systems and genre conventions | A player new to this genre is new to gaming |
| Platform and setup | Input devices, display distance, performance, accessibility needs | Every PC player uses a mouse or every console player plays on a TV |
| Play habits | Session length, interruptions, social context and reasons for playing | Time available indicates commitment or skill |

Demographics can be useful when recruiting for a study, considering content suitability or understanding barriers. They're usually a poor substitute for observing how people actually play. A retired player could be an expert at competitive shooters. A teenager might want a quiet building game. Design around needs and behaviors you have evidence for.

## Preferences, goals and conventions

People play for different reasons. Some enjoy mastery, exploration or expression. Others are looking for social interaction, a story or a way to relax. Even the same person can want different experiences on different days.

Look at preferred activities (planning, fighting, solving puzzles), preferred game structures (session-based multiplayer, long campaigns), fictional themes and the context of play. A science fiction setting isn't necessarily a shooter, and someone who likes strategy games might also enjoy action games.

[[Game Design/Frameworks & Models/Emotioneering Model/Exploring and Identifying Player Motivations and Goals\|Exploring and Identifying Player Motivations and Goals]] and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] help identify what the player is hoping to get out of the game. [[Game Design/Frameworks & Models/DORK Model/Navigating Genre Conventions\|Navigating Genre Conventions]] covers the knowledge they might bring into it.

A familiar control or interface may help an experienced player get started. It may mean nothing to someone who's never played that sort of game. Familiarity isn't the same as accessibility. Offer sensible onboarding, alternative inputs and readable signals. See [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]].

## Four example audiences

The examples below are hypothetical design briefs, not claims that all players on a certain platform or in a particular market behave the same way.

### A mobile puzzle game for short sessions

Suppose research suggests that most of your intended players want to solve one or two puzzles while commuting or waiting for something. Tap and swipe might be appropriate controls, with alternatives for gestures that are hard to perform. Levels can fit short sessions, and the game can preserve state when interrupted.

Introduce rules through actual puzzles rather than a lengthy tutorial. Test whether the difficulty curve stays interesting after the first hour. Art direction might be playful, but the colors and readability should fit the theme and devices, not a stereotype about mobile players.

A free-to-play model with optional purchases may fit the business plan, but it isn't a requirement of the platform. If purchases offer convenience, check that the base game isn't deliberately tedious to make the convenience attractive. Cosmetic purchases and a one-time price are other possibilities.

### A demanding PC game for systems enthusiasts

For an audience that enjoys studying complex systems, provide meaningful interactions among those systems and tools that help players understand them. High difficulty can be part of the experience without an intimidating interface or unexplained controls.

Customizable bindings and sensitivity are useful whether people use a keyboard and mouse, controller or another device. Test the depth of decision making, not just the number of stats and buttons.

A dark dystopian setting might fit a particular fantasy, but its popularity needs evidence. A one-time purchase, expansion model or other business arrangement needs to support the audience's expectations and the cost of maintaining the game.

### A family-friendly console game

Imagine a game intended for children and adults playing together. Shared-screen co-op, simple initial objectives, flexible difficulty and a way to rejoin after a mistake might be important. A complex combo system may be appropriate for one mode, but should not block the basic experience if the goal is mixed-skill play.

Test controller hand size, reading ability, dialogue, content suitability, visual readability at TV distance and what happens when one player gets ahead of another. Humor, warmth and appealing characters are possible creative choices, not mandatory art direction.

A clear purchase price or straightforward expansion model can help families understand what they're getting. Keep purchasing controls and disclosures appropriate for the intended audience. Don't make children responsible for understanding complicated spending systems.

### A competitive esports title

If the intended audience values competition and mastery, make the rules learnable and stable enough to practice. Offer responsive controls, useful configuration, a readable match state and a skill ceiling that supports improvement over time.

Ranked matchmaking, spectator support, anti-cheat measures and clear rules for competition may be important production requirements. They're not automatically necessary for every multiplayer game. See [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|Cheating & How Game Design Can Help Prevent It]].

Competitive balance isn't just a design spreadsheet. Network behavior, input differences, exploits, visual clarity and feedback all affect the experience. Work with engineering, QA, security and community teams to establish what can realistically be supported. A changing metagame (the strategies players use given the current rules and each other's behavior) isn't automatically healthy or unhealthy.

If cosmetics fund the game, ensure they don't create unfair visibility or misleading animation differences. The revenue model should not undermine the intended competition.

## Gather evidence

Stephen Boyd Davis and Christina Carini's [*Constructing a Player-Centred Definition of Fun for Video Games Design*](https://link.springer.com/chapter/10.1007/1-84628-062-1_8) (HCI 2004 proceedings, copyright 2005) describes research involving 27 players and two games. The study examines ways to investigate what players find enjoyable and the costs and limitations of the methods. It's a useful example of studying play directly, rather than treating fun as something a designer can settle by definition alone.

Different research methods answer different questions.

| Method | Useful for | Limitation |
|---|---|---|
| Interviews | Understanding goals, vocabulary and prior experiences | People don't always accurately recall their behavior |
| Surveys | Comparing reported experiences across a recruited group | Wording, sampling and non-response can skew results |
| Observed playtests | Finding misunderstandings, behaviors and immediate reactions | Small samples don't establish population-wide prevalence |
| Analytics | Seeing patterns across many recorded sessions | Data doesn't explain motives by itself |
| Community feedback | Identifying concerns, suggestions and emerging issues | The most vocal participants aren't necessarily representative |
| Personas | Sharing an evidence-based picture of different needs | Fictional assumptions can become stereotypes if not checked |

A persona is a research-based representation of a group of users with relevant needs and behaviors, not a guess at what a demographic likes. See [[Game Design/Frameworks & Models/Emotioneering Model/Creating Detailed Personas\|Creating Detailed Personas]].

Recruit people who fit your test question, including newcomers, experienced players and people whose accessibility needs matter to the game. Explain what is being recorded, get appropriate consent and avoid collecting unnecessary personal information. For research with children, involve qualified researchers and follow the applicable consent and safeguarding requirements.

## Turn findings into design decisions

Imagine players frequently leave a dungeon after dying to a particular enemy. Analytics identifies the location and frequency of the problem. A playtest suggests that players can't distinguish the enemy's blockable and unblockable attacks. An interview reveals that some players assume the shield mechanic is broken.

Reducing enemy damage might keep players alive longer, but it wouldn't address the communication problem. Revising the attack telegraph and testing it again would be a better starting point. See [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Creating and Maintaining Consistent Visual Language]].

Use a short decision record.

| Field | Example |
|---|---|
| Intended experience | Players learn to distinguish two attacks and respond accordingly |
| Evidence | Repeated misreading of attack types during observed sessions |
| Interpretation | Signals are too similar, not necessarily that the fight is too hard |
| Change | Different anticipation poses and distinct audio cues |
| Validation | Test recognition in isolation and under combat pressure |

Be careful when interpreting metrics. More playtime could indicate enjoyment, grinding, confusion or slow loading. A high success rate could indicate mastery or a trivial challenge. Define the outcome you're actually after in [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]].

## Communicate and maintain expectations

Openness, responsiveness and being known to your community matter, but they're practices that support DORK, not alternate definitions of its initials. Deliberate Design, Organic Integration, Reliable Consistency and Kairos Moments remain the four principles.

Communicate what's planned, what changed and what you're still evaluating. Don't promise every popular request or commit to dates the team hasn't agreed to. Some feedback may identify an important problem that cannot be fixed in the current release. Be clear about that distinction.

Player research is a tool for making better decisions, not a replacement for creative direction. When players disagree, come back to the intended experience, the available evidence and the cost of the proposed change. A design team has to make the call and own its consequences.

## Decide when a preference changes the design direction

Suppose players testing Marsh Warden ask for a stronger weapon. That request could mean they want a more direct combat experience. It could also mean they don't understand how to resolve a dangerous situation with their tools.

Before choosing a response, ask which problem you would be solving.

| Evidence | Possible response |
|---|---|
| Players understand tools but prefer direct confrontation | Decide whether combat deserves a larger role in the design |
| Players want to fight because observation provides no useful information | Improve the creature cues or the observation position |
| Players understand the danger but can't operate a tool | Improve the interaction before changing the game's direction |
| Players enjoy direct combat in one situation and observation in another | Investigate whether both activities contribute to the same purpose |

Player preference is evidence about the audience, not a feature request automatically added to the backlog. A combat-focused audience might not be the intended audience for a quiet field investigation game. The team can choose to serve a different audience, but should recognize the changes that entails.

Show players the actual rule variants rather than asking them to choose between feature names. A request for a weapon may be resolved by a reliable way to protect themselves while observing. If a weapon really improves the prototype, investigate how it affects the other decisions before adding a full combat progression system.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|the hybridization collision matrix]].

## Decide which audience problem to solve first

A prototype offers quick-swap equipment to help players respond to threats. During a test, five experienced players ask for a larger quick-swap menu, while three new players have difficulty finding the existing swap command. Adding six more slots might satisfy the first request while making the second problem worse.

Write down the tasks behind the requests.

| Observed task | Candidate design change |
|---|---|
| Expert switches between several prepared tools. | Test additional bindings or presets. |
| New player tries to find the active equipment control. | Test cue placement and terminology. |
| Both groups make accidental swaps during combat. | Examine input acceptance and cancellation. |

Choose which task must work for the intended audience and the current milestone. A preference count alone doesn't establish the priority. Test the changes separately so a larger menu isn't credited with resolving a discoverability problem it didn't address.

Use [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|intuitive controls]] and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|usability testing]] for the actual interaction evaluation.

## Compare the cost of the problem before counting requests

Suppose eight players request an additional equipment shortcut and two players report that they cannot finish the tutorial because they cannot find the existing equipment control. These are fictional observations from a small test, not population estimates.

The shortcut request may improve expert efficiency. The tutorial problem blocks participation for the affected players. Neither count establishes the priority without knowing the intended audience, milestone and severity of the problem.

Record the blocked task, the consequence of failure, the relevant audience and the cost of a candidate change. If the current milestone requires new players to complete onboarding independently, test discoverability first. If the game already satisfies that requirement and expert execution is the current risk, the shortcut may become the more useful investigation.

Use [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping|iterative prototyping]] to compare candidate changes and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] to avoid treating a small preference sample as a market-wide conclusion.

## Further reading

- Stephen Boyd Davis and Christina Carini, [*Constructing a Player-Centred Definition of Fun for Video Games Design*](https://link.springer.com/chapter/10.1007/1-84628-062-1_8), HCI 2004 proceedings, pp. 117–132 (copyright 2005).
- Tracy Fullerton, [*Game Design Workshop: A Playcentric Approach to Creating Innovative Games*](https://www.routledge.com/Game-Design-Workshop-A-Playcentric-Approach-to-Creating-Innovative-Games-Fifth-Edition/Fullerton/p/book/9781032607009).
- Richard M. Ryan, C. Scott Rigby and Andrew Przybylski, [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://doi.org/10.1007/s11031-006-9051-8) (2006). See the [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] for its application to player motivation.
