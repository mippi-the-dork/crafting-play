---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/telemetry-and-gameplay-analytics/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on designing useful gameplay event records and interpreting them in context.

Telemetry is data recorded by the game about what happens during play. Analytics is the process of examining that data to answer a question. A dashboard showing ten million events doesn't tell you anything useful unless you know what those events mean, when they're recorded and which players they represent. [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|Economic accounting]] helps determine which resource creation, removal and transfer events need to be recorded separately. [[Game Design/Combat Design/Combat Playtesting\|Combat playtesting]] develops how event definitions help diagnose an accepted attack, a rejected request and a valid hit. For group interactions, [[Game Design/Multiplayer Design/Multiplayer Playtesting\|multiplayer playtesting]] covers observations across participants rather than just individual action counts. For generated content, [[Game Design/Procedural Content Design/Playtesting Procedural Experiences\|procedural playtesting]] examines which candidate inputs, failures and output measures help explain a result.

Start with the design question, then ask what information you need.

## Design an event contract

Suppose you're investigating players who try to leave [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] before activating the relay. Record actions and relevant state transitions rather than logging everything.

| Event | When to record it | Useful properties |
|---|---|---|
| SessionStarted | A new play session starts | Session ID, build, variant, starting state |
| RouteChosen | Player commits to an approach | Route ID, time and energy before commitment |
| TravelRejected | A movement request fails | Origin, destination, reason, remaining resources |
| RelayActivated | Activation succeeds | Time and energy remaining |
| ExitAttempted | Player requests exit | Relay state, outcome and rejection reason if relevant |
| SessionEnded | Session concludes if detectable | End reason, result, final state |

This is an example contract, not an engine-specific API. Agree on what constitutes a session and a committed choice. Record event IDs if duplicates are possible, a sequence number if ordering matters and a timestamp with defined units. Keep identifiers consistent across builds or document schema changes.

A failed request and a successful transition aren't the same event. Don't count one as the other.

## Follow the denominator

Suppose 100 eligible first-time sessions start, 80 reach the junction, 60 activate the relay and 42 finish. The overall completion rate is 42 out of 100, or 42%. Among sessions that activated the relay, 42 out of 60 finished, or 70%.

A session funnel describes the ordered stages of progression. Here the counts refer to unique sessions reaching each stage in the defined order. If events can repeat, decide whether to count first occurrences or attempts. If there are alternate paths, ensure the funnel doesn't silently exclude them.

Neither of those completion rates explains why the other sessions ended. A player may quit voluntarily, lose all resources, disconnect or hit a defect. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]].

## Verify the data before trusting the dashboard

Run a known route and compare the events against the game's visible state. Test rejection, replay, checkpoint load, application interruption, duplicated delivery and missing data. An app that closes unexpectedly may never send SessionEnded.

The absence of a completion event is not proof that a player deliberately abandoned the game. Account for incomplete observation windows and recording failures.

| Symptom | Possible data problem |
|---|---|
| More players complete than start | Duplicate events or inconsistent filters |
| Every session has the same duration | Default timestamp or unit error |
| A route has no failures | Rejections aren't instrumented |
| A release appears to increase completion | Events were redefined between builds |

Coordinate implementation with engineering and analytics. Design should establish which questions the events need to answer, not invent a storage system without the people who maintain it.

### Test duplicate delivery and missing outcomes

For a fictional test, sessions P01 and P02 start, both reach the junction, and P01 activates the relay and finishes. The completion event for P01 is delivered twice with the same event identifier. P02 has no recorded end event.

Deduplicating the event gives one observed completion from two eligible starts, not two completions. P02 remains unresolved unless there is other evidence about its outcome. If the player starts a new session after a crash, assign a new session identity rather than treating all events from the same account as one run.

Agree on deduplication scope, how to identify late events and when the observation window closes with the analytics and engineering owners. Use [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] before interpreting a change in the funnel.

## Don't collect everything by default

