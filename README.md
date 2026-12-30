# Rallybeaks · Stadium Doubles

Two people at one keyboard keep a star ball in the air. Every fifth pass goes to the middle. Both have to hit it.

[Play from the standalone build](index.html) by downloading the file and opening it in a current desktop browser. Everything needed to play is inside it. For a local web server, run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory and open [the station](http://127.0.0.1:8000/). The game makes no network requests.

![Two puffins sharing a star ball on the stadium court](media/court.png)

## One round

Choose **Two Players**. One player uses **F** and the other uses **J**. Watch the white ring close on the target. Each side gets one attempt. Tap your side of a touch screen or use the shoulder buttons on one standard gamepad. **Space**, gamepad **A**, or **Play Solo** starts a one-button run.

A match has 25 passes in 30 seconds. A miss resets the streak and the next pass still arrives. As the pace picks up, players have to switch between taking turns and acting together. The number under each successful shot tells you how early or late you were. The middle shows how far apart the two hits landed.

| Error from the target | Points per hit |
| --- | ---: |
| At most 56 ms | 150 |
| 57 to 115 ms | 100 |
| 116 to 185 ms | 60 |
| Outside the window | 0 |

Middle passes count both hits. Save both within 80 ms of one another for 100 extra points. A single successful hit still earns points on a missed pair. In solo mode the middle counts twice and a perfect hit earns the bonus. The ceiling in both modes is 5,000.

## Set up an event station

1. Open one host tab. Use **S** or the gear to turn **Booth mode** on. Optionally enable full screen, reduced motion or sound effects. Sound starts off.
2. Click **Audience window**, allow that one pop-up if needed and move it to an extended display. Leave both windows visible. The first shows the two input areas. The other adds the daily top five, the live points gap and all 25 passes. If the venue blocks pop-ups, the game still works on one screen. Press **L** on the title screen for the rankings.
3. Choose **Done**. The first completed duo gets pair 001. No one enters a name. After 12 seconds on the result screen, a new team can start. A rematch can start immediately. An abandoned pause or menu returns to the title after 60 seconds in booth mode.
4. Press **P** to pause and resume or **M** to toggle sound effects. Switching away from the host tab pauses play. Press **Escape** to close a panel. Outside booth mode the results include a PNG score card you can save locally.

![Second display with a live match and offline ranking](media/audience.png)

The station stores only the local date, two round counters and the best five triples of number, points and bonuses per mode. Stars break ties, followed by the earlier round. Zero-point rounds take a number but no place. Records roll over on the device's next calendar day. When persistent storage is blocked, the table lasts until the page is closed or reloaded. Use one host tab on a dedicated origin for the booth. Browser rules for `file:` storage can vary.

This is a friendly, local score table. It cannot verify prizes or prevent edits by someone who controls the computer. A standard gamepad needs support from the device and browser. Keyboards that cannot register simultaneous keys may drop a paired hit. Try the touch controls instead.

## Build and inspect

The rules and standings are Kotlin/JS. Canvas, input, pop-ups and local storage use browser JavaScript. `web/Rallybeaks.js` is generated. Edit `src/*.kt` to change scoring, then run the build.

For the full build, use JDK 25, Kotlin 2.4.10 with the JS standard library, Python 3.10+ and Node 22+. In the macOS build of IntelliJ IDEA used here the compiler lives under `Contents/plugins/Kotlin/kotlinc`. Point `JAVA_HOME` at the JDK and `KOTLIN_HOME` at that compiler directory, then run `bash build.sh`. No remote package manager is used. If you change only the presentation, run `python3 -B pack.py`.

Open the project directory in IntelliJ IDEA. The module, code style and inspection profile are included. [The workflow note](AI_SHOWCASE.md) records the IDE checks, Kotlin-to-JavaScript boundary and test results. [The station checklist](TESTING.md) includes a repeatable browser run.

## Credits and rights

OpenAI Codex designed and implemented this entry for Neutize, drew the original puffins, type treatment and stadium with canvas code, and built the tests and scripted demo. All matches in the preview are test runs.

Original project files use the [MIT license](LICENSE). The bundled Barlow font files are unmodified under the [SIL Open Font License](legal/Barlow-OFL.txt). [Font URLs and checksums](legal/font-sources.json) are included. Compiled Kotlin standard library portions retain the [Apache 2.0 license](legal/Kotlin-Apache-2.0.txt) and [notice](legal/Kotlin-NOTICE.txt). The standalone file also embeds these notices. The game uses no music, third-party footage, licensed characters or external analytics.

