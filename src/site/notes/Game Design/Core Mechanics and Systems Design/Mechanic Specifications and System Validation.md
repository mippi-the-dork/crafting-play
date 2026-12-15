---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/mechanic-specifications-and-system-validation/","dg-note-properties":{}}
---

> **Status: Polished.** A chapter on documenting and validating playable rules.

A mechanic specification isn't a pitch. It's the agreement between the people building the mechanic about what the player should experience, how the rules behave and what needs to be tested. Use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|prototype validation]] to investigate whether the specified behavior supports the intended experience. [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy resilience]] provides examples of the invariants and transaction behavior a resource specification should cover. [[Game Design/Combat Design/Combat Documentation and Production\|Combat documentation]] provides an example specification for timing, contact and action eligibility. For one example involving simultaneous requests, work through the [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|Relay Pair exercise]]. [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]] gives you a small example where a complete rule model can be checked independently of presentation. For generated content, [[Game Design/Procedural Content Design/Generation Validation and Repair\|generation validation]] covers additional requirements and failure policies. [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Equipment Bench]] offers a small example of verifying an interaction flow and its state changes.

The more a feature interacts with other systems, the more important the agreement becomes. You don't have to tell an engineer how to implement every detail. You do have to explain what behavior the game needs to support.

[[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature contracts]], [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|event ordering]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|test fixtures]] turn shared mechanics into testable agreements between systems.

## Start with intent

For a powered gate, the intent might be that the player must decide whether to spend scarce energy on a shortcut. The gate should behave like other powered equipment, and the player should understand the cost before committing.

That gives the team a reason for the rule. It also gives them a way to evaluate alternatives. If spending energy to open the gate never affects another decision, the implementation could be correct and the mechanic could still fail.

Use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|the player fantasy]] and [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK]] to check that the feature serves the game. Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] for shared interaction patterns.

## Describe the observable behavior

| Field | Example specification |
|---|---|
| Player action | Interact with the closed gate |
| Requirements | Player within valid interaction range, gate closed, at least two energy units |
| Cost | Two energy units, paid once on the accepted request |
| Result | Gate enters Opening and finishes in Open |
| Duration | One second of game simulation time |
| Feedback | Show cost before commitment, signal acceptance immediately and show opening motion |
| Rejection | Insufficient energy leaves the gate and resource amount unchanged and explains why |
| Repeat input | Ignore additional open requests while Opening or Open |
| Persistence | Save the gate state, opening progress and whether cost has been paid |

Define whether being powered means continuous power or whether the original payment is sufficient. Unlike the continuously powered gate in the mechanics and state chapter, this version uses a one-time payment. In this specification the gate uses the payment, then continues opening when the player leaves or the rest of the station loses power. That's a design decision, not an assumption that all gates should behave this way.

## Draw the states

```text
Closed -> Opening -> Open
          (1 sec)
```

The first transition requires a valid request and payment. The second happens after one second. The state is Open thereafter. This version has no closing action. If closing is required, define it as another transition with its own collision, interruption and feedback rules.

If two valid requests arrive close together, the game must accept at most one and spend energy once. How the team enforces that behavior is an implementation choice. In a networked game, talk to the relevant engineers about which machine is authoritative and how delayed or repeated requests are handled. Don't write a design document pretending a client-side check is sufficient.

## Acceptance tests

| Starting state | Action | Expected result |
|---|---|---|
| Closed, energy 2, in range | Interact | Opening, energy 0 |
| Closed, energy 1, in range | Interact | Closed, energy 1, rejection signal |
| Closed, energy 2, out of range | Interact | Closed, energy 2 |
| Opening, energy 4 | Repeated interact | Opening, energy 4, no second charge |
| Opening at 0.5 seconds | Save and load | Opening resumes from saved progress, no second charge |
| Opening at 1 second | Complete transition | Open, no additional charge |
| Open | Interact | Open, no charge |

For this example, the gate blocks passage in Closed and Opening and permits passage only in Open. The visual motion and collision need to communicate this rule consistently. Agree with level design and engineering on how to handle obstructing actors if a future version closes again.

### Test saved progress and interruption