Collect only data needed for a specified purpose. Avoid unnecessary personal information, raw chat, device identifiers or precise location. Follow the team's consent, privacy, security and retention practices. Aggregate results where possible. Don't assume an internal identifier is anonymous.

Analytics can identify patterns to investigate. It should be paired with [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observations]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|player accounts]] when you need to understand how a design produced them.

## Exercise: instrument a paper game

Use [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|the playtesting exercise]]. Record the same six event types on paper for a sample session. Calculate how many sessions reach each stage. Try adding a duplicate event and a missing end event. Decide how your event contract should handle both before interpreting the results.


## Reconstruct ordered attempts before counting funnel progress

An interaction emits a request, an acceptance and a completion. A player cancels one attempt, then starts another. Events from the two attempts can arrive at the analysis service in a different order from the order in which gameplay resolved them.

| Arrival order | Attempt ID | Event | Gameplay sequence |
|---:|---|---|---:|
| 1 | 41 | Request | 1 |
| 2 | 42 | Request | 4 |
| 3 | 41 | Cancel | 3 |
| 4 | 42 | Complete | 6 |
| 5 | 41 | Accept | 2 |
| 6 | 42 | Accept | 5 |

The gameplay sequence shows attempt 41 was accepted and cancelled, while attempt 42 was accepted and completed. Counting completion without associating it with the correct request could attribute success to the cancelled attempt.

```mermaid
flowchart TD
    A["Collect event records"] --> B["Deduplicate by event identity"]
    B --> C["Group by attempt identity"]
    C --> D["Apply supported ordering rule"]
    D --> E["Classify outcome or uncertainty"]
    E --> F["Calculate defined measure"]
```

Define the ordering guarantees that the runtime and collection pipeline actually provide. A sequence number may have meaning only within an authority or session. Do not sort unrelated records by arbitrary timestamps and claim a global causal order.

For this fixture, two requests become two accepted attempts, one cancellation and one completion. Remove the second attempt's completion record and repeat the analysis. Its outcome should now be unknown unless a separate authoritative record establishes it.

See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|gameplay ordering]] and [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry|live telemetry]].

## Further reading

- Anders Drachen and Shawn Connor, [*Game Analytics for Games User Research*](https://academic.oup.com/book/26677/chapter-abstract/195460224) (2018), in *Games User Research*.
- Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke (editors), [*Games User Research*](https://academic.oup.com/book/26677) (2018).

In a released game, version and observation-window differences can distort a measure. See [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]] and [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation\|Cohorts and Player Segmentation]].

## Keep event completeness separate from feature completion

A fictional interaction begins with an accepted request. A terminal event reports completion or cancellation. The observation window closes before every terminal event arrives.

| Attempt | Accepted event | Terminal event | Classification |
|---|---|---|---|
| 101 | Present | Completed | Complete |
| 102 | Present | Cancelled | Cancelled |
| 103 | Present | Missing | Unknown |
| 104 | Present twice, same identity | Completed | Complete |

After deduplication there are four accepted attempts, two known completions, one cancellation and one unknown outcome. The recorded completion fraction among all accepted attempts is 2/4, while the known-outcome fraction is 2/3. If the unknown eventually completes, the final all-attempt fraction becomes 3/4.

A dashboard should specify its observation window and how late events revise earlier summaries. An accepted attempt without a terminal record might still be active, might have ended without delivery of its event, or might represent an instrumentation defect.

Do not use the missing record as evidence of a specific player decision. Use a controlled gameplay fixture and inspect the runtime state alongside emitted records before interpreting the aggregate.

See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|unknown outcomes]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event identity and ordering]].

## Interactive exercise: Telemetry Event Inspector

```play-lab
telemetry-inspector
```

The fixed fictional stream reproduces attempts 101–104. Toggle duplicate delivery, late completion or reversed arrival. Predict outcomes before revealing reconstruction. Identical event IDs represent identical deliveries; sequence numbers are local to each attempt. The fixture does not model conflicting IDs, absent accepted events or arbitrary malformed streams. Those need separate production tests.
