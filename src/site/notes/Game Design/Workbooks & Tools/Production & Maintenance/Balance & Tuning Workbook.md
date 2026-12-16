---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/production-and-maintenance/balance-and-tuning-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This workbook guides a bounded balance and tuning investigation. Project Crossfire, its parameters, objectives and encounter distributions are fictional teaching examples. Paper-model results verify the stated rules under declared assumptions, not actual player preference or production balance.

## How to Use This Workbook

### 1. Purpose & Mindset: Balancing the Relationships

Your team has a working set of weapons. Players understand how to use them, but one of the weapons rarely seems worth choosing. The obvious fix is to increase its damage. Before doing that, ask what the weapon is supposed to let the player do that the other weapons don't.

Perhaps the weapon is useful, but the encounters rarely present its intended situation. Perhaps its damage is adequate and its action cost crosses an important threshold. Perhaps the other options are simply easier to understand. Those are different problems. Increasing damage might address one while making the others worse.

**Tuning** changes the parameters of a mechanic. **Balance** is the relationship between mechanics, options and outcomes relative to the intended experience. A change to damage is tuning; deciding whether the weapon has a worthwhile role without displacing another weapon is balance.

- **Establish the Relationship:** Describe which player decisions should matter, including situations where one option is deliberately better.
- **Find the Actual Threshold:** Determine when a numerical change changes what the player can accomplish.
- **Preserve the Other Decisions:** A local improvement is only useful if the surrounding experience still works.
- **Keep the Evidence in Context:** A calculation, automated rule check and player observation answer different questions.

Read [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics|Balancing and Tuning Mechanics]] for foundational concepts. [[Game Design/Combat Design/Combat Balancing and Tuning|Combat Balancing and Tuning]] examines combat performance across different opportunities. This workbook takes the investigation from intent through an inspectable baseline, controlled revision and regression record.

It is not a requirement to make every option equally strong, every match equally close or every player equally successful. Establish what the game promises and whom it is intended to serve. A rare powerful tool, an asymmetric opponent or a deliberate difficulty spike may be exactly what you need. The relevant question is whether its consequences support that promise.

### 2. Prerequisites: What to Bring to This Session

- **An Established Rule Set:** A playable build, paper model or functional prototype with enough definition to compare outcomes. Note any provisional rules.
- **A Balance Question:** Name the relationship or player decision that appears to be wrong rather than starting with a preferred numerical adjustment.
- **A Versioned Baseline:** Bring the current parameters, units, constraints and relevant state. Record the build or table revision.
- **Representative Situations:** Include intended favorable, unfavorable and ordinary situations; don't just bring the encounter where the problem was reported.
- **Evidence and Limitations:** Bring the actual observation, replay, recorded outcome or calculation if available. Label assumptions and missing evidence.
- **Affected Owners:** Identify the design, data, encounter, implementation and QA responsibilities involved. Ask the owners what else uses the relevant values.

Start small. A solo developer might investigate the recovery time of one ability. A team working on a large economy might investigate one purchase decision for a specified progression cohort. Don't attempt to rebalance the entire game in the same experiment.

If the rules themselves are still unclear, establish them with the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]]. If the relationships are unknown, map them with the [[Game Design/Workbooks & Tools/Pre-Production/Systems & Dependencies Workbook|Systems & Dependencies Workbook]]. If you need player evidence, use the [[Game Design/Workbooks & Tools/Production & Maintenance/Playtest Planning & Iteration Workbook|Playtest Planning & Iteration Workbook]]. These are complementary investigations, not prerequisites to complete in a particular order.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Establish what the balance phase is meant to prevent.
2. **Stress-Test Audit:** Analyze & Evaluate. Compare the cases, run the Red Flag Diagnostics and select a resolution.
3. **Spec Sheet Entry:** Extract & Document. Record the supported decisions and unresolved questions in your Balance & Tuning Brief.

Five phases take you from a target relationship through a baseline, diagnosis, candidate change and review. Return to an earlier phase when evidence changes your assumptions. A new build that replaces the underlying rules may require a new baseline, not another tuning pass.

### 4. Protocol: The 3 Balance & Tuning Action Paths

| **Action Path** | **Operational meaning** |
|---|---|
| **A. Tune the Parameter** | Adjust a defined value or coherent parameter group and compare its consequences against the baseline. |
| **B. Change the Situation** | Adjust encounter opportunities, availability, information or progression when a useful option rarely gets the opportunity to perform its role. |
| **C. Revisit the Contract** | Escalate a rule or role conflict that cannot be resolved responsibly within the existing tuning ranges. |

A Red Flag Warning does not automatically justify a nerf or buff. If a choice is underspecified, fix the specification. If the mechanic works but players cannot recognize the opportunity, investigate communication. If another system creates the problem, involve its owner rather than hiding the dependency in a local multiplier.

### 5. Recommended Execution Flow

Define the intended choice and cases that must remain useful. Reproduce the baseline with fixed assumptions. Investigate meaningful thresholds, competing explanations and opportunity distribution. Compare small candidate adjustments against the same cases. Record what the evidence supports, what must remain true and what needs playable validation.

