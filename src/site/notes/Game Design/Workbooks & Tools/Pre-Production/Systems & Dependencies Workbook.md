---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/pre-production/systems-and-dependencies-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This workbook guides an audit of interacting gameplay systems. Its worked case is fictional, and its numerical rules are teaching examples. Results from its paper model establish properties of that model, not player enjoyment or production readiness.

## How to Use This Workbook

### 1. Purpose & Mindset: Designing the Relationships

Imagine you're making a game about maintaining a settlement during a storm. Your economy designer adds a fuel cost to the water pump. Your encounter designer adds a threat that damages the generator. Your progression designer makes clean water a requirement for unlocking repairs.

Each feature has a perfectly reasonable purpose. Then you play the game and discover that losing power prevents you from pumping the water you need to repair the power supply.

Nobody intended to create a situation from which the player couldn't recover. The problem exists in the relationship between the rules, not in any one rule considered separately.

The mindset of this workbook is **designing the relationships, not just the parts**:

- **Expose the Dependencies:** Identify what each mechanic needs, changes and makes possible.
- **Protect the Shared Rules:** Preserve consistent behavior when mechanics interact, rather than adding exceptions every time a new combination appears.
- **Investigate the Consequences:** Trace the results of a proposed change through the game before approving the change in isolation.

Use this workbook during pre-production when you're establishing interacting systems, or during production when a change to one feature has consequences elsewhere. The [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence|Systemic Design and Emergence]] chapter explains why shared primitives can produce behavior beyond individually authored sequences. This workbook helps you map and evaluate those relationships in your own project.

The [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]] establishes the individual feature contracts. The [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook|Design Health Check Workbook]] helps diagnose problems in a playable build. Here we're concerned with the rules that connect features and the consequences that develop between them.

A gameplay dependency graph is not a task dependency graph. The former describes how the game behaves; the latter describes how work gets completed. Use [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|Development Dependencies and Risk]] when estimating production consequences. You may need both graphs, but don't confuse a loop in gameplay with a circular prerequisite in your schedule.

### 2. Prerequisites: What to Bring to This Session

- **Intended Experience:** The player decisions the interacting systems are supposed to support.
- **Current Rules:** Feature specs, prototype rules, data tables or the actual observed behavior in the current build. Identify discrepancies rather than treating all sources as equally authoritative.
- **Representative State:** A situation in which the systems interact, including resources, relevant actors, progression state and available actions.
- **Known Interactions:** Player discoveries, bug reports, content dependencies and exceptions already introduced.
- **Decision Owners:** The people authorized to change the shared rules and the owners of systems relying on them.

You can begin with one interaction between two mechanics. A solo developer does not need a diagram containing every object in the game. A larger team may maintain several linked maps, each describing a particular shared contract.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Identify the type of dependency failure this phase investigates.
2. **Stress-Test Audit:** Analyze & Evaluate. Complete the table, run the Red Flag Diagnostic and trace the relevant behavior.
3. **Spec Sheet Entry:** Extract & Document. Copy the resulting relationships, invariants and open decisions into your Systems Dependency Brief.

When a later phase reveals a missing rule, return to its definition. Don't add an acceptance case that assumes a decision the team hasn't made.

### 4. Protocol: The 3 Systemic Action Paths

| **Action Path** | **Operational meaning** |
|---|---|
| **A. Clarify the Shared Contract** | Establish the intended inputs, outcomes, ownership and precedence when systems interact. |
| **B. Rework the Relationship** | Change the resource flow, state dependency or feedback loop that produces an unwanted consequence. |
| **C. Bound the Interaction** | Introduce an explicit, understandable restriction or recovery path when the full combination is inappropriate for the experience. |

These paths are not ordered by preference. Sometimes a special-case rule is appropriate. The important distinction is whether the exception is an intentional part of the design or an undocumented patch that contradicts what players learned elsewhere.

### 5. Recommended Execution Flow

Select a cluster of related mechanics. Map their inputs and outputs, establish the shared rules, then trace representative combinations and failure states. Propose a bounded change, compare its consequences with the baseline and decide what to preserve, revise or investigate.

The persistent example in this workbook is **Project Breakwater**, a fictional settlement-management game. The player allocates generator power between a pump, a workshop and a beacon during a storm. These devices compete for a limited supply. Materials from the workshop can repair a damaged generator. The design question is whether allocation creates meaningful recovery decisions without introducing an unintended permanent failure state.

The worked paper model uses abstract turns and fully visible information. It does not simulate electricity, fluid dynamics, weather or the experience of playing a finished settlement game.

