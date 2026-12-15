---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/the-hybridization-collision-matrix/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This Crafting Play framework is a design review tool. The ratings and patterns are working heuristics, not validated measures of commercial or psychological outcomes.

A hybrid game isn't just two genres on the same store page. It's two or more sets of rules that have to work together under the player's hands. A combat system might reward moving quickly while a card system asks the player to stop and think. Both can be good on their own. Putting them together doesn't guarantee either one will still work.

The Collision Matrix helps you examine those interactions before building a large amount of content. Start with [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] to identify the activities and expectations you want to combine. Use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] to identify what the player is supposed to get out of them.

## Anatomy of a collision

A cosmetic blend changes the setting, presentation or fictional role without necessarily changing the underlying activity. A systemic hybrid combines rules that affect what the player can do, how they decide and what happens next. The distinction isn't always sharp. [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|Systemic design]] gives you ways to examine what each set of rules affects and how the combinations behave.

A collision is a situation where two systems undermine each other's intended behavior. A survival horror game may need players to conserve ammunition, while an RPG reward system may encourage them to kill every enemy for loot. That isn't proof the genres can't coexist. It tells you where to design and test the interaction.

## Three economy tiers

An economy is a set of resources and the rules governing how they're gained, spent, lost or transformed. A game can have several linked economies, including health, ammunition, action points, time, money and long-term rewards.

**Micro**

- **Scope:** Moment-to-moment decisions, such as stamina or ammunition
- **Collision example:** Cards consume the same stamina needed to dodge, leaving no useful defensive option
- **Possible response:** Separate or deliberately balance costs and recovery

**Meso**

- **Scope:** A match, encounter, expedition or run
- **Collision example:** Base management interrupts a tense raid before it can resolve
- **Possible response:** Move planning into a protected phase or make short decisions part of play

**Macro**

- **Scope:** Persistent progression, gear and world state
- **Collision example:** Damage upgrades trivialize tactical or survival constraints
- **Possible response:** Use utility upgrades, bounded scaling or changing challenges

These tiers are organizational aids, not fixed durations. Map the gains, costs, conversions and reset rules for each. If a card changes damage in combat and affects persistent upgrades, trace both.

A choice that makes sense at one tier may be destructive at another. Letting people earn a little ammunition by fighting can support local decisions. Letting them farm unlimited ammunition before each encounter may remove the intended resource tension. See [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]].

## Temporal pacing and controls

Real-time action often asks players to read movement, make decisions and execute quickly. A strategic system might ask them to compare several options. People can learn to combine these activities, but attention, time and physical inputs have limits.

| Conflict | What to look for in playtests |
|---|---|
| Real-time reflex vs. evaluation | Players read tooltips while missing important attack signals |
| Animation commitment | Movement or an attack can't be interrupted when another system suddenly requires input |
| Input contention | The same thumb or button is needed for two simultaneous actions |
| Spatial perspective | First-person aiming and overhead placement require different information and controls |
| Flow interruption | A menu, loading transition or lengthy calculation breaks the intended rhythm |

Animation commitment means that an action occupies time before the next action can execute. Input buffering stores a request briefly so it can execute at an allowed time. Both are useful design tools, but a buffer isn't an automatic fix for overlapping actions. Define the priority, expiry and cancellation rules. [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]] and [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] cover this in more detail.

You can give players decision time through an active pause, slow motion, turn boundaries, a tactical wheel or a protected location. For multiplayer, decide what happens to other players and simulation during those moments. A pause that works in single-player may not be viable in a shared competitive match.

### Examples of timing and perspective

*Fallout 3* and *Fallout: New Vegas* let the player suspend regular combat activity while selecting targets in V.A.T.S. *Fallout 76* offers targeting within a shared online game, where stopping time for one participant has different implications. Compare the information, time and risk available to the player in each situation instead of assuming the online implementation was necessarily a failure.

