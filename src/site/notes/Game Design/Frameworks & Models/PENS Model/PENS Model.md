---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/pens-model/pens-model/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page explains published research on need satisfaction in games, with Crafting Play design applications and informal audit prompts.

PENS stands for Player Experience of Need Satisfaction. It's a way to understand why playing a game can feel personally satisfying, even when the tasks themselves are difficult. A player might spend an hour failing a boss fight and still want another attempt because each attempt teaches them something. Another player might win a fight without ever feeling responsible for the outcome. [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Measurement limits]] is a useful companion when interpreting measures of player experience. [[Game Design/Multiplayer Design/Social Systems and Player Behavior\|Social systems]] examines how group features can support or interfere with relatedness. [[Game Design/Puzzle Design/Puzzle Design Fundamentals\|Puzzle design fundamentals]] offers a practical context for examining competence without assuming every solved puzzle produces satisfaction.

Those are different experiences. The number of wins won't tell you which one happened.

Richard M. Ryan, C. Scott Rigby and Andrew K. Przybylski applied Self-Determination Theory (SDT) to video games in their 2006 paper [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://doi.org/10.1007/s11031-006-9051-8). PENS builds on three psychological needs from SDT: autonomy, competence and relatedness. Research on games links satisfaction of these needs with outcomes such as enjoyment and intention to play again. That doesn't mean the model predicts everyone's behavior or guarantees retention. [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward design]] examines how a reward can support a choice or make a player feel obliged to repeat an activity they dislike.

Use PENS alongside the [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] when you want to investigate why a particular mechanic and its resulting player behavior feel rewarding. Where MDA helps trace the relationship between mechanics, dynamics and aesthetics, PENS provides a specific psychological lens.

## Use this model for a specific question

**Design question:** Does the player experience a meaningful choice, growing competence or connection?

**Practical approach:** Choose one need-related question and distinguish the opportunity provided by a feature from the experience reported by the player. Compare observations and responses to a suitable measure.

**Limit:** Counting choices, wins or teammates does not measure need satisfaction.

For the next practical step, see [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|Testing Player Agency]]. This short review method is a Crafting Play application, not an additional component of the published model.

### Separate a design opportunity from its reported effect

In the shared rescue, a choice between two feasible routes creates an opportunity for autonomy. It does not establish that the player experiences autonomy. A player might believe one route is mandatory, prefer assistance with the decision or endorse a prescribed route because it fits their own goals.

| Design opportunity | Observation to retain | Experience question |
|---|---|---|
| Route choice | Which options the player recognized | Did the player feel able to act in accordance with their own intentions? |
| Learnable traversal | Whether a plan worked as expected | Did the player feel effective in carrying it out? |
| Meaningful cooperation | How the survivor or teammate responded | Did the player experience a meaningful connection? |

These are informal prompts, not PENS questionnaire items or a numerical scale. A failure to observe a behavior is also not evidence of need frustration. Use an appropriate measure if you intend to compare psychological constructs, and report its scope.

[[Game Design/Frameworks & Models/GameFlow Model/GameFlow Model|GameFlow]] can help review conditions for enjoyment in the build, while [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|agency testing]] can investigate the specific choice. Neither replaces the assessment of experienced need satisfaction.

## Need satisfaction and need frustration

A useful distinction from later SDT research is that a need can be poorly satisfied without being actively frustrated. A quiet single-player puzzle might offer very little social connection. That's different from a team game where teammates routinely humiliate the player.

| Need | Satisfaction | Low satisfaction | Active frustration |
| --- | --- | --- | --- |
| Autonomy | I wanted to approach it this way. | I didn't see much opportunity to make my own decisions. | I felt pressured into playing a way I didn't want to. |
| Competence | I could understand the challenge and improve. | I wasn't sure I was getting better. | The game repeatedly made me feel incapable or powerless. |
| Relatedness | I felt accepted and connected to others. | I didn't feel particularly connected. | I felt rejected, excluded or mistreated. |