## Quick worksheet: trace one gameplay dependency

```markdown
### System interaction card
- Project / decision ID:
- Intended player decision:
- Source system:
- Output / state / resource:
- Dependent system:
- Required condition and timing:
- Shared rule / authority:
- Representative combined state:
- Expected consequence:
- Invariant:
- Failure or recovery case:
- Open question / owner / next test:
```

**Using this worksheet:** Use one card per relationship, not per object. Carry the relationship ID into the map, the shared contract and any affected tests. If several relationships depend on one rule, link the authoritative rule once. Record unresolved precedence or recovery boundaries in the Decision Record. For fields that don't apply, write Not applicable and a short reason. Use Unknown for missing information, Pending for work not yet performed and a link for information already recorded elsewhere. On a small project, keep the card as the working record and expand only when the decision needs it.

**Worked example: Breakwater, BW-01.** A workshop requires power and produces repair material. A damaged generator supplies less power, making the workshop harder to operate. The repair action requires materials, creating a potential circular dependency.

| Field | Candidate entry |
|---|---|
| Source | Generator power capacity |
| Dependent system | Workshop allocation |
| Required condition | Workshop receives 2 power during the work interval. |
| Output | 1 repair material at the end of that interval. |
| Recovery relationship | Spend 2 material to restore damaged generator capacity at the start of a later interval. |
| Invariant | The same unit of material cannot fund two repairs. |
| Open question | Can the player recover if the generator supplies less than 2 power and no materials remain? |

The answer depends on the rules, not on whether the workshop produces enough material during ordinary play. Trace the damaged state before approving the recovery loop.

## Phase 1: System Boundaries & Dependency Mapping

### Step 1: Concept Guardrail

A list of features tells you what the game contains. It doesn't tell you how those features affect each other.

Start with the player decision, then identify the systems that supply its information, eligibility, cost and consequences. A door might depend on power, access permissions and collision. It might affect navigation, enemy awareness and encounter progression. Each relationship needs a reason to exist.

A dependency arrow means that one element relies on or affects another in a stated way. It doesn't automatically mean that the source executes first, that the relationship is exclusive or that the systems must be implemented in separate classes.

The [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|Feature Contracts and Gameplay Interfaces]] chapter describes the guarantees another system can rely on. Use that vocabulary when labeling your map.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Choose one meaningful decision and list the mechanics directly involved in it.
2. For each mechanic, identify the state or resource it reads, the action or change it accepts and the outputs it supplies.
3. Draw arrows between the producers and consumers of those outputs. Label the dependency with the actual condition, not just the feature name.
4. Follow each connection in both directions. Ask what affects the source and which additional systems depend on the result.
5. Separate the current rules from proposed relationships and unresolved contracts. Do not treat every possible interaction as supported.

#### Phase 1 Audit Table (Breakwater System Inventory)

| **System** | **Inputs and outputs** |
|---|---|
| Generator | Reads damage state; supplies available power per interval. |
| Allocation | Reads available power and player requests; grants complete device allocations within capacity. |
| Pump | Requires 2 power; removes 2 flood units during an interval. |
| Workshop | Requires 2 power; produces 1 material during an interval. |
| Beacon | Requires 1 power; records 1 signal interval. |
| Storm | Adds 1 flood unit per interval. |
| Repair | Requires 2 materials and a damaged generator; restores capacity. |

The fictional player chooses which devices to power. The generator supplies a capacity, not a stored energy balance. Unused power does not carry forward. Materials and flood level persist between intervals; signal intervals accumulate as a separate objective measure.

```mermaid
flowchart TD
    G[Generator capacity] --> A[Player allocation]
    A --> P[Pump]
    A --> W[Workshop]
    A --> B[Beacon]
    P --> F[Flood level]
    S[Storm] --> F
    W --> M[Material stock]
    M --> R[Repair action]
    R --> G
    B --> Q[Signal objective]
```

This map describes selected gameplay dependencies. The feedback path from generator through workshop and repair back to generator is intentional. The diagram alone doesn't establish whether the loop can recover from every supported starting state.

#### Red Flag Diagnostic 1.1: The Isolated Feature Trap

- **Condition A (Invisible Consumer):** Can a change to a feature's output affect another feature without that relationship appearing in its specification or dependency map?
- **Condition B (Unspecified Dependency):** Does an arrow identify a relationship without stating what information, resource or guarantee actually passes between the systems?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies a possible blind spot. Trace the producer, consumer and relevant player-facing condition. A complete inventory of objects is less useful than an accurate map of the relationships involved in the current decision.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Input-Output Walkthrough