For this gate, loading pauses elapsed simulation time and restores the opening progress. It doesn't charge again. Time spent outside the simulation doesn't contribute to the one-second duration.

| Starting condition | Expected result |
|---|---|
| Opening at 0.75 s, energy 0 | After another 0.24 s of simulation, still Opening and blocked |
| Same state after 0.25 s | Open and passable, energy 0 |
| Save at 0.75 s, then load | Restore Opening at 0.75 s, paid |
| Leave interaction range while Opening | Opening continues, with no refund |
| Duplicate completion after Open | No second transition or cost |

These are expected outcomes for this specification, not a report from a tested engine. Choose a numerical tolerance appropriate to the runtime clock. In a discrete simulation, define completion as the first update reaching or passing the threshold. The test should use that rule, rather than requiring an exact floating-point equality.

## Test the design separately from implementation

Acceptance tests answer whether the game behaves as specified. Design validation answers whether that behavior produces the intended experience. A gate that correctly charges two energy every time can be irrelevant if energy is plentiful.

Set up a short level where opening the gate saves enough time to be tempting but uses energy that is useful somewhere else. Observe whether players see the choice, understand the cost, try different routes and learn from the consequences. Test with different starting energy amounts.

[[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Iterative prototyping]] and the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test]] provide more ways to investigate a design hypothesis. [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|Tuning]] helps when the behavior works but the relationships between values don't.

## Keep documentation usable during production

A specification needs an owner who can answer design questions. Make approved changes visible to the relevant people. Record which version a test refers to, and distinguish values intended for tuning from behavioral rules that other features rely on. A programmer shouldn't have to infer the intended result from a chat conversation, and a level designer shouldn't have to read source code to know whether a door will remain open after loading.

## Exercise: write a minimum useful spec

Choose an interaction from your prototype. Write its intent in one sentence, its valid inputs and outcomes in a table and its states in a simple diagram. Add five tests, including a failed request, an exact boundary and an interruption. Give it to another person without explaining it. Mark every question they need to ask before they could build it.

## Specify the experience separately from correctness

In Marsh Warden, a lure is meant to give players a way to act on what they know about a creature. The intended experience and the actual rule need separate acceptance criteria.

| Requirement | How to verify |
|---|---|
| Valid placement consumes one lure | Functional test with inventory and placement state |
| Invalid placement consumes nothing | Functional test at blocked and out-of-range positions |
| A reed grazer reacts to the lure when eligible | Repeatable AI test with known conditions |
| Player can see the resulting change in behavior | Observe a representative encounter |
| Player can use knowledge to plan a different placement | Give a new encounter without revealing its answer |

The first three cases are about reliable rules. The final two concern the experience those rules support. An automated test can establish that a creature moved toward a stimulus. It cannot establish that the player felt capable or made an informed decision.

Record the behavior when the creature is already responding to another sound. Does a second stimulus replace the first, compete with it, or do nothing? Agree on the rule before content authors rely on it. The creature may make a valid decision that surprises the player. Make the outcome readable enough that the surprise becomes something they can learn from.

If the rule changes during iteration, update the specification, the related tests and the affected encounters. Don't quietly change a tool's job to fix one encounter.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Technical Game Design/Technical Design Practice Exercise\|the technical design practice exercise]].

## Copy-ready mechanic contract

Use this for a rule small enough to test on its own. A teammate should be able to reproduce the expected behavior without knowing what was said in the original meeting.

```markdown
### Mechanic contract
- Intended player decision:
- Inputs and eligibility:
- Starting state:
- Rule and units:
- Expected state transition:
- Feedback on success:
- Feedback on rejection:
- Interruptions and recovery:
- Dependencies and ownership:
- Functional cases:
- Experience question:
```

For a sound lure, define placement eligibility, range, eligible creatures, what happens while the device is active, and what happens when its effect ends. Leave actual values to the project rather than copying arbitrary tuning from another game.

| Test case | Expected result |
|---|---|
| Valid placement | Device activates once and applicable creatures react |
| Invalid placement | No activation or resource spend, reason communicated |
| Interruption | Defined cleanup, consistent device and creature states |
| Repeated request | No duplicate spend or effect if the rule forbids it |