Our persistent example is **Project Crossfire**, a fictional turn-based tactical game. The player selects a weapon before entering an encounter. The designer wants close-range burst, flexible medium-range action and long-range reach to represent different reasons to select a weapon. The persistent balance question is CF-01: can the medium-range option establish a meaningful role without removing the reasons to take the other two weapons?

The paper fixture isolates that question from a complete combat game. It does not model incoming fire, aiming, ammunition, cover, discovery, animation, weapon swapping or player preferences. Treat its simplified values as model inputs rather than proposed production tuning.

## Quick worksheet: investigate one balance relationship

```markdown
### Balance investigation card
- Project / question ID / build or rules version:
- Intended player decision and option roles:
- Observed problem / evidence location / limitations:
- Baseline parameters and units:
- Representative favorable, ordinary and unfavorable cases:
- Outcome measure / decision criteria:
- Suspected cause / competing explanation:
- Candidate change / values held constant:
- Protected relationships / regression cases:
- Result / confidence / decision owner / next action:
```

**Using this worksheet:** Start with one disputed relationship. Keep the case IDs, parameter versions and evidence references throughout the five phases. Transfer the findings, not five copies of the same source data, into the master brief. Use Unknown for missing information, Pending for tests not yet performed and Not applicable with a short reason. A small project can keep this card as the entire investigation record until additional detail is needed.

**Worked example: Crossfire, CF-01.**

| Field | Candidate entry |
|---|---|
| Intended decision | Select a weapon based on the engagement it is expected to support. |
| Concern | The medium-range Carbine has no unique completion-time advantage against a representative 9 HP target at distance 5. |
| Baseline | Crossfire paper rules A; 4 AP per turn, three fixed loadouts. |
| Candidate | Increase Carbine damage from 4 to 5, keeping other rules unchanged. |
| Protected roles | Shotgun close burst; Heavy Rifle long reach and high single-hit damage. |
| Evidence | Deterministic paper comparisons; actual player choice and encounter mix unknown. |

A result that improves the paper case may make a useful candidate for a playable test. It is not evidence that the game is now balanced.

## Phase 1: Establishing the Balance Target

### Step 1: Concept Guardrail

Balance is relative to a target. Two character classes can have identical expected damage yet differ in survival, access to objectives, recovery cost or the information needed to use them. A single metric might be appropriate for a specific question, but it rarely defines the entire experience.

Describe the situation, the intended decision, the information available before making it and the consequence. Separate an intended disadvantage from an unintended dead end. A short-range weapon should sometimes be inconvenient at long range; whether the player can reasonably anticipate or respond to that limitation is part of the actual design question.

A target is not merely a number. It can be a relationship such as: the close-range option should reward entering its effective distance, while the long-range option should let the player act before closing the gap. Express the claim precisely enough to identify a counterexample.

Use [[Game Design/Combat Design/Damage Health and Survivability|Damage Health and Survivability]] to examine the relationship between damage and durability. Use [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|Research Questions and Design Hypotheses]] when a target needs evidence beyond the mechanical model.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Identify what the player chooses, when the choice is made and which options are viable.
2. Describe the purpose of each option, the situation where it should excel and the cost of using it outside that situation.
3. Establish a primary outcome measure and a tie-breaker for your model. Record other dimensions that the model omits.
4. Select a small set of representative cases, including a case where each option should be useful.
5. Define a success condition and protected relationships before proposing an adjustment. Record whether these are design decisions or empirically supported targets.

#### Phase 1 Audit Table (Crossfire Target Relationships)

| **Option** | **Intended reason to select it** |
|---|---|
| Carbine | Flexible medium-range action; two modest attacks in a turn when already in range. |
| Shotgun | High burst within close range; must spend movement to reach distant targets. |
| Heavy Rifle | Reach and high damage per hit; its 3 AP cost limits it to one attack per turn. |

The primary paper measure is **fewest turns to defeat the target**, followed by **fewest AP actually spent** when turn counts tie. The latter is a comparison convention: spare AP would be useful only if the actual game supplies meaningful alternative actions. A lower AP cost or fewer turns does not establish player preference. Unresolved ties remain ties.

| Case | Distance (tiles) | HP | Intended comparison |
|---|---:|---:|---|
| C1 | 2 | 6 | Shotgun should win the AP tie-break. |
| C2 | 2 | 12 | Shotgun should win on turns. |
| M1 | 5 | 4 | Carbine should win the AP tie-break. |
| M2 | 5 | 9 | Carbine should win on turns. |
| L1 | 8 | 8 | Heavy Rifle should win on turns. |
| L2 | 8 | 9 | Investigate the effect of crossing its one-hit threshold. |

These are example target relationships, not universal acceptance criteria. CF-01 specifically investigates M2 and protects C1, C2, M1 and L1. L2 is a known risk case where a new tie is permitted for investigation, not automatically approved.

Notice that each case may have several legal options. The aim is not to force the correct answer through artificial restrictions. A player may choose an option for reasons outside the model, such as information, risk or expression.

#### Red Flag Diagnostic 1.1: The Equality Trap

