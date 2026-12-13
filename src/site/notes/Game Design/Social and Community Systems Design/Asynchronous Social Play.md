---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/asynchronous-social-play/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Asynchronous social play allows people to affect one another without needing to be present at the same time. A message, ghost replay, shared project or delayed gift can connect players with different schedules.

| Interaction | State that survives |
|---|---|
| Route suggestion | Position, label and validity conditions |
| Ghost replay | Versioned input or movement record |
| Community project | Accepted contributions and current target |
| Gift | Sender, recipient, entitlement and claim state |
| Challenge | Defined rules, result and expiration |

Don't assume an action remains valid after a patch. A route marker might point through a door that has moved. A replay might depend on a changed simulation. Decide whether old records are migrated, annotated, hidden or retired.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Player contributes"] --> B["Validate and store"]
    B --> C["Recipient<br/>discovers it later"]
    C --> D{"Still valid<br/>and permitted?"}
    D -->|Yes| E["Use or acknowledge"]
    D -->|No| F["Explain or<br/>omit safely"]
```

A shared project shouldn't require someone to stay logged in until the final contribution happens. Separate contribution eligibility from award claim time. Respect current privacy and block rules when displaying old interactions.

Read [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Game State Across Saves and Sessions]], [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]] and [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]]. Test an expired record and a recipient who changed communication settings after the record was created.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Decide what happens when no one is watching

A player contributes five planks to a bridge project before logging off. Later another player supplies the last required plank and the bridge completes. If the first player needs to be present at completion to receive credit, the system undermines the reason for allowing asynchronous contribution.

Record accepted contributions and the resulting eligibility separately from online presence. If rewards require a claim, state how long the claim remains available. Make it clear whether the completed bridge is visible to everyone or only the relevant community.

| Stored interaction | Validity check when viewed |
|---|---|
| Route marker | Location and map revision still make sense |
| Challenge result | Rules version matches the comparison |
| Gift | Recipient can receive it and sender is authorized |
| Project contribution | Accepted record remains eligible |

When a replay or marker becomes obsolete, hiding it may be less confusing than showing a path that no longer exists. Where historical comparisons matter, label the old rules instead of presenting them as current.

Test a contribution, logout, completion by someone else and a later claim. Try duplicate submissions and a privacy change before the interaction is shown. Use [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Game State Across Saves and Sessions]] and [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]] to specify what persists.

### Separate the time of contribution from the time of recognition

A fictional harbor project requires twelve units of timber. A contributes four before leaving, B contributes five later, and C supplies the final three. The project completes while A is offline. Each accepted unit remains recorded, and the project grants one personal completion token to every contributor.

| Event | Timber total | Contributors | Completion tokens |
|---|---:|---|---:|
| A contributes four | 4 | A | 0 |
| B contributes five | 9 | A, B | 0 |
| C contributes three | 12 | A, B, C | 3 |

This is a declared reward policy for the fixture. It does not require all asynchronous activities to reward contributors equally. The important point is that a contribution's value does not depend on the contributor watching the final animation.

When A returns, show the completed project, the contribution that was recorded and the token already granted or available to claim under the approved policy. Do not treat displaying the completion message as another completion transaction.

Consider an alternate rule where contributions are consumed immediately but completion requires a later claim. That raises questions about expiry, missed claims and entitlement persistence. Decide whether the additional obligation serves any useful purpose before making the player return at a particular time.

Test the project with participants returning in different orders, including a participant who never sees the original completion event. The shared result and individual credit should remain understandable without requiring synchronized attendance.

## Design a gift that can outlive a session

In this fictional game, A can offer B one spare plank. The service reserves the plank while the offer is pending. B has 24 hours to accept, provided both accounts remain eligible and contact is permitted. No item is owned by B until acceptance commits. A can cancel before acceptance, and expiration returns the reservation to A.

```mermaid
stateDiagram-v2
    [*] --> Pending: Reserve plank
    Pending --> Delivered: Accept
    Pending --> Returned: Cancel or expire
    Delivered --> [*]
    Returned --> [*]
```

An offline recipient is not an error. The pending offer can be discovered later if it is still valid. If the recipient is deleted or becomes ineligible before acceptance, the offer is closed and the reservation is released under this example's rules.

| Event | Expected result |
| --- | --- |
| Sender retries the same offer | One reservation |
| Recipient logs out | Offer remains pending |
| Recipient accepts before expiry | A loses one plank, B gains one |
| Acceptance arrives at expiry | Offer has expired, reservation released |
| Accept succeeds but response is lost | Retry returns delivered, no second plank |
| Block takes effect before acceptance | Offer closes under contact policy |
| Block takes effect after delivery | Ownership remains, further contact restricted |

These are not universal gift rules. Some games use a mail system with different delivery guarantees. They must still specify when ownership changes and what makes an interaction no longer valid.

> [!TIP] Separate delivery from acknowledgment
> A recipient can receive something without being required to thank the sender or open a message. A gift is not permission for future requests.

Use [[Game Design/Social and Community Systems Design/Social Affordances and Consent#Trace competing offers\|the permission trace]] to design acceptance and revocation, and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation#Trace the recovery ledger\|the recovery ledger]] for retry behavior. Test with synthetic accounts before supporting transfers that carry economic value.

## Budget the attention required to receive asynchronous contributions

A trail exploration game lets players leave route suggestions for other explorers. A recipient returns after three days to find 24 suggestions along a familiar trail. Each suggestion may be useful on its own, but presenting all of them as separate interruptions can make the trail harder to navigate.

Decide which records are discoverable, which deserve an interruption and which can be grouped. For this fixture, twelve suggestions concern a closed bridge, eight concern a usable shortcut and four are about other locations. The bridge suggestions are no longer valid for navigation under the current map revision. The shortcut suggestions can be grouped into one discoverable marker. The other four remain available at their relevant locations.

| Stage | Records or presentations |
|---|---:|
| Stored suggestions | 24 |
| Eligible current suggestions | 12 |
| Distinct discoverable presentations | 5 |
| Mandatory interruption | 0 |

These counts assume each of the other four suggestions describes a separate location. Grouping doesn't require deleting the underlying contribution records. If the player inspects the shortcut, they can see appropriate supporting information under the current contact and visibility policy.

Consider whether displaying a sender's name is actually necessary to make the route useful. A current block or privacy restriction may prevent showing an attributed contribution. A separately maintained public route record might still be available under its own rules, provided it doesn't reveal restricted information through attribution or counts.

Test a return after a long absence, several contradictory suggestions for one location and a map revision that invalidates the most popular suggestion. The player's attention budget is part of the design, not merely a notification setting.

Use [[Game Design/Social and Community Systems Design/Social Spaces and Encounter Topology|Social Spaces and Encounter Topology]] to place discoverable contributions and [[Game Design/Social and Community Systems Design/Social Affordances and Consent|Social Affordances and Consent]] to establish disclosure boundaries.