The examples are design shorthand, not a validated questionnaire. Later need-frustration research, such as Chen and colleagues' Basic Psychological Need Satisfaction and Frustration Scale (2015), treats satisfaction and frustration as related but distinct constructs. Don't assume you can calculate one by reversing the other.

A difficult game can satisfy competence, and a comfortable game can fail to satisfy it. Frustration with a failed attempt isn't automatically psychological need frustration. Find out what the player thought happened and why.

A design lever does not directly determine a psychological need outcome. Use the three needs in the table as lenses, and collect evidence of the actual player experience.

```mermaid
flowchart TD
    A["Design choices"] --> B["Situation in play"]
    B --> C["Player interpretation"]
    C --> D["Need-related experience"]
    D --> E["Observe and ask"]
    E --> A
```

## The three psychological needs

### Autonomy

Autonomy is the feeling that you're acting willingly. It isn't the same thing as independence, total freedom or the number of available options.

A tightly authored platformer can support autonomy if players understand its rules, willingly accept its challenges and own their moment-to-moment decisions. An open world can undermine autonomy if a player feels obligated to clear hundreds of markers to keep up with a progression curve.

| Design lever | How it can support autonomy | What to watch for |
| --- | --- | --- |
| Tactical alternatives | Players choose how to solve a problem. | One method dominates everything else. |
| Character builds | Players express their preferred playstyle. | Respec costs make experimentation feel punishing. |
| Narrative choices | Players act in accordance with their own priorities. | Options promise consequences the game never delivers. |
| Adjustable goals and difficulty | Players decide what level of commitment suits them. | The game shames them for changing settings. |
| Constraints | Players willingly tackle an understandable problem. | Restrictions change without warning or remove agency at arbitrary points. |

A stealth encounter with three entrances isn't necessarily more autonomous than one entrance. If every entrance leads to the same forced sequence, the three choices add navigation without adding meaningful ownership. Conversely, a single corridor can give the player interesting decisions about timing, movement, noise and resource use.

Start with what the player can actually influence. Then look at how the game communicates those options. [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] are useful for distinguishing a real decision from one the interface only appears to offer.

### Competence

Competence is the feeling of being effective. Actual skill matters, but the player's perception of learning and control matters too.

Imagine two players dying to the same overhead attack. One sees the enemy raise its weapon, realizes they dodged late and understands what to try next. The other can't tell which attack hit them because a large explosion obscured the animation. Both died, but only the first has a useful explanation for the next attempt.

| Design lever | How it can support competence | What to watch for |
| --- | --- | --- |
| Learnable rules | The player builds a reliable mental model. | Exceptions appear without explanation. |
| Challenge progression | New demands build on previously learned skills. | Difficulty rises faster than the player can learn. |
| Responsive input | Actions happen when the player expects them to. | Delay and animation state make valid inputs feel ignored. |
| Action feedback | Players can see which action caused which result. | Effects hide the action or its consequences. |
| Recovery and practice | Failure gives the player another reasonable opportunity to learn. | Replaying trivial content overwhelms the time spent practicing. |
| Mastery opportunities | Experienced players can refine timing, strategy or execution. | Upgrades erase the need to make decisions. |

When tuning, distinguish difficulty from readability. A boss can be too hard, or its attacks can be too hard to read. Those problems require different fixes. See [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]], [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] and [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]].

Competence doesn't require a reward popup every time the player succeeds. The player's ability to land a jump they previously missed is already powerful feedback. A medal can acknowledge that achievement, but shouldn't replace the achievement.

### Relatedness

Relatedness is a sense of meaningful connection, belonging and mutual care. Multiplayer is one way to create opportunities for it, but putting multiple people in a room doesn't guarantee they feel connected.

A co-op game can encourage players to protect one another, share a resource or communicate about a common goal. A narrative game can create a felt connection with fictional characters. Treat that latter connection as a possible experience of relatedness in play, not proof that a fictional relationship replaces a real-world social need.