- **Condition A (Undeclared Target):** Are you changing a value because another option has a different number, without describing which player outcome should change?
- **Condition B (Protected Role Missing):** Can the team agree on an improvement without being able to name a reason to retain the other options?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the balance target needs work before a numerical adjustment can be assessed. Record an intended relationship, its exceptions and at least one contrasting case.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Role Comparison

Create one case where each option should have an advantage and another where it should face a meaningful cost. Compare the relevant player outcomes rather than listing raw statistics. If all options are intended to be equally capable in a specific dimension, state that explicitly and explain which other dimensions differentiate them.

For Crossfire, equal damage per turn would remove part of the Shotgun's intended close-range advantage. Equal range would remove the cost of reaching close range. Neither equality is an appropriate default target.

##### Protocol B: The Protected Relationship

Name the improvement and what you refuse to lose in the current experiment. Crossfire wants the Carbine to defeat the M2 target in fewer turns while retaining the Shotgun's close advantage and the Heavy Rifle's L1 advantage. If no parameter change can meet those conditions, revisit the role or rules rather than quietly abandoning the original constraints.

Agree with the responsible owner on whether the protected relationship is a hard requirement or a preference. In a production game, include changes to unlock order, encounter composition and intended difficulty as possible reasons to revisit the target.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Balance Target
- Investigation ID / rules version:
- Player decision and information available:
- Intended option roles / deliberate disadvantages:
- Primary measure / tie-breaker / omitted measures:
- Representative case IDs and conditions:
- Target relationship / reason:
- Protected relationships / acceptable exceptions:
- Evidence supporting the target / assumptions:
- Decision owner / affected owners:
```

## Phase 2: Baselines & Mechanical Breakpoints

### Step 1: Concept Guardrail

A parameter change matters when it changes something the player can actually do or experience. Damage per AP is a useful arithmetic comparison, but it doesn't account for the number of attacks that fit into one turn, movement required to reach a target or excess damage after the target has been defeated.

A **breakpoint** is a threshold where the outcome changes discontinuously. The number of attacks needed to defeat a target may fall from three to two. A movement cost may prevent an attack from fitting into the current turn. An option can become significantly more useful without a large percentage increase in its nominal strength.

Establish the current rules and reproduce a baseline before comparing another version. A baseline with different assumptions makes the comparison harder to interpret.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Record exact inputs, units, legal ranges, rounding, action order and state changes.
2. Select representative state boundaries, including values just below, at and above important thresholds.
3. Work through at least one case manually. Distinguish AP spent from AP available and unused AP.
4. Record intermediate outcomes, completion time and ties. Identify impossible cases instead of treating them as zero-cost successes.
5. Reproduce the baseline in the same fixture before introducing candidate values.

#### Crossfire Paper Fixture A

Use pencil and paper. Draw a straight line of nine dots labeled 0 through 8. Put a player mark at dot 0 and one stationary target at the dot given by the case's distance. Select a weapon before the encounter; you cannot switch during it. Reset the paper state for each weapon and comparison.

| Weapon | Attack cost (AP) | Damage per hit (HP) | Inclusive range (tiles) |
|---|---:|---:|---:|
| Carbine | 2 | 4 | 5 |
| Shotgun | 2 | 6 | 2 |
| Heavy Rifle | 3 | 8 | 7 |

- Begin turn 1 with 4 AP. At the start of each later turn, reset to 4 AP; unused AP is lost.
- Move one tile toward the target for 1 AP. Stop moving when the target is within weapon range. No other movement is needed in this fixture.
- Attack only when the distance is at most the selected weapon's range and current AP is at least the attack cost. Pay the full cost and immediately subtract damage; hits are guaranteed.
- Clamp target HP to zero after lethal damage. Stop the encounter immediately when HP reaches zero. Attacks cannot be split across turns.
- End your turn when the next necessary action doesn't fit. The target does not move, act or heal. There is no ammunition limit, armor, cover, swapping or additional action.
- A rejected action changes neither AP, position nor HP. Do not count rejected actions as progress.
- Record the turn in which the target reaches zero HP and the total AP spent on movement and attacks. Do not charge for ending a turn or unused AP.

These rules intentionally give you complete information and a stationary target. An actual combat game usually introduces other priorities, especially enemy behavior, risk, opportunities and usable movement.

```markdown
### Crossfire turn record
- Case ID / rule version / selected weapon:
- Initial distance / target HP:
| Turn | Action | Distance after | HP after | AP remaining |
|---|---|---|---|---|
| 1 | Start | | | 4 |
| | | | | |
- Completion turn:
- AP spent on movement:
- AP spent on attacks:
- Total AP actually spent:
```

#### Phase 2 Audit Table (Crossfire Baseline A)

Each cell is **completion turn / total AP spent**. Compute the cases yourself before consulting the table.

| Case | Carbine | Shotgun | Heavy Rifle |
|---|---:|---:|---:|
| C1 | 1 / 4 | 1 / 2 | 1 / 3 |
| C2 | 2 / 6 | 1 / 4 | 2 / 6 |
| M1 | 1 / 2 | 2 / 5 | 1 / 3 |
| M2 | 2 / 6 | 2 / 7 | 2 / 6 |
| L1 | 2 / 7 | 3 / 10 | 1 / 4 |
| L2 | 3 / 9 | 3 / 10 | 2 / 7 |

M2 is an exact tie between the Carbine and Heavy Rifle on both measures. The Carbine is not uniquely superior in this case. This is narrower than declaring that the Carbine is useless; M1 already demonstrates its benefit under a different health threshold.

#### Reproduce the Baseline

For L1, choose the Heavy Rifle. Move once (distance 7, AP 3), attack once (HP 0, AP 0), complete on turn 1 and spend 4 AP. For the Carbine, move three times on turn 1 (distance 5, AP 1); neither attack fits, so end the turn. On turn 2, attack twice (HP 4 then 0), spend 7 AP in total and complete on turn 2.

For M2 with the Carbine, turn 1 contains two attacks, leaving 1 HP. Turn 2 contains one attack. The third hit therefore costs a further turn, even though only 2 AP of that turn are used. The Heavy Rifle deals 8 damage on turn 1 and the remaining 1 HP with a second hit on turn 2.

If the target starts within range, the number of attacks required is the target's positive HP divided by positive damage, rounded up to a whole hit. Attacks per full turn are 4 divided by attack cost, rounded down. For a stationary target already in range, divide required attacks by attacks per full turn and round up. With movement, calculate the remaining AP on the arrival turn; the simple stationary formula no longer includes setup cost.

#### Inspect the Breakpoints

| Target HP (already in range) | Carbine 4 damage | Carbine 5 damage |
|---:|---:|---:|
| 4 | 1 hit / 1 turn | 1 hit / 1 turn |
| 5 | 2 hits / 1 turn | 1 hit / 1 turn |
| 8 | 2 hits / 1 turn | 2 hits / 1 turn |
| 9 | 3 hits / 2 turns | 2 hits / 1 turn |
| 10 | 3 hits / 2 turns | 2 hits / 1 turn |
| 11 | 3 hits / 2 turns | 3 hits / 2 turns |
| 12 | 3 hits / 2 turns | 3 hits / 2 turns |

At 5 HP the candidate saves an attack but not a turn. At 9 and 10 HP it saves both. At 11 HP it no longer saves an attack. The change from 4 to 5 is a 25% damage increase, but the turn reduction depends on the state.

Now start at distance 6 with a 9 HP target. The candidate Carbine needs one movement and two attacks. The total is 5 AP, but the first movement leaves 3 AP on turn 1. Only one attack fits; the second takes turn 2. The candidate one-turn result from M2 does not automatically transfer to every distance.

#### Red Flag Diagnostic 2.1: The Invisible Threshold

- **Condition A (Average-Only Comparison):** Does the analysis use average damage, DPS, a nominal percentage or a typical enemy while ignoring important action or health thresholds?
- **Condition B (Unreproducible Baseline):** Would two designers using the stated inputs and rules disagree about the number of actions, resources or turns needed?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the apparent balance result may be an artifact of the metric or an underspecified model. Reproduce the baseline and inspect the relevant thresholds before choosing new values.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Boundary Sweep

List the state immediately below, at and above each important breakpoint. For Crossfire at baseline, the Carbine's two-hit capacity reaches 8 HP; 9 HP introduces a third hit. For 5 damage the corresponding capacity reaches 10 HP. Repeat the check at a distance requiring movement. A state that crosses one threshold may also cross another.

Don't examine damage thresholds exclusively. Check whether a cooldown becomes ready within the same opportunity, whether a purchase leaves enough currency for another purchase or whether a movement adjustment changes which locations are reachable. The appropriate measure depends on the decision.

##### Protocol B: The Reproduction Contract

Write the exact state, action order, eligibility, rounding rules and expected output. Give another designer enough information to reproduce the comparison without your assistance. Ask implementation and QA owners to confirm that a playable fixture implements the same conditions.

For a data-driven project, [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges|Parameters Units and Tuning Ranges]] explains how to identify inputs and constraints. [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models|Spreadsheets and Balance Models]] helps preserve inspectable calculations if you later move beyond pencil and paper.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Baseline & Breakpoints
- Baseline build / rule version:
- Parameters / units / legal ranges:
- State, eligibility, rounding and action order:
- Case inputs / expected outcomes / observed outcomes:
- Reproduction trace / evidence location:
- Relevant below / at / above thresholds:
- Infeasible cases / ties / omitted conditions:
- Baseline discrepancy / owner / required fix:
```

