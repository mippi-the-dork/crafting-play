---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/navigating-genre-conventions/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a practical overview. The genre research pages cover individual genres and their conventions in more detail.

Players bring knowledge from other games into yours. If they see a health bar, an inventory grid or a familiar first-person weapon view, they start making assumptions about what they can do. Those assumptions can save you a lot of onboarding work, provided the game actually behaves the way its presentation suggests.

Under Deliberate Design in the [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]], a genre convention is a design decision to keep, adapt or challenge. It's not a rule you must blindly follow. [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] and the [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] help separate the core activity, supporting mechanics and themes that players associate with particular genres.

## Keep what's doing useful work

Consider an RPG. Character progression, quests and choices about how to develop a character are familiar patterns. A large open world and a long scripted story may be expected by fans of certain RPGs, but aren't requirements for every RPG. A small dungeon crawler can meet its intended fantasy without either.

Build a list of conventions your particular audience is likely to recognize. For each one, identify the job it does. Familiar input patterns can make a game easier to learn. Familiar progression rules can help players plan. A known story trope may help establish tone quickly.

## Change a convention with a purpose

Shooters have taken many different forms, from arena combat and tightly scripted campaigns to exploration-focused games and large multiplayer spaces. Those aren't steps on a single ladder of progress. Each serves different player goals.

| Decision | Example | Question to test |
|---|---|---|
| Keep | Familiar aim and movement controls in a shooter | Can players focus on the new mechanics immediately? |
| Adapt | An exploration shooter with fewer fights and more navigation | Does the new pacing support the fantasy, or do players keep waiting for combat? |
| Break | A narrative platformer where retreat is sometimes the intended solution | Does the game teach the player to reconsider the usual goal? |
| Combine | A strategy game with RPG-style character progression | Do the systems produce interesting choices, or does grinding undermine strategy? |

A platformer that focuses on story instead of speed doesn't necessarily betray its genre. But if your levels and rewards tell players to race to the exit, don't be surprised when they skip conversations. Match the signals and incentives to the experience you're building.

## Hybrid genres

An action-adventure game might borrow RPG-style upgrades to give players more control over how they explore and fight. Test whether those upgrades complement the adventure instead of turning exploration into a checklist of stat requirements.

Combining features is cheap on a pitch deck. In a build, the systems have to share the player's time, attention and goals. An upgrade system that rewards repetition may interfere with a competitive game built around equal starting conditions. Either adjust the upgrade rules or establish separate modes.

Use [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] to look at those conflicts and [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] to assess what the idea costs to build. For purposeful departures, see [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] and [[Game Design/Frameworks & Models/Emotioneering Model/Crafting and Navigating Player Expectations\|Crafting and Navigating Player Expectations]].

## A review exercise

Pick three games that your intended players are likely to know. Write down the convention, its purpose, whether your game preserves it, and how you will communicate any changes. Ask new players what they expect to happen before an interaction. If their guesses are consistently wrong, decide whether that surprise is part of the intended experience or something you need to clarify.

Peter Howell's [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536) (2011) offers a research perspective on challenging learned expectations. It isn't a recipe for which conventions to change. Use it alongside the observed behavior of your own players.

## Decide which expectation to preserve and which to challenge

Imagine a third-person action game where you want heavy attacks to involve commitment rather than animation cancelling out of every mistake. Your audience may bring expectations from several different combat games. Some expect a dodge to cancel an attack immediately. Others expect to be committed once the attack begins.

Before choosing a rule, document the situations that need to behave consistently.

| Attack phase | Proposed dodge rule | Why |
|---|---|---|
| Wind-up | Cancel into dodge | Let the player reconsider before committing. |
| Active strike | No cancel | Preserve the timing and risk of the attack. |
| Recovery | Cancel after an authored window | Reward timing without removing the cost of a miss. |

These are example rules, not a genre-wide standard. Don't make the player discover an exception during a boss attack that they cannot survive. Introduce the rule in a low-risk encounter and use a readable change in animation or feedback to indicate commitment.

Try a test with players who regularly play action games and others who don't. Ask each group what they expect to happen when they press dodge during an attack. Record when the input occurred and whether the rules accepted it. Different expectations may explain why the same rule feels natural to one group and unresponsive to another.

If the intended trade-off works but input feels unreliable, investigate input buffering and cancellation feedback before relaxing the commitment. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|animation and gameplay integration]], [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|the game feel practice exercise]] and [[Game Design/Genre Dissection/The Convention Subversion Framework\|the convention subversion framework]].

## Exercise: identify the source of a convention

Before deciding to break a convention, distinguish what the audience brings from other games from what your own tutorial, presentation and rewards have taught. Ask for a prediction before introducing the rule, then again after a low-risk demonstration.

If experienced players initially predict the wrong behavior but both groups learn the intended rule after the demonstration, the issue may be onboarding rather than the convention itself. If predictions become less accurate after the demonstration, inspect the signals your game uses.

Use the [[Game Design/Genre Dissection/The Convention Subversion Framework|subversion framework]] for the larger trust review; this exercise focuses specifically on the source of an expectation.


## Test a convention against the task it supports

A fictional racing game uses the familiar distinction between steering and braking. A proposed variant automatically brakes on sharp corners. It retains the player's steering input but changes the task of managing speed.

Compare the two variants with the same course and vehicle capability. Ask experienced and inexperienced players what they expect the brake control to do, then observe whether the altered rule supports the intended driving activity. A convention can be familiar without being essential to this game's intended challenge.

If the goal is route planning rather than precise vehicle handling, automatic braking may remove a distraction. If the goal is mastering corner entry, the same change may remove an important decision. Record the intended task before deciding whether the deviation is useful.

Use [[Game Design/Genre Dissection/The Convention Subversion Framework|convention subversion]] for the larger review and [[Game Design/Frameworks & Models/DORK Model/Balancing Predictability and Surprise - A Delicate Dance|predictability and surprise]] to decide which expectations the game should establish reliably.