| Design lever | Potential benefit | What to watch for |
| --- | --- | --- |
| Complementary co-op roles | Players recognize one another's contribution. | One player becomes mandatory support rather than a willing participant. |
| Shared objectives | Players have a reason to coordinate. | Rewards encourage withholding help or taking credit. |
| Character relationships | Players develop attachment and concern for a companion. | Repetitive dialogue or inconsistent behavior breaks the connection. |
| Community tools | Players can find people with compatible goals. | Matchmaking, harassment or moderation failures undermine belonging. |
| Optional social participation | Players choose when and how to interact. | Solo players lose access to basic progression. |

If the game includes a rescue mechanic, don't just ask whether rescuing is possible. Ask whether players notice who helped them, whether helping feels worthwhile, and whether the rescued player remains involved. Many social systems fail at the point where a helpful action becomes invisible.

For character relationships, see [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|Forging Emotional Bonds - Player Empathy and Connection]].

## Motivation, rewards and flow

SDT distinguishes between doing something because the activity itself is enjoyable (intrinsic motivation) and doing it for an outcome separate from the activity (extrinsic motivation). Extrinsic motivation isn't inherently bad, and it can be experienced with different degrees of autonomy.

| Motivational regulation | Example in a game |
| --- | --- |
| Amotivation | I don't see the point of doing this. |
| External regulation | I only play this mode to get the currency. |
| Introjected regulation | I'd feel guilty or embarrassed if I stopped. |
| Identified regulation | I practice because learning this skill matters to me. |
| Integrated regulation | Playing with my team fits the way I see myself and my commitments. |
| Intrinsic motivation | I enjoy the process of playing. |

This continuum describes reasons for behavior, not stages every player passes through. A player can enjoy a raid and also want its reward. They can value practice without enjoying every practice session.

### Rewards and the overjustification effect

The overjustification effect describes circumstances where adding an external reward to an already interesting activity can reduce later intrinsic motivation. Research doesn't support the blanket rule that all rewards ruin fun. Expected, tangible and controlling rewards can have different effects from information that helps someone recognize their progress (Deci, Koestner and Ryan, 1999).

Take an enjoyable combat system and add a daily quota requiring twenty kills with a weapon the player dislikes. The combat hasn't necessarily become worse, but the reason for playing has changed. Instead of choosing an encounter and experimenting, the player might repeat the shortest available fight.

Try rewards that recognize learning or open new meaningful ways to play. If the only reason someone participates in a mode is currency, investigate the mode itself before increasing the payout. See [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]] for a different way to examine motivational incentives.

### Flow

Flow is a concept associated with Mihaly Csikszentmihalyi's work on absorbed experience. Clear goals, usable feedback and a workable relationship between challenge and skill can help create conditions associated with flow. Competence satisfaction can accompany flow, but one doesn't establish the other. A conversation with a friend might satisfy relatedness without being an intensely absorbed experience at all.

Don't draw a universal difficulty curve and assume it will put every player into flow. Test the challenge against different skill levels, and consider accessibility, fatigue, goals and interruptions.

## Using PENS during development

You don't need to wait until a whole game is playable. Consider these four stages when a mechanic is first prototyped, then revisit them as it grows.

| Stage | Design question | Evidence to collect |
| --- | --- | --- |
| Motive | Does the player have a reason they can personally endorse? | Ask why they pursued this objective. |
| Agency | Can they make or own a meaningful decision? | Observe choices, attempted alternatives and abandoned plans. |
| State feedback | Can they understand whether their action was effective? | Ask them to explain success and failure before telling them the answer. |
| Social integration | Is connection supported where the experience calls for it? | Observe coordination, assistance, conflict and voluntary social participation. |

These are Crafting Play's application steps, not a formal PENS research protocol.

Keep the first prototype small. A team doesn't need a complete talent tree, quest system and economy to test whether choosing between two tactics feels meaningful. Build enough of the encounter to make the consequences different, let players try both and ask about their reasons.

### Productive friction

Removing friction isn't always the right answer. Committing to a risky route, learning a complex weapon or coordinating a rescue can be enjoyable precisely because those things demand effort. Friction becomes a problem when that effort goes toward fighting the interface, guessing hidden rules or satisfying a system unrelated to the player's goals.

