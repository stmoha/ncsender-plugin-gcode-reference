## What's Changed in 2.2.1

The reference has caught up with ncSender 2.0.265, the 31 plugins now in the registry and grblHAL build 20261215.

### 📡 Wireless accessories and plugin outputs
Three kinds of line that ncSender writes into macros and jobs are now in the Reference, and the G-code tab explains them instead of calling them plain comments:
- **`(DONGLE:…)`**: a message to a wireless accessory, such as the dust boot or the Wireless I/O box
- **`(DONGLE_WAIT:…)`**, with `(DONGLE_ELSE)` and `(DONGLE_END)`: wait until the accessory reports back, for example that the dust boot has reached its position
- **`(PLUGIN:…:out …)`**: switch an output a plugin provides, such as a Wi-Fi relay for the dust collector (ncSender 2.0.246 or later)

<img src="https://raw.githubusercontent.com/stmoha/ncsender-plugin-gcode-reference/3101e32f9bbc7b3c97639da2e27262565ab81d1e/.github/release-images/v2.2.1-gcode.png" width="420" alt="G-code tab: a plugin output line, a dust boot message and a wait, each explained">

### ⚙️ grblHAL: what changed
- **`G73` / `G83`**: no more 0.25 s pause at the bottom of every peck (build 20261123)
- **`(MSG, …)` and other comments**: a badly formed comment now stops the line with error 93 (build 20261129)
- **`$770` / `$771` laser offset**: the shift now happens on any switch between a laser and a non-laser spindle, and not between two laser-capable outputs (build 20261202)
- **`$9` / `$709` PWM options**: all four options are listed with their values, including "Disable laser mode capability", which now also decides whether the laser offset applies

### 🧰 Other updates
- **`$13` Report in inches**: with grblHAL, ncSender 2.0.253 and later converts inch reports itself, so its readouts stay right with `$13=1`. It does not do this for FluidNC
- **`M960` / `$683`**: Sienci's ATCi plugin now also runs on the SLB-Lite, where the rack sensor is on a different input

### 🔧 Fixes
- **`$772` Laser offset options** now says what its two options are: Keep new position (0) and Update G92 on spindle change (1)
