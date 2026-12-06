---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/rules-constraints-and-content-grammars/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on composing content with rules, constraints and generation methods.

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

## Define constraints at the right scope

Local constraints can verify that two neighboring room sockets connect. Global constraints can verify that every required room is reachable from the entrance, that a key isn't placed behind its own lock, and that the mission has a valid completion route.

An invariant is a property that should hold across every accepted output. Make the invariant testable. "There is always a safe route from the entry to the first objective" needs definitions of safe, route, entry and objective. If a route is safe only for a particular player ability, the validator needs that context.

Check whether your constraints can be satisfied together. Tightening one rule may eliminate an entire content family. Use [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]] for a small example, and [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]] for deciding how to handle impossible candidates.

## Attach requirements to a grammar expansion

Build a simple mission from Entry, Preparation, Challenge, Beacon and Exit. Preparation can produce a Key or a Supply kit. Challenge can become Locked Gate or Flooded Passage.

The grammar describes the available sequences. The dependency rule says Locked Gate needs Key and Flooded Passage needs Supply kit. Selecting each of the two slots independently gives four possible combinations, but only two satisfy the item rules.

You can generate the preparation first and restrict the challenge choices, or generate the challenge first and restrict preparation. Both can produce valid combinations. They may produce different distributions when the options have unequal weights or different numbers of compatible choices.

Decide which contract matters at each stage. The beacon should remain after the challenge regardless of which expansion was selected. See [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]] and [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]].

## Further reading

- Noor Shaker, Julian Togelius and Mark J. Nelson, *Procedural Content Generation in Games* (2016).
- Joris Dormans and Sander Bakkes, *Generating Missions and Spaces for Adaptable Play Experiences* (2011).
