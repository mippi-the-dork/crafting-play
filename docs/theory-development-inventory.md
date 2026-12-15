# Theory collection inventory and development plan

Development pass 249. Source revision: `f3ff221ffc219d14db807727a15ed4feb9a3d92a` (pass 248). This is a structural and targeted instructional inventory, not a formal maturity assessment or comprehensive mathematical, historical, commercial or research-claim verification.

## Baseline

- 20/20 Theory notes retrieved; all 20 absent from the 437-record individual maturity registry.
- 8 foundation notes and 12 case studies (3 in Case Studies, 9 in Upcoming Case Studies; the latter directory name is preserved even where public status is Polished).
- 50201 whitespace-delimited source tokens (approximate words, including markup); 333 wiki-link opening occurrences, 104 HTTP(S) occurrences, 12 Mermaid fences. These are source counts, not validated unique links or rendered assets.
- Public labels observed: 12 Polished, 7 Needs Polish, 1 Early Development.
- All twenty source blob identifiers matched the earlier remaining-knowledge inventory. No public status changes.

## Chapter inventory and review questions

| Note relative to Theory | Public status | Approx. words | Wiki occurrences | HTTP occurrences | Mermaid fences | Batch | Targeted review |
|---|---|---:|---:|---:|---:|---|---|
| Analysis of Successful Game Designs.md | Needs Polish | 2901 | 35 | 2 | 0 | T1B | Compare predictions against observations; distinguish selection bias and commercial success from causal evidence. |
| Brief History of Game Theory in Game Design.md | Needs Polish | 4849 | 14 | 17 | 1 | T1B | Prioritize primary-source chronology, historical attribution and explicit distinction between later interpretation and contemporary evidence. |
| Cooperative vs. Non-Cooperative Games.md | Needs Polish | 4792 | 12 | 12 | 1 | T1A | Check coalition values, Shapley calculations, core constraints and enforceable agreements; distinguish formal cooperation from co-op play. |
| Game Theory in Video Game Design - An Overview of Importance.md | Needs Polish | 3520 | 20 | 5 | 1 | T1A | Check information and commitment models, payoff assumptions and model-card application; avoid claims of guaranteed engagement. |
| Game Theory.md | Early Development | 2245 | 63 | 2 | 0 | T1A | Audit study-map destinations and planned topics; establish prerequisites, model selection and worked-example paths. |
| Nash Equilibrium.md | Polished | 4408 | 20 | 5 | 2 | T1A | Independently solve pure and mixed equilibria, best responses and credible threats; distinguish stability from desirable outcomes. |
| Repeated Games and Strategies.md | Needs Polish | 4227 | 14 | 8 | 3 | T1B | Check discounting, horizon and observability assumptions, punishment errors and repeated-player identity. |
| Zero-Sum and Non-Zero-Sum Games.md | Needs Polish | 3253 | 12 | 6 | 0 | T1B | Check constant-sum versus zero-sum transformation and separate match score, costs and utility. |
| Case Studies/Among Us - Game Theory.md | Polished | 2401 | 15 | 3 | 0 | T2 | Check Bayesian updates, conditional dependence, role and mode assumptions; avoid treating repeated reports as independent evidence. |
| Case Studies/Call of Duty - Game Theory.md | Polished | 2294 | 17 | 6 | 0 | T2 | Check objective-rotation timeline, personal versus shared scoring and version-specific rules; distinguish illustrative values from telemetry. |
| Case Studies/Minecraft - Game Theory.md | Needs Polish | 3911 | 25 | 12 | 2 | T2 | Check communal resource conservation, commitment and server governance; separate vanilla rules, plugins and behavioral hypotheses. |
| Case Studies/Upcoming Case Studies/Candy Crush Saga - Game Theory.md | Polished | 1626 | 9 | 5 | 0 | T3A | Check sequential decisions, success probability versus expected score and transparent offer/retry boundaries. |
| Case Studies/Upcoming Case Studies/Chess - Game Theory.md | Polished | 1318 | 8 | 4 | 1 | T3A | Check tree counts, terminal values, perfect information and history-sensitive state; distinguish toy tree from chess complexity. |
| Case Studies/Upcoming Case Studies/Civilization - Game Theory.md | Polished | 1111 | 8 | 2 | 0 | T3A | Check discounted cooperation threshold, finite horizons and credibility of retaliation; identify edition assumptions. |
| Case Studies/Upcoming Case Studies/Fortnite - Game Theory.md | Polished | 1157 | 10 | 1 | 0 | T3A | Check route timing, mixed strategies and uncertainty; separate changing seasonal rules from illustrative model. |
| Case Studies/Upcoming Case Studies/League of Legends - Game Theory.md | Polished | 1137 | 10 | 3 | 0 | T3B | Check marginal contribution, opportunity cost and coordination; distinguish total team value from individual contribution. |
| Case Studies/Upcoming Case Studies/Mario Kart - Game Theory.md | Polished | 1154 | 9 | 3 | 0 | T3B | Check mixed threat/defense incentives, reaction-time budget and item availability; distinguish counterplay from immunity. |
| Case Studies/Upcoming Case Studies/The Legend of Zelda - Breath of the Wild - Game Theory.md | Polished | 1199 | 10 | 2 | 0 | T3B | Check conditional expected utility and value of information; separate decision theory from strategic interaction. |
| Case Studies/Upcoming Case Studies/The Sims - Game Theory.md | Polished | 1173 | 8 | 2 | 1 | T3B | Check scheduling feasibility, reservations and cancellation; distinguish system scheduling from strategic agents. |
| Case Studies/Upcoming Case Studies/World of Warcraft - Game Theory.md | Polished | 1525 | 14 | 4 | 0 | T3B | Check group incentives, role redundancy and opportunity-cost commission; separate historical expansion rules from live behavior. |

