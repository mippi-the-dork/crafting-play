---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/scarcity-and-resource-management/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to using limits and recovery to shape resource decisions.

Giving the player less ammunition won't automatically make a game tense. They might stop using the interesting weapons, run past encounters or reload a save every time they miss. [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]] gives a small example of a resource budget competing with changing threat positions.

Scarcity means a resource is limited relative to the things the player wants or needs to do. It matters because of what that limitation does to behavior.

## Find the competing uses

Imagine a player has six energy units. A door uses two, a defensive ability uses three, and a shortcut uses four. The player can't pay for every option from that stock. The decision becomes meaningful if the game communicates what each action accomplishes and the player can judge the trade-off.

[[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|Trade-offs]] don't require every option to have the same value. One may be right for a particular situation and wrong in another.

| Constraint | Example | Design question |
|---|---|---|
| Limited supply | Three first aid items per expedition | Which risks are worth taking? |
| Limited capacity | Four equipment slots | What should the player bring? |
| Limited rate | One charge regenerates per turn | When should they spend it? |
| Limited time | Two actions before a gate closes | Which task has priority? |
| Limited access | Parts only available at a depot | How does the player plan a route? |

A stock cap and a generation rate aren't interchangeable. A cap changes how much can be saved. A rate changes how quickly it can be replaced.

### Preserve the resources needed to continue

A fictional expedition begins with seven supply units. Reaching the next station costs three units and returning from it costs two. An optional observation task at the station costs three additional units. There are no other sources or routes.

The outbound journey is legal and leaves four units. The observation task is also individually legal, but accepting it leaves one unit and makes the required return impossible. The player can afford the immediate action without being able to afford the complete objective.

| Activity | Remaining supply |
|---|---:|
| Start | 7 |
| Reach station | 4 |
| Optional observation | 1 |
| Required return | Unavailable |

A reserve of two units would preserve the return option. The game could communicate that reserve, provide a reliable resupply route, prevent the optional spend or deliberately allow failure with an agreed recovery consequence. Those policies produce different experiences.

Do not automatically prohibit every decision that can lead to failure. Scarcity can support planning precisely because spending has consequences. The important requirement is that the consequences agree with the intended challenge and that the player has a reasonable way to understand them.

Test the entire expedition from each reachable balance rather than only checking individual transaction eligibility. A legal purchase and a recoverable game state are different properties.

## Avoid recovery traps

A player fails an encounter, spends most of their consumables and enters the next attempt weaker. If the costs of repeated failure increase while their ability to recover decreases, the game may enter a state where a player can't reasonably continue.

Decide whether that risk is intentional. A run-based game may end the run as part of its structure. A campaign may need a cheap fallback, a reset point or a route that doesn't depend on resources the player can permanently lose.

Model the lowest viable starting state, not just the balance of a successful player. Test players who use everything, players who refuse to spend, and players who don't yet understand the rules.

## Make the cost readable

When the player selects a repair, show the cost and what remains before they commit. When a tool consumes energy over time, give them a way to anticipate depletion.

An uncertain outcome can be part of the challenge. An unclear resource cost usually isn't the same kind of challenge. [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] helps distinguish the information the player needs from uncertainty you intentionally preserve.

## Exercise

Take the [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]] model and reduce income from three scrap per round to two. Before testing, predict which actions become unavailable and which paths can still satisfy the contract. Don't increase the reward just to restore the old result. First decide which decision the lower supply should change.

## Distinguish scarcity from an unwinnable state

Consider a small expedition. The player starts with four energy cells. Opening the barrier costs two, an optional lantern costs three, and opening the exit costs one. Behind the barrier is a cache containing one cell. The cache can be collected once. The lantern can only be purchased once at the start, and the barrier is a one-way transition into the exit area.

| Choice | Cells remaining | What can happen next |
| --- | ---: | --- |
| Start | 4 | Barrier or lantern |
| Open barrier first | 2 | Collect cache or open exit |
| Buy lantern first | 1 | Can't open barrier |

Buying the lantern before opening the barrier produces a trapped state if there is no other way to gain cells.

```mermaid
flowchart TD
A["Start: 4 cells"] -->|Barrier| B["2 cells"]
    A -->|Lantern| C["1 cell"]
    B -->|Exit| D["Finish"]
    C --> E["Trapped"]
```

The baseline routes omit the optional cache to isolate the trap. The crank described below changes the trapped route, not the exit cost.

> [!WARNING] A resource source must be reachable
> The fact that a cache exists doesn't help because it is behind the barrier.

One possible recovery rule is a manual crank at the starting area. It adds one cell once, only when the player has fewer than two cells. The lantern-first route can now proceed: spend three cells, crank to two, open the barrier, collect the cache and open the exit. The recovery rule doesn't grant enough cells to make the lantern free. It changes the consequence from failure without recovery to a different route through the resource problem.

A designer might intentionally allow a failed expedition instead. In that case, make the failure and restart rules clear. Don't quietly add recovery to a design whose resource commitment is supposed to be irreversible.

### State review

```
Required progress:
Starting resources:
Optional competing spends:
Resource sources and access conditions:
One-time versus repeatable sources:
Reachable states without a valid exit:
Recovery or explicit failure rule:
```

> [!TIP] Test the cheapest bad choice
> A large expenditure isn't always the dangerous one. Find the smallest legal spend that makes a required purchase impossible.

Use [[Game Design/Advanced Systems and Economy Design/Currencies Prices and Exchange#Check a directed exchange cycle\|exchange cycle checks]] when a recovery route involves resource conversion rather than a fixed cache.

## Exercise: reserve resources according to future access

A player holds six fuel units. The outbound route costs two, the return costs two and an optional detour costs three. A fuel cache worth two units lies after the detour, but requires one additional unit to reach.

After the outbound trip the player has four fuel. The detour and cache approach spend all four, the cache restores two and the return is just affordable. If the cache is unavailable, the same route fails.

Distinguish guaranteed accessible supply from conditional supply. A map showing enough total fuel is not sufficient if the player cannot reach the relevant source before running out. See [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|state-dependent reachability]].

## Further reading

- Donella H. Meadows, [*Thinking in Systems: A Primer*](https://www.chelseagreen.com/product/thinking-in-systems/) (2008).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).

## Compare reserve requirements when the exit changes

A player carries seven fuel units. An outbound trip costs two. From the destination, a short exit costs two if a bridge remains open, while the alternative exit costs four.

The player has five units after arrival. An optional activity costs two units and yields no fuel. Completing it leaves three fuel: enough for the short exit but not the alternative.

| Exit condition | Required reserve at destination | Optional spend safely available |
|---|---:|---:|
| Bridge confirmed open | 2 | 3 |
| Bridge confirmed closed | 4 | 1 |
| Bridge state unknown, both possible | 4 for guaranteed exit | 1 |

This fixture assumes the player can take the alternative route and that no other costs occur. If the bridge state can be inspected before spending, uncertainty becomes a different decision from an unavoidable hidden failure.

Decide whether the game promises a guaranteed recovery route, allows a deliberate risk or communicates a failure condition. Do not classify a route as safe simply because it succeeds in one possible world state. See [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|reachability]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates|completion feasibility]].
