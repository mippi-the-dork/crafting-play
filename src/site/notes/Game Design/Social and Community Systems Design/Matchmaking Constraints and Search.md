---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/matchmaking-constraints-and-search/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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
flowchart TD
    A["Join queue"] --> B["Filter eligible candidates"]
    B --> C["Evaluate match quality"]
    C --> D{"Acceptable match?"}
    D -->|Yes| E["Offer or form match"]
    D -->|No| F["Wait or relax preferences"]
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
