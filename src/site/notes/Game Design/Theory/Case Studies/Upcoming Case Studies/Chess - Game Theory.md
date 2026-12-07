---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/chess-game-theory/","dg-note-properties":{}}
---

> **Status: Under Review.** First draft. This case study uses ordinary chess rules and a simplified endgame model. Future expansion can examine tournament incentives and computational analysis in more depth.

# Chess

Chess is a two-player, turn-based strategy game. Both players can see the board. Their legal moves depend on the current position, and a move changes what their opponent can do next. The usual scoring system rewards a win with 1 point, a draw with half a point and a loss with 0. Compare the fixed rules and opposing outcomes with the [[Game Design/Theory/Case Studies/Upcoming Case Studies/Civilization - Game Theory\|Civilization case study]], where resources, diplomacy and several players complicate the model.

The FIDE [*Laws of Chess*](https://handbook.fide.com/chapter/e012023) effective January 1, 2023, specify legal moves, checkmate and drawing conditions. A particular digital adaptation or tournament may add time controls and administrative rules.

## Game theory lens: Perfect information

A game of perfect information is one in which the player making a decision knows the previous moves and relevant state. In chess there is no hidden hand of pieces or randomly generated next move. Players may not know what the opponent intends, but that is different from hidden game state.

Chess can be modeled as a finite extensive-form game under appropriate termination rules. A strategy specifies actions across positions, not just the next move. This structure supports minimax reasoning: select a move while accounting for the opponent's best possible response. See [[Game Design/Theory/Game Theory\|Game Theory]] and [[Game Design/Genre Dissection/Game Genres/Strategy#Turn-Based Strategy\|turn-based strategy]].

## Worked example: A tiny game tree

Suppose a player has two candidate moves in a deliberately simplified position. The opponent also has two possible replies to either move. The values below are hypothetical terminal utilities from the first player's perspective, not chess engine evaluations.

| First player | Opponent reply 1 | Opponent reply 2 | Worst result |
|---|---:|---:|---:|
| Move A | +1 | -1 | -1 |
| Move B | 0 | +1 | 0 |

Assuming the opponent minimizes the first player's payoff, they select reply 2 against A and reply 1 against B. The first player chooses B because its worst outcome is better. This is backward induction on a tiny tree. In actual chess the legal replies depend on the chosen move, and the tree is far larger.

This result doesn't mean human players are expected to search all possible future moves. The practical difference between optimal play and limited search is an important part of game design.

## Zero-sum and equilibrium

With win, draw and loss utilities of +1, 0 and -1, the two players' terminal payoffs sum to zero. The conventional 1, 0.5, 0 points instead produce a constant sum of 1.

Optimal strategies against each other would give a game-theoretic value. Standard chess is not solved, and historical opening popularity or strong engine play is not proof of its exact value. A strong move in a position is not itself a [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]].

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

For the search method, see Donald E. Knuth and Ronald W. Moore, [*An Analysis of Alpha-Beta Pruning*](https://doi.org/10.1016/0004-3702%2875%2990019-3) (1975). The first part describes the search method and proves its correctness under its assumptions.

### References

International Chess Federation (FIDE), [*Laws of Chess*](https://handbook.fide.com/chapter/e012023) (2023). John Nash (1950), [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48). The game tree is original and does not describe a specific actual chess position.
