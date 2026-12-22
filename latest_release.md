## What's Changed in 2.3.2

### 🔁 RapidChangeATC Air
The new RapidChangeATC Air tool-changer plugin is now covered:
- **`$TLS`** and **`$SLOT<n>`** say they come from RapidChangeATC Air as well; on that plugin the slot numbers count on through every magazine
- **`#<_rca_ok>`**, the flag the plugin sets while it checks its wireless tool sensor, is in the Reference and explained in the G-code Editor wherever it appears

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/d9d15e0994f79f49fc9e4fddcdb1d493fcd851df/.github/release-images/v2.3.2-reference.png" width="720" alt="Reference: the entries that mention RapidChangeATC Air, with $TLS open">

### 🧾 Quicker updates through the plugin registry
- The plugin's code is now laid out in ordinary lines, so ncSender's plugin registry can check each update by itself instead of waiting for a person. The plugin behaves the same.

---

## Also new since v2.2.0 (2.3.1, 2.3.0, 2.2.2, 2.2.1)

### 👀 The G-code Editor opens ready to read, and editing is one tap away (2.3.1)
The preview map, definitions, problems and outline are there as soon as you open the tab. You no longer have to press Edit to see them.

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/a50c13034632cf4f2b5006bbd3c38ff15e45d7cb/.github/release-images/v2.3.1-editor-view.png" width="720" alt="The G-code Editor in View: the editing tools are grey, with the preview map and definitions beside the code">

- **It opens in View**, with the editing tools greyed out, so nothing can change by accident.
- **View and Edit are the same screen.** Nothing moves or changes size when you switch.
- **Start typing, or tap a grey tool, and it asks** whether to turn on editing. Say yes to a tool and it carries on with it.
- **Save stays off until something has changed.** A job that isn't a file in ncSender's list can still be kept with Save as straight away.
- **The Scratch pad** is always ready to type in.

### 🔍 Zoom and move the preview (2.3.1)
- **Zoom** with the scroll wheel, or by pinching and spreading two fingers. It zooms in on the spot you point at.
- **Drag** to move around. A tap still goes to that move's line.
- **Fit** shows the whole job again.
- While you're zoomed in, moving the cursor to a line that's out of sight brings it into view.

### 🧹 A tidier set of buttons (2.3.1)
<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/a50c13034632cf4f2b5006bbd3c38ff15e45d7cb/.github/release-images/v2.3.1-editor-portrait.png" width="360" alt="The G-code Editor on a portrait screen, with the Save menu open at the lower right of the code">

- **One Save button**, at the lower right of the code, next to the note that says whether your changes are saved. Tap it to pick **Save**, **Save as** or **Commit to job**; each says what it does. `Ctrl+S` goes straight to Save.
- **Two rows at the top instead of three:** which file is open and View / Edit, then the tools.
- **Comment** is in the **Tools** menu (or press `Ctrl+/`), and **Reload** is the round arrow beside the file name.
- **Go to**, at the lower left, jumps to a line, or selects a range such as `120-135`. `Ctrl+G` takes you there.

### 🔧 Fixes (2.3.1)
- **Files another plugin changed on loading:** the Explorer and the editor now agree on which line is which, even though the numbers differ.
- **Run from line** now checks what ncSender really loaded after a Save or Commit, and stays off if another plugin changed it.

### ✏️ The G-code tab is now the G-code Editor (2.3.0)
Open ncSender's loaded file and change it right here, then save it or send it straight to the job. It still explains every line as you go.

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/bc3a75eef69a1098d4ac24a82e8d3504e168e49f/.github/release-images/v2.3.0-editor.png" width="720" alt="The G-code Editor: three lines selected and explained, with the preview map">

