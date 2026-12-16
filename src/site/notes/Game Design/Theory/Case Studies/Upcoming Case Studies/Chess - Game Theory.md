---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/chess-game-theory/","dg-note-properties":{}}
---

> **Status: Polished.** This case study uses ordinary chess rules and a simplified endgame model. Future expansion can examine tournament incentives and computational analysis in more depth.

# Chess

Chess is a two-player, turn-based strategy game. Both players can see the board. Their legal moves depend on the current position, and a move changes what their opponent can do next. The usual scoring system rewards a win with 1 point, a draw with half a point and a loss with 0. Compare the fixed rules and opposing outcomes with the [[Game Design/Theory/Case Studies/Upcoming Case Studies/Civilization - Game Theory\|Civilization case study]], where resources, diplomacy and several players complicate the model.

The FIDE [*Laws of Chess*](https://handbook.fide.com/chapter/e012023) effective January 1, 2023, specify legal moves, checkmate and drawing conditions. A particular digital adaptation or tournament may add time controls and administrative rules.

## Game theory lens: Perfect information

A game of perfect information is one in which the player making a decision knows the previous moves and relevant state. In chess there is no hidden hand of pieces or randomly generated next move. Players may not know what the opponent intends, but that is different from hidden game state.

Chess can be modeled as a finite extensive-form game under appropriate termination rules. A strategy specifies actions across positions, not just the next move. This structure supports minimax reasoning: select a move while accounting for the opponent's best possible response. See [[Game Design/Theory/Game Theory\|Game Theory]] and [[Game Design/Genre Dissection/Game Genres/Strategy#Turn-Based Strategy\|turn-based strategy]].

## Worked example: A tiny game tree

Suppose a player has two candidate moves in a deliberately simplified position. The opponent also has two possible replies to either move. The values below are hypothetical terminal utilities from the first player's perspective, not chess engine evaluations.

| Move | Reply 1 | Reply 2 | Worst |
|---|---:|---:|---:|
| Move A | +1 | -1 | -1 |
| Move B | 0 | +1 | 0 |

Assuming the opponent minimizes the first player's payoff, they select reply 2 against A and reply 1 against B. The first player chooses B because its worst outcome is better. This is backward induction on a tiny tree. In actual chess the legal replies depend on the chosen move, and the tree is far larger.

This result doesn't mean human players are expected to search all possible future moves. The practical difference between optimal play and limited search is an important part of game design.

## Zero-sum and equilibrium

With win, draw and loss utilities of +1, 0 and -1, the two players' terminal payoffs sum to zero. The conventional 1, 0.5, 0 points instead produce a constant sum of 1.

Optimal strategies against each other would give a game-theoretic value. No solved value for standard chess is assumed in this analysis; historical opening popularity or strong engine play is not proof of its exact value. A strong move in a position is not itself a [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]].

Tournament standpoints may differ. Two players could both prefer a draw to a risky result given league standings. A tournament payoff model might include ranking points or qualification prospects rather than merely the board result.

## Design implications

Chess shows how a small set of piece rules can create a large decision space through combinations. Designers can learn from that structure without copying the game's mechanics.

| Design variable | What to test |
|---|---|
| Rule clarity | Can a player explain why a move is legal? |
| Strategic depth | Do different positions change the best available action? |
| Search burden | Can players reason about consequences without exhaustive calculation? |
| First-mover advantage | How do results vary by seating, experience and rules? |
| Draw conditions | Are repetition, stalemate and other terminal states understandable? |

Build a fictional two-player grid game with three piece roles and a short horizon. Draw its game tree by hand, compare best responses and test whether the rules produce predictable but interesting outcomes. Review [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]] and [[Game Design/Genre Dissection/Game Genres/Tabletop\|Tabletop]].

## Search depth is a design constraint

Return to the earlier game tree. Suppose you're implementing a turn-based opponent and it has already evaluated move B, whose worst reply gives the maximizing player 0. It then explores move A and finds the reply worth -1.

There's no need to examine A's other reply to know that A can't beat B under minimax. The opponent can choose the -1 reply, even if another reply would be worth +1. This is an example of alpha-beta pruning, which skips branches that can't change the minimax decision.

```mermaid
flowchart TD
    B["B: worst reply 0"] --> A["A: reply worth -1"]
    A --> C["Prune other A replies"]
    C --> D["Keep B"]
```

