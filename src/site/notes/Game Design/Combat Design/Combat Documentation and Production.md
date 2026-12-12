---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-documentation-and-production/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to communicating combat behavior across disciplines and keeping content maintainable.

An attack isn't implemented by writing "heavy strike" in a design document. Someone has to know when it becomes active, what happens on contact, which states it affects and how it interacts with every other action. [[Game Design/Procedural Content Design/Procedural Encounter Design\|Procedural encounter design]] looks at how authored threats can be composed without dropping their gameplay requirements.

The goal isn't to write the longest possible specification. It's to make the intended behavior and the unresolved decisions clear.

## Specify an action

| Field | Hypothetical example |
|---|---|
| ID and role | Strike_Quick, use a short opening at close range. |
| Input and eligibility | Attack request while ready, enough stamina, eligible equipment. |
| Startup | 200 ms, no attack contact. |
| Active interval | From 200 ms to before 300 ms. |
| Recovery | From 300 ms to before 650 ms. |
| Spatial detection | Defined sweep, one accepted hit per target per action. |
| Cost | Spend one stamina when the action begins successfully. |
| Effect | Two damage on an unprotected eligible target. |
| Interruption | Specify permitted reactions and whether cost is refunded. |
| Feedback | Distinguish accepted hit, guard, miss and rejected input. |

The numerical timings match the example in [[Game Design/Combat Design/Attack Timing and Commitment\|attack timing]]. They're not prescriptions for other games. Fill in the detection shape, allowed cancel windows and interruption conditions before handing this specification to an implementer.

## Establish ownership

| Discipline | Typical responsibility |
|---|---|
| Combat design | Intended rules, roles, values, timing and balance target. |
| Enemy design | Threat behavior, attack selection and interactions with the player. |
| Level design | Spatial arrangements, objectives, enemy composition and recovery opportunities. |
| Engineering and technical design | State systems, collision, targeting, tools, runtime integrity and performance. |
| Animation | Poses, transitions, motion and timing communication. |
| Audio, VFX and UI | Cues, contact feedback and information priority. |
| QA and user research | Verify behaviors and investigate player experience. |

On a small team, one person may perform several of these jobs. Agree on who owns the shared rule and what other teams need to know.

### Specify the result of an action as a contract

An action definition is not complete just because it has a damage value, animation reference and cooldown. Consider a fictional drone pulse that spends a charge when the action is accepted, contacts after 200 ms, and allows movement again after 500 ms. The intended rule is that an interruption before contact prevents the effect but does not refund the charge.

Use a copy-ready record to communicate the behavior before deciding how to implement it:

```markdown
Action and intended role:
Eligible initial states:
Required resource and spend landmark:
Contact interval and effect:
Target eligibility and contact budget:
Movement and facing permissions:
Accepted cancels and forced interruptions:
Refund policy:
Normal and interrupted exit:
Required feedback:
Dependent systems and acceptance fixtures:
```

Write test cases that distinguish a rejected request from an interrupted accepted action. A request without a charge should not begin the pulse or consume anything. A valid pulse interrupted at 199 ms spends its charge but applies no effect. A valid pulse that resolves at 200 ms and is interrupted later retains its committed result. Decide the priority when contact and interruption occur at exactly 200 ms rather than leaving the answer to implementation order.

The animator needs the intended landmarks and visual recovery requirements. Engineering needs the state and event rules. QA needs the observable results and boundaries. Design needs to ensure those rules create the intended decision. Maintain one approved definition and reference it from the other disciplines' materials.

## Keep the data usable

Reusable action definitions should share common properties. A design change to startup should not require manually editing unrelated copies in animation graphs, design spreadsheets and testing lists.

Animation events can contribute timing information, but define where authoritative effects are committed. If a contact event fires twice, an interrupted action ends early or a frame is skipped, the game should still behave according to the specified rules. Engineering owns the implementation details, particularly where networking or time scaling is involved.

Ian Holstead's *Fighting with Data* GDC session discusses production lessons from data-driven combat systems on *Assassin's Creed Valhalla*. Treat that as a practical reference for tool and system decisions, not a demand for the same architecture.

## Test contracts, not just happy paths

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]] to record examples of a valid attack, insufficient resources, target loss, multiple contacts and interruption. Tie those examples to a stable action ID. Repeat tests when shared rules change.

## Specify dependencies and rejection cases

A new attack may look isolated in a data table, but it depends on input context, body motion, animation, contact shape, enemy reaction and the camera. If a designer changes recovery from 300 to 200 ms, which of those systems needs another test?

| Dependency | What to recheck |
|---|---|
| Input and state rules | New earliest follow-up time and any buffered request. |
| Animation | Blend, contact landmark and readable recovery. |
| Enemy behavior | Punish windows and interactions with interruptions. |
| Camera | Framing during repeated attacks or rapid target changes. |
| Feedback | Whether the ready cue still matches availability. |
| Encounter and balance | Change to action throughput and resource consumption. |

Keep the action's identifier stable when tuning it. Use a new identifier when the action is meant to be a distinct variant. Don't silently reuse an identifier for a different mechanic if saves, analytics or authored encounters depend on it.

Write a rejection matrix as well as the accepted path. At minimum test invalid target, insufficient resource, blocked action, duplicate contact, interrupted startup, same-update defeat and reset. For each case define whether the cost is spent, feedback is shown and any pending request survives.

A programmer can choose how best to represent these rules. Design should own the expected player-facing behavior. Follow the [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs contract]] for shared controller and camera changes, and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|state ownership]] for tracking which system resolves each effect.

## Keep authored intent separate from a shared runtime contract

Suppose a quick attack and a charged attack both depend on the shared rule that an accepted contact consumes the attack's per-target budget. A designer requests that blocked contacts no longer consume this budget for the charged attack.

| Scope of proposed change | What needs review |
|---|---|
| Charged attack data | Whether an existing supported policy can express the intended behavior |
| Shared contact resolver | Whether the change affects other attacks that use the same policy |
| Animation and feedback | Whether repeated blocked contacts appear as distinct events or one sustained interaction |
| Enemy defense | Whether a guard dropping during the active interval permits another accepted contact |
| QA | Duplicate hurt regions, persistent overlaps, guard transitions and interruption |

First establish whether the exception is specific to this tool or changes the meaning of a shared rule. If the existing system supports both policies, use the appropriate data option. If not, agree with engineering on the smallest reusable behavior that supports the requirement. Do not create a separate contact implementation merely because this attack needs a different parameter.

Record the intended acceptance cases under a stable attack identifier and link the maintained shared contract. The designer should be able to adjust supported values without owning the collision code. Conversely, a new behavior that affects other actions needs review by the shared system owner.

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] and [[Game Design/Game Design Production and Collaboration/Managing Design Changes|managing design changes]].

## Further reading

- Ian Holstead, [*Fighting with Data: Learnings from Building the Combat System in 'Assassin's Creed: Valhalla'*](https://www.gdcvault.com/play/1026999/Fighting-with-Data-Learnings-from), GDC (2021).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780132946698) (2012).

Use [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|acceptance criteria]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|feature handoff]] to keep the implemented attacks testable and maintainable.
