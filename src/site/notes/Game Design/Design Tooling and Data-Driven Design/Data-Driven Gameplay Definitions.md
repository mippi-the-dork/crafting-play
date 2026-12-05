---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/data-driven-gameplay-definitions/","dg-note-properties":{}}
---

> **Status: Under Review.** Separate authored definitions from mutable gameplay instances.

Twenty weapons might all use the same firing system. Their magazine capacity, damage, spread and reload duration differ. A designer shouldn't need to change logic to alter each of those values.

Data-driven design means behavior is controlled by authored data interpreted by a shared implementation. It doesn't mean every design decision should be moved into a table.

## Define the shape of the data

| Field | Meaning | Example |
|---|---|---|
| Weapon ID | Stable identity | burst_rifle |
| Magazine capacity | Maximum integer rounds | 18 |
| Damage per hit | Health points before mitigation | 12 |
| Shot interval | Seconds between rounds | 0.12 |
| Reload duration | Simulation seconds | 1.8 |

A loaded weapon might have 7 rounds remaining. That's instance state, not an edit to the definition. Multiple weapons can use the same definition without sharing their remaining ammunition.

Group related fields when they represent a shared feature. Make units visible. A field labeled Range without units or a description can mean distance, angular spread or an inclusive number interval. Prefer explicit naming and appropriate data types.

If a designer needs to define a new kind of firing behavior, adding another number might not be enough. Define the supported behaviors first, and expose useful variations rather than arbitrary combinations that cannot be supported.

Epic Games' *Data Driven Gameplay Elements* documentation provides one engine-specific example of data and curve tables. [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|identity and references]] covers stable IDs, and [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|validation]] establishes the safe data domain.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

Runtime data changes need release controls and compatibility checks. See [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]] and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]].

