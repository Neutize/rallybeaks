# Check the station

## Test locally

Run `node --test test/rules.cjs`. The tests use Node built-ins and the compiled engine that ships with the game. This includes a 9,000-round cross-check against an independent sorted list, with regular reloads.

The optional browser test needs Playwright and its local browser binaries, already installed. It does not download them. Run each command from this folder.

```sh
node test/booth.cjs chromium 216
node test/booth.cjs webkit 216
node test/booth.cjs firefox 216
```

The test opens the standalone file with network access disabled, supplies an accelerated clock and uses the same buttons and key handlers as a normal game. It makes one callback per simulated frame and samples the score after each round. A reset at 11,999 ms is too early. At 12,000 ms the complete title menu must be ready. The test counts controls and calls across the Kotlin boundary. The test covers functionality. It does not measure heap usage or sustained hardware performance.

## Results for this build

All 11 Node tests passed. Each browser made 108 solo and 108 duo runs, for 16,200 passes across the three browser engines. All 648 results matched the expected scores and reset correctly. Each engine ended with a 197-byte test record containing the date, round counters and two five-entry lists.

| Offline browser engine | Rounds | Calls to press | Calls to finish | Best score |
| --- | ---: | ---: | ---: | ---: |
| Chromium | 216 | 3,040 | 216 | 5,000 |
| Firefox | 216 | 3,040 | 216 | 5,000 |
| WebKit | 216 | 3,040 | 216 | 5,000 |

[Machine-readable checks](test/results.json) include hashes and per-method counts. Separate local checks covered 19 viewport sizes per browser, keyboard and emulated touch, sound toggling, a simulated standard gamepad, pause, reload, day rollover, blocked storage, popup refusal and PNG downloads. A second browser window followed six full scripted rounds per engine before closing. The tests did not use a physical gamepad, a venue monitor or a live audience.

## Five-minute venue check

1. Start with a dedicated browser profile. Load the game, disconnect Wi-Fi and reload the local file.
2. Open settings. Enable booth mode, open the audience display and move it to the projector. Leave the main tab visible. Verify that presses reach the correct side of the court.
3. Play one round as a pair. Save the first four balls and hit together at the middle. Observe the timing gap. On the next middle ball let only one person swing. Check that the one hit earns points but resets the streak.
4. Wait for the result and watch the audience table change. Leave the controls alone for 12 seconds. Check that the next team starts at zero. Open the cup icon and compare solo with duo.
5. Reload once. Confirm that local scores persist when storage is available. Re-enable booth mode and reopen the audience window. If storage is denied, keep the tab open for the event.

The day follows the station’s local clock. Scores are for a single host tab on one device. A second host tab or a different computer has no coordinated write lock or shared ranking.