Take the workshop out of the diagram and ask what changes. The generator can still supply power. The pump and beacon can still operate. But the repair action loses its ordinary material source.

Now take the generator out of the diagram. All three powered devices lose their supply. A workshop failure and a generator failure therefore have different consequences even if both appear as unavailable repair material.

Record which dependencies are essential to the current experience and which are incidental to the current implementation. A material source could be substituted without necessarily changing the workshop's production contract.

##### Protocol B: The Boundary Expansion

Start with the immediate relationship and expand only until you can explain the consequence. If a material is also used for crafting upgrades, the repair cost has an additional consumer. If it cannot be spent on anything else, that particular competition does not exist.

For a combat example, a stun effect may influence enemy movement, attack eligibility, animation and target selection. You don't need to map the entire inventory system unless inventory changes the effect or depends on its outcome.

Use [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State|Mechanics, Rules and Game State]] to distinguish the relevant state from the action that changes it.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Boundaries & Dependency Map
- Project / decision ID:
- Intended player decision:
- Systems within scope:
- Producers / outputs:
- Consumers / required conditions:
- Labeled dependency map:
- External dependencies:
- Current / proposed / unresolved relationships:
- System owners:
```

## Phase 2: Shared Rules, Resources & Invariants

### Step 1: Concept Guardrail

When two mechanics consume the same resource, the system needs a rule that determines what happens when both attempt to use it. Saying that both devices require power is insufficient if the combined demand exceeds the generator's capacity.

A shared rule should be expressed at the appropriate level. If every machine has a custom interpretation of available power, the player has to relearn the relationship for each machine. If all machines follow one rule, the player can reason about a newly encountered device using what they already know.

An **invariant** is a condition that must remain true across the supported outcomes of a rule. In Breakwater, the total power granted cannot exceed the capacity available during the interval. That is a stronger requirement than saying that the power meter should usually look correct.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|Mechanic Specifications and System Validation]] to establish the observable behavior, boundary conditions and facts that must remain true.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Identify shared resources and state that several features read or change.
2. Establish the owner, units, valid range and timing of each value. Distinguish capacity from accumulated stock.
3. Identify conflicting requests and specify how eligibility and commitment are determined.
4. Record invariants that should hold after accepted, rejected and repeated requests.
5. Test the smallest set of combinations that distinguishes competing interpretations.

#### Phase 2 Audit Table (Breakwater Shared Contract)

The following rules define the paper fixture used throughout the workbook. They are agreed teaching assumptions, not recommendations for a real game.

| **Field** | **Candidate rule** |
|---|---|
| Generator state | Healthy supplies 4 power; Damaged supplies 2; Critical supplies 1. |
| Flood | Integer from 0 to 6; 6 ends the scenario in failure. |
| Materials | Nonnegative integer stock; persists across intervals. |
| Allocation | Select any subset of devices; accept the entire allocation only if total demand is within current capacity. |
| Repair | At interval start, spend 2 materials to restore a non-Healthy generator to Healthy. |
| Pump | If allocated, removes up to 2 flood units at resolution. |
| Workshop | If allocated, adds 1 material at resolution. |
| Beacon | If allocated, adds 1 signal interval at resolution. |
| Storm | Adds 1 flood unit at resolution. |
| Terminal state | At flood 6, no further interval may begin. |

For this fixture, an interval is a deliberate discrete turn rather than real time. For each interval, the repair opportunity precedes allocation; an invalid request can be corrected without advancing time. A successful repair cannot be repeated, because the generator is now Healthy. At its beginning, the player may request a repair. A valid repair commits immediately and supplies the restored capacity for the allocation in that interval. An invalid repair changes nothing. The player then submits an allocation. An over-capacity allocation is rejected, without resolving the interval. An empty allocation is legal and advances the interval.

Once accepted, apply workshop and beacon outputs once, and resolve flood as the previous flood plus 1 storm unit minus 2 if the pump is powered, bounded below by 0 and above by 6. This is a net change at the interval boundary; there is no intermediate failure check before pumping. Check terminal failure after resolution. A repair committed before allocation rejection remains committed. No automatic damage or random event occurs in the paper fixture.

The fixture has no independent win condition or fixed campaign length. The evaluation uses finite review horizons stated in each exercise. Signal is a measure of objective progress, not proof that the settlement has won.

#### Allocation Boundary Cases

| **Capacity / request** | **Expected result** |
|---|---|
| 4 / Pump + Workshop (4) | Accepted; both operate. |
| 4 / Pump + Workshop + Beacon (5) | Rejected; no interval output. |
| 2 / Pump (2) | Accepted; pump operates. |
| 2 / Workshop + Beacon (3) | Rejected. |
| 1 / Beacon (1) | Accepted. |
| 1 / Workshop (2) | Rejected. |
| Any nonterminal state / no devices (0) | Accepted; storm progresses. |

A duplicate submission of the same committed interval must not produce another set of outputs. The paper exercise advances exactly once per accepted interval. Engineering can establish how the eventual game identifies repeat requests; the designer specifies the required outcome.

#### Red Flag Diagnostic 2.1: The Shared Resource Contradiction

- **Condition A (Double Commitment):** Can separate consumers each accept a request based on the same available resource without accounting for the other's commitment?
- **Condition B (Unclear Priority):** Do simultaneous or competing requests have different results depending on an incidental order that isn't part of the intended rule?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the combined contract may be incomplete. Establish the resource authority and the accepted outcome before introducing special-case corrections to individual consumers.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Commitment Ledger

Write the stock before an action, the accepted cost, the produced output and the stock afterward. For a non-Healthy generator with 2 materials, an accepted repair leaves 0 materials and Healthy capacity. If the player then submits an illegal allocation, the repair remains paid; the interval has not advanced.

That outcome follows from the distinct commitment points. If the intended experience instead requires a combined preview and atomic submission of repair plus allocation, revise the contract explicitly. Don't let the UI present the first behavior while the simulation implements the second.

##### Protocol B: The Shared Policy Comparison

Compare the current all-or-nothing allocation with a different possible rule: accept as many devices as possible according to a priority list. With 4 power and all three requested, pump-first and workshop-second would operate both and omit the beacon. Beacon-first and pump-second would operate the beacon and pump, leaving one unused power.

These are different player-facing policies. Neither is inherently superior. The first asks the player to make the complete allocation decision, while the second requires the priority system to be understandable and controllable where appropriate.

Record the candidate before implementing it. The following phases retain the original all-or-nothing rule so comparisons remain interpretable.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Shared Rules & Invariants
- Shared resources / state / units / bounds:
- Resource and state authority:
- Eligibility and commitment:
- Resolution / precedence:
- Accepted and rejected outcomes:
- Repeated request behavior:
- Invariants:
- Candidate policies and unresolved questions:
- Boundary cases:
```