*Monster Hunter* and *Dark Souls* are useful references for committed attacks with meaningful recovery. *Returnal*, *Hades* and *Devil May Cry* are useful comparisons for mobility and interruption options. None of these games permits every action to be canceled at every frame. A hypothetical heavy-melee encounter using the projectile density of *NieR: Automata* would need careful timing, threat placement and response opportunities. *Returnal* offers another study of movement and projectile density in a third-person shooter, while *DOOM Eternal* is a comparison for rapid movement and combat decisions.

A first-person view may obscure hazards behind the player. Bullet-hell or action-RTS mechanics need signals for off-screen threats if those threats require immediate reactions. Try directional audio with accessible visual equivalents, camera framing, radar or reasonable threat timing. *Transistor* and *Mass Effect* offer useful comparisons for protected tactical selection. Look at the actual mode or version before drawing conclusions about pause behavior.

Don't turn fast and slow cognition into a hard classification of human behavior. Daniel Kahneman's familiar fast/slow distinction is a way to discuss kinds of thinking, not a formula that makes specific genre combinations impossible.

## Feedback and incentive collisions

A reinforcing feedback loop amplifies a change. A balancing loop counteracts it. For example, winning a fight grants stronger equipment, which helps win the next fight. A cost that increases as equipment becomes stronger might constrain that advantage. Positive and negative feedback are not synonyms for good and bad feedback.

| Intended behavior | Reward or constraint | Possible unintended result |
|---|---|---|
| Careful stealth | Valuable gear drops only from kills | Players fight instead of sneaking |
| Thorough exploration | Oxygen or hunger drains quickly over time | Players skip optional areas |
| Skillful action combat | Huge damage bonuses from repetitive grinding | Players bypass fights' learning requirements |
| Creative experimentation | Failed experiments consume scarce permanent rewards | Players copy the safest known solution |

Sometimes the conflict is intentional. A limited oxygen supply can make exploration a meaningful risk. If the reward is valuable enough and the player has a way to prepare, the two systems can reinforce each other. The issue is whether that trade-off creates the desired behavior.

Use [[Game Design/Frameworks & Models/DORK Model/Feedback Loop for Creative Choices\|Feedback Loop for Creative Choices]] to examine the information and consequences the game gives the player. Test actual reward rates, not only what the design document says the player should do.

## Four-step compatibility audit

| Stage | What to examine | Next step if uncertain |
|---|---|---|
| Verb isolation | Write down actions from both systems, including simultaneous actions | Prototype the input and camera interaction |
| Pacing sync | Map moments of decision, execution, waiting and recovery | Test shared timing or separated phases |
| Economy alignment | Trace micro, meso and macro resource loops and conversions | Test representative builds, including extreme strategies |
| Incentive audit | Compare rewarded behavior with the intended activity | Re-route rewards or adjust constraints and retest |

Use the four checks before making a commitment. When the test reveals a collision, fix or accept the trade-off deliberately and validate again.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Proposed hybrid"] --> B["Four compatibility<br/>checks"]
    B --> C["Prototype the<br/>riskiest overlap"]
    C --> D{"Conflict resolved?"}
    D -->|Yes| E["Retain and verify"]
    D -->|No| F["Revise or<br/>narrow scope"]
    F --> C
