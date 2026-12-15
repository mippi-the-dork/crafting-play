---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/data-driven-gameplay-definitions/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Separate authored definitions from mutable gameplay instances.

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

## Prevent shared definitions from becoming shared runtime state

Two rifles use the same definition with an 18-round magazine. Rifle A fires once. Rifle B hasn't fired yet.

| Value | Definition | Rifle A | Rifle B |
|---|---:|---:|---:|
| Magazine capacity | 18 | 18 | 18 |
| Remaining ammo | Not stored here | 17 | 18 |

If both rifles suddenly have 17 rounds, investigate whether the firing logic modified the shared definition or a shared instance record. The definition describes what the weapon can do. The instance records what has happened to that specific weapon.

Likewise, an approved weapon tuning change from capacity 18 to 12 doesn't automatically specify what happens to a currently loaded magazine with 17 rounds. It might clamp to 12, retain the excess until spent or defer the definition change to a safe boundary.

Epic Games' [*Data Driven Gameplay Elements*](https://dev.epicgames.com/documentation/unreal-engine/data-driven-gameplay-elements-in-unreal-engine) documentation is a useful implementation reference for tables and curves. The separation between authored data and instance state applies regardless of engine.

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]] and [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]].

## Keep variation readable when definitions inherit values

A weapon family might supply defaults, while individual weapons override a few fields. That can reduce duplication, but it can also hide why a weapon behaves differently from the designer's expectation.

| Field | Family | Variant override | Effective |
|---|---:|---:|---:|
| Damage | 12 | 15 | 15 |
| Reload (s) | 2 | None | 2 |
| Spread (degrees) | 3 | 0 | 0 |

Zero is an intentional override here. An absent value means inherit. Don't use zero to mean both.

When the family reload duration changes to 1.8 seconds, a variant inheriting it should also change. A variant with an explicit 2-second override stays at 2. Show the effective value and its origin together in the editor. A flattened runtime definition may be useful, as long as the author can still trace it back to the source.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Family defaults"] --> C["Resolve effective<br/>definition"]
    B["Explicit variant<br/>overrides"] --> C
    C --> D["Validate<br/>resolved values"]
    D --> E["Runtime instance"]
```

Decide whether inheritance can be nested, how cycles are rejected and what happens when a base is removed. Keep the rules small enough that designers can predict the result. See [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|override editing]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|definition identity]].

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

Runtime data changes need release controls and compatibility checks. See [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]] and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]].

## Distinguish an omitted override from an explicit zero

An attack definition has a default stamina cost of 12. A child definition can inherit that cost or override it. A designer creating a free training attack explicitly enters zero.

| Base cost | Child override | Resolved cost |
|---:|---|---:|
| 12 | Not specified | 12 |
| 12 | 0 | 0 |
| 12 | 5 | 5 |
| 15 | Not specified | 15 |
| 15 | 0 | 0 |

An importer that treats zero as missing would turn the free training attack into a paid action. An editor that writes inherited values as explicit overrides may prevent future changes to the base from reaching the child. Both can produce valid numbers while violating the authoring contract.

Define the meaning of absence separately from the domain of valid values. If an empty cell means inherit in the spreadsheet, the import format needs to retain that distinction. The editor should offer an explicit reset-to-inherited operation rather than relying on a magic number.

```mermaid
flowchart TD
    A["Resolve child field"] --> B{"Override present?"}
    B -->|Yes| C["Validate authored value"]
    B -->|No| D["Resolve base value"]
    C --> E["Use resolved value"]
    D --> E
```

Test the two child definitions before and after changing the base. Save, export and reimport them. Check both the resolved value and whether the override exists. A test that compares only the resolved cost at one moment cannot distinguish a copied value from a live inheritance relationship.

See [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX|designer-facing editing]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]].

## Decide when an instance receives a definition change

A shared definition specifies a shield's maximum durability. An instance has already taken damage. Changing the definition from 100 to 80 does not establish what should happen to that existing instance. The implementation needs an explicit update policy.

Suppose the shield currently has 60 durability out of 100.

| Policy | Result after change |
|---|---|
| Apply to new instances only | Existing shield remains 60/100 |
| Preserve current amount, capped at new maximum | 60/80 |
| Preserve current proportion | 48/80 |
| Preserve amount of damage taken | 40/80 |

Each result can be appropriate. Preserving damage taken might support a repair system where damage has a persistent meaning. Preserving proportion might be appropriate for a temporary capacity modifier. Neither is a universal rule for applying new authored data.

Decide when the change is observed: immediately, at a safe transition, on next spawn or after loading a new session. Consider zero capacity separately if calculating proportions, and define what happens when a capacity reduction would destroy an object.

Test an untouched instance, a damaged instance and a newly created instance against the same new definition. Repeat after saving and loading if the feature supports persistence. The editor should make it clear which values belong to the definition and which belong to the running instance.

See [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization|runtime inspection]] to expose the resolved definition and the instance's actual state.

## Interactive exercise: Definition Update Explorer

```play-lab
definition-update
```

Predict the four outcomes before changing the maximum. Current durability is entered as a percentage of the original maximum and rounded to an integer amount for the starting fixture; the proportion-preserving result is not rounded. Compare shrinking and increasing the maximum. Zero maximum and destruction side effects are outside this model.
