# G-code Explorer: notes for Claude

An ncSender plugin (`com.cncdocs.gcode-reference`, called "G-code & grblHAL
Reference" before 2.0.0) made with Stefan (GitHub `stmoha`). It has five tabs:
- **Reference:** G/M codes, `$` commands and numbered settings for grblHAL,
  Grbl 1.1 and FluidNC.
- **G-code Editor:** a CodeMirror 5 editor on the loaded file or the scratch pad,
  with definitions, preview, tools, save and commit. View and Edit are one
  layout (2.3.1); View only makes it read-only.
- **Explorer:** a 2D toolpath map with line checks and jogging. It was merged in
  from the retired G-code Navigator plugin at 2.0.0.
- **NC Manual** and **Settings.**

Features: `README.md`. How to release: `RELEASING.md`. Build, test and package
commands: README › Development.

## How Stefan likes to work
- **A test ZIP before anything reaches `main`.** Work on a branch, build, run the
  tests, run `.scripts/package.sh vX.Y.Z-test1`, then send him
  `dist/com.cncdocs.gcode-reference_vX.Y.Z-test1.zip`. He installs it from
  ncSender › Settings › Plugins › Install Plugin, then presses Ctrl+F5. Merge to
  `main` only after he says it's good. Changes to docs, tests or CI alone don't
  need a test ZIP.
- **Better still, install the test build for him** (see "Pushing a test build to
  ncSender"), and send the ZIP as well.
- **Automate everything you can.** His part is to say a test build is good and
  to tap Update in ncSender; repo settings and secrets are his too. He does not
  want anything that needs his laptop running.
- **Release notes tally.** Most people skip versions, so notes roll up recent
  releases (format below).
- **Screenshots for anything visible**, at exactly 1920×1080 or 1080×1920
  (one pixel per CSS pixel; 1.5× looked too sparse to him). Favour landscape,
  since it means less scrolling, with a portrait one now and then to show both
  work. Check layout changes in landscape and portrait.
- **Plain words** in the UI and notes: say what to do and why, with no jargon a
  hobbyist wouldn't use.
- His machine runs grblHAL with ncSender set to Imperial. His jobs are often
  Fusion 360 posts in inches with several tools.

## Releasing (details in RELEASING.md)
- Bump `manifest.json` `version` and rewrite `latest_release.md`:
  1. `## What's Changed in X.Y.Z` with `### <emoji> Title` sections.
  2. Then `---` and `## Also new since vA.B.C (…)`, rolling back to the last
     release that has been out about a week. Rolled-up sections get a
     `(X.Y.Z)` suffix, and earlier releases' notes are kept in full.
- Screenshots live in `.github/release-images/` (left out of the ZIP).
  The README's own screenshots are `.github/readme-images/` (fixed names,
  relative links), drawn by `node test/readme-shots.cjs` (one portrait,
  the rest landscape); redo them when a tab's look changes. For release
  notes, `test/shots.cjs --scale 1` (add `--landscape`).
  - Make them with `node test/shots.cjs --version vX.Y.Z` (options at the top of
    the file).
  - In the notes, use `<img src="…" width="720">` (landscape) or `width="360"`
    (portrait) pointing at raw.githubusercontent URLs **pinned to a commit
    SHA**: commit the images first, then link them.
  - Published notes can't be edited from the session. To fix them, update
    `latest_release.md` on `main` and have Stefan paste it in at
    `…/releases/edit/vX.Y.Z` (done for 2.3.0's screenshots). The Discord post
    can't be changed.
- **Merging to `main` is the release.** A push to `main` whose `manifest.json`
  version has no release yet makes the **Build and Release Plugin** workflow run
  every test, then create the tag and release with the ZIP and the notes from
  `latest_release.md`, and post to Discord. So bump the version and write the
  notes on the branch, and merge only after Stefan says the test build is good.
  Other pushes to `main` end at the workflow's first check. Afterwards check the
  run (`gh api …/actions/runs?per_page=1`), the asset, and the registry's
  `approved.json`.
- Session limits:
  - This session can't create tags, releases or Actions secrets, and can't edit
    a published release.
  - GitHub's GraphQL API is blocked, so `gh release …` and `gh workflow run` fail.
    Use REST through `gh api repos/stmoha/ncsender-plugin-gcode-reference/...`.
- Fallback if the workflow doesn't release: the Publish link
  `https://github.com/stmoha/ncsender-plugin-gcode-reference/releases/new?tag=vX.Y.Z&target=main&title=G-code%20Explorer%20vX.Y.Z`
  (notes box left empty). The tag it creates makes the same workflow attach the
  ZIP and fill in the notes.
- Discord:
  - The webhook is the Actions secret `DISCORD_WEBHOOK_URL`. Never write it into
    the repo, which is public.
  - The post is short (Stefan's choice, Dec 2026) and links to the GitHub
    release for the details: the `###` headings above `## Also new since`, one
    line each, and the first `<img>` screenshot. Write headings that make sense
    on their own, and put the best landscape screenshot first (`.github/scripts/announce-discord.sh`; set
    `DRY_RUN=1` to print the post instead of sending it).
  - To re-post: `gh api -X POST repos/stmoha/ncsender-plugin-gcode-reference/actions/workflows/announce-discord.yml/dispatches -f ref=main -f 'inputs[tag]=vX.Y.Z'`.
- Registry (`siganberg/ncSender.plugins-registry`), as of Dec 2026: a bot there
  finds each new GitHub release within the hour, reads the code and either
  approves it or holds it for a person. `approved.json` pins the approved ZIP by
  SHA-256, and ncSender only offers a listed plugin that exact file. So:
  - Nothing to submit after a release, and the listing's version follows by
    itself. Until the bot approves, users (and the Radxa) keep what they have.
  - Never replace the ZIP of a published release; make a new release.
  - The bot holds code it can't read or that uses `eval` / `new Function`, loads
    code from the internet, or moves the machine without the user asking
    (`CONTRIBUTING.md` there). Check `approved.json` and `held.json` after a
    release to see which happened.
- Commit as `Claude <noreply@anthropic.com>`, not as Stefan.

## Pushing a test build to ncSender
ncSender runs on a Linux Radxa on Stefan's network, not on his laptop (the
laptop has an older ncSender install that is usually not running). A cloud
session can't reach his network.

**Without the laptop:** ncSender's Plugins tab has **Install from URL**, and it
takes any ZIP with a `manifest.json` inside, in any folder. Give Stefan
`https://github.com/stmoha/ncsender-plugin-gcode-reference/archive/<sha>.zip`
for the pushed commit; he pastes it there (on the kiosk, or in ncSender opened
in a phone browser on his network) and presses Ctrl+F5. That archive also holds
the test and docs folders, which do no harm.

**Through the laptop** (Desktop Commander connector; it worked this way for
2.2.0, but the link has to be started by hand and was offline for weeks):
1. Push the branch first; the laptop takes the build from GitHub.
2. `list_devices`: the laptop must be **Online**. If it is Offline (or calls
   start failing), ask Stefan to run **`DesktopCommander-Remote.cmd`** on the
   laptop and leave its window open; only he can, since the link is what's down.
   - The file is one line, in case he needs it again:
     `powershell.exe -NoProfile -Command "irm -ErrorAction Stop https://raw.githubusercontent.com/wonderwhy-er/DesktopCommanderMCP/main/scripts/remote/remote-windows.ps1 | iex"`
   - It fetches Desktop Commander's own launcher, which starts the remote link
     and brings the app up to date (0.3.1 became 0.3.3 on 18 Nov 2026).
   - Each call waits 3 s at most; longer commands carry on in the background, so
     read the rest with `read_process_output`.
3. From the laptop, the Radxa answers as `ncsender` (or `ncsender.local`) on port
   8090. Before installing, check nothing is running: `/api/gcode-job/status`
   (`jobLoaded`) and `/api/server-state`.
4. Stage the package in `%TEMP%` on the laptop (PowerShell): download
   `https://github.com/stmoha/ncsender-plugin-gcode-reference/archive/<sha>.zip`,
   `Expand-Archive`, rename the top folder to `com.cncdocs.gcode-reference`, and
   delete what `.scripts/package.sh` excludes. `commands.js` and `config.html`
   are committed, so nothing is built there; compare `commands.js`'s SHA-256
   with the session's.
5. Zip it with **`tar.exe -a -cf <zip> -C <parent> com.cncdocs.gcode-reference`**.
   Not `Compress-Archive`: Windows PowerShell writes paths with backslashes, and
   ncSender on Linux then answers "No manifest.json found in plugin archive".
6. Install: `curl.exe -F "plugin=@<zip>;type=application/zip" http://ncsender:8090/api/plugins/install`.
   Then read `/api/plugins` back: the version should be the new one and
   `runState` `running`. A failed install leaves the old version in place.
7. Delete the temp folder, and tell him to press Ctrl+F5 in ncSender.

## Code map
`commands.js` and `config.html` are **generated** by `node build/build.mjs` and
committed. Never edit them; rebuild after every source change.
- `gcode-database.js`:
  - `GCODE_DB` (G/M codes), `SYSTEM_DB` (`$` commands, comments such as
    `(MSG, …)`, plugin commands), `SETTINGS_DB` (numbered `$` settings) and
    `LETTER_DB`.
  - `CONTROLLER_SUPPORT` holds per-code support on grblHAL / Grbl 1.1 / FluidNC,
    built with `yes()` `part()` `ncs()` `no()`. The build merges it in as
    `support`.
  - `SETTING_NOTES` holds per-setting notes, including FluidNC `config.yaml`
    keys. The build merges it in as `ctrl`.
  - An entry's `params` drive the line explainer; its `keywords` drive search.
  - `#` parameters (grblHAL's and the ones plugins set) are `GCODE_DB` entries
    with `category: 'params'`; several names share an entry through `aliases`.
  - ncSender's own `$` commands (`$PARK`, `$SAFEZ` …) sit in `SYSTEM_DB` with
    `NCS_OWN` support.
- `build/build.mjs` merges those tables and injects the Explorer panel into the
  dialog. It also stamps `__BUILD_ID__` (version + hash of the dialog and
  database).
  - **The generated files must read as ordinary code.** The registry's bot holds
    a release for a person when a script is over 20,000 characters and averages
    more than 500 characters a line (`is_minified` in its `bot/plugin_files.py`);
    2.2.0 to 2.3.1 were all held for `commands.js` alone. Since 2.3.2 the build
    writes the database indented and the dialog template and the two Explorer
    strings as short pieces (`pieces` / `asPieces`, "readable output" in
    `build.mjs`); joined, they are the same text. `test/commands.mjs` fails if a
    generated file goes over half the bot's limit. Anything new that the build
    embeds has to be written the same way.
    It worked: the bot approved 2.3.2 by itself 27 minutes after the release
    (`"by": "bot"` in `approved.json`).
- `build/dialog-core.html` is the whole dialog. Key functions:
  - Reference: `renderChips` (category column), `supportFor`/`renderSupport`.
  - G-code tab: `renderExplain`, `renderExplainOutput`, `loadGcodeFile`.
    `explainLine` turns one line into words: comments and `(MSG, …)` markers,
    `$` lines, then parameters and expressions (`FLOW_RE`), then letter words.
  - Mode badges: `modalStep`/`modalAt`/`modalBadges`, read from the file, not the
    machine.
  - Controller: `loadMachineSettings`. Shortcut setting: `initShortcut`.
  - One live instance: `rescue`/`adopt`, near the end.
- `build/editor.js` is the G-code Editor, pasted by the build into
  dialog-core's script at `/*__EDITOR_JS__*/`, so it shares `state`,
  `renderExplainOutput`, `modalAt` and friends. Everything is `ED.*` / `ed*`.
  - CodeMirror 5.65.21 lives unchanged in `vendor/codemirror/` (the registry
    bot approves files identical to npm). It is fetched through
    `/api/plugins/<id>/icon?file=vendor/...` when the tab first opens and run as script
    text with `define`/`exports` hidden.
  - It edits the file from `job.sourceFile` (`/api/gcode-files/file`), never
    `current/download`, which other plugins may have changed on load.
  - `ED.edit[src]` is View/Edit (a file opens in View, the scratch pad in Edit).
    Anything that changes the text must go through `edNeed`, which asks to turn
    editing on; `edButtons` greys and disables the buttons.
  - Switching View/Edit must not move or resize anything (`e2e-editor` checks).
  - `edFromJob`/`edToJob` translate line numbers between the editor's original
    and the copy ncSender runs, which the Explorer shows.
  - If CodeMirror can't load, `ED.on` goes off and `renderExplain` draws the old
    read-only list. Suites whose mock has no `vendor/` files test that list.
  - Save keeps the old version in `.gcode-explorer/history/<path>/` (dot folders
    are hidden from ncSender's file list), last 10, with `index.json`.
  - Snippets are in the plugin settings (`snippets`); ncSender stores those
    whole, so always write through `pluginSettingsSave` (read, merge, PUT).
  - Run from line is on only when the editor text equals what ncSender runs
    (`edMatchesJob`, against `ED.file.jobCopy`); it hands over to the Explorer's start-from-line check.
- Full screen: `applyTabWidth` adds `gex-full` to ncSender's dialog container,
  which hides ncSender's title bar for ours (`.gref-brandbar`, `grefClose`
  presses ncSender's hidden ✕ so `rescue` runs). `rescue` removes the class.
- `build/navigator-panel.html` is the Explorer tab: the parser (`parseGcode`,
  which normalizes every line to mm), map, line analysis, creep, contour and jog,
  plus units (`applyUnits`, `refreshAppSettings`, `safeZCmd`).
- `build/commands-logic.js` is the pro-v2 entry, run by Jint. It handles console
  lookups (`?word`, `??line`, and `??` for the unfiltered Reference) and opens
  dialogs. `index.js` wraps the same logic for v1 / pro-v1.
- `manifest.json`: version, `repository`, `minAppVersion`.

## ncSender facts that matter here
- pro-v2 runs `commands.js` in Jint: one self-contained file, function
  declarations, no imports.
- The dialog is set as `v-html` in ncSender's `PluginDialog.vue`, and its scripts
  re-run on every open.
  - A scoped host rule styles **every** button (accent fill, padding, white
    text), so plugin buttons need `!important` or inline styles.
  - Source: github.com/siganberg/ncSender, `src/NcSender.Client/src/components/PluginDialog.vue`
    and `assets/styles/theme.css` (match these for the look).
- ncSender closes the dialog via ✕, Escape, a backdrop click, or
  `plugin:close-dialog`. Opens keep **one live instance** (`window.__gcodeExplorer`):
  - On close, the root moves into a hidden `#gex-holder` with `moveBefore`, which
    keeps the manual iframe and scroll positions.
  - The next open adopts it unless the build id differs.
  - The backdrop only dismisses on press **and** release outside.
- APIs used:
  - `/api/firmware`: protocol and settings, for controller checks.
  - `/api/settings`: Metric/Imperial and `keyboardBindings`. The shortcut is
    `keyboardBindings['Plugin:com.cncdocs.gcode-reference:open-explorer']`,
    written with PATCH; ncSender broadcasts `settings-changed`. Needs ncSender
    2.0.210+.
  - `/api/gcode-files/current/download`, plus `/api/gcode-job/status` for the
    file name. They're fetched side by side; the name of a big file arrives
    first.
  - `/api/server-state` (WPos, in mm), `/api/send-command`, and
    `/api/gcode-job/analyze-line` and `/start-from-line`.
- Units: the Explorer shows ncSender's Metric/Imperial setting. Files can switch
  G20/G21 midway, so the parser converts per line.
- Portrait (`@media (orientation: portrait)`): the G-code tab stacks the file
  above its definitions, and the Explorer puts the map on top with the control
  boxes in a row beneath.

## Tests
- Build first, then run `node test/run-all.mjs`, or pass a name filter:
  `node test/run-all.mjs e2e-units`.
- `async`, `commands` and `v1` run in plain Node.
- The `e2e-*` suites drive Chromium through Playwright in a stand-in ncSender
  (dialog CSS and a mock API). If Playwright is missing:
  `npm i --no-save playwright && npx playwright install chromium`.
- Screenshots and debug images go to `test/out/` (gitignored).
- Before a test ZIP, run everything. Add a check to the suite that covers what
  you changed.

## Gotchas
- ncSender's jog keys (`keyboard-manager.ts`) listen on the window in the capture
  phase, ahead of the plugin, and skip keys typed into editors. Outside the
  Explorer tab `#gref-root` carries the `monaco-editor` class and keeps the focus
  (`guardSync` in `dialog-core.html`), so those keys stay in the dialog; keys that
  can't move the machine are re-sent to ncSender. Monaco's own styles for that
  class are undone in `#gref-root.monaco-editor`. Test: `e2e-keys`.
- The Explorer's layer list floats over the map's left side; `fit()` keeps the
  drawing clear of it (`legendInset`).
- `test/async.mjs` runs the dialog script in a fake DOM. Any new DOM or window
  API used at load time needs a stub there.
- In Playwright, `Shift+1` types "1". Use `Shift+Digit1`.
- In the Explorer, the Jog & Zero box sits **inside** the scrolling controls
  column; the old "pinned" CSS never applied.
  - In landscape at 1080 px tall, it's partly below the fold.
  - Fixing this was offered and is not done. Portrait lays the boxes out as a
    3-column grid.
- `config.html` is shown in two places:
  - The Tools-menu dialog, where ncSender replaces `__TOOL_MENU_LABEL__`.
  - Settings › Plugins (in an iframe), where the token stays literal and the page
    opens on the Settings tab (`build/config-template.html`).
  - Tests act as the dialog by replacing the token with split/join, because it
    appears more than once.

## Open items
- **Database check, each update:** compare the database with ncSender's source,
  every plugin repo in the registry and grblHAL core. Last done for 2.3.3
  (28 Dec 2026, the weekly run) against ncSender v2.0.271 (`main` at f0525c1),
  the 33 other registry plugins as of that day (inlays and Smart Outlets are
  the new ones), grblHAL build 20261215 (core bf39ad2, `Plugins_spindle`
  0b6b8de), FluidNC `main` at 5ab6bc5 (release still v4.1.1) and the Sienci
  ATCi plugin at 2cc8fa7; the last four are unchanged since 15 Dec.
  - All of them are public, so `git clone --depth 1` works without attaching them.
  - ncSender: `src/NcSender.Server/CommandProcessor/` and
    `src/NcSender.Core/Utils/GcodePatterns.cs` (its own `$` commands),
    `Connection/CncEventBridge.cs` (the `(MSG, …)` markers it reads),
    `Protocols/Grbl` and `Protocols/FluidNc` (what each controller gets), and
    `docs/fluidnc-support.md`. The parameters ncSender works out for Grbl 1.1
    are `Get(int number)` and `SystemValue` in `Protocols/Grbl/GrblTranslator.cs`
    (`#5420`-`#5422` came from there in 2.0.270). `$` strings under `Pendant/`, `Dongle/` and
    `Devices/` (`$OTA`, `$ID`, `$WIRE` …) are the pendant's serial protocol, not
    console commands.
  - Plugins: `commands.js` (`onBeforeCommand`) for `$` commands, M-codes, markers
    and `#<…>` names; the README and `latest_release.md` for what changed.
  - grblHAL: `settings.h` (the `setting_id_t` enum) against `SETTINGS_DB`,
    `settings.c` for names and options, `system.c` (`sys_commands`),
    `ngc_params.c`, and `changelog.md` since the last check. Every named
    parameter in `ngc_params.c` is in the database as of 2.2.0.
  - FluidNC (`bdring/FluidNC`): commands are the `new UserCommand(` /
    `new WebCommand(` lines in `FluidNC/src/ProcessSettings.cpp` and
    `FileCommands.cpp`; parameters are in `Parameters.cpp`. To tell what is in a
    release, fetch the tag and `git grep` it. Left out: the `ESP…` web-page
    commands, WiFi / Ethernet set-up, `$CRASH`, and the JSON and hash variants.
  - Web pages: Sienci's firmware pages (resources.sienci.com) sit behind a
    browser check that scripts can't pass, so they can't be read automatically;
    don't work around it. The ncSender manual now redirects to docs.ncsender.xyz
    and the grblHAL community docs page answered 404 on 18 Nov 2026; read both
    from their git repos (`siganberg/ncSender.manual`, `petervanderwalt/grblhal_docs`).
    The Grbl wiki is a git repo too (`gnea/grbl.wiki.git`).
  - ncSender's comment lines that do something are `GCODE_DB` entries in the
    `plugin` category: `(DONGLE)`, `(DONGLE_WAIT)` and `(PLUGIN)`, matched in
    `explainLine`. What each wireless accessory understands after
    `(DONGLE:<name>:` is the device's own protocol and is not listed. The
    database has no error-code list, so grblHAL's error 93 is a tip on `(MSG)`.
  - Left out on purpose: `$702` (cutter compensation options), `$721` (MPG port)
    and `$474`/`$475` are ids reserved in `settings.h` with no setting behind them
    yet. About 200 older firmware-plugin settings (WiFi, Bluetooth, plasma THC,
    PID, panel, extra axes) have never been in the database; ask Stefan before
    adding them.
- **Weekly check, scheduled:** the task "G-code Explorer weekly check (main
  session)" fires into this repo's long-running cloud session every Monday at
  2:17 pm Pacific, because that session can push. Its prompt says what to do:
  no findings, one line and no alert; findings, a full release candidate on the
  branch (version bump, notes, screenshots, test ZIP, Install from URL link),
  a push notification to Stefan, and no merge until he says it's good.
  - It only works while that session exists. If the session is ever archived or
    replaced, recreate the task from the new one (`create_trigger` with no
    session id binds to the session that calls it).
  - The two older tasks of the same name are switched off: fresh-session runs
    can't be given the repo from here, so they could check but not push.
  - Keep the "Last done" record above current; the next run starts from it.
  - Other sessions release from this repo too (2.2.2 to 2.3.1 came from one on
    21 and 22 Dec 2026, while a 2.3.1 candidate was waiting here). Before
    merging, fetch and check `main` and the latest release again: if the version
    is taken, merge `main` into the branch and take the next number.
- Asked of Francis (siganberg) for the plugin API: right-click actions on
  G-code lines (GitHub Discussion #73 on siganberg/ncSender).