## Phase 3: Feedback Loops & Cascading Consequences

### Step 1: Concept Guardrail

A feedback loop exists when the result of a process changes a condition that influences later instances of that process. Feedback here does not mean the sound or visual effect that tells the player something happened.

A reinforcing loop amplifies a change through subsequent interactions. A balancing loop counteracts a change. Neither is automatically desirable or undesirable. An upgrade that makes further upgrades easier can support a power fantasy; the same relationship can undermine a competitive game's ability to offer meaningful recovery.

The Breakwater recovery loop can operate in either direction. Power enables material production, which enables repair, which restores power. Losing power reduces access to the workshop and therefore to recovery. The relevant question is whether the player has an intentional way to interrupt that deterioration.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Identify a change to a shared value and follow its effects through the dependency map.
2. Check whether any downstream effect changes the original value or its future availability.
3. Trace the relationship over multiple intervals rather than evaluating only the immediate outcome.
4. Identify resource limits, delayed effects, thresholds, recovery options and terminal states.
5. Distinguish intended consequences from conditions the player cannot reasonably predict or recover from.

#### Phase 3 Audit Table (Breakwater Recovery Trace)

Start Damaged with flood 2, materials 0 and signal 0. The player can operate the pump or the workshop, but not both.

| **Interval / action** | **State after resolution** |
|---|---|
| Start | Damaged, flood 2, material 0 |
| 1: Workshop | Damaged, flood 3, material 1 |
| 2: Workshop | Damaged, flood 4, material 2 |
| 3: Repair, Pump + Workshop | Healthy, flood 3, material 1 |
| 4: Pump + Workshop | Healthy, flood 2, material 2 |

At interval 3, the player spends the two materials before allocating power. The repaired generator supplies 4, enough to operate both devices. The workshop then produces one new material. The net material stock is 1, not 3 or 0.

This is one valid recovery path, not necessarily the path a player should choose. It sacrifices beacon progress and allows flood to rise before restoring capacity.

Now change only the starting damage state to Critical. With capacity 1 and no materials, neither the workshop nor pump can operate. The beacon is available but doesn't produce repair material or reduce flood. Every resolved interval increases flood by 1. Beginning at flood 2, the scenario fails after four intervals regardless of which legal allocation the player chooses.