```

### Compatibility scorecard

Rate each dimension 1-5, or mark Unknown. A 1 indicates a serious documented conflict, 3 indicates mixed evidence or an unresolved risk, and 5 indicates the representative test supports the design.

| Dimension | Review question |
|---|---|
| Verb compatibility | Are both activities usable when they overlap? |
| Temporal compatibility | Does the player have an appropriate opportunity to make and execute decisions? |
| Economic alignment | Do resource and progression systems preserve the intended trade-offs? |
| Incentive compatibility | Are rewarded behaviors consistent with the intended experience? |

Total range is 4-20 if all four items are rated. The original worksheet's broad bands remain as optional triage: 16-20 candidate for further validation, 11-15 investigate and mitigate, 4-10 rethink the proposed combination. These are not empirical cutoffs. An Unknown or unresolved blocker cannot be averaged away.

### Decision rule

A collision can be addressed through redesign, buffering, separation, adjusting the economy, narrowing scope or accepting an intentional trade-off. Keep a record of what's been demonstrated and what's still an assumption. Don't cut an interesting hybrid because a paper score is low, and don't fund a production phase because a score is high.

## Worked example: Chrono-Blade

The fictional pitch is a fast 3D hack-and-slash where defensive moves and combos come from a deck drawn in real time.

| Audit | Initial concern |
|---|---|
| Verb isolation | Card reading competes with dodging and watching enemy attacks |
| Pacing | No protected decision window |
| Economy | Damage multipliers may make enemy timing irrelevant |
| Incentives | Stalling to cycle cards may be more valuable than engaging in melee |

A reviewer might assign 2, 1, 3, 2 (8/20). These are illustrative judgments rather than observations of a real build.

Prototype a tactical slow-motion selection mode, initially at 10% of normal speed as a test value. Keep movement, basic attacks and dodges on stable bindings. Give the deck special moves that change positioning, crowd control or resource use rather than solely increasing damage. Consider drawing cards between encounters for a different pacing option.

A provisional revised score of 17/20 in a paper review is a hypothesis. A revised pitch can look better on paper without being fun. Check how often players use the selection mode, whether it interrupts combat rhythm and whether a high-skill player can bypass the action game by exploiting a card combination.

## Resolution patterns

| Pattern | How it works | Trade-off |
|---|---|---|
| Temporal buffer | Provide time for evaluation through an active pause, time dilation or a selection window | Can interrupt momentum and complicate multiplayer |
| Phase gating | Separate activities into linked phases, such as preparation and a run | May feel like two disconnected games if the phases don't feed each other |
| Decoupled economy | Limit dominant conversions or shift some progression toward utility | May weaken the sense of growing power |
| Unified progression channels | Reward different supported approaches through shared or comparable goals | Can create farming opportunities if rates differ excessively |

For phase gating, compare how *Persona 5*, *Dave the Diver* and *Moonlighter* alternate distinct activities. For economy design, compare *Resident Evil 4 (Remake)* and *Hades*, which both include ways to increase power as well as gain options. The lesson isn't to prohibit numerical growth, but to test its effect on the intended challenge. In *Dishonored* and *Deus Ex: Human Revolution*, examine the costs and rewards attached to combat, avoidance and alternative approaches.

A fifth useful pattern is contextual checkpointing: provide recovery, shortcuts or manageable return paths where repeated traversal meets costly failure. The right checkpoint placement depends on the experience you're trying to build.

## Quick-reference collision matrix

The titles are reference points for design analysis, not proof each uses the exact proposed solution or that a particular feature explains its success.

| Pairing | Risk to investigate | Candidate pattern | Games worth studying |
|---|---|---|---|
| Deckbuilder and real-time action | Reading competes with execution | Temporal buffer or phase gating | *Final Fantasy VII Remake* (ATB selection), *Transistor* |
| Survival horror and loot RPG | Power growth removes vulnerability | Decoupled economy or bounded scaling | *Resident Evil 4* remake, *Signalis* |
| Roguelite and builder/sim | Short runs conflict with long plans | Phase gating | *Cult of the Lamb*, *Dave the Diver* |
| Soulslike and Metroidvania | Recovery costs make exploration tedious | Contextual checkpointing | *Hollow Knight*, *Blasphemous* |
| Shooter and immersive sim | Kill rewards discourage other solutions | Unified progression | *Deus Ex: Human Revolution*, *Dishonored* |

For each reference, trace a complete loop in the actual game. Record what the player knows, the action they take, resource changes, and what becomes possible next. Then build the smallest prototype that tests your proposed solution. [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] covers its production implications, and [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] covers changes to learned rules.

## Trace the reward collision across two loops

Imagine a rescue game combining exploration and weapon-based action. During an encounter the player can use two ammunition units to defeat a threat or take an alternate path without fighting. Defeating the threat awards five upgrade points. Reaching the objective awards three points regardless of route.

| Route | Ammunition cost | Upgrade points |
|---|---:|---:|
| Fight and rescue | 2 | 8 |
| Bypass and rescue | 0 | 3 |

If upgrades permanently increase combat power and ammunition is easy to replace, defeating every threat may become the obvious long-term plan. The exploration route may be mechanically valid but economically unattractive. This is a possible collision between local resource costs and longer-term progression, not proof that all players will prefer fighting.

```mermaid
flowchart TD
    B["Fight"] --> D["Combat reward"]
    D --> E["Stronger weapons"]
    E --> B