An AI with limited search time may stop before reaching the end of the game. It then needs an evaluation function, an estimate of the value of the current position. That estimate isn't the same as a known win or loss.

If you're designing an opponent with adjustable difficulty, separate search depth from errors in evaluation. A shallow opponent can still make good local moves. An opponent using a poor evaluation function may repeatedly sacrifice useful pieces for no understandable reason.

Try the same small board position with two different search limits. Record which moves change and whether those changes look believable to a player. See [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|AI and NPC behavior practice exercise]].

For the search method, see Donald E. Knuth and Ronald W. Moore, *An Analysis of Alpha-Beta Pruning* (1975), Artificial Intelligence 6(4), pp. 293-326 ([publisher record and purchase options](https://doi.org/10.1016%2F0004-3702%2875%2990019-3)). The [publisher abstract](https://www.sciencedirect.com/science/article/abs/pii/0004370275900193) identifies the correctness proof and analysis of search behavior. This supports the method, not a claim that a particular commercial chess engine uses it.

## The board isn't always the whole state

FIDE's 2023 Laws of Chess distinguish a claim of a draw based on three occurrences of an equivalent position from the automatic draw at five occurrences (Articles 9.2 and 9.6). Equivalence depends on the player to move and the moves available, not just where the pieces are drawn. Castling rights and en passant possibilities can matter. These are rule-defined history conditions, not observations about how often players repeat moves.

Consult the [FIDE rule text, Articles 9.2.2 and 9.6.1](https://handbook.fide.com/chapter/e012023) for the position-equivalence and automatic repetition conditions. The distinction is a rule requirement rather than a heuristic for an opponent's search. A board game prototype with repetition rules therefore needs enough state to determine whether a move is legal and whether play should end.

| State to retain | Why it matters |
|---|---|
| Side to move | Determines whose choices are available |
| Piece placement | Defines spatial constraints |
| Move rights | May change legal moves |
| Relevant history | Supports repetition and duration rules |

> [!WARNING] A screenshot isn't always a reproducible game state
> Two boards that look identical can have different legal actions or draw conditions. Include the relevant history in a saved test fixture.

### Give the search a budget

Imagine a small fictional strategy game with three legal choices at every nonterminal position. Searching four plies (individual turns) reaches $3^4=81$ leaves. Searching six reaches $3^6=729$ leaves. Including internal nodes, the complete four-ply tree has 121 nodes and the six-ply tree has 1,093.

Actual branching factors vary with the position. Pruning and repeated positions can change the work required. These counts illustrate the cost of deeper search, not the size of the chess game tree.

When you tune an opponent, compare its choice at two search budgets against the same test positions. Also measure response time, the ability to recover after mistakes and whether the opponent's decisions look consistent with the intended skill level. [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture|AI decision making]] discusses other approaches to choosing behavior.

## Distinguish a search cutoff from a terminal outcome

Imagine a fictional turn-based board game. A maximizing player can choose Advance or Prepare. A shallow evaluation assigns Advance a value of 6 and Prepare a value of 3. Neither value is a terminal result.

Looking one reply further reveals the following terminal utilities on the same numerical scale:

| Initial move | Opponent reply 1 | Opponent reply 2 | Minimax value |
|---|---:|---:|---:|
| Advance | -4 | 8 | -4 |
| Prepare | 2 | 5 | 2 |

The shallow search prefers Advance. The deeper search prefers Prepare because the opponent can punish Advance. The reversal illustrates how a cutoff can hide a consequence beyond the current search horizon. It does not establish that every deeper search will improve an imperfect evaluation, and the numbers do not represent a chess position.

For your own strategy game, keep a fixture for each position where a chosen move changes between search budgets. Save the relevant state and history, the legal actions, the estimated values, the search budget and the actual terminal result when known. Include positions where a shallow search is sufficient, so increasing difficulty doesn't become synonymous with delaying every response.

A designer should define the intended opponent behavior, readable mistakes and response-time expectations. Engineering determines how to implement the search within those constraints. Compare evaluation changes separately from search depth. See [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture|AI decision making]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|test fixtures]].

### References

International Chess Federation (FIDE), [*Laws of Chess*](https://handbook.fide.com/chapter/e012023) (2023). John Nash (1950), [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48). The game tree is original and does not describe a specific actual chess position.