Consider a restrictive inventory in a survival game. It can support autonomy when decisions about what to carry are meaningful and understandable. It can undermine autonomy if players have to spend most of their time rearranging identical items. Keep the meaningful constraint and investigate the handling cost separately.

## Design examples

These are readings of shipped mechanics through the PENS lens, not claims about the developers' intentions or measured player experience.

**The Legend of Zelda: Tears of the Kingdom**

- **Observable design:** Players combine objects, construct devices and approach traversal in different ways.
- **PENS interpretation:** Tool flexibility may support autonomy. Seeing a construction work can support competence.
- **What to test in your own version:** Can players discover more than one workable solution without guessing undocumented rules?

**Helldivers 2**

- **Observable design:** Teammates share objectives, use equipment with different capabilities and can reinforce one another.
- **PENS interpretation:** Interdependence can offer a route to relatedness and competence through contribution. Friendly fire can also create conflict.
- **What to test in your own version:** Do players understand one another's contribution? Are errors recoverable without encouraging blame?

**Balatro**

- **Observable design:** Players construct combinations of Jokers, hands and other modifiers to meet escalating score requirements.
- **PENS interpretation:** Selecting a strategy may support autonomy. Reading interactions and adapting a build can support competence.
- **What to test in your own version:** Can players explain why an upgrade helped, and identify alternatives when a planned combination doesn't appear?

**Baldur's Gate 3**

- **Observable design:** Players make dialogue, exploration and combat decisions within character builds and encounter rules. Companion interactions can change over time.
- **PENS interpretation:** Decisions can support autonomy, tactical learning can support competence, and companion attachment can support felt connection.
- **What to test in your own version:** Do players understand the consequences enough to own a choice without knowing every outcome in advance?

### Genre and player development

Not every game needs to emphasize each need equally. A solo puzzle and a social deduction game have very different reasons for existing. A racing game may support autonomy through line choice and car setup, competence through braking and cornering, and relatedness through leagues or a rival. A narrative adventure may emphasize relationships and decisions over execution. A sandbox may prioritize expression and learning through experimentation. A competitive shooter may emphasize mastery and coordination.

| Experience level | What to look for |
| --- | --- |
| Novice | Can players voluntarily take a manageable first step? Can they identify what happened? Can they safely ask for help? |
| Intermediate | Are players making informed plans, gaining skill and finding compatible play partners if desired? |
| Expert | Do new challenges support experimentation and refinement rather than just repetition? Can experienced players teach, cooperate or compete on their own terms? |

Relatedness doesn't belong exclusively to the endgame. A welcoming first match can matter more than a guild system unlocked fifty hours later. Similarly, beginners need autonomy, and experts still need clear feedback.

## Common failure patterns

| Pattern | Why it breaks | A practical intervention |
| --- | --- | --- |
| Superficial choices | Players discover every choice has the same outcome. | Make at least one meaningful consequence differ or present the moment honestly as flavor. |
| Railroading | The player is punished for valid attempts because the level demands a hidden solution. | Communicate the constraint, or account for alternatives. |
| Time gating and fear of missing out (FOMO) | Participation becomes an obligation instead of a choice. | Give players reasonable alternatives, time to decide and ways to leave without excessive loss. |
| Opaque failure | Players can't learn why they lost. | Improve telegraphing and actionable feedback before changing damage values. |
| Bullet sponges | Higher health extends a fight without adding meaningful execution or decisions. | Consider enemy behavior, counterplay or encounter composition instead. |
| Input disconnect | The response doesn't match the player's learned expectations. | Inspect input buffering, cancel windows, latency and animation state. |
| Forced social chores | Players feel compelled to recruit or depend on friends. | Offer flexible participation and recognize voluntary contribution. |
| Toxic matchmaking | Players experience hostility, exclusion or unmanageable skill disparity. | Provide appropriate matching, moderation, reporting and communication controls. |
| Lifeless companions | The character repeats disconnected or inappropriate reactions. | Identify meaningful relationship states and build responses that reflect player history. |

## Diagnosing the experience