## Phase 3: Sensitivity & Strategy Analysis

### Step 1: Concept Guardrail

A parametric model can help explain which situations are sensitive to a value change. It cannot identify how often players actually encounter those situations without appropriate evidence.

An option **dominates** another on a declared set of measures if it is no worse for every compared case and strictly better for at least one. A tool that wins a single encounter is not globally dominant. A tool that is tied on turns but costs less AP may be preferable under the model's tie-break rule; a different player objective could produce a different result.

Investigate a suspected dominant strategy across the relevant situations, the information available, resource constraints and the surrounding game. A narrow model can expose an important warning without proving that a strategy dominates actual play.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Identify the parameter that might explain the observed relationship. Record other plausible explanations, including encounter opportunities and information.
2. Compare small changes around the current value and inspect what crosses a threshold.
3. Compare options at favorable and unfavorable distances and health values. Include setup cost.
4. Examine how the result changes under a different plausible distribution of situations.
5. Record which dominance claims the compared dimensions support and which dimensions remain omitted.

#### Phase 3 Audit Table (Crossfire Sensitivity)

Compare two independent candidates against A. B changes Carbine damage from 4 to 5. C changes Heavy Rifle attack cost from 3 AP to 2 AP. Neither variant changes the remaining values.

| Rules | Carbine damage | Heavy Rifle attack AP | Purpose of comparison |
|---|---:|---:|---|
| A | 4 | 3 | Reproduce baseline. |
| B | 5 | 3 | Test Carbine hit threshold. |
| C | 4 | 2 | Expose sensitivity to the Heavy Rifle action threshold. |

