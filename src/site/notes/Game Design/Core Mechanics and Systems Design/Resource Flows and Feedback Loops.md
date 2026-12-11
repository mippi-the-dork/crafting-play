---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/resource-flows-and-feedback-loops/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on resource behavior, with simplified numerical examples.

Resources give actions a context. A sprint that costs nothing behaves differently from a sprint that consumes stamina. A weapon that uses plentiful ammunition behaves differently from a weapon that draws from a scarce shared pool. [[Game Design/Combat Design/Damage Health and Survivability\|Damage and survivability]] explores how resource constraints affect recoveries and the number of decisions a player can make before defeat. When more than one person can spend the same pool, [[Game Design/Multiplayer Design/Shared Objectives and Resources\|shared resources]] adds rules for ownership and ordering.

Don't start by picking a number for the maximum stamina. Start by asking what decisions stamina is supposed to create.

## Stocks, flows and limits

A stock is an amount held at a particular moment, like energy in a battery or items in an inventory. A flow is an amount entering or leaving the stock over time. A source adds a resource to the part of the system you're modeling. A sink removes it. A transfer moves it between stocks. A conversion trades one resource for another. [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|Sources and sinks]] expands this accounting into currencies, trading and shared-world supply.

| Element | Relay station example |
|---|---|
| Stock | Battery charge (0 to 100 units) |
| Source | Solar panel charging the battery |
| Sink | Running the relay consumes charge |
| Transfer | Moving charge to a portable battery |
| Conversion | Spending spare parts to install extra battery capacity |
| Limit | The battery cannot hold more than 100 units |

Decide what your model includes. Transferring power out of a battery is an outflow from that battery, but it isn't a sink from the larger model if the charge goes into another battery.

## Model how the amount changes

Suppose a battery starts with 60 units, the panel provides 8 units per second and the relay consumes 12 units per second while active. With both operating together, the net change is minus 4 units per second. In this simplified example the battery reaches zero after 15 seconds.

```text
Change = actual inflow - actual outflow
Next stock = current stock + change
```

The word "actual" matters. Before committing a discrete action, check that the resource is available. Define what happens when a continuous consumer reaches zero, when a source fills the battery and when several consumers compete for the last charge. A clamp can enforce a numerical boundary, but it doesn't tell you whether an action was allowed or which consumer had priority.

If rates vary, the simple 15-second calculation no longer holds. Write down units beside every rate. Mixing units per frame and units per second is an easy way to break the intended behavior.

## Reinforcing and balancing feedback

Feedback in systems thinking describes a chain of effects that leads back to influence its starting condition. This is different from [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|the visual and audio response to an action]].

A reinforcing loop amplifies change through its own effects. Winning battles might grant resources, which buy stronger equipment, which makes winning battles more likely. A balancing loop pushes against a change. An overworked battery might heat up, reducing its output and allowing it to cool.

```text
Reinforcing:
More resources -> more equipment -> more winning -> more resources

Balancing:
Higher heat -> stronger throttling -> lower power output -> less heat generated
```

The second loop needs a way for the heat to dissipate. If the battery never cools, reducing heat generation alone won't bring it back down. And just because a loop counteracts change doesn't mean the result is stable. Delays, response strength and interactions with other loops can cause oscillation or other unwanted behavior.

Neither type is inherently good or bad. A growth loop might create the power fantasy you want. It might also let a winning player pull so far ahead that the opposing player has no practical way back. A balancing loop might create tense recoveries or make good performance feel pointless.

## Delays change behavior

If the battery responds instantly to heat, the player can make a simple decision about power. If the temperature keeps rising for a while after switching off a load, the player has to plan ahead. A delayed warning after the actual threshold has been crossed makes that planning harder.

Expose enough of the relevant state to support the intended decision. A forecast, a trend indicator or a change in sound can be more useful than another number. See [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|progression transparency]] and [[Game Design/Frameworks & Models/DORK Model/Crafting Clarity - The Art of Clear Feedback Mechanisms\|clear feedback]].

## Inspect the economy over time

