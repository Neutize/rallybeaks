# What the IDE could see, and what the browser had to prove

The hardest part of this two-key game was deciding what a simultaneous hit means. Two people can land 117 ms apart and still make two good saves. Erasing one player's points would feel wrong. Awarding a coordination bonus would hide the gap.

OpenAI Codex implemented the game for Neutize. The workflow used IntelliJ IDEA's command-line formatter and inspector, plus the Kotlin plugin and runtime bundled with that IDE. The UI runs in the browser. This workflow did not use Air, Junie or an interactive IDE session.

## Make the timing rule executable

The Kotlin code takes integer milliseconds from a clock that stops on pause. It stores each hit separately and makes one decision about the pair. Individual points, a continuing streak and a sync bonus have different requirements. The browser can show precisely how far apart two attempts landed.

Codex wrote an independent scoring table in JavaScript, then generated 500 test games and drove the compiled Kotlin at simulated 30, 60 and 144 Hz. The tests also try 80 and 81 ms gaps, swapped input order, a missing partner, repeated inputs, and a clock that jumps ahead. The same inputs must produce the same scores at every frame rate.

## Keep useful inspection findings

IntelliJ IDEA 2026.3.2, build IC-263.9005.84, formatted and inspected both Kotlin files. The inspection reported two constant names and a mutable accumulator in the pass schedule. Simply changing `var` to `val` would have broken an addition in the loop. The revised version gets the previous deadline from the schedule and adds the next interval. The compiler and the 25 expected timestamps check that refactor.

A second inspection flagged only ten methods as unused. Those ten sit at the boundary with JavaScript. Removing `press` would have made an otherwise valid build unplayable. The final tests cover this in two ways.

* `test/rules.cjs` checks the compiled exports and their call sites in the web code.
* `test/booth.cjs` counts actual calls during play. In each 216-round browser run, the UI called `press` 3,040 times and `Standings.finish` 216 times. All ten methods ran.

The compiler was the Kotlin/JS 2.4.10 distribution included in the IDE. Its first pass built a library from the two source files. The second applied dead code elimination and emitted the plain browser module. The build is reproducible from [build.sh](build.sh). The inspection profile and module are in the project.

## Verify the part a judge can see

A final browser test runs the start, play, final score and automatic handoff in sequence. It checks the board size, score, reset boundary and number of active controls after every game. [The recorded results](TESTING.md) separate those accelerated tests from the full-length demonstration. All leaderboard entries in the demo come from scripted matches played through the same controls.