This is a structural finding under the stated rules. If Critical is supposed to be an explicit terminal loss state, the result may be appropriate. If the intended experience promises a recovery opportunity, the contract doesn't provide one.

#### Red Flag Diagnostic 3.1: The Self-Sealing Failure State

- **Condition A (Recovery Depends on the Failed Resource):** Does restoring a system require an output that becomes unavailable when that system fails?
- **Condition B (Unbounded Amplification):** Can a reinforcing relationship repeatedly magnify a resource advantage or disadvantage beyond the intended range without an agreed limit or consequence?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies a potential structural risk. Trace representative starting states and determine whether the result is intentional. A failure state can be legitimate; a disguised continuation state with no meaningful recovery can be a different experience from the one the team intended.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: The Recovery Path Audit

For every state from which the game promises recovery, identify a legal sequence that can achieve the required outcome. Check the costs, time available and intervening threats.

Test Damaged at flood 4 and materials 0. Two consecutive workshop intervals would raise flood to 6 before a repair can be attempted. But the pump can first reduce flood, creating room to produce materials later. The state is not equivalent to Critical with no materials.

When checking recovery, don't confuse a path that exists with a path a player can recognize and execute. The structural result is the prerequisite for the player-facing investigation.

##### Protocol B: The Bounded Recovery Candidate

Consider candidate B: a manual salvage action available only while Critical. It occupies the entire interval, requires no power and adds 1 material at resolution. No devices may operate during that interval, and the storm still adds 1 flood. A repair may be requested at the beginning of a later interval using the usual rule.

From Critical, flood 2 and materials 0, two manual salvage intervals produce materials 2 and flood 4. A repair followed by pump allocation in interval 3 restores Healthy capacity and reduces flood to 3.

From Critical, flood 4 and materials 0, the same two intervals end at flood 6. The new path is not sufficient for every starting state. The designer must establish which Critical states are intended to remain recoverable before declaring the solution complete.

