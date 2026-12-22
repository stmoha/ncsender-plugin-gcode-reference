# G-code Explorer

*(formerly "G-code & grblHAL Reference" — same plugin id, updates continue seamlessly)* — ncSender Plugin

Inline G-code, M-code and `$`-setting documentation for grblHAL, classic Grbl 1.1 and FluidNC inside [ncSender](https://github.com/siganberg/ncSender), inspired by OctoPrint's Marlin G-code Documentation plugin. Look commands up straight from the Console, get any line of G-code explained word by word, edit the loaded file with checks as you type (the **G-code Editor** tab), see the toolpath on a map and jog to it (the **Explorer** tab), cross-check every setting against your actual controller, and browse the official ncSender manual — all without leaving the sender.

> Written for the grblHAL dialect, with first-class coverage of the Sienci SLB / SLB-EXT (including Main_grblHAL firmware 20260525 numbering and legacy 5.0.x notes). Every entry also says how it fares on classic Grbl 1.1 and FluidNC — see *Controller applicability* below.

## Features

**Terminal shortcuts** (nothing is ever sent to the controller — the plugin intercepts and neutralizes the input):

| You type in the Console | You get |
| --- | --- |
| `?G38.2`, `?$110`, `?dwell`, `?tool change` | Documentation lookup, top hit auto-expanded |
| `??G1 X10 Y5 F500` | The line explained word by word, parameters annotated in context |
| `??` | The full reference, unfiltered |

A bare `?` (grblHAL's real-time status query) is never intercepted, and job/macro-sourced lines are never touched.

**Reference browser** — 450+ entries with search, a category column (with match counts) like ncSender's Settings, syntax, parameter tables, examples and tips. Covers the grblHAL core dialect (motion, coordinate systems, probing, canned cycles, G65 built-in macros), common plugin M-codes, ncSender's own codes (macros, the `NCSENDER_PAUSE` dialog, `$PARK`, `$SAFEZ`, the tool-change and prompt markers), ncSender plugin commands (`$TLS`, `$SLOT<n>`, `$PROBE`, `$MEASURE_TLO`, `$ADB_…`, Dust Docker), `#` parameters (grblHAL's own, such as `#5063` and `#<_homed_state>`, and the ones tool-changer plugins set), grblHAL and FluidNC `$` system commands, and **259 numbered settings through $772** with SLB-EXT factory defaults.

<img src=".github/readme-images/reference.png" width="860" alt="The Reference tab: a search for probe, with G38.2 open and the categories on the left">

**Live controller cross-check** — the plugin reads `/api/firmware` to learn which controller is connected (grblHAL, Grbl 1.1 or FluidNC) and its settings list. It flags settings that don't exist on *your* firmware build, shows the live value of the ones that do, and marks G/M/`$` codes your controller can't run, with the reason. Each entry's **Controllers** row shows all three at a glance.

**Explorer tab** — an interactive 2D map of the loaded toolpath. Snap to G-code lines graphically and jog the machine to them with safe-Z handling, trace a rubber-band outline of the cut area, and unwrap 4th-axis jobs to see rotary toolpaths flat. Everything it shows and sends follows ncSender's Metric/Imperial setting, whatever units the file uses. Open **Tools → G-code Explorer** and pick the Explorer tab.

<img src=".github/readme-images/explorer.png" width="860" alt="The Explorer tab: the toolpath map, a selected line and the Jog &amp; Zero box">

**G-code Editor tab** — the loaded file, or a scratch pad, explained line by line and editable. It opens in **View**, where nothing can change by accident: tap a line and every word gets a breakdown (`$J=` jog bodies, `$110=5000` setting writes, FluidNC `$Long/Names`, `G10 L2`/`L20`, parameter assignments, `(MSG, …)` / `NCSENDER_PAUSE` comments), with the modes it runs under and what it inherits from earlier lines. The file is the one stored on ncSender, not the copy other plugins changed on load. View and **Edit** are the same screen, so nothing moves when you switch; trying to change something in View asks whether to turn editing on. Definitions follow the cursor, problems are checked as you type (G4 seconds, rapids into uncut material, no feed, arcs without a centre, codes your controller can't run), find and replace, code suggestions, touch keys, Tools that change many lines at once (feeds, spindle speed, cut depths, rounding, inches to mm, tidying), Insert with your own snippets, an Outline of operations and tool changes with folding, a preview map (scroll or pinch to zoom, drag to move) with a travel check against `$130`–`$132`, Run from line, and History of earlier saves. One **Save** button at the lower right offers **Save**, **Save as** and **Commit to job** (run it without changing the file), and waits until something has changed; editing locks while a job runs. The editor is [CodeMirror 5](https://codemirror.net/5/) (MIT), shipped unchanged in `vendor/codemirror/`.

<img src=".github/readme-images/editor-landscape.png" width="860" alt="The G-code Editor: three lines selected and explained, with the preview map">

<img src=".github/readme-images/editor-tools.png" width="860" alt="Scale feed rates, listing every line it will change">

<img src=".github/readme-images/editor-portrait.png" width="380" alt="The G-code Editor on a portrait screen: the file, the preview map and the line's definitions">

**Manual tab** — the [official ncSender manual](https://siganberg.github.io/ncSender.manual/) embedded right in the dialog, with Back, Forward and Home buttons.

**Picks up where you left off** — close the dialog and open it again (Tools menu or a Console lookup) and every tab is as you left it: search, scroll positions, the scratch pad, unsaved edits, the Explorer map and selection, the manual page.

**Settings tab** — terminal-lookup options, the keyboard shortcut that opens G-code Explorer (shared with ncSender's Settings → Controls), plus full source attribution and controller-applicability notes.

**Full screen** — the plugin fills the screen on every tab, with its own title bar (icon, version, Manual link, Close).

**Portrait screens** — on a portrait display such as ncSender's 1080×1920 kiosk, the G-code Editor stacks the file above its definitions and the Explorer puts the map on top with its controls in a row beneath; landscape keeps the side-by-side layout.

## Installation

**From the ncSender plugin registry**: in ncSender go to **Settings → Plugins → Install Plugin** and pick *G-code Explorer*. Installed copies update themselves from this repo's releases.

**From a release ZIP**: download the latest `com.cncdocs.gcode-reference_vX.Y.Z.zip` from the
[releases page](https://github.com/stmoha/ncsender-plugin-gcode-reference/releases),
then in ncSender: **Settings → Plugins → Install Plugin** → upload the ZIP.

## Controller applicability

- **Sienci SLB / SLB-EXT (grblHAL)** — fully covered; defaults labeled, Sienci-specific settings included (button macros, LEDs, spindle slots, ATCi keepout `$683`–`$687`), Main_grblHAL renumbering noted (e.g. laser XY offset $741/$742 → $770/$771, laser signal invert $743 → $716).
- **Other grblHAL boards** — core G/M-codes and settings apply; Sienci-specific entries are simply flagged "not on this controller" by the live check.
- **Classic Grbl 1.1** — ncSender translates for it (expressions, parameters and o-word IF/ELSE worked out by ncSender, `M6` turned into a "load tool" pause) and stops what Grbl can't run (`M62`–`M68`, `G43 H`, `G59.1`–`G59.3`, `G65`, override control, loops). The entries say which codes run, which ncSender handles, and how `$4`, `$5`, `$10`, `$21`, `$22` and `$32` differ.
- **FluidNC** — runs most grblHAL G-code as written (expressions, o-word flow control, `M62`–`M68` with pins in config.yaml, `M70`–`M73`); no canned cycles, tool table or `G65`. Its numbered settings are read-only copies of `config.yaml`, so their entries name the key to change. FluidNC's own `$` commands are included.

## Documentation sources

Compiled from the [Sienci Labs SLB firmware documentation](https://resources.sienci.com/view/slb-firmware-flashing/), the [grblHAL core source](https://github.com/grblHAL/core) (canonical setting registry), the [grblHAL community docs](https://petervanderwalt.github.io/grblhal_docs/), the [Grbl 1.1 wiki](https://github.com/gnea/grbl/wiki), the [FluidNC source](https://github.com/bdring/FluidNC), the [Sienci ATCi plugin](https://github.com/Sienci-Labs/sienci-atci-plugin), ncSender's Grbl/FluidNC support, and the ncSender plugin repositories for plugin commands. Descriptions are written in our own words. Concept inspired by the [OctoPrint Marlin G-code Documentation plugin](https://plugins.octoprint.org/plugins/marlingcodedocumentation/).

## Development

`commands.js` (the pro-v2 embedded-engine logic) and `config.html` are **generated** — edit the sources and rebuild:

- `gcode-database.js` — the documentation database (entry `params` drive the line explainer, `keywords` drive search; `CONTROLLER_SUPPORT` and `SETTING_NOTES` hold the Grbl 1.1 / FluidNC differences)
- `build/dialog-core.html` — the shared UI (all tabs)
- `build/navigator-panel.html` — the Explorer tab (2D toolpath map)
- `build/editor.js` — the G-code Editor (CodeMirror 5 in `vendor/codemirror/`, unchanged from npm)
- `build/commands-logic.js` — terminal interception logic
- `build/config-template.html` — thin wrapper choosing the default tab per context

```bash
node build/build.mjs             # regenerate commands.js and config.html
node test/run-all.mjs            # every test (the e2e-* suites need Playwright with Chromium)
.scripts/package.sh v2.1.5-test1 # dist/com.cncdocs.gcode-reference_v2.1.5-test1.zip, as the release packs it
node test/shots.cjs              # screenshots (portrait 1080x1920, or --landscape) into test/out/
```

`index.js` adapts the same `commands.js` logic to the Node-based ncSender platforms (v1/pro-v1). The browser tests run the plugin in a stand-in ncSender (ncSender's dialog CSS and a mock API); the options for `test/shots.cjs` are listed at the top of that file. `node test/readme-shots.cjs` redraws the README's screenshots in `.github/readme-images/` at 1920×1080 and 1080×1920. Working on this repo with Claude Code: [CLAUDE.md](CLAUDE.md).

### Releasing

A push to `main` with a new `version` in `manifest.json` makes the GitHub Actions pipeline run the tests, rebuild the generated files and publish the release `vX.Y.Z` with `<plugin-id>_<tag>.zip` and `latest_release.md` as the notes. Publishing a release or pushing a `vX.Y.Z` tag by hand still works: the pipeline then attaches the ZIP to it. See [RELEASING.md](RELEASING.md) for the full checklist. `./.scripts/release.sh` does the bump-commit-tag-push in one go from a terminal.

## Credits

Built by Stefan with [Claude](https://claude.ai) (Anthropic). Plugin structure, CI pipeline and packaging patterned on [siganberg's official ncSender plugins](https://github.com/siganberg/ncsender-plugin-autodustboot). Thanks to Francis (siganberg) for ncSender and the plugin API.

## License

MIT — see [LICENSE](LICENSE). Documentation sources retain their own licenses.