C illustrates a plausible but risky way to make the expensive attack fit more easily. It is not intended as a solution to CF-01. In a full turn within range, the Heavy Rifle moves from one attack and 8 potential damage to two attacks and 16 potential damage. Its AP cost decreases by one third, but its maximum attacks per turn double. This is why a single percentage change can conceal a much larger opportunity change.

| Case | A preferred option(s) | B preferred option(s) | C preferred option(s) |
|---|---|---|---|
| C1 | Shotgun | Shotgun | Shotgun / Heavy Rifle |
| C2 | Shotgun | Shotgun | Shotgun / Heavy Rifle |
| M1 | Carbine | Carbine | Carbine / Heavy Rifle |
| M2 | Carbine / Heavy Rifle | Carbine | Heavy Rifle |
| L1 | Heavy Rifle | Heavy Rifle | Heavy Rifle |
| L2 | Heavy Rifle | Carbine / Heavy Rifle | Heavy Rifle |

The table applies the stated primary measure and tie-breaker; it does not assign a winner when both are equal.

In variant C, inspect the Heavy Rifle relative to the Carbine and Shotgun. Its 2 AP attack deals more damage than either other weapon and has greater range. Within this simplified fixture it is never worse on completion turns or total AP and can be better. That relationship holds throughout the declared model, not necessarily the actual game: ammunition, damage type, risk and other costs are not modeled. C would require a different meaningful disadvantage to justify using it in a complete system.

#### Compare the Opportunity Distribution

Suppose a fictional encounter set contains only C2, M2 and L1, and the player knows which encounter is coming. Variant B gives one clear preferred weapon in each case. That does not mean the encounters present the opportunities equally often.

| Assumed encounter mix (10 encounters) | C2 | M2 | L1 |
|---|---:|---:|---:|
| Close-heavy | 6 | 3 | 1 |
| Long-heavy | 1 | 3 | 6 |

Under the paper comparison the preferred options in the close-heavy mix are Shotgun 6, Carbine 3 and Heavy Rifle 1. In the long-heavy mix those counts become Shotgun 1, Carbine 3 and Heavy Rifle 6. This is not an estimate of actual selection rate. Players may not know the upcoming case, may keep a loadout across encounters or may prefer other dimensions of performance.

Before changing a weapon because of low selection, compare the actual opportunities players face, what they knew when selecting and how they can respond. If the distribution itself defeats the intended role, adjusting the content may be preferable to adjusting the weapon.

#### Red Flag Diagnostic 3.1: The Dominant Option

- **Condition A (Displaced Role):** Is one option no worse across the meaningful compared contexts and better in some, with no identified countervailing cost within that scope?
- **Condition B (Opportunity Confusion):** Is a low selection or success rate being attributed to tool strength before examining the situations in which the option was available or appropriate?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates a possible role or opportunity problem. Preserve the compared context and investigate the omitted dimensions before claiming global dominance or selecting a fix.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: The Sensitivity Comparison

Change one value, record the intermediate state and trace which thresholds move. Compare the baseline with the smallest plausible alternative and a contrasting adjustment. Examine limits: at what value does the change begin to affect the desired case, and at what value does it begin to displace a protected role?

Crossfire B is preferable to C for CF-01 because B changes the Carbine's relevant damage threshold while leaving the Heavy Rifle action contract intact. C demonstrates a much broader structural change. Further increasing Carbine damage to 6 would match the Shotgun's damage, AP cost and exceed its range in the paper model. That is a warning boundary, not a recommendation.

##### Protocol B: The Opportunity Audit