1. Choose a specific player behavior or breakdown. For example, players quit after the first defeat in an arena.
2. Observe and ask what happened. Did they understand the controls? Did they see a path to improve? Did they feel pressured into the mode? Did another player mistreat them?
3. Change one plausible cause, not the entire progression system. Test a readable wind-up, an optional tutorial, or a safer social setting depending on the evidence.
4. Compare the new build with the previous experience. Record behavior and ask players about their reasons. Look for alternative explanations.

| Observed behavior | Possible issue | Don't assume | Next check |
| --- | --- | --- | --- |
| Repeating a mission | Enjoyment, reward pursuit, pressure or practice | Repetition means satisfaction. | Ask why the player returned and what they'd do without the reward. |
| Rapidly equipping the same item | Preference, dominant strategy or poor understanding | Players love this item. | Offer a comparable alternative and inspect the trade-off. |
| Frequent death | Lack of skill, poor feedback, accessibility or challenge preference | The player needs easier enemies. | Inspect attack recognition and response timing. |
| Leaving a group | Exclusion, conflicting goals, time limits or ordinary fatigue | The player dislikes social play. | Ask about the exit and check communication patterns. |

The original PENS research used participant reports and other measures to study experience. PENS measures have included related constructs such as presence and intuitive controls, but those aren't extra SDT needs. If you're doing formal research, use an appropriate validated instrument and its documented scoring instructions. The questions on this page are informal design prompts, not scale items or a substitute for research methods.

For a team playtest, keep notes on behavior, player explanations and build conditions separate. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] and [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]].

### PENS design review checklist

- [ ] Players understand what they're choosing and aren't misled about the available options.
- [ ] Constraints serve an understandable design purpose and support willing participation.
- [ ] Players can experiment without disproportionate punishment.
- [ ] Intended challenge is distinguishable from input or communication problems.
- [ ] Players receive useful feedback about success and failure.
- [ ] Challenge and progression provide room for learning at different skill levels.
- [ ] Social systems support belonging and recognize contribution where relevant.
- [ ] Players have sensible control over social participation and communication.
- [ ] Character relationships respond to meaningful events where the game depends on them.
- [ ] Rewards don't turn enjoyable play into compulsory chores.
- [ ] The team tests experience directly instead of treating retention as proof of satisfaction.
- [ ] Findings lead to specific design changes and a follow-up test.

## Combining PENS with other frameworks

| Framework | What it contributes | PENS question |
| --- | --- | --- |
| [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] | Mechanics, story, aesthetics and technology as connected design elements. | Which of those elements supports or interferes with the experience of a need? |
| [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] | Actions, gameplay and experience as a way to reason about design. | When performing an action, what makes the player feel effective or willing? |
| [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] | Understandable, consistent rules and signals across the game's systems. | Can players read the system well enough to make decisions and learn? |
| [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] | A design lens for behavioral instincts and emotional experience. | Is there evidence that the targeted experience supports need satisfaction? |
| [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]] | Eight proposed motivational drives and their role at different points in the experience. | Is the incentive willingly pursued, does it support mastery or belonging, or does it produce unwanted pressure? |

There isn't a one-to-one mapping between the eight Octalysis drives and the three needs. Ownership can support autonomy when it enables customization or undermine it when it creates an obligation to maintain something. Social competition can support competence and connection, or frustrate both. Treat the relationship as a hypothesis to test.

## Quick reference

| Lens | Ask the player | Ask the designer |
| --- | --- | --- |
| Autonomy | Did you feel that you could play in a way you wanted? | Which decisions are genuinely meaningful? |
| Competence | Did you understand and feel able to improve what you were doing? | Where does feedback connect action to result? |
| Relatedness | Did you feel connected to or accepted by others during play? | What makes contribution visible and participation welcoming? |
| Intrinsic motivation | Was doing the activity itself enjoyable? | What remains enjoyable if the external reward is removed? |

Relatedness is not a requirement that all players talk or group. See [[Game Design/Social and Community Systems Design/Social Design Fundamentals\|Social Design Fundamentals]] and [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]] for practical social participation choices.

## Floodline Rescue: separate taking the action from owning the outcome