Use a small table or spreadsheet before tuning the whole build. Simulate resource earnings and expenses for representative player behaviors, including someone who refuses to spend, repeatedly farms the easiest source or reaches a new area with very few resources left. Track actual resource amounts, not just averages.

| Symptom | Investigation |
|---|---|
| Everyone stockpiles currency | Are purchases useful, affordable and safe to commit to? |
| Players grind the same activity | Is its return per unit of time too high relative to alternatives? |
| Players frequently run out | Is supply insufficient, are rules unclear or is there no recovery path? |
| A minor lead becomes an enormous one | Does winning increase the rate at which advantages are earned? |

The right response depends on the intended experience. Don't add a resource drain just because numbers are getting large. Investigate what the abundance changes about decisions.

## Exercise: trace a resource

Open [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Signal Station]] and list every place energy enters and leaves the system. Walk through one winning route and one losing route with a ledger. Add a rule where every recovered salvage unit improves the energy recovery rate. Predict which decisions change before testing it. Look for a feedback loop, not just an extra reward.

## Trace the resource before tuning the reward

Consider a fictional repair station. Each completed delivery grants 5 cells. Each repair consumes 3 cells. The station begins with 4. A delivery, repair, repair, delivery and repair leaves balances of 9, 6, 3, 8 and 5.

| Step | Change | Balance |
|---|---:|---:|
| Start | 0 | 4 |
| Deliver | 5 | 9 |
| Repair | -3 | 6 |
| Repair | -3 | 3 |
| Deliver | 5 | 8 |
| Repair | -3 | 5 |

```mermaid
xychart-beta
    title "Repair station cells"
    x-axis "Completed actions" [0, 1, 2, 3, 4, 5]
    y-axis "Cells" 0 --> 10
    line [4, 9, 6, 3, 8, 5]
```

The sum of grants is 10, the sum of costs is 9 and the net change is 1. ==A resource balance is a stock, not a rate.== If the third repair occurred before the second delivery, it would still be legal at a balance of 3, leaving zero. A fourth repair would be rejected until the next grant. Check sequence eligibility as well as aggregate totals. See [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Economy Design Practice Exercise]] for spreadsheet-based experiments. Ernest Adams and Joris Dormans' GDC presentation [*Introducing Machinations: A New Way to Design Game Mechanics*](https://www.gdcvault.com/play/1031520/Introducing-Machinations-A-New-Way) covers visual models and simulation of game mechanics.

## Account for the resource that never enters the stock

Return to the station that starts with four cells. Give it a capacity of eight and keep the five-cell delivery and three-cell repair. Assume a delivery grants only what fits, with any excess lost. A repair must have all three cells available when requested.

| Event | Actual change | Balance |
|---|---:|---:|
| Start | 0 | 4 |
| Deliver | +4 | 8 |
| Repair | -3 | 5 |
| Repair | -3 | 2 |
| Attempt repair | 0 | 2 |
| Deliver | +5 | 7 |
| Repair | -3 | 4 |

The two deliveries offer ten cells but add nine. One is lost at the capacity boundary. The rejected repair consumes nothing and has no repair effect. The three accepted repairs consume nine. The final balance is four, not five.

If the delivery and repair are requested together at seven cells, the order matters. Delivery then repair ends at five. Repair then delivery ends at eight. Decide which update policy the design needs instead of relying on a clamp to resolve the sequence. Use [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State#Resolve conflicting requests against the same state|conflicting requests]] to capture the ordering and communicate it to engineering.


## Distinguish reinforcing feedback from an ordinary accumulation

A resource counter increases by five units each turn. The counter grows, but its current value does not affect the next turn's income. That is accumulation, not necessarily reinforcing feedback.

Compare it with a fictional system where income is five plus one tenth of the current stock. Start both systems at ten units, allow fractional resources and apply income once per turn.

| Turn | Constant income stock | Stock-dependent income |
|---:|---:|---:|
| 0 | 10 | 10 |
| 1 | 15 | 16 |
| 2 | 20 | 22.6 |
| 3 | 25 | 29.86 |
| 4 | 30 | 37.846 |

```mermaid
xychart-beta
    title "Resource stock over turns"
    x-axis [0,1,2,3,4]
    y-axis "Resource" 0 --> 40
    line [10,15,20,25,30]
    line [10,16,22.6,29.86,37.846]
```

The first line represents constant income. The second represents income that depends on the stock. More stock produces more income, which increases the next stock further.

```mermaid
flowchart TD
    A["Larger stock"] --> B["Higher income"]
    B --> C["More resource added"]
    C --> A
```

The reinforcing relationship is the important distinction, not the fact that the line slopes upward.

If the designer wants investment to create momentum, this relationship might be useful. If players who gain an early advantage become impossible to catch, investigate the effect of upkeep, limits or alternative opportunities. Don't assume that every reinforcing loop must be eliminated.

See [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals|economy fundamentals]] and [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns|growth curves]].