Examine the distribution of situations before the outcome. Separate cases where the option was unavailable, selected but not usable, usable but not chosen, and chosen but ineffective. If available, stratify real evidence by relevant progression, skill, mode and scenario instead of treating all opportunities as interchangeable.

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Content Design & Scaling Workbook|Content Design & Scaling Workbook]] when the actual issue is a content family that repeatedly demands the same approach. If player information is the suspected cause, use appropriate observation rather than assuming an arithmetic change will teach the player the role.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: Sensitivity & Strategy
- Suspected cause / competing explanations:
- Candidate parameter values / fixed controls:
- Boundary comparison and response:
- Preferred options / ties / compared measures:
- Possible dominance claim / precise scope / counterexamples:
- Opportunity distribution / assumptions versus observations:
- Omitted costs and contexts:
- Candidate to carry forward / alternative investigation:
- Owner / next action:
```

## Phase 4: Controlled Tuning

### Step 1: Concept Guardrail

The objective of a tuning pass is to change an intended outcome and learn why it changed. If you edit damage, health, range, encounter layout and AI simultaneously, you may reach an acceptable result but have little understanding of what produced it.

Some parameters form an indivisible contract. A movement adjustment might require several coordinated values to maintain a jump's height and duration. In that case, document the coherent change as one candidate and do not claim to isolate the individual contributions. Keep other conditions stable when possible and record where they cannot be.

Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|Experimental Design and Controlled Iteration]] to design an appropriate comparison.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Select the candidate with the narrowest plausible relationship to the target outcome.
2. Capture exact before/after values and the affected rule version. Establish how to restore the baseline.
3. Declare predicted improvements and protected relationships before executing the comparison.
4. Run the same cases on the candidate. Record unchanged, improved and worsened outcomes, including ties.
5. Compare against the alternative and classify the candidate: retain for further testing, revise, reject or investigate a different cause.

#### Phase 4 Audit Table (Crossfire Candidate B)

| Case | A Carbine | B Carbine | Interpretation |
|---|---:|---:|---|
| C1 | 1 / 4 | 1 / 4 | No change. |
| C2 | 2 / 6 | 2 / 6 | No change. |
| M1 | 1 / 2 | 1 / 2 | No change. |
| M2 | 2 / 6 | 1 / 4 | Desired turn reduction. |
| L1 | 2 / 7 | 2 / 7 | No change. |
| L2 | 3 / 9 | 2 / 7 | Now ties Heavy Rifle. |

The other two weapons have exactly the same results as in A. M2 changes from three hits to two. The 9 HP target can now be defeated with two 5-damage attacks in a single 4 AP turn. M1 still finishes in one attack for 2 AP: the extra damage has no effect on its completion outcome.

B preserves the named close and long guardrails, but L2 becomes a tie. Do not hide that trade-off. The Heavy Rifle still has a unique L1 turn advantage, but its relative value at a higher-health distant target has changed. The question is whether that additional flexibility is compatible with the intended relationship.

#### Compare the Alternative

| Case | C Heavy Rifle | Effect on target relationship |
|---|---:|---|
| C1 | 1 / 2 | Ties Shotgun. |
| C2 | 1 / 4 | Ties Shotgun. |
| M1 | 1 / 2 | Ties Carbine. |
| M2 | 1 / 4 | Heavy Rifle wins instead of Carbine. |
| L1 | 1 / 3 | Heavy Rifle remains preferred. |
| L2 | 2 / 5 | Heavy Rifle remains preferred. |

C fails the named close and medium guardrails. Reject it for the current decision rather than combining both adjustments. A combined candidate would answer another question and need its own comparison.

**Candidate disposition:** Retain B for further investigation. Keep A as the baseline and rollback value. C is rejected for CF-01. Do not mark B as production-approved.

#### Red Flag Diagnostic 4.1: The Moving Target

- **Condition A (Confounded Change):** Did other conditions change between the baseline and candidate such that the result cannot be attributed to the intended comparison?
- **Condition B (Success Criteria Drift):** Were the evaluation conditions changed after unfavorable results appeared, without recording the revised question and its reason?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the apparent success may not resolve the original balance question. Restore a comparable baseline or explicitly open a new investigation.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Candidate Ledger

Record the parameter, before and after values, units, revision, reason, predicted effect and affected dependencies in one place. Attach the exact cases that evaluate the change. If another designer edits the same data, either freeze a comparison copy or recreate the baseline under the new version.

For Crossfire, the entire B ledger is Carbine.damage: 4 HP to 5 HP; all other paper inputs fixed. If the Heavy Rifle cost changed in the same version, the original B comparison would no longer describe that version.

##### Protocol B: The Reversal and Review

Where practical, restore the original value and reproduce the baseline outcome. In the paper fixture, returning the Carbine damage to 4 should return M2 to three hits and two turns. If that doesn't happen, identify the other changed condition.

On a production project, the design owner describes the intended outcome and constraints. The implementation or data owner confirms whether the proposed value is safe and supported. QA assists with reproducible checks and affected areas, while production coordinates the delivery commitment. The workbook is not a substitute for the project's change-control process.

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Controlled Tuning
- Change ID / baseline and candidate versions:
- Parameter / unit / before / after:
- Fixed conditions / coordinated changes:
- Predicted target effect / protected cases:
- Comparable results / evidence location:
- Unchanged, improved and worsened relationships:
- Alternative candidate / disposition:
- Rollback / restore check:
- Retain, revise, reject or escalate / reason:
- Implementation and review owners:
```

## Phase 5: Validation & Regression

### Step 1: Concept Guardrail

A candidate that resolves its original test case is not automatically balanced. The test may have been too narrow, the result may depend upon an unrepresentative distribution or the change may affect a different mechanic in the complete game.

Separate three kinds of evidence:

- **Rule Verification:** Does the model or implementation produce the specified mechanical result?
- **Integration Verification:** Does the changed value preserve the relevant feature, encounter, progression and data contracts?
- **Experience Evaluation:** Do players actually understand, choose and use the options in the intended way under representative conditions?