The candidate also creates a different player decision: give up a signal interval to build a recovery resource. Investigate whether the information and cost are understandable rather than assuming every fallback automatically improves the experience.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: Feedback & Cascading Consequences
- Feedback path / affected values:
- Representative initial state:
- Multi-step trace:
- Reinforcing or balancing effects:
- Intended bounds and terminal states:
- Supported recovery conditions:
- Counterexample / unreachable recovery:
- Candidate change and new trade-offs:
- Remaining uncertainty / next test:
```

## Phase 4: Emergent Interactions & Combination Testing

### Step 1: Concept Guardrail

Emergence is behavior produced through interacting rules rather than individually prescribing every sequence. It is not another word for randomness, nor is it permission to ignore unintended consequences.

A player who deliberately accepts a temporary flood increase to produce material may be using the settlement rules in a useful way. A player who discovers that submitting an allocation twice generates two materials without consuming another interval is exploiting a broken contract. Those observations require different responses.

The important question is whether the result follows the intended shared rules and supports or challenges the intended experience. Don't classify every unfamiliar solution as a defect merely because it wasn't anticipated.

Use [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence|Systemic Design and Emergence]] for shared rule composition and [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience|Economy Exploits and Resilience]] for resource consistency.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Select combinations that share a resource, affect the same state or compete for the same player action.
2. Establish the expected result of each combination using the current shared contract.
3. Compare sequences in which the order of otherwise valid actions changes. Identify which differences are intentional.
4. Investigate valid unfamiliar strategies separately from violations of invariants.
5. Record the consequences for player understanding, content coverage and future rule changes.

#### Phase 4 Audit Table (Breakwater Combination Matrix)

| **Combination** | **Expected outcome / design question** |
|---|---|
| Pump + Workshop at Healthy capacity | Flood decreases by 1 unless already 0; material increases by 1. |
| Pump + Beacon at Healthy capacity | Flood decreases by 1 unless already 0; signal increases by 1. |
| Workshop + Beacon at Healthy capacity | Flood increases by 1; material and signal each increase by 1. |
| Workshop at Damaged capacity | Flood increases by 1; material increases by 1. |
| Repeated committed allocation request | No duplicate interval output. |
| Pump at flood 5 | Net flood becomes 4; no intermediate terminal failure. |
| Repair at materials 1 | Rejected; capacity and material unchanged. |
| Valid repair, rejected allocation | Repair remains committed; no storm or device output yet. |
| Damaged, flood 4, materials 2; repair, request all devices | Healthy, flood 4, materials 0; allocation rejected, same interval. |
| Retry that allocation with Pump + Workshop | Healthy, flood 3, materials 1; exactly one interval resolved. |

The order of the pump and storm arithmetic would produce different results at flood 0 if you clamped after each operation. Under the declared net-resolution rule, flood remains 0 when the pump is powered. A rule that processes pumping before the storm and clamps immediately would instead leave flood 1. Neither model is automatically correct; they are different contracts.

#### Sequence Comparison

Start Healthy, flood 0, materials 0 and signal 0. Compare two intervals using the same two allocations, in different orders.

| **Sequence** | **Final state** |
|---|---|
| Pump + Workshop; then Workshop + Beacon | Flood 1, material 2, signal 1 |
| Workshop + Beacon; then Pump + Workshop | Flood 0, material 2, signal 1 |

The total allocations and outputs are the same, but the final flood differs because the lower bound prevents the first pump from creating a negative flood reserve. Order matters for an intentional reason.

Start the same sequences at flood 2 instead. Both end at flood 2, material 2 and signal 1. The actions happen to commute in this starting state: swapping their order doesn't alter the resulting state. That property is conditional. Do not generalize it across the entire state space.

#### Red Flag Diagnostic 4.1: The Exception Spiral

- **Condition A (Unfamiliar Equals Broken):** Is the team adding a special restriction to a valid interaction solely because the player found a solution the designer didn't author?
- **Condition B (Violation Hidden by Presentation):** Does a combination appear acceptable in the build even though it breaks a shared invariant, such as spending the same material twice?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** calls for a closer examination of the interaction. Preserve useful valid combinations, resolve actual contract failures and evaluate undesirable but valid strategies against the intended experience.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Rule or Strategy Classification

Classify an observed interaction before choosing a response.

| **Observation** | **Classification / response** |
|---|---|
| Player builds materials while accepting rising flood | Valid strategy; investigate whether the trade-off supports the intended experience. |
| Player powers devices beyond capacity | Contract violation; reproduce and correct the implementation or revise the rule deliberately. |
| Player always chooses the same allocation | Potential design issue; investigate circumstances, alternatives and payoff. |
| Player cannot explain why a device was rejected | Communication or understanding question; investigate before changing the allocation rule. |

The same classification applies to a systemic puzzle. A player using a movable object to reach a platform may have discovered a valid solution. If the movement rules permit it, investigate whether it bypasses something the game needs to protect. Don't automatically add an invisible wall to prevent a useful expression of the rules.

##### Protocol B: The Shared Rule Revision

If an interaction violates the intended experience but follows the stated contract, compare a shared rule change with a narrow exception. A restriction on every workshop that is adjacent to a generator might solve one authored layout while producing confusing differences in later content.

For Breakwater, if early material accumulation removes later recovery decisions, investigate the resource economy and its opportunity costs. A hard cap on stock is one possible policy, but it changes every material consumer. A situation-specific production restriction may be appropriate if the fiction, information and intended challenge justify it.

Record the affected systems and test the change in contrasting contexts. Use [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|Meaningful Decisions and Trade-offs]] to evaluate the alternatives rather than treating mathematical variety as sufficient evidence of interesting play.

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Emergence & Combination Testing
- Shared-rule combinations:
- Starting states and expected outcomes:
- Order-dependent interactions:
- Valid emergent strategies:
- Contract violations:
- Undesirable but valid outcomes:
- Proposed shared-rule revision or justified exception:
- Player understanding / experience questions:
- Combination tests and evidence:
```

## Phase 5: Change Propagation & Integration Review

### Step 1: Concept Guardrail

Changing a number in a data table can be a design change across several systems. Increasing the workshop's material output might shorten recovery, change the value of upgrades, reduce the opportunity cost of the beacon and invalidate encounters built around resource scarcity.

You don't need to freeze every parameter to protect the game. You need to understand which relationships a change is allowed to affect, and which must remain true.

Use [[Game Design/Game Design Production and Collaboration/Managing Design Changes|Managing Design Changes]] to keep the decision current, and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|Design Test Fixtures and Regression Checks]] to preserve representative conditions.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. State the proposed rule change, its intended consequence and the baseline it replaces.
2. Follow its direct and indirect dependencies. Include affected player decisions, content and shared data.
3. Establish which existing outcomes should change and which invariants must remain unchanged.
4. Run a small set of boundary, combination, recovery and regression cases against both versions.
5. Record what the comparison supports, what still requires player or implementation evidence, and who must review affected work.

#### Phase 5 Audit Table (Breakwater Candidate B)