The [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue example]] gives the player a faster battery-powered lift and a slower bridge. The deadline creates a challenge, but the challenge alone doesn't tell you whether playing it supports psychological need satisfaction.

| Need | Design opportunity | Potential frustration |
|---|---|---|
| Autonomy | Choose the route based on a personally meaningful trade-off | The visually blocked-looking bridge makes the choice feel forced |
| Competence | Learn the routes and make a plan that works | Unreliable survivor movement invalidates a plan the player understands |
| Relatedness | The survivor or a cooperating teammate responds meaningfully to the player's help | A teammate can't contribute or is blamed for a failure they couldn't prevent |

Now compare a version with an automated evacuation against the version where the player chooses the route. Both might have the same completion rate. Ask whether players felt responsible for the outcome and able to carry out their plan.

These are informal interview questions based on the needs studied by PENS researchers, not the validated PENS questionnaire or a way of assigning a numerical need-satisfaction score. A player may prefer the automated version for accessibility, pacing or story reasons. Choice quantity alone isn't autonomy.

If your question is why the player returns for another rescue reward, [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis]] offers a different vocabulary. If you're examining the behavior produced by the timer and travel rules, start with [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA]]. For test design and interpretation, see [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]] and [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|the UX practice exercise]].

## Don't confuse a feature with a satisfied need

The original 2006 study used several research designs. Its fourth study surveyed people with MMO experience and found that reported satisfaction of the three needs was associated with enjoyment and intended future play.[^pens-study] That is evidence about reported experience, not proof that adding an arbitrary choice, challenge or social feature will produce it.

Imagine two versions of a fictional rescue game. In both, the player completes a rescue.

| Version | Behavior | Question to ask |
|---|---|---|
| A | Follows the single highlighted path | Did the player understand and endorse the plan? |
| B | Chooses an alternate path | Did the choice express a preference or simply avoid an obscure prompt? |

The player in A may have felt greater autonomy than the player in B. A clear, willingly chosen goal can support autonomy without presenting a menu of paths. Conversely, forcing a choice between poorly understood options may not.

> [!note] Don't score need satisfaction from mechanic counts
> Three routes do not establish more autonomy than one route. A high win rate does not establish competence. A party of four does not establish relatedness.

Use [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|player interviews]] to understand the reasons behind a choice and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics#Separate the feeling from the source\|separate the feeling from the source]] to distinguish those reports from observable outcomes.

## Apply this lens to a production problem

Distinguish the availability of a meaningful choice from a player's experience of autonomy. Try [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency#Separate the three questions\|Separate the three questions]] for a practical example. Test the result rather than assuming the model predicts it.

## Further reading

- Ryan, Richard M., C. Scott Rigby and Andrew K. Przybylski. [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://doi.org/10.1007/s11031-006-9051-8). Motivation and Emotion, 2006.
- Ryan, Richard M. and Edward L. Deci. [*Intrinsic and Extrinsic Motivations: Classic Definitions and New Directions*](https://doi.org/10.1006/ceps.1999.1020). Contemporary Educational Psychology, 2000.
- Deci, Edward L., Richard Koestner and Richard M. Ryan. *A Meta-Analytic Review of Experiments Examining the Effects of Extrinsic Rewards on Intrinsic Motivation*. Psychological Bulletin, 1999.
- Chen, Beiwen, et al. *Basic Psychological Need Satisfaction, Need Frustration, and Need Strength Across Four Cultures*. Motivation and Emotion, 2015.
- Csikszentmihalyi, Mihaly. *Flow: The Psychology of Optimal Experience*. 1990.

When working on live games, separate motivation and healthy return behavior from activity metrics. See [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement\|Retention and Healthy Engagement]] and [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]].

[^pens-study]: Richard M. Ryan, C. Scott Rigby and Andrew K. Przybylski (2006), [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://selfdeterminationtheory.org/SDT/documents/2006_RyanRigbyPrzybylski_MandE.pdf), Study 4 (participants, measures and results) and General discussion. The survey sample and measures limit what can be inferred about causation.