```play-lab
reinforcing-feedback
```

## Playable exercise: Cargo Junction

A source produces three cargo per dispatch. Route capacities alternate between A:2/B:1 and A:1/B:2. Select each cargo token to assign a destination before dispatching. Excess cargo is lost, not stored. All four dispatches require a new allocation.

Deliver at least eight total cargo, including three to each depot. Mastery requires at least eleven delivered while meeting both depot minimums.

```play-lab
cargo-junction
```

Watch the capacity change before committing each shipment. Delivered plus lost always equals three times completed dispatches. The optional analysis counts future allocation sequences, not individual token permutations or unique final states. There are 256 allocation sequences, 147 winning and 9 mastery sequences. Travel delays, queues and backpressure are not modeled.

### Buffered freight scenario

Select Buffered freight to introduce persistent queues and one-tick transportation delay. Each route can retain two waiting cargo after launching. Four production rounds supply three cargo each; a fifth tick credits final arrivals without launching additional cargo. Route capacities by production round are A/B: 1/2, 2/0, 0/2, 2/1. Each tick credits prior launches, adds assigned cargo, launches up to capacity, then discards overflow beyond the two-slot buffer. Cargo remaining in buffers at the deadline is undelivered, not lost. Success requires eight delivered and three per depot; mastery requires ten delivered and zero loss. Exhaustive enumeration yields 197 winning and 14 mastery allocation sequences. Compare with Immediate delivery: a temporarily closed route can still be worth feeding if storage and future capacity allow recovery. This is bounded buffering, not upstream production throttling.

### Experiment with the design

Open Experiment with rules to change route capacities, the alternating or fixed schedule, and depot minimums. With both routes limited to one cargo per dispatch, mastery is impossible: total throughput is eight over four dispatches. This distinguishes the capacity of a system from the player's ability to allocate resources. Increasing capacity can also remove meaningful routing decisions. Compare the number of valid sequences before and after each change. The experiment retains immediate delivery and loss on overflow; it does not simulate queues or travel time.

## Exercise: compare the additional stock, not only the final total

The reinforcing feedback exercise reports the difference between its two final stocks and the income each would produce on the next turn. Both begin with ten units and receive five base units each turn. At zero percent stock-dependent income, both finish with fifty after eight turns.

At ten percent, the stock-dependent path ends at approximately 78.62 units. The additional stock is approximately 28.62 units. On the following turn, base income is five in both cases; the stock-dependent path adds approximately 7.86 more, for total income of approximately 12.86. Income added earlier also contributes to later income.

This is an unconstrained accumulation model. Spending, capacity, decay or declining returns can change its behavior. Test those separately rather than interpreting exponential growth as an inevitable outcome of every reinforcing loop.

## Further reading

- Donella H. Meadows, [*Thinking in Systems: A Primer*](https://www.chelseagreen.com/product/thinking-in-systems/) (2008).
- Joris Dormans, [*Simulating Mechanics to Study Emergence in Games*](https://research.hva.nl/en/publications/simulating-mechanics-to-study-emergence-in-games/) (2011).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).

[[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|Rates and time]], [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|functions]] and [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|spreadsheet models]] make flows explicit and help check the units.