```

The diagram isolates the reinforcing combat reward. Both routes can complete the rescue, but their other effects differ.

| Route | Other effect |
|---|---|
| Fight | Earn upgrades that make future fights more attractive |
| Bypass | Preserve resources without earning combat upgrades |

Compare two versions: one with the original rewards and another where the rescue awards eight points and defeating the threat grants none. Keep ammunition and routes unchanged. Observe whether players consider both paths, when they fight and what they think progression rewards. If bypassing is now always faster and safer, the revised reward may have exposed a separate encounter design problem.

The goal is not equal route use. It is a decision that fits the player fantasy. A combat-first game may deliberately reward fighting. A rescue-first game may want progress to depend on people rescued, while ammunition and geometry make combat situational.

See [[Game Design/Genre Dissection/Game Genres/Shooter#Make weapon selection matter inside an encounter\|the shooter encounter]], [[Game Design/Genre Dissection/Game Genres/Adventure#A playable investigation: the missing signal\|the adventure investigation]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design and incentives]]. Compare with [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|the motivation framework]].


## Trace a collision through a complete resource cycle

A fictional expedition game combines survival exploration with settlement construction. Each successful expedition consumes two supply units and returns five salvage units. Construction consumes four salvage units and produces three supply units. Assume one expedition and one construction operation per cycle, with enough starting resources and no other transactions.

| Stage | Supply change | Salvage change |
|---|---:|---:|
| Expedition | -2 | +5 |
| Construction | +3 | -4 |
| Net cycle | +1 | +1 |

If these outcomes are deterministic and both actions can be repeated indefinitely, the combined loop accumulates both resources. Survival pressure may disappear even though each activity appears to have a cost in isolation. The net surplus alone does not prove that the loop is harmful; capacity limits, time, risk and other expenditures may matter.

Prototype a second cycle and trace the balances at every transition. Compare a variant with reduced supply production, keeping salvage output constant. Reducing production to one unit changes the supply balance to -1 per cycle while salvage still increases by one. Check whether the new supply pressure supports meaningful planning or merely prevents players from accessing construction.

Use [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals|economy fundamentals]] to investigate the closed loop and [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint|the scoping blueprint]] to estimate the cost of integrating the shared inventory.

## Further reading

- Robin Hunicke, Marc LeBlanc and Robert Zubek, [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/) (2004), for the connection between rules, behavior and experience.
- Daniel Kahneman, [*Thinking, Fast and Slow*](https://us.macmillan.com/books/9780374533557/thinkingfastandslow/) (2011), as background on different modes of thinking rather than a genre compatibility test.
- Jesse Schell, [*The Art of Game Design: A Book of Lenses*](https://www.routledge.com/The-Art-of-Game-Design/Schell/p/book/9781138632059), for examining interdependent game elements.

If two mechanics conflict, [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control\|feature prioritization and scope control]] helps the team compare the cost and player value of the alternatives.

## Test a collision between planning and execution time

A hybrid strategy-action prototype lets players configure equipment while enemies advance in real time. The strategic layer rewards comparing several options; the action layer rewards reacting quickly.

Compare three variants: configuration pauses the threat, configuration is restricted to safe areas, and configuration occurs under pressure with a small set of quick choices. Keep the equipment effects equivalent where possible.

Record whether players actually compare options, whether they can respond to threats and whether the interface forces attention away from a meaningful action. The goal is not to remove all tension between the genres. It is to decide whether that tension is the intended experience or an accidental conflict.

See [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention|attention]] and [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint|scoping]].