These cases establish behavior, not whether the player feels like a capable field specialist. Use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation#Copy-ready prototype test card\|the prototype test card]] to investigate that question. If a case fails, use [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes#Copy-ready diagnosis worksheet\|the diagnosis worksheet]] before tuning.


## Include examples that distinguish competing interpretations

A shield specification says that it absorbs damage until its durability is exhausted. One implementation absorbs the entire hit that breaks the shield. Another absorbs only its remaining durability and passes excess damage to health. Both might be considered consistent with the original sentence.

Suppose the approved rule is that excess damage passes through. Begin with 100 health and a shield with 12 durability.

| Incoming damage | Shield afterward | Health afterward |
|---:|---:|---:|
| 8 | 4 | 100 |
| 12 | 0 | 100 |
| 20 | 0 | 92 |

Each row starts from the original state. The third row distinguishes the approved rule from the alternative that absorbs the full breaking hit. A suite containing only the first two rows could pass under either interpretation.

Also define the effect of a zero-damage request, the order of shield and other mitigation, and whether the shield-break event occurs once on the transition to zero. Include only the conditions supported by the actual feature.

A useful acceptance example should fail when the implementation follows a plausible but incorrect interpretation. Don't merely demonstrate behavior on inputs where every possible implementation produces the same result.

Ask QA and engineering to review the ambiguous wording before establishing a large fixture library. See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|acceptance criteria]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|test fixtures]].

## Further reading

- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://www.sciencedirect.com/science/chapter/edited-volume/pii/B9780444818621500820) (1997), in *Handbook of Human-Computer Interaction*, second edition.
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780132946698) (2012).

The wider [[Game Design/Game Design Production and Collaboration/Game Design Documentation\|game design documentation]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|QA acceptance criteria]] chapters explain how those system rules become a shared contract across the team.

For movement and traversal, the [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs contract]] provides an example of a shared specification spanning character, camera, controls and level geometry.

For agent-specific behavior, [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles\|agent contracts]] and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI verification]] help separate intent, knowledge, decisions and execution.

## Define what remains true across every valid outcome

A feature specification often lists examples without stating the rule that all examples must preserve. For a transferable resource, one such invariant might be that moving stock between two containers does not create or destroy it.

Start with eight units in A and two in B. B can hold five. Request a transfer of four units. Under partial transfer, A ends with five and B with five. Under all-or-nothing transfer, A remains at eight and B at two. Both preserve the total of ten, but only one meets the intended transfer policy.

Specify invariants alongside the policy. Test zero quantity, insufficient stock, insufficient capacity and a repeated request. A conservation check catches duplication even when the UI looks correct; it cannot tell you whether partial transfer is desirable.

See [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|resource accounting]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]].

## Specify which outcomes a rule change is allowed to affect

A designer reduces the duration of an interaction from two seconds to one. The intended improvement is faster interaction with a supply terminal. But the terminal also participates in a shared resource transaction, an interruption rule and a tutorial objective.

A small tuning request needs to identify which behavior is meant to change and which behavior must remain stable.

| Contract element | Expected after change |
|---|---|
| Time until completion | One second instead of two |
| Resource grant | Same amount, once per accepted completion |
| Interruption | Existing cancellation policy retained |
| Tutorial progress | Same qualifying completion event |
| Presentation | Feedback synchronized to the new duration |

Now consider a player interrupted at 1.5 seconds. Under the original duration the interaction would still be underway. Under the revised duration it has already completed. This is an intended consequence of the timing change, not necessarily a regression.

Write assertions relative to the new completion boundary rather than copying every old result unchanged. Test just before completion, at completion and just afterward. If interruption and completion can occur at the same simulation step, define which takes precedence.

The designer owns the intended behavioral difference and its impact on the player. Engineering determines how that contract is implemented. QA and design establish which neighboring features need regression coverage.

Keep a short change record containing the old contract, new contract, preserved invariants and intentionally changed outcomes. This helps distinguish a defect from a legitimate consequence of the revision.

See [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression fixtures]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics|mechanic tuning]] for complementary methods.