## Development sequence

| Batch | Notes | Work |
|---|---:|---|
| T1A | 4 | Study map, overview, Nash equilibrium and cooperative/non-cooperative models: formal definitions, payoff solutions, assumption boundaries and navigation. |
| T1B | 4 | Repeated games, zero/non-zero sum, history and analysis of successful designs: temporal incentives, accounting, chronology and causal interpretation. |
| T2 | 3 | Among Us, Call of Duty and Minecraft: version/mode scope, quantitative examples and practical tests. |
| T3A | 4 | Candy Crush Saga, Chess, Civilization and Fortnite: decision under uncertainty, game trees, repetition and route models. |
| T3B | 5 | League of Legends, Mario Kart, Breath of the Wild, The Sims and World of Warcraft: shared outcomes, counterplay, information, scheduling and persistent incentives. |

For each batch inspect the complete source, solve the actual numerical examples independently, check assumptions and edge cases, preserve original sections, and add or revise guidance only where a concrete instructional gap is demonstrated. Follow with targeted primary-reference reconciliation and individual source-hash-bound assessments. Do not interpret a correct example as a validated prediction of player behavior. Use official version-specific game documentation and original research or authorized publisher records where practical; distinguish original teaching models from empirical findings and developer intent. Preserve public labels until separate evidence supports a change. Direct rendered inspection and representative practical tests remain separate requirements.

## Collection-wide priorities

1. Model selection: strategic interdependence versus decision under uncertainty, scheduling or optimization.
2. Model validity: agents, information, feasible actions, utilities, time horizon, enforcement and assumptions about behavior.
3. Quantitative verification: pure and mixed equilibria, coalition allocations, discounted payoffs, posterior odds, conservation, timing and information value.
4. Evidence: original publication, historical edition or mode, observed behavior, hypothetical model and causal inference are distinct.
5. Instructional application: specify a controlled prototype comparison and a result that could falsify the design hypothesis; avoid duplicating existing exercises.
6. Presentation: inspect dense tables, equations, diagrams, long-heading navigation and mobile layout in a separate rendered review.

Completion target: 457/464 individually assessed site notes after Theory, then seven remaining individual notes. This is initial assessment coverage, not publication readiness.
