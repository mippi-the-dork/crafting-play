---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/rules-constraints-and-content-grammars/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on composing content with rules, constraints and generation methods.

A hallway has a door at each end. A room needs an approach, an encounter and an exit. If every piece can connect to every other piece, there are lots of combinations, but many won't support the intended activity.

Rules establish how the pieces can be combined. Constraints establish which combinations are allowed.

## Choose a method suited to the problem

| Method | Design application |
|---|---|
| Constructive | Build a route step by step while respecting local rules. |
| Grammar-based | Expand a high-level activity into a permitted sequence or structure. |
| Constraint solving | Find an arrangement that satisfies stated relationships. |
| Search-based | Generate candidates and evaluate them against an objective or objectives. |
| Sampling and filtering | Try combinations, discard those that fail requirements. |

These methods aren't exclusive. A generator might use a grammar to build a mission, a solver to place rooms and a search to find candidates matching a pacing target.

A grammar defines symbols and rewrite rules. For example, a fictional station mission might expand into Approach, Challenge, Rescue, Exit. Challenge may expand to Guarded Route or Locked Gate. Locked Gate requires an earlier way to obtain the relevant access ability.

That grammar alone doesn't satisfy the dependency. You need a rule that supplies access first or a validation pass that rejects the candidate.

### Reject a prefix when no valid completion remains

A generator fills three variable slots in order. The first two modules each cost three pressure units. The third slot must contain an extraction module costing at least one. The complete mission has a maximum pressure budget of six.

After selecting both first modules, the partial sequence costs six. It has not exceeded the budget yet, but no extraction can fit. The minimum possible completion costs seven.

A useful look-ahead rule compares the accumulated cost with a lower bound on the cost of filling the remaining slots. Reject the prefix if that sum exceeds the total budget. In this example the generator can backtrack before trying every extraction module.

| Partial selection | Accumulated cost | Minimum remaining cost | Can fit budget? |
|---|---:|---:|---|
| First module | 3 | 4 | No, if second is fixed at 3 |
| First and second | 6 | 1 | No |
| Alternate first costing 2, second costing 3 | 5 | 1 | Yes, by cost alone |

The last row is not proof of validity. The least expensive extraction may have an unmet requirement. A cost lower bound can reject impossible prefixes without proving that the others have a valid completion.

Work with engineering to establish which constraints can safely prune a partial candidate and which need the final result. The designer defines the mandatory content and compatible alternatives. If no valid completion exists, inspect the content contract before raising the attempt limit.

## Define constraints at the right scope

Local constraints can verify that two neighboring room sockets connect. Global constraints can verify that every required room is reachable from the entrance, that a key isn't placed behind its own lock, and that the mission has a valid completion route.

An invariant is a property that should hold across every accepted output. Make the invariant testable. "There is always a safe route from the entry to the first objective" needs definitions of safe, route, entry and objective. If a route is safe only for a particular player ability, the validator needs that context.

Check whether your constraints can be satisfied together. Tightening one rule may eliminate an entire content family. Use [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]] for a small example, and [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]] for deciding how to handle impossible candidates.

## Attach requirements to a grammar expansion

Build a simple mission from Entry, Preparation, Challenge, Beacon and Exit. Preparation can produce a Key or a Supply kit. Challenge can become Locked Gate or Flooded Passage.

The grammar describes the available sequences. The dependency rule says Locked Gate needs Key and Flooded Passage needs Supply kit. Selecting each of the two slots independently gives four possible combinations, but only two satisfy the item rules.

You can generate the preparation first and restrict the challenge choices, or generate the challenge first and restrict preparation. Both can produce valid combinations. They may produce different distributions when the options have unequal weights or different numbers of compatible choices.

Decide which contract matters at each stage. The beacon should remain after the challenge regardless of which expansion was selected. See [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]] and [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]].

## Work through a rejected expansion

Create a small grammar with two variable slots and three fixed moments. Entry leads to Preparation, Challenge, then Beacon and Exit. Preparation may contain a key cache or medical cache. Challenge may contain a locked gate or patrol. The two caches both connect to either challenge geometrically.

```mermaid
flowchart TD
    A[Entry] --> B[Preparation]
    B --> C[Challenge]
    C --> D[Beacon]
    D --> E[Exit]
```

The local socket rule says each selected room must have an entrance and exit that match its neighbors. The mission-wide rule says a locked gate needs a key previously acquired along the reachable route. Set a pressure limit of four units. Key cache costs one, medical cache costs zero, gate costs two and patrol costs four.

| Preparation + challenge | Pressure | Result |
|---|---:|---|
| Key + gate | 3 | Accept |
| Key + patrol | 5 | Over budget |
| Medical + gate | 2 | Missing key |
| Medical + patrol | 4 | Accept |

All four candidates satisfy the local socket rule. Only two satisfy the global item and pressure constraints. Placing a key after the locked gate would preserve the total contents but fail the reachability rule.

### Propagate constraints before committing