You need evidence appropriate to the claim you intend to make. If the player experience is unknown, keep it unknown. Don't replace a playtest result with a model or assume an implementation is correct because the paper math works.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Repeat target and protected cases with the selected candidate and confirm the expected rules.
2. Add contrasting cases not used to select the candidate. Include state boundaries and downstream dependencies.
3. Investigate the candidate's worst plausible consequence within the current scope.
4. Establish the remaining integration and experience questions and how they will be tested.
5. Record the approval scope, outstanding work, rollback decision and triggers for a new review.

#### Phase 5 Audit Table (Crossfire Transfer and Regression)

Use the same paper rules and ranking measure. B1 and B2 are additional cases reserved for the regression comparison rather than the initial candidate selection.

| Case / inputs | A preferred | B preferred | B results (Carbine, Shotgun, Heavy Rifle) |
|---|---|---|---|
| B1: distance 3, HP 10 | Shotgun | Carbine | 1 / 4, 2 / 5, 2 / 6 |
| B2: distance 7, HP 10 | Heavy Rifle | Carbine / Heavy Rifle | 2 / 6, 3 / 9, 2 / 6 |

B1 shows the candidate gains another one-turn outcome just outside Shotgun range. B2 shows another distant high-HP tie. The result supports the intended flexibility in one context and reveals a potential erosion of long-range specialization in another. The original target tests alone would not describe that effect.

| Check | Expected result / evidence required |
|---|---|
| Exact range | A target at the listed range is eligible; one tile farther is not. |
| Exact AP cost | An attack with exactly its cost remaining is legal. One AP less is not. |
| Rejected action | Distance, HP and AP remain unchanged. |
| Overkill | HP clamps to zero; no further action or cost is required. |
| End turn | New turn resets to exactly 4 AP, with no carryover. |
| CF-01 target | B completes M2 with the Carbine on turn 1 for 4 AP. |
| Protected cases | B preserves C1, C2, M1 and L1 preferred options. |
| New ties | L2 and B2 remain explicitly recorded. |
| Integration | Actual AP, range, damage, armor, UI and encounter values agree with the supported rules. |
| Experience | Investigate whether choices vary with anticipated situations rather than the Carbine becoming the default. |

The first eight rows can be investigated on paper. The final two need a suitable playable fixture and player evidence. Actual player decision quality, encounter distribution, survivability, alternative use of AP and interaction with additional rules remain unknown.

#### Plan the Playable Comparison

Use a representative collection of encounters, not merely an arena created to favor the Carbine. Establish what players know before selecting a loadout. Keep availability and instructions consistent between A and B, account for repeated exposure and document departures from the comparison. Record selection and context, opportunities to act, completion, relevant incoming risk and the reason players give for their choices separately.

The [[Game Design/Workbooks & Tools/Production & Maintenance/Playtest Planning & Iteration Workbook|Playtest Planning & Iteration Workbook]] provides the process for collecting and interpreting this evidence. The balance brief owns the mechanical candidate and protected relationships; the playtest brief owns the observed evidence and its limits.

#### Red Flag Diagnostic 5.1: The Displaced Problem

- **Condition A (Local Success, Global Loss):** Did the candidate improve the target case while damaging a protected role, progression boundary or related mechanic?
- **Condition B (Unsupported Approval):** Is the change marked balanced or approved without distinguishing model verification from integration and experience evidence?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the scope of the conclusion exceeds the evidence or that the change needs another investigation. Record the trade-off, clarify the decision and revalidate the affected cases before increasing the approval scope.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Regression Contract

Preserve the baseline, candidate and exact case inputs so the same checks can be rerun after other changes. Add any newly discovered failure or boundary to the regression set. Define whether the case must preserve a particular relationship or merely remain within a declared tolerance.

Crossfire's B2 distant tie is not a failed hard constraint, but it is a review obligation. If the actual game supplies few distant 8 HP targets and many 10 HP targets, the Heavy Rifle's intended advantage may be less visible than the original fixture suggested.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|Design Test Fixtures and Regression Checks]] to establish repeatable checks and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|Acceptance Criteria and Working with QA]] to agree on testable conditions.

##### Protocol B: The Decision Boundary

Choose the next investment using the evidence you actually have. A paper candidate may be retained for a playable test, revised because of a regression, rejected or deferred while a content or information problem is investigated. Assign ownership and record the conditions that reopen the question.

In a live game, additional concerns include the current player economy, progression commitments, expectations and communication. [[Game Design/Live Game Design and Operations/Live Balance Changes and Player Trust|Live Balance Changes and Player Trust]] provides a starting point for those concerns. It is not enough to demonstrate that a new value improves a paper case if it invalidates an existing player commitment.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Validation & Regression
- Candidate version / comparison baseline:
- Target and protected case results:
- Additional boundary / transfer / regression cases:
- Rule verification evidence:
- Integration verification scope and status:
- Experience evidence and limitations:
- Newly observed risks / unresolved trade-offs:
- Approval scope / rollback decision:
- Revalidation triggers / responsible owners:
- Next review / disposition:
```

## Master Deliverable: The Balance & Tuning Brief

### How to Synthesize Your Results

Consolidate the five phase outputs into a single record that can be reviewed alongside the authoritative data and existing feature or systems documentation. Link the original case traces rather than duplicating them. Maintain the investigation ID when the work moves between designers, content authors, implementation and QA.

```markdown
# [Project] - [Relationship] Balance & Tuning Brief
> **Investigation ID:**
> **Owner:**
> **Baseline / candidate revision:**
> **Status:** Investigating / Candidate for test / Accepted within scope / Rejected / Under revision

