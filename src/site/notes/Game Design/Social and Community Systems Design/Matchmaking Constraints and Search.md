---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/matchmaking-constraints-and-search/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Matchmaking connects eligible players to appropriate activities. A skill estimate is one input. The service must also handle population, roles, parties, connection and mode preferences.

## Separate hard constraints from preferences

A hard constraint cannot be relaxed under the selected policy. A preference is something the search may relax within declared bounds.

| Hard constraint example | Preference example |
|---|---|
| Required version compatibility | Similar skill estimates |
| Block or contact policy | Preferred map |
| Party fits match format | Preferred optional role |
| Safety or account eligibility | Shorter waiting time |
| Connection quality safety floor | Better connection within permitted range |

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Join queue"] --> B["Filter eligible<br/>candidates"]
    B --> C["Evaluate<br/>match quality"]
    C --> D{"Acceptable match?"}
    D -->|Yes| E["Offer or form match"]
    D -->|No| F["Wait or relax<br/>preferences"]
    F --> B
```

## A sample search schedule

Suppose a fictional queue searches for a pair with an absolute skill estimate difference of at most 50 points. At 30 seconds it allows 75, and at 60 seconds it allows 100. Maximum allowed connection delay stays fixed. These are made-up design values, not recommended production thresholds.

| Wait (s) | Maximum rating difference |
|---:|---:|
| 0 | 50 |
| 30 | 75 |
| 60 | 100 |
| 90 | 100 |

The allowed difference increases at the specified times. These bars show the permitted value at four search snapshots. The policy is a step schedule, not continuous interpolation.

```mermaid
xychart-beta
    title "Search relaxation"
    x-axis ["0 s", "30 s", "60 s", "90 s"]
    y-axis "Rating difference" 0 --> 100
    bar [50, 75, 100, 100]
```

Candidates still have to satisfy hard constraints. A large population can fill the queue before relaxation. A small population may never provide an acceptable match. Offer clear waiting and cancellation behavior. Don't silently change mode or safety policy to fill a match.

Read [[Game Design/Multiplayer Design/Matchmaking and Skill Differences\|Matchmaking and Skill Differences]], [[Game Design/Social and Community Systems Design/Skill Ratings and Uncertainty\|Skill Ratings and Uncertainty]] and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]]. Try changing the queue population and role requirements. Evaluate both worst-case waits and match quality.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

### Distinguish eligibility from the choice among eligible matches

A fictional queue has two eligible opponents for a waiting player. Candidate A differs by twenty rating points and has an estimated connection delay of eighty milliseconds. Candidate B differs by fifty points and has a delay of forty milliseconds. The hard limits are a rating difference of seventy-five and a connection estimate of one hundred milliseconds.

Both candidates pass the same eligibility contract. If the search ranks primarily by skill difference, A is preferred. If it ranks primarily by connection estimate, B is preferred.

| Candidate | Skill difference | Estimated connection delay | Eligible |
|---|---:|---:|---|
| A | 20 | 80 ms | Yes |
| B | 50 | 40 ms | Yes |

Neither ranking establishes the actual quality of the eventual match. A production service might also account for party composition, uncertainty and waiting time. The example isolates a policy decision after filtering.

Specify how ties are resolved and when a waiting player becomes eligible for a wider search. Do not describe a preference as a hard constraint if it can be relaxed. Conversely, an excellent preference score should not compensate for violating a mandatory participation or connection rule.

Inspect the candidate set and the selected match separately during testing. A search can produce many eligible candidates while consistently favoring one type of experience. Evaluate the resulting distribution rather than assuming a valid match is automatically a suitable one.

## Evaluate more than one candidate

Suppose a solo player with rating 1000 has already waited 30 seconds under the example search schedule. The permitted difference is 75 and the hard connection limit is 100 ms. Three available candidates satisfy the same mode and version rules.

| Candidate | Rating | Delay | Eligible? |
|---|---:|---:|---|
| A | 1030 | 120 ms | No |
| B | 1060 | 70 ms | Yes |
| C | 1080 | 50 ms | No, difference too large |

B is the only eligible match. A's smaller rating difference doesn't override the connection limit. If the player waits until 60 seconds, C becomes eligible under the wider rating preference. At that point, define how the selection ranks delay and estimated skill difference rather than relying on whichever candidate the system finds first.

A pairwise search is much simpler than a team match. Parties may need to stay together, roles may need to be filled and the service may account for latency to different servers. Engineering owns efficient search implementation. Design defines the quality contract and the acceptable trade-offs.

Test a queue with no eligible candidates and allow the player to cancel without losing unrelated state. Use [[Game Design/Social and Community Systems Design/Skill Ratings and Uncertainty\|Skill Ratings and Uncertainty]] and [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]] to review the inputs.

## Exercise: test the empty candidate set

In the three-candidate example, remove candidate B while keeping the player at the 30-second search threshold. Neither remaining candidate qualifies. A search that chooses the least-bad candidate anyway has violated its declared policy.

Specify what the interface communicates while waiting, when the permitted skill difference expands and whether the player may cancel or choose another mode. At 60 seconds candidate C becomes eligible under the stated schedule, but candidate A still violates the hard connection limit.

Test the boundary immediately before and at the relaxation time. Treat these as example search rules, not universal matchmaking requirements.