Candidate B retains every baseline rule and adds the Critical-only manual salvage action from Phase 3. It is a separate full interval, not a powered device. The player can repair at the beginning of an interval; if the repair succeeds and the generator becomes Healthy, manual salvage is no longer eligible. An invalid manual salvage request does not advance the interval.

| **Affected relationship** | **Review requirement** |
|---|---|
| Critical recovery | Establish which starting flood and material states should remain recoverable. |
| Beacon opportunity | Manual salvage consumes the interval that could otherwise produce signal. |
| Workshop value | Manual salvage unavailable outside Critical; ordinary material production remains unchanged. |
| Allocation | Manual salvage cannot be combined with a device allocation. |
| Terminal failure | Flood 6 still prevents further intervals, including manual salvage. |
| Player information | Communicate availability, material gain, flood consequence and time cost. |

#### Bounded Recovery Comparison

Define recovery for this exercise as completing a resolved interval with a Healthy generator and flood below 6. A repair committed before a rejected allocation does not by itself finish the recovery test; the player must still resolve an interval without terminal failure. Use a six-interval horizon and start with zero materials. Compare Critical states across the valid nonterminal flood range.

| **Starting flood** | **Baseline A** | **Candidate B** |
|---|---|---|
| 0 | No recovery | Recovery possible |
| 1 | No recovery | Recovery possible |
| 2 | No recovery | Recovery possible |
| 3 | No recovery | Recovery possible |
| 4 | No recovery | No recovery |
| 5 | No recovery | No recovery |

The candidate can recover from flood 3: two manual salvage intervals leave flood 5 and material 2, then a repair followed by pumping leaves flood 4. From flood 4, the second salvage interval is terminal. These are exact results from the stated simplified model; they do not establish the right boundary for a real game.

If the design promises recovery from every nonterminal Critical state, candidate B fails that requirement. If flood 4 and 5 are intended irreversible consequences of earlier decisions, the candidate may be appropriate, provided that the player understands those consequences. Record that distinction as BW-02 rather than silently adjusting the rules to make a table pass.

#### Red Flag Diagnostic 5.1: The Local Fix, Global Regression

- **Condition A (Untraced Change):** Has a shared rule or parameter been modified without reviewing consumers that depend on its previous behavior?
- **Condition B (Unbounded Approval):** Is a change approved across all content because it resolves one representative situation, even though other supported states remain untested?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** marks a risk that the change solves the local problem by creating another elsewhere. Define affected relationships, preserve invariants and restrict the approval to the evidence actually obtained.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Before-and-After Contract

Maintain a compact comparison. In A, Critical has no independent material source. In B, manual salvage provides a source at the cost of a full interval. Neither version permits devices to exceed available power.

The review should check both the new behavior and the ordinary states that should remain unchanged. Test Healthy and Damaged allocations, rejected requests, repair commitment and terminal failure. Then test the new Critical-only action, including its rejection outside Critical.

A successful check of the paper contract does not establish that the feature is correctly implemented in the engine. Give QA and implementation owners the representative cases, and use [[Game Design/Workbooks & Tools/Pre-Production/Prototype Planning & Evaluation Workbook|Prototype Planning & Evaluation Workbook]] when an additional test artifact is needed.

##### Protocol B: The Impact & Ownership Review

Identify who owns the changed gameplay relationship. The feature designer and relevant system owners agree on the intended recovery conditions. Engineering determines how to implement the shared transaction and interval state. UX and other presentation owners establish how the player can recognize the opportunity and its cost. Production coordinates any content and scheduling consequences.

For a solo project, keep the same distinctions in a small decision record. You may perform all those responsibilities, but documenting the intended rules separately from the implementation still helps you evaluate later changes.

If the structural change survives the review, use [[Game Design/Workbooks & Tools/Production & Maintenance/Playtest Planning & Iteration Workbook|Playtest Planning & Iteration Workbook]] to investigate whether players recognize the recovery opportunity and understand when it's worth taking. Do not treat an enumerated recovery path as evidence that players will discover it.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Change Impact & Integration Review
- Decision ID / baseline / candidate:
- Intended change:
- Direct and indirect affected relationships:
- Expected changed outcomes:
- Invariants and unchanged outcomes:
- Boundary / combination / recovery / regression cases:
- Actual evidence and limitations:
- Content and implementation dependencies:
- Decision owner / affected owners:
- Approval scope / open questions / next review:
```

## Master Deliverable: The Systems Dependency Brief

### How to Synthesize Your Results

Copy the phase entries into a single working document. Keep the map at the scale of the decision being investigated. Link to individual feature specifications instead of duplicating all their details. Update the affected relationship and its evidence when a rule changes.

```markdown
# [Project] - Systems Dependency Brief
> **Decision ID:**
> **Owner:**
> **Build / model revision:**
> **Status:** Candidate / Investigating / Approved within scope / Under revision