## 1. Balance Target
- Player decision / option roles:
- Intended relationship / protected cases:
- Measure / tie-breaker / omitted dimensions:
- Evidence or assumptions behind target:

## 2. Baseline & Breakpoints
- Authoritative rules / parameter values / units:
- Comparison fixture / case IDs:
- Baseline outcomes / reproduction trace:
- Relevant boundaries / action opportunities:
- Discrepancies / unsupported cases:

## 3. Sensitivity & Strategy
- Suspected cause / alternatives:
- Parameter response / meaningful thresholds:
- Comparisons / ties / dominance scope:
- Opportunity distribution / supporting evidence:
- Candidate and remaining uncertainty:

## 4. Controlled Tuning
- Change ID / values before and after:
- Fixed conditions / affected dependencies:
- Predicted and actual comparable results:
- Protected relationships / trade-offs:
- Alternatives and disposition:
- Rollback / ownership:

## 5. Validation & Regression
- Target / protected / additional case outcomes:
- Rule verification:
- Integration verification:
- Experience evidence:
- Open risks / approval scope / next review:
- Revalidation triggers / owner:

## Decision Record
| ID | Question or decision | Status / evidence | Owner / next action |
|---|---|---|---|
| | | | |
```

## Worked Example: Crossfire Balance & Tuning Brief

| **Field** | **Current record** |
|---|---|
| Investigation | CF-01, medium-range weapon role. |
| Target | Carbine uniquely fastest at M2; preserve C1, C2, M1 and L1. |
| Baseline | A: Carbine damage 4, Shotgun damage 6, Heavy Rifle damage 8; costs 2, 2 and 3 AP. |
| Baseline concern | M2 Carbine and Heavy Rifle tied at 2 turns and 6 AP. |
| Candidate B | Carbine damage 5; other values fixed. |
| Candidate effect | M2 Carbine 1 turn, 4 AP; protected case preferences unchanged. |
| Rejected C | Heavy Rifle attack cost 2 AP; displaces named close and medium roles. |
| Regression | L2 and B2 become Carbine / Heavy Rifle ties; B1 shifts from Shotgun to Carbine. |
| Opportunity evidence | Two illustrative encounter mixes, no actual encounter or selection data. |
| Scope | Deterministic paper model only; playable integration and experience review pending. |
| Decision | Retain B for further investigation; restore A if evidence warrants. |
| Owner / next action | Design owner agrees representative encounter set and comparable playable evaluation with affected owners. |

The result is a supported recommendation for the next experiment, not a declaration that Crossfire's weapons are balanced. If the real game has different encounter distributions, enemy behavior or meaningful spare-AP actions, return to the balance target and baseline.

## Carry the balance question between workbooks

Marsh Warden's MW-01 investigation concerns whether suggesting lure placement replaces the player's observation of creature behavior. A related tuning question might ask how long a creature remains distracted by a lure once placed. Keep that new question identifiable, for example MW-02, and link it to the original intent rather than conflating duration with the placement recommendation.

The Systems & Dependencies Workbook can establish which enemy, movement and timing rules consume the distraction duration. The Feature Design & Specification Workbook owns the supported behavior and units. The tuning brief can compare duration against crossing opportunities, preserving the intent that players read the creature. The Playtest Planning & Iteration Workbook can establish whether real players understand the relationship. If most crossings never require this decision, investigate the content family before increasing every lure duration.

For economic relationships, [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation|Economy Balance and Inflation]] extends the inquiry to longer-term purchasing power and resource flows. The same investigation record can be applied, but its outcome measures and cases need to reflect those longer horizons rather than assuming that combat turn comparisons transfer directly.

When a change is accepted, update the record that owns the relevant values. If new evidence contradicts the decision, reopen it with the earlier comparison accessible. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook|Design Health Check Workbook]] for broader unresolved design problems and the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook|Design Autopsy Workbook]] for lessons after the milestone.

## Before you close the tuning investigation

- [ ] The intended relationship, comparison measure and protected roles are identifiable.
- [ ] The baseline can be reproduced from its inputs and rules.
- [ ] Important thresholds and representative opportunities have been investigated.
- [ ] The candidate has an exact version and a reversible change record.
- [ ] Ties, unchanged results and negative consequences remain visible.
- [ ] The candidate has been checked against contrasting and downstream cases.
- [ ] Mechanical model results, playable integration and player evidence remain separate.
- [ ] The approval scope, unresolved questions and revalidation triggers are recorded.

The goal is not to make every number match. It is to preserve the choices and consequences that make the game worth playing, with enough evidence to understand what you changed and why.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] when a different development question needs its own investigation.
