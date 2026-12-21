# Plan: the G-code Editor tab

The clickable mockup is `mockups/editor-tab.html`. This plan turns it into the
real tab across two releases. Facts below were checked in ncSender's source
(`siganberg/ncSender` main, Dec 2026) and the plugin registry's rules.

## What changes for the user
- The **G-code** tab becomes **G-code Editor**. It opens in **View** mode, which
  works like today's tab: tap a line to explain it, Shift+tap for a range, and
  nothing can change by accident. **Edit** switches editing on.
- **Paste code** becomes **Scratch pad**: type or paste G-code to have it
  explained, and keep it with **Save as**.
- The whole plugin can go **full screen**, which helps the Explorer map too.

## Key decisions

### 1. The editor component: CodeMirror 5, shipped unchanged
- `codemirror@5.65.21` from npm. It is one browser-ready file (`lib/codemirror.js`,
  402 KB, readable) plus small add-ons, each a separate file. Version 6 has no
  single-file build, so it would have to be bundled by us.
- Why it matters: the registry bot approves a library without reading it only
  when the file is **identical to its npm release**. Code we bundle ourselves
  waits for a person.
- The add-ons we need: `search/searchcursor`, `search/matchesonscrollbar`,
  `scroll/annotatescrollbar`, `selection/active-line`, `hint/show-hint`,
  `lint/lint`, `fold/foldcode`, `fold/foldgutter`, `mode/simple`, `comment/comment`
  (about 85 KB in all), plus `lib/codemirror.css`.
- They go in `vendor/codemirror/` with the licence (MIT). The dialog fetches
  them from `/api/plugins/<id>/icon?v=<version>&file=vendor/...` and adds
  them as `<script>` text. Your QuickLaser plugin already does exactly this,
  and the bot approved it.
- Loaded only when the G-code Editor tab first opens, so other tabs open as
  fast as now.
- CodeMirror draws only the lines on screen, so a 100,000-line Fusion file
  stays smooth. It also brings rectangular (column) selection with Alt+drag,
  and folding.
- It types through a hidden text box, so ncSender's jog keys stay out while
  you type (ncSender ignores keys typed into a text box), on top of 2.2.2's
  key guard.

### 2. Edit the file as it is on disk, not the copy ncSender runs
- When ncSender loads a file it lets other plugins rewrite it
  (`onGcodeProgramLoad`, e.g. ATC plugins) and caches the result. That cached
  copy is what `/api/gcode-files/current/download` returns, and what today's
  G-code tab shows.
- Saving that copy over the file would bake those plugins' changes in, and
  they would run again on the next load. So the editor opens the original with
  `GET /api/gcode-files/file?path=<sourceFile>` (`sourceFile` comes from
  `/api/gcode-job/status`).
- View mode keeps showing the copy ncSender runs, so line numbers match the
  Explorer, Run from line and the job's progress. If the two differ, the tab
  says so in one line ("Another plugin changed this file when it loaded; Edit
  opens your original").

### 3. Save, Save as, Commit to job (all existing ncSender endpoints)
| Button | Calls | Result |
|---|---|---|
| Save | `POST /api/gcode-files/file/save {path, content}` then `/api/gcode-files/load {path}` | file replaced and reloaded as the job |
| Save as | the same, with the new path. The folder list comes from `GET /api/gcode-files` | new file, loaded as the job |
| Commit to job | `POST /api/gcode-files/load-temp {content, filename, sourceFile}` | ncSender runs the edited copy and marks it as edited; the file is untouched |

- Every Save shows the changes and any problems still in the file before it
  writes.
- Locked while a job runs or is paused (`/api/gcode-job/status`); reading and
  searching still work.
- If the file changed on ncSender since it was opened (another upload), Save
  warns before writing over it.

### 4. History without anything new in ncSender
- ncSender's file list hides folders whose names start with a dot, and its
  save endpoint accepts them. So each Save first copies the old version to
  `.gcode-explorer/history/<file>/<date-time>.nc` and updates an `index.json`
  there. The last 10 are kept.
- History shows them with Compare and Restore. Nothing appears in ncSender's
  file list.

### 5. Full screen
- The plugin sets its own size today (92vw, at most 960 px wide, 75vh tall),
  and ncSender stops its dialogs at 85vh. A rule in the plugin's own CSS
  (`.plugin-dialog-container:has(#gref-root)` with `max-height: none !important`)
  lets it fill the screen.
- A button in the header switches between the two sizes. The choice is kept in
  the plugin's settings, so the kiosk remembers it.

### 6. Reuse, not rewrite
- Explanations, mode badges and the Definitions cards: the existing
  `explainLine`, `modalAt`/`modalBadges` and `renderExplainOutput`, fed by
  the editor's cursor.
- Colours: a CodeMirror "simple mode" with the same word colours as now.
- Preview: the Explorer's `parseGcode` (already handles inches/mm per line,
  arcs and work offsets), drawn small.
- Run from line: the Explorer's existing `analyze-line` / `start-from-line`
  calls.
- Problems: checks run in pieces while the editor is idle, so a big file never
  freezes typing. Changes are tracked from the editor's own change events
  rather than by comparing whole files.

## Release 2.3.0: the G-code Editor
1. Tab renamed and merged; View mode matches today's G-code tab (all of its
   tests keep passing); Scratch pad replaces Paste code.
2. CodeMirror loaded from `vendor/`; G-code colours; line numbers; marks for
   edited lines.
3. Edit mode: undo/redo, find and replace (match case, whole word, pattern, in
   selection), comment lines (Ctrl+/), duplicate and move lines, column
   selection, code suggestions as you type.
4. Save (with change review), Save as (folder list), Commit to job, lock during
   a job, warning if the file changed meanwhile.
5. Problems tab with the first checks: P in seconds for G4, rapid below zero,
   cutting with no feed, two move types on a line, G41/G42, no M30, no units.
   Quick fixes where there's an obvious one.
6. Changes tab with Revert per change.
7. Touch keys (wide space bar), full-screen toggle, portrait and landscape
   layouts.

## Release 2.4.0: tools that change many lines
1. Tools menu: scale feeds, set spindle speed, deeper/shallower cuts, round
   decimals, inches to mm, remove comments / line numbers / blank lines. Each
   shows how many lines change before you apply it.
2. Insert menu with ready-made blocks, plus your own snippets (kept in the
   Settings tab).
3. Outline, next/previous tool change and operation, and folding by operation.
4. Preview (can be hidden), Run from line, travel check against `$130`-`$132`
   and the work zero, History.

## Tests (each release)
- New `test/e2e-editor.cjs` in the stand-in ncSender:
  - add mock `file`, `file/save`, `load`, `load-temp` endpoints to the mock API
    and check exactly what each button sends;
  - check that typing never sends a jog;
  - check that a file another plugin changed on load is saved from the original;
  - check a 100,000-line file opens, scrolls, and finds a word in under
    a set time.
- `test/async.mjs`: stubs for anything new the dialog touches at load time.
- Today's G-code tab tests, unchanged, running against View mode.
- Screenshots at 1080×1920 portrait and in landscape for the release notes.

## Open questions
- Keep the mockup in the repo after 2.4.0, or delete it then?
- Should the editor open full screen by default on the kiosk?
