## What's Changed in 2.3.3

The reference has caught up with ncSender 2.0.271 and the 33 other plugins now in the registry.

### 📍 Current position by number: `#5420`, `#5421`, `#5422`
- **New entry** for the parameters that hold where the machine is right now in X, Y and Z (`#5423` on for the other axes). They are the same numbers as `#<_x>`, `#<_y>` and `#<_z>`, and handy for remembering a spot before a probe move and coming back to it
- **Grbl 1.1:** ncSender 2.0.270 and later works these out itself, so macros that use them now run there too. The entry says what to expect: X, Y and Z only, and it waits for the machine to stop first
- **`#<_x>`, `#<_y>`, `#<_z>`** still don't exist on Grbl 1.1; that entry now points you to the numbered ones
- The G-code Editor explains them wherever they appear in a line

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/7348c20037fd19732d0b986e89274b16190f0597/.github/release-images/v2.3.3-reference.png" width="720" alt="Reference: the new #5420 entry, with what Grbl 1.1 gets from ncSender">

### 🔌 Smart Outlets
- **`(PLUGIN:…:out …)`** now names the new Smart Outlets plugin (Shelly, Tasmota, Meross and Home Assistant plugs) among the plugins whose outputs you can switch from a macro or a program

---

## Also new since v2.2.2 (2.3.2, 2.3.1, 2.3.0)

### 🔁 RapidChangeATC Air (2.3.2)
The new RapidChangeATC Air tool-changer plugin is now covered:
- **`$TLS`** and **`$SLOT<n>`** say they come from RapidChangeATC Air as well; on that plugin the slot numbers count on through every magazine
- **`#<_rca_ok>`**, the flag the plugin sets while it checks its wireless tool sensor, is in the Reference and explained in the G-code Editor wherever it appears

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/d9d15e0994f79f49fc9e4fddcdb1d493fcd851df/.github/release-images/v2.3.2-reference.png" width="720" alt="Reference: the entries that mention RapidChangeATC Air, with $TLS open">

### 🧾 Quicker updates through the plugin registry (2.3.2)
- The plugin's code is now laid out in ordinary lines, so ncSender's plugin registry can check each update by itself instead of waiting for a person. The plugin behaves the same.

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
