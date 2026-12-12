---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/npc-routines-and-schedules/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on creating repeatable daily activity that supports gameplay and believable places.

An NPC walks to work every morning, but the player never sees the journey and only cares whether the shop is open. Simulating the entire day in detail may not be worth the cost.

## Start with observable routines

| Activity | Condition | Interruption |
|---|---|---|
| Work at mill | Work phase, station available. | Alarm, damage or urgent story event. |
| Travel to rest area | End of work phase. | Blocked route or urgent need. |
| Rest | Valid rest position. | Threat or next scheduled phase. |

Schedules specify expected activity over time. Needs or goals can modify the schedule. Decide what wins when an NPC is tired but a quest requires their presence.

### Specify which routine effects need to survive absence

Imagine a fictional bakery that prepares three loaves at 07:00, opens at 08:00 and closes at 18:00. The bakery starts with two loaves in stock, and its capacity is four. If preparation completes, stock becomes four and the excess loaf is not stored. The region is unloaded between 06:00 and 09:00.

An unloaded simulation may omit walking, animation and individual workstation interaction. It must still account for the preparation effect if the schedule says it completes. At 09:00 the player should find the same stock and service availability as in an equivalent loaded run, assuming no other changes.

Now introduce a power outage before preparation. If the oven requires power, the scheduled production cannot succeed simply because the region is unloaded. The coarse simulation must evaluate the relevant world condition.

Define which effects are persistent, which are cosmetic and which depend on actual presence or execution. A schedule that advances the clock without processing required effects can produce different quest or economy outcomes depending on where the player happens to stand.

Test loading immediately before preparation, immediately after it and after opening. Verify that preparation is neither skipped nor applied twice. Work with the world simulation and economy owners to decide how missed events are reconciled.

## Handle absence and missed activities

If the world clock advances while a region is unloaded, the NPC may resume at an appropriate scheduled location instead of replaying every step. Preserve identity, quest state and any consequences that matter. A player returning after dark shouldn't see a character claim to have completed a task that was prevented by an alarm.

Define fallback when a workplace is destroyed or occupied. If two NPCs want the same seat, use a reservation or alternative. Don't have essential services disappear indefinitely without a recovery route.

Test transitions around time boundaries, waiting, travel and save restoration. Use [[Game Design/World Design and Environmental Systems/Time Weather and Environmental Cycles\|world cycles]], [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|smart objects]] and [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|simulation detail]].

## Plan what happens when a routine is interrupted

A shopkeeper is meant to open a shop in the morning. The player blocks the path between home and shop. Does the NPC wait, choose a different route, skip the task or move to a safe location off-screen when nobody is observing?

Define the intended experience first. A quest contact who must be available to complete an objective has different recovery needs than an optional ambient character. If the shop is closed, communicate why and when another opportunity exists. Avoid making a mandatory quest silently impossible.

Try blocking the route before the NPC leaves home, while they are traveling and after they reach the shop. Check what happens during save and reload. [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|navigation]] covers the movement rules, and [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest dependencies]] helps distinguish a missed appointment from a progression blocker.


For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Decide whether a missed activity is skipped or rescheduled

A baker has a morning routine: travel to the bakery, prepare bread, open the shop. An alarm interrupts the preparation. At noon the alarm ends. Should the baker prepare bread late, resume the shop with existing stock or skip opening for the day?

| Policy | Experience consequence |
|---|---|
| Resume interrupted task | World activity remains visible but can delay service |
| Skip to current scheduled activity | Predictable access, may omit meaningful work |
| Reschedule task | Persistent consequences, more scheduling complexity |
| Provide alternate service | Protects needed access, changes the world's response |

Decide which events actually affect persistent state. If preparing bread creates sellable items, don't grant those items just because a distant clock advanced past preparation time. An abstract simulation could still apply the result if its requirements were satisfied under a defined policy.

## Handle the routine's boundaries

Say a shop normally opens at 08:00 and closes at 18:00. At 17:59 the player begins a trade. Define whether the current transaction can finish, whether new trades are rejected at 18:00 and what happens if the NPC leaves during the interaction.

Time, schedule and activity state are different things. A schedule may indicate what the NPC wants to do next without immediately interrupting a valid committed action.

Build a fixture with an occupied workstation, a blocked path and a clock jump across the opening time. See [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI Simulation and Performance Budgets]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Game State Across Saves and Sessions]].

## Exercise: separate a workstation reservation from completed work

Two NPCs want to use the same oven. One reserves it and begins walking toward it, but is interrupted before arriving. The other is waiting nearby.

Define when ownership expires, which event releases the reservation and how a delayed arrival is handled. The second NPC must not begin work while the first still owns the station. Neither NPC should produce bread merely because a scheduled completion time passed.

```mermaid
flowchart TD
    A["Reserve workstation"] --> B["Approach"]
    B --> C{"Reservation valid?"}
    C -->|"Yes"| D["Perform work"]
    C -->|"No"| E["Release or replan"]
    D --> F["Commit output"]
    F --> E
```

Test interruption before arrival, interruption during work and a delayed release from an expired reservation. The schedule determines intent; the workstation contract determines whether the action is eligible.


## Check whether a routine can meet its service deadline

A fictional settlement has one courier who needs to restock a clinic before it opens. The courier has six beats before opening. Collecting supplies takes two consecutive beats, delivery takes two consecutive beats and an optional inspection takes three consecutive beats. Delivery requires completed collection. All activities occupy the same courier; partial activities produce no effect. Opening occurs after beat six.

| Activity order | Restocked before opening? | Optional inspection completed? |
|---|---|---|
| Collect, deliver | Yes, beat 4 | No |
| Inspect, collect, deliver | No, delivery would finish at beat 7 | Yes |
| Collect, inspect, deliver | No, delivery would finish at beat 7 | Yes |
| Collect, deliver, inspect | Yes, beat 4 | No, only two beats remain |

A schedule that lists all three activities within this period is overcommitted. Changing their priority can protect the required service but cannot create the missing beat. With seven available beats, all three activities fit, provided collection precedes delivery.

Now assume a one-beat disruption occurs before any activity starts. Under the six-beat schedule the required delivery still fits, but with four available beats the same disruption makes it impossible. Decide whether the clinic opens with existing stock, waits for delivery or uses an alternate supplier. Make the result visible to the player if service availability matters to their plans.

This is a single-agent scheduling fixture, not an argument for an optimal scheduling algorithm. In a larger simulation, travel, shared workstations and interrupted commitments may introduce more constraints. Design should specify which commitments must survive, which work can be skipped and how a missed service recovers. See [[Game Design/AI and NPC Behavior Design/Goal-Oriented Planning|action dependencies]] and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects|shared interaction capacity]].