## 1. Boundaries & Dependency Map
- Intended player decision:
- Systems within scope:
- Producers / outputs / consumers:
- Required conditions:
- Labeled dependency map:
- External dependencies:
- Current / proposed / unresolved relationships:
- Owners:

## 2. Shared Rules & Invariants
- Shared resources / state / units / bounds:
- Authority / eligibility / commitment:
- Resolution and precedence:
- Accepted / rejected / repeated outcomes:
- Invariants:
- Candidate policies and unresolved questions:
- Boundary cases:

## 3. Feedback & Cascading Consequences
- Feedback paths / affected values:
- Representative initial states:
- Multi-step traces:
- Reinforcing / balancing effects:
- Bounds and terminal states:
- Intended recovery conditions:
- Counterexamples:
- Candidate changes and new trade-offs:
- Remaining uncertainty:

## 4. Emergence & Combination Testing
- Shared-rule combinations:
- Starting states / expected outcomes:
- Order-dependent interactions:
- Valid emergent strategies:
- Contract violations:
- Undesirable but valid outcomes:
- Shared-rule revisions / justified exceptions:
- Player experience questions:
- Tests and evidence:

## 5. Change Impact & Integration Review
- Decision ID / baseline / candidate:
- Intended change / affected relationships:
- Expected changed outcomes:
- Invariants / unchanged outcomes:
- Boundary / combination / recovery / regression cases:
- Actual evidence and limitations:
- Content and implementation dependencies:
- Decision and affected owners:
- Approval scope / next review:

## Decision Record
| ID | Question or decision | Status / evidence | Owner / next action |
|---|---|---|---|
| | | | |
```

## Worked Example: Breakwater Systems Dependency Brief

| **Field** | **Current record** |
|---|---|
| Project / decision | Breakwater / BW-01 recovery loop |
| Intended experience | Allocate scarce power while managing storm consequences and preserving recovery opportunities. |
| Shared relationship | Generator capacity enables workshop production; material funds generator repair. |
| Invariant | Total allocated power cannot exceed capacity; outputs and costs commit once. |
| Baseline A | Critical capacity 1 prevents pump and workshop operation; no material means no recovery. |
| Candidate B | Critical-only manual salvage produces 1 material over a full interval, with normal flood increase. |
| Evidence | From zero material, recovery is possible at Critical flood 0 through 3 but not 4 or 5 in B. |
| Valid strategy | Delay pumping to accumulate materials when the resulting flood is survivable. |
| Regression boundary | Ordinary allocation, repair cost, device outputs and terminal failure remain unchanged. |
| Open decision BW-02 | Which starting Critical states must support recovery? |
| Disposition | Retain B for further structural and player-facing investigation; no production-wide approval. |
| Owner / next action | System designer reviews recovery intent with feature owners and establishes the supported boundary. |

The worked record has an unresolved design question on purpose. The dependency map and the paper model have made that question precise enough for the team to discuss. They haven't determined what the player should experience.

## Carry the relationship between workbooks

In Marsh Warden, the lure, creature response, encounter layout and feedback are separate parts of a shared interaction. The original MW-01 question concerns whether a suggested placement replaces observation.

Map what each part contributes. The lure produces a stimulus, the creature responds according to the behavior rules, the environment affects what the player can perceive, and feedback communicates relevant changes. The placement recommendation is an additional information source, not a replacement for the underlying creature rule.

If the creature responds correctly but a screen hides its reaction, changing lure range may affect other encounters without addressing the communication problem. The [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook|Design Health Check Workbook]] can help investigate that symptom. Maintain the relationship map and use the feature specification to document any approved shared rule change.

## Before you close the systems review

- [ ] The map labels actual outputs, conditions and consumers.
- [ ] Shared resources and state have agreed authority and commitment rules.
- [ ] Representative combinations preserve the required invariants.
- [ ] Feedback loops and recovery conditions have been traced over time.
- [ ] Valid unfamiliar strategies are distinguished from broken contracts.
- [ ] Proposed changes identify affected rules, content and owners.
- [ ] Structural findings are distinguished from implementation and player evidence.
- [ ] Open decisions and approval boundaries remain visible.

A useful systemic design doesn't require every possible interaction to be desirable. It requires the team to understand enough of the shared rules to make intentional decisions about which behavior to preserve, revise or restrict.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] when the next investigation requires a different kind of deliverable.
