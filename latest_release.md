## What's Changed in 2.2.2

### ⌨️ Arrow keys no longer move the machine by accident
ncSender's keyboard jogging (arrow keys for X and Y, Page Up / Page Down for Z, unless you changed them) used to work right through this window, so pressing an arrow key to look through the Reference or a G-code file could move the machine.
- **Now the jog keys only work on the Explorer tab**, where the jog buttons are. On Reference, G-code, NC Manual and Settings they do nothing.
- **The Explorer tab says so** at the right of the tab row: "Keyboard jogging on", with the keys that move the machine. If you changed them in ncSender, it shows your keys. On a narrow screen, touch or hover over it to see the keys.
- **Settings › Controls** next to it closes this window and opens the ncSender page where you can see or change the keys.
- Pause and Stop keys (`Shift+!` and `Shift+@` unless you changed them) still work on every tab. The Start Job key, Home and probing are held back like the jog keys.

### 🗺️ More room for the Explorer map
- **The layer list (Rapid, Feed, Job start …) floats over the left side of the map** in one column, like ncSender's own Laser / Machine / Zones switches, instead of taking a row under it. Tap a layer to hide or show it, as before.
- **The map now runs the full height of the tab**, so it ends level with the controls beside it.
- **Fit** keeps the drawing clear of the layer list.
- **Shorter buttons beside the map:** Start from, Safe Z, Rapid to Point and Trace Outline now take one line each, so more of the controls fit without scrolling. Hover over or touch a button to see what it does.

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/07ef55982c916dcbb517062af1d0bb1f80e295f1/.github/release-images/v2.2.2-explorer-landscape.png" width="420" alt="Explorer tab: the keyboard jogging note at the right of the tab row, and the layer list floating over the map">

---

## Also new since v2.2.0 (2.2.1)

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