- **View and Edit.** The tab opens in **View**, where you tap a line to have it explained and nothing can change by accident. Tap **Edit** to start editing.
- **You edit your own file.** If another plugin (a tool changer, for example) changed the file when ncSender loaded it, the editor opens your original, not that changed copy, so those changes don't end up saved into your file.
- **Definitions follow the cursor**, or explain the lines you select.
- **Problems are checked as you type**:
  - a `G4` wait that's really in seconds, with a one-tap fix
  - a rapid move below where the tool has already cut
  - a cutting move with no feed, or an arc with no centre
  - codes your controller can't run
  - a missing `M30` or `G20`/`G21`
- **Changes** lists what you've edited since you opened the file, with **Revert** on each change.
- **Find and replace**, with match case, whole word (so `F6` doesn't match `F60`), pattern, and in the selected lines only. One Undo takes back a whole Replace all.
- **G and M code suggestions** as you type, plus **Ctrl+/** to comment out lines, **Ctrl+D** to duplicate and **Alt+↑/↓** to move lines.
- **Keys:** big G-code keys for the touch screen, with a wide Space bar.
- **Three ways to keep your work:**
  - **Save** shows what changed first, keeps the old version in History, then loads the file in ncSender. It keeps your file's line endings.
  - **Save as** saves to a new file in a folder you pick from ncSender's file list, and asks before replacing a file that's already there.
  - **Commit to job** runs your edited text in ncSender without changing any file. Handy to try a change before you save it.
- **Locked while a job runs** or is paused: you can still read and search.
- **Paste code is now the Scratch pad.** Type or paste any G-code to have it explained or edited, then keep it with Save as or run it with Commit to job.
- Typing in the editor never moves the machine: ncSender's jog keys stay out of it.

### 🧰 Tools for changing many lines at once (2.3.0)
On the selected lines, or the whole file. Each tool lists every line it will change, with the changed part marked, before you apply it. Tap one to see it in the file. One Undo takes it all back.

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/bc3a75eef69a1098d4ac24a82e8d3504e168e49f/.github/release-images/v2.3.0-tools.png" width="720" alt="Scale feed rates, listing every line it will change">

- **Scale feed rates** by a percentage
- **Set spindle speed**
- **Shift cut depths**, deeper or shallower. Only cutting moves below Z0 change; rapids and safe heights don't.
- **Round decimals**
- **Convert inches to mm**, only on the lines that are in inches
- **Tidy up:** remove comments (the ones that do something, such as `(MSG, …)`, stay), line numbers or blank lines

### ➕ Insert, Outline, Preview, Run from line, History (2.3.0)
<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/bc3a75eef69a1098d4ac24a82e8d3504e168e49f/.github/release-images/v2.3.0-editor-portrait.png" width="360" alt="The G-code Editor on a portrait screen, with the preview map and definitions">

- **Insert** ready-made blocks below the cursor, in the file's units: a pause with a message, lift to ncSender's safe height, a wait for the spindle, a tool-change block, a touch-plate probe, a note for the operator. **Your own snippets** go at the bottom of the menu: select lines and add them. They're kept on ncSender, so every screen sees them.
- **Outline** lists the operations (headings such as `(2D Contour1)`) and tool changes. Tap one to go there, jump to the next or previous tool change, or fold the file by operation.
- **Preview:** a small map of the moves, with the cursor's lines and where the tool is then. Tap a move to go to its line. Hide it when you want the room; the choice is remembered.
- **Travel check** under the preview: the job's size and depth, and whether it fits the machine's travel (`$130`–`$132`) from the current work zero. If it doesn't, it says which axis and by how much.
- **Run from line** starts the job at the cursor line. The Explorer shows how it will resume, and nothing moves until you confirm there. It's on only when the editor holds exactly what ncSender runs, so the line numbers match.
- **History:** each Save keeps the version it replaces (the last 10), out of ncSender's file list. **Compare** shows what changed since; **Restore** puts it back in the editor for you to save.

### 🖥️ Full screen, with its own title bar (2.3.0)
- **The plugin fills the screen on every tab**, so switching tabs never resizes the window.
- **A new title bar**, as in Rotary CAM: the plugin's icon, its version, a link to the manual, and **Close**. Close keeps your place on every tab, and any edits, for next time.
- **A refreshed icon.**


### ⌨️ Arrow keys no longer move the machine by accident (2.2.2)
ncSender's keyboard jogging (arrow keys for X and Y, Page Up / Page Down for Z, unless you changed them) used to work right through this window, so pressing an arrow key to look through the Reference or a G-code file could move the machine.
- **Now the jog keys only work on the Explorer tab**, where the jog buttons are. On Reference, G-code, NC Manual and Settings they do nothing.
- **The Explorer tab says so** at the right of the tab row: "Keyboard jogging on", with the keys that move the machine. If you changed them in ncSender, it shows your keys. On a narrow screen, touch or hover over it to see the keys.
- **Settings › Controls** next to it closes this window and opens the ncSender page where you can see or change the keys.
- Pause and Stop keys (`Shift+!` and `Shift+@` unless you changed them) still work on every tab. The Start Job key, Home and probing are held back like the jog keys.

### 🗺️ More room for the Explorer map (2.2.2)
- **The layer list (Rapid, Feed, Job start …) floats over the left side of the map** in one column, like ncSender's own Laser / Machine / Zones switches, instead of taking a row under it. Tap a layer to hide or show it, as before.
- **The map now runs the full height of the tab**, so it ends level with the controls beside it.
- **Fit** keeps the drawing clear of the layer list.
- **Shorter buttons beside the map:** Start from, Safe Z, Rapid to Point and Trace Outline now take one line each, so more of the controls fit without scrolling. Hover over or touch a button to see what it does.

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/07ef55982c916dcbb517062af1d0bb1f80e295f1/.github/release-images/v2.2.2-explorer-landscape.png" width="420" alt="Explorer tab: the keyboard jogging note at the right of the tab row, and the layer list floating over the map">

The reference has caught up with ncSender 2.0.265, the 31 plugins now in the registry and grblHAL build 20261215.

### 📡 Wireless accessories and plugin outputs (2.2.1)
Three kinds of line that ncSender writes into macros and jobs are now in the Reference, and the G-code tab explains them instead of calling them plain comments:
- **`(DONGLE:…)`**: a message to a wireless accessory, such as the dust boot or the Wireless I/O box
- **`(DONGLE_WAIT:…)`**, with `(DONGLE_ELSE)` and `(DONGLE_END)`: wait until the accessory reports back, for example that the dust boot has reached its position
- **`(PLUGIN:…:out …)`**: switch an output a plugin provides, such as a Wi-Fi relay for the dust collector (ncSender 2.0.246 or later)

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/3101e32f9bbc7b3c97639da2e27262565ab81d1e/.github/release-images/v2.2.1-gcode.png" width="420" alt="G-code tab: a plugin output line, a dust boot message and a wait, each explained">

### ⚙️ grblHAL: what changed (2.2.1)
- **`G73` / `G83`**: no more 0.25 s pause at the bottom of every peck (build 20261123)
- **`(MSG, …)` and other comments**: a badly formed comment now stops the line with error 93 (build 20261129)
- **`$770` / `$771` laser offset**: the shift now happens on any switch between a laser and a non-laser spindle, and not between two laser-capable outputs (build 20261202)
- **`$9` / `$709` PWM options**: all four options are listed with their values, including "Disable laser mode capability", which now also decides whether the laser offset applies

### 🧰 Other updates (2.2.1)
- **`$13` Report in inches**: with grblHAL, ncSender 2.0.253 and later converts inch reports itself, so its readouts stay right with `$13=1`. It does not do this for FluidNC
- **`M960` / `$683`**: Sienci's ATCi plugin now also runs on the SLB-Lite, where the rack sensor is on a different input

### 🔧 Fixes (2.2.1)
- **`$772` Laser offset options** now says what its two options are: Keep new position (0) and Update G92 on spindle change (1)