Suppose the generator selects the medical cache first. The locked gate can now be excluded because there is no other key source. The patrol is eligible at pressure four. If the designer pins both a medical cache and a locked gate, the candidate is impossible under these rules.

```mermaid
flowchart TD
    A[Medical cache pinned] --> B[Gate candidate]
    B --> C{Key reachable?}
    C -->|No| D[Reject gate]
    D --> E[Try patrol]
    E --> F{Budget fits?}
    F -->|Yes| G[Accept]
    F -->|No| H[No valid branch]
```

The second flow assumes the gate is replaceable. If it is pinned too, return a conflict rather than trying the patrol. Don't silently change a protected authored choice. Use a fixed attempt limit or enumerate the remaining candidates, then return an explicit failure if no valid branch remains.

> [!warning] Valid pieces can form an invalid whole
> A connection rule doesn't establish that the player can complete the sequence with their available abilities and resources. Validate the full route with the relevant state.

Try reducing the budget to two and enumerate again. Neither of the baseline valid combinations fits. A retry cannot resolve mutually incompatible requirements.

Chapter 5 of the [authors' PCG textbook](https://www.pcgbook.com/) introduces grammars and L-systems for vegetation and levels. Dormans and Bakkes distinguish mission structures from spatial structures in their [2011 paper and institutional publication record](https://research.hva.nl/p/en/research-outputs/generating-missions-and-spaces-for-adaptable-play-experiences). The small grammar above is an original teaching exercise.

## Interactive exercise: constrain a room sequence

Build a three-room sequence from Key, Rest and Gate. Gate must be last and appear exactly once. Key and Gate cost one each, Rest costs two. Repeated non-gate rooms are permitted. Toggle required room types and adjust budget. Add rooms to the three slots in order; undo a room to reconsider a choice. Show valid completions to inspect the remaining solution space.

```play-lab
constraint-builder
```

With both requirements enabled and budget four, Key–Rest–Gate and Rest–Key–Gate are valid. At budget three neither works. Adding Gate as the first room also eliminates all completions. A generator that retries an impossible prefix will not find a solution. Propagate constraints before choosing another expansion.

## Further reading

- Noor Shaker, Julian Togelius and Mark J. Nelson, *Procedural Content Generation in Games* (2016). [authors' chapter collection](https://www.pcgbook.com/).
- Joris Dormans and Sander Bakkes, *Generating Missions and Spaces for Adaptable Play Experiences* (2011). [institutional record and published paper](https://research.hva.nl/p/en/research-outputs/generating-missions-and-spaces-for-adaptable-play-experiences).

## Exercise: compare local legality with a valid continuation

In the room sequence builder, keep both requirements enabled and the budget at four. Before adding a room, predict how many completions remain.

| Prefix | Valid completions |
|---|---:|
| Empty | 2 |
| Key | 1 |
| Rest | 1 |
| Key, Key | 0 |
| Gate | 0 |

Key, Key fits within the budget so far, but the remaining slot cannot satisfy both Rest and the final Gate. This is a failure of future feasibility rather than immediate affordability.

Repeat at budget five. With both room requirements and exactly three slots, the extra budget still cannot rescue Key, Key. A resource increase cannot resolve a slot constraint.

For a production generator, record why a prefix has no valid continuation. That reason helps a designer decide whether to change the budget, the room grammar or the required sequence. See [[Game Design/Procedural Content Design/Generation Validation and Repair|validation and repair]].

## Check whether a locally eligible choice has any valid suffix

Consider an independent three-slot mission: preparation, challenge and extraction. Preparation A grants a key and costs two; preparation B grants nothing and costs one. Challenge Lock requires a key and costs one; challenge Patrol costs two. Extraction Lift requires a key and costs one; extraction Road costs two. The total budget is four. Keys are retained throughout this fixture.

| Preparation | Challenge | Extraction | Cost | Accepted? |
|---|---|---|---:|---|
| A | Lock | Lift | 4 | Yes |
| A | Lock | Road | 5 | No |
| A | Patrol | Lift | 5 | No |
| A | Patrol | Road | 6 | No |
| B | Lock | Lift | 3 | No |
| B | Lock | Road | 4 | No |
| B | Patrol | Lift | 4 | No |
| B | Patrol | Road | 5 | No |

Preparation B is affordable and has no immediate dependency violation. It nevertheless has no valid suffix. A budget-only lower bound cannot detect the missing key in every case. A dependency-aware feasibility check can identify the conflict before committing to the preparation.

If a designer pins B, report that no valid mission exists under the current contract. Raising the budget to five makes B–Patrol–Road valid without changing the key rule. Raising it cannot make B–Lock–Lift valid.

Use a small exhaustive fixture like this to verify pruning against complete enumeration. In a large generator, ask engineering to choose an appropriate search or constraint method; the designer must specify the relationships that method needs to preserve. See [[Game Design/Procedural Content Design/Generation Validation and Repair|validation and repair]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|reachability]].
