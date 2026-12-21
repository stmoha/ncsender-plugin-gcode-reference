/**
 * G-code Explorer - ncSender plugin (commands file)
 * ------------------------------------------------------------------
 * GENERATED FILE - edit gcode-database.js / build/*.js|html and re-run
 * `node build/build.mjs`. Runs inside ncSender's embedded Jint engine:
 * one self-contained file, function declarations, no imports.
 * ------------------------------------------------------------------
 */

/* ---------- documentation database (generated) ---------- */
var GCODE_DB = [
 {
  "code": "G0",
  "aliases": [
   "G00"
  ],
  "name": "Rapid Positioning",
  "category": "motion",
  "modal": "Motion Mode",
  "desc": "Moves at the machine's maximum travel rate to the target position. Non-cutting move used to reposition quickly between operations. The F word is ignored; speed comes from $110-$115 max rates.",
  "syntax": "G0 <axes>",
  "params": {
   "X": "Target X coordinate",
   "Y": "Target Y coordinate",
   "Z": "Target Z coordinate",
   "A": "Target A (rotary) coordinate",
   "B": "Target B coordinate",
   "C": "Target C coordinate"
  },
  "example": "G90 G0 X100 Y50",
  "tips": "Retract Z to a safe height before rapid XY moves. Modal: stays active until another motion command (G1/G2/G3...) is issued.",
  "keywords": [
   "rapid",
   "move",
   "travel",
   "position",
   "fast",
   "jog"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G1",
  "aliases": [
   "G01"
  ],
  "name": "Linear Interpolation (Feed Move)",
  "category": "motion",
  "modal": "Motion Mode",
  "desc": "Straight-line move at the programmed feed rate. The primary command for cutting and engraving. All specified axes move in a coordinated straight line.",
  "syntax": "G1 <axes> F<feed>",
  "params": {
   "X": "Target X coordinate",
   "Y": "Target Y coordinate",
   "Z": "Target Z coordinate",
   "A": "Target A coordinate",
   "B": "Target B coordinate",
   "C": "Target C coordinate",
   "F": "Feed rate (units/min in G94)"
  },
  "example": "G1 X200 F500",
  "tips": "F is modal — once set it applies to all following feed moves. A feed rate must be active or the move errors out.",
  "keywords": [
   "linear",
   "cut",
   "feed",
   "straight",
   "line",
   "mill",
   "engrave"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G2",
  "aliases": [
   "G02"
  ],
  "name": "Arc — Clockwise",
  "category": "motion",
  "modal": "Motion Mode",
  "desc": "Clockwise circular arc at the current feed rate on the active plane (G17/G18/G19). Adding the off-plane axis produces helical motion. Defined by center offsets (I/J/K) or radius (R).",
  "syntax": "G2 X- Y- (I- J- | R-) F-",
  "params": {
   "X": "Arc end X",
   "Y": "Arc end Y",
   "Z": "Arc end Z (helical if off-plane)",
   "I": "X offset from start point to arc center",
   "J": "Y offset from start point to arc center",
   "K": "Z offset from start point to arc center",
   "R": "Arc radius (alternative to IJK)",
   "P": "Number of full circles",
   "F": "Feed rate"
  },
  "example": "G17 G2 X10 Y10 I10 J0 F200",
  "tips": "IJK center-offset form is preferred — it is unambiguous. In R form, positive R gives the shorter (<180°) arc, negative R the longer one.",
  "keywords": [
   "arc",
   "circle",
   "clockwise",
   "cw",
   "helix",
   "helical",
   "radius",
   "curve"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G3",
  "aliases": [
   "G03"
  ],
  "name": "Arc — Counter-Clockwise",
  "category": "motion",
  "modal": "Motion Mode",
  "desc": "Counter-clockwise circular arc at the current feed rate on the active plane. Otherwise identical to G2, including IJK/R forms and helical motion.",
  "syntax": "G3 X- Y- (I- J- | R-) F-",
  "params": {
   "X": "Arc end X",
   "Y": "Arc end Y",
   "Z": "Arc end Z (helical if off-plane)",
   "I": "X offset to arc center",
   "J": "Y offset to arc center",
   "K": "Z offset to arc center",
   "R": "Arc radius (alternative to IJK)",
   "P": "Number of full circles",
   "F": "Feed rate"
  },
  "example": "G3 X20 Y0 R10 F200",
  "tips": "Direction is judged looking at the active plane from the positive side of its normal axis (for G17, looking down at XY).",
  "keywords": [
   "arc",
   "circle",
   "counterclockwise",
   "ccw",
   "helix",
   "curve"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G4",
  "aliases": [
   "G04"
  ],
  "name": "Dwell (Pause)",
  "category": "motion",
  "modal": null,
  "desc": "Pauses motion for a set time. Spindle, coolant and other outputs keep their current state. Useful for letting a spindle spin up or clearing chips at hole bottom.",
  "syntax": "G4 P<seconds>",
  "params": {
   "P": "Dwell time in seconds (decimals allowed)"
  },
  "example": "M3 S18000\nG4 P2  ; wait 2s for spindle spin-up",
  "tips": "Non-modal — only affects its own block. Any queued motion completes before the pause begins.",
  "keywords": [
   "dwell",
   "pause",
   "wait",
   "delay",
   "sleep",
   "timer"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G5",
  "aliases": [
   "G5.1"
  ],
  "name": "Spline Interpolation",
  "category": "motion",
  "modal": "Motion Mode",
  "desc": "Moves along a quadratic (G5) or cubic (G5.1) spline defined by control points, producing smoother free-form curves than arcs. Nearly always generated by CAM rather than written by hand.",
  "syntax": "G5 X- Y- I- J- P- | G5.1 X- Y- I- J- K- L-",
  "params": {
   "X": "Spline end X",
   "Y": "Spline end Y",
   "Z": "Spline end Z",
   "I": "Control point offset",
   "J": "Control point offset",
   "K": "Control point (cubic)",
   "L": "Control point (cubic)",
   "P": "Second control point (G5)",
   "F": "Feed rate"
  },
  "example": "G5 X20 Y10 I10 J15 F100",
  "tips": "Elliptical arcs cannot be produced by combining splines with G51 scaling.",
  "keywords": [
   "spline",
   "curve",
   "bezier",
   "smooth",
   "nurbs"
  ],
  "support": {
   "grbl": [
    "no",
    "No spline moves - CAM has to output lines and arcs."
   ],
   "fluidnc": [
    "no",
    "No spline moves - CAM has to output lines and arcs."
   ]
  }
 },
 {
  "code": "G7",
  "aliases": [],
  "name": "Lathe Diameter Mode",
  "category": "modes",
  "modal": "Lathe Mode",
  "desc": "Lathe only ($32=2): X-axis values are interpreted as workpiece diameters. G1 X50 moves the tool to produce a 50-unit diameter.",
  "syntax": "G7",
  "params": {},
  "example": "G7\nG0 X20 Z0",
  "tips": "Most lathe CAM outputs diameter mode. Machine coordinates always display as radius.",
  "keywords": [
   "lathe",
   "diameter",
   "turning"
  ],
  "support": {
   "grbl": [
    "no",
    "Lathe modes are grblHAL only."
   ],
   "fluidnc": [
    "no",
    "Lathe modes are grblHAL only."
   ]
  }
 },
 {
  "code": "G8",
  "aliases": [],
  "name": "Lathe Radius Mode",
  "category": "modes",
  "modal": "Lathe Mode",
  "desc": "Lathe only ($32=2): X-axis values are interpreted as radii. G1 X25 produces a 50-unit diameter.",
  "syntax": "G8",
  "params": {},
  "example": "G8\nG0 X25 Z0",
  "tips": "Set G7 or G8 explicitly at the top of every lathe program.",
  "keywords": [
   "lathe",
   "radius",
   "turning"
  ],
  "support": {
   "grbl": [
    "no",
    "Lathe modes are grblHAL only."
   ],
   "fluidnc": [
    "no",
    "Lathe modes are grblHAL only."
   ]
  }
 },
 {
  "code": "G10 L2",
  "aliases": [
   "G10"
  ],
  "name": "Set WCS Origin (Absolute)",
  "category": "coords",
  "modal": null,
  "desc": "Programmatically sets a work coordinate system origin relative to the machine origin. P selects the WCS (P1=G54 ... P9=G59.3). Values persist across resets.",
  "syntax": "G10 L2 P<1-9> <axes>",
  "params": {
   "L": "Data mode: 2 = absolute from machine zero",
   "P": "WCS number: 1=G54, 2=G55 ... 9=G59.3",
   "X": "New origin X (machine coords)",
   "Y": "New origin Y",
   "Z": "New origin Z"
  },
  "example": "G10 L2 P2 X100 Y250.5 Z-20  ; set G55 origin",
  "tips": "Omitted axes are left unchanged. Great for repeatable multi-fixture setups.",
  "keywords": [
   "work offset",
   "wcs",
   "zero",
   "origin",
   "coordinate",
   "fixture",
   "g54",
   "set zero"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G10 L20",
  "aliases": [],
  "name": "Set WCS Origin (From Current Position)",
  "category": "coords",
  "modal": null,
  "desc": "Sets a work coordinate system origin so the machine's current position becomes the given coordinate. \"Make here X0 Y0\" — this is what most senders send when you click Zero.",
  "syntax": "G10 L20 P<1-9> <axes>",
  "params": {
   "L": "Data mode: 20 = relative to current position",
   "P": "WCS number: 1=G54 ... 9=G59.3",
   "X": "Value current X should read",
   "Y": "Value current Y should read",
   "Z": "Value current Z should read"
  },
  "example": "G10 L20 P1 X0 Y0  ; current spot becomes G54 X0 Y0",
  "tips": "Preferred over G92 for zeroing — the offset is stored in the WCS and survives resets.",
  "keywords": [
   "zero",
   "touch off",
   "work offset",
   "wcs",
   "origin",
   "set zero",
   "xyz zero"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G17",
  "aliases": [],
  "name": "XY Plane Select",
  "category": "modes",
  "modal": "Plane Select",
  "desc": "Selects the XY plane for arcs, cutter compensation and canned cycles. Default on startup. Arcs use I (X offset) and J (Y offset).",
  "syntax": "G17",
  "params": {},
  "example": "G17\nG2 X10 Y15 I5 J0 F300",
  "tips": "Set the plane explicitly at program start; arcs on the wrong plane move in surprising directions.",
  "keywords": [
   "plane",
   "xy",
   "arc plane"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G18",
  "aliases": [],
  "name": "XZ Plane Select",
  "category": "modes",
  "modal": "Plane Select",
  "desc": "Selects the XZ plane (lathes, side profiling). Arcs use I (X offset) and K (Z offset).",
  "syntax": "G18",
  "params": {},
  "example": "G18\nG3 X20 Z-5 I10 K0 F250",
  "tips": null,
  "keywords": [
   "plane",
   "xz",
   "lathe plane"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G19",
  "aliases": [],
  "name": "YZ Plane Select",
  "category": "modes",
  "modal": "Plane Select",
  "desc": "Selects the YZ plane. Arcs use J (Y offset) and K (Z offset).",
  "syntax": "G19",
  "params": {},
  "example": "G19\nG2 Y10 Z-2 J5 K0 F250",
  "tips": null,
  "keywords": [
   "plane",
   "yz"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G20",
  "aliases": [],
  "name": "Inch Units",
  "category": "modes",
  "modal": "Units",
  "desc": "All coordinates, offsets and feed rates are interpreted as inches (feeds in inches/min).",
  "syntax": "G20",
  "params": {},
  "example": "G20\nG1 X4 F20",
  "tips": "Put G20 or G21 at the top of every file — a 10 mm move read as 10 inches is a crash. Display units are separate ($13).",
  "keywords": [
   "inch",
   "inches",
   "imperial",
   "units"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G21",
  "aliases": [],
  "name": "Millimeter Units",
  "category": "modes",
  "modal": "Units",
  "desc": "All coordinates, offsets and feed rates are interpreted as millimeters (feeds in mm/min).",
  "syntax": "G21",
  "params": {},
  "example": "G21\nG1 X100 F500",
  "tips": "Interpreter units only — does not change steps/mm calibration ($100-$102) or the report units ($13).",
  "keywords": [
   "mm",
   "millimeter",
   "metric",
   "units"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G28",
  "aliases": [],
  "name": "Go to Stored Position 1",
  "category": "coords",
  "modal": null,
  "desc": "Rapid move to the position stored by G28.1 (in machine coordinates). With axis words, first moves through that intermediate point, then to the stored position.",
  "syntax": "G28 [<axes>]",
  "params": {
   "X": "Intermediate X before final move",
   "Y": "Intermediate Y",
   "Z": "Intermediate Z"
  },
  "example": "G53 G0 Z0\nG28  ; retract, then go to park position",
  "tips": "DANGER: only use on a homed machine — the stored position is in machine coordinates. G28 Z0 lifts Z (in the current WCS) before traveling.",
  "keywords": [
   "park",
   "home position",
   "stored position",
   "safe position",
   "predefined"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G28.1",
  "aliases": [],
  "name": "Store Position 1",
  "category": "coords",
  "modal": null,
  "desc": "Saves the machine's current absolute position as the G28 target. Persists across resets and power cycles.",
  "syntax": "G28.1",
  "params": {},
  "example": "G53 G0 X-50 Y-50 Z-5\nG28.1",
  "tips": "Move with G53 first so the stored spot is independent of work offsets. Takes no axis words.",
  "keywords": [
   "store",
   "save position",
   "park",
   "set park"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G30",
  "aliases": [],
  "name": "Go to Stored Position 2",
  "category": "coords",
  "modal": null,
  "desc": "Same as G28 but uses the second stored position (set by G30.1). Commonly used for a tool-change or probing location.",
  "syntax": "G30 [<axes>]",
  "params": {
   "X": "Intermediate X",
   "Y": "Intermediate Y",
   "Z": "Intermediate Z"
  },
  "example": "G30",
  "tips": "Only use on a homed machine.",
  "keywords": [
   "park",
   "second position",
   "tool change position",
   "stored position"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G30.1",
  "aliases": [],
  "name": "Store Position 2",
  "category": "coords",
  "modal": null,
  "desc": "Saves the current absolute machine position as the G30 target.",
  "syntax": "G30.1",
  "params": {},
  "example": "G53 G0 X-200 Y-400 Z-10\nG30.1",
  "tips": null,
  "keywords": [
   "store",
   "save position",
   "set park"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G53",
  "aliases": [],
  "name": "Move in Machine Coordinates",
  "category": "coords",
  "modal": null,
  "desc": "For one block only, moves in the absolute machine coordinate system, ignoring all work offsets, G92 and tool offsets. Must be combined with G0 or G1.",
  "syntax": "G53 G0 <axes> | G53 G1 <axes> F-",
  "params": {
   "X": "Machine X target",
   "Y": "Machine Y target",
   "Z": "Machine Z target",
   "F": "Feed rate (with G1)"
  },
  "example": "G53 G0 Z0  ; retract Z fully, regardless of offsets",
  "tips": "G53 G0 Z0 is one of the safest moves in G-code — but only on a homed machine. Reverts to the active WCS on the next line.",
  "keywords": [
   "machine coordinates",
   "absolute",
   "retract",
   "safe move",
   "ignore offsets"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G54",
  "aliases": [
   "G55",
   "G56",
   "G57",
   "G58",
   "G59",
   "G59.1",
   "G59.2",
   "G59.3"
  ],
  "name": "Work Coordinate Systems",
  "category": "coords",
  "modal": "WCS",
  "desc": "Selects one of nine work coordinate systems (G54-G59.3), each with its own user-set origin. Separates the program zero from machine home. G54 is the default.",
  "syntax": "G54 | G55 | ... | G59.3",
  "params": {},
  "example": "G54\n(run part 1)\nG55\n(run same file on fixture 2)",
  "tips": "Origins are set with G10 L2/L20 or the Zero buttons and are stored persistently. G59.3 doubles as the tool change position in tool change modes 2 & 3.",
  "keywords": [
   "wcs",
   "work coordinate",
   "offset",
   "g55",
   "g56",
   "g57",
   "g58",
   "g59",
   "fixture",
   "datum"
  ],
  "support": {
   "grbl": [
    "part",
    "G54-G59 only - ncSender stops G59.1, G59.2 and G59.3 before they are sent."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G92",
  "aliases": [],
  "name": "Temporary Coordinate Offset",
  "category": "coords",
  "modal": "G92 Offset",
  "desc": "Applies a volatile offset so the current position reads as the given values (\"you are now X0 Y0\"). Applied on top of the active WCS. Cleared by G92.1.",
  "syntax": "G92 <axes>",
  "params": {
   "X": "Value current X should read",
   "Y": "Value current Y should read",
   "Z": "Value current Z should read",
   "A": "Value current A should read"
  },
  "example": "G92 X0 Y0 Z0",
  "tips": "Easy to forget and a common crash cause — prefer G10 L20 with a spare WCS. $384 controls whether the offset persists across resets.",
  "keywords": [
   "offset",
   "temporary zero",
   "shift",
   "coordinate offset"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G92.1",
  "aliases": [
   "G92.2",
   "G92.3"
  ],
  "name": "Clear / Suspend / Restore G92",
  "category": "coords",
  "modal": "G92 Offset",
  "desc": "G92.1 clears the G92 offset (and zeroes the stored values). G92.2 suspends it without erasing. G92.3 re-applies a suspended offset.",
  "syntax": "G92.1 | G92.2 | G92.3",
  "params": {},
  "example": "G92.1  ; back to the plain G54 system",
  "tips": null,
  "keywords": [
   "clear offset",
   "cancel g92",
   "reset offset"
  ],
  "support": {
   "grbl": [
    "part",
    "G92.1 only - G92.2 / G92.3 (suspend and restore) are not supported."
   ],
   "fluidnc": [
    "part",
    "G92.1 only - G92.2 / G92.3 (suspend and restore) are not supported."
   ]
  }
 },
 {
  "code": "G38.2",
  "aliases": [],
  "name": "Probe Toward (Error on Miss)",
  "category": "probing",
  "modal": null,
  "desc": "Moves toward the target until the probe input triggers, then stops and records the trigger position. Raises an error if the target is reached without contact.",
  "syntax": "G38.2 <axes> F<feed>",
  "params": {
   "X": "Probe travel limit X",
   "Y": "Probe travel limit Y",
   "Z": "Probe travel limit Z",
   "F": "Probing feed rate"
  },
  "example": "G91 G38.2 Z-20 F100  ; probe down max 20mm",
  "tips": "Probe fast to find the surface, back off, then re-probe slowly for accuracy. The trigger position is reported and stored in probe parameters (see $# output, PRB).",
  "keywords": [
   "probe",
   "touch",
   "toolsetter",
   "surface",
   "zero probe",
   "touch plate",
   "probing"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G38.3",
  "aliases": [],
  "name": "Probe Toward (No Error on Miss)",
  "category": "probing",
  "modal": null,
  "desc": "Like G38.2, but completing the move without contact is not an error. Useful for checking whether something is present.",
  "syntax": "G38.3 <axes> F<feed>",
  "params": {
   "X": "Probe travel limit X",
   "Y": "Probe travel limit Y",
   "Z": "Probe travel limit Z",
   "F": "Probing feed rate"
  },
  "example": "G38.3 Z-10 F150",
  "tips": "Check the probe result flag in the report to see whether contact happened.",
  "keywords": [
   "probe",
   "optional",
   "check",
   "detect",
   "probing"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G38.4",
  "aliases": [],
  "name": "Probe Away (Error on Fail)",
  "category": "probing",
  "modal": null,
  "desc": "Moves away until the probe input releases (loses contact). Errors if the probe starts un-triggered or never releases within the move.",
  "syntax": "G38.4 <axes> F<feed>",
  "params": {
   "X": "Travel limit X",
   "Y": "Travel limit Y",
   "Z": "Travel limit Z",
   "F": "Probing feed rate"
  },
  "example": "G91 G38.4 Z5 F100",
  "tips": null,
  "keywords": [
   "probe away",
   "release",
   "retract probe",
   "probing"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G38.5",
  "aliases": [],
  "name": "Probe Away (No Error on Fail)",
  "category": "probing",
  "modal": null,
  "desc": "Like G38.4 but does not error if the probe never releases within the move.",
  "syntax": "G38.5 <axes> F<feed>",
  "params": {
   "X": "Travel limit X",
   "Y": "Travel limit Y",
   "Z": "Travel limit Z",
   "F": "Probing feed rate"
  },
  "example": "G38.5 G91 Z50 F200",
  "tips": null,
  "keywords": [
   "probe away",
   "optional",
   "probing"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G40",
  "aliases": [],
  "name": "Cancel Cutter Compensation",
  "category": "tool",
  "modal": "Cutter Comp",
  "desc": "Disables cutter radius compensation. This is the default state. Stock grblHAL has no G41/G42 compensation (it is an experimental build option), so G40 mainly guarantees a known state.",
  "syntax": "G40",
  "params": {},
  "example": "G40",
  "tips": "Include in your safety preamble: G90 G21 G17 G40 G49 G80 G94.",
  "keywords": [
   "cutter compensation",
   "comp",
   "cancel",
   "g41",
   "g42"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G43.1",
  "aliases": [],
  "name": "Dynamic Tool Length Offset",
  "category": "tool",
  "modal": "Tool Length Offset",
  "desc": "Applies a tool length offset given directly in the command (usually Z). Typically issued after probing a new tool to shift the Z origin by the measured length difference.",
  "syntax": "G43.1 Z<offset>",
  "params": {
   "Z": "Offset to apply to Z",
   "A": "Offset for A",
   "B": "Offset for B"
  },
  "example": "G43.1 Z5.2  ; tool is 5.2mm longer than reference",
  "tips": "Cancel with G49 before tool changes and at program end.",
  "keywords": [
   "tool length",
   "tlo",
   "offset",
   "tool offset",
   "length compensation"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G43",
  "aliases": [
   "G43.2"
  ],
  "name": "Tool Length Offset from Tool Table",
  "category": "tool",
  "modal": "Tool Length Offset",
  "desc": "With a tool table enabled, G43 H<n> applies the stored Z-length offset for tool n. G43.2 adds a second, stacked offset.",
  "syntax": "G43 H<tool> | G43.2 <axes>",
  "params": {
   "H": "Tool table entry whose offset to apply",
   "Z": "Additional offset (G43.2)"
  },
  "example": "T1 M6\nG43 H1",
  "tips": "H should normally match the active tool number.",
  "keywords": [
   "tool table",
   "tool length",
   "h word",
   "offset"
  ],
  "support": {
   "grbl": [
    "no",
    "No tool table - ncSender stops G43 H and asks for G43.1 Z<offset> instead."
   ],
   "fluidnc": [
    "no",
    "No tool table (H word) - use G43.1 Z<offset>."
   ]
  }
 },
 {
  "code": "G49",
  "aliases": [],
  "name": "Cancel Tool Length Offset",
  "category": "tool",
  "modal": "Tool Length Offset",
  "desc": "Removes any active tool length offset.",
  "syntax": "G49",
  "params": {},
  "example": "G49\nM6 T2",
  "tips": "Issue before M6 and at program end.",
  "keywords": [
   "cancel",
   "tool length",
   "clear offset"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G50",
  "aliases": [],
  "name": "Cancel Scaling",
  "category": "modes",
  "modal": "Scaling",
  "desc": "Disables G51 coordinate scaling, restoring 1:1 motion. Default state.",
  "syntax": "G50",
  "params": {},
  "example": "G50",
  "tips": "On lathes in G96 mode, G50 S<rpm> also sets the max spindle RPM cap (Mach3 style).",
  "keywords": [
   "scaling",
   "cancel scale",
   "unscale"
  ],
  "support": {
   "grbl": [
    "no",
    "No coordinate scaling."
   ],
   "fluidnc": [
    "no",
    "No coordinate scaling."
   ]
  }
 },
 {
  "code": "G51",
  "aliases": [],
  "name": "Coordinate Scaling / Mirroring",
  "category": "modes",
  "modal": "Scaling",
  "desc": "Scales subsequent motion per-axis. A factor of -1 mirrors that axis. Lets you resize or flip a program without editing it.",
  "syntax": "G51 X<f> Y<f> Z<f>",
  "params": {
   "X": "X scale factor (-1 mirrors)",
   "Y": "Y scale factor",
   "Z": "Z scale factor"
  },
  "example": "G51 X0.5 Y0.5 Z0.5\n(half-size part)\nG50",
  "tips": "Unequal XY factors are not allowed with G2/G3 (no elliptical arcs). Always cancel with G50.",
  "keywords": [
   "scale",
   "mirror",
   "flip",
   "resize"
  ],
  "support": {
   "grbl": [
    "no",
    "No coordinate scaling."
   ],
   "fluidnc": [
    "no",
    "No coordinate scaling."
   ]
  }
 },
 {
  "code": "G81",
  "aliases": [],
  "name": "Drilling Cycle",
  "category": "cycles",
  "modal": "Motion Mode",
  "desc": "Simple drill cycle: rapid to R plane, feed to Z depth, rapid retract. Once active, every new XY position drills a hole until G80 cancels.",
  "syntax": "G81 Z<depth> R<retract> F<feed>",
  "params": {
   "Z": "Final hole depth",
   "R": "Retract plane (Z height to rapid to before feeding)",
   "F": "Drilling feed rate",
   "L": "Optional repeat count"
  },
  "example": "G99 G81 Z-10 R2 F150\nX10 Y10\nX20\nG80",
  "tips": "Retract height between holes is controlled by G98 (initial Z) / G99 (R plane).",
  "keywords": [
   "drill",
   "hole",
   "canned cycle",
   "drilling"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G82",
  "aliases": [],
  "name": "Drilling Cycle with Dwell",
  "category": "cycles",
  "modal": "Motion Mode",
  "desc": "Like G81 but dwells at the bottom of the hole for P seconds — improves hole-bottom finish (spot drilling, countersinking).",
  "syntax": "G82 Z- R- P<sec> F-",
  "params": {
   "Z": "Final depth",
   "R": "Retract plane",
   "P": "Dwell at bottom (seconds)",
   "F": "Feed rate"
  },
  "example": "G82 Z-3 R2 P0.5 F100",
  "tips": null,
  "keywords": [
   "drill",
   "dwell",
   "spot",
   "countersink",
   "canned cycle"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G83",
  "aliases": [],
  "name": "Peck Drilling (Full Retract)",
  "category": "cycles",
  "modal": "Motion Mode",
  "desc": "Deep-hole peck drilling: after each peck of depth Q, the drill fully retracts out of the hole to clear chips, then returns.",
  "syntax": "G83 Z- R- Q<peck> F-",
  "params": {
   "Z": "Final depth",
   "R": "Retract plane",
   "Q": "Depth of each peck",
   "F": "Feed rate"
  },
  "example": "G83 Z-25 R2 Q5 F120",
  "tips": "Use for holes deeper than ~3x drill diameter. grblHAL builds from 20261123 no longer pause for 0.25 s at the bottom of every peck, so deep holes drill a little faster than before.",
  "keywords": [
   "peck",
   "deep hole",
   "drill",
   "chip clearing",
   "canned cycle"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G73",
  "aliases": [],
  "name": "Peck Drilling (Chip Break)",
  "category": "cycles",
  "modal": "Motion Mode",
  "desc": "High-speed peck cycle: after each peck of depth Q, retracts a small fixed amount ($28) to snap the chip without leaving the hole.",
  "syntax": "G73 Z- R- Q<peck> F-",
  "params": {
   "Z": "Final depth",
   "R": "Retract plane",
   "Q": "Depth of each peck",
   "F": "Feed rate"
  },
  "example": "G73 Z-15 R2 Q4 F150",
  "tips": "Retract amount per peck comes from setting $28. grblHAL builds from 20261123 no longer pause for 0.25 s at the bottom of every peck, so deep holes drill a little faster than before.",
  "keywords": [
   "peck",
   "chip break",
   "drill",
   "canned cycle"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G85",
  "aliases": [],
  "name": "Boring Cycle (Feed Out)",
  "category": "cycles",
  "modal": "Motion Mode",
  "desc": "Feeds to depth and feeds back out — no rapid retract inside the hole, leaving a better surface finish (reaming/boring).",
  "syntax": "G85 Z- R- F-",
  "params": {
   "Z": "Final depth",
   "R": "Retract plane",
   "F": "Feed rate (both directions)"
  },
  "example": "G85 Z-12 R2 F80",
  "tips": null,
  "keywords": [
   "bore",
   "ream",
   "finish",
   "canned cycle"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G86",
  "aliases": [],
  "name": "Boring Cycle (Spindle Stop)",
  "category": "cycles",
  "modal": "Motion Mode",
  "desc": "Feeds to depth, stops the spindle, then rapids out.",
  "syntax": "G86 Z- R- F-",
  "params": {
   "Z": "Final depth",
   "R": "Retract plane",
   "F": "Feed rate"
  },
  "example": "G86 Z-12 R2 F80",
  "tips": null,
  "keywords": [
   "bore",
   "canned cycle"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G89",
  "aliases": [],
  "name": "Boring Cycle with Dwell",
  "category": "cycles",
  "modal": "Motion Mode",
  "desc": "Feeds to depth, dwells P seconds, feeds back out.",
  "syntax": "G89 Z- R- P<sec> F-",
  "params": {
   "Z": "Final depth",
   "R": "Retract plane",
   "P": "Dwell (seconds)",
   "F": "Feed rate"
  },
  "example": "G89 Z-10 R2 P1 F80",
  "tips": null,
  "keywords": [
   "bore",
   "dwell",
   "canned cycle"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G76",
  "aliases": [],
  "name": "Threading Cycle (Lathe)",
  "category": "cycles",
  "modal": "Motion Mode",
  "desc": "Multi-pass lathe threading cycle. Requires a spindle encoder for spindle-synchronized motion; only a few grblHAL boards support the hardware.",
  "syntax": "G76 Z- R- I- J- K- L- P- Q- F-",
  "params": {
   "Z": "Thread end",
   "P": "Thread pitch",
   "I": "Thread peak offset",
   "J": "Initial cut depth",
   "K": "Full thread depth",
   "Q": "Compound slide angle",
   "L": "Taper mode",
   "R": "Depth regression",
   "F": "Feed"
  },
  "example": "(lathe threading — see grblHAL docs)",
  "tips": "Related: G33 spindle-synchronized motion, also encoder-dependent.",
  "keywords": [
   "thread",
   "threading",
   "lathe",
   "tap"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G80",
  "aliases": [],
  "name": "Cancel Canned Cycle",
  "category": "cycles",
  "modal": "Motion Mode",
  "desc": "Immediately ends any active canned cycle so later coordinates are not interpreted as more holes. Critical safety command after cycle blocks.",
  "syntax": "G80",
  "params": {},
  "example": "G81 Z-10 R2 F100\nX10\nX20\nG80",
  "tips": "Any new motion command (G0/G1/G2/G3) also cancels an active cycle.",
  "keywords": [
   "cancel",
   "canned cycle",
   "end cycle"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G98",
  "aliases": [],
  "name": "Cycle Retract to Initial Z",
  "category": "cycles",
  "modal": "Cycle Return",
  "desc": "Between canned-cycle holes, retract all the way to the Z height held before the cycle started. Safest mode — clears clamps between holes.",
  "syntax": "G98",
  "params": {},
  "example": "G0 Z20\nG98 G81 Z-5 R2 F100",
  "tips": null,
  "keywords": [
   "retract",
   "initial",
   "canned cycle",
   "return"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G99",
  "aliases": [],
  "name": "Cycle Retract to R Plane",
  "category": "cycles",
  "modal": "Cycle Return",
  "desc": "Between holes, retract only to the R plane. Faster on flat unobstructed surfaces.",
  "syntax": "G99",
  "params": {},
  "example": "G99 G81 Z-5 R2 F100",
  "tips": null,
  "keywords": [
   "retract",
   "r plane",
   "canned cycle",
   "return"
  ],
  "support": {
   "grbl": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ],
   "fluidnc": [
    "no",
    "No canned cycles - CAM has to output the moves in full."
   ]
  }
 },
 {
  "code": "G90",
  "aliases": [],
  "name": "Absolute Distance Mode",
  "category": "modes",
  "modal": "Distance Mode",
  "desc": "Coordinates are destinations measured from the active WCS origin. X10 means \"go to the X=10 line\". Default mode; what most CAM output uses.",
  "syntax": "G90",
  "params": {},
  "example": "G90\nG0 X10 Y20",
  "tips": null,
  "keywords": [
   "absolute",
   "distance mode",
   "positioning"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G91",
  "aliases": [],
  "name": "Incremental Distance Mode",
  "category": "modes",
  "modal": "Distance Mode",
  "desc": "Coordinates are distances from the current position. X10 means \"move +10 in X from here\". Ideal for macros and probing routines that must work anywhere.",
  "syntax": "G91",
  "params": {},
  "example": "G91\nG1 X50 F300\nG1 Y30",
  "tips": "Forgetting to switch back to G90 is a classic crash. In G91, arc IJK offsets are still measured from the arc start point.",
  "keywords": [
   "incremental",
   "relative",
   "distance mode"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G93",
  "aliases": [],
  "name": "Inverse Time Feed Mode",
  "category": "modes",
  "modal": "Feed Mode",
  "desc": "F means 1/minutes: the move must complete in 1/F minutes. Used mainly for simultaneous multi-axis (4/5-axis) motion where tool-tip speed is complex.",
  "syntax": "G93",
  "params": {
   "F": "Move completes in 1/F minutes"
  },
  "example": "G93\nG1 X10 A90 F2  ; complete in 30 seconds",
  "tips": "F must be given on every motion line in G93.",
  "keywords": [
   "inverse time",
   "feed mode",
   "5 axis",
   "rotary feed"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G94",
  "aliases": [],
  "name": "Units per Minute Feed Mode",
  "category": "modes",
  "modal": "Feed Mode",
  "desc": "F is linear units (mm or inch) per minute. Standard for mills and routers; the default.",
  "syntax": "G94",
  "params": {
   "F": "Feed in units/min"
  },
  "example": "G94\nG1 X100 F500",
  "tips": null,
  "keywords": [
   "feed mode",
   "units per minute",
   "mm/min"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G95",
  "aliases": [],
  "name": "Units per Revolution Feed Mode",
  "category": "modes",
  "modal": "Feed Mode",
  "desc": "F is units per spindle revolution — the lathe standard, tying chip load directly to RPM. Needs spindle speed feedback.",
  "syntax": "G95",
  "params": {
   "F": "Feed in units/rev"
  },
  "example": "G95\nS1000 M3\nG1 Z-50 F0.2  ; effective 200mm/min",
  "tips": null,
  "keywords": [
   "feed per rev",
   "lathe feed",
   "units per revolution"
  ],
  "support": {
   "grbl": [
    "no",
    "No feed per revolution."
   ],
   "fluidnc": [
    "no",
    "No feed per revolution."
   ]
  }
 },
 {
  "code": "G96",
  "aliases": [],
  "name": "Constant Surface Speed (Lathe)",
  "category": "modes",
  "modal": "Spindle Mode",
  "desc": "S is a surface speed; the controller varies spindle RPM with the X diameter to hold it constant at the cutting edge. Lathe builds only.",
  "syntax": "G96 S<surface speed> [D<max rpm>]",
  "params": {
   "S": "Target surface speed (m/min or ft/min)",
   "D": "Max RPM cap"
  },
  "example": "G50 S4000\nG96 S150 M3",
  "tips": "Always cap RPM (G50 S / D word) — RPM rises sharply as diameter shrinks.",
  "keywords": [
   "css",
   "surface speed",
   "lathe",
   "constant speed"
  ],
  "support": {
   "grbl": [
    "no",
    "No constant surface speed (lathe)."
   ],
   "fluidnc": [
    "no",
    "No constant surface speed (lathe)."
   ]
  }
 },
 {
  "code": "G97",
  "aliases": [],
  "name": "Constant RPM Mode",
  "category": "modes",
  "modal": "Spindle Mode",
  "desc": "S is plain revolutions per minute. Default; required for drilling, tapping and threading.",
  "syntax": "G97 S<rpm>",
  "params": {
   "S": "Spindle RPM"
  },
  "example": "G97 S800 M3",
  "tips": null,
  "keywords": [
   "rpm",
   "spindle mode",
   "constant rpm"
  ],
  "support": {
   "grbl": [
    "no",
    "Not accepted - spindle speed is always plain RPM."
   ],
   "fluidnc": [
    "no",
    "Not accepted - spindle speed is always plain RPM."
   ]
  }
 },
 {
  "code": "G61",
  "aliases": [
   "G61.1"
  ],
  "name": "Exact Stop Path Mode",
  "category": "modes",
  "modal": "Path Control",
  "desc": "Machine fully stops at the end of each move before starting the next — perfectly sharp corners at the cost of speed and smoothness.",
  "syntax": "G61",
  "params": {},
  "example": "G61\n(precise engraving moves)",
  "tips": "Can leave witness marks/divots at corners due to the momentary stop. Continuous blending is the usual default.",
  "keywords": [
   "exact stop",
   "path control",
   "corners",
   "sharp"
  ],
  "support": {
   "grbl": [
    "part",
    "G61 only - G61.1 is not accepted."
   ],
   "fluidnc": [
    "part",
    "G61 only - G61.1 is not accepted."
   ]
  }
 },
 {
  "code": "G65",
  "aliases": [],
  "name": "Macro Call with Arguments",
  "category": "program",
  "modal": null,
  "desc": "Calls a macro (P<n>.macro on SD/LittleFS) and passes letter arguments as local variables. Requires NGC expressions enabled in the firmware. P1-P7 are reserved built-ins (settings read/write, tool offsets, machine state, probe select, spindle delay skip, Modbus messaging).",
  "syntax": "G65 P<number> [L<repeat>] [A- B- C- ...]",
  "params": {
   "P": "Macro number: P100+ user macros; P1-P7 built-ins",
   "L": "Repeat count",
   "A": "Argument (becomes #1)",
   "B": "Argument (#2)",
   "C": "Argument (#3)",
   "Q": "Argument (built-ins: setting/tool/probe number)",
   "R": "Argument (built-ins: register/axis)",
   "S": "Argument (built-ins: value/slave address)",
   "I": "Argument (P3: parameter number)",
   "F": "Argument (P7: Modbus function code)"
  },
  "example": "G65 P100 A5.0 B200  ; call P100.macro with args\nG65 P1 Q110  ; built-in: read setting $110 into _value",
  "tips": "Notable built-ins: P1 read/write settings, P4 machine state, P5 select probe input (0 probe, 1 toolsetter), P7 Modbus (talk to a VFD from G-code). Nesting G65 is not allowed.",
  "keywords": [
   "macro",
   "subprogram",
   "call",
   "arguments",
   "modbus",
   "vfd",
   "expression",
   "p100"
  ],
  "support": {
   "grbl": [
    "no",
    "No macros - ncSender quietly drops G65 P5 / P6 (probe select, spindle delay) and stops any other G65."
   ],
   "fluidnc": [
    "no",
    "No G65 - ncSender quietly drops G65 P6 (spindle delay); other macro calls fail."
   ]
  }
 },
 {
  "code": "G66",
  "aliases": [
   "G67"
  ],
  "name": "Modal Macro Call / Cancel",
  "category": "program",
  "modal": "Modal Macro",
  "desc": "G66 works like G65 but repeats the macro after every subsequent motion command until G67 cancels it — handy for custom drilling or probing cycles at many locations.",
  "syntax": "G66 P<number> [args] ... G67",
  "params": {
   "P": "Macro number",
   "L": "Repeat count"
  },
  "example": "G66 P110 A2\nX10 Y10\nX20\nG67",
  "tips": null,
  "keywords": [
   "modal macro",
   "repeat",
   "custom cycle"
  ],
  "support": {
   "grbl": [
    "no",
    "No modal macro calls."
   ],
   "fluidnc": [
    "no",
    "No modal macro calls."
   ]
  }
 },
 {
  "code": "M0",
  "aliases": [
   "M00"
  ],
  "name": "Program Stop",
  "category": "program",
  "modal": null,
  "desc": "Unconditionally pauses the program — motion, spindle and coolant stop. Cycle Start resumes from the next line. An optional (message) shows in the sender.",
  "syntax": "M0 [(message)]",
  "params": {},
  "example": "G0 Z20\nM0 (Clear chips, then press start)",
  "tips": "Manual tool change setups often transform M6 into M0 with a message.",
  "keywords": [
   "stop",
   "pause",
   "hold",
   "wait",
   "operator"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M1",
  "aliases": [
   "M01"
  ],
  "name": "Optional Stop",
  "category": "program",
  "modal": null,
  "desc": "Pauses like M0, but only when the Optional Stop switch is enabled in the sender/machine; ignored otherwise. Good for inspection points you don't need every run.",
  "syntax": "M1 [(message)]",
  "params": {},
  "example": "(finishing pass)\nM1",
  "tips": null,
  "keywords": [
   "optional stop",
   "pause",
   "inspection"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "part",
    "Accepted but never stops - FluidNC has no optional-stop switch."
   ]
  }
 },
 {
  "code": "M2",
  "aliases": [
   "M02"
  ],
  "name": "Program End",
  "category": "program",
  "modal": null,
  "desc": "Ends the program, resets the parser to defaults and leaves the machine idle.",
  "syntax": "M2",
  "params": {},
  "example": "M5\nM2",
  "tips": null,
  "keywords": [
   "end",
   "program end",
   "finish"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M30",
  "aliases": [],
  "name": "Program End & Rewind",
  "category": "program",
  "modal": null,
  "desc": "The standard end-of-file: does everything M2 does and rewinds to the start, ready for the next part.",
  "syntax": "M30",
  "params": {},
  "example": "G0 Z20\nM5 M9\nM30",
  "tips": "When running from SD card, $FR before start enables rewind-and-rerun on cycle start.",
  "keywords": [
   "end",
   "rewind",
   "program end",
   "m30"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M3",
  "aliases": [
   "M03"
  ],
  "name": "Spindle On — Clockwise",
  "category": "spindle",
  "modal": "Spindle",
  "desc": "Starts the spindle clockwise at the last programmed S speed. In laser mode ($32=1), fires the laser at constant power while moving.",
  "syntax": "M3 S<rpm>",
  "params": {
   "S": "Spindle speed (RPM) or laser power"
  },
  "example": "S18000 M3",
  "tips": "With spindle-at-speed enabled ($340 tolerance) the controller waits for the VFD to reach speed. For laser engraving prefer M4 dynamic power. ncSender refuses M3 and M4 while the loaded tool is one that must not spin - a probe, or (from ncSender 2.0.228) a tool whose type in the tool library is Drag Knife or Pen - and a job that tries to start the spindle stops there.",
  "keywords": [
   "spindle",
   "on",
   "clockwise",
   "cw",
   "start spindle",
   "laser on"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M4",
  "aliases": [
   "M04"
  ],
  "name": "Spindle On — CCW / Laser Dynamic",
  "category": "spindle",
  "modal": "Spindle",
  "desc": "Starts the spindle counter-clockwise (left-hand tools). In laser mode ($32=1), enables dynamic power: output scales with actual velocity so accel/decel zones don't burn darker.",
  "syntax": "M4 S<rpm>",
  "params": {
   "S": "Spindle speed (RPM) or max laser power"
  },
  "example": "M4 S800  ; laser dynamic mode",
  "tips": "This is the mode LightBurn's grbl profiles use for engraving.",
  "keywords": [
   "spindle",
   "ccw",
   "counterclockwise",
   "laser",
   "dynamic power",
   "variable power"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "part",
    "Needs a reversible spindle or a laser in config.yaml."
   ]
  }
 },
 {
  "code": "M5",
  "aliases": [
   "M05"
  ],
  "name": "Spindle / Laser Off",
  "category": "spindle",
  "modal": "Spindle",
  "desc": "Stops spindle rotation (or laser output).",
  "syntax": "M5",
  "params": {},
  "example": "M5",
  "tips": "$394 sets a spin-down delay so motion waits for the spindle to actually stop.",
  "keywords": [
   "spindle off",
   "stop",
   "laser off"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M6",
  "aliases": [
   "M06"
  ],
  "name": "Tool Change",
  "category": "tool",
  "modal": null,
  "desc": "Executes a tool change to the tool selected by T. With an ATC, runs the tool change macro (tc.macro / P200.macro for RapidChange). Without one, behavior follows $341: pause like M0, move to a change position, and/or run the manual probe protocol ($TPW).",
  "syntax": "T<n> M6 | M6 T<n>",
  "params": {
   "T": "Tool number to load"
  },
  "example": "T2 M6\nG43 H2",
  "tips": "T only selects; M6 performs the change. Apply the new length offset (G43/G43.1) afterward. See $341-$346 for tool change configuration. In ncSender, a tool-changer plugin (Rapid Change ATC, Pneumatic ATC, Manual Tool Changer) expands M6 into its own sequence before it reaches the controller, and the Dust Docker plugin docks the dust boot before the change and re-attaches it after.",
  "keywords": [
   "tool change",
   "atc",
   "change tool",
   "m6",
   "rapidchange",
   "toolchange"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no tool change: ncSender keeps the T number and pauses with a \"Load tool T<n>, then press Continue\" dialog. Tool-changer plugins still expand M6 first."
   ],
   "fluidnc": [
    "yes",
    "What happens depends on FluidNC's tool-change setup in config.yaml - or on your ncSender tool-changer plugin, which expands M6 first."
   ]
  }
 },
 {
  "code": "M7",
  "aliases": [
   "M07"
  ],
  "name": "Mist Coolant On",
  "category": "coolant",
  "modal": "Coolant",
  "desc": "Turns on the mist coolant output pin (air/oil mist). Often repurposed for an air blast or accessory relay.",
  "syntax": "M7",
  "params": {},
  "example": "M7",
  "tips": null,
  "keywords": [
   "mist",
   "coolant",
   "air",
   "output"
  ],
  "support": {
   "grbl": [
    "part",
    "Only if compiled in - stock Grbl 1.1 has M7 turned off."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M8",
  "aliases": [
   "M08"
  ],
  "name": "Flood Coolant On",
  "category": "coolant",
  "modal": "Coolant",
  "desc": "Turns on the flood coolant output pin — the primary coolant output. Commonly repurposed for dust collection or a dust boot.",
  "syntax": "M8",
  "params": {},
  "example": "M8\nG1 Z-5 F300",
  "tips": null,
  "keywords": [
   "flood",
   "coolant",
   "dust boot",
   "dust collection",
   "output"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M9",
  "aliases": [
   "M09"
  ],
  "name": "All Coolant Off",
  "category": "coolant",
  "modal": "Coolant",
  "desc": "Turns off both mist (M7) and flood (M8) outputs.",
  "syntax": "M9",
  "params": {},
  "example": "G0 Z20\nM9",
  "tips": null,
  "keywords": [
   "coolant off",
   "mist off",
   "flood off"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M7.1",
  "aliases": [
   "M8.1"
  ],
  "name": "Mist or Flood Off Separately (FluidNC)",
  "category": "coolant",
  "modal": "Coolant",
  "desc": "FluidNC only: M7.1 turns off just the mist output and M8.1 just the flood output, leaving the other one as it is. M9 turns both off.",
  "syntax": "M7.1 | M8.1",
  "params": {},
  "example": "M7 M8   (air blast + dust collector on)\nM7.1    (air blast off, dust collector stays on)",
  "tips": "grblHAL and Grbl 1.1 don't have these - use M9 and turn the one you still want back on.",
  "keywords": [
   "mist off",
   "flood off",
   "coolant off",
   "fluidnc",
   "m7.1",
   "m8.1"
  ],
  "support": {
   "grblhal": [
    "no",
    "Not in grblHAL - use M9, then turn the other output back on."
   ],
   "grbl": [
    "no",
    "Not in Grbl 1.1 - use M9, then turn the other output back on."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M48",
  "aliases": [],
  "name": "Enable Overrides",
  "category": "program",
  "modal": "Override",
  "desc": "Re-enables the real-time feed, rapid and spindle override controls (the default).",
  "syntax": "M48",
  "params": {},
  "example": "M48",
  "tips": null,
  "keywords": [
   "override",
   "enable",
   "feed override"
  ],
  "support": {
   "grbl": [
    "no",
    "No override control - ncSender stops the line."
   ],
   "fluidnc": [
    "no",
    "No override control."
   ]
  }
 },
 {
  "code": "M49",
  "aliases": [],
  "name": "Disable Overrides",
  "category": "program",
  "modal": "Override",
  "desc": "Ignores all override controls; the program runs at exactly 100% of programmed feed, rapid and spindle values.",
  "syntax": "M49",
  "params": {},
  "example": "M49\nG1 X100 F150\nM48",
  "tips": "Use sparingly — it removes the operator's ability to slow a bad cut.",
  "keywords": [
   "override",
   "disable",
   "lock feed"
  ],
  "support": {
   "grbl": [
    "no",
    "No override control - ncSender stops the line."
   ],
   "fluidnc": [
    "no",
    "No override control."
   ]
  }
 },
 {
  "code": "M50",
  "aliases": [
   "M51",
   "M53"
  ],
  "name": "Selective Override Control",
  "category": "program",
  "modal": null,
  "desc": "Granular override disabling: M50 feed override off, M51 spindle override off, M53 rapid override off. M48 re-enables all.",
  "syntax": "M50 | M51 | M53",
  "params": {},
  "example": "M50 M51\n(critical finishing pass)\nM48",
  "tips": null,
  "keywords": [
   "override",
   "feed",
   "spindle",
   "rapid",
   "selective"
  ],
  "support": {
   "grbl": [
    "no",
    "No override control - ncSender stops the line."
   ],
   "fluidnc": [
    "no",
    "No override control - ncSender quietly drops M51; the others fail."
   ]
  }
 },
 {
  "code": "M56",
  "aliases": [],
  "name": "Parking Motion Override",
  "category": "program",
  "modal": null,
  "desc": "Enables (P1) or disables (P0) automatic parking motion. Requires parking support plus this override option compiled into the firmware.",
  "syntax": "M56 P<0|1>",
  "params": {
   "P": "1 = enable parking motion, 0 = disable"
  },
  "example": "M56 P0\n(critical moves)\nM56 P1",
  "tips": null,
  "keywords": [
   "parking",
   "park",
   "override"
  ],
  "support": {
   "grbl": [
    "part",
    "Only if parking override control was compiled in (off in stock Grbl 1.1)."
   ],
   "fluidnc": [
    "part",
    "Only when parking override control is enabled in config.yaml."
   ]
  }
 },
 {
  "code": "M61",
  "aliases": [],
  "name": "Set Current Tool",
  "category": "tool",
  "modal": null,
  "desc": "Tells the controller which tool is currently loaded (Q word) without performing a change — used to sync state after manual swaps.",
  "syntax": "M61 Q<tool>",
  "params": {
   "Q": "Tool number now in the spindle"
  },
  "example": "M61 Q3",
  "tips": null,
  "keywords": [
   "set tool",
   "current tool",
   "sync tool"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no M61: ncSender sends it as a T word once queued moves finish, and remembers the tool through resets."
   ],
   "fluidnc": [
    "yes",
    "ncSender also puts the tool back after a reset, which FluidNC would otherwise forget."
   ]
  }
 },
 {
  "code": "M62",
  "aliases": [
   "M63"
  ],
  "name": "Digital Output — Synced",
  "category": "io",
  "modal": null,
  "desc": "Queues a digital output change (M62 on, M63 off) to fire at the exact start of the next motion command. Ideal for laser gating, cameras, or anything that must align with motion.",
  "syntax": "M62 P<port> | M63 P<port>",
  "params": {
   "P": "Digital output port number"
  },
  "example": "M62 P1\nG1 X20 F500  ; output 1 goes high as this move starts\nM63 P1\nG0 X30",
  "tips": "On the plasma/THC plugin these same codes toggle torch height control.",
  "keywords": [
   "digital output",
   "synchronized",
   "io",
   "laser gate",
   "output on",
   "output off"
  ],
  "support": {
   "grbl": [
    "no",
    "No controller I/O - ncSender stops the line."
   ],
   "fluidnc": [
    "yes",
    "Outputs must be defined in config.yaml."
   ]
  }
 },
 {
  "code": "M64",
  "aliases": [
   "M65"
  ],
  "name": "Digital Output — Immediate",
  "category": "io",
  "modal": null,
  "desc": "Sets a digital output high (M64) or low (M65) immediately when read, without waiting for motion.",
  "syntax": "M64 P<port> | M65 P<port>",
  "params": {
   "P": "Digital output port number"
  },
  "example": "M400\nM64 P1  ; trigger once fully stopped",
  "tips": "Use $pins / $pinstate in the terminal to see which aux ports exist and their live state.",
  "keywords": [
   "digital output",
   "immediate",
   "io",
   "relay",
   "aux output"
  ],
  "support": {
   "grbl": [
    "no",
    "No controller I/O - ncSender stops the line."
   ],
   "fluidnc": [
    "yes",
    "Outputs must be defined in config.yaml."
   ]
  }
 },
 {
  "code": "M66",
  "aliases": [],
  "name": "Wait for Input",
  "category": "io",
  "modal": null,
  "desc": "Pauses execution until a digital input reaches the requested state, or a timeout expires. Requires configured aux inputs.",
  "syntax": "M66 P<port> L<0|1> [Q<timeout s>]",
  "params": {
   "P": "Digital input port number",
   "L": "State to wait for: 0 low, 1 high",
   "Q": "Timeout in seconds (error if exceeded)"
  },
  "example": "M66 P2 L1 Q10  ; wait up to 10s for input 2 high",
  "tips": null,
  "keywords": [
   "wait",
   "input",
   "sensor",
   "io",
   "interlock"
  ],
  "support": {
   "grbl": [
    "no",
    "No controller I/O - ncSender stops the line."
   ],
   "fluidnc": [
    "part",
    "Only with digital inputs (digitalN_pin) set up in config.yaml."
   ]
  }
 },
 {
  "code": "M67",
  "aliases": [
   "M68"
  ],
  "name": "Analog Output",
  "category": "io",
  "modal": null,
  "desc": "Sets an analog output value — M67 synchronized with the next motion, M68 immediately. Used for laser power ramps, flow control, etc.",
  "syntax": "M67 P<port> Q<value> | M68 P<port> Q<value>",
  "params": {
   "P": "Analog output port number",
   "Q": "Target analog value (range depends on DAC/PWM resolution)",
   "E": "Port (plasma plugin velocity-reduction variant)"
  },
  "example": "M67 P0 Q150\nG1 X20 F500",
  "tips": null,
  "keywords": [
   "analog output",
   "pwm",
   "dac",
   "laser power",
   "io"
  ],
  "support": {
   "grbl": [
    "no",
    "No controller I/O - ncSender stops the line."
   ],
   "fluidnc": [
    "yes",
    "Analog outputs must be defined in config.yaml."
   ]
  }
 },
 {
  "code": "M70",
  "aliases": [
   "M71",
   "M72",
   "M73"
  ],
  "name": "Modal State Save/Restore",
  "category": "program",
  "modal": null,
  "desc": "Saves (M70) and restores (M72) the full modal state — active G modes, feed, spindle speed — so macros can change modes freely without disturbing the main program. M71 invalidates a saved state; M73 saves with auto-restore for subprograms.",
  "syntax": "M70 ... M72",
  "params": {},
  "example": "M70\nG91 G1 F100\n(probe moves)\nM72",
  "tips": "Wrap any probing or tool change macro in M70/M72 — cheap insurance against leaving the machine in G91.",
  "keywords": [
   "save state",
   "restore",
   "modal",
   "macro safety"
  ],
  "support": {
   "grbl": [
    "no",
    "No modal state save/restore."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "M98",
  "aliases": [],
  "name": "Subroutine Call",
  "category": "program",
  "modal": null,
  "desc": "Calls a subroutine. In ncSender, M98 P9001-P9999 runs one of ncSender's own macros (the Macros tab) on any controller: ncSender sends the macro's lines in place of the M98, so the controller never sees it. Any other P number is refused with an error unless \"Use controller macros\" is turned on in the Macros tab. With that on, M98 goes to grblHAL instead: with $700=1 it first looks for an O<n> sub label in the current file, otherwise (or if not found) runs external file P<n> from SD/LittleFS. L repeats the call.",
  "syntax": "M98 P<number> [L<repeat>]",
  "params": {
   "P": "Macro number (9001-9999 = ncSender macro) or controller subroutine number/filename",
   "L": "Repeat count (controller subroutines)"
  },
  "example": "M98 P9001   (run ncSender macro 9001)\n\n(controller subroutine, needs \"Use controller macros\":)\nM98 P100 L3\nM30\nO100 sub\nG91 G0 X10\nM99",
  "tips": "ncSender macros can call each other up to 16 deep; a macro that calls itself is stopped. Plugins can also answer specific M98 numbers - Dust Docker uses P9001-P9003 by default to dock, attach and bypass the dust boot.",
  "keywords": [
   "subroutine",
   "call",
   "subprogram",
   "repeat",
   "macro",
   "ncsender macro",
   "9001"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Only ncSender's own macros (P9001-P9999) - Grbl has no subroutines."
   ],
   "fluidnc": [
    "ncs",
    "Only ncSender's own macros (P9001-P9999) - FluidNC has no M98."
   ]
  }
 },
 {
  "code": "M99",
  "aliases": [],
  "name": "Return from Subroutine",
  "category": "program",
  "modal": null,
  "desc": "Ends a subroutine and returns to the line after the call. In a main program it acts as rewind-and-loop. Also terminates tool change macros.",
  "syntax": "M99",
  "params": {
   "P": "Optional return line (implementation-dependent)"
  },
  "example": "M99",
  "tips": null,
  "keywords": [
   "return",
   "subroutine",
   "end macro"
  ],
  "support": {
   "grbl": [
    "no",
    "No subroutines."
   ],
   "fluidnc": [
    "no",
    "No subroutines."
   ]
  }
 },
 {
  "code": "M42",
  "aliases": [],
  "name": "Set Digital Output (OpenPNP)",
  "category": "plugin",
  "modal": null,
  "desc": "OpenPNP plugin: directly sets a digital I/O port state.",
  "syntax": "M42 P<port> S<0|1>",
  "params": {
   "P": "I/O port number",
   "S": "0 = off, 1 = on"
  },
  "example": "M42 P1 S1",
  "tips": null,
  "keywords": [
   "digital output",
   "openpnp",
   "io",
   "relay"
  ],
  "support": {
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "M104",
  "aliases": [],
  "name": "Select Spindle",
  "category": "plugin",
  "modal": null,
  "desc": "Spindle plugin: selects which configured spindle (VFD, PWM, laser...) subsequent S/M3/M4 commands address. Essential on dual-spindle setups.",
  "syntax": "M104 P<spindle>",
  "params": {
   "P": "Spindle number (see $SPINDLES for the list)"
  },
  "example": "M104 P1  ; switch to spindle 1 (e.g. PWM laser)",
  "tips": "Run $SPINDLES in the terminal to enumerate configured spindles and their numbers.",
  "keywords": [
   "spindle select",
   "dual spindle",
   "laser",
   "vfd",
   "switch spindle",
   "multi spindle"
  ],
  "support": {
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "M106",
  "aliases": [
   "M107"
  ],
  "name": "Fan Control",
  "category": "plugin",
  "modal": null,
  "desc": "Fan plugin: M106 turns a fan on with PWM speed 0-255; M107 turns it off.",
  "syntax": "M106 P<fan> S<0-255> | M107 P<fan>",
  "params": {
   "P": "Fan index",
   "S": "PWM duty 0-255"
  },
  "example": "M106 P0 S255",
  "tips": null,
  "keywords": [
   "fan",
   "cooling",
   "pwm"
  ],
  "support": {
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "M114",
  "aliases": [],
  "name": "Report Position (Encoder)",
  "category": "plugin",
  "modal": null,
  "desc": "Encoder plugin: reports current position, including spindle encoder data when available.",
  "syntax": "M114",
  "params": {},
  "example": "M114",
  "tips": null,
  "keywords": [
   "position",
   "report",
   "encoder"
  ],
  "support": {
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "M122",
  "aliases": [],
  "name": "Trinamic Driver Report",
  "category": "plugin",
  "modal": null,
  "desc": "Motor plugin: dumps Trinamic stepper driver status/debug info for the given axes.",
  "syntax": "M122 [axes]",
  "params": {
   "X": "Report X driver",
   "Y": "Report Y driver",
   "Z": "Report Z driver"
  },
  "example": "M122",
  "tips": "Related: M906 set RMS current, M569 StealthChop/SpreadCycle, M911/M912 prewarn flags, M913 hybrid threshold, M914 homing sensitivity.",
  "keywords": [
   "trinamic",
   "stepper",
   "driver",
   "debug",
   "tmc"
  ],
  "support": {
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "M150",
  "aliases": [],
  "name": "RGB LED Control",
  "category": "plugin",
  "modal": null,
  "desc": "Misc plugin: sets color and brightness for an RGB/RGBW LED strip or a single LED by index. Used for status lighting on machines with LED rails/rings.",
  "syntax": "M150 [R<0-255>] [U<0-255>] [B<0-255>] [W<0-255>] [P<0-255>] [I<index>] [S<strip>] [K]",
  "params": {
   "R": "Red 0-255",
   "U": "Green 0-255",
   "B": "Blue 0-255",
   "W": "White 0-255",
   "P": "Brightness 0-255",
   "I": "LED index for individual control",
   "S": "Strip index (0 or 1)",
   "K": "Keep unspecified components unchanged"
  },
  "example": "M150 R255 U0 B0 S1  ; strip 1 solid red\nM150 R0 U0 B0 S1    ; off",
  "tips": "Note green is U, not G (G would parse as a G-code).",
  "keywords": [
   "led",
   "rgb",
   "light",
   "strip",
   "neopixel",
   "status light"
  ],
  "support": {
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "M220",
  "aliases": [],
  "name": "Set Feed Override %",
  "category": "plugin",
  "modal": null,
  "desc": "Sets the feed override percentage from G-code (Marlin heritage). B backs up the current value, R restores it, S sets a percentage.",
  "syntax": "M220 [S<percent>] [B] [R]",
  "params": {
   "S": "Feed override percent (100 = programmed feed)",
   "B": "Backup current override",
   "R": "Restore backed-up override"
  },
  "example": "M220 S50\n(difficult section)\nM220 S100",
  "tips": null,
  "keywords": [
   "feed override",
   "percent",
   "slow down",
   "speed"
  ],
  "support": {
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "M280",
  "aliases": [],
  "name": "Set Servo Position",
  "category": "plugin",
  "modal": null,
  "desc": "Servo plugin: moves a PWM servo to a position — typically 0-180 degrees. Used for probe deployers, dust shoes, clamps.",
  "syntax": "M280 P<servo> S<position>",
  "params": {
   "P": "Servo index",
   "S": "Target position (deg or µs)"
  },
  "example": "M280 P0 S90  ; deploy\nM280 P0 S0   ; stow",
  "tips": null,
  "keywords": [
   "servo",
   "deploy",
   "position",
   "pwm"
  ],
  "support": {
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "M400",
  "aliases": [],
  "name": "Finish Moves",
  "category": "plugin",
  "modal": null,
  "desc": "Waits for the planner buffer to fully empty before the next command — the machine is completely stationary. Roughly a G4 P0.",
  "syntax": "M400",
  "params": {},
  "example": "G0 X50 Y50\nM400\nM64 P1",
  "tips": null,
  "keywords": [
   "wait",
   "finish",
   "buffer",
   "sync"
  ],
  "support": {
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "M960",
  "aliases": [
   "M810"
  ],
  "name": "ATCi Keepout Zone On/Off (Sienci)",
  "category": "plugin",
  "modal": null,
  "desc": "Sienci ATCi firmware plugin: turns enforcement of the keepout zone around the tool rack on (P1) or off (P0) until something changes it again. While it is on, jogs stop at the zone's edge and program moves into or across the zone are refused. With no P word it just prints a usage hint. The zone itself and the master switch are settings $683-$687.",
  "syntax": "M960 P<0|1>",
  "params": {
   "P": "1 = enforce the keepout zone, 0 = stop enforcing it"
  },
  "example": "M960 P0   (keepout off - entering the rack)\n(... tool change moves ...)\nM960 P1   (keepout back on)",
  "tips": "Sienci ATCi builds before January 2026 used M810 for this. The Pneumatic ATC plugin (Sienci profile) adds M960 P0 / P1 around its rack moves automatically, and with $683 \"Monitor TC Macro\" on the firmware drops the zone during its own tool change macro. If the spindle ends up inside the zone, turn enforcement off before jogging out. The plugin's November 2026 version also runs on the SLB-Lite.",
  "keywords": [
   "sienci",
   "atc",
   "atci",
   "keepout",
   "magazine",
   "rack",
   "m810"
  ],
  "support": {
   "grblhal": [
    "part",
    "Sienci firmware with the ATCi plugin only: SLB and SLB-EXT, and the SLB-Lite from the plugin's November 2026 version."
   ],
   "grbl": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ],
   "fluidnc": [
    "no",
    "A grblHAL firmware-plugin code; not available here."
   ]
  }
 },
 {
  "code": "$TLS",
  "aliases": [],
  "name": "Tool Length Set (ATC/MTC plugins)",
  "category": "plugin",
  "modal": null,
  "desc": "Runs the tool length setter probe cycle for the currently loaded tool: raises to safe Z, rapids to the configured TLS position, probes down (G38.2), applies the measured tool length offset, and retracts. Provided by the Rapid Change ATC, RapidChangeATC Air, Manual Tool Changer, and Pneumatic ATC plugins - the exact motions come from that plugin's settings, including any Pre/Post TLS g-code hooks.",
  "syntax": "$TLS",
  "params": {},
  "example": "$TLS",
  "tips": "Only works when one of the tool-changer plugins is installed and enabled. The macro expansion can be shown line by line by enabling \"show macro commands\" in the plugin settings.",
  "keywords": [
   "tool length",
   "tls",
   "tool setter",
   "probe tool",
   "rapidchange",
   "atc",
   "tool changer",
   "offset",
   "rapidchange air"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "$SLOT1",
  "aliases": [
   "$SLOT2",
   "$SLOT<n>"
  ],
  "name": "Go To Tool Slot n (ATC plugins)",
  "category": "plugin",
  "modal": null,
  "desc": "Raises to safe Z, then rapids (G53 machine coordinates) to the XY position of magazine slot n as configured in the Rapid Change ATC, RapidChangeATC Air or Pneumatic ATC plugin. Nothing is picked up or dropped - it only positions the spindle. $SLOT1, $slot2, $SLOT03 all work - leading zeros are tolerated. Slot numbers outside the configured slot count are deliberately left alone (they fall through to the controller as unknown commands) so a typo cannot send the spindle to a nonexistent slot.",
  "syntax": "$SLOT<n>",
  "params": {},
  "example": "$SLOT3",
  "tips": "Provided by the Rapid Change ATC, RapidChangeATC Air and Pneumatic ATC plugins ($SLOT1-$SLOT8 on Pneumatic ATC; on RapidChangeATC Air the slots count on through every magazine) - only works when one is installed and enabled. Useful for aligning the magazine or verifying slot positions without a tool change. Pneumatic ATC's $PROBE does the same for its probe holder.",
  "keywords": [
   "slot",
   "pocket",
   "magazine",
   "rapidchange",
   "atc",
   "tool changer",
   "position",
   "rapidchange air"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "$POCKET1",
  "aliases": [],
  "name": "Go To Pocket 1 (Manual Tool Changer)",
  "category": "plugin",
  "modal": null,
  "desc": "Raises to safe Z, then rapids (G53 machine coordinates) to the Pocket 1 XY position configured in the Manual Tool Changer plugin - the parking spot where manual tool swaps happen.",
  "syntax": "$POCKET1",
  "params": {},
  "example": "$POCKET1",
  "tips": "Provided by the Manual Tool Changer plugin - only works when it is installed and enabled.",
  "keywords": [
   "pocket",
   "manual tool change",
   "tool changer",
   "park",
   "position"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "$ADB_RETRACT",
  "aliases": [],
  "name": "Retract Dust Boot (AutoDustboot)",
  "category": "plugin",
  "modal": null,
  "desc": "Retracts the pneumatic dust boot. The AutoDustboot plugin injects this automatically before tool changes (M6/M98) in a loaded job, but it can also be typed in the Console or embedded in your own macros.",
  "syntax": "$ADB_RETRACT",
  "params": {},
  "example": "$ADB_RETRACT",
  "tips": "Provided by the AutoDustboot plugin - only works when it is installed and enabled.",
  "keywords": [
   "dust boot",
   "dustboot",
   "retract",
   "pneumatic",
   "adb"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "$ADB_EXPAND",
  "aliases": [],
  "name": "Expand Dust Boot (AutoDustboot)",
  "category": "plugin",
  "modal": null,
  "desc": "Expands (lowers) the pneumatic dust boot. The AutoDustboot plugin injects this automatically after the first rapid XY move following a tool change, and it can also be typed in the Console or embedded in macros.",
  "syntax": "$ADB_EXPAND",
  "params": {},
  "example": "$ADB_EXPAND",
  "tips": "Provided by the AutoDustboot plugin - only works when it is installed and enabled.",
  "keywords": [
   "dust boot",
   "dustboot",
   "expand",
   "deploy",
   "pneumatic",
   "adb"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "$ADB_GOTO",
  "aliases": [],
  "name": "Move Dust Boot to Height (AutoDustboot)",
  "category": "plugin",
  "modal": null,
  "desc": "Moves the wireless dust boot to an exact height, given in mm below its retracted (home) position, and holds it there - automatic raising and lowering is paused until the next retract. Values beyond the boot's configured travel are clamped. A Z in front of the number is accepted ($ADB_GOTO Z12).",
  "syntax": "$ADB_GOTO <mm>",
  "params": {},
  "example": "$ADB_GOTO 12   (boot 12 mm below retracted)\n$ADB_RETRACT   (back to automatic)",
  "tips": "Provided by the AutoDustboot plugin (0.3.16 and later) and only for the wireless boot - with the wired hookup, or a missing number, the line is turned into a comment telling you why and nothing moves.",
  "keywords": [
   "dust boot",
   "dustboot",
   "height",
   "goto",
   "position",
   "wireless",
   "adb"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "$PROBE",
  "aliases": [],
  "name": "Go To Probe Holder (Pneumatic ATC)",
  "category": "plugin",
  "modal": null,
  "desc": "Moves the spindle over the probe holder at safe Z so you can check the holder's position - the probe's counterpart of $SLOT<n>. Nothing is picked up; loading the probe is a normal M6 with the probe's tool number.",
  "syntax": "$PROBE",
  "params": {},
  "example": "$PROBE",
  "tips": "Provided by the Pneumatic ATC plugin and only when its probe holder (probe auto-loader) is turned on; otherwise the command is ignored.",
  "keywords": [
   "probe holder",
   "probe",
   "atc",
   "pneumatic",
   "position",
   "auto loader"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "$MEASURE_TLO",
  "aliases": [],
  "name": "Load and Measure a Tool (Pneumatic ATC)",
  "category": "plugin",
  "modal": null,
  "desc": "One step of Pneumatic ATC's \"Measure all tools\": loads tool n (putting away whatever is in the spindle), measures it on the tool setter whatever the TLS settings say, saves its length offset, and stays parked at the tool setter. If tool n is already in the spindle it just measures it. T0 puts the current tool away; add X and Y to return there afterward.",
  "syntax": "$MEASURE_TLO T<n> | $MEASURE_TLO T0 [X<x> Y<y>]",
  "params": {
   "T": "Tool to load and measure (0 = put the current tool away)",
   "X": "Machine X to return to after T0",
   "Y": "Machine Y to return to after T0"
  },
  "example": "$MEASURE_TLO T3\n$MEASURE_TLO T0 X-400 Y-300",
  "tips": "Normally sent one tool at a time by the plugin's Measure all tools dialog, which waits for each measurement to come back. Provided by the Pneumatic ATC plugin.",
  "keywords": [
   "measure",
   "tool length",
   "tlo",
   "measure all",
   "tool setter",
   "pneumatic",
   "atc"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "M98 P9001",
  "aliases": [
   "M98 P9002",
   "M98 P9003"
  ],
  "name": "Dock / Attach / Bypass Dust Boot (Dust Docker)",
  "category": "plugin",
  "modal": null,
  "desc": "The Dust Docker plugin answers three macro calls itself: P9001 docks the dust boot (if it is attached and not bypassed), P9002 attaches it again (if docked and not bypassed), and P9003 toggles bypass on or off. The numbers are the defaults and can be changed in the plugin. With its automation on, it also docks and re-attaches the boot around every M6 and $TLS.",
  "syntax": "M98 P9001 [X<x> Y<y>] | M98 P9002 [X<x> Y<y>] | M98 P9003",
  "params": {
   "P": "9001 dock, 9002 attach, 9003 toggle bypass (defaults)",
   "X": "Machine X to return to after docking/attaching",
   "Y": "Machine Y to return to after docking/attaching"
  },
  "example": "M98 P9001 X120 Y-80",
  "tips": "A plain M98 P9001 can't see where the machine is, so it only returns to a spot when you give X and Y. The Dock and Attach buttons in the plugin card capture the current position for you.",
  "keywords": [
   "dust boot",
   "dust docker",
   "dock",
   "attach",
   "bypass",
   "macro",
   "9001",
   "9002",
   "9003"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "#<_dust_boot_attached>",
  "aliases": [
   "#<_dust_boot_bypass>"
  ],
  "name": "Dust Boot State (Dust Docker)",
  "category": "plugin",
  "modal": null,
  "desc": "Dust Docker keeps track of where the dust boot is. Setting these tells it without moving anything: #<_dust_boot_attached> = 1 means the boot is on the spindle, 0 means it is in its dock; #<_dust_boot_bypass> = 1 skips all docking until you set it back to 0. The plugin answers these lines itself - they never reach the controller. Type a name on its own, with no = sign, and the plugin reports the current state (ATTACHED, DOCKED or UNKNOWN; ON or OFF for bypass). #<_dust_boot_attached> = UNKNOWN (or -1) makes the plugin ask where the boot is before the next tool change.",
  "syntax": "#<_dust_boot_attached> = 0|1|UNKNOWN | #<_dust_boot_bypass> = 0|1 | #<_dust_boot_attached>",
  "params": {},
  "example": "#<_dust_boot_attached> = 0   (boot is in the dock)\n#<_dust_boot_bypass> = 1     (run this job without docking)",
  "tips": "After a successful $H the plugin assumes the boot is attached and bypass is off. If a tool change is blocked because the boot's location is unknown, check the machine and set the state (or use Mark Attached / Mark Docked in the plugin card) before restarting.",
  "keywords": [
   "dust boot",
   "dust docker",
   "attached",
   "docked",
   "bypass",
   "state"
  ],
  "support": {
   "grblhal": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "grbl": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ],
   "fluidnc": [
    "plug",
    "Handled by the ncSender plugin before anything reaches the controller."
   ]
  }
 },
 {
  "code": "NCSENDER_PAUSE",
  "aliases": [],
  "name": "Operator Pause Dialog (ncSender)",
  "category": "program",
  "modal": null,
  "desc": "Write (MSG, NCSENDER_PAUSE: Title | Message) on the line before an M0 and ncSender shows a dialog with your title and message while the machine is paused. Continue resumes (cycle start); Abort stops the job with a soft reset. Works in G-code files, ncSender macros and plugin event fields (Pre/Post tool change and the like).",
  "syntax": "(MSG, NCSENDER_PAUSE: <title> | <message>)\nM0",
  "params": {},
  "example": "(MSG, NCSENDER_PAUSE: Dust shoe | Fit the dust shoe, then press Continue)\nM0",
  "tips": "Text before the | is the title, text after it is the message. Without the M0 the machine doesn't stop. On classic Grbl 1.1 ncSender uses this same dialog for M6 (\"Load tool T<n>, then press Continue\").",
  "keywords": [
   "pause",
   "dialog",
   "prompt",
   "operator",
   "message",
   "msg",
   "ncsender",
   "continue"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "(MSG)",
  "aliases": [],
  "name": "Message Comment",
  "category": "program",
  "modal": null,
  "desc": "A comment that starts with MSG, is shown to the operator instead of being ignored: grblHAL and FluidNC report it back as a message when the line runs, and ncSender shows it in the console. On classic Grbl 1.1, which ignores comments, ncSender reports it for you.",
  "syntax": "(MSG, <text>)",
  "params": {},
  "example": "(MSG, Roughing pass done - check the stock)",
  "tips": "A message doesn't stop anything. To wait for the operator, follow it with M0 - or use the NCSENDER_PAUSE form to get a dialog with Continue and Abort buttons. From grblHAL build 20261129 every comment has to be well formed: a second ( inside a comment, a ) with no ( before it, or a comment that is never closed stops the line with error 93 (Bad comment).",
  "keywords": [
   "msg",
   "message",
   "comment",
   "operator",
   "display",
   "notify"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl ignores comments; ncSender reports the message for you."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "(PRINT)",
  "aliases": [
   "(DEBUG)"
  ],
  "name": "Print Values Comment",
  "category": "program",
  "modal": null,
  "desc": "Like (MSG, ...) but parameters in the text are replaced with their values when the line runs - handy for checking probe results and macro math. (DEBUG, ...) prints only when the controller's debug messages are turned on. Needs grblHAL with expressions enabled, or FluidNC.",
  "syntax": "(PRINT, <text with #<name> or #number>)",
  "params": {},
  "example": "G38.2 Z-20 F100\n(PRINT, Probe touched at Z = #5063)",
  "tips": "On FluidNC a %.3f style format right before a parameter sets the number of decimals. Classic Grbl 1.1 has no parameters, so it ignores these lines.",
  "keywords": [
   "print",
   "debug",
   "message",
   "parameter",
   "variable",
   "value",
   "comment"
  ],
  "support": {
   "grbl": [
    "no",
    "Ignored - Grbl 1.1 has no parameters."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "G41",
  "aliases": [
   "G42",
   "G41.1",
   "G42.1"
  ],
  "name": "Cutter Compensation Left / Right",
  "category": "tool",
  "modal": "Cutter Comp",
  "desc": "Shifts the toolpath sideways by the tool's radius, so the edge of the cutter - not its centre - follows the line you programmed. G41 keeps the tool to the left of the path, G42 to the right. G41 and G42 take the radius from the tool table (D picks the tool number; without D the loaded tool is used). G41.1 and G42.1 take the tool diameter straight from the D word. G40 turns it off again. Experimental: grblHAL only understands these codes from build 20260818 on, and only in firmware compiled with cutter compensation - other builds answer with an error.",
  "syntax": "G41 [D<tool>] | G42 [D<tool>] | G41.1 D<diameter> | G42.1 D<diameter>",
  "params": {
   "D": "G41 / G42: tool number to take the radius from. G41.1 / G42.1: tool diameter"
  },
  "example": "G42.1 D6.35   (6.35 mm cutter, kept right of the path)\nG1 X50 F800\nG40",
  "tips": "CAM for routers usually offsets the path itself (Fusion 360: compensation \"In computer\"), so most files never need these. Not available in the YZ plane (G19) or together with canned cycles.",
  "keywords": [
   "cutter compensation",
   "comp",
   "radius compensation",
   "tool radius",
   "offset",
   "left",
   "right",
   "g42"
  ],
  "support": {
   "grblhal": [
    "part",
    "Experimental, and only in firmware compiled with cutter compensation (build 20260818 or later)."
   ],
   "grbl": [
    "no",
    "No cutter compensation."
   ],
   "fluidnc": [
    "no",
    "No cutter compensation."
   ]
  }
 },
 {
  "code": "TOOL_CHANGE_START",
  "aliases": [
   "TOOL_CHANGE_COMPLETE"
  ],
  "name": "Tool Change Markers (ncSender)",
  "category": "plugin",
  "modal": null,
  "desc": "ncSender puts (MSG, TOOL_CHANGE_START <n>) in front of every M6 or $TLS sequence and (MSG, TOOL_CHANGE_COMPLETE <n>) behind it. The controller echoes each message when it actually reaches that line, which is how ncSender knows the tool change has really started or finished on the machine - not merely that the lines were sent. The number pairs a start with its finish.",
  "syntax": "(MSG, TOOL_CHANGE_START <n>)\n...\n(MSG, TOOL_CHANGE_COMPLETE <n>)",
  "params": {},
  "example": "(MSG, TOOL_CHANGE_START 7)\n(... the tool change ...)\nG4 P0\n(MSG, TOOL_CHANGE_COMPLETE 7)",
  "tips": "You never write these yourself. The console shows them as \"(tool change sentinel)\". The G4 P0 before the finish marker makes the controller complete every queued move first.",
  "keywords": [
   "tool change",
   "sentinel",
   "marker",
   "msg",
   "ncsender",
   "m6",
   "tls"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "ZERO_KEEP_START",
  "aliases": [
   "ZERO_KEEP_END"
  ],
  "name": "Keep Z Zero Through a Tool Change (tool-changer plugins)",
  "category": "plugin",
  "modal": null,
  "desc": "If you set Z0 with a tool before any tool length had been measured, the next tool change would lose that zero. The tool-changer plugins (Rapid Change ATC, Manual Tool Changer, Pneumatic ATC) therefore measure the outgoing tool first, and wrap that extra measurement in these two messages. ncSender shows a banner while it runs. T<n> is the tool being measured.",
  "syntax": "(MSG, ZERO_KEEP_START T<n>)\n...\n(MSG, ZERO_KEEP_END)",
  "params": {},
  "example": "(MSG, ZERO_KEEP_START T3)\n(... measure T3 on the tool setter ...)\n(MSG, ZERO_KEEP_END)",
  "tips": "Added by the plugin on its own - nothing to type. Measuring a tool ($TLS) before setting Z0 avoids the extra trip to the tool setter.",
  "keywords": [
   "zero keep",
   "z zero",
   "tool change",
   "tool length",
   "reference",
   "marker",
   "msg"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "(MSG, PLUGIN_...)",
  "aliases": [],
  "name": "Plugin Prompt Message",
  "category": "plugin",
  "modal": null,
  "desc": "A message that starts with PLUGIN_ and a plugin's name tells ncSender to open that plugin's dialog - Rapid Change ATC asking you to fit a tool by hand, for example, or Pneumatic ATC reporting low air pressure. An M0 follows it and holds the machine until you answer: Continue carries on, Abort stops with a soft reset. Tool-changer plugins write these lines into their M6 sequences; what each code means is up to the plugin.",
  "syntax": "(MSG, PLUGIN_<NAME>:<CODE>)\nM0",
  "params": {},
  "example": "(MSG, PLUGIN_RAPIDCHANGEATC:MANUAL_LOAD_TOOL_3)\nM0",
  "tips": "For your own prompt in a macro or an event field use the NCSENDER_PAUSE form instead - it takes a title and a message in your own words.",
  "keywords": [
   "plugin",
   "prompt",
   "dialog",
   "gate",
   "msg",
   "manual load",
   "tool change",
   "rapidchange",
   "pneumatic"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "(GATE_ABORT)",
  "aliases": [
   "(GATE_ABORT_OFFERED)",
   "(GATE_END)"
  ],
  "name": "Lines to Run on Abort (ncSender)",
  "category": "plugin",
  "modal": null,
  "desc": "Markers a plugin puts around one of its prompts so that Abort does more than stop. (GATE_ABORT_OFFERED) goes before the message; after the M0, the lines between (GATE_ABORT) and (GATE_END) run only if you press Abort - backing out of the tool rack, say - and then the usual soft reset follows. Continue skips that block. ncSender deals with the markers itself; they never reach the controller.",
  "syntax": "(GATE_ABORT_OFFERED)\n(MSG, PLUGIN_<NAME>:<CODE>)\nM0\n(GATE_ABORT)\n<lines to run on Abort>\n(GATE_END)",
  "params": {},
  "example": "(GATE_ABORT_OFFERED)\n(MSG, PLUGIN_PNEUMATICATC:PRESSURE_FAULT)\nM0\n(GATE_ABORT)\nG53 G0 Z-5\nG4 P0\n(GATE_END)",
  "tips": "A prompt without these markers keeps the plain behaviour: Abort is a soft reset and nothing else.",
  "keywords": [
   "gate",
   "abort",
   "prompt",
   "plugin",
   "marker",
   "dialog",
   "soft reset"
  ],
  "support": {
   "grblhal": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "grbl": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "fluidnc": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ]
  }
 },
 {
  "code": "(DONGLE)",
  "aliases": [],
  "name": "Message to a Wireless Accessory (ncSender)",
  "category": "plugin",
  "modal": null,
  "desc": "Sends a message to one of ncSender's wireless accessories - the dust boot (autodustboot), the Wireless I/O box (xio), RapidChangeATC Air (ncrapidchange) - through the Wireless USB dongle, at the moment this line is sent. The first word is the accessory and the rest is the message it understands. The controller itself only sees a comment. ncSender writes these lines for you when you set up a wireless output or switch; they also work in a macro or a program.",
  "syntax": "(DONGLE:<accessory>:<message>)",
  "params": {},
  "example": "(DONGLE:xio:out 2 1)   (Wireless I/O: output 2 on)\n(DONGLE:autodustboot:goto:0)   (dust boot: retract)",
  "tips": "The message goes out when ncSender sends the line, which can be before the machine has finished the moves ahead of it. Put G4 P0 on the line before to wait for those moves first. What each accessory understands is its own; the two examples are the common ones.",
  "keywords": [
   "dongle",
   "wireless",
   "accessory",
   "dust boot",
   "wireless i/o",
   "xio",
   "output",
   "relay",
   "rapidchange air",
   "ncsender"
  ],
  "support": {
   "grblhal": [
    "ncs",
    "ncSender acts on this line itself; the controller only sees a comment."
   ],
   "grbl": [
    "ncs",
    "ncSender acts on this line itself; the controller only sees a comment."
   ],
   "fluidnc": [
    "ncs",
    "ncSender acts on this line itself; the controller only sees a comment."
   ]
  }
 },
 {
  "code": "(DONGLE_WAIT)",
  "aliases": [
   "(DONGLE_ELSE)",
   "(DONGLE_END)"
  ],
  "name": "Wait for a Wireless Accessory (ncSender)",
  "category": "plugin",
  "modal": null,
  "desc": "Holds the program at this line until a wireless accessory reports a value - until the dust boot says it has reached its position, for example - instead of guessing with a fixed pause. It waits for the named reading to come within the tolerance of the target, for the number of seconds given (30 at most). If the accessory never gets there, ncSender pauses with a \"not responding\" dialog where you can Continue or Abort. With else as a fifth part, the lines between (DONGLE_ELSE) and (DONGLE_END) run instead when the wait fails, and are skipped when it succeeds.",
  "syntax": "(DONGLE_WAIT:<accessory>:<reading>=<target>:<tolerance>:<seconds>)\n(DONGLE_WAIT:<accessory>:<reading>=<target>:<tolerance>:<seconds>:else) ... (DONGLE_ELSE) ... (DONGLE_END)",
  "params": {},
  "example": "(DONGLE:autodustboot:goto:0)\n(DONGLE_WAIT:autodustboot:pos=0:2:5)   (wait up to 5 s for position 0, give or take 2)",
  "tips": "Written by ncSender and its plugins after a (DONGLE:...) message; you rarely type one yourself. The controller only sees a comment.",
  "keywords": [
   "dongle",
   "wait",
   "wireless",
   "accessory",
   "dust boot",
   "sensor",
   "timeout",
   "ncsender"
  ],
  "support": {
   "grblhal": [
    "ncs",
    "ncSender acts on this line itself; the controller only sees a comment."
   ],
   "grbl": [
    "ncs",
    "ncSender acts on this line itself; the controller only sees a comment."
   ],
   "fluidnc": [
    "ncs",
    "ncSender acts on this line itself; the controller only sees a comment."
   ]
  }
 },
 {
  "code": "(PLUGIN)",
  "aliases": [],
  "name": "Switch a Plugin's Output (ncSender)",
  "category": "plugin",
  "modal": null,
  "desc": "Switches an output that a plugin adds to ncSender - a Wi-Fi relay or smart plug for the dust collector or vacuum, say - on (1) or off (0). These are not controller pins: the plugin does the switching and the controller only sees a comment. ncSender writes the line for you when you put such an output on an Auxiliary Output switch; it also works in a macro or a program.",
  "syntax": "(PLUGIN:<plugin id>:out <output id> <0|1>)",
  "params": {},
  "example": "(PLUGIN:com.community.shellydustextractor:out dust 1)   (dust collector on)\n(... cut ...)\n(PLUGIN:com.community.shellydustextractor:out dust 0)",
  "tips": "The switch happens when ncSender sends the line - put G4 P0 on the line before to wait for the machine to finish its moves first. Needs ncSender 2.0.246 or later and a plugin that provides outputs, such as Shelly Dust & Vacuum or HA Devices.",
  "keywords": [
   "plugin output",
   "relay",
   "smart plug",
   "wifi",
   "dust collector",
   "vacuum",
   "shelly",
   "home assistant",
   "switch",
   "ncsender"
  ],
  "support": {
   "grblhal": [
    "ncs",
    "ncSender acts on this line itself; the controller only sees a comment."
   ],
   "grbl": [
    "ncs",
    "ncSender acts on this line itself; the controller only sees a comment."
   ],
   "fluidnc": [
    "ncs",
    "ncSender acts on this line itself; the controller only sees a comment."
   ]
  }
 },
 {
  "code": "#<_homed_state>",
  "aliases": [
   "#<_homed_axes>"
  ],
  "name": "Is the Machine Homed?",
  "category": "params",
  "modal": null,
  "desc": "#<_homed_state> is 1 when every axis that should be homed has been, and 0 when not. #<_homed_axes> gives the homed axes as a number (X = 1, Y = 2, Z = 4, added together). Read-only.",
  "syntax": "#<_homed_state>",
  "params": {},
  "example": "o100 IF [#<_homed_state> EQ 0]\n(MSG, Home the machine first)\nM2\no100 ENDIF",
  "tips": "Some generated files (Spoilboard Toolbox) start with #1=[1 / #<_homed_state>]: dividing by 0 makes the controller reject the line, so the program stops before it moves an unhomed machine.",
  "keywords": [
   "homed",
   "homing",
   "parameter",
   "variable",
   "named parameter",
   "state"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "no",
    "FluidNC has no parameter of this name."
   ]
  }
 },
 {
  "code": "#<_metric>",
  "aliases": [
   "#<_imperial>",
   "#<_absolute>",
   "#<_incremental>"
  ],
  "name": "Units and Distance Mode Right Now",
  "category": "params",
  "modal": null,
  "desc": "#<_metric> is 1 while G21 (mm) is active and #<_imperial> is 1 while G20 (inches) is. #<_absolute> is 1 in G90 and #<_incremental> is 1 in G91. Macros read them so they can put things back the way they found them. Read-only.",
  "syntax": "#<_metric> | #<_imperial> | #<_absolute> | #<_incremental>",
  "params": {},
  "example": "#<return_units> = [20 + #<_metric>]\nG21\n(... work in mm ...)\nG[#<return_units>]   (back to G20 or G21)",
  "tips": null,
  "keywords": [
   "metric",
   "imperial",
   "units",
   "absolute",
   "incremental",
   "g20",
   "g21",
   "g90",
   "g91",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no parameters - ncSender works the value out itself and sends plain numbers."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#<_x>",
  "aliases": [
   "#<_y>",
   "#<_z>",
   "#<_a>",
   "#<_b>",
   "#<_c>",
   "#<_u>",
   "#<_v>",
   "#<_w>"
  ],
  "name": "Current Work Position",
  "category": "params",
  "modal": null,
  "desc": "Where the machine is right now in the active work coordinate system (the numbers ncSender shows as work position), one parameter per axis. Read-only. In inches while G20 is active, in mm in G21.",
  "syntax": "#<_x> | #<_y> | #<_z> | #<_a>",
  "params": {},
  "example": "G10 L20 P0 X[#<_x> / 2] Y[#<_y> / 2]   (halve the X and Y readout - centre between two touches)",
  "tips": "The value is the position when the line is read, after all earlier moves have finished.",
  "keywords": [
   "position",
   "work position",
   "current position",
   "wpos",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#<_abs_x>",
  "aliases": [
   "#<_abs_y>",
   "#<_abs_z>",
   "#<_abs_a>",
   "#<_abs_b>",
   "#<_abs_c>",
   "#<_abs_u>",
   "#<_abs_v>",
   "#<_abs_w>"
  ],
  "name": "Current Machine Position",
  "category": "params",
  "modal": null,
  "desc": "Where the machine is right now in machine coordinates (measured from home), one parameter per axis. Read-only. Use it with G53 to come back to the same spot whatever the work offsets are.",
  "syntax": "#<_abs_x> | #<_abs_y> | #<_abs_z>",
  "params": {},
  "example": "#<back_x> = #<_abs_x>\n#<back_y> = #<_abs_y>\n(... go somewhere else ...)\nG53 G0 X[#<back_x>] Y[#<back_y>]",
  "tips": null,
  "keywords": [
   "machine position",
   "mpos",
   "absolute position",
   "g53",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#<_tool_offset>",
  "aliases": [],
  "name": "Is a Tool Length Offset Active?",
  "category": "params",
  "modal": null,
  "desc": "1 while a tool length offset is applied (G43, G43.1 or G43.2), 0 after G49 or when none has been set. ncSender asks for it with $#=_tool_offset to know whether the loaded tool has been measured. Read-only.",
  "syntax": "#<_tool_offset>",
  "params": {},
  "example": "o100 IF [#<_tool_offset> EQ 0]\n$TLS\no100 ENDIF",
  "tips": null,
  "keywords": [
   "tool offset",
   "tool length",
   "tlo",
   "g43",
   "measured",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "part",
    "ncSender answers $#=_tool_offset, so tool-changer plugins work, but the parameter can't be used in an expression - that line is stopped."
   ],
   "fluidnc": [
    "part",
    "Not a FluidNC parameter - ncSender still answers $#=_tool_offset, so tool-changer plugins work."
   ]
  }
 },
 {
  "code": "#<_current_tool>",
  "aliases": [
   "#<_selected_tool>",
   "#<_current_pocket>",
   "#<_selected_pocket>",
   "#<_tool_table_size>"
  ],
  "name": "Tool Numbers",
  "category": "params",
  "modal": null,
  "desc": "#<_current_tool> is the number of the tool in the spindle (0 = none). #<_selected_tool> is the tool picked with a T word that M6 has not loaded yet, or -1 when nothing is waiting. Read-only. With a tool table, #<_current_pocket> and #<_selected_pocket> are the magazine pockets of those two tools, and #<_tool_table_size> is how many tools the table holds (0 = no tool table).",
  "syntax": "#<_current_tool> | #<_selected_tool> | #<_current_pocket> | #<_selected_pocket> | #<_tool_table_size>",
  "params": {},
  "example": "o100 IF [#<_current_tool> NE 3]\nT3 M6\no100 ENDIF",
  "tips": null,
  "keywords": [
   "tool",
   "tool number",
   "current tool",
   "selected tool",
   "parameter",
   "variable",
   "pocket",
   "tool table"
  ],
  "support": {
   "grbl": [
    "part",
    "ncSender works out #<_current_tool> only; the others are not available."
   ],
   "fluidnc": [
    "part",
    "#<_current_tool> and #<_selected_tool> work; FluidNC has no tool table, so no pockets or table size."
   ]
  }
 },
 {
  "code": "#<_probe_state>",
  "aliases": [
   "#<_toolsetter_state>",
   "#<_probe2_state>",
   "#<_active_probe>"
  ],
  "name": "Probe and Tool Setter Inputs",
  "category": "params",
  "modal": null,
  "desc": "The state of the probe input, the tool setter input and a second probe: 1 = triggered, 0 = not triggered, -1 = the board has no such input. Tool-changer plugins read them to check a tool is in the spindle (an infrared sensor wired to one of these inputs). Read-only. #<_active_probe> says which one G38 moves are using right now: 0 = probe, 1 = tool setter, 2 = second probe (G65 P5 switches between them).",
  "syntax": "#<_probe_state> | #<_toolsetter_state> | #<_probe2_state> | #<_active_probe>",
  "params": {},
  "example": "o100 IF [#<_probe_state> EQ 1]\n(MSG, The probe is already touching - check it)\nM0\no100 ENDIF",
  "tips": "The value is read when the line is, so put G4 P0 in front to let earlier moves finish first.",
  "keywords": [
   "probe",
   "tool setter",
   "toolsetter",
   "input",
   "triggered",
   "sensor",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "part",
    "ncSender reads #<_probe_state> from Grbl's status report. #<_toolsetter_state> always reads 0 (Grbl has no tool setter input) and there is no second probe."
   ],
   "fluidnc": [
    "no",
    "FluidNC has no parameter of this name."
   ]
  }
 },
 {
  "code": "#<_speed_override>",
  "aliases": [
   "#<_feed_override>",
   "#<_feed>",
   "#<_rpm>",
   "#<_feed_hold>",
   "#<_adaptive_feed>"
  ],
  "name": "Override Switches, Feed and Spindle Speed",
  "category": "params",
  "modal": null,
  "desc": "#<_speed_override> is 1 while the spindle speed override is allowed to act (M51 P1) and 0 while a program has switched it off (M51 P0); #<_feed_override> is the same for the feed override (M50). #<_feed_hold> is 1 while the feed hold button is allowed to act (M53). They are on/off flags, not percentages. #<_adaptive_feed> is always 0 - grblHAL has no adaptive feed. #<_feed> is the programmed feed rate and #<_rpm> the programmed spindle speed. Read-only.",
  "syntax": "#<_speed_override> | #<_feed_override> | #<_feed> | #<_rpm> | #<_feed_hold>",
  "params": {},
  "example": "#<return_spov> = #<_speed_override>\nM51 P0   (run at the programmed speed)\n(... tool change ...)\nM51 P[#<return_spov>]",
  "tips": "Tool-changer plugins switch the spindle override off for the change, so the collet nut is tightened at the speed they ask for, and put it back afterwards.",
  "keywords": [
   "override",
   "spindle override",
   "feed override",
   "m50",
   "m51",
   "feed rate",
   "rpm",
   "parameter",
   "variable",
   "feed hold",
   "m53"
  ],
  "support": {
   "grbl": [
    "part",
    "Only #<_feed> is worked out by ncSender. #<_speed_override> stops the line - Grbl has no override control (M51) - and the other two are not available."
   ],
   "fluidnc": [
    "part",
    "Different meaning on FluidNC: #<_speed_override> and #<_feed_override> read 1 while that override is away from 100 % and 0 at 100 %, and #<_feed_hold> is 1 while the machine is in feed hold. #<_feed> and #<_rpm> work as described."
   ]
  }
 },
 {
  "code": "#<_motion_mode>",
  "aliases": [
   "#<_plane>",
   "#<_coord_system>",
   "#<_ccomp>"
  ],
  "name": "Active Modes as Numbers",
  "category": "params",
  "modal": null,
  "desc": "The G-code in force for a few modal groups, written as the code times ten. #<_motion_mode>: 0 = G0, 10 = G1, 20 = G2, 30 = G3, 382 = G38.2, 810 = G81 and so on. #<_plane>: 170, 180 or 190 for G17, G18, G19. #<_coord_system>: 540 for G54 up to 590 for G59, then 591, 592, 593 for G59.1-G59.3. #<_ccomp>: 400 with cutter compensation off (G40). Read-only.",
  "syntax": "#<_motion_mode> | #<_plane> | #<_coord_system> | #<_ccomp>",
  "params": {},
  "example": "#<saved_wcs> = #<_coord_system>\nG55\n(... work in G55 ...)\nG[#<saved_wcs> / 10]   (back to where you were)",
  "tips": "#5220 gives the work coordinate system as a plain 1 to 9, which is easier to use with G10.",
  "keywords": [
   "modal",
   "modes",
   "motion mode",
   "plane",
   "coordinate system",
   "g54",
   "g17",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "part",
    "ncSender works out #<_coord_system> only; the other three stop the line."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#<_inverse_time>",
  "aliases": [
   "#<_units_per_minute>",
   "#<_units_per_rev>"
  ],
  "name": "Feed Mode Right Now",
  "category": "params",
  "modal": null,
  "desc": "Which feed mode is active: #<_units_per_minute> is 1 in G94 (the normal one), #<_inverse_time> is 1 in G93 and #<_units_per_rev> is 1 in G95. The other two read 0. Read-only.",
  "syntax": "#<_units_per_minute> | #<_inverse_time> | #<_units_per_rev>",
  "params": {},
  "example": "o100 IF [#<_inverse_time> EQ 1]\nG94\no100 ENDIF",
  "tips": null,
  "keywords": [
   "feed mode",
   "inverse time",
   "g93",
   "g94",
   "g95",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "yes",
    "#<_units_per_rev> always reads 0 - FluidNC has no G95."
   ]
  }
 },
 {
  "code": "#<_spindle_on>",
  "aliases": [
   "#<_spindle_cw>",
   "#<_spindle_rpm_mode>",
   "#<_spindle_css_mode>"
  ],
  "name": "Spindle State",
  "category": "params",
  "modal": null,
  "desc": "#<_spindle_on> is 1 while the spindle is running (M3 or M4) and 0 after M5. #<_spindle_cw> is 1 when it turns, or would turn, clockwise (M3) and 0 for counter-clockwise (M4). #<_spindle_rpm_mode> is 1 in the normal RPM mode (G97) and #<_spindle_css_mode> is 1 in constant surface speed (G96, lathes). Read-only.",
  "syntax": "#<_spindle_on> | #<_spindle_cw> | #<_spindle_rpm_mode> | #<_spindle_css_mode>",
  "params": {},
  "example": "#<was_on> = #<_spindle_on>\nM5\n(... probe ...)\no100 IF [#<was_on> EQ 1]\nM3\no100 ENDIF",
  "tips": null,
  "keywords": [
   "spindle",
   "spindle on",
   "running",
   "m3",
   "m4",
   "m5",
   "direction",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "part",
    "#<_spindle_on> and #<_spindle_cw> work; the two mode flags always read 0."
   ]
  }
 },
 {
  "code": "#<_mist>",
  "aliases": [
   "#<_flood>"
  ],
  "name": "Coolant State",
  "category": "params",
  "modal": null,
  "desc": "#<_mist> is 1 while mist coolant is on (M7) and #<_flood> is 1 while flood coolant is on (M8); both are 0 after M9. Read-only. Handy when a macro switches an output wired to M7 or M8 - a dust boot, an air blast - and has to put it back as it was.",
  "syntax": "#<_mist> | #<_flood>",
  "params": {},
  "example": "#<was_flood> = #<_flood>\nM9\n(... tool change ...)\no100 IF [#<was_flood> EQ 1]\nM8\no100 ENDIF",
  "tips": null,
  "keywords": [
   "coolant",
   "mist",
   "flood",
   "m7",
   "m8",
   "m9",
   "dust boot",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#<_retract_r_plane>",
  "aliases": [
   "#<_retract_old_z>"
  ],
  "name": "Canned Cycle Retract Mode",
  "category": "params",
  "modal": null,
  "desc": "Which retract mode drilling cycles are in: G98 (back up to the Z the cycle started from) or G99 (back to the R height only). One of the two reads 1 and the other 0. Read-only.",
  "syntax": "#<_retract_r_plane> | #<_retract_old_z>",
  "params": {},
  "example": "(PRINT, retract flags: #<_retract_r_plane> #<_retract_old_z>)",
  "tips": null,
  "keywords": [
   "canned cycle",
   "retract",
   "g98",
   "g99",
   "drilling",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "no",
    "FluidNC has no parameter of this name."
   ]
  }
 },
 {
  "code": "#<_lathe_diameter_mode>",
  "aliases": [
   "#<_lathe_radius_mode>",
   "#<_ijk_absolute_mode>"
  ],
  "name": "Lathe Modes",
  "category": "params",
  "modal": null,
  "desc": "For lathes: #<_lathe_diameter_mode> is 1 in G7 (X is a diameter) and #<_lathe_radius_mode> is 1 in G8 (X is a radius). #<_ijk_absolute_mode> is always 0 - arc centres (I, J, K) are always measured from the start of the arc. Read-only.",
  "syntax": "#<_lathe_diameter_mode> | #<_lathe_radius_mode> | #<_ijk_absolute_mode>",
  "params": {},
  "example": "(PRINT, diameter mode: #<_lathe_diameter_mode>)",
  "tips": null,
  "keywords": [
   "lathe",
   "diameter",
   "radius",
   "g7",
   "g8",
   "arc",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "yes",
    "All three always read 0 - FluidNC has no lathe modes."
   ]
  }
 },
 {
  "code": "#<_line>",
  "aliases": [
   "#<_call_level>"
  ],
  "name": "Line Number and Call Depth",
  "category": "params",
  "modal": null,
  "desc": "#<_line> is the last N line number the controller read. #<_call_level> is how many subprogram or macro calls deep the program is (0 in the main program). Read-only.",
  "syntax": "#<_line> | #<_call_level>",
  "params": {},
  "example": "(PRINT, at line #<_line>, call depth #<_call_level>)",
  "tips": "ncSender numbers the lines of a job as it sends them, so #<_line> follows the line of the file that is running.",
  "keywords": [
   "line number",
   "n word",
   "subprogram",
   "call",
   "depth",
   "nesting",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "part",
    "#<_line> exists but always reads 0; there is no #<_call_level>."
   ]
  }
 },
 {
  "code": "#<_vmajor>",
  "aliases": [
   "#<_vminor>",
   "#<_free_memory>"
  ],
  "name": "Firmware Version and Free Memory",
  "category": "params",
  "modal": null,
  "desc": "#<_vmajor> is the Grbl version the firmware answers as (1.1) and #<_vminor> is the grblHAL build date without the 20 in front (261117 for build 20261117), so a macro can check the firmware is new enough for what it uses. #<_free_memory> is the controller's free memory in KB, or -1 if the board can't tell. Read-only.",
  "syntax": "#<_vmajor> | #<_vminor> | #<_free_memory>",
  "params": {},
  "example": "o100 IF [#<_vminor> LT 260811]\n(MSG, This macro needs grblHAL build 20260811 or later)\nM2\no100 ENDIF",
  "tips": null,
  "keywords": [
   "version",
   "build",
   "firmware",
   "memory",
   "heap",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Not one of the parameters ncSender works out for Grbl - the line is stopped."
   ],
   "fluidnc": [
    "part",
    "#<_vmajor> and #<_vminor> give FluidNC's own Grbl version number (not a build date); there is no #<_free_memory>."
   ]
  }
 },
 {
  "code": "#<_value>",
  "aliases": [
   "#<_value_returned>",
   "#<_value2>",
   "#<_value3>"
  ],
  "name": "Answer from a Built-in Macro",
  "category": "params",
  "modal": null,
  "desc": "Where grblHAL's built-in G65 macros put their answer. After G65 P1 (read a setting), G65 P2 (read a tool offset) and the like, the result is in #<_value>, and #<_value_returned> is 1 if there was one and 0 if not. G65 P7 (talk to a Modbus device) can hand back up to three numbers: #<_value>, #<_value2> and #<_value3>, with #<_value_returned> saying how many.",
  "syntax": "#<_value> | #<_value_returned> | #<_value2> | #<_value3>",
  "params": {},
  "example": "G65 P1 Q110\n(PRINT, X max rate is #<_value>)",
  "tips": "Read the value straight after the G65 line - the next built-in macro overwrites it.",
  "keywords": [
   "g65",
   "macro",
   "return value",
   "result",
   "setting",
   "modbus",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Grbl has no G65 macros."
   ],
   "fluidnc": [
    "no",
    "FluidNC has no G65 macros."
   ]
  }
 },
 {
  "code": "#5061",
  "aliases": [
   "#5062",
   "#5063",
   "#5064",
   "#5065",
   "#5066",
   "#5070"
  ],
  "name": "Last Probe Result",
  "category": "params",
  "modal": null,
  "desc": "Where the last G38 probe move touched: #5061 = X, #5062 = Y, #5063 = Z (#5064 on for A, B, C), in the work coordinate system that was active. #5070 is 1 if that probe made contact and 0 if it did not. Tool length measuring and every probing routine are built on these.",
  "syntax": "#5061 | #5062 | #5063 | #5070",
  "params": {},
  "example": "G38.2 Z-20 F100\n(PRINT, Touched at Z = #5063)",
  "tips": null,
  "keywords": [
   "probe",
   "probe result",
   "probe position",
   "g38",
   "touch",
   "prb",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no parameters - ncSender works out X, Y and Z (#5061-#5063) and #5070 from Grbl's probe report."
   ],
   "fluidnc": [
    "yes",
    "FluidNC keeps these in machine coordinates - ncSender converts them to work coordinates, as on grblHAL."
   ]
  }
 },
 {
  "code": "#5211",
  "aliases": [
   "#5212",
   "#5213"
  ],
  "name": "G92 Offset",
  "category": "params",
  "modal": null,
  "desc": "The temporary offset set with G92: #5211 = X, #5212 = Y, #5213 = Z. All 0 after G92.1.",
  "syntax": "#5211 | #5212 | #5213",
  "params": {},
  "example": "(PRINT, G92 Z offset is #5213)",
  "tips": null,
  "keywords": [
   "g92",
   "offset",
   "temporary offset",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no parameters - ncSender works the value out itself and sends plain numbers."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#5220",
  "aliases": [],
  "name": "Active Work Coordinate System Number",
  "category": "params",
  "modal": null,
  "desc": "Which work coordinate system is active: 1 = G54, 2 = G55 ... 6 = G59, 7 = G59.1, 8 = G59.2, 9 = G59.3. Macros use it as the P number for G10 so they change whichever system you are working in.",
  "syntax": "#5220",
  "params": {},
  "example": "G10 L20 P[#5220] Z0   (zero Z in the active system)",
  "tips": null,
  "keywords": [
   "wcs",
   "work coordinate system",
   "g54",
   "active",
   "coordinate system",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no parameters - ncSender works the value out itself and sends plain numbers."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#5221",
  "aliases": [
   "#5222",
   "#5223",
   "#5241",
   "#5242",
   "#5243",
   "#5261",
   "#5262",
   "#5263",
   "#5281",
   "#5282",
   "#5283",
   "#5301",
   "#5302",
   "#5303",
   "#5321",
   "#5322",
   "#5323",
   "#5341",
   "#5342",
   "#5343",
   "#5361",
   "#5362",
   "#5363",
   "#5381",
   "#5382",
   "#5383"
  ],
  "name": "Work Offsets (G54 - G59.3)",
  "category": "params",
  "modal": null,
  "desc": "The stored offsets of each work coordinate system, in machine coordinates: #5221 / #5222 / #5223 are G54's X / Y / Z, #5241-#5243 G55's, and so on in steps of 20 up to #5381-#5383 for G59.3. Read-only here - change them with G10 L2 or G10 L20.",
  "syntax": "#5221 (G54 X) | #5222 (G54 Y) | #5223 (G54 Z) | #5241 (G55 X) ...",
  "params": {},
  "example": "(PRINT, G54 Z offset is #5223)",
  "tips": "The Z offset of the active system is parameter number [#5220 * 20 + 5203] - the sum tool-changer plugins use.",
  "keywords": [
   "work offset",
   "wcs",
   "offset",
   "g54",
   "g55",
   "g59",
   "coordinate system",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "part",
    "ncSender works these out for G54-G59; Grbl has no G59.1-G59.3."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#5399",
  "aliases": [],
  "name": "Result of the Last M66",
  "category": "params",
  "modal": null,
  "desc": "What the last M66 (wait on / read an input) returned: the input's value, or -1 if the wait ran out of time. Tool-changer plugins use it to check sensors - tool present, drawbar, air pressure.",
  "syntax": "#5399",
  "params": {},
  "example": "M66 P0 L3 Q2   (wait up to 2 s for input 0 to switch on)\no100 IF [#5399 EQ -1]\n(MSG, Sensor did not switch)\nM0\no100 ENDIF",
  "tips": null,
  "keywords": [
   "m66",
   "input",
   "wait",
   "sensor",
   "timeout",
   "result",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "No controller inputs - ncSender stops M66."
   ],
   "fluidnc": [
    "part",
    "Only with digital inputs (digitalN_pin) set up in config.yaml."
   ]
  }
 },
 {
  "code": "#5400",
  "aliases": [
   "#5401",
   "#5402",
   "#5403"
  ],
  "name": "Current Tool and Its Offsets",
  "category": "params",
  "modal": null,
  "desc": "#5400 is the number of the tool in the spindle. #5401 / #5402 / #5403 are the tool offsets in effect for X / Y / Z - #5403 is the tool length offset.",
  "syntax": "#5400 | #5403",
  "params": {},
  "example": "(PRINT, T#5400 length offset is #5403)",
  "tips": null,
  "keywords": [
   "tool",
   "tool number",
   "tool offset",
   "tool length",
   "tlo",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "part",
    "ncSender works out #5400 (the tool number); the offsets #5401-#5403 are not available."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#<_nc_last_tlo>",
  "aliases": [
   "#<_rc_trigger_mach_z>"
  ],
  "name": "Measured Tool Length (tool-changer plugins)",
  "category": "params",
  "modal": null,
  "desc": "Set by the tool-changer plugins during $TLS: the machine Z at which the tool touched the tool setter. The next line, G43.1 Z[#<_nc_last_tlo>], makes it the tool length offset. Manual Tool Changer calls the same value #<_rc_trigger_mach_z>.",
  "syntax": "#<_nc_last_tlo> = [#5063 + #<_cur_wcs_z_ofs>]",
  "params": {},
  "example": "#<_nc_last_tlo> = [#5063 + #<_cur_wcs_z_ofs>]\nG43.1 Z[#<_nc_last_tlo>]",
  "tips": "Part of the plugin's tool-measuring sequence (turn on \"show macro commands\" in the plugin to see it). The value stays in the controller until it restarts.",
  "keywords": [
   "tool length",
   "tlo",
   "tls",
   "tool setter",
   "rapidchange",
   "pneumatic",
   "manual tool change",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no parameters - ncSender keeps the value itself."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#<_nc_ref_tlo>",
  "aliases": [
   "#<_nc_lib_ok>"
  ],
  "name": "Remembered Z-Zero Tool Height (tool-changer plugins)",
  "category": "params",
  "modal": null,
  "desc": "The tool setter height of the tool you set Z0 with, remembered so the next tool can be measured against it and your Z zero stays put (see ZERO_KEEP_START). Pneumatic ATC also sets #<_nc_lib_ok> to 1 when that height agrees with the length stored in the tool library, so it can skip measuring again.",
  "syntax": "#<_nc_ref_tlo> = #<_nc_last_tlo>",
  "params": {},
  "example": "G10 L2 P[#5220] Z[#<_cur_wcs_z_ofs> - #<_nc_ref_tlo>]",
  "tips": null,
  "keywords": [
   "tool length",
   "reference",
   "zero keep",
   "z zero",
   "rapidchange",
   "pneumatic",
   "manual tool change",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no parameters - ncSender keeps the value itself."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#<_cur_wcs_z_ofs>",
  "aliases": [
   "#<_ofs_idx>"
  ],
  "name": "Z Offset of the Active Work System (tool-changer plugins)",
  "category": "params",
  "modal": null,
  "desc": "Scratch values the tool-changer plugins use while measuring a tool. #<_ofs_idx> is the number of the parameter that holds the active work system's Z offset (#5223 for G54, #5243 for G55 ...), and #<_cur_wcs_z_ofs> is that offset. Adding it to the probe result turns a work-coordinate Z into a machine Z.",
  "syntax": "#<_ofs_idx> = [#5220 * 20 + 5203]\n#<_cur_wcs_z_ofs> = #[#<_ofs_idx>]",
  "params": {},
  "example": "#<_ofs_idx> = [#5220 * 20 + 5203]\n#<_cur_wcs_z_ofs> = #[#<_ofs_idx>]\n#<_nc_last_tlo> = [#5063 + #<_cur_wcs_z_ofs>]",
  "tips": null,
  "keywords": [
   "work offset",
   "wcs",
   "tool length",
   "tls",
   "rapidchange",
   "pneumatic",
   "manual tool change",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no parameters - ncSender keeps the value itself."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "#<return_units>",
  "aliases": [
   "#<return_spov>"
  ],
  "name": "Units and Override to Put Back (tool-changer plugins)",
  "category": "params",
  "modal": null,
  "desc": "Tool-changer plugins work in millimetres with the spindle override switched off, whatever your program uses. Before they start they save your units in #<return_units> (20 for inches, 21 for mm) and whether the spindle override was on in #<return_spov>, and restore both when the change is done.",
  "syntax": "#<return_units> = [20 + #<_metric>] ... G[#<return_units>]",
  "params": {},
  "example": "#<return_units> = [20 + #<_metric>]\nG21\n(... tool change ...)\nG[#<return_units>]",
  "tips": null,
  "keywords": [
   "units",
   "restore",
   "override",
   "tool change",
   "g20",
   "g21",
   "m51",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "part",
    "#<return_units> works (ncSender keeps it). #<return_spov> is not used - plugins leave the override lines out on Grbl."
   ],
   "fluidnc": [
    "part",
    "#<return_units> works. #<return_spov> is not used - plugins leave the override lines out, as FluidNC has no M51."
   ]
  }
 },
 {
  "code": "#<_rcatc_ir>",
  "aliases": [],
  "name": "Last Tool Sensor Reading (Rapid Change ATC)",
  "category": "params",
  "modal": null,
  "desc": "Rapid Change ATC keeps the last reading of its infrared tool sensor here when the sensor is wired to an Aux input. The plugin's dialog reads the input with M66 while the machine is idle and only reports back when the value has changed, so a sensor that sits still does not fill the console.",
  "syntax": "#<_rcatc_ir>",
  "params": {},
  "example": "(PRINT, IR sensor last read #<_rcatc_ir>)",
  "tips": null,
  "keywords": [
   "ir sensor",
   "infrared",
   "tool sensor",
   "rapidchange",
   "atc",
   "m66",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "no",
    "Needs M66 - Grbl has no controller inputs."
   ],
   "fluidnc": [
    "part",
    "Only with digital inputs set up in config.yaml."
   ]
  }
 },
 {
  "code": "#<_rca_ok>",
  "aliases": [],
  "name": "Tool Sensor Check Passed (RapidChangeATC Air)",
  "category": "params",
  "modal": null,
  "desc": "A flag RapidChangeATC Air sets while it loads a tool. Its tool sensor is on the wireless board, so ncSender reads it with (DONGLE_WAIT:...) instead of the controller. The plugin sets #<_rca_ok> to 1, checks that the nut blocks the sensor at the first height, and sets it to 0 if that check fails and the spindle is sent to the Manual Loading Area. The move down to the second height only happens while it is still 1.",
  "syntax": "#<_rca_ok> = 1 ... o300 IF [#<_rca_ok> EQ 1]",
  "params": {},
  "example": "#<_rca_ok> = 1\n(DONGLE_WAIT:ncrapidchange:ir=1:0:2:else)\n(DONGLE_ELSE)\n#<_rca_ok> = 0\n(DONGLE_END)\no300 IF [#<_rca_ok> EQ 1]\nG53 G0 Z-52\no300 ENDIF",
  "tips": "Part of the plugin's tool-change sequence (turn on \"show macro commands\" in the plugin to see it); nothing you set yourself.",
  "keywords": [
   "tool sensor",
   "ir sensor",
   "rapidchange air",
   "wireless",
   "atc",
   "tool change",
   "parameter",
   "variable"
  ],
  "support": {
   "grbl": [
    "ncs",
    "Grbl has no parameters - ncSender keeps the value itself."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 }
];
var SETTINGS_DB = [
 {
  "code": "$0",
  "name": "Step pulse time",
  "desc": "SLB-EXT default: 5 microseconds. Sets time length per step. Minimum 2 microseconds. This needs to be reduced from the default value of 10 when max. step rates exceed approximately 80 kHz.",
  "keywords": [
   "invert",
   "pulse",
   "signal",
   "step",
   "stepper",
   "time"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1 (default 10 µs).",
   "fluidnc": "Not a numbered setting on FluidNC - set stepping: pulse_us in config.yaml."
  }
 },
 {
  "code": "$1",
  "name": "Step idle delay",
  "desc": "SLB-EXT default: 254 milliseconds. Sets a short hold delay when stopping to let dynamics settle before disabling steppers. Value 255 keeps motors enabled.",
  "keywords": [
   "delay",
   "idle",
   "invert",
   "signal",
   "step",
   "stepper"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1 (default 25 ms; 255 keeps the motors on).",
   "fluidnc": "Not a numbered setting on FluidNC - set stepping: idle_ms in config.yaml."
  }
 },
 {
  "code": "$2",
  "name": "Step pulse invert",
  "desc": "SLB-EXT default: X: OFF Y: OFF Z: OFF A: OFF (0). Inverts the step signals (active low).",
  "keywords": [
   "invert",
   "pulse",
   "signal",
   "step",
   "stepper"
  ],
  "ctrl": {
   "grbl": "Same per-axis mask on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set the :low attribute on an axis's step_pin in config.yaml."
  }
 },
 {
  "code": "$3",
  "name": "Step direction invert",
  "desc": "SLB-EXT default: X: OFF Y: ON Z: ON A: OFF (6). Inverts the direction signals (active low).",
  "keywords": [
   "direction",
   "invert",
   "signal",
   "step",
   "stepper"
  ],
  "ctrl": {
   "grbl": "Same per-axis mask on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set the :low attribute on an axis's direction_pin in config.yaml."
  }
 },
 {
  "code": "$4",
  "name": "Invert stepper enable pin(s)",
  "desc": "SLB-EXT default: X: ON Y: ON Z: ON A: ON (15). Inverts the stepper driver enable signals. Most drivers uses active low enable requiring inversion. NOTE: If the stepper drivers shares the same enable signal only X is used.",
  "keywords": [
   "enable",
   "invert",
   "pin",
   "signal",
   "stepper"
  ],
  "ctrl": {
   "grbl": "On Grbl 1.1 this is one on/off switch (0 or 1) for all axes, not a per-axis mask.",
   "fluidnc": "Not a numbered setting on FluidNC - set the :low / :high attribute on each motor's disable_pin in config.yaml."
  }
 },
 {
  "code": "$5",
  "name": "Invert limit pins",
  "desc": "SLB-EXT default: X: ON Y: ON Z: ON A: ON (15). Inverts the axis limit input signals.",
  "keywords": [
   "invert",
   "limit",
   "pins",
   "signal",
   "stepper"
  ],
  "ctrl": {
   "grbl": "On Grbl 1.1 this is one on/off switch (0 or 1) for all limit pins, not a per-axis mask.",
   "fluidnc": "Not a numbered setting on FluidNC - set the :low attribute on each limit pin in config.yaml."
  }
 },
 {
  "code": "$6",
  "name": "Invert probe pin",
  "desc": "SLB-EXT default: Enabled (1). Inverts the probe input pin signal.",
  "keywords": [
   "invert",
   "pin",
   "probe",
   "signal",
   "stepper"
  ],
  "ctrl": {
   "grbl": "Same on/off switch on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set the :low attribute on the probe pin in config.yaml."
  }
 },
 {
  "code": "$7",
  "name": "Deprecated",
  "desc": "Deprecated",
  "keywords": [
   "deprecated"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$8",
  "name": "Ganged axes direction invert",
  "desc": "SLB-EXT default: Disabled (0). Inverts the direction signals for the second motor used for ganged axes. NOTE: This inversion will be applied in addition to the inversion from setting $3.",
  "keywords": [
   "axes",
   "direction",
   "ganged",
   "invert",
   "signal",
   "stepper"
  ]
 },
 {
  "code": "$9",
  "name": "PWM Spindle",
  "desc": "SLB-EXT default: Enable: ON RPM controls spindle en signal: OFF (1). Enable: Controls PWM output availability. RPM controls spindle enable signal: When M3 or M4 is active, S > 0 turns on spindle enable and S0 turns it off.",
  "keywords": [
   "invert",
   "pwm",
   "signal",
   "spindle",
   "stepper"
  ],
  "tips": "Four options, added together: Enable (1), RPM controls spindle enable signal (2), Disable laser mode capability (4), Enable ramping (8). Firmware built for more than one spindle adds Ignore on/off delays (16). From grblHAL build 20261202, \"Disable laser mode capability\" also decides whether the laser offset ($770 / $771) applies to this output: tick it for an output that is not a laser."
 },
 {
  "code": "$10",
  "name": "Status report options",
  "desc": "SLB-EXT default: Position in machine coords: ON Buffer state: ON Line numbers: ON Feed & speed: ON Pin state: ON Work coord offset: ON Overrides: ON Probe coords: ON Buffer sync on WCO change: ON Parser state: OFF Alarm substatus: OFF Run substatus: OFF (511). Specifies optional data included in status reports. If Run substatus is enabled it may be used for simple probe protection. NOTE: Parser state will be sent separately after the status report and only on changes.",
  "tips": "Newer grblHAL adds three more options after Run substatus: Enable when homing (4096), Distance-to-go (8192) and Extended (16384). Extended, new in build 20261015, lets the controller report extra data such as which probe (probe, tool setter or second probe) is triggered.",
  "keywords": [
   "options",
   "report",
   "status"
  ],
  "ctrl": {
   "grbl": "Grbl 1.1 has only two options: 1 = report machine position (MPos; without it, work position WPos), 2 = include buffer state. Add them together; default 1.",
   "fluidnc": "Same two options as Grbl 1.1 (1 = MPos, 2 = buffer state). A real FluidNC setting ($Report/Status), so $10= works."
  }
 },
 {
  "code": "$11",
  "name": "Junction deviation",
  "desc": "SLB-EXT default: 0.010 mm. Sets how fast Grbl travels through consecutive motions. Lower value slows it down.",
  "keywords": [
   "deviation",
   "junction"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set junction_deviation_mm in config.yaml."
  }
 },
 {
  "code": "$12",
  "name": "Arc tolerance",
  "desc": "SLB-EXT default: 0.002 mm. Sets the G2 and G3 arc tracing accuracy based on radial error. Beware: A very small value may effect performance.",
  "keywords": [
   "arc",
   "tolerance"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set arc_tolerance_mm in config.yaml."
  }
 },
 {
  "code": "$13",
  "name": "Report in inches",
  "desc": "SLB-EXT default: Disabled (0). Enables inch units when returning any position and rate value that is not a settings value.",
  "keywords": [
   "inches",
   "report"
  ],
  "tips": "With grblHAL, ncSender 2.0.253 and later turns the inch reports back into mm itself, so its readouts stay right with $13=1 and your setting is left alone.",
  "ctrl": {
   "grbl": "Same on/off switch on Grbl 1.1. ncSender converts inch reports back to mm for you.",
   "fluidnc": "$13=1 / $13=0 switches inch reporting, as on Grbl. ncSender does not convert FluidNC's inch reports, so leave it at 0."
  }
 },
 {
  "code": "$14",
  "name": "Invert control pins",
  "desc": "SLB-EXT default: Reset: OFF Feed hold: ON Cycle start: ON Safety door: ON EStop: OFF (14). Inverts the control signals (active low). NOTE: Block delete, Optional stop, EStop and Probe connected are optional signals, availability is driver dependent.",
  "keywords": [
   "control",
   "invert",
   "pins"
  ]
 },
 {
  "code": "$15",
  "name": "Invert coolant pins",
  "desc": "SLB-EXT default: Flood: OFF Mist: OFF (0). Inverts the coolant and mist signals (active low).",
  "keywords": [
   "coolant",
   "invert",
   "pins"
  ]
 },
 {
  "code": "$16",
  "name": "Invert spindle signals",
  "desc": "SLB-EXT default: Spindle en: OFF Spindle dir: OFF PWM: OFF (0). Inverts the spindle on, counterclockwise and PWM signals (active low). NOTE: A hard reset of the controller is required after changing this setting.",
  "keywords": [
   "invert",
   "signals",
   "spindle"
  ]
 },
 {
  "code": "$17",
  "name": "Pullup disable control pins",
  "desc": "SLB-EXT default: Reset: OFF Feed hold: OFF Cycle start: OFF Safety door: OFF EStop: OFF (0). Disable the control signals pullup resistors. Potentially enables pulldown resistor if available. NOTE: Block delete, Optional stop and EStop are optional signals, availability is driver dependent.",
  "keywords": [
   "control",
   "disable",
   "pins",
   "pullup"
  ]
 },
 {
  "code": "$18",
  "name": "Pullup disable limit pins",
  "desc": "SLB-EXT default: X: OFF Y: OFF Z: OFF A: OFF (0). Disable the limit signals pullup resistors. Potentially enables pulldown resistor if available.",
  "keywords": [
   "disable",
   "limit",
   "pins",
   "pullup"
  ]
 },
 {
  "code": "$19",
  "name": "Pullup disable probe pin",
  "desc": "SLB-EXT default: Disabled (0). Disable the probe signal pullup resistor. Potentially enables pulldown resistor if available.",
  "keywords": [
   "disable",
   "pin",
   "probe",
   "pullup"
  ]
 },
 {
  "code": "$20",
  "name": "Soft limits enable",
  "desc": "SLB-EXT default: Disabled (0). Enables soft limits checks within machine travel and sets alarm when exceeded. Requires homing.",
  "keywords": [
   "enable",
   "homing",
   "limits",
   "soft"
  ],
  "ctrl": {
   "grbl": "On/off (0 or 1) on Grbl 1.1, and needs homing turned on ($22=1) - Grbl refuses soft limits without it.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change soft_limits: true on each axis there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$21",
  "name": "Hard limits enable",
  "desc": "SLB-EXT default: Enable: OFF Strict mode: OFF (0). When enabled immediately halts motion and throws an alarm when a limit switch is triggered. In strict mode only homing is possible when a switch is engaged.",
  "keywords": [
   "enable",
   "hard",
   "homing",
   "limits"
  ],
  "ctrl": {
   "grbl": "On/off (0 or 1) on Grbl 1.1 - there is no strict mode.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change the limit pins and hard_limits: true on the motors there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$22",
  "name": "Homing cycle",
  "desc": "SLB-EXT default: Enable: OFF Single axis commands: OFF Homing on startup: OFF Set machine origin: OFF Two switches share one input: OFF Allow manual: OFF Override locks: OFF Keep homed status on reset: OFF (0). Enables homing cycle. Requires limit switches on axes to be automatically homed. When `Enable single axis commands` is checked, single axis homing can be performed by $H<axis letter> commands. When `Allow manual` is checked, axes not homed automatically may be homed manually by $H or $H<axis letter> commands. `Override locks` is for allowing a soft reset to disable `Homing on startup required`.",
  "keywords": [
   "cycle",
   "homing",
   "limits"
  ],
  "ctrl": {
   "grbl": "On/off (0 or 1) on Grbl 1.1. The extra grblHAL options (single-axis $HX, homing at startup, machine origin at 0) are compile-time choices there, not bits here.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change each axis's homing: cycle there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$23",
  "name": "Homing direction invert",
  "desc": "SLB-EXT default: X: ON Y: ON Z: OFF A: ON (11). Homing searches for a switch in the positive direction. Set axis bit to search in negative direction.",
  "keywords": [
   "direction",
   "homing",
   "invert",
   "limits"
  ],
  "ctrl": {
   "grbl": "Same per-axis mask on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change each axis's homing: positive_direction there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$24",
  "name": "Homing locate feed rate",
  "desc": "SLB-EXT default: 150 mm/min. Feed rate to slowly engage limit switch to determine its location accurately.",
  "keywords": [
   "feed",
   "homing",
   "limits",
   "locate",
   "rate"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set each axis's homing: feed_mm_per_min in config.yaml."
  }
 },
 {
  "code": "$25",
  "name": "Homing search seek rate",
  "desc": "SLB-EXT default: 4300 mm/min. Seek rate to quickly find the limit switch before the slower locating phase.",
  "keywords": [
   "homing",
   "limits",
   "rate",
   "search",
   "seek"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set each axis's homing: seek_mm_per_min in config.yaml."
  }
 },
 {
  "code": "$26",
  "name": "Homing switch debounce delay",
  "desc": "SLB-EXT default: 25 milliseconds. Sets a short delay between phases of homing cycle to let a switch debounce.",
  "keywords": [
   "debounce",
   "delay",
   "homing",
   "limits",
   "switch"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set each axis's homing: settle_ms in config.yaml."
  }
 },
 {
  "code": "$27",
  "name": "Homing switch pull-off distance",
  "desc": "SLB-EXT default: 1.5 mm. Retract distance after triggering switch to disengage it. Homing will fail if switch isn't cleared.",
  "keywords": [
   "distance",
   "homing",
   "limits",
   "off",
   "pull",
   "switch"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set pulloff_mm on each axis's motor in config.yaml."
  }
 },
 {
  "code": "$28",
  "name": "G73 retract distance",
  "desc": "SLB-EXT default: 0.1 mm. G73 retract distance (for chip breaking drilling).",
  "keywords": [
   "distance",
   "retract"
  ]
 },
 {
  "code": "$29",
  "name": "Pulse delay",
  "desc": "SLB-EXT default: 0 microseconds. Step pulse delay. Normally leave this at 0 as there is an implicit delay on direction changes when AMASS is active.",
  "keywords": [
   "delay",
   "invert",
   "pulse",
   "signal",
   "stepper"
  ]
 },
 {
  "code": "$30",
  "name": "Maximum spindle speed",
  "desc": "SLB-EXT default: 24000 RPM. Maximum spindle speed, can be overridden by spindle plugins.",
  "keywords": [
   "maximum",
   "speed",
   "spindle"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1 (default 1000 RPM).",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change the top of the spindle's speed_map there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$31",
  "name": "Minimum spindle speed",
  "desc": "SLB-EXT default: 7500 RPM. Minimum spindle speed, can be overridden by spindle plugins.",
  "keywords": [
   "minimum",
   "speed",
   "spindle"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Not a numbered setting on FluidNC - set the bottom of the spindle's speed_map in config.yaml."
  }
 },
 {
  "code": "$32",
  "name": "Mode of operation",
  "desc": "SLB-EXT default: Normal (0). Laser mode: consecutive G1/2/3 commands will not halt when spindle speed is changed. Lathe mode: allows use of G7, G8, G96 and G97.",
  "keywords": [
   "mode",
   "operation",
   "spindle"
  ],
  "ctrl": {
   "grbl": "On Grbl 1.1 this is just laser mode on/off (0 or 1) - there is no lathe mode.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change the spindle type (a Laser spindle turns it on) there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$33",
  "name": "Spindle PWM frequency",
  "desc": "SLB-EXT default: 1000 Hz. Spindle PWM frequency.",
  "keywords": [
   "frequency",
   "pwm",
   "spindle"
  ]
 },
 {
  "code": "$34",
  "name": "Spindle PWM off value",
  "desc": "SLB-EXT default: 0 percent. Spindle PWM off value in percent (duty cycle).",
  "keywords": [
   "off",
   "pwm",
   "spindle",
   "value"
  ]
 },
 {
  "code": "$35",
  "name": "Spindle PWM min value",
  "desc": "SLB-EXT default: 0 percent. Spindle PWM min value in percent (duty cycle).",
  "keywords": [
   "min",
   "pwm",
   "spindle",
   "value"
  ]
 },
 {
  "code": "$36",
  "name": "Spindle PWM max value",
  "desc": "SLB-EXT default: 100 percent. Spindle PWM max value in percent (duty cycle).",
  "keywords": [
   "max",
   "pwm",
   "spindle",
   "value"
  ]
 },
 {
  "code": "$37",
  "name": "Steppers de-energize",
  "desc": "SLB-EXT default: X: OFF Y: OFF Z: OFF A: OFF (0). Specifies which steppers not to disable when stopped.",
  "keywords": [
   "energize",
   "invert",
   "signal",
   "stepper",
   "steppers"
  ]
 },
 {
  "code": "$38",
  "name": "Spindle pulses per revolution (PPR)",
  "desc": "Spindle encoder pulses per revolution.",
  "keywords": [
   "spindle",
   "pulses",
   "per",
   "revolution",
   "ppr"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$39",
  "name": "Enable legacy RT commands",
  "desc": "SLB-EXT default: Enabled (1). Enables \"normal\" processing of ?, ! and ~ characters when part of $-setting or comment. If disabled then they are added to the input string instead.",
  "keywords": [
   "commands",
   "enable",
   "invert",
   "legacy",
   "signal",
   "stepper"
  ]
 },
 {
  "code": "$40",
  "name": "Limit jog commands",
  "desc": "SLB-EXT default: Enabled (1). Limit jog commands to machine limits for homed axes.",
  "keywords": [
   "commands",
   "jog",
   "limit"
  ]
 },
 {
  "code": "$41",
  "name": "Parking cycle",
  "desc": "SLB-EXT default: Enable: ON Parking override control: OFF Deactivate upon init: OFF (1). Enables parking cycle, requires parking axis homed.",
  "keywords": [
   "cycle",
   "parking"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$42",
  "name": "Parking axis",
  "desc": "SLB-EXT default: Z (2). Define which axis that performs the parking motion.",
  "keywords": [
   "axis",
   "parking"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$43",
  "name": "Homing passes",
  "desc": "SLB-EXT default: 1. Number of homing passes. Minimum 1, maximum 128.",
  "keywords": [
   "homing",
   "limits",
   "passes"
  ]
 },
 {
  "code": "$44",
  "name": "Axes homing, first pass",
  "desc": "SLB-EXT default: X: OFF Y: OFF Z: ON A: OFF (4). Axes to home in first pass.",
  "keywords": [
   "axes",
   "first",
   "homing",
   "limits",
   "pass"
  ]
 },
 {
  "code": "$45",
  "name": "Axes homing, second pass",
  "desc": "SLB-EXT default: X: ON Y: ON Z: OFF A: OFF (3). Axes to home in second pass.",
  "keywords": [
   "axes",
   "homing",
   "limits",
   "pass",
   "second"
  ]
 },
 {
  "code": "$46",
  "name": "Axes homing, third pass",
  "desc": "SLB-EXT default: X: OFF Y: OFF Z: OFF A: OFF (0). Axes to home in third pass.",
  "keywords": [
   "axes",
   "homing",
   "limits",
   "pass",
   "third"
  ]
 },
 {
  "code": "$47",
  "name": "Axes homing, fourth pass",
  "desc": "SLB-EXT default: X: OFF Y: OFF Z: OFF A: OFF (0). Axes to home in fourth pass.",
  "keywords": [
   "axes",
   "fourth",
   "homing",
   "limits",
   "pass"
  ]
 },
 {
  "code": "$48",
  "name": "Axes homing, fifth phase",
  "desc": "Axes to home in fifth phase.",
  "keywords": [
   "axes",
   "homing",
   "fifth",
   "phase"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$49",
  "name": "Axes homing, sixth phase",
  "desc": "Axes to home in sixth phase.",
  "keywords": [
   "axes",
   "homing",
   "sixth",
   "phase"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$56",
  "name": "Parking pull-out distance",
  "desc": "SLB-EXT default: 5 mm. Spindle pull-out and plunge distance in mm.Incremental distance.",
  "keywords": [
   "distance",
   "out",
   "parking",
   "pull"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$57",
  "name": "Parking pull-out rate",
  "desc": "SLB-EXT default: 100 mm/min. Spindle pull-out/plunge slow feed rate in mm/min.",
  "keywords": [
   "out",
   "parking",
   "pull",
   "rate"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$58",
  "name": "Parking target",
  "desc": "SLB-EXT default: -5 mm. Parking axis target. In mm, as machine coordinate [-max_travel, 0].",
  "keywords": [
   "parking",
   "target"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$59",
  "name": "Parking fast rate",
  "desc": "SLB-EXT default: 500 mm/min. Parking fast rate to target after pull-out in mm/min.",
  "keywords": [
   "fast",
   "parking",
   "rate"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$60",
  "name": "End program actions",
  "desc": "SLB-EXT default: Enabled (1). What the controller puts back when a program ends with M2 or M30. Restore overrides (1): feed, rapid and spindle overrides go back to 100 %. Restore G54 (2): the work coordinate system goes back to G54. Add the numbers for both.",
  "tips": "Called \"Restore overrides\" (on / off only) before grblHAL build 20261029 - older firmware has just the first option and always goes back to G54.",
  "keywords": [
   "overrides",
   "restore"
  ]
 },
 {
  "code": "$61",
  "name": "Safety door options",
  "desc": "SLB-EXT default: Ignore when idle: ON Keep coolant state: ON (3). Enable this if it is desirable to open the safety door when in IDLE mode (eg. for jogging).",
  "keywords": [
   "door",
   "options",
   "safety"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$62",
  "name": "Sleep enable",
  "desc": "SLB-EXT default: Disabled (0). Enable sleep mode.",
  "keywords": [
   "enable",
   "sleep"
  ]
 },
 {
  "code": "$63",
  "name": "Feed hold actions",
  "desc": "SLB-EXT default: Disable laser: ON Restore spindle and coolant state: ON (3). Actions taken during feed hold and on resume from feed hold. Disable laser during hold (1), Restore spindle and coolant state on resume (2), Set RPM to minimum during hold (4) - add the numbers for the ones you want.",
  "tips": "\"Set RPM to minimum\" slows the spindle to its lowest speed (normally stopped) while held and is new in grblHAL build 20260813. It is ignored for a laser running in M4.",
  "keywords": [
   "actions",
   "feed",
   "hold"
  ]
 },
 {
  "code": "$64",
  "name": "Force init alarm",
  "desc": "SLB-EXT default: Disabled (0). Starts Grbl in alarm mode after a cold reset.",
  "keywords": [
   "alarm",
   "force",
   "init"
  ]
 },
 {
  "code": "$65",
  "name": "Probing feed override",
  "desc": "SLB-EXT default: Disabled (0). Allow feed override during probing.",
  "keywords": [
   "feed",
   "override",
   "probing"
  ]
 },
 {
  "code": "$66",
  "name": "Spindle linearisation, 1st point",
  "desc": "Comma separated list of values: RPM_MIN, RPM_LINE_A1, RPM_LINE_B1, set to blank to disable.",
  "keywords": [
   "spindle",
   "linearisation",
   "point"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$67",
  "name": "Spindle linearisation, 2nd point",
  "desc": "Comma separated list of values: RPM_POINT12, RPM_LINE_A2, RPM_LINE_B2, set to blank to disable.",
  "keywords": [
   "spindle",
   "linearisation",
   "point"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$68",
  "name": "Spindle linearisation, 3rd point",
  "desc": "Comma separated list of values: RPM_POINT23, RPM_LINE_A3, RPM_LINE_B3, set to blank to disable.",
  "keywords": [
   "spindle",
   "linearisation",
   "point"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$69",
  "name": "Spindle linearisation, 4th point",
  "desc": "Comma separated list of values: RPM_POINT34, RPM_LINE_A4, RPM_LINE_B4, set to blank to disable.",
  "keywords": [
   "spindle",
   "linearisation",
   "point"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$70",
  "name": "Network services",
  "desc": "SLB-EXT default: Telnet: ON Websocket: ON FTP: ON (11). Network services/protocols to enable. NOTE: A hard reset of the controller is required after changing this setting.",
  "keywords": [
   "ethernet",
   "ip",
   "network",
   "services"
  ]
 },
 {
  "code": "$90",
  "name": "Spindle sync P-gain",
  "desc": "Spindle sync P-gain",
  "keywords": [
   "spindle",
   "sync",
   "gain"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$91",
  "name": "Spindle sync I-gain",
  "desc": "Spindle sync I-gain",
  "keywords": [
   "spindle",
   "sync",
   "gain"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$92",
  "name": "Spindle sync D-gain",
  "desc": "Spindle sync D-gain",
  "keywords": [
   "spindle",
   "sync",
   "gain"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$95",
  "name": "Spindle sync PID max I error",
  "desc": "Spindle sync PID max integrator error.",
  "keywords": [
   "spindle",
   "sync",
   "pid",
   "max",
   "error"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$100",
  "name": "X-axis travel resolution",
  "desc": "SLB-EXT default: 800 step/mm. Travel resolution in steps per millimeter.",
  "keywords": [
   "axis",
   "calibration",
   "motion",
   "resolution",
   "steps",
   "travel"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: x: steps_per_mm there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$101",
  "name": "Y-axis travel resolution",
  "desc": "SLB-EXT default: 800 step/mm. Travel resolution in steps per millimeter.",
  "keywords": [
   "axis",
   "calibration",
   "motion",
   "resolution",
   "steps",
   "travel"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: y: steps_per_mm there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$102",
  "name": "Z-axis travel resolution",
  "desc": "SLB-EXT default: 800 step/mm. Travel resolution in steps per millimeter.",
  "keywords": [
   "axis",
   "calibration",
   "motion",
   "resolution",
   "steps",
   "travel"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: z: steps_per_mm there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$103",
  "name": "A-axis travel resolution",
  "desc": "SLB-EXT default: 79.012345679 step/deg. Travel resolution in steps per millimeter.",
  "keywords": [
   "axis",
   "calibration",
   "motion",
   "resolution",
   "steps",
   "travel"
  ],
  "ctrl": {
   "grbl": "Not in Grbl 1.1 - it only has X, Y and Z.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: a: steps_per_mm there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$110",
  "name": "X-axis maximum rate",
  "desc": "SLB-EXT default: 4000 mm/min. Maximum rate. Used as G0 rapid rate.",
  "keywords": [
   "axis",
   "calibration",
   "maximum",
   "motion",
   "rate",
   "steps"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: x: max_rate_mm_per_min there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$111",
  "name": "Y-axis maximum rate",
  "desc": "SLB-EXT default: 4000 mm/min. Maximum rate. Used as G0 rapid rate.",
  "keywords": [
   "axis",
   "calibration",
   "maximum",
   "motion",
   "rate",
   "steps"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: y: max_rate_mm_per_min there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$112",
  "name": "Z-axis maximum rate",
  "desc": "SLB-EXT default: 4000 mm/min. Maximum rate. Used as G0 rapid rate.",
  "keywords": [
   "axis",
   "calibration",
   "maximum",
   "motion",
   "rate",
   "steps"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: z: max_rate_mm_per_min there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$113",
  "name": "A-axis maximum rate",
  "desc": "SLB-EXT default: 8000 deg/min. Maximum rate. Used as G0 rapid rate.",
  "keywords": [
   "axis",
   "calibration",
   "maximum",
   "motion",
   "rate",
   "steps"
  ],
  "ctrl": {
   "grbl": "Not in Grbl 1.1 - it only has X, Y and Z.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: a: max_rate_mm_per_min there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$120",
  "name": "X-axis acceleration",
  "desc": "SLB-EXT default: 750 mm/sec^2. Acceleration. Used for motion planning to not exceed motor torque and lose steps.",
  "keywords": [
   "acceleration",
   "axis",
   "calibration",
   "motion",
   "steps"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: x: acceleration_mm_per_sec2 there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$121",
  "name": "Y-axis acceleration",
  "desc": "SLB-EXT default: 750 mm/sec^2. Acceleration. Used for motion planning to not exceed motor torque and lose steps.",
  "keywords": [
   "acceleration",
   "axis",
   "calibration",
   "motion",
   "steps"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: y: acceleration_mm_per_sec2 there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$122",
  "name": "Z-axis acceleration",
  "desc": "SLB-EXT default: 750 mm/sec^2. Acceleration. Used for motion planning to not exceed motor torque and lose steps.",
  "keywords": [
   "acceleration",
   "axis",
   "calibration",
   "motion",
   "steps"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: z: acceleration_mm_per_sec2 there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$123",
  "name": "A-axis acceleration",
  "desc": "SLB-EXT default: 1000 deg/sec^2. Acceleration. Used for motion planning to not exceed motor torque and lose steps.",
  "keywords": [
   "acceleration",
   "axis",
   "calibration",
   "motion",
   "steps"
  ],
  "ctrl": {
   "grbl": "Not in Grbl 1.1 - it only has X, Y and Z.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: a: acceleration_mm_per_sec2 there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$130",
  "name": "X-axis maximum travel",
  "desc": "SLB-EXT default: 810 mm. Maximum axis travel distance from homing switch. Determines valid machine space for soft-limits and homing search distances.",
  "keywords": [
   "axis",
   "calibration",
   "maximum",
   "motion",
   "steps",
   "travel"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: x: max_travel_mm there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$131",
  "name": "Y-axis maximum travel",
  "desc": "SLB-EXT default: 855 mm. Maximum axis travel distance from homing switch. Determines valid machine space for soft-limits and homing search distances.",
  "keywords": [
   "axis",
   "calibration",
   "maximum",
   "motion",
   "steps",
   "travel"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: y: max_travel_mm there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$132",
  "name": "Z-axis maximum travel",
  "desc": "SLB-EXT default: 120 mm. Maximum axis travel distance from homing switch. Determines valid machine space for soft-limits and homing search distances.",
  "keywords": [
   "axis",
   "calibration",
   "maximum",
   "motion",
   "steps",
   "travel"
  ],
  "ctrl": {
   "grbl": "Same meaning on Grbl 1.1.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: z: max_travel_mm there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$133",
  "name": "A-axis maximum travel",
  "desc": "SLB-EXT default: 0 deg. Maximum axis travel distance from homing switch. Determines valid machine space for soft-limits and homing search distances.",
  "keywords": [
   "axis",
   "calibration",
   "maximum",
   "motion",
   "steps",
   "travel"
  ],
  "ctrl": {
   "grbl": "Not in Grbl 1.1 - it only has X, Y and Z.",
   "fluidnc": "Read-only on FluidNC - it mirrors config.yaml. Change axes: a: max_travel_mm there instead (writing $n= returns a read-only error)."
  }
 },
 {
  "code": "$140",
  "name": "X-axis motor current",
  "desc": "SLB-EXT default: 2800 mA. Motor current in mA (RMS). NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "current",
   "driver",
   "motor",
   "trinamic"
  ]
 },
 {
  "code": "$141",
  "name": "Y-axis motor current",
  "desc": "Motor current in mA (RMS). NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "current",
   "driver",
   "motor",
   "trinamic"
  ]
 },
 {
  "code": "$142",
  "name": "Z-axis motor current",
  "desc": "Motor current in mA (RMS). NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "current",
   "driver",
   "motor",
   "trinamic"
  ]
 },
 {
  "code": "$143",
  "name": "A-axis motor current",
  "desc": "SLB-EXT default: 0. Motor current in mA (RMS). NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "current",
   "driver",
   "motor",
   "trinamic"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$150",
  "name": "X-axis microsteps",
  "desc": "SLB-EXT default: 32 steps. Microsteps per fullstep. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "microsteps",
   "motor",
   "trinamic"
  ]
 },
 {
  "code": "$151",
  "name": "Y-axis microsteps",
  "desc": "Microsteps per fullstep. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "microsteps",
   "motor",
   "trinamic"
  ]
 },
 {
  "code": "$152",
  "name": "Z-axis microsteps",
  "desc": "Microsteps per fullstep. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "microsteps",
   "motor",
   "trinamic"
  ]
 },
 {
  "code": "$153",
  "name": "A-axis microsteps",
  "desc": "SLB-EXT default: 16. Microsteps per fullstep. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "microsteps",
   "motor",
   "trinamic"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$180",
  "name": "X-axis homing locate feed rate",
  "desc": "SLB-EXT default: 150 mm/min. Feed rate to slowly engage limit switch to determine its location accurately. NOTE: Defaults to $24 setting if axis isn't controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "feed",
   "homing",
   "limits",
   "locate",
   "rate"
  ]
 },
 {
  "code": "$181",
  "name": "Y-axis homing locate feed rate",
  "desc": "Feed rate to slowly engage limit switch to determine its location accurately. NOTE: Defaults to $24 setting if axis isn't controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "feed",
   "homing",
   "limits",
   "locate",
   "rate"
  ]
 },
 {
  "code": "$182",
  "name": "Z-axis homing locate feed rate",
  "desc": "Feed rate to slowly engage limit switch to determine its location accurately. NOTE: Defaults to $24 setting if axis isn't controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "feed",
   "homing",
   "limits",
   "locate",
   "rate"
  ]
 },
 {
  "code": "$183",
  "name": "A-axis homing locate feed rate",
  "desc": "Feed rate to slowly engage limit switch to determine its location accurately. NOTE: Defaults to $24 setting if axis isn't controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "feed",
   "homing",
   "limits",
   "locate",
   "rate"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$190",
  "name": "X-axis homing search seek rate",
  "desc": "SLB-EXT default: 4300 mm/min. Seek rate to quickly find the limit switch before the slower locating phase. NOTE: Defaults to $25 setting if axis isn't controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "homing",
   "limits",
   "rate",
   "search",
   "seek"
  ]
 },
 {
  "code": "$191",
  "name": "Y-axis homing search seek rate",
  "desc": "Seek rate to quickly find the limit switch before the slower locating phase. NOTE: Defaults to $25 setting if axis isn't controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "homing",
   "limits",
   "rate",
   "search",
   "seek"
  ]
 },
 {
  "code": "$192",
  "name": "Z-axis homing search seek rate",
  "desc": "Seek rate to quickly find the limit switch before the slower locating phase. NOTE: Defaults to $25 setting if axis isn't controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "homing",
   "limits",
   "rate",
   "search",
   "seek"
  ]
 },
 {
  "code": "$193",
  "name": "A-axis homing search seek rate",
  "desc": "Seek rate to quickly find the limit switch before the slower locating phase. NOTE: Defaults to $25 setting if axis isn't controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "homing",
   "limits",
   "rate",
   "search",
   "seek"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$200",
  "name": "X-axis StallGuard2 fast threshold",
  "desc": "SLB-EXT default: 22. StallGuard threshold for fast (seek) homing phase. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "fast",
   "motor",
   "stallguard",
   "threshold",
   "trinamic"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$201",
  "name": "Y-axis StallGuard2 fast threshold",
  "desc": "StallGuard threshold for fast (seek) homing phase. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "fast",
   "motor",
   "stallguard",
   "threshold",
   "trinamic"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$202",
  "name": "Z-axis StallGuard2 fast threshold",
  "desc": "StallGuard threshold for fast (seek) homing phase. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "fast",
   "motor",
   "stallguard",
   "threshold",
   "trinamic"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$203",
  "name": "A-axis StallGuard2 fast threshold",
  "desc": "StallGuard threshold for fast (seek) homing phase. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "fast",
   "motor",
   "stallguard",
   "threshold",
   "trinamic"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$210",
  "name": "X-axis hold current",
  "desc": "SLB-EXT default: 35 %. Motor current at standstill as a percentage of full current. NOTE: If grblHAL is configured to disable motors on standstill this setting has no use. Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "current",
   "driver",
   "hold",
   "motor",
   "trinamic"
  ]
 },
 {
  "code": "$211",
  "name": "Y-axis hold current",
  "desc": "Motor current at standstill as a percentage of full current. NOTE: If grblHAL is configured to disable motors on standstill this setting has no use. Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "current",
   "driver",
   "hold",
   "motor",
   "trinamic"
  ]
 },
 {
  "code": "$212",
  "name": "Z-axis hold current",
  "desc": "Motor current at standstill as a percentage of full current. NOTE: If grblHAL is configured to disable motors on standstill this setting has no use. Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "current",
   "driver",
   "hold",
   "motor",
   "trinamic"
  ]
 },
 {
  "code": "$213",
  "name": "A-axis hold current",
  "desc": "SLB-EXT default: 50. Motor current at standstill as a percentage of full current. NOTE: If grblHAL is configured to disable motors on standstill this setting has no use. Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "current",
   "driver",
   "hold",
   "motor",
   "trinamic"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$220",
  "name": "X-axis stallGuard2 slow threshold",
  "desc": "SLB-EXT default: 22. StallGuard threshold for slow (feed) homing phase. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "motor",
   "slow",
   "stallguard",
   "threshold",
   "trinamic"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$221",
  "name": "Y-axis stallGuard2 slow threshold",
  "desc": "StallGuard threshold for slow (feed) homing phase. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "motor",
   "slow",
   "stallguard",
   "threshold",
   "trinamic"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$222",
  "name": "Z-axis stallGuard2 slow threshold",
  "desc": "StallGuard threshold for slow (feed) homing phase. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "motor",
   "slow",
   "stallguard",
   "threshold",
   "trinamic"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$223",
  "name": "A-axis stallGuard2 slow threshold",
  "desc": "StallGuard threshold for slow (feed) homing phase. NOTE: Only used for axes controlled by a Trinamic driver.",
  "keywords": [
   "axis",
   "driver",
   "motor",
   "slow",
   "stallguard",
   "threshold",
   "trinamic"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$300",
  "name": "Hostname",
  "desc": "SLB-EXT default: grblHAL. Network hostname. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "ethernet",
   "hostname",
   "ip",
   "network"
  ]
 },
 {
  "code": "$301",
  "name": "IP mode",
  "desc": "SLB-EXT default: Static (0). IP mode. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "ethernet",
   "ip",
   "mode",
   "network"
  ]
 },
 {
  "code": "$302",
  "name": "IP address",
  "desc": "SLB-EXT default: 192.168.5.1. Static IP address. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "address",
   "ethernet",
   "ip",
   "network"
  ]
 },
 {
  "code": "$303",
  "name": "Gateway",
  "desc": "SLB-EXT default: 192.168.5.1. Static gateway address. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "ethernet",
   "gateway",
   "ip",
   "network"
  ]
 },
 {
  "code": "$304",
  "name": "Netmask",
  "desc": "SLB-EXT default: 255.255.255.0. Static netmask. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "ethernet",
   "ip",
   "netmask",
   "network"
  ]
 },
 {
  "code": "$305",
  "name": "Telnet port",
  "desc": "SLB-EXT default: 23. (Raw) Telnet port number listening for incoming connections. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "ethernet",
   "ip",
   "network",
   "port",
   "telnet"
  ]
 },
 {
  "code": "$307",
  "name": "Websocket port",
  "desc": "SLB-EXT default: 80. Websocket port number listening for incoming connections. NOTE: WebUI requires this to be HTTP port number + 1. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "ethernet",
   "ip",
   "network",
   "port",
   "websocket"
  ]
 },
 {
  "code": "$308",
  "name": "FTP port",
  "desc": "SLB-EXT default: 21. FTP port number listening for incoming connections. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "ethernet",
   "ftp",
   "ip",
   "network",
   "port"
  ]
 },
 {
  "code": "$338",
  "name": "Trinamic driver",
  "desc": "SLB-EXT default: X: ON Y: ON Z: ON A: OFF (7). Enable SPI or UART controlled Trinamic drivers for axes.",
  "keywords": [
   "driver",
   "ethernet",
   "ip",
   "motor",
   "network",
   "trinamic"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$339",
  "name": "Sensorless homing",
  "desc": "SLB-EXT default: X: OFF Y: OFF Z: OFF A: OFF (0). Enable sensorless homing for axes. Requires SPI or UART controlled Trinamic drivers.",
  "keywords": [
   "driver",
   "ethernet",
   "homing",
   "ip",
   "motor",
   "network",
   "sensorless",
   "trinamic"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$340",
  "name": "Spindle at speed tolerance",
  "desc": "SLB-EXT default: 0 percent. Spindle at speed tolerance as percentage deviation from programmed speed, set to 0 to disable. If not within tolerance when checked after spindle on delay ($392) alarm 14 is raised.",
  "keywords": [
   "speed",
   "spindle",
   "tolerance"
  ]
 },
 {
  "code": "$341",
  "name": "Tool change mode",
  "desc": "SLB-EXT default: Normal (0). Normal: allows jogging for manual touch off. Set new position manually. Manual touch off: retracts tool axis to home position for tool change, use jogging or $TPW for touch off. Manual touch off @ G59.3: retracts tool axis to home position then to G59.3 position for tool change, use jogging or $TPW for touch off. Automatic touch off @ G59.3: retracts tool axis to home position for tool change, then to G59.3 position for automatic touch off. All modes except \"Normal\" and \"Ignore M6\" returns the tool (controlled point) to original position after touch off.",
  "keywords": [
   "change",
   "mode",
   "probe",
   "tool",
   "tool change",
   "toolchange",
   "touch off"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$342",
  "name": "Tool change probing distance",
  "desc": "SLB-EXT default: 30 mm. Maximum probing distance for automatic or $TPW touch off.",
  "keywords": [
   "change",
   "distance",
   "probe",
   "probing",
   "tool",
   "tool change",
   "toolchange",
   "touch off"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$343",
  "name": "Tool change locate feed rate",
  "desc": "SLB-EXT default: 25 mm/min. Feed rate to slowly engage tool change sensor to determine the tool offset accurately.",
  "keywords": [
   "change",
   "feed",
   "locate",
   "probe",
   "rate",
   "tool",
   "tool change",
   "toolchange",
   "touch off"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$344",
  "name": "Tool change search seek rate",
  "desc": "SLB-EXT default: 200 mm/min. Seek rate to quickly find the tool change sensor before the slower locating phase.",
  "keywords": [
   "change",
   "probe",
   "rate",
   "search",
   "seek",
   "tool",
   "tool change",
   "toolchange",
   "touch off"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$345",
  "name": "Tool change probe pull-off rate",
  "desc": "SLB-EXT default: 200 mm/min. Pull-off rate for the retract move before the slower locating phase.",
  "keywords": [
   "change",
   "off",
   "probe",
   "pull",
   "rate",
   "tool",
   "tool change",
   "toolchange",
   "touch off"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$346",
  "name": "Restore position after M6",
  "desc": "SLB-EXT default: Enabled (1). When set the spindle is moved so that the controlled point (tool tip) is the same as before the M6 command, if not the spindle is only moved to the Z home position.",
  "keywords": [
   "after",
   "position",
   "probe",
   "restore",
   "tool change",
   "toolchange",
   "touch off"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$347",
  "name": "Dual axis length fail",
  "desc": "(percent) Dual axis length fail in percent of axis max travel.",
  "keywords": [
   "dual",
   "axis",
   "length",
   "fail"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$348",
  "name": "Dual axis length fail min",
  "desc": "(mm) Dual axis length fail minimum distance.",
  "keywords": [
   "dual",
   "axis",
   "length",
   "fail",
   "min"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$349",
  "name": "Dual axis length fail max",
  "desc": "(mm) Dual axis length fail maximum distance.",
  "keywords": [
   "dual",
   "axis",
   "length",
   "fail",
   "max"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$370",
  "name": "Invert I/O Port inputs",
  "desc": "SLB-EXT default: (0). Invert IOPort inputs.",
  "keywords": [
   "inputs",
   "invert",
   "port"
  ]
 },
 {
  "code": "$372",
  "name": "Invert I/O Port outputs",
  "desc": "SLB-EXT default: (0). Invert IOPort output.",
  "keywords": [
   "invert",
   "outputs",
   "port"
  ]
 },
 {
  "code": "$374",
  "name": "Modbus baud rate",
  "desc": "SLB-EXT default: 19200 (3).",
  "keywords": [
   "baud",
   "modbus",
   "rate",
   "rs485",
   "vfd"
  ]
 },
 {
  "code": "$375",
  "name": "Modbus RX timeout",
  "desc": "SLB-EXT default: 50 milliseconds.",
  "keywords": [
   "modbus",
   "rs485",
   "timeout",
   "vfd"
  ]
 },
 {
  "code": "$376",
  "name": "Rotational axes",
  "desc": "SLB-EXT default: A-Axis: ON (1).",
  "keywords": [
   "axes",
   "rotational"
  ]
 },
 {
  "code": "$384",
  "name": "Disable G92 persistence",
  "desc": "SLB-EXT default: Disabled (0). Disables save/restore of G92 offset to non-volatile storage (NVS).",
  "keywords": [
   "disable",
   "persistence"
  ]
 },
 {
  "code": "$392",
  "name": "Spindle on delay",
  "desc": "SLB-EXT default: 11 s. Delay to allow spindle to spin up after safety door is opened. Up to 60 s from grblHAL build 20260824 (20 s before).",
  "keywords": [
   "delay",
   "spindle"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$393",
  "name": "Coolant on delay",
  "desc": "SLB-EXT default: 1 s. Delay to allow coolant to restart after safety door is opened.",
  "keywords": [
   "coolant",
   "delay"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$394",
  "name": "Spindle on delay",
  "desc": "How long the controller waits after M3 or M4 for the spindle to come up to speed before it moves on: 0 for no wait, or 0.5 to 60 seconds (20 s at most before grblHAL build 20260824). With a spindle that reports its speed, it is the time allowed to reach that speed before alarm 14.",
  "keywords": [
   "spindle",
   "delay",
   "spin up",
   "spinup",
   "on delay"
  ],
  "tips": "The matching wait after M5 is $539, Spindle off delay."
 },
 {
  "code": "$395",
  "name": "Default spindle",
  "desc": "SLB-EXT default: SLB_SPINDLE (0). Spindle selected on startup.",
  "keywords": [
   "default",
   "laser",
   "spindle"
  ]
 },
 {
  "code": "$398",
  "name": "Planner buffer blocks",
  "desc": "SLB-EXT default: 128. Number of blocks in the planner buffer. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "blocks",
   "buffer",
   "planner"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$399",
  "name": "CAN bus baud rate",
  "desc": "CAN bus baud rate",
  "keywords": [
   "can",
   "bus",
   "baud",
   "rate"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$450",
  "name": "Button 1 action",
  "desc": "SLB-EXT default: Cycle start (1). Assign a real-time action to button 1, or run your own macro g-code.",
  "keywords": [
   "action",
   "button",
   "macro"
  ]
 },
 {
  "code": "$451",
  "name": "Button 2 action",
  "desc": "SLB-EXT default: Pause (2). Assign a real-time action to button 2, or run your own macro g-code.",
  "keywords": [
   "action",
   "button",
   "macro"
  ]
 },
 {
  "code": "$452",
  "name": "Button 3 action",
  "desc": "SLB-EXT default: Halt (4). Assign a real-time action to button 3, or run your own macro g-code.",
  "keywords": [
   "action",
   "button",
   "macro"
  ]
 },
 {
  "code": "$453",
  "name": "Button 1 macro",
  "desc": "SLB-EXT default: G4P0. Macro content, limited to 127 characters. Separate lines with the vertical bar character |.",
  "keywords": [
   "action",
   "button",
   "macro"
  ]
 },
 {
  "code": "$454",
  "name": "Button 2 macro",
  "desc": "SLB-EXT default: G4P0. Macro content, limited to 127 characters. Separate lines with the vertical bar character |.",
  "keywords": [
   "action",
   "button",
   "macro"
  ]
 },
 {
  "code": "$455",
  "name": "Button 3 macro",
  "desc": "SLB-EXT default: G4P0. Macro content, limited to 127 characters. Separate lines with the vertical bar character |.",
  "keywords": [
   "action",
   "button",
   "macro"
  ]
 },
 {
  "code": "$456",
  "name": "Aux output 0 trigger",
  "desc": "SLB-EXT default: Spindle/Laser enable (0). A second, more common action can be assigned to trigger this output. M62/63 P# is always available as a buffered on/off or M64/65 P# as an immediate on/off.",
  "keywords": [
   "action",
   "aux",
   "button",
   "macro",
   "output",
   "trigger"
  ]
 },
 {
  "code": "$457",
  "name": "Aux output 1 trigger",
  "desc": "SLB-EXT default: Flood enable (2). A second, more common action can be assigned to trigger this output. M62/63 P# is always available as a buffered on/off or M64/65 P# as an immediate on/off.",
  "keywords": [
   "action",
   "aux",
   "button",
   "macro",
   "output",
   "trigger"
  ]
 },
 {
  "code": "$458",
  "name": "Aux output 2 trigger",
  "desc": "SLB-EXT default: Spindle/Laser enable (0). A second, more common action can be assigned to trigger this output. M62/63 P# is always available as a buffered on/off or M64/65 P# as an immediate on/off.",
  "keywords": [
   "action",
   "aux",
   "button",
   "macro",
   "output",
   "trigger"
  ]
 },
 {
  "code": "$459",
  "name": "Aux output 3 trigger",
  "desc": "SLB-EXT default: Flood enable (2). A second, more common action can be assigned to trigger this output. M62/63 P# is always available as a buffered on/off or M64/65 P# as an immediate on/off.",
  "keywords": [
   "action",
   "aux",
   "button",
   "macro",
   "output",
   "trigger"
  ]
 },
 {
  "code": "$462",
  "name": "Run/stop register",
  "desc": "SLB-EXT default: 8192 decimal. MODVFD register for run/stop.",
  "keywords": [
   "modbus",
   "register",
   "rs485",
   "run",
   "stop",
   "vfd"
  ]
 },
 {
  "code": "$463",
  "name": "Frequency set register",
  "desc": "SLB-EXT default: 8193 decimal. MODVFD register to set frequency.",
  "keywords": [
   "frequency",
   "modbus",
   "register",
   "rs485",
   "set",
   "vfd"
  ]
 },
 {
  "code": "$464",
  "name": "Frequency get register",
  "desc": "SLB-EXT default: 8451 decimal. MODVFD register to get frequency.",
  "keywords": [
   "frequency",
   "get",
   "modbus",
   "register",
   "rs485",
   "vfd"
  ]
 },
 {
  "code": "$465",
  "name": "Run CW command",
  "desc": "SLB-EXT default: 18 decimal. MODVFD command word for CW.",
  "keywords": [
   "command",
   "modbus",
   "rs485",
   "run",
   "vfd"
  ]
 },
 {
  "code": "$466",
  "name": "Run CCW command",
  "desc": "SLB-EXT default: 34 decimal. MODVFD command word for CCW.",
  "keywords": [
   "ccw",
   "command",
   "modbus",
   "rs485",
   "run",
   "vfd"
  ]
 },
 {
  "code": "$467",
  "name": "Stop command",
  "desc": "SLB-EXT default: 1 decimal. MODVFD command word for stop.",
  "keywords": [
   "command",
   "modbus",
   "rs485",
   "stop",
   "vfd"
  ]
 },
 {
  "code": "$468",
  "name": "RPM input multiplier",
  "desc": "SLB-EXT default: 50. MODVFD RPM value multiplier for programming RPM.",
  "keywords": [
   "input",
   "modbus",
   "multiplier",
   "rpm",
   "rs485",
   "vfd"
  ]
 },
 {
  "code": "$469",
  "name": "RPM input divider",
  "desc": "SLB-EXT default: 60. MODVFD RPM value divider for programming RPM.",
  "keywords": [
   "divider",
   "input",
   "modbus",
   "rpm",
   "rs485",
   "vfd"
  ]
 },
 {
  "code": "$470",
  "name": "RPM output multiplier",
  "desc": "SLB-EXT default: 60. MODVFD RPM value multiplier for reading RPM.",
  "keywords": [
   "modbus",
   "multiplier",
   "output",
   "rpm",
   "rs485",
   "vfd"
  ]
 },
 {
  "code": "$471",
  "name": "RPM output divider",
  "desc": "SLB-EXT default: 100. MODVFD RPM value divider for reading RPM.",
  "keywords": [
   "divider",
   "modbus",
   "output",
   "rpm",
   "rs485",
   "vfd"
  ]
 },
 {
  "code": "$478",
  "name": "Spindle 2 Modbus address",
  "desc": "SLB-EXT default: 3. Spindle 2 Modbus address.",
  "keywords": [
   "address",
   "modbus",
   "rs485",
   "spindle",
   "vfd"
  ]
 },
 {
  "code": "$479",
  "name": "Spindle 3 Modbus address",
  "desc": "SLB-EXT default: 4. Spindle 3 Modbus address.",
  "keywords": [
   "address",
   "modbus",
   "rs485",
   "spindle",
   "vfd"
  ]
 },
 {
  "code": "$481",
  "name": "Autoreport interval",
  "desc": "SLB-EXT default: 0 ms. Interval the real time report will be sent, set to 0 to disable. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "autoreport",
   "interval"
  ]
 },
 {
  "code": "$482",
  "name": "Timezone offset",
  "desc": "Offset in hours from UTC.",
  "keywords": [
   "timezone",
   "offset"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$484",
  "name": "Unlock required after E-stop",
  "desc": "SLB-EXT default: Enabled (1). If set, unlock (by sending $X) is required after resetting a cleared E-Stop condition.",
  "keywords": [
   "after",
   "required",
   "stop",
   "unlock"
  ]
 },
 {
  "code": "$485",
  "name": "Keep tool number over reboot",
  "desc": "Keep tool number over reboot",
  "keywords": [
   "keep",
   "tool",
   "number",
   "over",
   "reboot"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$486",
  "name": "Lock coordinate systems",
  "desc": "SLB-EXT default: G59.1: OFF G59.2: OFF G59.3: OFF (0). Lock coordinate systems against accidental changes.",
  "keywords": [
   "coordinate",
   "lock",
   "systems"
  ]
 },
 {
  "code": "$487",
  "name": "PWM2 spindle on port",
  "desc": "On/off aux port.",
  "keywords": [
   "pwm",
   "spindle",
   "port"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$488",
  "name": "PWM2 spindle direction port",
  "desc": "Direction aux port, set to -1 if not required.",
  "keywords": [
   "pwm",
   "spindle",
   "direction",
   "port"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$489",
  "name": "PWM2 spindle PWM port",
  "desc": "Spindle analog aux port. Must be PWM capable!",
  "keywords": [
   "pwm",
   "spindle",
   "port"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$511",
  "name": "Spindle 1",
  "desc": "SLB-EXT default: SLB_LASER (7). Spindle to use as spindle 1. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "laser",
   "spindle"
  ]
 },
 {
  "code": "$512",
  "name": "Spindle 2",
  "desc": "SLB-EXT default: MODVFD (5). Spindle to use as spindle 2. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "laser",
   "spindle"
  ]
 },
 {
  "code": "$513",
  "name": "Spindle 3",
  "desc": "SLB-EXT default: Disabled (8). Spindle to use as spindle 3. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "laser",
   "spindle"
  ]
 },
 {
  "code": "$519",
  "name": "Encoder spindle",
  "desc": "Specifies which spindle has the encoder attached.",
  "keywords": [
   "encoder",
   "spindle"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$520",
  "name": "Spindle 0 tool number start",
  "desc": "SLB-EXT default: 0. Start of tool numbers for selecting spindle 0 (default spindle). Normally leave this at 0.",
  "keywords": [
   "laser",
   "number",
   "spindle",
   "start",
   "tool"
  ]
 },
 {
  "code": "$521",
  "name": "Spindle 1 tool number start",
  "desc": "SLB-EXT default: 0. Start of tool numbers for selecting spindle 1.",
  "keywords": [
   "laser",
   "number",
   "spindle",
   "start",
   "tool"
  ]
 },
 {
  "code": "$522",
  "name": "Spindle 2 tool number start",
  "desc": "SLB-EXT default: 0. Start of tool numbers for selecting spindle 2.",
  "keywords": [
   "laser",
   "number",
   "spindle",
   "start",
   "tool"
  ]
 },
 {
  "code": "$523",
  "name": "Spindle 3 tool number start",
  "desc": "SLB-EXT default: 0. Start of tool numbers for selecting spindle 3.",
  "keywords": [
   "laser",
   "number",
   "spindle",
   "start",
   "tool"
  ]
 },
 {
  "code": "$534",
  "name": "Output NGC debug messages",
  "desc": "Example: (debug, metric mode: #<_metric>, coord system: #5220)",
  "keywords": [
   "output",
   "ngc",
   "debug",
   "messages"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$536",
  "name": "LED strip 1 length",
  "desc": "Number of LEDS in strip 1.",
  "keywords": [
   "led",
   "strip",
   "length"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$537",
  "name": "LED strip 2 length",
  "desc": "Number of LEDS in strip 2.",
  "keywords": [
   "led",
   "strip",
   "length"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$538",
  "name": "Fast rotary go to G28",
  "desc": "Fast rotary go to G28",
  "keywords": [
   "fast",
   "rotary"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$539",
  "name": "Spindle off delay",
  "desc": "How long the controller waits after M5 for the spindle to stop before it moves on: 0 for no wait, or 0.5 to 60 seconds (20 s at most before grblHAL build 20260824).",
  "keywords": [
   "spindle",
   "off",
   "delay"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$650",
  "name": "Chopper toff",
  "desc": "SLB-EXT default: 1. Off time. Duration of slow decay phase as a multiple of system clock periods: NCLK= 24 + (32 x TOFF). This will limit the maximum chopper frequency (0-15). 0: MOSFETs shut off, driver disabled. 1: Use with TBL of minimum 24 clocks.",
  "keywords": [
   "chopper",
   "toff"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$651",
  "name": "Chopper tbl",
  "desc": "SLB-EXT default: 1. Blanking time interval in system clock periods (0-3 = 16,24,36,54). Needs to cover the switching event and the duration of the ringing on the sense resistor.",
  "keywords": [
   "chopper",
   "tbl"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$652",
  "name": "Chopper chm",
  "desc": "SLB-EXT default: 0. Chopper mode. Affects HDEC, HEND, and HSTRT parameters. 0: Standard mode (SpreadCycle). 1: Constant TOFF with fast decay time. Fast decay is after on time. Fast decay time is also terminated when the negative nominal current is reached.",
  "keywords": [
   "chm",
   "chopper"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$653",
  "name": "Chopper hstr",
  "desc": "SLB-EXT default: 2. CHM=0: Hysteresis start, offset from HEND (0-7 = 1-8). To be effective, HEND+HSTRT must be ≤15. CHM=1: Fast decay time. Three least-significant bits of the duration of the fast decay phase. The MSB is HDEC0. Fast decay time is a multiple of system clock periods: NCLK= 32 x (HDEC0+HSTRT).",
  "keywords": [
   "chopper",
   "hstr"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$654",
  "name": "Chopper hend",
  "desc": "SLB-EXT default: 8. Can be either negative, zero, or positive, 0-15 = -3 to 12. CHM=0: Hysteresis end (low). Sets the hysteresis end value after a number of decrements, used for the hysteresis chopper and controlled by HDEC. HSTRT+HEND must be less than 16. 1/512 adds to the current setting. CHM=1: Sine wave offset. A positive offset corrects for zero crossing error. 1/512 adds to the absolute value of each sine wave entry.",
  "keywords": [
   "chopper",
   "hend"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$655",
  "name": "Chopper hdec",
  "desc": "SLB-EXT default: 0. CHM=0: Hysteresis decrement interval period in system clock periods. Determines the slope of the hysteresis during on time from fast to very slow (0-3 = 16,32,48,64). CHM=1: Fast decay mode.",
  "keywords": [
   "chopper",
   "hdec"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$656",
  "name": "Chopper rndtf",
  "desc": "SLB-EXT default: 1. Change from fixed to randomized TOFF times, by dNCLK= -24 to +6 clocks. Only for CHM=1.",
  "keywords": [
   "chopper",
   "rndtf"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$657",
  "name": "THRESH",
  "desc": "SLB-EXT default: 22. StallGuard threshold.",
  "keywords": [
   "thresh"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$658",
  "name": "CoolStep semin",
  "desc": "SLB-EXT default: 7. Lower CoolStep threshold. If the SG value falls below SEMIN x 32, the coil current scaling factor is increased (0-15). 0: CoolStep disabled.",
  "keywords": [
   "coolstep",
   "semin"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$659",
  "name": "CoolStep seup",
  "desc": "SLB-EXT default: 3. Number of increments of the coil current each time SG is sampled below the lower threshold (0-3 = 1,2,4,8).",
  "keywords": [
   "coolstep",
   "seup"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$660",
  "name": "CoolStep semax",
  "desc": "SLB-EXT default: 0. Upper CoolStep threshold offset from lower threshold. If SG is sampled above (SEMIN+SEMAX+1)x32 enough times, the coil current scaling factor is decremented (0-15).",
  "keywords": [
   "coolstep",
   "semax"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$661",
  "name": "CoolStep sedn",
  "desc": "SLB-EXT default: 3. Number of times SG must be sampled above the upper threshold before the coil current is decremented (0-3 = 32,8,2,1).",
  "keywords": [
   "coolstep",
   "sedn"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$662",
  "name": "CoolStep seimin",
  "desc": "SLB-EXT default: 0. Minimum CoolStep current as a factor of the set motor current. 0: 1/2, 1: 1/4",
  "keywords": [
   "coolstep",
   "seimin"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$663",
  "name": "drvconf_reg",
  "desc": "SLB-EXT default: 41759. DRVCONF register defaults 0xA31F. All protections enabled.",
  "keywords": [
   "drvconf",
   "reg"
  ],
  "tips": "Sienci marks this as advanced - supported, but change with care."
 },
 {
  "code": "$664",
  "name": "Ring pixels",
  "desc": "SLB-EXT default: 0. Number of individual pixels or LEDs connected. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "led",
   "lights",
   "pixels",
   "ring"
  ]
 },
 {
  "code": "$665",
  "name": "Rail pixels",
  "desc": "SLB-EXT default: 1. Number of individual pixels or LEDs connected. Include the onboard LED. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "led",
   "lights",
   "pixels",
   "rail"
  ]
 },
 {
  "code": "$666",
  "name": "Using add-ons",
  "desc": "SLB-EXT default: (0). Sienci specific capability flags.",
  "keywords": [
   "add",
   "ons",
   "using"
  ],
  "tips": "Sienci marks this as currently unused on the SLB - it may still apply on the SLB-EXT; run $ES to check your build."
 },
 {
  "code": "$668",
  "name": "Invert TLS input",
  "desc": "SLB-EXT default: Enabled (1). Invert the TLS input ahead of the OR function. ~Controller reset required for setting change to take effect~",
  "keywords": [
   "input",
   "invert",
   "tls"
  ]
 },
 {
  "code": "$671",
  "name": "Invert home inputs",
  "desc": "Inverts the axis home input signals.",
  "keywords": [
   "invert",
   "home",
   "inputs"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$673",
  "name": "Coolant on delay",
  "desc": "(s) Delay to allow coolant to start. 0 or 0.5 - 20s.",
  "keywords": [
   "coolant",
   "delay"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$676",
  "name": "Reset actions",
  "desc": "Controls actions taken on a soft reset.",
  "keywords": [
   "reset",
   "actions"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$680",
  "name": "Stepper enable delay",
  "desc": "(ms) Delay from stepper enable to first step output. The driver typically adds ~2ms to this.",
  "keywords": [
   "stepper",
   "enable",
   "delay"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$681",
  "name": "ModBus serial format",
  "desc": "ModBus serial format",
  "keywords": [
   "modbus",
   "serial",
   "format"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$683",
  "name": "ATCi plugin options",
  "desc": "Plugin default: all off (0). Sienci ATCi firmware plugin. Enable (1) turns on the keepout zone around the tool rack set by $684-$687. Monitor Rack Presence (2) only enforces the zone while the rack sensor sees the rack installed. Monitor TC Macro (4) drops the zone automatically while the firmware's own tool change macro runs. Add the values together.",
  "keywords": [
   "atci",
   "keepout",
   "sienci",
   "rack",
   "atc",
   "enable"
  ],
  "tips": "M960 P0 / P1 turns enforcement off and on at run time without changing this setting. ncSender plugins such as QuickCut (surfacing) read the zone to work around it. On the SLB-Lite the rack sensor is read through the board's input expander (input 0) instead of Aux Input 7."
 },
 {
  "code": "$684",
  "name": "ATCi keepout X min",
  "desc": "Plugin default: 10 mm. Lower X edge of the keepout zone around the tool rack, in machine coordinates. With $685-$687 it forms the rectangle the spindle can't enter while the zone is enforced.",
  "keywords": [
   "atci",
   "keepout",
   "x min",
   "rack",
   "zone"
  ]
 },
 {
  "code": "$685",
  "name": "ATCi keepout Y min",
  "desc": "Plugin default: 10 mm. Lower Y edge of the keepout zone around the tool rack, in machine coordinates.",
  "keywords": [
   "atci",
   "keepout",
   "y min",
   "rack",
   "zone"
  ]
 },
 {
  "code": "$686",
  "name": "ATCi keepout X max",
  "desc": "Plugin default: 50 mm. Upper X edge of the keepout zone around the tool rack, in machine coordinates. If min and max are entered the wrong way round the plugin swaps them.",
  "keywords": [
   "atci",
   "keepout",
   "x max",
   "rack",
   "zone"
  ]
 },
 {
  "code": "$687",
  "name": "ATCi keepout Y max",
  "desc": "Plugin default: 50 mm. Upper Y edge of the keepout zone around the tool rack, in machine coordinates.",
  "keywords": [
   "atci",
   "keepout",
   "y max",
   "rack",
   "zone"
  ]
 },
 {
  "code": "$700",
  "name": "Subroutine options",
  "desc": "Enable prescan for internal M98 subroutines.",
  "keywords": [
   "subroutine",
   "options"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$701",
  "name": "Rotary options",
  "desc": "Two switches for rotary (A, B, C) axes. Fix feedrate (1): when a move turns a rotary axis and moves a linear axis together, the feed is worked out as inverse time so the cut does not crawl or race. Revert metric conversion (2): undoes the inch-to-mm conversion on rotary moves in G20, since degrees are not inches. Add the numbers for both; default 0.",
  "keywords": [
   "rotary",
   "a axis",
   "4th axis",
   "feed rate",
   "inverse time",
   "degrees",
   "inches"
  ],
  "tips": "New in grblHAL build 20260811 - before that \"Fix feedrate\" could only be chosen when the firmware was compiled."
 },
 {
  "code": "$703",
  "name": "MPG auto report interval",
  "desc": "How often, in milliseconds, the controller sends a status report to a pendant (MPG) on its own: 25 to 1000, or 0 for never (the pendant then has to ask). Needs a restart of the controller to take effect.",
  "keywords": [
   "mpg",
   "pendant",
   "handwheel",
   "status report",
   "interval",
   "auto report"
  ],
  "tips": "New in grblHAL build 20260928 and marked as lightly tested there."
 },
 {
  "code": "$709",
  "name": "PWM2 spindle options",
  "desc": "Options for the secondary PWM spindle output (PWM2, the SLB-EXT laser channel).",
  "keywords": [
   "laser",
   "options",
   "pwm",
   "pwm2",
   "spindle"
  ],
  "tips": "Four options, added together: Enable (1), RPM controls spindle enable signal (2), Disable laser mode capability (4), Enable ramping (8). Firmware built for more than one spindle adds Ignore on/off delays (16). From grblHAL build 20261202, \"Disable laser mode capability\" also decides whether the laser offset ($770 / $771) applies to this output: tick it for an output that is not a laser."
 },
 {
  "code": "$716",
  "name": "PWM2 spindle signals invert",
  "desc": "Inverts the PWM2 (laser) enable, counterclockwise and PWM signals (active low). Hard reset required after changing.",
  "keywords": [
   "invert",
   "laser",
   "pwm",
   "pwm2",
   "signals",
   "spindle"
  ],
  "tips": "On older SLB 5.0.x firmware this lived at $743 (Invert laser signals)."
 },
 {
  "code": "$720",
  "name": "MPG baud rate",
  "desc": "Speed of the serial port a pendant (MPG) is wired to: 0 = 38400, 1 = 115200 (default), 2 = 230400, 3 = 460800, 4 = 576000, 5 = 921600. It has to match the pendant.",
  "keywords": [
   "mpg",
   "pendant",
   "handwheel",
   "baud",
   "serial",
   "uart"
  ],
  "tips": "New in grblHAL build 20260905; only on boards with a pendant port. $722-$729 are set aside for pendant plugins."
 },
 {
  "code": "$730",
  "name": "Maximum laser power",
  "desc": "SLB-EXT default: 255. Maximum S word power for laser.",
  "keywords": [
   "laser",
   "maximum",
   "power",
   "pwm"
  ]
 },
 {
  "code": "$731",
  "name": "Minimum laser power",
  "desc": "SLB-EXT default: 0. Minimum S word power for laser.",
  "keywords": [
   "laser",
   "minimum",
   "power",
   "pwm"
  ]
 },
 {
  "code": "$733",
  "name": "Laser PWM frequency",
  "desc": "SLB-EXT default: 1000 Hz. Laser PWM frequency.",
  "keywords": [
   "frequency",
   "laser",
   "pwm"
  ]
 },
 {
  "code": "$734",
  "name": "Laser PWM off value",
  "desc": "SLB-EXT default: 0 percent. Laser PWM off value in percent (duty cycle).",
  "keywords": [
   "laser",
   "off",
   "pwm",
   "value"
  ]
 },
 {
  "code": "$735",
  "name": "Laser PWM min value",
  "desc": "SLB-EXT default: 0 percent. Laser PWM min value in percent (duty cycle).",
  "keywords": [
   "laser",
   "min",
   "pwm",
   "value"
  ]
 },
 {
  "code": "$736",
  "name": "Laser PWM max value",
  "desc": "SLB-EXT default: 100 percent. Laser PWM max value in percent (duty cycle).",
  "keywords": [
   "laser",
   "max",
   "pwm",
   "value"
  ]
 },
 {
  "code": "$737",
  "name": "PWM2 spindle linearisation, 1st point",
  "desc": "Comma separated list of values: RPM_MIN, RPM_LINE_A1, RPM_LINE_B1, set to blank to disable.",
  "keywords": [
   "pwm",
   "spindle",
   "linearisation",
   "point"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$738",
  "name": "PWM2 spindle linearisation, 2nd point",
  "desc": "Comma separated list of values: RPM_POINT12, RPM_LINE_A2, RPM_LINE_B2, set to blank to disable.",
  "keywords": [
   "pwm",
   "spindle",
   "linearisation",
   "point"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$739",
  "name": "PWM2 spindle linearisation, 3rd point",
  "desc": "Comma separated list of values: RPM_POINT23, RPM_LINE_A3, RPM_LINE_B3, set to blank to disable.",
  "keywords": [
   "pwm",
   "spindle",
   "linearisation",
   "point"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$740",
  "name": "PWM2 spindle linearisation, 4th point",
  "desc": "Comma separated list of values: RPM_POINT34, RPM_LINE_A4, RPM_LINE_B4, set to blank to disable.",
  "keywords": [
   "pwm",
   "spindle",
   "linearisation",
   "point"
  ],
  "tips": "Core grblHAL setting - only present if your firmware build includes the feature. The reference flags whether your controller has it."
 },
 {
  "code": "$742",
  "name": "Motor warning inputs enable",
  "desc": "Enables the external stepper driver warning inputs per motor (SLB-EXT external drivers report warnings before faulting).",
  "keywords": [
   "alarm",
   "driver",
   "enable",
   "fault",
   "inputs",
   "motor",
   "warning"
  ],
  "tips": "Current Main_grblHAL numbering. On older SLB 5.0.x firmware $742 was the Laser Y offset - that is now $771."
 },
 {
  "code": "$743",
  "name": "Invert motor warning inputs",
  "desc": "Inverts the motor warning input signals (active low).",
  "keywords": [
   "alarm",
   "driver",
   "fault",
   "inputs",
   "invert",
   "motor",
   "warning"
  ],
  "tips": "On older SLB 5.0.x firmware $743 was Invert laser signals - that is now $716."
 },
 {
  "code": "$744",
  "name": "Motor fault inputs enable",
  "desc": "Enables the external stepper driver fault/alarm inputs per motor. A fault triggers an alarm and halts the machine.",
  "keywords": [
   "alarm",
   "driver",
   "enable",
   "fault",
   "inputs",
   "motor"
  ]
 },
 {
  "code": "$745",
  "name": "Invert motor fault inputs",
  "desc": "Inverts the motor fault input signals (active low).",
  "keywords": [
   "alarm",
   "driver",
   "fault",
   "inputs",
   "invert",
   "motor"
  ]
 },
 {
  "code": "$750",
  "name": "Macro 0 content",
  "desc": "G-code for aux-input macro 0. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $760) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$751",
  "name": "Macro 1 content",
  "desc": "G-code for aux-input macro 1. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $761) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$752",
  "name": "Macro 2 content",
  "desc": "G-code for aux-input macro 2. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $762) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$753",
  "name": "Macro 3 content",
  "desc": "G-code for aux-input macro 3. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $763) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$754",
  "name": "Macro 4 content",
  "desc": "G-code for aux-input macro 4. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $764) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$755",
  "name": "Macro 5 content",
  "desc": "G-code for aux-input macro 5. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $765) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$756",
  "name": "Macro 6 content",
  "desc": "G-code for aux-input macro 6. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $766) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$757",
  "name": "Macro 7 content",
  "desc": "G-code for aux-input macro 7. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $767) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$758",
  "name": "Macro 8 content",
  "desc": "G-code for aux-input macro 8. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $768) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$759",
  "name": "Macro 9 content",
  "desc": "G-code for aux-input macro 9. Separate lines with the vertical bar character |. Runs when the assigned aux input (set by $769) triggers; controller must be Idle.",
  "keywords": [
   "action",
   "aux input",
   "content",
   "macro"
  ]
 },
 {
  "code": "$760",
  "name": "Macro 0 trigger port",
  "desc": "Aux input port number that triggers macro 0 (content in $750). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$761",
  "name": "Macro 1 trigger port",
  "desc": "Aux input port number that triggers macro 1 (content in $751). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$762",
  "name": "Macro 2 trigger port",
  "desc": "Aux input port number that triggers macro 2 (content in $752). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$763",
  "name": "Macro 3 trigger port",
  "desc": "Aux input port number that triggers macro 3 (content in $753). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$764",
  "name": "Macro 4 trigger port",
  "desc": "Aux input port number that triggers macro 4 (content in $754). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$765",
  "name": "Macro 5 trigger port",
  "desc": "Aux input port number that triggers macro 5 (content in $755). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$766",
  "name": "Macro 6 trigger port",
  "desc": "Aux input port number that triggers macro 6 (content in $756). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$767",
  "name": "Macro 7 trigger port",
  "desc": "Aux input port number that triggers macro 7 (content in $757). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$768",
  "name": "Macro 8 trigger port",
  "desc": "Aux input port number that triggers macro 8 (content in $758). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$769",
  "name": "Macro 9 trigger port",
  "desc": "Aux input port number that triggers macro 9 (content in $759). Set to -1 to disable. The pin must be interrupt-capable.",
  "keywords": [
   "action",
   "aux input",
   "macro",
   "port",
   "trigger"
  ]
 },
 {
  "code": "$770",
  "name": "Laser X offset",
  "desc": "Laser offset from the spindle on the X axis, applied when switching between spindle and laser so files stay aligned. Pairs with gSender Spindle/Laser offset settings.",
  "keywords": [
   "alignment",
   "laser",
   "offset",
   "pwm"
  ],
  "tips": "Moved here in Main_grblHAL firmware - older SLB 5.0.x used $741. From grblHAL build 20261202 the shift happens when you switch between a laser and a non-laser spindle, whichever of the two is the default (it goes the opposite way when the laser is the default). Switching between two outputs that can both be lasers moves nothing - if one of them is not a laser, tick \"Disable laser mode capability\" for it in $9 or $709."
 },
 {
  "code": "$771",
  "name": "Laser Y offset",
  "desc": "Laser offset from the spindle on the Y axis.",
  "keywords": [
   "alignment",
   "laser",
   "offset",
   "pwm"
  ],
  "tips": "Moved here in Main_grblHAL firmware - older SLB 5.0.x used $742. When the shift is applied changed in grblHAL build 20261202 - see $770."
 },
 {
  "code": "$772",
  "name": "Laser offset options",
  "desc": "What happens to your work position when the laser offset ($770 / $771) is applied on a switch between spindle and laser. Keep new position (0): the machine shifts by the offset and the work position readout changes with it. Update G92 on spindle change (1): a G92 offset is adjusted as well, so the work position reads the same for both and a file lines up under either.",
  "keywords": [
   "laser",
   "offset",
   "options",
   "pwm"
  ]
 }
];
var SYSTEM_DB = [
 {
  "code": "$$",
  "name": "View settings",
  "desc": "Prints every numbered setting and its current value. On grblHAL, $<n> prints just one setting ($110) and $$=<n> prints that setting's name, unit, range and description.",
  "syntax": "$$ | $<n> | $$=<n>",
  "example": "$$=110",
  "keywords": [
   "settings",
   "list",
   "view",
   "dump",
   "one setting",
   "describe"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "part",
    "Lists only the Grbl-style numbers FluidNC mirrors from config.yaml; $S lists its own settings."
   ]
  }
 },
 {
  "code": "$#",
  "name": "View G-code parameters",
  "desc": "Shows WCS offsets (G54-G59.3), G28/G30 positions, G92 offset, tool length offset and last probe result (PRB). $#=<number or name> prints a single parameter instead, for example $#=5063 (last probe Z) or $#=_tool_offset - ncSender sends that one itself to learn whether the loaded tool has been measured.",
  "syntax": "$# | $#=<number> | $#=<name>",
  "example": "$#=5063",
  "keywords": [
   "parameters",
   "offsets",
   "probe result",
   "wcs",
   "prb",
   "one parameter",
   "tool offset"
  ],
  "support": {
   "grbl": [
    "part",
    "$# works. Of the single-parameter form only $#=_tool_offset gets an answer (from ncSender); the others are dropped."
   ],
   "fluidnc": [
    "yes",
    "$#=<n> is answered by ncSender - FluidNC itself only has the full $# list."
   ]
  }
 },
 {
  "code": "$G",
  "name": "View parser state",
  "desc": "Shows the active modal G-codes (motion mode, WCS, plane, units, distance mode...), plus current T, F and S.",
  "keywords": [
   "parser",
   "state",
   "modal",
   "active modes"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$I",
  "name": "Build info",
  "desc": "Prints the firmware build/version string and enabled options. On grblHAL, $I+ prints the extended version with everything the firmware reports about itself.",
  "syntax": "$I | $I+",
  "example": "$I",
  "keywords": [
   "build",
   "version",
   "info",
   "firmware",
   "board",
   "plugins"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$N",
  "name": "View startup blocks",
  "desc": "Shows the G-code lines run automatically at startup ($N0=, $N1= to set).",
  "keywords": [
   "startup",
   "blocks",
   "boot"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "no",
    "No startup blocks - use startup_line0 / startup_line1 under macros: in config.yaml."
   ]
  }
 },
 {
  "code": "$X",
  "name": "Kill alarm lock",
  "desc": "Unlocks the machine from an alarm state without homing. Position may be unknown afterward — use with caution.",
  "keywords": [
   "unlock",
   "alarm",
   "kill",
   "reset alarm"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$C",
  "name": "Check G-code mode",
  "desc": "Toggles check mode: the controller reads and checks every line it is sent but does not move, start the spindle or switch coolant — a dry run that turns up errors before you cut. Send $C again to leave check mode; Grbl and grblHAL reset themselves on the way out.",
  "syntax": "$C",
  "example": "$C\n(send or run the program)\n$C",
  "tips": "Probing and tool-change sequences can't really be tested this way — they depend on the machine actually moving.",
  "keywords": [
   "check",
   "check mode",
   "dry run",
   "verify",
   "simulate",
   "test program"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$H",
  "name": "Run homing cycle",
  "desc": "Homes all configured axes per $22/$44-$47. $HX / $HY / $HZ home a single axis (grblHAL). Note: with the Rapid Change ATC or Manual Tool Changer plugin installed and \"perform TLS after home\" enabled, the plugin expands $H so that after homing, if a tool is loaded but has no length offset yet, an automatic $TLS probe cycle runs.",
  "keywords": [
   "home",
   "homing",
   "cycle",
   "tls after home"
  ],
  "support": {
   "grbl": [
    "part",
    "$H only - single-axis $HX / $HY / $HZ only if compiled in."
   ],
   "fluidnc": [
    "yes",
    "$HX, $HY, $HZ (and $HA …) home one axis."
   ]
  }
 },
 {
  "code": "$J=",
  "name": "Jog",
  "desc": "Executes a jog move, e.g. $J=G91 X10 F1000. Jogs don't alter the G-code parser state and can be cancelled instantly (0x85).",
  "keywords": [
   "jog",
   "jogging",
   "move",
   "manual"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$SLP",
  "name": "Sleep",
  "desc": "Puts the controller to sleep (steppers and spindle off). Wake with a soft reset. Requires $62=1.",
  "keywords": [
   "sleep",
   "power down"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$TLR",
  "name": "Set tool length reference",
  "desc": "Tool change protocol: records the current tool offset as the job's reference after probing the first tool.",
  "keywords": [
   "tool length",
   "reference",
   "toolsetter",
   "tool change"
  ],
  "support": {
   "grbl": [
    "no",
    "Part of grblHAL's tool-change protocol only."
   ],
   "fluidnc": [
    "no",
    "Part of grblHAL's tool-change protocol only."
   ]
  }
 },
 {
  "code": "$TPW",
  "name": "Tool probe workpiece",
  "desc": "Tool change protocol: probes the new tool to compute its dynamic offset. Available in tool change modes 1 and 2.",
  "keywords": [
   "tool probe",
   "toolsetter",
   "tool change"
  ],
  "support": {
   "grbl": [
    "no",
    "Part of grblHAL's tool-change protocol only."
   ],
   "fluidnc": [
    "no",
    "Part of grblHAL's tool-change protocol only."
   ]
  }
 },
 {
  "code": "$EA",
  "name": "Enumerate alarms",
  "desc": "Lists every alarm code with its description — decode alarm numbers here.",
  "keywords": [
   "alarms",
   "codes",
   "enumerate",
   "list"
  ],
  "support": {
   "grbl": [
    "no",
    "Not in Grbl 1.1."
   ],
   "fluidnc": [
    "ncs",
    "ncSender sends FluidNC's $A (alarm list) for you."
   ]
  }
 },
 {
  "code": "$EE",
  "name": "Enumerate errors",
  "desc": "Lists every error code with its description — decode error:NN messages here.",
  "keywords": [
   "errors",
   "codes",
   "enumerate",
   "list"
  ],
  "support": {
   "grbl": [
    "no",
    "Not in Grbl 1.1."
   ],
   "fluidnc": [
    "no",
    "ncSender doesn't pass it on - use FluidNC's $E."
   ]
  }
 },
 {
  "code": "$ES",
  "aliases": [
   "$ESH",
   "$ESG"
  ],
  "name": "Enumerate settings",
  "desc": "Lists every setting the build supports with type, range, unit and description — the authoritative settings reference for YOUR controller. $ESH and $ESG give the same list laid out for sender programs: ncSender reads $ESH to build its Firmware tab.",
  "syntax": "$ES | $ESH | $ESG",
  "keywords": [
   "settings",
   "enumerate",
   "describe",
   "list"
  ],
  "support": {
   "grbl": [
    "no",
    "Not in Grbl 1.1 - $$ lists the values."
   ],
   "fluidnc": [
    "no",
    "ncSender doesn't pass it on - use $S (settings) or $CD (config)."
   ]
  }
 },
 {
  "code": "$EG",
  "name": "Enumerate setting groups",
  "desc": "Lists the hierarchy of setting groups.",
  "keywords": [
   "groups",
   "settings",
   "enumerate"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "grblHAL only."
   ]
  }
 },
 {
  "code": "$pins",
  "name": "Enumerate pins",
  "desc": "Lists processor pin assignments — which MCU pin does what.",
  "keywords": [
   "pins",
   "mapping",
   "enumerate"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "Use FluidNC's $GD."
   ]
  }
 },
 {
  "code": "$pinstate",
  "name": "Pin states",
  "desc": "Shows the live state of auxiliary pins — great for debugging wiring.",
  "keywords": [
   "pins",
   "state",
   "debug",
   "aux"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "ncSender doesn't pass it on - use FluidNC's $GD."
   ]
  }
 },
 {
  "code": "$SPINDLES",
  "aliases": [
   "$SPINDLESH"
  ],
  "name": "Enumerate spindles",
  "desc": "Lists configured spindles and their numbers (for M104 P selection on multi-spindle setups).",
  "keywords": [
   "spindles",
   "enumerate",
   "list",
   "dual spindle"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "grblHAL only."
   ]
  }
 },
 {
  "code": "$F",
  "name": "List files",
  "desc": "Lists G-code files in the current directory on SD/LittleFS. $F+ lists all files; $F=<file> runs one; $FD=<file> deletes; $FM/$FU mount/unmount; $CWD= changes directory; $PWD prints it. From grblHAL build 20260726, $FMD=<folder> makes a folder and $FRD=<folder> removes one.",
  "keywords": [
   "files",
   "sd card",
   "list",
   "run file",
   "littlefs",
   "folder",
   "directory"
  ],
  "support": {
   "grbl": [
    "no",
    "No file system."
   ],
   "fluidnc": [
    "no",
    "Use $LocalFS/List or $SD/List."
   ]
  }
 },
 {
  "code": "$RST",
  "name": "Restore defaults",
  "desc": "$RST=$ restores settings to defaults, $RST=# clears WCS/G28/G30 offsets, $RST=* resets everything. Irreversible — note your settings first.",
  "keywords": [
   "reset",
   "restore",
   "defaults",
   "factory"
  ],
  "support": {
   "grbl": [
    "yes"
   ],
   "fluidnc": [
    "yes",
    "$RST=@ also clears the WiFi settings."
   ]
  }
 },
 {
  "code": "$REBOOT",
  "name": "Reboot controller",
  "desc": "Hard-resets the controller. The connection drops.",
  "keywords": [
   "reboot",
   "restart",
   "reset"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only - power-cycle or use the reset button."
   ],
   "fluidnc": [
    "no",
    "Use FluidNC's $Bye."
   ]
  }
 },
 {
  "code": "$TTLOAD",
  "name": "Reload tool table",
  "desc": "Reloads the tool table from storage.",
  "keywords": [
   "tool table",
   "reload"
  ],
  "support": {
   "grbl": [
    "no",
    "No tool table."
   ],
   "fluidnc": [
    "no",
    "No tool table."
   ]
  }
 },
 {
  "code": "$HELP",
  "name": "Help",
  "desc": "Lists the help topics the controller knows. $HELP <topic> prints that topic - $HELP Commands lists every $ command in your firmware, including the ones plugins add.",
  "syntax": "$HELP | $HELP <topic>",
  "example": "$HELP",
  "keywords": [
   "help",
   "topics",
   "commands",
   "list"
  ],
  "support": {
   "grbl": [
    "no",
    "Not in Grbl 1.1 - a plain $ prints its short help."
   ],
   "fluidnc": [
    "no",
    "Use FluidNC's $CMD."
   ]
  }
 },
 {
  "code": "$B",
  "aliases": [
   "$O"
  ],
  "name": "Block delete, single block and optional stop switches",
  "desc": "Switches for boards that have no physical input for them. $B turns block delete on or off (while on, lines that start with / are skipped). $O turns optional stop on or off (while on, M1 pauses the program). $S turns single block on or off (the program stops after every line and cycle start runs the next one). Each command flips its switch; the answer shows the new state.",
  "syntax": "$B | $O | $S",
  "example": "$O",
  "tips": "On a board that has a real input for one of these, the command for it is not available. On FluidNC $S means something else - it lists settings.",
  "keywords": [
   "block delete",
   "optional stop",
   "single block",
   "single step",
   "m1",
   "switch",
   "toggle"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "grblHAL only - $S lists settings on FluidNC."
   ]
  }
 },
 {
  "code": "$HSS",
  "aliases": [
   "$LIM",
   "$LEV"
  ],
  "name": "Limit and homing switch states",
  "desc": "$LIM prints which limit switches are triggered right now and $HSS does the same for the homing switches - press a switch by hand and send it again to check the wiring. $LEV prints the last control signal (reset, feed hold, door, e-stop ...) the controller saw, which helps when something stops the machine and you can't tell what.",
  "syntax": "$LIM | $HSS | $LEV",
  "example": "$LIM",
  "keywords": [
   "limit switch",
   "homing switch",
   "wiring",
   "test",
   "signals",
   "state"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only - the Pn: part of the status report shows triggered switches."
   ],
   "fluidnc": [
    "no",
    "Use FluidNC's $Limits."
   ]
  }
 },
 {
  "code": "$PORTS",
  "name": "List serial ports",
  "desc": "Lists the controller's serial (UART) ports and what each one is used for - pendant, Modbus for a VFD, and so on.",
  "syntax": "$PORTS",
  "example": "$PORTS",
  "keywords": [
   "serial",
   "uart",
   "ports",
   "modbus",
   "pendant"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "grblHAL only."
   ]
  }
 },
 {
  "code": "$RTC",
  "name": "Clock",
  "desc": "On boards with a clock, $RTC prints the controller's date and time and $RTC=<date and time> sets it. The clock is used to date files on the SD card.",
  "syntax": "$RTC | $RTC=<YYYY-MM-DDThh:mm:ss>",
  "example": "$RTC=2026-11-18T09:30:00",
  "keywords": [
   "clock",
   "time",
   "date",
   "rtc"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "grblHAL only."
   ]
  }
 },
 {
  "code": "$SDS",
  "aliases": [
   "$SD",
   "$SR"
  ],
  "name": "Stepper and spindle encoder status",
  "desc": "$SDS prints the status of the stepper drivers on boards whose drivers can report it. $SD prints the data from a spindle encoder and $SR resets it. Each is only there when the hardware is.",
  "syntax": "$SDS | $SD | $SR",
  "example": "$SDS",
  "keywords": [
   "stepper",
   "driver",
   "status",
   "spindle encoder",
   "encoder"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "grblHAL only."
   ]
  }
 },
 {
  "code": "$DFU",
  "name": "Firmware update mode",
  "desc": "Restarts the controller ready to take new firmware over USB (DFU mode). ncSender sends it for you when you update the firmware from its Firmware tab, then disconnects while the new firmware is written. Only on boards that support it, such as the Sienci SLB and SLB-EXT.",
  "syntax": "$DFU",
  "example": "$DFU",
  "tips": "The controller stops answering as a CNC controller once this is sent. If you sent it by mistake, power-cycle the board.",
  "keywords": [
   "firmware",
   "update",
   "flash",
   "dfu",
   "bootloader"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "grblHAL only."
   ]
  }
 },
 {
  "code": "$DWNGRD",
  "name": "Prepare settings for older firmware",
  "desc": "Marks the stored settings so that an older grblHAL build will accept them instead of resetting everything to defaults. Send it just before flashing an older version; sending it again turns the mark off.",
  "syntax": "$DWNGRD",
  "example": "$DWNGRD",
  "tips": "Save your settings to a file first all the same - a downgrade across many versions can still reset them.",
  "keywords": [
   "downgrade",
   "older firmware",
   "settings",
   "flash"
  ],
  "support": {
   "grbl": [
    "no",
    "grblHAL only."
   ],
   "fluidnc": [
    "no",
    "grblHAL only."
   ]
  }
 },
 {
  "code": "$PARK",
  "name": "Park the machine (ncSender)",
  "desc": "Does what holding the Park button does: raises Z to your Safe Z height, then moves across to the saved parking spot, both in machine coordinates. ncSender turns the line into two G53 G0 moves, so it works typed in the console, in a program, in a macro or in an event field such as Program End. The parking spot is looked up when the line runs, so saving a new spot changes where your programs finish.",
  "syntax": "$PARK",
  "example": "M5\n$PARK\nM30",
  "tips": "Refused, with the reason in the console, when the machine has to be homed first or no parking spot is saved yet (double-tap Park in the jog panel to save one). In a running job a refusal stops the job rather than letting it finish somewhere else. Needs ncSender 2.0.223 or later.",
  "keywords": [
   "park",
   "parking",
   "safe z",
   "program end",
   "ncsender"
  ],
  "support": {
   "grblhal": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "grbl": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "fluidnc": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ]
  }
 },
 {
  "code": "$SAFEZ",
  "name": "Raise to Safe Z (ncSender)",
  "desc": "Raises Z to the Safe Z height from ncSender's settings, in machine coordinates - the first move of $PARK on its own. ncSender sends it as one G53 G0 Z move with the height written in the program's own units - inches after G20, mm after G21 - and no G20 or G21 of its own, so the rest of the program keeps its units. Made for macros, Program Start / End and generated programs, so they follow your Safe Z setting instead of a height written into the file.",
  "syntax": "$SAFEZ",
  "example": "G20\n$SAFEZ   (sent as G53 G0 Z-0.1969 with Safe Z at -5 mm)\nG0 X0 Y0",
  "tips": "Only when ncSender can't tell the units yet - straight after a reset, before any line has set them - does the move carry its own G21, which leaves the controller in mm. Refused when the machine has to be homed first; in a running job that stops the job. Needs ncSender 2.0.228 or later.",
  "keywords": [
   "safe z",
   "retract",
   "raise",
   "clearance",
   "ncsender"
  ],
  "support": {
   "grblhal": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "grbl": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "fluidnc": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ]
  }
 },
 {
  "code": "$keepout_off",
  "name": "Let one move into an ATC zone (ncSender Pro)",
  "desc": "ncSender Pro treats each tool magazine as an ATC Zone: jogs stop at its edge and other moves are routed around it. Written in front of a move, $keepout_off lets that one line go in. The tool-changer plugins put it on each of their own G53 rack moves, one line at a time, so a tool change that is aborted halfway can't leave the check switched off. It lifts ATC zones only - keepout zones you drew yourself still apply.",
  "syntax": "$keepout_off <move>",
  "example": "$keepout_off G53 G0 X-412.5 Y-38",
  "tips": "A line you type this way shows \"(keepout bypassed)\" in the console. The Community edition has no keepout zones, so plugins leave the prefix off there. Not the same thing as M960, which switches the Sienci ATCi firmware's own keepout.",
  "keywords": [
   "keepout",
   "atc zone",
   "magazine",
   "rack",
   "bypass",
   "pro",
   "ncsender"
  ],
  "support": {
   "grblhal": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "grbl": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "fluidnc": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ]
  }
 },
 {
  "code": "$NCSENDER_CLEAR_MSG",
  "name": "Clear a saved plugin prompt (ncSender)",
  "desc": "Tells ncSender to forget the plugin prompt it has saved, so the dialog doesn't come back when the screen is refreshed. Tool-changer sequences can send it once a prompt has been dealt with.",
  "syntax": "$NCSENDER_CLEAR_MSG",
  "example": "$NCSENDER_CLEAR_MSG",
  "keywords": [
   "clear",
   "message",
   "prompt",
   "dialog",
   "plugin",
   "ncsender"
  ],
  "support": {
   "grblhal": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "grbl": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ],
   "fluidnc": [
    "ncs",
    "ncSender acts on this line itself; it is never sent to the controller."
   ]
  }
 },
 {
  "code": "$CD",
  "aliases": [
   "$Config/Dump"
  ],
  "name": "Show running config (FluidNC)",
  "desc": "Prints the configuration FluidNC is actually running, as YAML — including the default values your config file leaves out. $CD=<file> writes it to a file on the controller instead.",
  "syntax": "$CD | $CD=<file>",
  "example": "$CD",
  "keywords": [
   "config",
   "yaml",
   "dump",
   "configuration",
   "fluidnc",
   "show config"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$SS",
  "aliases": [
   "$Startup/Show"
  ],
  "name": "Show startup log (FluidNC)",
  "desc": "Prints the messages from the last boot, including any problems found in config.yaml — the first thing to check when FluidNC starts in alarm or a feature doesn't work.",
  "syntax": "$SS",
  "example": "$SS",
  "keywords": [
   "startup",
   "boot",
   "log",
   "config error",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$CMD",
  "aliases": [
   "$Commands/List"
  ],
  "name": "List commands (FluidNC)",
  "desc": "Lists every $ command this FluidNC build accepts, with its short and long name.",
  "syntax": "$CMD",
  "example": "$CMD",
  "keywords": [
   "commands",
   "list",
   "help",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$S",
  "aliases": [
   "$Settings/List"
  ],
  "name": "List settings (FluidNC)",
  "desc": "Lists FluidNC's named settings and their values (WiFi, message level, config file name and so on). Machine setup itself lives in config.yaml — see $CD.",
  "syntax": "$S",
  "example": "$S",
  "keywords": [
   "settings",
   "list",
   "named settings",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "On grblHAL $S is a different command: it switches single block on or off (see $B)."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$SC",
  "aliases": [
   "$Settings/ListChanged"
  ],
  "name": "List changed settings (FluidNC)",
  "desc": "Lists only the named settings that differ from their defaults. Passwords are not shown.",
  "syntax": "$SC",
  "example": "$SC",
  "keywords": [
   "settings",
   "changed",
   "non default",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$L",
  "aliases": [
   "$GrblNames/List"
  ],
  "name": "List Grbl setting numbers (FluidNC)",
  "desc": "Shows which FluidNC setting or config.yaml value each Grbl-style number ($10, $110, $130 …) stands for.",
  "syntax": "$L",
  "example": "$L",
  "keywords": [
   "grbl names",
   "numbers",
   "mapping",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$A",
  "aliases": [
   "$Alarms/List"
  ],
  "name": "List alarm codes (FluidNC)",
  "desc": "Lists every alarm number with its meaning. ncSender sends this for you when you type grblHAL's $EA.",
  "syntax": "$A",
  "example": "$A",
  "keywords": [
   "alarms",
   "alarm codes",
   "list",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$E",
  "aliases": [
   "$Errors/List"
  ],
  "name": "List error codes (FluidNC)",
  "desc": "Lists every error:NN code with its meaning.",
  "syntax": "$E",
  "example": "$E",
  "keywords": [
   "errors",
   "error codes",
   "list",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$MD",
  "aliases": [
   "$Motor/Disable",
   "$ME",
   "$Motor/Enable"
  ],
  "name": "Turn motors off / on (FluidNC)",
  "desc": "$MD turns the stepper motors off so the axes can be moved by hand; $ME turns them back on. Add an axis to do just one ($MD=Z) — not possible when the motors share one enable pin.",
  "syntax": "$MD | $MD=<axis> | $ME | $ME=<axis>",
  "example": "$MD=X\n$ME",
  "tips": "Position is no longer trustworthy after moving an axis by hand — re-home before cutting.",
  "keywords": [
   "motors",
   "disable",
   "enable",
   "steppers off",
   "free",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$Bye",
  "aliases": [],
  "name": "Restart controller (FluidNC)",
  "desc": "Restarts FluidNC — the same as cycling power. The connection drops; reconnect afterwards. Needed for changes to config.yaml or $Config/Filename to take effect.",
  "syntax": "$Bye",
  "example": "$Bye",
  "keywords": [
   "restart",
   "reboot",
   "reset",
   "bye",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$LocalFS/List",
  "aliases": [
   "$LocalFS/Show",
   "$LocalFS/Run",
   "$LocalFS/Delete",
   "$LocalFS/Rename",
   "$LocalFS/Mkdir",
   "$LocalFS/Size"
  ],
  "name": "Controller files (FluidNC)",
  "desc": "Works with the files in FluidNC's own flash memory, where config.yaml lives: $LocalFS/List lists them, $LocalFS/Show=<file> prints one, $LocalFS/Run=<file> runs a G-code file on the controller, $LocalFS/Delete=<file> removes one, $LocalFS/Rename=<old>><new> renames or moves one, and $LocalFS/Size shows how much of the flash is used. On FluidNC newer than 4.1.1, $LocalFS/Mkdir=<folder> makes a folder, with any folders above it that are missing.",
  "syntax": "$LocalFS/List | $LocalFS/Show=<file> | $LocalFS/Run=<file> | $LocalFS/Delete=<file> | $LocalFS/Rename=<old>><new> | $LocalFS/Mkdir=<folder> | $LocalFS/Size",
  "example": "$LocalFS/Rename=old.nc>new.nc",
  "tips": "ncSender sends console lines in capitals, so files with lower-case names (config.yaml) can't be reached this way yet — use ncSender's Config tab or FluidNC's web page for those.",
  "keywords": [
   "files",
   "localfs",
   "flash",
   "littlefs",
   "config.yaml",
   "rename",
   "folder",
   "mkdir",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$SD/List",
  "aliases": [
   "$SD/Run",
   "$SD/Show",
   "$SD/Delete",
   "$SD/Rename",
   "$SD/Mkdir",
   "$SD/Status"
  ],
  "name": "SD card files (FluidNC)",
  "desc": "$SD/List lists the files on the controller's SD card, $SD/Run=<file> runs one as a job on the controller, $SD/Show=<file> prints it, $SD/Delete=<file> removes it, $SD/Rename=<old>><new> renames or moves it, and $SD/Status shows whether a card is in. On FluidNC newer than 4.1.1, $SD/Mkdir=<folder> makes a folder, with any folders above it that are missing.",
  "syntax": "$SD/List | $SD/Run=<file> | $SD/Show=<file> | $SD/Delete=<file> | $SD/Rename=<old>><new> | $SD/Mkdir=<folder> | $SD/Status",
  "example": "$SD/List",
  "tips": "A job run from the SD card is streamed by FluidNC itself, not by ncSender. File names are sent in capitals from ncSender's console.",
  "keywords": [
   "sd card",
   "files",
   "run file",
   "rename",
   "folder",
   "mkdir",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$Config/Filename",
  "aliases": [],
  "name": "Active config file (FluidNC)",
  "desc": "Shows which YAML file FluidNC loads at boot (config.yaml unless changed). $Config/Filename=<file> picks another one; it takes effect after $Bye.",
  "syntax": "$Config/Filename | $Config/Filename=<file>",
  "example": "$Config/Filename",
  "tips": "ncSender reads this to open the right file in its Config tab.",
  "keywords": [
   "config file",
   "yaml",
   "filename",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$Message/Level",
  "aliases": [],
  "name": "Message level (FluidNC)",
  "desc": "Sets how much FluidNC reports: None, Error, Warning, Info (the default), Debug or Verbose. At Debug, (DEBUG, …) comments are printed too.",
  "syntax": "$Message/Level=<None|Error|Warning|Info|Debug|Verbose>",
  "example": "$Message/Level=Debug",
  "keywords": [
   "messages",
   "log level",
   "debug",
   "verbose",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$PL",
  "aliases": [
   "$Parameters/List"
  ],
  "name": "List parameters (FluidNC)",
  "desc": "Lists the # parameters FluidNC is holding — numbered and named — with their values. Handy when a macro's math isn't doing what you expect.",
  "syntax": "$PL",
  "example": "$PL",
  "keywords": [
   "parameters",
   "variables",
   "named parameters",
   "macro",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$GD",
  "aliases": [
   "$GPIO/Dump"
  ],
  "name": "Show GPIO pins (FluidNC)",
  "desc": "Lists the ESP32's pins with what each is used for and its current state — FluidNC's counterpart of grblHAL's $pins and $pinstate.",
  "syntax": "$GD",
  "example": "$GD",
  "keywords": [
   "gpio",
   "pins",
   "pin state",
   "wiring",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$Limits",
  "aliases": [
   "$Limits/Show"
  ],
  "name": "Watch limit switches (FluidNC)",
  "desc": "Prints the state of the limit switches, probe and tool setter twice a second, so you can press each switch by hand and see it register. Send ! (feed hold) to stop it.",
  "syntax": "$Limits",
  "example": "$Limits",
  "tips": "Keeps running until stopped — use ncSender's Pause (feed hold).",
  "keywords": [
   "limits",
   "switches",
   "test",
   "probe",
   "wiring",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$T",
  "aliases": [
   "$State"
  ],
  "name": "Show machine state (FluidNC)",
  "desc": "Prints the current machine state by number and name (Idle, Run, Hold, Alarm …).",
  "syntax": "$T",
  "example": "$T",
  "keywords": [
   "state",
   "status",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$RM",
  "aliases": [
   "$Macros/Run"
  ],
  "name": "Run config macro (FluidNC)",
  "desc": "Runs one of the four macros defined under macros: in config.yaml (macro0–macro3).",
  "syntax": "$RM=<0-3>",
  "example": "$RM=0",
  "keywords": [
   "macro",
   "run macro",
   "config macro",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$RI",
  "aliases": [
   "$Report/Interval"
  ],
  "name": "Automatic status reports (FluidNC)",
  "desc": "Makes FluidNC send status reports on its own on this connection instead of waiting to be asked. With $RI=<ms> it reports whenever something changes and, while the machine is moving, every <ms> milliseconds (50 at the least). A minus sign in front ($RI=-500) keeps the timed reports coming while the machine is idle as well. $RI=0 turns it off, and $RI on its own shows the current setting.",
  "syntax": "$RI=<ms> | $RI=-<ms> | $RI=0 | $RI",
  "example": "$RI=-500",
  "tips": "ncSender asks for status itself, so you normally leave this alone.",
  "keywords": [
   "report",
   "interval",
   "status",
   "auto report",
   "idle",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$Heap",
  "aliases": [
   "$Heap/Show"
  ],
  "name": "Free memory (FluidNC)",
  "desc": "Shows how much memory the controller has free — mainly useful when chasing crashes or WiFi trouble.",
  "syntax": "$Heap",
  "example": "$Heap",
  "keywords": [
   "memory",
   "heap",
   "free",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$LocalFS/Backup",
  "aliases": [
   "$LocalFS/Restore",
   "$LocalFS/Migrate",
   "$LocalFS/Format"
  ],
  "name": "Back up, restore or wipe the controller's flash (FluidNC)",
  "desc": "$LocalFS/Backup copies everything in FluidNC's flash memory - config.yaml, macros, the web page files - into a folder called localfs_copy on the SD card, and $LocalFS/Restore copies it back. $LocalFS/Format wipes the flash and leaves it empty. $LocalFS/Migrate does all three in one go: back up, wipe, restore.",
  "syntax": "$LocalFS/Backup | $LocalFS/Restore | $LocalFS/Migrate | $LocalFS/Format",
  "example": "$LocalFS/Backup",
  "tips": "Format removes config.yaml as well, so FluidNC has no machine setup until you put one back - run Backup first. Backup, Restore and Migrate need an SD card in the controller.",
  "keywords": [
   "backup",
   "restore",
   "format",
   "wipe",
   "migrate",
   "flash",
   "localfs",
   "config.yaml",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$GI",
  "aliases": [
   "$GPIO/Input",
   "$GO",
   "$GPIO/Output",
   "$G+",
   "$GPIO/On",
   "$G-",
   "$GPIO/Off",
   "$GR",
   "$GPIO/Read"
  ],
  "name": "Test one pin by hand (FluidNC)",
  "desc": "For checking wiring on the bench. $GO=<pin> makes a pin an output, then $G+=<pin> switches it on and $G-=<pin> switches it off. $GI=<pin> makes a pin an input and $GR=<pin> reads it (on or off). Pins are written as in config.yaml, for example gpio.26.",
  "syntax": "$GO=<pin> | $G+=<pin> | $G-=<pin> | $GI=<pin> | $GR=<pin>",
  "example": "$GO=gpio.26\n$G+=gpio.26\n$G-=gpio.26",
  "tips": "These take hold of the pin directly. On a pin config.yaml already uses - a motor, the spindle, a relay - switching it can make the machine move or start, so keep clear. $GD lists every pin and what it is used for.",
  "keywords": [
   "gpio",
   "pin",
   "test",
   "output",
   "input",
   "wiring",
   "relay",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$MI",
  "aliases": [
   "$Motors/Init"
  ],
  "name": "Set up the motor drivers again (FluidNC)",
  "desc": "Runs the stepper drivers' set-up again, as at start-up. Useful for drivers that take their current and microstep settings over a data line (Trinamic) when motor power was switched on after the controller, so the drivers missed them the first time.",
  "syntax": "$MI",
  "example": "$MI",
  "keywords": [
   "motors",
   "drivers",
   "trinamic",
   "tmc",
   "init",
   "stepper",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$UP",
  "aliases": [
   "$Uart/Passthrough"
  ],
  "name": "Pass the connection through to another device (FluidNC)",
  "desc": "Connects your connection straight through to a device on one of FluidNC's serial ports - a pendant or display - usually to load new firmware into it. The port must have passthrough_baud set in config.yaml. $UP picks the first such port and $UP=<uart name> a particular one. It lasts for as long as data keeps flowing and ends by itself after 2 seconds of silence; add a time such as 5s ($UP=uart1,5s) to wait longer.",
  "syntax": "$UP | $UP=<uart name> | $UP=<uart name>,<seconds>s",
  "example": "$UP=uart1,5s",
  "tips": "While it lasts, FluidNC does not answer on that connection - ncSender will show it as not responding.",
  "keywords": [
   "uart",
   "passthrough",
   "pendant",
   "display",
   "flash",
   "serial",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$XR",
  "aliases": [
   "$Xmodem/Receive",
   "$XS",
   "$Xmodem/Send"
  ],
  "name": "Send or fetch a file over the cable (FluidNC)",
  "desc": "File transfer for terminal programs that speak the XModem protocol. $XR=<file> receives a file into the controller's flash (called \"uploaded\" if you give no name) and $XS=<file> sends one back (config.yaml if you give no name).",
  "syntax": "$XR=<file> | $XS=<file>",
  "example": "$XS=config.yaml",
  "tips": "ncSender's console does not speak XModem, so these are no use from there - use ncSender's Config tab or FluidNC's web page to move files.",
  "keywords": [
   "xmodem",
   "upload",
   "download",
   "file transfer",
   "config.yaml",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 },
 {
  "code": "$NVX",
  "aliases": [
   "$Settings/Erase"
  ],
  "name": "Erase stored settings (FluidNC)",
  "desc": "Erases everything FluidNC keeps in its settings memory — named settings such as WiFi and the config file name, and the saved work offsets — back to defaults. The config.yaml file itself is not touched.",
  "syntax": "$NVX",
  "example": "$NVX",
  "tips": "Irreversible: note your work offsets ($#) and settings ($SC) first.",
  "keywords": [
   "erase",
   "factory reset",
   "nvs",
   "settings",
   "fluidnc"
  ],
  "support": {
   "grblhal": [
    "no",
    "FluidNC only."
   ],
   "grbl": [
    "no",
    "FluidNC only."
   ],
   "fluidnc": [
    "yes"
   ]
  }
 }
];
var LETTER_DB = {
 "X": "X-axis coordinate/value",
 "Y": "Y-axis coordinate/value",
 "Z": "Z-axis coordinate/value",
 "A": "A-axis (rotary) value",
 "B": "B-axis value",
 "C": "C-axis value",
 "U": "U-axis value",
 "V": "V-axis value",
 "F": "Feed rate (modal — persists until changed)",
 "S": "Spindle speed / laser power (used by M3/M4)",
 "T": "Tool select (pre-selects for M6)",
 "I": "Arc center offset from start, X direction",
 "J": "Arc center offset from start, Y direction",
 "K": "Arc center offset from start, Z direction",
 "R": "Radius, or retract plane in canned cycles",
 "P": "Parameter: dwell seconds, WCS/port/macro number (command-dependent)",
 "Q": "Parameter: peck depth, value, tool number (command-dependent)",
 "L": "Parameter: repeat count or data mode (command-dependent)",
 "H": "Tool table index for length offset (G43)",
 "D": "Parameter: max RPM cap (G96) or tool radius index",
 "N": "Line number (ignored by execution)",
 "E": "Analog port (plugin M-codes)",
 "O": "Program label / subroutine number",
 "W": "W-axis value, or white channel (M150)"
};

/* ---------- dialog UI template (generated) ----------
 * The dialog's HTML as short pieces, joined back into one string. */
var DIALOG_TEMPLATE = [
 "<!-- G-code Reference UI core. @@PAYLOAD@@ is replaced with the JSON data\n",
 "     bundle (database + initial state) either at plugin build time\n",
 "     (config.html) or at dialog-open time (commands.js). -->\n",
 "<style>\n",
 "  .gref { font-family: system-ui, -apple-system, sans-serif;\n",
 "          color: var(--color-text-primary, #e8eaed);\n",
 "          display: flex; flex-direction: column;\n",
 "          /* dynamic with the window; each tab sets its own cap (see\n",
 "             applyTabWidth) - 960px is only the fallback */\n",
 "          width: 92vw; max-width: 960px;\n",
 "          height: 75vh; min-height: 420px;\n",
 "          overflow-x: hidden; }\n",
 "  .gref * { box-sizing: border-box; }\n",
 "  /* ncSender's keyboard jogging works on the Explorer tab only: it says\n",
 "     so at the right of the tab row (filled in by renderKeysNote) */\n",
 "  .gn-keys-note { margin-left: auto; align-self: center; display: flex; align-items: center; gap: 8px;\n",
 "    min-width: 0; padding: 3px 8px; font-size: 12px; line-height: 1.3;\n",
 "    border-radius: 6px; border: 1px solid rgba(233, 196, 106, 0.55);\n",
 "    background: rgba(233, 196, 106, 0.12); color: var(--color-text-primary, #e8eaed); }\n",
 "  .gn-keys-note:empty { display: none !important; }\n",
 "  .gn-keys-note b { color: #e9c46a; }\n",
 "  body.theme-light .gn-keys-note b { color: #8a5a00; }\n",
 "  body.theme-light .gn-keys-note { border-color: rgba(176, 120, 0, 0.5); background: rgba(233, 196, 106, 0.18); }\n",
 "  .gn-keys-note.gn-keys-off { border-color: var(--color-border, #333a45); background: transparent; opacity: 0.85; }\n",
 "  .gn-keys-note > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n",
 "  .gn-keys-note .gn-keys-link { flex: 0 0 auto; background: transparent !important; border: none !important;\n",
 "    color: var(--color-accent, #10b981) !important; padding: 0 !important; border-radius: 0 !important;\n",
 "    font-size: 12px !important; cursor: pointer; text-decoration: underline; min-height: 0 !important; white-space: nowrap; }\n",
 "  /* narrow (portrait): just the keys */\n",
 "  @media (max-width: 1400px) { .gn-keys-note .gn-keys-long, .gn-keys-note .gn-keys-list { display: none; } }\n",
 "  .gref-tabsbar > .gref-tab { flex: 0 0 auto; white-space: nowrap; }\n",
 "\n",
 "  /* the .monaco-editor mark that keeps ncSender's jog keys out (see\n",
 "     guardSync): undo what Monaco's own stylesheet gives that class */\n",
 "  #gref-root.monaco-editor { position: static; overflow-x: hidden; overflow-y: visible;\n",
 "          color: var(--color-text-primary, #e8eaed); background-color: transparent;\n",
 "          overflow-wrap: normal; -webkit-text-size-adjust: auto;\n",
 "          font-family: system-ui, -apple-system, sans-serif; }\n",
 "  #gref-root:focus { outline: none; }\n",
 "  .gref code, .gref .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }\n",
 "\n",
 "  /* --- header: search --- */\n",
 "  .gref-head { padding: 12px 16px; border-bottom: 1px solid var(--color-border, #333a45);\n",
 "               display: flex; flex-direction: column; gap: 8px; }\n",
 "  .gref-search { width: 100%; padding: 10px 12px; font-size: 0.95rem;\n",
 "                 background: var(--color-surface-muted, #232a33); color: var(--color-text-primary, #e8eaed);\n",
 "                 border: 1px solid var(--color-border, #333a45); border-radius: var(--radius-small, 6px); }\n",
 "  .gref-search:focus { outline: none; border-color: var(--color-accent, #10b981); }\n",
 "  .gref-search-wrap { position: relative; }\n",
 "  .gref-search-wrap .gref-search { padding-right: 38px; }\n",
 "  /* !important: ncSender's dialog gives every button inside it a teal\n",
 "     background, white text and its own padding, which would hide the icon */\n",
 "  .gref-search-clear { position: absolute; right: 6px; top: 50%; transform: translateY(-50%);\n",
 "                       width: 26px !important; height: 26px !important; padding: 0 !important;\n",
 "                       min-width: 0 !important; display: inline-flex; line-height: 0;\n",
 "                       align-items: center; justify-content: center; cursor: pointer;\n",
 "                       background: transparent !important; border: 0 !important; border-radius: 50% !important;\n",
 "                       box-shadow: none !important; opacity: 1 !important;\n",
 "                       color: var(--color-text-secondary, #9aa4b2) !important; }\n",
 "  .gref-search-clear:hover { color: var(--color-text-primary, #e8eaed) !important;\n",
 "                             background: var(--color-surface, #1a2027) !important; }\n",
 "  .gref-search-clear svg, .gref-mnav svg { display: block; flex: 0 0 auto; }\n",
 "\n",
 "  /* --- reference: category column (ncSender Settings-style) + results --- */\n",
 "  .gref-body.gref-refmode { display: flex; flex-direction: row; padding: 0; overflow: hidden; min-height: 0; }\n",
 "  .gref-catnav { flex: 0 0 196px; display: flex; flex-direction: column; gap: 3px;\n",
 "                 padding: 12px 10px; overflow-y: auto; min-height: 0;\n",
 "                 border-right: 1px solid var(--color-border, #333a45);\n",
 "                 background: var(--color-surface, #1a2027); }\n",
 "  /* !important / inline styles: ncSender's dialog styles every button */\n",
 "  .gref-cat { display: flex !important; align-items: center; gap: 10px; width: 100% !important;\n",
 "              text-align: left; padding: 8px 10px !important; border-radius: 8px !important;\n",
 "              font-size: 0.86rem !important; line-height: 1.2; cursor: pointer;\n",
 "              box-shadow: none !important; opacity: 1 !important; transition: background 0.12s ease; }\n",
 "  .gref-cat:not([data-active]):hover { background: var(--color-surface-muted, #232a33) !important;\n",
 "                                       color: var(--color-text-primary, #e8eaed) !important; }\n",
 "  .gref-cat-dot { flex: 0 0 auto; width: 9px; height: 9px; border-radius: 50%; }\n",
 "  .gref-cat-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n",
 "  .gref-cat-n { flex: 0 0 auto; font-size: 0.72rem; font-variant-numeric: tabular-nums;\n",
 "                color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gref-cat[data-empty] { opacity: 0.45 !important; }\n",
 "  .gref-reflist { flex: 1; min-width: 0; overflow-y: auto; padding: 16px; }\n",
 "  @media (max-width: 760px) {\n",
 "    .gref-body.gref-refmode { flex-direction: column; }\n",
 "    .gref-catnav { flex: 0 0 auto; flex-direction: row; flex-wrap: wrap; max-height: 40%;\n",
 "                   border-right: 0; border-bottom: 1px solid var(--color-border, #333a45); }\n",
 "    .gref-cat { width: auto !important; }\n",
 "  }\n",
 "\n",
 "  /* --- results --- */\n",
 "  .gref-body { flex: 1; overflow-y: auto; padding: 16px; }\n",
 "  .gref-count { font-size: 0.75rem; color: var(--color-text-secondary, #9aa4b2); margin-bottom: 8px; }\n",
 "  .gref-card { border: 1px solid var(--color-border, #333a45); border-radius: var(--radius-small, 6px);\n",
 "               margin-bottom: 8px; background: var(--color-surface-muted, #232a33); overflow: hidden; }\n",
 "  .gref-card-head { display: flex; align-items: center; gap: 8px;\n",
 "                    padding: 10px 12px; cursor: pointer; user-select: none; }\n",
 "  .gref-card-head:hover { background: var(--color-surface, #1a2027); }\n",
 "  .gref-codechip { font-family: ui-monospace, Menlo, Consolas, monospace; font-weight: 700;\n",
 "                   font-size: 0.85rem; color: var(--color-accent, #10b981);\n",
 "                   background: var(--color-surface, #1a2027); border: 1px solid var(--color-border, #333a45);\n",
 "                   padding: 2px 8px; border-radius: var(--radius-small, 6px); white-space: nowrap; }\n",
 "  .gref-name { flex: 1; font-size: 0.9rem; }\n",
 "  .gref-badge { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.05em;\n",
 "                color: var(--color-text-secondary, #9aa4b2); border: 1px solid var(--color-border, #333a45);\n",
 "                padding: 1px 7px; border-radius: 999px; white-space: nowrap; }\n",
 "  .gref-caret { color: var(--color-text-secondary, #9aa4b2); font-size: 0.7rem; transition: transform 0.15s; }\n",
 "  .gref-card.open .gref-caret { transform: rotate(90deg); }\n",
 "  .gref-detail { display: none; padding: 0 12px 12px; font-size: 0.85rem; line-height: 1.5; }\n",
 "  .gref-card.open .gref-detail { display: block; }\n",
 "  .gref-detail p { margin: 8px 0; }\n",
 "  .gref-label { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.06em;\n",
 "                color: var(--color-text-secondary, #9aa4b2); margin: 10px 0 4px; }\n",
 "  .gref-pre { background: var(--color-surface, #1a2027); border: 1px solid var(--color-border, #333a45);\n",
 "              border-radius: var(--radius-small, 6px); padding: 8px 10px; margin: 4px 0;\n",
 "              font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.8rem;\n",
 "              white-space: pre-wrap; overflow-x: auto; }\n",
 "  .gref-params { width: 100%; border-collapse: collapse; margin: 4px 0; font-size: 0.8rem; }\n",
 "  .gref-params td { padding: 4px 8px; border-top: 1px solid var(--color-border, #333a45); vertical-align: top; }\n",
 "  .gref-params td:first-child { font-family: ui-monospace, Menlo, Consolas, monospace;\n",
 "                                font-weight: 700; color: var(--color-accent, #10b981); width: 3.5em; }\n",
 "  .gref-tip { border-left: 3px solid var(--color-accent, #10b981); padding: 6px 10px; margin: 8px 0;\n",
 "              background: var(--color-surface, #1a2027); border-radius: 0 var(--radius-small, 6px) var(--radius-small, 6px) 0;\n",
 "              color: var(--color-text-secondary, #9aa4b2); font-size: 0.8rem; }\n",
 "  .gref-empty { text-align: center; color: var(--color-text-secondary, #9aa4b2); padding: 40px 20px; font-size: 0.9rem; }\n",
 "\n",
 "  .gref-settings { flex: 1; overflow-y: auto; padding: 12px 0; display: none; }\n",
 "  .gcfg { font-family: system-ui, -apple-system, sans-serif;\n",
 "          color: var(--color-text-primary, #e8eaed); }\n",
 "  .gcfg-card { border: 1px solid var(--color-border, #333a45);\n",
 "               border-radius: var(--radius-small, 6px);\n",
 "               background: var(--color-surface-muted, #232a33);\n",
 "               padding: 14px 16px; margin: 0 16px 12px; }\n",
 "  .gcfg-title { font-weight: 600; font-size: 0.9rem; margin-bottom: 8px; }\n",
 "  .gcfg-keycap { width: 230px !important; text-align: center; cursor: default;\n",
 "                 font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.9rem; font-weight: 600;\n",
 "                 padding: 7px 10px !important; color: var(--color-text-primary, #e8eaed) !important;\n",
 "                 background: var(--color-surface, #1a2027) !important;\n",
 "                 border: 1px solid var(--color-border, #333a45) !important; border-radius: var(--radius-small, 6px) !important; }\n",
 "  .gcfg-keycap.capturing { border-color: var(--color-accent, #10b981) !important; color: var(--color-accent, #10b981) !important; }\n",
 "  /* !important: ncSender's dialog styles every button */\n",
 "  .gcfg-btn { padding: 6px 14px !important; font-size: 0.82rem !important; cursor: pointer; box-shadow: none !important;\n",
 "              background: var(--color-surface-muted, #232a33) !important; color: var(--color-text-primary, #e8eaed) !important;\n",
 "              border: 1px solid var(--color-border, #333a45) !important; border-radius: var(--radius-small, 6px) !important; opacity: 1 !important; }\n",
 "  .gcfg-btn:hover:not(:disabled) { border-color: var(--color-accent, #10b981) !important; color: var(--color-accent, #10b981) !important; }\n",
 "  .gcfg-btn:disabled { opacity: 0.4 !important; cursor: default; }\n",
 "  .gcfg-btn.primary { background: var(--color-accent, #10b981) !important; border-color: var(--color-accent, #10b981) !important; color: #fff !important; }\n",
 "  .gcfg-row { display: flex; align-items: center; gap: 10px; margin: 10px 0; font-size: 0.9rem; }\n",
 "  .gcfg-hint { color: var(--color-text-secondary, #9aa4b2); font-size: 0.78rem; margin: 2px 0 0 26px; }\n",
 "  .gcfg input[type=\"number\"] { width: 90px !important; padding: 6px 8px; }\n",
 "  .gcfg code { font-family: ui-monospace, Menlo, Consolas, monospace;\n",
 "               background: var(--color-surface, #1a2027); border: 1px solid var(--color-border, #333a45);\n",
 "               padding: 1px 5px; border-radius: 4px; font-size: 0.8em; }\n",
 "  .gcfg-status { font-size: 0.75rem; color: var(--color-accent, #10b981); min-height: 1em; margin-left: 26px; }\n",
 "\n",
 "  /* --- explain tab --- */\n",
 "  .gref-exwrap { display: flex; flex-direction: column; gap: 8px; min-height: 100%; }\n",
 "  .gref-divider { touch-action: none; }\n",
 "\n",
 "  /* --- portrait screens (ncSender's 1080x1920 kiosk) ---\n",
 "     Use more of the tall screen, and stack the G-code tab's panes - the\n",
 "     file above, its definitions below at full width - instead of two\n",
 "     narrow columns. !important: the pane sizes are inline styles. */\n",
 "  @media (orientation: portrait) {\n",
 "    .gref { height: min(80vh, calc(85vh - 100px)); }\n",
 "    .gref-exsplit { flex-direction: column !important; }\n",
 "    .gref-exsplit > #gref-leftpane { flex: 0 0 var(--gx-split-v, 40%) !important; }\n",
 "    .gref-exsplit > .gref-divider { cursor: row-resize !important; margin: 0 !important; }\n",
 "  }\n",
 "  .gref-exinput { width: 100%; resize: vertical; padding: 10px 12px;\n",
 "                  font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.85rem;\n",
 "                  background: var(--color-surface-muted, #232a33); color: var(--color-text-primary, #e8eaed);\n",
 "                  border: 1px solid var(--color-border, #333a45); border-radius: var(--radius-small, 6px); }\n",
 "  .gref-btn { align-self: flex-start; padding: 8px 20px; border: none; cursor: pointer;\n",
 "              background: var(--color-accent, #10b981); color: #fff; font-size: 0.85rem;\n",
 "              border-radius: var(--radius-small, 6px); }\n",
 "  .gref-exline { border: 1px solid var(--color-border, #333a45); border-radius: var(--radius-small, 6px);\n",
 "                 background: var(--color-surface-muted, #232a33); margin-bottom: 8px; }\n",
 "  .gref-exline-modes { display: flex; flex-wrap: wrap; gap: 5px; padding: 5px 12px 6px;\n",
 "                       border-bottom: 1px dashed var(--color-border, #333a45); }\n",
 "  .gref-mode { font-size: 0.7rem; padding: 1px 8px; border-radius: 999px; white-space: nowrap;\n",
 "               border: 1px solid var(--color-border, #333a45); color: var(--color-text-secondary, #9aa4b2);\n",
 "               background: var(--color-surface, #1a2027); cursor: help; }\n",
 "  .gref-mode.set { color: var(--color-text-primary, #e8eaed); }\n",
 "  .gref-mode.unset { border-style: dashed; opacity: 0.75; }\n",
 "  .gref-mode.warn { border-color: #e3b34188; color: #e3b341; }\n",
 "  .gref-exline-src { padding: 8px 12px; border-bottom: 1px solid var(--color-border, #333a45);\n",
 "                     font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.85rem;\n",
 "                     color: var(--color-accent, #10b981);\n",
 "                       white-space: pre-wrap; overflow-wrap: anywhere; }\n",
 "  .gref-exline-words { padding: 4px 0; }\n",
 "  .gref-word { display: flex; gap: 10px; padding: 5px 12px; font-size: 0.83rem; align-items: baseline; }\n",
 "  .gref-word + .gref-word { border-top: 1px dashed var(--color-border, #333a45); }\n",
 "  .gref-word-tok { font-family: ui-monospace, Menlo, Consolas, monospace; font-weight: 700;\n",
 "                   min-width: 5.5em; color: var(--color-accent, #10b981); }\n",
 "  .gref-word-desc { flex: 1; color: var(--color-text-primary, #e8eaed); }\n",
 "  .gref-word-desc .sub { color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gref-word.unknown .gref-word-tok { color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gref-mnav { display: inline-flex; align-items: center; justify-content: center; line-height: 0;\n",
 "               width: 32px !important; height: 28px !important; padding: 0 !important; min-width: 0 !important;\n",
 "               cursor: pointer; box-shadow: none !important; opacity: 1 !important;\n",
 "               background: var(--color-surface-muted, #232a33) !important;\n",
 "               color: var(--color-text-primary, #e8eaed) !important;\n",
 "               border: 1px solid var(--color-border, #333a45) !important;\n",
 "               border-radius: var(--radius-small, 6px) !important; }\n",
 "  .gref-mnav:hover:not(:disabled) { border-color: var(--color-accent, #10b981) !important;\n",
 "                                    color: var(--color-accent, #10b981) !important; }\n",
 "  .gref-mnav:disabled { opacity: 0.35 !important; cursor: default; }\n",
 "  .gref-foot { padding: 8px 16px; border-top: 1px solid var(--color-border, #333a45);\n",
 "               font-size: 0.72rem; color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gref-foot code { background: var(--color-surface-muted, #232a33); padding: 1px 5px;\n",
 "                    border-radius: 4px; border: 1px solid var(--color-border, #333a45); }\n",
 "  /* --- whole plugin fills the screen (every tab the same size; see applyTabWidth) --- */\n",
 "  .plugin-dialog-container.gex-full { width: 100vw !important; height: 100vh !important; max-width: 100vw !important;\n",
 "    max-height: 100vh !important; border-radius: 0 !important; }\n",
 "  .plugin-dialog-container.gex-full { display: flex !important; flex-direction: column !important; overflow: hidden !important; }\n",
 "  .plugin-dialog-container.gex-full .plugin-dialog { flex: 1 1 auto; min-height: 0; display: flex !important; flex-direction: column !important; }\n",
 "  .plugin-dialog-container.gex-full .plugin-dialog-content { flex: 1 1 auto; min-height: 0; display: flex !important; flex-direction: column !important; }\n",
 "  /* our own title bar replaces ncSender's (icon, name, version, Manual), as in Rotary CAM */\n",
 "  .plugin-dialog-container.gex-full .plugin-dialog-header { display: none !important; }\n",
 "  .plugin-dialog-container.gex-full .plugin-dialog-content { padding: 0 !important; }\n",
 "  .gref-brandbar { display: none; }\n",
 "  .gex-full .gref-brandbar { display: flex; align-items: center; gap: 14px; padding: 10px 18px;\n",
 "    border-bottom: 1px solid var(--color-border, #333a45); background: var(--color-surface-muted, #232a33); flex: 0 0 auto; }\n",
 "  .gref-logo { width: 40px; height: 40px; border-radius: 10px; flex: none; }\n",
 "  .gref-brand { min-width: 0; }\n",
 "  .gref-eyebrow { font-size: 10px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--color-accent, #10b981); }\n",
 "  .gref-title { font-size: 17px; font-weight: 650; line-height: 1.15; color: var(--color-text-primary, #e8eaed); }\n",
 "  .gref-verrow { display: flex; align-items: center; gap: 8px; margin-top: 1px; }\n",
 "  .gref-version { font-size: 12px; font-weight: 500; color: var(--color-text-secondary, #9aa4b2); opacity: .75; }\n",
 "  .gref-manlink { font-size: 12px; font-weight: 600; color: var(--color-accent, #10b981); text-decoration: none; }\n",
 "  .gref-manlink:hover { text-decoration: underline; }\n",
 "  .gref .gcfg-btn.gref-close { margin-left: auto; min-height: 40px; display: inline-flex; align-items: center; gap: 6px; }\n",
 "  @media (max-height: 700px) { .gex-full .gref-brandbar { padding: 6px 14px; } .gref-logo { width: 30px; height: 30px; } }\n",
 "  .plugin-dialog-container.gex-full .gref { width: auto !important; max-width: none !important; height: auto !important;\n",
 "    flex: 1 1 auto; min-height: 0; }\n",
 "\n",
 "  /* --- G-code Editor (Edit mode; build/editor.js) --- */\n",
 "  .gex-edit { position: relative; }\n",
 "  .gex-bar { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; padding: 6px 8px;\n",
 "    border-bottom: 1px solid var(--color-border, #333a45); font-size: 0.8rem; }\n",
 "  .gref .gcfg-btn.gex-b { padding: 5px 10px !important; font-size: 0.78rem !important; display: inline-flex; align-items: center;\n",
 "    gap: 5px; min-height: 32px; white-space: nowrap; }\n",
 "  .gref .gcfg-btn.gex-b.on, .gref .gcfg-btn.gex-tog.on { background: rgba(16,185,129,0.16) !important;\n",
 "    border-color: var(--color-accent, #10b981) !important; color: var(--color-accent, #10b981) !important; }\n",
 "  .gex-seg { display: inline-flex; }\n",
 "  .gex-seg .gcfg-btn.gex-b:first-child { border-radius: 6px 0 0 6px !important; border-right: none !important; }\n",
 "  .gex-seg .gcfg-btn.gex-b:last-child { border-radius: 0 6px 6px 0 !important; cursor: default; }\n",
 "  .gex-name { font-weight: 600; color: var(--color-text-primary, #e8eaed); min-width: 0; overflow: hidden;\n",
 "    text-overflow: ellipsis; white-space: nowrap; max-width: 40ch; }\n",
 "  .gex-dim { color: var(--color-text-secondary, #9aa4b2); font-weight: 400; }\n",
 "  .gex-chip { font-size: 0.7rem; padding: 2px 8px; border-radius: 10px; border: 1px solid var(--color-border, #333a45);\n",
 "    color: var(--color-text-secondary, #9aa4b2); white-space: nowrap; }\n",
 "  .gex-chip.warn { border-color: rgba(227,179,65,0.6); color: #e3b341; }\n",
 "  .gex-chip.job { border-color: rgba(72,219,251,0.5); color: #48dbfb; }\n",
 "  .gex-note { padding: 6px 10px; font-size: 0.78rem; background: rgba(227,179,65,0.1);\n",
 "    border-bottom: 1px solid rgba(227,179,65,0.4); display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n",
 "  .gex-find { border-bottom: 1px solid var(--color-border, #333a45); padding: 4px 8px; display: flex; flex-direction: column; gap: 4px; }\n",
 "  .gex-frow { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }\n",
 "  .gex-in { flex: 1 1 200px; min-width: 120px; padding: 6px 8px; font-family: ui-monospace, Menlo, Consolas, monospace;\n",
 "    font-size: 0.8rem; background: var(--color-surface, #1a2027); color: var(--color-text-primary, #e8eaed);\n",
 "    border: 1px solid var(--color-border, #333a45); border-radius: 5px; }\n",
 "  .gex-in:focus { outline: none; border-color: var(--color-accent, #10b981); }\n",
 "  .gex-fc { font-size: 0.72rem; color: var(--color-text-secondary, #9aa4b2); min-width: 70px; text-align: right; }\n",
 "  .gex-status { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; padding: 4px 10px; font-size: 0.72rem;\n",
 "    color: var(--color-text-secondary, #9aa4b2); border-top: 1px solid var(--color-border, #333a45); }\n",
 "  .gex-status b { color: var(--color-text-primary, #e8eaed); font-weight: 600; }\n",
 "  .gex-pbcount { text-decoration: none; }\n",
 "  .gex-keys { display: grid; grid-template-columns: repeat(13, 1fr); gap: 4px; padding: 6px;\n",
 "    border-top: 1px solid var(--color-border, #333a45); }\n",
 "  .gref .gcfg-btn.gex-key { padding: 0 !important; min-height: 44px; font-size: 1rem !important;\n",
 "    font-family: ui-monospace, Menlo, Consolas, monospace; font-weight: 600; }\n",
 "  .gref .gcfg-btn.gex-key.wide { grid-column: span 2; font-size: 0.8rem !important; font-family: system-ui, sans-serif; }\n",
 "  .gref .gcfg-btn.gex-key.space { grid-column: span 9; font-family: system-ui, sans-serif; font-size: 0.85rem !important; }\n",
 "  .gex-ptabs { display: flex; border-bottom: 1px solid var(--color-border, #333a45); min-height: 33px; }\n",
 "  .gref .gex-ptab { flex: 0 0 auto; padding: 7px 12px !important; font-size: 0.76rem !important; font-weight: 600;\n",
 "    background: transparent !important; color: var(--color-text-secondary, #9aa4b2) !important; border: none !important;\n",
 "    border-bottom: 2px solid transparent !important; border-radius: 0 !important; cursor: pointer; display: inline-flex; gap: 6px; align-items: center; }\n",
 "  .gref .gex-ptab.on { color: var(--color-text-primary, #e8eaed) !important; border-bottom-color: var(--color-accent, #10b981) !important; }\n",
 "  .gex-n { font-size: 0.68rem; padding: 0 6px; border-radius: 8px; background: var(--color-surface-muted, #232a33); font-weight: 600; }\n",
 "  .gex-n.warn { background: rgba(227,179,65,0.2); color: #e3b341; }\n",
 "  .gex-hint { font-size: 0.74rem; color: var(--color-text-secondary, #9aa4b2); margin: 2px 0 8px; }\n",
 "  .gex-prob { display: flex; gap: 8px; padding: 7px 6px; border-radius: 6px; cursor: pointer; font-size: 0.8rem; }\n",
 "  .gex-prob:hover { background: var(--color-surface-muted, #232a33); }\n",
 "  .gex-prob .gex-pbm { flex: 0 0 14px; font-size: 12px; line-height: 1.5; }\n",
 "  .gex-pt { font-weight: 600; } .gex-pd { color: var(--color-text-secondary, #9aa4b2); font-size: 0.76rem; margin-top: 2px; }\n",
 "  .gref .gcfg-btn.gex-fix { margin-top: 6px; min-height: 28px; }\n",
 "  .gex-hunk { border: 1px solid var(--color-border, #333a45); border-radius: 6px; margin-bottom: 8px; overflow: hidden; }\n",
 "  .gex-hunk-h { display: flex; align-items: center; gap: 6px; padding: 4px 8px; font-size: 0.76rem;\n",
 "    background: var(--color-surface-muted, #232a33); color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gex-hunk-h a { color: var(--color-accent, #10b981); text-decoration: none; font-weight: 600; }\n",
 "  .gex-hunk-h .gcfg-btn { margin-left: auto; min-height: 26px; padding: 2px 10px !important; }\n",
 "  .gex-dl { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.76rem; padding: 1px 8px; white-space: pre; overflow: hidden; text-overflow: ellipsis; }\n",
 "  .gex-dl span { display: inline-block; width: 1.4em; opacity: 0.7; }\n",
 "  .gex-dl.minus { background: rgba(248,113,113,0.12); color: #fca5a5; }\n",
 "  .gex-dl.plus { background: rgba(16,185,129,0.12); color: #6ee7b7; }\n",
 "  body.theme-light .gex-dl.minus { color: #b91c1c; } body.theme-light .gex-dl.plus { color: #047857; }\n",
 "  .gex-ov { position: absolute; inset: 0; z-index: 50; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; padding: 16px; }\n",
 "  .gex-dlg { background: var(--color-surface, #1a2027); border: 1px solid var(--color-border, #333a45); border-radius: 10px;\n",
 "    box-shadow: 0 20px 50px rgba(0,0,0,0.5); width: min(640px, 100%); max-height: 100%; display: flex; flex-direction: column; }\n",
 "  .gex-dlg h3 { margin: 0; padding: 14px 16px 4px; font-size: 1.05rem; }\n",
 "  .gex-sub { margin: 0; padding: 0 16px 10px; font-size: 0.82rem; color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gex-mb { padding: 0 16px; overflow-y: auto; min-height: 0; flex: 1 1 auto; }\n",
 "  .gex-mf { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--color-border, #333a45); flex-wrap: wrap; }\n",
 "  .gex-mf .gcfg-btn { min-height: 40px; }\n",
 "  .gex-warnbox { margin-bottom: 10px; padding: 8px 10px; border-radius: 6px; font-size: 0.8rem;\n",
 "    background: rgba(227,179,65,0.12); border: 1px solid rgba(227,179,65,0.45); }\n",
 "  .gex-tree { border: 1px solid var(--color-border, #333a45); border-radius: 6px; max-height: 240px; overflow-y: auto; margin-bottom: 10px; }\n",
 "  .gref .gex-fold { display: block; width: 100%; text-align: left; padding: 8px 10px !important; font-size: 0.82rem !important;\n",
 "    background: transparent !important; color: var(--color-text-primary, #e8eaed) !important; border: none !important; border-radius: 0 !important; cursor: pointer; }\n",
 "  .gref .gex-fold.on { background: rgba(16,185,129,0.18) !important; color: var(--color-accent, #10b981) !important; font-weight: 600; }\n",
 "  .gex-field { display: flex; flex-direction: column; gap: 4px; font-size: 0.8rem; color: var(--color-text-secondary, #9aa4b2); margin-bottom: 6px; }\n",
 "  .gex-toast { position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 60; max-width: 80%;\n",
 "    padding: 8px 14px; border-radius: 8px; background: #10372b; border: 1px solid var(--color-accent, #10b981);\n",
 "    color: #e8eaed; font-size: 0.82rem; box-shadow: 0 8px 24px rgba(0,0,0,0.4); }\n",
 "  .gex-toast.bad { background: #3a1a1f; border-color: #f87171; }\n",
 "  .gex-field .gex-in { flex: 0 0 auto; }\n",
 "  .gex-chlist { max-height: min(52vh, 560px); overflow-y: auto; border: 1px solid var(--color-border, #333a45); border-radius: 6px; margin-bottom: 4px; }\n",
 "  .gex-chrow { display: flex; gap: 8px; align-items: stretch; padding: 3px 0; border-bottom: 1px solid var(--color-border, #333a45); cursor: pointer; }\n",
 "  .gex-chrow:hover { background: var(--color-surface-muted, #232a33); }\n",
 "  .gex-chrow.on { background: rgba(16,185,129,0.14); }\n",
 "  .gex-chrow > div { flex: 1; min-width: 0; }\n",
 "  .gex-chn { flex: 0 0 4.2em; text-align: right; padding-top: 1px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.72rem; color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gex-chrow .gex-dl { background: transparent; padding: 0 8px 0 0; }\n",
 "  .gex-dl mark { background: rgba(255,255,255,0.16); color: inherit; border-radius: 2px; padding: 0 1px; }\n",
 "  .gex-dl.minus mark { background: rgba(248,113,113,0.35); } .gex-dl.plus mark { background: rgba(16,185,129,0.4); }\n",
 "  .gex-num { max-width: 160px; }\n",
 "  .gex-menu { position: absolute; z-index: 40; min-width: 280px; max-width: 380px; max-height: 70vh; overflow-y: auto; padding: 4px;\n",
 "    background: var(--color-surface, #1a2027); border: 1px solid var(--color-border, #333a45); border-radius: 8px; box-shadow: 0 12px 30px rgba(0,0,0,0.5); }\n",
 "  .gex-mh { padding: 8px 10px 4px; font-size: 0.68rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gex-mnone { padding: 4px 10px 8px; font-size: 0.76rem; color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gref .gex-mi { display: flex !important; width: 100%; align-items: center; gap: 10px; text-align: left; padding: 9px 10px !important; min-height: 40px;\n",
 "    background: transparent !important; color: var(--color-text-primary, #e8eaed) !important; border: none !important; border-radius: 5px !important;\n",
 "    font-size: 0.84rem !important; font-weight: 500; cursor: pointer; }\n",
 "  .gref .gex-mi:hover { background: var(--color-surface-muted, #232a33) !important; }\n",
 "  .gref .gex-mi small { margin-left: auto; color: var(--color-text-secondary, #9aa4b2); font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.72rem; }\n",
 "  .gref .gex-mi.gex-mlink { color: var(--color-accent, #10b981) !important; }\n",
 "  .gex-vrow { display: flex; align-items: center; gap: 8px; padding: 7px 4px; border-bottom: 1px solid var(--color-border, #333a45); font-size: 0.82rem; }\n",
 "  .gex-vrow > div { flex: 1; min-width: 0; } .gex-vrow small { display: block; color: var(--color-text-secondary, #9aa4b2); font-size: 0.74rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n",
 "  .gex-snippre { margin: 4px 0 10px; padding: 6px 8px; background: var(--color-surface-muted, #232a33); border-radius: 5px; font-size: 0.76rem; max-height: 9em; overflow: auto; }\n",
 "  .gex-oline { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 5px; cursor: pointer; font-size: 0.8rem; }\n",
 "  .gex-oline:hover { background: var(--color-surface-muted, #232a33); }\n",
 "  .gex-oline.here { background: rgba(16,185,129,0.12); }\n",
 "  .gex-oline:not(.tool) { padding-left: 22px; }\n",
 "  .gex-otool { font-family: ui-monospace, Menlo, Consolas, monospace; font-weight: 700; color: #4EC9B0; min-width: 2.6em; }\n",
 "  .gex-oop { width: 6px; height: 6px; border-radius: 50%; background: var(--color-text-secondary, #9aa4b2); flex: none; }\n",
 "  .gex-olabel { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n",
 "  .gex-pv { flex: 0 0 38%; min-height: 0; display: flex; flex-direction: column; border-bottom: 1px solid var(--color-border, #333a45); }\n",
 "  .gex-pv.closed { flex: 0 0 auto; }\n",
 "  .gex-pv.closed .gex-pvcv, .gex-pv.closed .gex-travel, .gex-pv.closed .gex-pvkey { display: none; }\n",
 "  .gex-pvh { display: flex; align-items: center; gap: 10px; padding: 4px 10px; font-size: 0.76rem; min-height: 32px; }\n",
 "  .gex-pvkey { color: var(--color-text-secondary, #9aa4b2); display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap; }\n",
 "  .gex-pvkey i { display: inline-block; width: 14px; height: 0; margin-left: 6px; border-top: 2px solid #56b6e6; }\n",
 "  .gex-pvkey i.rap { border-top: 2px dashed rgba(255,140,0,0.8); } .gex-pvkey i.cur { border-top: 3px solid #fff; }\n",
 "  .gref .gex-pvtog { background: transparent !important; border: none !important; padding: 4px 6px !important; color: var(--color-accent, #10b981) !important;\n",
 "    font-size: 0.76rem !important; font-weight: 600; cursor: pointer; border-radius: 4px !important; }\n",
 "  .gex-pvcv { flex: 1 1 auto; min-height: 0; width: 100%; display: block; cursor: crosshair; }\n",
 "  .gex-travel { padding: 4px 10px 6px; font-size: 0.74rem; color: var(--color-text-secondary, #9aa4b2); }\n",
 "  .gex-tok { color: #10b981; } .gex-tbad { color: #e3b341; font-weight: 600; }\n",
 "  #gref-root .CodeMirror-foldgutter { width: 14px; }\n",
 "  #gref-root .CodeMirror-foldgutter-open, #gref-root .CodeMirror-foldgutter-folded { color: var(--color-text-secondary, #9aa4b2); cursor: pointer; }\n",
 "  #gref-root .CodeMirror-foldmarker { color: #fff; background: var(--color-accent, #10b981); border-radius: 3px; padding: 0 5px; text-shadow: none; font-family: system-ui; }\n",
 "  @media (orientation: portrait) {\n",
 "    .gex-name { max-width: 24ch; }\n",
 "    .gex-pv { flex-basis: 45%; }\n",
 "  }\n",
 "</style>\n",
 "\n",
 "<div class=\"gref\" id=\"gref-root\">\n",
 "  <div class=\"gref-brandbar\">\n",
 "    <img class=\"gref-logo\" id=\"gref-logo\" alt=\"\" onerror=\"this.style.visibility='hidden'\">\n",
 "    <div class=\"gref-brand\"><div class=\"gref-eyebrow\">Plugin</div><div class=\"gref-title\">G-code Explorer</div>\n",
 "      <div class=\"gref-verrow\"><span class=\"gref-version\" id=\"gref-version\" title=\"G-code Explorer version\"></span>\n",
 "        <a class=\"gref-manlink\" href=\"https://github.com/stmoha/ncsender-plugin-gcode-reference#readme\" target=\"_blank\" rel=\"noopener\"\n",
 "           title=\"What each tab does and how to use it (opens in a new tab)\">Manual</a></div></div>\n",
 "    <button type=\"button\" class=\"gcfg-btn gref-close\" onclick=\"grefClose()\" title=\"Close G-code Explorer. Your place on every tab, and any edits, are kept for next time.\">\n",
 "      <span style=\"font-size:15px;line-height:1\">&#10005;</span> Close</button>\n",
 "  </div>\n",
 "  <div class=\"gref-tabsbar\" style=\"display:flex;gap:6px;padding:0 16px;border-bottom:1px solid var(--color-border, #333a45)\">\n",
 "    <button class=\"gref-tab\" id=\"gref-tab-reference\" onclick=\"grefSwitchTab('reference')\">\n",
 "      <span class=\"gref-tab-ic\" style=\"display:inline-flex\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 3h6a4 4 0 0 1 4 4v14a3",
 " 3 0 0 0-3-3H2z\"/><path d=\"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z\"/></svg></span>\n",
 "      <span>Reference</span>\n",
 "    </button>\n",
 "    <button class=\"gref-tab\" id=\"gref-tab-explain\" onclick=\"grefSwitchTab('explain')\">\n",
 "      <span class=\"gref-tab-ic\" style=\"display:inline-flex\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><p",
 "ath d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"/></svg></span>\n",
 "      <span>G-code Editor</span>\n",
 "    </button>\n",
 "    <button class=\"gref-tab\" id=\"gref-tab-navigator\" onclick=\"grefSwitchTab('navigator')\">\n",
 "      <span class=\"gref-tab-ic\" style=\"display:inline-flex\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"3 11 22 2 13 21 1",
 "1 13 3 11\"/></svg></span>\n",
 "      <span>Explorer</span>\n",
 "    </button>\n",
 "    <button class=\"gref-tab\" id=\"gref-tab-manual\" onclick=\"grefSwitchTab('manual')\">\n",
 "      <span class=\"gref-tab-ic\" style=\"display:inline-flex\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a",
 "2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/><line x1=\"16\" y1=\"13\" x2=\"8\" y2=\"13\"/><line x1=\"16\" y1=\"17\" x2=\"8\" y2=\"17\"/><polyline points=\"10 9 9 9 8 9\"/></svg></span>\n",
 "      <span>NC Manual</span>\n",
 "    </button>\n",
 "    <button class=\"gref-tab\" id=\"gref-tab-settings\" style=\"display:none\" onclick=\"grefSwitchTab('settings')\">\n",
 "      <span class=\"gref-tab-ic\" style=\"display:inline-flex\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><pa",
 "th d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0",
 " 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.6",
 "5 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z\"/></svg></span>\n",
 "      <span>Settings</span>\n",
 "    </button>\n",
 "    <div class=\"gn-keys-note\" id=\"gn-keys-note\" style=\"display:none\"></div>\n",
 "  </div>\n",
 "  <div class=\"gref-head\">\n",
 "    <div id=\"gref-panel-search\">\n",
 "      <div class=\"gref-search-wrap\">\n",
 "        <input class=\"gref-search\" id=\"gref-search\" type=\"text\"\n",
 "               placeholder=\"Search: G38.2, $110, dwell, tool change, laser...\"\n",
 "               autocomplete=\"off\" spellcheck=\"false\">\n",
 "        <button class=\"gref-search-clear\" id=\"gref-search-clear\" type=\"button\" title=\"Clear search\" aria-label=\"Clear search\" style=\"display:none\">\n",
 "          <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"/><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"/></svg>\n",
 "        </button>\n",
 "      </div>\n",
 "    </div>\n",
 "  </div>\n",
 "\n",
 "  <div class=\"gref-settings\" id=\"gref-settings\">\n",
 "    <div class=\"gcfg\">\n",
 "      <div class=\"gcfg-card\">\n",
 "        <div class=\"gcfg-title\">Terminal lookup</div>\n",
 "        <div class=\"gcfg-row\">\n",
 "          <input type=\"checkbox\" id=\"gcfg-terminal-lookup\" style=\"width:auto !important\">\n",
 "          <label for=\"gcfg-terminal-lookup\" style=\"margin:0;font-weight:400\">\n",
 "            Enable <code>?keyword</code> / <code>??line</code> in the Console\n",
 "          </label>\n",
 "        </div>\n",
 "        <div class=\"gcfg-hint\">Typing <code>?dwell</code> or <code>??G1 X10 F500</code> opens documentation\n",
 "          instead of sending the text to the controller; <code>??</code> alone opens this reference unfiltered.\n",
 "          A bare <code>?</code> (status query) is never intercepted.\n",
 "          On ncSender 2.0.191 and later, other commands keep flowing while the dialog is open;\n",
 "          on older versions it pauses command streaming until closed, so avoid lookups mid-job there.</div>\n",
 "        <div class=\"gcfg-status\" id=\"gcfg-status\"></div>\n",
 "      </div>\n",
 "\n",
 "      <div class=\"gcfg-card\">\n",
 "        <div class=\"gcfg-title\">Keyboard shortcut</div>\n",
 "        <div class=\"gcfg-row\" style=\"flex-wrap:wrap\">\n",
 "          <input type=\"text\" id=\"gcfg-shortcut\" class=\"gcfg-keycap\" readonly value=\"Not set\"\n",
 "                 aria-label=\"Shortcut that opens G-code Explorer\">\n",
 "          <button type=\"button\" class=\"gcfg-btn\" id=\"gcfg-shortcut-set\">Change&hellip;</button>\n",
 "          <button type=\"button\" class=\"gcfg-btn\" id=\"gcfg-shortcut-clear\">Clear</button>\n",
 "        </div>\n",
 "        <div class=\"gcfg-hint\" style=\"margin-left:0\">Opens G-code Explorer from anywhere in ncSender. This is the same\n",
 "          setting as ncSender&rsquo;s Settings &rarr; Controls &rarr; Plugins, so a change in either place shows in both.\n",
 "          Needs an ncSender with plugin shortcuts (2.0.210 or later).</div>\n",
 "        <div class=\"gcfg-status\" id=\"gcfg-shortcut-status\" style=\"margin-left:0\"></div>\n",
 "      </div>\n",
 "\n",
 "      <div class=\"gcfg-card\">\n",
 "        <div class=\"gcfg-title\">About this reference</div>\n",
 "        <div style=\"font-size:0.83rem;line-height:1.55;color:var(--color-text-primary,#e8eaed)\">\n",
 "          <p style=\"margin:6px 0\"><b>Sources.</b> The documentation in this plugin is compiled from:</p>\n",
 "          <ul style=\"margin:4px 0 10px 18px;padding:0\">\n",
 "            <li><a href=\"https://resources.sienci.com/view/slb-firmware-flashing/\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">Sienci Labs SLB/SLB&#8209;EXT firmware documentation</a> &mdash; the official settin",
 "gs tables, including SLB&#8209;EXT factory defaults and Sienci&rsquo;s &ldquo;unused&rdquo;/&ldquo;advanced&rdquo; notes.</li>\n",
 "            <li><a href=\"https://github.com/grblHAL/core\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">grblHAL core source</a> &mdash; the canonical setting registry and descriptions for mainline (Main_grblHAL) b",
 "uilds, including settings the Sienci tables don&rsquo;t cover and the current numbering (e.g. laser XY offset at $770/$771, formerly $741/$742 on SLB 5.0.x firmware).</li>\n",
 "            <li><a href=\"https://petervanderwalt.github.io/grblhal_docs/\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">grblHAL community docs</a> &mdash; the complete G&#8209;code and M&#8209;code reference the c",
 "ommand entries are based on.</li>\n",
 "            <li><a href=\"https://github.com/siganberg/ncSender\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">ncSender</a> &mdash; the plugin API, and the <code>/api/firmware</code> endpoint (which controller is c",
 "onnected, plus ncSender&rsquo;s cache of its own <code>$ES</code>/<code>$$</code> settings list) that powers the live &ldquo;on this controller&rdquo; check.</li>\n",
 "            <li><a href=\"https://plugins.octoprint.org/plugins/marlingcodedocumentation/\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">OctoPrint Marlin G&#8209;code Documentation</a> &mdash; the plugin that inspi",
 "red this one.</li>\n",
 "            <li><a href=\"https://github.com/siganberg/ncsender-plugin-rapidchangeatc\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">Rapid Change ATC</a>, <a href=\"https://github.com/siganberg/ncsender-plugin-manua",
 "ltoolchanger\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">Manual Tool Changer</a>, <a href=\"https://github.com/siganberg/ncsender-plugin-pneumaticatc\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-acce",
 "nt,#10b981)\">Pneumatic ATC</a>, <a href=\"https://github.com/siganberg/ncsender-plugin-autodustboot\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">AutoDustboot</a> and <a href=\"https://github.com/slgreen22/ncsender",
 "-plugin-dustdocker-dustboot\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">Dust Docker</a> plugin repositories &mdash; the source for the commands documented under <em>Plugin codes</em> (<code>$TLS</code>, <code>$",
 "SLOT&lt;n&gt;</code>, <code>$POCKET1</code>, <code>$PROBE</code>, <code>$MEASURE_TLO</code>, <code>$ADB_&hellip;</code>, the Dust Docker macros).</li>\n",
 "            <li><a href=\"https://github.com/gnea/grbl/wiki\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">Grbl 1.1 wiki</a>, the <a href=\"https://github.com/bdring/FluidNC\" target=\"_blank\" rel=\"noopener\" style=\"co",
 "lor:var(--color-accent,#10b981)\">FluidNC source</a> and ncSender&rsquo;s Grbl/FluidNC translators &mdash; which codes run on each controller.</li>\n",
 "            <li><a href=\"https://github.com/Sienci-Labs/sienci-atci-plugin\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--color-accent,#10b981)\">Sienci ATCi plugin</a> &mdash; <code>M960</code> and the keepout settings <code>$683</code>",
 "&#8211;<code>$687</code>.</li>\n",
 "          </ul>\n",
 "          <p style=\"margin:6px 0\"><b>Which controllers this applies to.</b> ncSender drives grblHAL, classic Grbl 1.1 and FluidNC. The entries are written for grblHAL; when ncSender is connected the reference knows which one you have, marks",
 " codes it can&rsquo;t run &ldquo;not on this controller&rdquo;, and every G/M/$ entry shows how it fares on all three:</p>\n",
 "          <ul style=\"margin:4px 0 6px 18px;padding:0\">\n",
 "            <li><b>Sienci SLB / SLB&#8209;EXT (grblHAL)</b> &mdash; fully covered. Defaults are labeled &ldquo;SLB&#8209;EXT default&rdquo;, Sienci&#8209;specific settings (button macros $450s, ring/rail LEDs $664/$665, spindle slots $511+,",
 " ATCi keepout $683&#8211;$687) are included, and entries note where Main_grblHAL renumbered older SLB 5.0.x settings.</li>\n",
 "            <li><b>Other grblHAL boards</b> &mdash; core G/M&#8209;codes and settings apply as documented; Sienci&#8209;specific entries are simply flagged &ldquo;not on this controller&rdquo;, since every grblHAL build only has the setting",
 "s its features compile in.</li>\n",
 "            <li><b>Classic Grbl 1.1</b> &mdash; ncSender translates for it: it works out expressions, parameters and o&#8209;word IF/ELSE itself, turns M6 into a &ldquo;load tool&rdquo; pause, and stops lines Grbl can&rsquo;t run (M62&#8211",
 ";M68 I/O, G43&nbsp;H, G59.1&#8211;59.3, G65, override control, loops) with an explanation. Lines are limited to 79 characters. Only $0&#8211;$132 exist, and a few (like $4, $5, $10, $22, $32) are simpler than on grblHAL &mdash; their entrie",
 "s say how.</li>\n",
 "            <li><b>FluidNC</b> &mdash; runs most grblHAL G&#8209;code as written, including expressions, o&#8209;word flow control, M62&#8211;M68 I/O (with pins set up in config.yaml) and M70&#8211;M73. No canned cycles, tool table or G65. ",
 "Machine setup lives in config.yaml: the numbered settings ncSender sees are read&#8209;only copies, and their entries name the config.yaml key to change. FluidNC&rsquo;s own <code>$</code> commands (<code>$CD</code>, <code>$SS</code>, <code",
 ">$LocalFS/&hellip;</code> &hellip;) are under <em>$ Commands</em>.</li>\n",
 "          </ul>\n",
 "          <p style=\"margin:6px 0;color:var(--color-text-secondary,#9aa4b2)\">The live check reads ncSender&rsquo;s cached copy of your controller&rsquo;s settings (from <code>$ES</code>/<code>$$</code>). After flashing new firmware, refresh ",
 "ncSender&rsquo;s Firmware tab once so the cache re&#8209;reads them; this reference picks it up the next time it opens.</p>\n",
 "        </div>\n",
 "      </div>\n",
 "    </div>\n",
 "  </div>\n",
 "\n",
 "  <div class=\"gref-manual\" id=\"gref-manual\" style=\"display:none;flex:1;flex-direction:column;min-height:0\">\n",
 "    <div style=\"display:flex;align-items:center;gap:8px;padding:8px 16px;font-size:0.78rem;color:var(--color-text-secondary,#9aa4b2)\">\n",
 "      <button class=\"gref-mnav\" id=\"gref-man-back\" onclick=\"grefManualNav(-1)\" title=\"Back\" aria-label=\"Back\" disabled>\n",
 "        <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"15 18 9 12 15 6\"/></svg></button>\n",
 "      <button class=\"gref-mnav\" id=\"gref-man-fwd\" onclick=\"grefManualNav(1)\" title=\"Forward\" aria-label=\"Forward\" disabled>\n",
 "        <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"9 18 15 12 9 6\"/></svg></button>\n",
 "      <button class=\"gref-mnav\" id=\"gref-man-home\" onclick=\"grefManualNav(0)\" title=\"Manual home page\" aria-label=\"Manual home page\">\n",
 "        <svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V21h14V9.5\"/></svg></button>\n",
 "      <span style=\"margin-left:4px\">Browsing the official ncSender manual</span>\n",
 "      <span style=\"flex:1\"></span>\n",
 "      <a href=\"https://siganberg.github.io/ncSender.manual/\" target=\"_blank\" rel=\"noopener\"\n",
 "         style=\"color:var(--color-accent,#10b981);text-decoration:none\">Open in new tab &#8599;</a>\n",
 "    </div>\n",
 "    <iframe id=\"gref-manual-frame\" title=\"ncSender Manual\"\n",
 "            style=\"flex:1;width:100%;border:0;border-top:1px solid var(--color-border,#333a45);background:#fff\"></iframe>\n",
 "  </div>\n",
 "\n",
 "  <div class=\"gref-body\" id=\"gref-body\"></div>\n",
 "  <div id=\"gn-host\" style=\"display:none;flex:1;min-height:0;min-width:0;overflow:hidden\"></div>\n",
 "\n",
 "  <div class=\"gref-foot\" id=\"gref-foot\">\n",
 "    Terminal shortcuts: <code>?keyword</code> looks up docs (e.g. <code>?dwell</code>, <code>?$110</code>) &nbsp;&middot;&nbsp;\n",
 "    <code>??G1 X10 F500</code> explains a line word by word &nbsp;&middot;&nbsp;\n",
 "    <code>??</code> on its own opens this reference, unfiltered. To list everything your controller supports, run <code>$ES</code> / <code>$EE</code> / <code>$EA</code> on grblHAL, or <code>$CMD</code> / <code>$E</code> / <code>$A</code> on",
 " FluidNC.\n",
 "  </div>\n",
 "</div>\n",
 "\n",
 "<script>\n",
 "  (function () {\n",
 "    var DATA = @@PAYLOAD@@;\n",
 "    var BUILD_ID = '2.3.1-dc35f84f9e3c';\n",
 "\n",
 "    /* ---------------- one live instance ----------------\n",
 "       ncSender builds a plugin dialog from scratch every time it opens,\n",
 "       which used to throw away everything: the search, pasted code, the\n",
 "       Explorer map, the manual page. Instead the first instance keeps\n",
 "       living. Its root element is moved out of the dialog as it closes\n",
 "       and back into the next dialog in place of the fresh copy, so every\n",
 "       tab picks up where it was left. A different build (plugin updated)\n",
 "       starts over. */\n",
 "    var FRESH_ROOT = (function () {\n",
 "      var me = document.currentScript, el = me && me.previousElementSibling;\n",
 "      while (el && el.id !== 'gref-root') el = el.previousElementSibling;\n",
 "      return el || document.getElementById('gref-root');\n",
 "    })();\n",
 "    var LIVE = window.__gcodeExplorer;\n",
 "    if (LIVE && LIVE.build === BUILD_ID && LIVE.root && FRESH_ROOT && LIVE.root !== FRESH_ROOT && !LIVE.isShown()) {\n",
 "      try { LIVE.adopt(FRESH_ROOT, DATA); return; } catch (e) { /* start fresh below */ }\n",
 "    }\n",
 "    if (LIVE && LIVE.root !== FRESH_ROOT && !(LIVE.isShown && LIVE.isShown()) && LIVE.dispose) {\n",
 "      try { LIVE.dispose(); } catch (e) {}\n",
 "    }\n",
 "\n",
 "    /* Per-category color keys with dark- and light-theme variants.\n",
 "       The dialog renders in ncSender's main document, so we detect the\n",
 "       active theme from the computed text color (dark text = light theme)\n",
 "       and pick the palette with proper contrast. Chips, entry code chips,\n",
 "       and badges all share these colors. */\n",
 "    var CATEGORIES = [\n",
 "      { id: 'all',      label: 'All',            dark: '#10b981', light: '#047857', accent: true },\n",
 "      { id: 'motion',   label: 'Motion',         dark: '#4da3ff', light: '#1565c0' },\n",
 "      { id: 'coords',   label: 'Coordinates',    dark: '#b48cff', light: '#6a3ab2' },\n",
 "      { id: 'probing',  label: 'Probing',        dark: '#ff9f43', light: '#c65a00' },\n",
 "      { id: 'spindle',  label: 'Spindle/Laser',  dark: '#ff6b81', light: '#c62839' },\n",
 "      { id: 'coolant',  label: 'Coolant',        dark: '#3ec1d3', light: '#00838f' },\n",
 "      { id: 'tool',     label: 'Tooling',        dark: '#ffd166', light: '#8d6e00' },\n",
 "      { id: 'cycles',   label: 'Canned Cycles',  dark: '#f78fb3', light: '#ad3b66' },\n",
 "      { id: 'modes',    label: 'Modes',          dark: '#7bed9f', light: '#2e7d32' },\n",
 "      { id: 'program',  label: 'Program Flow',   dark: '#c8d6e5', light: '#455a64' },\n",
 "      { id: 'io',       label: 'I/O',            dark: '#70a1ff', light: '#3949ab' },\n",
 "      { id: 'params',   label: 'Parameters',     dark: '#bef264', light: '#4d7c0f' },\n",
 "      { id: 'plugin',   label: 'Plugin codes', dark: '#e77f67', light: '#bf360c' },\n",
 "      { id: 'setting',  label: '$ Settings',     dark: '#2dd4bf', light: '#0f766e' },\n",
 "      { id: 'system',   label: '$ Commands',     dark: '#48dbfb', light: '#0277bd' }\n",
 "    ];\n",
 "\n",
 "    var IS_LIGHT = (function () {\n",
 "      try {\n",
 "        var el = document.getElementById('gref-root');\n",
 "        var c = (window.getComputedStyle ? window.getComputedStyle(el).color : '') || '';\n",
 "        var m = c.match(/(\\d+)\\D+(\\d+)\\D+(\\d+)/);\n",
 "        if (!m) return false;\n",
 "        // dark text means light theme\n",
 "        return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) < 128;\n",
 "      } catch (e) { return false; }\n",
 "    })();\n",
 "\n",
 "    var CAT_COLOR = {};\n",
 "    CATEGORIES.forEach(function (c) { CAT_COLOR[c.id] = IS_LIGHT ? c.light : c.dark; });\n",
 "    function catColor(id) { return CAT_COLOR[id] || (IS_LIGHT ? '#455a64' : '#9aa4b2'); }\n",
 "\n",
 "    /* Build one unified entry list with a type tag. */\n",
 "    var ALL = [];\n",
 "    DATA.gcodes.forEach(function (e) { e._type = 'gcode'; ALL.push(e); });\n",
 "    DATA.settings.forEach(function (e) {\n",
 "      ALL.push({ _type: 'setting', code: e.code, aliases: [], name: e.name,\n",
 "                 category: 'setting', modal: null, desc: e.desc, syntax: e.code + '=<value>',\n",
 "                 params: {}, example: e.code + '=1', tips: e.tips || null, keywords: e.keywords,\n",
 "                 ctrl: e.ctrl || null });\n",
 "    });\n",
 "    DATA.system.forEach(function (e) {\n",
 "      ALL.push({ _type: 'system', code: e.code, aliases: e.aliases || [], name: e.name,\n",
 "                 category: 'system', modal: null, desc: e.desc, syntax: e.syntax || e.code,\n",
 "                 params: e.params || {}, example: e.example || e.code, tips: e.tips || null,\n",
 "                 keywords: e.keywords, support: e.support || null });\n",
 "    });\n",
 "\n",
 "    /* code -> entry lookup map (canonical codes + aliases, uppercased). */\n",
 "    var CODEMAP = {};\n",
 "    ALL.forEach(function (e) {\n",
 "      CODEMAP[e.code.toUpperCase()] = e;\n",
 "      (e.aliases || []).forEach(function (a) { CODEMAP[a.toUpperCase()] = e; });\n",
 "    });\n",
 "\n",
 "    var state = { tab: DATA.initialTab || 'reference', query: DATA.initialQuery || '',\n",
 "                  category: 'all', explainText: DATA.initialExplain || '', open: {},\n",
 "                  gfile: { status: 'idle', name: '', lines: [] },\n",
 "                  gsel: { anchor: -1, from: -1, to: -1 }, gfocus: -1,\n",
 "                  fsearch: { q: '', matches: [], cur: -1 },\n",
 "                  src: 'file', paste: { text: '', lines: [] }, rendered: 0, splitPct: 42, splitPctV: 40, splitPctEd: 62, splitPctVEd: 60 };\n",
 "    // terminal ??<line> payloads open as pasted code so line numbers,\n",
 "    // click-to-locate and find all work on them\n",
 "    if (DATA.initialExplain) {\n",
 "      state.src = 'paste';\n",
 "      state.paste.text = DATA.initialExplain;\n",
 "      state.paste.lines = DATA.initialExplain.split(/\\r?\\n/);\n",
 "      state.gsel = { anchor: 0, from: 0, to: state.paste.lines.length - 1 };\n",
 "    }\n",
 "\n",
 "    /* ---------------- controller cross-check ----------------\n",
 "       ncSender serves /api/firmware: which controller family is\n",
 "       connected (protocol: grblhal | grbl | fluidnc) and its cached\n",
 "       settings list ($ES/$$). We use the settings to flag database\n",
 "       settings that don't exist on THIS machine and show live values,\n",
 "       and the protocol to mark G/M/$ codes it can't run. Fails soft:\n",
 "       no data, no flags. */\n",
 "    var MACHINE = { state: 'loading', has: {}, values: {}, fw: '', protocol: null };\n",
 "    var CTRL_LABEL = { grblhal: 'grblHAL', grbl: 'Grbl 1.1', fluidnc: 'FluidNC' };\n",
 "    var CTRL_ORDER = ['grblhal', 'grbl', 'fluidnc'];\n",
 "\n",
 "    function apiBase() {\n",
 "      try {\n",
 "        if (window.ncSender && typeof window.ncSender.getApiBaseUrl === 'function')\n",
 "          return window.ncSender.getApiBaseUrl(null);\n",
 "      } catch (e) {}\n",
 "      try {\n",
 "        if (window.parent && window.parent.ncSender && typeof window.parent.ncSender.getApiBaseUrl === 'function')\n",
 "          return window.parent.ncSender.getApiBaseUrl(null);\n",
 "      } catch (e) {}\n",
 "      return '';\n",
 "    }\n",
 "\n",
 "    function rerenderMachineViews() {\n",
 "      if (state.tab === 'reference') renderReference();\n",
 "      else if (state.tab === 'explain') { try { updateExout(); } catch (e) {} }\n",
 "    }\n",
 "\n",
 "    var machineSig = '';\n",
 "    function loadMachineSettings() {\n",
 "      if (typeof fetch === 'undefined') { MACHINE.state = 'unavailable'; return; }\n",
 "      try {\n",
 "        fetch(apiBase() + '/api/firmware')\n",
 "          .then(function (r) { return r && r.ok ? r.json() : null; })\n",
 "          .then(function (data) {\n",
 "            var settings = data && (data.settings || data.Settings);\n",
 "            var named = false;\n",
 "            MACHINE.has = {}; MACHINE.values = {}; MACHINE.protocol = null;\n",
 "            if (settings && Object.keys(settings).length > 0) {\n",
 "              Object.keys(settings).forEach(function (k) {\n",
 "                if (!/^\\d+$/.test(k)) return;\n",
 "                MACHINE.has[k] = true;\n",
 "                var v = settings[k] || {};\n",
 "                if (v.name || v.Name) named = true;\n",
 "                var val = (v.value !== undefined && v.value !== null) ? v.value\n",
 "                        : (v.Value !== undefined && v.Value !== null) ? v.Value : null;\n",
 "                if (val !== null) MACHINE.values[k] = String(val);\n",
 "              });\n",
 "              MACHINE.state = 'ready';\n",
 "            } else {\n",
 "              MACHINE.state = 'unavailable';\n",
 "            }\n",
 "            MACHINE.fw = String((data && (data.firmwareVersion || data.FirmwareVersion)) || '');\n",
 "            // Connected: ncSender says which family. Disconnected it sends\n",
 "            // null; a cached list with setting names can only have come\n",
 "            // from grblHAL's $ES, and FluidNC names itself in its version.\n",
 "            var p = data && (data.protocol || data.Protocol);\n",
 "            if (p && CTRL_LABEL[p]) MACHINE.protocol = p;\n",
 "            else if (/fluidnc/i.test(MACHINE.fw)) MACHINE.protocol = 'fluidnc';\n",
 "            else if (named) MACHINE.protocol = 'grblhal';\n",
 "            machineChanged();\n",
 "          })\n",
 "          .catch(function () {\n",
 "            MACHINE.state = 'unavailable';\n",
 "            machineChanged();\n",
 "          });\n",
 "      } catch (e) { MACHINE.state = 'unavailable'; }\n",
 "    }\n",
 "    // only redraw when something differs, so a reopened dialog keeps its\n",
 "    // scroll position and open cards\n",
 "    function machineChanged() {\n",
 "      var sig = JSON.stringify([MACHINE.state, MACHINE.protocol, MACHINE.fw, MACHINE.values, Object.keys(MACHINE.has).length]);\n",
 "      if (sig === machineSig) return;\n",
 "      machineSig = sig;\n",
 "      rerenderMachineViews();\n",
 "    }\n",
 "    loadMachineSettings();\n",
 "\n",
 "    /* Support of an entry on one controller family: [status, note].\n",
 "       status: yes | part | ncs | plug | no | null (unknown). grblHAL is\n",
 "       the baseline the entries are written for, so it defaults to yes. */\n",
 "    function supportFor(e, proto) {\n",
 "      var s = e.support && e.support[proto];\n",
 "      if (s) return s;\n",
 "      if (proto === 'grblhal' && e._type !== 'setting') return ['yes'];\n",
 "      return [null];\n",
 "    }\n",
 "    /* Can the connected controller run this entry? true/false/null. */\n",
 "    function runsHere(e) {\n",
 "      if (!MACHINE.protocol || e._type === 'setting') return null;\n",
 "      var st = supportFor(e, MACHINE.protocol)[0];\n",
 "      if (st === 'no') return false;\n",
 "      if (st === null) return null;\n",
 "      return true;\n",
 "    }\n",
 "    var SUPPORT_LOOK = {\n",
 "      yes:  { sym: '\\u2713', word: 'runs as documented' },\n",
 "      part: { sym: '\\u25D0', word: 'with limits' },\n",
 "      ncs:  { sym: '\\u21BB', word: 'handled by ncSender' },\n",
 "      plug: { sym: '\\u21BB', word: 'handled by the plugin' },\n",
 "      no:   { sym: '\\u2717', word: 'not supported' }\n",
 "    };\n",
 "    function supportColor(st) {\n",
 "      if (st === 'yes') return IS_LIGHT ? '#047857' : '#10b981';\n",
 "      if (st === 'no') return IS_LIGHT ? '#c62839' : '#ff6b81';\n",
 "      if (st === 'part') return IS_LIGHT ? '#9a6700' : '#e3b341';\n",
 "      return IS_LIGHT ? '#0277bd' : '#48dbfb';\n",
 "    }\n",
 "    /* \"Controllers\" row for a G/M/$ card: one pill per family plus the\n",
 "       notes that aren't plain yes. The connected controller is outlined\n",
 "       and its note listed first. */\n",
 "    function renderSupport(e) {\n",
 "      if (!e.support) return '';\n",
 "      var pills = '', notes = [];\n",
 "      var order = CTRL_ORDER.slice();\n",
 "      if (MACHINE.protocol) {\n",
 "        order.splice(order.indexOf(MACHINE.protocol), 1);\n",
 "        order.unshift(MACHINE.protocol);\n",
 "      }\n",
 "      CTRL_ORDER.forEach(function (proto) {\n",
 "        var sp = supportFor(e, proto), st = sp[0];\n",
 "        if (!st) return;\n",
 "        var look = SUPPORT_LOOK[st], col = supportColor(st);\n",
 "        var here = proto === MACHINE.protocol;\n",
 "        pills += '<span class=\"gref-badge\" title=\"' + esc(CTRL_LABEL[proto] + ': ' + look.word + (here ? ' (connected)' : '')) +\n",
 "                 '\" style=\"text-transform:none;letter-spacing:0;font-size:0.72rem;color:' + col + ';border:1px solid ' + col +\n",
 "                 (here ? ';box-shadow:0 0 0 1px ' + col + ';font-weight:700' : '55') + '\">' +\n",
 "                 look.sym + ' ' + esc(CTRL_LABEL[proto]) + (here ? ' &middot; connected' : '') + '</span>';\n",
 "      });\n",
 "      var seen = {};\n",
 "      order.forEach(function (proto) {\n",
 "        var sp = supportFor(e, proto);\n",
 "        if (sp[1]) { notes.push('<b>' + esc(CTRL_LABEL[proto]) + ':</b> ' + esc(sp[1])); seen[sp[1]] = true; }\n",
 "      });\n",
 "      // the same note on every controller (plugin commands): say it once\n",
 "      var distinct = Object.keys(seen);\n",
 "      if (notes.length === CTRL_ORDER.length && distinct.length === 1) notes = [esc(distinct[0])];\n",
 "      var html = '<div class=\"gref-label\">Controllers</div><div style=\"display:flex;flex-wrap:wrap;gap:6px;margin:4px 0\">' + pills + '</div>';\n",
 "      if (notes.length) {\n",
 "        html += '<div style=\"font-size:0.8rem;color:var(--color-text-secondary,#9aa4b2);margin:4px 0 0\">' + notes.join('<br>') + '</div>';\n",
 "      }\n",
 "      return html;\n",
 "    }\n",
 "    /* Grbl 1.1 / FluidNC notes for a numbered setting: the connected\n",
 "       controller's note stands out, the others are listed quietly. */\n",
 "    function renderSettingNotes(e) {\n",
 "      if (!e.ctrl) return '';\n",
 "      var order = MACHINE.protocol === 'fluidnc' ? ['fluidnc', 'grbl'] : ['grbl', 'fluidnc'];\n",
 "      var html = '', quiet = [];\n",
 "      order.forEach(function (proto) {\n",
 "        if (!e.ctrl[proto]) return;\n",
 "        if (proto === MACHINE.protocol) {\n",
 "          html += '<div class=\"gref-tip\" style=\"border-left-color:' + supportColor('part') + ';color:var(--color-text-primary,#e8eaed)\">' +\n",
 "                  '<b>' + esc(CTRL_LABEL[proto]) + ' (connected):</b> ' + esc(e.ctrl[proto]) + '</div>';\n",
 "        } else {\n",
 "          quiet.push('<b>' + esc(CTRL_LABEL[proto]) + ':</b> ' + esc(e.ctrl[proto]));\n",
 "        }\n",
 "      });\n",
 "      if (quiet.length) {\n",
 "        html += '<div class=\"gref-label\">Other controllers</div>' +\n",
 "                '<div style=\"font-size:0.8rem;color:var(--color-text-secondary,#9aa4b2);margin:4px 0 0\">' + quiet.join('<br>') + '</div>';\n",
 "      }\n",
 "      return html;\n",
 "    }\n",
 "    /* Why a numbered setting is missing, in terms of the connected family. */\n",
 "    function absentReason() {\n",
 "      if (MACHINE.protocol === 'grbl')\n",
 "        return 'Classic Grbl 1.1 only has $0&ndash;$6, $10&ndash;$13, $20&ndash;$27, $30&ndash;$32 and $100&ndash;$132; everything else here is grblHAL&#8209;only.';\n",
 "      if (MACHINE.protocol === 'fluidnc')\n",
 "        return 'FluidNC only mirrors a few numbered settings ($10, $13, $20&ndash;$23, $30, $32, $100&ndash;$132); the rest of its setup lives in config.yaml &mdash; <code>$CD</code> shows it.';\n",
 "      return 'This setting isn&rsquo;t in your controller&rsquo;s settings list &mdash; the firmware build doesn&rsquo;t have the feature compiled in, or its plugin is disabled.';\n",
 "    }\n",
 "\n",
 "    /* ---------------- search ---------------- */\n",
 "    function normalizeCode(letter, num) {\n",
 "      // G01 -> G1, M06 -> M6, G38.2 stays G38.2\n",
 "      var n = parseFloat(num);\n",
 "      if (isNaN(n)) return letter.toUpperCase();\n",
 "      return letter.toUpperCase() + (n % 1 === 0 ? String(Math.round(n)) : String(n));\n",
 "    }\n",
 "\n",
 "    function search(query, category) {\n",
 "      var q = (query || '').trim().toLowerCase();\n",
 "      var results = [];\n",
 "      ALL.forEach(function (e) {\n",
 "        if (category !== 'all' && e.category !== category) return;\n",
 "        if (!q) { results.push({ e: e, score: 1 }); return; }\n",
 "        var score = 0;\n",
 "        var codeU = e.code.toLowerCase();\n",
 "        var aliasHit = (e.aliases || []).some(function (a) { return a.toLowerCase() === q; });\n",
 "        // exact / prefix code match (also try normalized: \"g01\" -> \"g1\")\n",
 "        var m = q.match(/^([a-z])0*(\\d+(?:\\.\\d+)?)$/);\n",
 "        var qNorm = m ? (m[1] + parseFloat(m[2])) : q;\n",
 "        if (codeU === q || codeU === qNorm || aliasHit) score = 100;\n",
 "        else if (codeU.indexOf(qNorm) === 0 || codeU.indexOf(q) === 0) score = 60;\n",
 "        else if ((e.keywords || []).some(function (k) { return k === q; })) score = 50;\n",
 "        else if ((e.keywords || []).some(function (k) { return k.indexOf(q) !== -1; })) score = 30;\n",
 "        else if (e.name.toLowerCase().indexOf(q) !== -1) score = 25;\n",
 "        else if ((e.desc || '').toLowerCase().indexOf(q) !== -1) score = 10;\n",
 "        if (score > 0) results.push({ e: e, score: score });\n",
 "      });\n",
 "      // equal scores: codes the connected controller can't run go last\n",
 "      // (numbered settings keep their order - absent ones are dimmed)\n",
 "      function sink(r) { return r.e._type !== 'setting' && runsHere(r.e) === false ? 1 : 0; }\n",
 "      results.forEach(function (r, i) { r.i = i; });\n",
 "      results.sort(function (a, b) { return (b.score - a.score) || (sink(a) - sink(b)) || (a.i - b.i); });\n",
 "      return results.map(function (r) { return r.e; });\n",
 "    }\n",
 "\n",
 "    /* ---------------- explain ---------------- */\n",
 "    function explainLine(line) {\n",
 "      var words = [];\n",
 "      var work = line;\n",
 "\n",
 "      // pull out comments first - they are annotations, not commands -\n",
 "      // except the ones that do something: (MSG, ...), (PRINT, ...),\n",
 "      // (DEBUG, ...), ncSender's (MSG, NCSENDER_PAUSE: title | text), and\n",
 "      // the markers ncSender and its tool-changer plugins write: tool\n",
 "      // change start/finish, zero keep, plugin prompts, gate abort blocks,\n",
 "      // and ncSender's (DONGLE:...), (DONGLE_WAIT:...) and (PLUGIN:...:out ...)\n",
 "      work = work.replace(/\\(([^)]*)\\)/g, function (mm, inner) {\n",
 "        var ce = null, extra = '';\n",
 "        var pause = inner.match(/^\\s*MSG\\s*,?\\s*:?\\s*NCSENDER_PAUSE\\b\\s*:?\\s*(.*)$/i);\n",
 "        if (pause) {\n",
 "          ce = CODEMAP['NCSENDER_PAUSE'];\n",
 "          var parts = pause[1].split('|');\n",
 "          extra = parts.length > 1\n",
 "            ? ' - title \"' + parts[0].trim() + '\", message \"' + parts.slice(1).join('|').trim() + '\"'\n",
 "            : (pause[1].trim() ? ' - \"' + pause[1].trim() + '\"' : '');\n",
 "        } else if (/^\\s*MSG\\s*[,:]?\\s*TOOL_CHANGE_(START|COMPLETE)\\b/i.test(inner)) {\n",
 "          ce = CODEMAP['TOOL_CHANGE_START'];\n",
 "        } else if (/^\\s*MSG\\s*[,:]?\\s*ZERO_KEEP_(START|END)\\b/i.test(inner)) {\n",
 "          ce = CODEMAP['ZERO_KEEP_START'];\n",
 "        } else if (/^\\s*MSG\\s*[,:]?\\s*PLUGIN_[^:]+:/i.test(inner)) {\n",
 "          ce = CODEMAP['(MSG, PLUGIN_...)'];\n",
 "        } else if (/^\\s*GATE_(ABORT_OFFERED|ABORT|END)\\s*$/i.test(inner)) {\n",
 "          ce = CODEMAP['(GATE_ABORT)'];\n",
 "        } else if (/^\\s*DONGLE_WAIT\\s*:/i.test(inner) || /^\\s*DONGLE_(ELSE|END)\\s*$/i.test(inner)) {\n",
 "          // ncSender: hold until a wireless accessory reports a value\n",
 "          ce = CODEMAP['(DONGLE_WAIT)'];\n",
 "          var dw = inner.match(/^\\s*DONGLE_WAIT\\s*:\\s*([^:]+):([^=:]+)=([^:]+):([^:]+):([^:]+)(:\\s*else\\s*)?$/i);\n",
 "          if (dw) extra = ' - waits up to ' + dw[5].trim() + ' s for ' + dw[1].trim() + ' to report ' + dw[2].trim() + ' = ' + dw[3].trim() +\n",
 "                          (dw[4].trim() !== '0' ? ' (give or take ' + dw[4].trim() + ')' : '') + (dw[6] ? '; the lines up to (DONGLE_END) run if it does not' : '');\n",
 "        } else if (/^\\s*DONGLE\\s*:/i.test(inner)) {\n",
 "          // ncSender: a message to a wireless accessory\n",
 "          ce = CODEMAP['(DONGLE)'];\n",
 "          var dg = inner.match(/^\\s*DONGLE\\s*:\\s*([^:]+):(.+)$/i);\n",
 "          if (dg) extra = ' - to ' + dg[1].trim() + ': \"' + dg[2].trim() + '\"';\n",
 "        } else if (/^\\s*PLUGIN\\s*:[^:]+:\\s*out\\s/i.test(inner)) {\n",
 "          // ncSender: an output a plugin provides\n",
 "          ce = CODEMAP['(PLUGIN)'];\n",
 "          var po = inner.match(/^\\s*PLUGIN\\s*:\\s*([^:]+):\\s*out\\s+(\\S+)\\s+([01])\\s*$/i);\n",
 "          if (po) extra = ' - output \"' + po[2] + '\" of ' + po[1].trim() + (po[3] === '1' ? ' on' : ' off');\n",
 "        } else if (/^\\s*MSG\\s*[,:]/i.test(inner)) {\n",
 "          ce = CODEMAP['(MSG)'];\n",
 "        } else if (/^\\s*(PRINT|DEBUG)\\s*,/i.test(inner)) {\n",
 "          ce = CODEMAP['(PRINT)'];\n",
 "        }\n",
 "        if (ce) {\n",
 "          words.push({ tok: '(' + inner + ')', desc: ce.name + extra, sub: ce.desc, kind: 'command', entry: ce });\n",
 "        } else {\n",
 "          words.push({ tok: '(' + inner + ')', desc: 'Comment - ignored by the controller', kind: 'comment' });\n",
 "        }\n",
 "        return ' ';\n",
 "      });\n",
 "      var semi = work.indexOf(';');\n",
 "      if (semi !== -1) {\n",
 "        words.push({ tok: work.slice(semi), desc: 'Comment - everything after ; is ignored', kind: 'comment' });\n",
 "        work = work.slice(0, semi);\n",
 "      }\n",
 "\n",
 "      // whole-line $ system commands ($H, $J=..., $110=500, $$, $SLOT3, $ADB_RETRACT ...)\n",
 "      var sysMatch = work.trim().match(/^(\\$\\d+=?|\\$[A-Za-z][A-Za-z0-9_\\/]*=?|\\$[#$+]*=?)(.*)$/);\n",
 "      if (sysMatch && work.trim().charAt(0) === '$') {\n",
 "        var head = sysMatch[1].replace(/=$/, '');\n",
 "        var rest = (sysMatch[2] || '').trim();\n",
 "        var numSetting = head.match(/^\\$(\\d+)$/);\n",
 "        var entry = CODEMAP[head.toUpperCase()] || CODEMAP[head.toUpperCase() + '='] || null;\n",
 "        if (numSetting && !entry) entry = CODEMAP['$' + numSetting[1]];\n",
 "        if (!entry && /^\\$H[XYZABC]$/i.test(head)) entry = CODEMAP['$H'];\n",
 "        if (!entry && /^\\$SLOT0*\\d+$/i.test(head)) entry = CODEMAP['$SLOT1']; // ATC plugin slots\n",
 "        if (entry) {\n",
 "          words.push({ tok: head, desc: entry.name + ' - ' + entry.desc, kind: 'command', entry: entry });\n",
 "        } else {\n",
 "          words.push({ tok: head, desc: 'System command or setting not in this reference - $ES (grblHAL) or $CMD (FluidNC) lists what your controller has', kind: 'unknown' });\n",
 "        }\n",
 "        if (head.toUpperCase() === '$J' || head.toUpperCase() === '$KEEPOUT_OFF') {\n",
 "          // explain the jog body (or the move behind the prefix) as G-code\n",
 "          var sub = explainLine(rest);\n",
 "          sub.forEach(function (w) { words.push(w); });\n",
 "          return words;\n",
 "        }\n",
 "        if (rest) {\n",
 "          words.push({ tok: rest, desc: numSetting ? 'New value for this setting' : 'Argument', kind: 'value' });\n",
 "        }\n",
 "        return words;\n",
 "      }\n",
 "\n",
 "      // tokenize letter+number words, tracking what each match consumes so\n",
 "      // anything left over can be flagged as not-G-code\n",
 "      var consumed = [];\n",
 "      function markSpan(from, len) { consumed.push([from, from + len]); }\n",
 "\n",
 "      // grblHAL macro / flow-control syntax is valid even though it isn't\n",
 "      // letter+number words: o-words, #<vars>, [expressions], keywords\n",
 "      // (#[...] is a parameter whose number the expression works out)\n",
 "      var FLOW_RE = /(^[oO]\\d+)|(#<[^>]*>)|(#\\d+)|(#?\\[[^\\]]*\\])|\\b(IF|THEN|ELSE|ELSEIF|ENDIF|WHILE|ENDWHILE|DO|REPEAT|ENDREPEAT|BREAK|CONTINUE|SUB|ENDSUB|CALL|RETURN|ALARM|ERROR|EQ|NE|GT|GE|LT|LE|AND|OR|XOR|MOD)\\b|(=\\s*[+-]?(?:\\d+\\.?\\d*|\\.",
 "\\d+))|(=)/g;\n",
 "      var fm;\n",
 "      // a documented parameter gets its description once per line; a\n",
 "      // second use of the same entry (#<_x> then #<_y>) shows the name only\n",
 "      var paramSeen = {};\n",
 "      function paramWord(tok, pe) {\n",
 "        var w = { tok: tok, desc: pe.name, kind: 'command', entry: pe };\n",
 "        if (!paramSeen[pe.code]) { w.sub = pe.desc; paramSeen[pe.code] = true; }\n",
 "        return w;\n",
 "      }\n",
 "      // a word whose value is worked out: Z[#5063 + 2], P[#5220], G[#<return_units>].\n",
 "      // The letter is claimed here and described once the line's commands are known.\n",
 "      var exprLetters = [];\n",
 "      while ((fm = FLOW_RE.exec(work)) !== null) {\n",
 "        markSpan(fm.index, fm[0].length);\n",
 "        if (fm[7]) continue; // bare \"=\" of a parameter assignment\n",
 "        if (fm[2] || fm[3] || fm[4]) {\n",
 "          var lk = fm.index - 1;\n",
 "          while (lk >= 0 && /\\s/.test(work.charAt(lk))) lk--;\n",
 "          if (lk >= 0 && /[A-Za-z]/.test(work.charAt(lk)) && (lk === 0 || !/[A-Za-z#<_]/.test(work.charAt(lk - 1)))) {\n",
 "            markSpan(lk, 1);\n",
 "            var lw = { tok: work.charAt(lk).toUpperCase(), desc: '', kind: 'value' };\n",
 "            exprLetters.push(lw);\n",
 "            words.push(lw);\n",
 "          }\n",
 "        }\n",
 "        // a documented parameter: #<_name> (grblHAL's or a plugin's) or #5063\n",
 "        var pe = fm[2] ? CODEMAP[fm[2].toUpperCase()] : (fm[3] ? CODEMAP[fm[3]] : null);\n",
 "        if (pe) words.push(paramWord(fm[0], pe));\n",
 "        else if (fm[6]) words.push({ tok: fm[6].replace(/^=\\s*/, ''), desc: 'Value assigned to the parameter', kind: 'value' });\n",
 "        else if (fm[4] && fm[4].charAt(0) === '#') words.push({ tok: fm[0], desc: 'The parameter whose number this expression works out (grblHAL, FluidNC)', kind: 'value' });\n",
 "        else words.push({ tok: fm[0], desc: 'Macro / expression syntax (grblHAL, FluidNC)', kind: 'value' });\n",
 "        // documented parameters used inside an [expression]\n",
 "        if (fm[4]) {\n",
 "          var inRe = /#<[^>]*>|#\\d+/g, im, seenIn = {};\n",
 "          while ((im = inRe.exec(fm[4])) !== null) {\n",
 "            var ie = CODEMAP[im[0].toUpperCase()];\n",
 "            if (!ie || seenIn[im[0].toUpperCase()]) continue;\n",
 "            seenIn[im[0].toUpperCase()] = true;\n",
 "            words.push(paramWord(im[0], ie));\n",
 "          }\n",
 "        }\n",
 "      }\n",
 "\n",
 "      var re = /([A-Za-z])\\s*([+-]?(?:\\d+\\.?\\d*|\\.\\d+))/g;\n",
 "      var tokens = [];\n",
 "      var mtk;\n",
 "      while ((mtk = re.exec(work)) !== null) {\n",
 "        // skip letter+number pairs inside spans already claimed by flow syntax\n",
 "        var inFlow = false;\n",
 "        for (var fi = 0; fi < consumed.length; fi++) {\n",
 "          if (mtk.index >= consumed[fi][0] && mtk.index < consumed[fi][1]) { inFlow = true; break; }\n",
 "        }\n",
 "        if (inFlow) continue;\n",
 "        markSpan(mtk.index, mtk[0].length);\n",
 "        tokens.push({ letter: mtk[1].toUpperCase(), value: mtk[2] });\n",
 "      }\n",
 "\n",
 "      // first pass: identify command words (G/M with a DB entry),\n",
 "      // including two-word forms like \"G10 L2\" / \"G10 L20\"\n",
 "      var cmdEntries = [];\n",
 "      tokens.forEach(function (t) {\n",
 "        t.code = normalizeCode(t.letter, t.value);\n",
 "        if (t.letter === 'G' || t.letter === 'M') {\n",
 "          var entry = CODEMAP[t.code];\n",
 "          // special-case G10: combine with its L word for the right doc\n",
 "          if (t.code === 'G10') {\n",
 "            var lTok = null;\n",
 "            for (var li = 0; li < tokens.length; li++) {\n",
 "              if (tokens[li].letter === 'L') { lTok = tokens[li]; break; }\n",
 "            }\n",
 "            if (lTok) {\n",
 "              var combo = CODEMAP['G10 L' + parseFloat(lTok.value)];\n",
 "              if (combo) { entry = combo; lTok.consumedByG10 = true; }\n",
 "            }\n",
 "          }\n",
 "          if (entry) { t.entry = entry; cmdEntries.push(entry); }\n",
 "        }\n",
 "        if (t.letter === 'T') { t.entry = null; t.isT = true; }\n",
 "      });\n",
 "\n",
 "      // second pass: build word annotations\n",
 "      tokens.forEach(function (t) {\n",
 "        if (t.entry) {\n",
 "          words.push({ tok: t.letter + t.value,\n",
 "                       desc: t.entry.name + (t.entry.modal ? ' [' + t.entry.modal + ']' : ''),\n",
 "                       sub: t.entry.desc, kind: 'command', entry: t.entry });\n",
 "          return;\n",
 "        }\n",
 "        if (t.letter === 'N') {\n",
 "          words.push({ tok: t.letter + t.value, desc: 'Line number ' + t.value + ' - ignored by execution', kind: 'value' });\n",
 "          return;\n",
 "        }\n",
 "        if (t.isT) {\n",
 "          words.push({ tok: 'T' + t.value, desc: 'Tool select - pre-selects tool ' + parseFloat(t.value) + ' for M6', kind: 'value' });\n",
 "          return;\n",
 "        }\n",
 "        if (t.consumedByG10) {\n",
 "          words.push({ tok: 'L' + t.value, desc: 'Data mode for G10 (' + parseFloat(t.value) + ')', kind: 'value' });\n",
 "          return;\n",
 "        }\n",
 "        // parameter: find the first command on the line documenting this letter\n",
 "        var meaning = null;\n",
 "        for (var ci = 0; ci < cmdEntries.length; ci++) {\n",
 "          if (cmdEntries[ci].params && cmdEntries[ci].params[t.letter]) {\n",
 "            meaning = cmdEntries[ci].params[t.letter] + '  (for ' + cmdEntries[ci].code + ')';\n",
 "            break;\n",
 "          }\n",
 "        }\n",
 "        if (!meaning) meaning = DATA.letters[t.letter] || 'Unrecognized word';\n",
 "        words.push({ tok: t.letter + t.value, desc: meaning + ' = ' + t.value,\n",
 "                     kind: meaning === 'Unrecognized word' ? 'unknown' : 'value' });\n",
 "      });\n",
 "\n",
 "      // letters whose value comes from an expression\n",
 "      exprLetters.forEach(function (lw) {\n",
 "        var what = null;\n",
 "        if (lw.tok === 'G' || lw.tok === 'M') what = lw.tok + '-code';\n",
 "        else if (lw.tok === 'T') what = 'Tool select';\n",
 "        else {\n",
 "          for (var ei = 0; ei < cmdEntries.length; ei++) {\n",
 "            if (cmdEntries[ei].params && cmdEntries[ei].params[lw.tok]) {\n",
 "              what = cmdEntries[ei].params[lw.tok] + '  (for ' + cmdEntries[ei].code + ')';\n",
 "              break;\n",
 "            }\n",
 "          }\n",
 "          if (!what) what = DATA.letters[lw.tok] || 'Word';\n",
 "        }\n",
 "        lw.desc = what + ' - its ' + (/^[GMT]$/.test(lw.tok) ? 'number' : 'value') + ' is worked out by the expression that follows';\n",
 "      });\n",
 "\n",
 "      // anything not consumed by comments, flow syntax, or recognized\n",
 "      // letter+number words is residue - flag it as not valid G-code\n",
 "      var mask = new Array(work.length);\n",
 "      consumed.forEach(function (span) {\n",
 "        for (var mi = span[0]; mi < span[1] && mi < work.length; mi++) mask[mi] = true;\n",
 "      });\n",
 "      var frag = '';\n",
 "      var frags = [];\n",
 "      for (var wi = 0; wi <= work.length; wi++) {\n",
 "        var chr = wi < work.length ? work.charAt(wi) : ' ';\n",
 "        if (wi < work.length && !mask[wi] && !/\\s/.test(chr)) {\n",
 "          frag += chr;\n",
 "        } else if (frag) {\n",
 "          frags.push(frag); frag = '';\n",
 "        }\n",
 "      }\n",
 "      frags.slice(0, 6).forEach(function (f) {\n",
 "        words.push({ tok: f.length > 40 ? f.slice(0, 40) + '\\u2026' : f,\n",
 "                     desc: 'Not recognized as G-code', kind: 'invalid' });\n",
 "      });\n",
 "\n",
 "      if (words.length === 0) {\n",
 "        words.push({ tok: line.trim() || '(empty)', desc: 'Nothing recognizable on this line', kind: 'unknown' });\n",
 "      }\n",
 "      return words;\n",
 "    }\n",
 "\n",
 "    /* ---------------- rendering ---------------- */\n",
 "    function esc(s) {\n",
 "      return String(s == null ? '' : s)\n",
 "        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;');\n",
 "    }\n",
 "\n",
 "    function badgeFor(e) {\n",
 "      var cat = null;\n",
 "      for (var i = 0; i < CATEGORIES.length; i++) {\n",
 "        if (CATEGORIES[i].id === e.category) { cat = CATEGORIES[i]; break; }\n",
 "      }\n",
 "      return cat ? cat.label : e.category;\n",
 "    }\n",
 "\n",
 "    function renderCard(e) {\n",
 "      var cc = catColor(e.category);\n",
 "      var absentColor = IS_LIGHT ? '#c62839' : '#ff6b81';\n",
 "      var open = state.open[e.code] ? ' open' : '';\n",
 "      // controller cross-check applies to numeric $ settings only\n",
 "      var mnum = e.code.match(/^\\$(\\d+)$/);\n",
 "      var onMachine = null, liveVal;\n",
 "      if (mnum && MACHINE.state === 'ready') {\n",
 "        onMachine = !!MACHINE.has[mnum[1]];\n",
 "        liveVal = MACHINE.values[mnum[1]];\n",
 "      } else if (!mnum) {\n",
 "        // G/M/$ commands: from the support table and the connected family\n",
 "        onMachine = runsHere(e);\n",
 "        if (onMachine === true) onMachine = null; // only flag the misses\n",
 "      }\n",
 "      var html = '<div class=\"gref-card' + open + '\" data-code=\"' + esc(e.code) + '\">';\n",
 "      html += '<div class=\"gref-card-head\" onclick=\"grefToggle(this)\"' + (onMachine === false ? ' style=\"opacity:0.55\"' : '') + '>';\n",
 "      html += '<span class=\"gref-caret\">&#9654;</span>';\n",
 "      // code text matches its category filter color (association at a glance)\n",
 "      html += '<span class=\"gref-codechip\" style=\"color:' + cc + ';border:1px solid ' + cc + '55;background:var(--color-surface,#1a2027)\">' + esc(e.code) + '</span>';\n",
 "      html += '<span class=\"gref-name\">' + esc(e.name) + '</span>';\n",
 "      if (onMachine === true && liveVal !== undefined) {\n",
 "        html += '<span class=\"gref-codechip\" title=\"Current value on this controller\" style=\"color:var(--color-accent,#10b981);border:1px solid var(--color-border,#333a45);background:var(--color-surface,#1a2027);font-weight:600\">= ' + esc(l",
 "iveVal) + '</span>';\n",
 "      }\n",
 "      if (onMachine === false) {\n",
 "        html += '<span class=\"gref-badge\" style=\"color:' + absentColor + ';border:1px solid ' + absentColor + '55;opacity:0.9\">not on this controller</span>';\n",
 "      }\n",
 "      html += '<span class=\"gref-badge\" style=\"color:' + cc + ';border:1px solid ' + cc + '55;opacity:0.85\">' + esc(badgeFor(e)) + '</span>';\n",
 "      html += '</div><div class=\"gref-detail\">';\n",
 "      if (onMachine === true && liveVal !== undefined) {\n",
 "        html += '<div class=\"gref-label\">Current value on this controller</div><div class=\"gref-pre\">' + esc(e.code) + '=' + esc(liveVal) + '</div>';\n",
 "      }\n",
 "      if (onMachine === false) {\n",
 "        if (mnum) {\n",
 "          html += '<div class=\"gref-tip\" style=\"border-left-color:' + absentColor + '\">' + absentReason() + '</div>';\n",
 "        } else {\n",
 "          var why = supportFor(e, MACHINE.protocol)[1];\n",
 "          html += '<div class=\"gref-tip\" style=\"border-left-color:' + absentColor + '\">' +\n",
 "                  esc(CTRL_LABEL[MACHINE.protocol] + ' can\\u2019t run this' + (why ? ': ' + why : '.')) + '</div>';\n",
 "        }\n",
 "      }\n",
 "      html += '<p>' + esc(e.desc) + '</p>';\n",
 "      if (e.modal) html += '<p class=\"sub\" style=\"color:var(--color-text-secondary,#9aa4b2);font-size:0.78rem\">Modal group: ' + esc(e.modal) + '</p>';\n",
 "      if (e.syntax) { html += '<div class=\"gref-label\">Syntax</div><div class=\"gref-pre\">' + esc(e.syntax) + '</div>'; }\n",
 "      var pkeys = Object.keys(e.params || {});\n",
 "      if (pkeys.length) {\n",
 "        html += '<div class=\"gref-label\">Parameters</div><table class=\"gref-params\">';\n",
 "        pkeys.forEach(function (k) { html += '<tr><td>' + esc(k) + '</td><td>' + esc(e.params[k]) + '</td></tr>'; });\n",
 "        html += '</table>';\n",
 "      }\n",
 "      if (e.example) { html += '<div class=\"gref-label\">Example</div><div class=\"gref-pre\">' + esc(e.example) + '</div>'; }\n",
 "      if (e.tips) { html += '<div class=\"gref-tip\">' + esc(e.tips) + '</div>'; }\n",
 "      if (e._type === 'setting') html += renderSettingNotes(e);\n",
 "      else html += renderSupport(e);\n",
 "      html += '</div></div>';\n",
 "      return html;\n",
 "    }\n",
 "\n",
 "    // Reference = category column on the left, results on the right.\n",
 "    function ensureRefFrame() {\n",
 "      var body = document.getElementById('gref-body');\n",
 "      var list = document.getElementById('gref-reflist');\n",
 "      if (!list || !body.contains(list)) {\n",
 "        body.innerHTML = '<nav class=\"gref-catnav\" id=\"gref-catnav\" aria-label=\"Categories\"></nav>' +\n",
 "                         '<div class=\"gref-reflist\" id=\"gref-reflist\"></div>';\n",
 "        list = document.getElementById('gref-reflist');\n",
 "      }\n",
 "      return list;\n",
 "    }\n",
 "\n",
 "    function renderReference() {\n",
 "      var list = ensureRefFrame();\n",
 "      // matches per category for the current search, shown in the column\n",
 "      var all = search(state.query, 'all');\n",
 "      var counts = { all: all.length };\n",
 "      all.forEach(function (e) { counts[e.category] = (counts[e.category] || 0) + 1; });\n",
 "      renderChips(counts);\n",
 "      var results = state.category === 'all' ? all : all.filter(function (e) { return e.category === state.category; });\n",
 "      var shown = results;\n",
 "      var html = '';\n",
 "      if (results.length === 0) {\n",
 "        html = '<div class=\"gref-empty\">No matches for &ldquo;' + esc(state.query) + '&rdquo;' +\n",
 "               (state.category !== 'all' ? ' in ' + esc(badgeFor({ category: state.category })) : '') + '.<br>' +\n",
 "               (state.category !== 'all' && counts.all > 0\n",
 "                 ? counts.all + ' in other categories &mdash; <a href=\"#\" onclick=\"grefSetCategory(&quot;all&quot;);return false\" style=\"color:var(--color-accent,#10b981)\">show all</a>.'\n",
 "                 : 'Try a code (G38.2, $110, M6) or a keyword (dwell, probe, laser, tool change).') + '</div>';\n",
 "      } else {\n",
 "        var status = '';\n",
 "        var ctrlName = MACHINE.protocol ? CTRL_LABEL[MACHINE.protocol] : '';\n",
 "        // FluidNC's version string already names it\n",
 "        if (ctrlName && MACHINE.fw.toLowerCase().indexOf(ctrlName.toLowerCase()) !== -1) ctrlName = '';\n",
 "        if (MACHINE.state === 'ready') {\n",
 "          status = ' &middot; checked against your controller' +\n",
 "                   (ctrlName || MACHINE.fw ? ' (' + esc([ctrlName, MACHINE.fw].filter(Boolean).join(' \\u00b7 ')) + ')' : '');\n",
 "        } else if (MACHINE.protocol) {\n",
 "          status = ' &middot; checked against your controller (' + esc(ctrlName) + ') &mdash; its settings list isn&rsquo;t available';\n",
 "        } else if (MACHINE.state === 'unavailable') {\n",
 "          status = ' &middot; controller settings unavailable &mdash; cannot flag which exist on your machine';\n",
 "        }\n",
 "        html += '<div class=\"gref-count\">' + shown.length +\n",
 "                (shown.length < results.length ? ' of ' + results.length : '') +\n",
 "                ' entr' + (shown.length === 1 ? 'y' : 'ies') + status + '</div>';\n",
 "        // auto-expand the top hit of a terminal lookup\n",
 "        if (state.query && shown.length > 0) state.open[shown[0].code] = true;\n",
 "        shown.forEach(function (e) { html += renderCard(e); });\n",
 "      }\n",
 "      list.innerHTML = html;\n",
 "    }\n",
 "\n",
 "    var CHUNK_ROWS = 4000; // rows rendered per batch; scrolling/jumping loads more\n",
 "    var SEL_BG = 'rgba(16,185,129,0.18)';\n",
 "\n",
 "    /* ---- G-code syntax coloring ----\n",
 "       Replicates ncSender's G-Code Preview highlighter (highlightGcode in\n",
 "       ConsolePanel.vue): same rules, same gc-* palette. The preview's\n",
 "       sequential replacements effectively let chained words match (X0.5Y0.2\n",
 "       colors BOTH words, since wrapping X0.5 creates a boundary before Y),\n",
 "       so a word rule here only requires that the previous character is not\n",
 "       a letter. Unmatched bare numbers stay the default text color, exactly\n",
 "       like the preview. */\n",
 "    var GCODE_COLORS = IS_LIGHT ? {\n",
 "      comment: { c: '008000', i: 1 }, number: { c: '098658' },\n",
 "      rapid: { c: 'E67E22', b: 1 }, cutting: { c: '2E86C1', b: 1 },\n",
 "      g: { c: 'AF00DB' }, m: { c: '795E26' }, tool: { c: '267F99' },\n",
 "      spindle: { c: 'A31515' }, feed: { c: '098658' },\n",
 "      x: { c: 'C72828' }, y: { c: '267F99' }, z: { c: '2E86C1' },\n",
 "      other: { c: '0070C1' }, nline: { c: '999999' }\n",
 "    } : {\n",
 "      comment: { c: '6A9955', i: 1 }, number: { c: 'B5CEA8' },\n",
 "      rapid: { c: 'FF8C00', b: 1 }, cutting: { c: '569CD6', b: 1 },\n",
 "      g: { c: 'C586C0' }, m: { c: 'DCDCAA' }, tool: { c: '4EC9B0' },\n",
 "      spindle: { c: 'CE9178' }, feed: { c: 'B5CEA8' },\n",
 "      x: { c: 'F14C4C' }, y: { c: '4EC9B0' }, z: { c: '569CD6' },\n",
 "      other: { c: '9CDCFE' }, nline: { c: '858585' }\n",
 "    };\n",
 "\n",
 "    function gtok(kind, text) {\n",
 "      var s = GCODE_COLORS[kind];\n",
 "      return '<span style=\"color:#' + s.c + (s.b ? ';font-weight:600' : '') +\n",
 "             (s.i ? ';font-style:italic' : '') + '\">' + esc(text) + '</span>';\n",
 "    }\n",
 "\n",
 "    var GCODE_WORD_RULES = [\n",
 "      // [first-char matcher, sticky pattern, token] in Monarch rule order\n",
 "      [/[Gg]/, /^[Gg]0*(?=[\\sA-Za-z]|$)/, 'rapid'],\n",
 "      [/[Gg]/, /^[Gg][1-3](?![A-Za-z0-9_])/, 'cutting'],\n",
 "      [/[Gg]/, /^[Gg]\\d+\\.?\\d*/, 'g'],\n",
 "      [/[Mm]/, /^[Mm]\\d+/, 'm'],\n",
 "      [/[Tt]/, /^[Tt]\\d+/, 'tool'],\n",
 "      [/[Ss]/, /^[Ss]\\d+\\.?\\d*/, 'spindle'],\n",
 "      [/[Ff]/, /^[Ff]\\d+\\.?\\d*/, 'feed'],\n",
 "      [/[Xx]/, /^[Xx]-?\\d+\\.?\\d*/, 'x'],\n",
 "      [/[Yy]/, /^[Yy]-?\\d+\\.?\\d*/, 'y'],\n",
 "      [/[Zz]/, /^[Zz]-?\\d+\\.?\\d*/, 'z'],\n",
 "      [/[AaBbCcIiJjKk]/, /^[AaBbCcIiJjKk]-?\\d+\\.?\\d*/, 'other'],\n",
 "      [/[Nn]/, /^[Nn]\\d+/, 'nline']\n",
 "    ];\n",
 "\n",
 "    function hlGcode(line) {\n",
 "      var out = '', i = 0, n = line.length;\n",
 "      while (i < n) {\n",
 "        var ch = line.charAt(i);\n",
 "        var rest = line.slice(i);\n",
 "        var m;\n",
 "        if (ch === ';') { out += gtok('comment', rest); break; }\n",
 "        if (ch === '(') {\n",
 "          m = rest.match(/^\\(.*?\\)/);\n",
 "          if (m) { out += gtok('comment', m[0]); i += m[0].length; continue; }\n",
 "        }\n",
 "        // preview semantics: a word matches unless glued to a preceding letter\n",
 "        var prevLetter = i > 0 && /[A-Za-z]/.test(line.charAt(i - 1));\n",
 "        if (!prevLetter && /[A-Za-z]/.test(ch)) {\n",
 "          var matched = false;\n",
 "          for (var r = 0; r < GCODE_WORD_RULES.length; r++) {\n",
 "            if (!GCODE_WORD_RULES[r][0].test(ch)) continue;\n",
 "            m = rest.match(GCODE_WORD_RULES[r][1]);\n",
 "            if (m) { out += gtok(GCODE_WORD_RULES[r][2], m[0]); i += m[0].length; matched = true; break; }\n",
 "          }\n",
 "          if (matched) continue;\n",
 "        }\n",
 "        out += esc(ch); i++;\n",
 "      }\n",
 "      return out;\n",
 "    }\n",
 "\n",
 "    // classify a single already-split token (for the explanation tables)\n",
 "    function gcodeTokenKind(tok) {\n",
 "      if (/^[;(]/.test(tok)) return 'comment';\n",
 "      if (!/^[A-Za-z$]/.test(tok)) return null;\n",
 "      for (var r = 0; r < GCODE_WORD_RULES.length; r++) {\n",
 "        var m = tok.match(GCODE_WORD_RULES[r][1]);\n",
 "        if (m && m[0].length === tok.length) return GCODE_WORD_RULES[r][2];\n",
 "      }\n",
 "      return null;\n",
 "    }\n",
 "\n",
 "    // On reopen: if ncSender has a different file loaded now, show that\n",
 "    // one; the same file keeps its selection and scroll.\n",
 "    function refreshGcodeFile() {\n",
 "      if (state.gfile.status !== 'ready' || typeof fetch === 'undefined') return;\n",
 "      fetch(apiBase() + '/api/gcode-files/current/download')\n",
 "        .then(function (r) { return r && r.ok ? r.text() : null; })\n",
 "        .then(function (text) {\n",
 "          var lines = text === null || text === undefined ? [] : text.split(/\\r?\\n/);\n",
 "          if (lines.length === state.gfile.lines.length && lines.join('\\n') === state.gfile.lines.join('\\n')) return;\n",
 "          state.gfile = { status: 'idle', name: '', lines: [] };\n",
 "          if (state.src === 'file') {\n",
 "            state.gsel = { anchor: -1, from: -1, to: -1 };\n",
 "            state.fsearch = { q: '', matches: [], cur: -1 };\n",
 "            if (state.tab === 'explain') renderExplain();\n",
 "          }\n",
 "        })\n",
 "        .catch(function () {});\n",
 "    }\n",
 "\n",
 "    function loadGcodeFile() {\n",
 "      state.gfile.status = 'loading';\n",
 "      if (typeof fetch === 'undefined') {\n",
 "        state.gfile = { status: 'none', name: '', lines: [] };\n",
 "        return;\n",
 "      }\n",
 "      // The name and the file are fetched side by side. A big file arrives\n",
 "      // after its name, so a name that comes first waits here for it.\n",
 "      var fileName = '';\n",
 "      try {\n",
 "        // the loaded program itself\n",
 "        fetch(apiBase() + '/api/gcode-files/current/download')\n",
 "          .then(function (r) { return r && r.ok ? r.text() : null; })\n",
 "          .then(function (text) {\n",
 "            if (text === null || text === undefined) {\n",
 "              state.gfile = { status: 'none', name: '', lines: [] };\n",
 "            } else {\n",
 "              state.gfile = { status: 'ready', name: fileName, lines: text.split(/\\r?\\n/) };\n",
 "            }\n",
 "            if (state.tab === 'explain') renderExplain();\n",
 "          })\n",
 "          .catch(function () {\n",
 "            state.gfile = { status: 'none', name: '', lines: [] };\n",
 "            if (state.tab === 'explain') renderExplain();\n",
 "          });\n",
 "        // the loaded file's name (best effort - shown in the header)\n",
 "        fetch(apiBase() + '/api/gcode-job/status')\n",
 "          .then(function (r) { return r && r.ok ? r.json() : null; })\n",
 "          .then(function (s) {\n",
 "            if (!s) return;\n",
 "            var job = s.job || s.Job || {};\n",
 "            var name = job.filename || job.Filename || s.currentFile || s.CurrentFile || s.fileName || s.FileName ||\n",
 "                       s.currentGcodeFile || s.CurrentGcodeFile || '';\n",
 "            if (!name) return;\n",
 "            fileName = String(name).split(/[\\\\/]/).pop();\n",
 "            if (state.gfile.status === 'ready') {\n",
 "              state.gfile.name = fileName;\n",
 "              var head = document.getElementById('gref-filename');\n",
 "              if (head) head.innerHTML = esc(state.gfile.name);\n",
 "            }\n",
 "          })\n",
 "          .catch(function () {});\n",
 "      } catch (e) {\n",
 "        state.gfile = { status: 'none', name: '', lines: [] };\n",
 "      }\n",
 "    }\n",
 "\n",
 "    function activeSrc() {\n",
 "      if (ED.on && ED.cm) { var el = edLines(); return { ready: el.length > 1 || !!el[0], lines: el }; }\n",
 "      if (state.src === 'paste') {\n",
 "        return { ready: state.paste.lines.length > 0, lines: state.paste.lines };\n",
 "      }\n",
 "      return { ready: state.gfile.status === 'ready', lines: state.gfile.lines };\n",
 "    }\n",
 "\n",
 "    function exStartLine() {\n",
 "      return (activeSrc().ready && state.gsel.from >= 0) ? state.gsel.from : null;\n",
 "    }\n",
 "\n",
 "    function updateJumpInput() {\n",
 "      var inp = document.getElementById('gref-jump');\n",
 "      if (!inp) return;\n",
 "      var s = state.gsel;\n",
 "      inp.value = s.from < 0 ? '' :\n",
 "        (s.from === s.to ? String(s.from + 1) : (s.from + 1) + '-' + (s.to + 1));\n",
 "    }\n",
 "\n",
 "    function updateExout() {\n",
 "      var el = document.getElementById('gref-exout');\n",
 "      if (el) el.innerHTML = renderExplainOutput(state.explainText, exStartLine());\n",
 "      updateJumpInput();\n",
 "    }\n",
 "\n",
 "    var SEL_FOCUS = 'rgba(16,185,129,0.38)';\n",
 "\n",
 "    function applySelectionHighlights() {\n",
 "      try {\n",
 "        var s = state.gsel;\n",
 "        var list = document.getElementById('gref-filelist');\n",
 "        var kids = list && list.children;\n",
 "        if (!kids) return;\n",
 "        for (var k = 0; k < kids.length; k++) {\n",
 "          var attr = kids[k].getAttribute && kids[k].getAttribute('data-i');\n",
 "          if (attr === null || attr === undefined) continue;\n",
 "          var idx = parseInt(attr, 10);\n",
 "          kids[k].style.background = idx === state.gfocus ? SEL_FOCUS\n",
 "            : (idx >= s.from && idx <= s.to) ? SEL_BG : 'transparent';\n",
 "        }\n",
 "      } catch (e) {}\n",
 "    }\n",
 "\n",
 "    window.grefOpenInNavigator = function (idx) {\n",
 "      state.tab = 'navigator';\n",
 "      render();\n",
 "      // give first-time activation a beat, then drive the navigator's own\n",
 "      // line input; its input/change listeners select the line on the map\n",
 "      setTimeout(function () {\n",
 "        try {\n",
 "          var inp = document.getElementById('gn-line-input');\n",
 "          if (!inp) return;\n",
 "          inp.value = String(idx + 1);\n",
 "          if (typeof Event === 'function' && inp.dispatchEvent) {\n",
 "            inp.dispatchEvent(new Event('input'));\n",
 "            inp.dispatchEvent(new Event('change'));\n",
 "          }\n",
 "        } catch (e) {}\n",
 "      }, 80);\n",
 "    };\n",
 "\n",
 "    window.grefExplainLineNum = function (v) {\n",
 "      var n = parseInt(v, 10);\n",
 "      if (isNaN(n) || n < 1) return;\n",
 "      state.tab = 'explain';\n",
 "      state.src = 'file';\n",
 "      state.pendingJump = n;\n",
 "      render();\n",
 "      // if the file is already loaded, jump immediately; otherwise\n",
 "      // renderExplain consumes pendingJump once the load lands\n",
 "      if (state.gfile.status === 'ready') {\n",
 "        state.pendingJump = null;\n",
 "        window.grefJump(String(n));\n",
 "      }\n",
 "    };\n",
 "\n",
 "    window.grefExFocus = function (idx, el) {\n",
 "      state.gfocus = idx;\n",
 "      applySelectionHighlights();\n",
 "      scrollToLine(idx);\n",
 "      // second-level highlight on the clicked explanation block too\n",
 "      try {\n",
 "        var sib = el && el.parentElement && el.parentElement.children;\n",
 "        if (sib) for (var k = 0; k < sib.length; k++) sib[k].style.boxShadow = '';\n",
 "        if (el) el.style.boxShadow = 'inset 0 0 0 1px var(--color-accent, #10b981)';\n",
 "      } catch (e) {}\n",
 "    };\n",
 "\n",
 "    function fileRowStyle(selected) {\n",
 "      return 'display:flex;gap:10px;padding:1px 8px;cursor:pointer;' +\n",
 "             'background:' + (selected ? SEL_BG : 'transparent') + ';';\n",
 "    }\n",
 "\n",
 "    function buildRows(lines, from, to, numW) {\n",
 "      var html = '';\n",
 "      for (var i = from; i < to; i++) {\n",
 "        var selected = i >= state.gsel.from && i <= state.gsel.to;\n",
 "        html += '<div data-i=\"' + i + '\" onclick=\"grefLineClick(event,' + i + ')\" style=\"' + fileRowStyle(selected) + '\">' +\n",
 "                '<span style=\"color:var(--color-text-secondary,#9aa4b2);min-width:' + numW + 'ch;text-align:right;user-select:none\">' + (i + 1) + '</span>' +\n",
 "                '<span style=\"flex:1;min-width:0;white-space:pre;overflow:hidden;text-overflow:ellipsis\">' + (lines[i] ? hlGcode(lines[i]) : '&nbsp;') + '</span></div>';\n",
 "      }\n",
 "      return html;\n",
 "    }\n",
 "\n",
 "    function updateRenderNote() {\n",
 "      var el = document.getElementById('gref-rendernote');\n",
 "      if (!el) return;\n",
 "      var a = activeSrc();\n",
 "      if (a.ready && state.rendered < a.lines.length) {\n",
 "        el.style.display = '';\n",
 "        el.innerHTML = 'Rendered ' + state.rendered + ' of ' + a.lines.length +\n",
 "                       ' lines &mdash; scroll on, or jump/search/\"end\" to load the rest instantly';\n",
 "      } else {\n",
 "        el.style.display = 'none';\n",
 "      }\n",
 "    }\n",
 "\n",
 "    function appendChunk() {\n",
 "      var a = activeSrc();\n",
 "      if (!a.ready) return;\n",
 "      var list = document.getElementById('gref-filelist');\n",
 "      if (!list) return;\n",
 "      var n = a.lines.length;\n",
 "      if (state.rendered >= n) return;\n",
 "      var to = Math.min(n, state.rendered + CHUNK_ROWS);\n",
 "      var html = buildRows(a.lines, state.rendered, to, String(n).length);\n",
 "      if (typeof list.insertAdjacentHTML === 'function') list.insertAdjacentHTML('beforeend', html);\n",
 "      else list.innerHTML += html;\n",
 "      state.rendered = to;\n",
 "      updateRenderNote();\n",
 "    }\n",
 "\n",
 "    function ensureRendered(idx) {\n",
 "      var a = activeSrc();\n",
 "      if (!a.ready) return;\n",
 "      var guard = 0;\n",
 "      while (state.rendered <= idx && state.rendered < a.lines.length && guard++ < 2000) appendChunk();\n",
 "    }\n",
 "\n",
 "    window.grefListScroll = function (el) {\n",
 "      try {\n",
 "        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 600) appendChunk();\n",
 "      } catch (e) {}\n",
 "    };\n",
 "\n",
 "        /* ================= G-code Editor (Edit mode of the G-code Editor tab) =================\n",
 "       The build pastes this file into dialog-core.html's script (at\n",
 "       EDITOR_JS), so it shares the dialog's state and helpers: explainLine,\n",
 "       renderExplainOutput, modalAt, hlGcode's colours, apiBase, esc.\n",
 "\n",
 "       View mode is the old G-code tab, unchanged: it shows the copy of the\n",
 "       file ncSender runs. Edit mode opens CodeMirror 5 on the file as it is\n",
 "       on ncSender's disk, because ncSender lets other plugins rewrite a file\n",
 "       as it loads (onGcodeProgramLoad); saving that rewritten copy would\n",
 "       bake their changes in, and they would run again on the next load.\n",
 "\n",
 "       CodeMirror is shipped unchanged from its npm release in vendor/ and\n",
 "       fetched from ncSender's plugin-file address only when Edit is first\n",
 "       used (the registry approves an unchanged npm file without reading it).\n",
 "\n",
 "       ncSender endpoints used:\n",
 "         GET  /api/gcode-job/status            job.filename, job.sourceFile, job.status, job.isTemporary\n",
 "         GET  /api/gcode-files/file?path=      { content } of a stored file\n",
 "         GET  /api/gcode-files                 folder tree, for Save as\n",
 "         POST /api/gcode-files/file/save       { path, content }\n",
 "         POST /api/gcode-files/load            { path }  (load it as the job)\n",
 "         POST /api/gcode-files/load-temp       { content, filename, sourceFile }  (Commit to job) */\n",
 "    var ED_PLUGIN = 'com.cncdocs.gcode-reference';\n",
 "    var ED_CM_VERSION = '5.65.21';\n",
 "        var ED = {\n",
 "      on: false, lib: null, CM: null, cm: null, wrap: null, libErr: '',\n",
 "      src: 'file', docs: { file: null, paste: null },\n",
 "      file: { status: 'idle', path: null, name: '', saved: '', eol: '\\n', note: '', newer: null, err: '' },\n",
 "      panel: 'def', keys: false,\n",
 "      find: { open: false, q: '', repl: '', cs: false, word: false, re: false, sel: false, range: null, count: 0, overlay: null },\n",
 "      job: { locked: false, status: '', temp: false, source: null },\n",
 "      lines: null, probs: [], hunks: [], marks: [], gmarks: [], timer: null, defTimer: null, poll: null, toastT: null\n",
 "    };\n",
 "\n",
 "    function edVersion() { return String(BUILD_ID).split('-')[0]; }\n",
 "    function edFileUrl(f) {\n",
 "      return apiBase() + '/api/plugins/' + ED_PLUGIN + '/icon?v=' + encodeURIComponent(edVersion()) + '&file=' + encodeURIComponent(f);\n",
 "    }\n",
 "    function edJson(r) { if (!r || !r.ok) throw new Error('ncSender answered ' + (r ? r.status : 'nothing')); return r.json(); }\n",
 "    function edPost(url, body) {\n",
 "      return fetch(apiBase() + url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })\n",
 "        .then(function (r) { if (!r || !r.ok) throw new Error('ncSender answered ' + (r ? r.status : 'nothing')); return r; });\n",
 "    }\n",
 "\n",
 "    /* ---------------- loading CodeMirror ---------------- */\n",
 "    function edLoadLib() {\n",
 "      if (ED.lib) return ED.lib;\n",
 "      var have = window.CodeMirror;\n",
 "      if (have && /^5\\./.test(have.version || '') && have.showHint && have.defineOption && have.prototype.foldCode) {\n",
 "        ED.CM = have; edDefineMode(); edStyle(); return (ED.lib = Promise.resolve(have));\n",
 "      }\n",
 "      function get(f) {\n",
 "        return fetch(edFileUrl(f)).then(function (r) {\n",
 "          if (!r || !r.ok) throw new Error(f + ' is missing from the plugin (' + (r ? r.status : '?') + ')');\n",
 "          return r.text();\n",
 "        });\n",
 "      }\n",
 "      ED.lib = Promise.all([get('vendor/codemirror/lib/codemirror.js'), get('vendor/codemirror/addon/selection/active-line.js'),\n",
 "                            get('vendor/codemirror/addon/hint/show-hint.js'), get('vendor/codemirror/lib/codemirror.css'),\n",
 "                            get('vendor/codemirror/addon/hint/show-hint.css'), get('vendor/codemirror/addon/fold/foldcode.js'),\n",
 "                            get('vendor/codemirror/addon/fold/foldgutter.js'), get('vendor/codemirror/addon/fold/foldgutter.css')])\n",
 "        .then(function (got) {\n",
 "          var css = document.createElement('style');\n",
 "          css.id = 'gex-cm-lib-css';\n",
 "          css.textContent = got[3] + '\\n' + got[4] + '\\n' + got[7];\n",
 "          document.head.appendChild(css);\n",
 "          // The page may have a module loader (define/exports); CodeMirror's\n",
 "          // files would then register with it instead of setting the global.\n",
 "          var saved = { define: window.define, exports: window.exports, module: window.module };\n",
 "          try {\n",
 "            window.define = undefined; window.exports = undefined; window.module = undefined;\n",
 "            [got[0], got[1], got[2], got[5], got[6]].forEach(function (src) {\n",
 "              var s = document.createElement('script');\n",
 "              s.textContent = src;\n",
 "              document.head.appendChild(s);\n",
 "            });\n",
 "          } finally {\n",
 "            window.define = saved.define; window.exports = saved.exports; window.module = saved.module;\n",
 "          }\n",
 "          if (!window.CodeMirror) throw new Error('the editor did not start');\n",
 "          ED.CM = window.CodeMirror;\n",
 "          edDefineMode();\n",
 "          edStyle();\n",
 "          return ED.CM;\n",
 "        })\n",
 "        .catch(function (err) { ED.lib = null; ED.libErr = String(err && err.message || err); throw err; });\n",
 "      return ED.lib;\n",
 "    }\n",
 "\n",
 "    // G-code colours: the same rules and colours as the View list (hlGcode)\n",
 "    function edDefineMode() {\n",
 "      var CM = ED.CM;\n",
 "      if (CM.modes['gcode-explorer']) return;\n",
 "      CM.defineMode('gcode-explorer', function () {\n",
 "        return {\n",
 "          token: function (stream) {\n",
 "            var ch = stream.peek();\n",
 "            if (ch === ';') { stream.skipToEnd(); return 'gx-comment'; }\n",
 "            if (ch === '(') { if (!stream.match(/^\\(.*?\\)/)) stream.skipToEnd(); return 'gx-comment'; }\n",
 "            var prev = stream.pos > 0 ? stream.string.charAt(stream.pos - 1) : '';\n",
 "            if (/[A-Za-z]/.test(ch) && !/[A-Za-z]/.test(prev)) {\n",
 "              for (var r = 0; r < GCODE_WORD_RULES.length; r++) {\n",
 "                if (!GCODE_WORD_RULES[r][0].test(ch)) continue;\n",
 "                if (stream.match(GCODE_WORD_RULES[r][1])) return 'gx-' + GCODE_WORD_RULES[r][2];\n",
 "              }\n",
 "            }\n",
 "            stream.next();\n",
 "            return null;\n",
 "          }\n",
 "        };\n",
 "      });\n",
 "    }\n",
 "\n",
 "    function edStyle() {\n",
 "      if (document.getElementById('gex-cm-css')) return;\n",
 "      var c = '';\n",
 "      Object.keys(GCODE_COLORS).forEach(function (k) {\n",
 "        var s = GCODE_COLORS[k];\n",
 "        c += '#gref-root .cm-gx-' + k + '{color:#' + s.c + (s.b ? ';font-weight:600' : '') + (s.i ? ';font-style:italic' : '') + '}';\n",
 "      });\n",
 "      var st = document.createElement('style');\n",
 "      st.id = 'gex-cm-css';\n",
 "      st.textContent = c +\n",
 "        '#gref-root .CodeMirror{height:100%;background:var(--color-surface,#1a2027);color:var(--color-text-primary,#e8eaed);' +\n",
 "        'font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:0.86rem;line-height:1.5}' +\n",
 "        '#gref-root .CodeMirror-gutters{background:var(--color-surface-muted,#232a33);border-right:1px solid var(--color-border,#333a45)}' +\n",
 "        '#gref-root .CodeMirror-linenumber{color:var(--color-text-secondary,#9aa4b2);padding:0 6px 0 4px}' +\n",
 "        '#gref-root .CodeMirror-cursor{border-left:2px solid var(--color-text-primary,#e8eaed)}' +\n",
 "        '#gref-root .CodeMirror-selected{background:rgba(96,165,250,0.22)}' +\n",
 "        '#gref-root .CodeMirror-focused .CodeMirror-selected{background:rgba(96,165,250,0.32)}' +\n",
 "        '#gref-root .CodeMirror-activeline-background{background:rgba(255,255,255,0.05)}' +\n",
 "        '#gref-root .CodeMirror-activeline-gutter{background:rgba(255,255,255,0.07)}' +\n",
 "        (IS_LIGHT ? '#gref-root .CodeMirror-activeline-background{background:rgba(0,0,0,0.05)}' : '') +\n",
 "        '#gref-root .cm-gex-hit{background:rgba(245,176,65,0.32);border-radius:2px}' +\n",
 "        '#gref-root .gex-gut-pb{width:16px}#gref-root .gex-gut-chg{width:5px}' +\n",
 "        '#gref-root .gex-chg{width:3px;height:100%;min-height:1.2em;border-radius:2px;margin-left:1px}' +\n",
 "        '#gref-root .gex-chg.mod{background:#60a5fa}#gref-root .gex-chg.add{background:#10b981}' +\n",
 "        '#gref-root .gex-chg.del{width:0;height:0;min-height:0;border:4px solid transparent;border-left:5px solid #f87171;margin-top:1.1em}' +\n",
 "        '#gref-root .gex-pbm{font-size:11px;line-height:1.5;text-align:center;cursor:pointer}' +\n",
 "        '#gref-root .gex-pbm.err{color:#ff6b81}#gref-root .gex-pbm.warn{color:#e3b341}#gref-root .gex-pbm.info{color:#48dbfb}' +\n",
 "        '#gref-root .gex-sq{text-decoration:underline wavy;text-underline-offset:2px;text-decoration-skip-ink:none}' +\n",
 "        '#gref-root .gex-sq.err{text-decoration-color:#ff6b81}#gref-root .gex-sq.warn{text-decoration-color:#e3b341}' +\n",
 "        '.CodeMirror-hints.gex-hints{z-index:100000;background:#1e252e;border:1px solid #424c5a;border-radius:7px;' +\n",
 "        'box-shadow:0 10px 26px rgba(0,0,0,0.5);font-family:system-ui,-apple-system,sans-serif;font-size:13px;padding:4px;max-height:16em}' +\n",
 "        '.CodeMirror-hints.gex-hints .CodeMirror-hint{color:#e8eaed;padding:5px 9px;border-radius:4px;white-space:nowrap}' +\n",
 "        '.CodeMirror-hints.gex-hints .CodeMirror-hint b{font-family:ui-monospace,Menlo,Consolas,monospace;color:#10b981;display:inline-block;min-width:4.2em}' +\n",
 "        '.CodeMirror-hints.gex-hints .CodeMirror-hint span{color:#9aa4b2}' +\n",
 "        '.CodeMirror-hints.gex-hints li.CodeMirror-hint-active{background:rgba(16,185,129,0.22)}' +\n",
 "        '.CodeMirror-hints.gex-hints li.CodeMirror-hint-active span{color:#e8eaed}';\n",
 "      document.head.appendChild(st);\n",
 "    }\n",
 "\n",
 "    /* ---------------- the editor itself ---------------- */\n",
 "    function edMake() {\n",
 "      var CM = ED.CM;\n",
 "      if (ED.cm) return ED.cm;\n",
 "      var mod = CM.keyMap['default'] === CM.keyMap.macDefault ? 'Cmd-' : 'Ctrl-';\n",
 "      var keys = {};\n",
 "      keys[mod + 'S'] = function () { edSave(); };\n",
 "      keys[mod + 'F'] = function () { edFindOpen(false); };\n",
 "      keys[mod + 'H'] = function () { edFindOpen(true); };\n",
 "      keys[mod + '/'] = function () { edToggleComment(); };\n",
 "      keys[mod + 'D'] = function () { edDupLine(); };\n",
 "      keys[mod + 'Space'] = function (cm) { edHint(cm, true); };\n",
 "      keys['Alt-Up'] = function () { edMoveLines(-1); };\n",
 "      keys['Alt-Down'] = function () { edMoveLines(1); };\n",
 "      keys['F3'] = function () { edFindStep(1); };\n",
 "      keys['Shift-F3'] = function () { edFindStep(-1); };\n",
 "      ED.cm = CM(function (el) { ED.wrap = el; }, {\n",
 "        value: '', mode: 'gcode-explorer', lineNumbers: true, styleActiveLine: true,\n",
 "        gutters: ['gex-gut-pb', 'CodeMirror-linenumbers', 'gex-gut-chg', 'CodeMirror-foldgutter'],\n",
 "        foldGutter: { rangeFinder: edFoldRange }, foldOptions: { rangeFinder: edFoldRange, widget: '\\u2026', scanUp: false },\n",
 "        tabSize: 4, indentUnit: 2, indentWithTabs: false, smartIndent: false, electricChars: false,\n",
 "        lineWrapping: false, dragDrop: false, spellcheck: false, autocorrect: false, autocapitalize: false,\n",
 "        inputStyle: 'textarea', viewportMargin: 20, extraKeys: keys\n",
 "      });\n",
 "      ED.cm.on('changes', function () { ED.lines = null; edDirtyChip(); edSchedule(); if (ED.src === 'paste') edPasteSync(); });\n",
 "      ED.cm.on('cursorActivity', function () { edStatus(); edDefSoon(); edRunBtn(); edPvSoon(); });\n",
 "      ED.cm.on('inputRead', function (cm, ch) { if (/^[GgMm0-9.]$/.test(ch.text.join(''))) edHint(cm, false); });\n",
 "      ED.cm.on('gutterClick', function (cm, line, gutter) { if (gutter === 'gex-gut-pb') { ED.panel = 'prob'; edPanel(); } });\n",
 "      // Escape closes what is open here instead of the whole ncSender dialog\n",
 "      ED.cm.on('keydown', function (cm, e) {\n",
 "        if (e.key !== 'Escape') return;\n",
 "        if (cm.state.completionActive) { e.stopPropagation(); return; }\n",
 "        if (ED.find.open) { e.stopPropagation(); edFindClose(); }\n",
 "      });\n",
 "      return ED.cm;\n",
 "    }\n",
 "\n",
 "    function edDoc(src) {\n",
 "      if (!ED.docs[src]) ED.docs[src] = new ED.CM.Doc(src === 'paste' ? (state.paste.text || '') : '', 'gcode-explorer');\n",
 "      return ED.docs[src];\n",
 "    }\n",
 "    function edLines() {\n",
 "      if (!ED.lines) ED.lines = ED.cm ? ED.cm.getValue('\\n').split('\\n') : [];\n",
 "      return ED.lines;\n",
 "    }\n",
 "    function edBaseline() { return ED.src === 'file' ? ED.file.saved : null; }\n",
 "    function edDirty() { var b = edBaseline(); return b !== null && ED.cm && ED.file.status === 'ready' && ED.cm.getValue('\\n') !== b; }\n",
 "\n",
 "    // the scratch pad is the same text in View and Edit\n",
 "    function edPasteSync() {\n",
 "      var v = ED.cm.getValue('\\n');\n",
 "      state.paste.text = v;\n",
 "      state.paste.lines = v ? v.split('\\n') : [];\n",
 "    }\n",
 "\n",
 "    /* ---------------- opening the file from ncSender ---------------- */\n",
 "    function edJobStatus() {\n",
 "      return fetch(apiBase() + '/api/gcode-job/status').then(edJson).then(function (s) {\n",
 "        var job = s && (s.job || s.Job) || null;\n",
 "        ED.job.status = job ? String(job.status || job.Status || '') : '';\n",
 "        ED.job.temp = !!(job && (job.isTemporary || job.IsTemporary));\n",
 "        ED.job.source = job ? (job.sourceFile || job.SourceFile || null) : null;\n",
 "        ED.job.name = job ? String(job.filename || job.Filename || '') : '';\n",
 "        ED.job.loaded = !!(s && (s.jobLoaded || s.JobLoaded)) && !!job;\n",
 "        var locked = /^(running|paused)$/i.test(ED.job.status);\n",
 "        if (locked !== ED.job.locked) { ED.job.locked = locked; edApplyLock(); }\n",
 "        edJobBadge();\n",
 "        // ncSender loaded another file meanwhile\n",
 "        var f = ED.file;\n",
 "        if (ED.on && !ED.busy && f.status === 'ready' && ED.job.loaded && (ED.job.source || null) !== (f.path || null) && !f.newer &&\n",
 "            !(ED.job.temp && !ED.job.source && !f.path)) {\n",
 "          if (edDirtyFile()) { f.newer = { path: ED.job.source, name: ED.job.name }; edNote(); }\n",
 "          else if (ED.job.source || !ED.job.temp) setTimeout(function () { edOpenFile(true); }, 0);\n",
 "        }\n",
 "        return ED.job;\n",
 "      });\n",
 "    }\n",
 "\n",
 "    function edOpenFile(force) {\n",
 "      var f = ED.file;\n",
 "      f.status = 'loading'; f.err = ''; f.newer = null;\n",
 "      edShowSlot();\n",
 "      return edJobStatus().then(function (job) {\n",
 "        if (!job.loaded) { f.status = 'none'; f.path = null; edShowSlot(); return; }\n",
 "        var path = job.source;\n",
 "        // a different job while there are unsaved edits: ask first\n",
 "        if (!force && ED.docs.file && f.path !== path && edDirtyFile()) {\n",
 "          f.status = 'ready'; f.newer = { path: path, name: job.name }; edShowSlot(); edNote(); return;\n",
 "        }\n",
 "        if (!force && ED.docs.file && f.path === path && f.name) { f.status = 'ready'; edShowSlot(); edNote(); return; }\n",
 "        var get = path\n",
 "          ? fetch(apiBase() + '/api/gcode-files/file?path=' + encodeURIComponent(path)).then(edJson).then(function (j) { return String(j.content !== undefined ? j.content : j.Content || ''); })\n",
 "          : fetch(apiBase() + '/api/gcode-files/current/download').then(function (r) { if (!r || !r.ok) throw new Error('no file'); return r.text(); });\n",
 "        return get.then(function (raw) {\n",
 "          f.eol = /\\r\\n/.test(raw) ? '\\r\\n' : '\\n';\n",
 "          var text = raw.replace(/\\r\\n?/g, '\\n');\n",
 "          f.path = path; f.name = path ? String(path).split('/').pop() : (job.name || 'job.nc');\n",
 "          f.saved = text;\n",
 "          ED.hist = null;\n",
 "          var jobCopy = state.gfile.status === 'ready' ? state.gfile.lines.join('\\n') : null;\n",
 "          f.note = !path ? 'This job isn\\u2019t a file in ncSender\\u2019s list, so it can only be kept with Save as.'\n",
 "                 : (jobCopy !== null && !job.temp && jobCopy.replace(/\\s+$/, '') !== text.replace(/\\s+$/, ''))\n",
 "                   ? 'Another plugin changed this file when ncSender loaded it. You are editing your original; ncSender runs the changed copy.' : '';\n",
 "          // what ncSender runs: this text, unless another plugin changed it on load\n",
 "          f.jobText = f.note && path ? null : (job.temp && path ? null : text);\n",
 "          if (job.temp && path && jobCopy !== null) f.jobText = jobCopy.replace(/\\r\\n?/g, '\\n') === text ? text : null;\n",
 "          var doc = new ED.CM.Doc(text, 'gcode-explorer');\n",
 "          ED.docs.file = doc;\n",
 "          if (ED.src === 'file' && ED.cm) { ED.cm.swapDoc(doc); ED.lines = null; }\n",
 "          f.status = 'ready';\n",
 "          edShowSlot(); edNote(); edDirtyChip(); edSchedule(true);\n",
 "          edDefNow();\n",
 "          var want = state.gsel.from;\n",
 "          if (want >= 0 && want < doc.lineCount()) edGoLine(want);\n",
 "        });\n",
 "      }).catch(function (err) {\n",
 "        f.status = 'error'; f.err = String(err && err.message || err); edShowSlot();\n",
 "      });\n",
 "    }\n",
 "    function edDirtyFile() { return !!ED.docs.file && ED.docs.file.getValue('\\n') !== ED.file.saved; }\n",
 "\n",
 "    /* ---------------- entering and leaving Edit ---------------- */\n",
 "    window.grefEdit = function (on) {\n",
 "      ED.on = !!on;\n",
 "      if (ED.on) { state.gfocus = -1; }\n",
 "      renderExplain();\n",
 "      if (ED.on) edStartPoll(); else edStopPoll();\n",
 "    };\n",
 "\n",
 "    function edRender(body) {\n",
 "      var isPaste = state.src === 'paste';\n",
 "      ED.src = isPaste ? 'paste' : 'file';\n",
 "      var btn = 'class=\"gcfg-btn gex-b\"';\n",
 "      function seg(src, label, active) {\n",
 "        return '<button onclick=\"grefSetSrc(&quot;' + src + '&quot;)\" style=\"flex:1;padding:6px 0;font-size:0.75rem;' +\n",
 "               'cursor:pointer;border:none;border-radius:0;text-align:center;' +\n",
 "               (active ? 'background:var(--color-accent,#10b981);color:#fff;font-weight:600;'\n",
 "                       : 'background:transparent;color:var(--color-text-secondary,#9aa4b2);') + '\">' + label + '</button>';\n",
 "      }\n",
 "      var ic = function (d) { return '<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">' + d + '</svg>'; };\n",
 "      var h = '<div class=\"gref-exwrap gref-exsplit gex-edit\" id=\"gref-exwrap\" style=\"display:flex;flex-direction:row;flex:1;min-height:0;min-width:0;max-width:100%\">';\n",
 "      h += '<div id=\"gref-leftpane\" style=\"--gx-split-v:' + state.splitPctVEd + '%;flex:0 0 ' + state.splitPctEd + '%;display:flex;flex-direction:column;min-width:0;min-height:0;' +\n",
 "           'border:1px solid var(--color-border,#333a45);border-radius:var(--radius-small,6px);overflow:hidden\">';\n",
 "      h += '<div style=\"display:flex;border-bottom:1px solid var(--color-border,#333a45)\">' +\n",
 "           seg('file', 'Loaded file', !isPaste) + seg('paste', 'Scratch pad', isPaste) + '</div>';\n",
 "      // row 1: what is open, and what happens to it\n",
 "      h += '<div class=\"gex-bar\">' +\n",
 "           '<span id=\"gex-name\" class=\"gex-name\"></span><span id=\"gex-dirty\" class=\"gex-chip\" style=\"display:none\"></span>' +\n",
 "           '<span id=\"gex-jobbadge\" class=\"gex-chip job\" style=\"display:none\">ncSender runs your edited copy</span>' +\n",
 "           '<span style=\"flex:1\"></span>' +\n",
 "           '<span class=\"gex-seg\"><button ' + btn + ' onclick=\"grefEdit(false)\" title=\"Tap a line to explain it; nothing can change by accident\">View</button>' +\n",
 "           '<button class=\"gcfg-btn gex-b on\" title=\"Editing is on\">Edit</button></span>' +\n",
 "           '<button ' + btn + ' id=\"gex-saveas\" onclick=\"grefEdSaveAs()\">Save as&hellip;</button>' +\n",
 "           (isPaste ? '' : '<button ' + btn + ' id=\"gex-save\" onclick=\"grefEdSave()\" title=\"Save over the file (Ctrl+S)\">' + ic('<path d=\"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z\"/><path d=\"M17 21v-8H7v8M7 3v5h8\"/>') ",
 "+ ' Save</button>') +\n",
 "           '<button class=\"gcfg-btn gex-b primary\" id=\"gex-commit\" onclick=\"grefEdCommit()\" title=\"Load this text as the job in ncSender, without changing any file\">' + ic('<path d=\"M20 6 9 17l-5-5\"/>') + ' Commit to job</button>' +\n",
 "           '</div>';\n",
 "      // row 2: editing tools\n",
 "      h += '<div class=\"gex-bar\">' +\n",
 "           '<button ' + btn + ' id=\"gex-undo\" onclick=\"grefEdDo(&quot;undo&quot;)\" title=\"Undo (Ctrl+Z)\" aria-label=\"Undo\">' + ic('<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 0 11H11\"/>') + '</button>' +\n",
 "           '<button ' + btn + ' id=\"gex-redo\" onclick=\"grefEdDo(&quot;redo&quot;)\" title=\"Redo (Ctrl+Y)\" aria-label=\"Redo\">' + ic('<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9.5a5.5 5.5 0 0 0 0 11H13\"/>') + '</button>' +\n",
 "           '<button ' + btn + ' id=\"gex-findbtn\" onclick=\"grefEdFind()\" title=\"Find and replace (Ctrl+F, Ctrl+H)\">' + ic('<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-4.3-4.3\"/>') + ' Find &amp; replace</button>' +\n",
 "           '<button ' + btn + ' onclick=\"grefEdDo(&quot;comment&quot;)\" title=\"Comment out the selected lines, or bring them back (Ctrl+/)\">( ) Comment</button>' +\n",
 "           '<button ' + btn + ' id=\"gex-toolsbtn\" onclick=\"grefEdToolsMenu()\" title=\"Change many lines at once: feeds, speeds, depths, decimals, units, tidying\">' + ic('<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 ",
 "0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z\"/>') + ' Tools &#9662;</button>' +\n",
 "           '<button ' + btn + ' id=\"gex-insbtn\" onclick=\"grefEdInsertMenu()\" title=\"Insert a ready-made block, or one of your own snippets\">' + ic('<path d=\"M12 5v14M5 12h14\"/>') + ' Insert &#9662;</button>' +\n",
 "           '<button ' + btn + ' id=\"gex-keysbtn\" onclick=\"grefEdKeys()\" title=\"Big G-code keys for the touch screen\">' + ic('<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10\"/>') + ' Keys",
 "</button>' +\n",
 "           '<span style=\"flex:1\"></span>' +\n",
 "           (isPaste ? '' : '<button ' + btn + ' id=\"gex-run\" onclick=\"grefEdRun()\" disabled>&#9654; Run from line</button>') +\n",
 "           (isPaste ? '' : '<button ' + btn + ' onclick=\"grefEdReload()\" title=\"Open the file from ncSender again\">Reload</button>') +\n",
 "           '</div>';\n",
 "      h += '<div id=\"gex-find\" class=\"gex-find\" style=\"display:none\"></div>';\n",
 "      h += '<div id=\"gex-note\" class=\"gex-note\" style=\"display:none\"></div>';\n",
 "      h += '<div id=\"gex-slot\" style=\"flex:1;min-height:0;position:relative\"></div>';\n",
 "      h += '<div id=\"gex-keys\" class=\"gex-keys\" style=\"display:none\"></div>';\n",
 "      h += '<div id=\"gex-status\" class=\"gex-status\"></div>';\n",
 "      h += '</div>';\n",
 "      h += '<div class=\"gref-divider\" onpointerdown=\"grefSplitStart(event)\" onmousedown=\"if(!window.PointerEvent)grefSplitStart(event)\" title=\"Drag to resize the panes\" ' +\n",
 "           'style=\"flex:0 0 6px;cursor:col-resize;align-self:stretch;margin:0 3px;border-radius:3px;background:var(--color-border,#333a45)\"></div>';\n",
 "      // right: definitions / problems / changes\n",
 "      h += '<div style=\"flex:1;display:flex;flex-direction:column;min-width:0;min-height:0;' +\n",
 "           'border:1px solid var(--color-border,#333a45);border-radius:var(--radius-small,6px);overflow:hidden\">';\n",
 "      h += '<div id=\"gex-pv\" class=\"gex-pv' + (edPvOpen() ? '' : ' closed') + '\"><div class=\"gex-pvh\"><b>Preview</b>' +\n",
 "           '<span class=\"gex-pvkey\"><i class=\"cut\"></i>cutting <i class=\"rap\"></i>rapid <i class=\"cur\"></i>the cursor\\u2019s lines</span>' +\n",
 "           '<span style=\"flex:1\"></span><button class=\"gex-pvtog\" id=\"gex-pvtog\" onclick=\"grefEdPreview()\"></button></div>' +\n",
 "           '<canvas id=\"gex-pvcv\" class=\"gex-pvcv\" title=\"Tap a move to go to its line\"></canvas><div id=\"gex-travel\" class=\"gex-travel\"></div></div>';\n",
 "      h += '<div class=\"gex-ptabs\" id=\"gex-ptabs\"></div>';\n",
 "      h += '<div id=\"gref-exout\" style=\"flex:1;overflow-y:auto;min-width:0;padding:8px\"></div>';\n",
 "      h += '<div id=\"gex-pbody\" style=\"flex:1;overflow-y:auto;min-width:0;padding:8px;display:none\"></div>';\n",
 "      h += '</div></div>';\n",
 "      h += '<div id=\"gex-menu\" class=\"gex-menu\" style=\"display:none\"></div>';\n",
 "      h += '<div id=\"gex-modal\" class=\"gex-ov\" style=\"display:none\"></div><div id=\"gex-toast\" class=\"gex-toast\" style=\"display:none\"></div>';\n",
 "      body.innerHTML = h;\n",
 "      edKeysRow();\n",
 "      edPanel();\n",
 "      if (ED.find.open) edFindRow();\n",
 "      if (!ED.cm) {\n",
 "        document.getElementById('gex-slot').innerHTML = '<div class=\"gref-empty\">Starting the editor&hellip;</div>';\n",
 "        edLoadLib().then(function () {\n",
 "          edMake();\n",
 "          edAttach();\n",
 "        }).catch(function () {\n",
 "          var slot = document.getElementById('gex-slot');\n",
 "          if (slot) slot.innerHTML = '<div class=\"gref-empty\">The editor couldn\\u2019t start: ' + esc(ED.libErr) +\n",
 "            '.<br><br>Reinstall the plugin, or use <a href=\"#\" onclick=\"grefEdit(false);return false\" style=\"color:var(--color-accent,#10b981)\">View</a> mode.</div>';\n",
 "        });\n",
 "      } else edAttach();\n",
 "    }\n",
 "\n",
 "    // put the (one, long-lived) editor into this render's slot, on the right document\n",
 "    function edAttach() {\n",
 "      var slot = document.getElementById('gex-slot');\n",
 "      if (!slot || !ED.cm) return;\n",
 "      ED.cm.swapDoc(edDoc(ED.src));\n",
 "      if (ED.src === 'paste' && ED.cm.getValue('\\n') !== (state.paste.text || '')) ED.cm.setValue(state.paste.text || '');\n",
 "      ED.lines = null;\n",
 "      if (ED.src === 'file' && (ED.file.status === 'idle' || ED.file.status === 'none' || ED.file.status === 'error' || !ED.docs.file || ED.docs.file.getValue() === '' && !ED.file.name)) edOpenFile(false);\n",
 "      else edShowSlot();\n",
 "      edNote(); edDirtyChip(); edApplyLock(); edSchedule(true); edStatus(); edDefNow();\n",
 "      edPvLayout();\n",
 "      var cv = document.getElementById('gex-pvcv');\n",
 "      if (cv) cv.onclick = edPvClick;\n",
 "      if (!ED.settings) edLoadSettings().then(function () { edTravel(); });\n",
 "      if (!ED.wired) {\n",
 "        ED.wired = true;\n",
 "        // a tap outside an open menu closes it\n",
 "        document.addEventListener('pointerdown', function (e) {\n",
 "          var m = document.getElementById('gex-menu');\n",
 "          if (!m || m.style.display === 'none') return;\n",
 "          var t = e.target;\n",
 "          if (m.contains(t) || (t.closest && (t.closest('#gex-toolsbtn') || t.closest('#gex-insbtn')))) return;\n",
 "          edMenuClose();\n",
 "        }, true);\n",
 "        window.addEventListener('resize', function () { if (ED.on) edPvSoon(); });\n",
 "      }\n",
 "    }\n",
 "    function edPvSoon() {\n",
 "      if (ED.pvRaf) return;\n",
 "      ED.pvRaf = (window.requestAnimationFrame || setTimeout)(function () { ED.pvRaf = null; edDrawPreview(); });\n",
 "    }\n",
 "\n",
 "    function edShowSlot() {\n",
 "      var slot = document.getElementById('gex-slot');\n",
 "      if (!slot) return;\n",
 "      var f = ED.file, msg = '';\n",
 "      if (ED.src === 'file') {\n",
 "        if (f.status === 'loading' && !f.name) msg = 'Opening the file from ncSender&hellip;';\n",
 "        else if (f.status === 'none') msg = 'No G-code file is loaded in ncSender. Load one there, or use the <b>Scratch pad</b> above.';\n",
 "        else if (f.status === 'error') msg = 'Couldn\\u2019t open the file from ncSender: ' + esc(f.err) + ' (<a href=\"#\" onclick=\"grefEdReload();return false\" style=\"color:var(--color-accent,#10b981)\">try again</a>).';\n",
 "      }\n",
 "      if (msg) {\n",
 "        if (ED.wrap && ED.wrap.parentNode === slot) slot.removeChild(ED.wrap);\n",
 "        slot.innerHTML = '<div class=\"gref-empty\">' + msg + '</div>';\n",
 "        return;\n",
 "      }\n",
 "      if (!ED.wrap) return;\n",
 "      if (ED.wrap.parentNode !== slot) { slot.innerHTML = ''; slot.appendChild(ED.wrap); }\n",
 "      ED.cm.refresh();\n",
 "      var nm = document.getElementById('gex-name');\n",
 "      if (nm) nm.innerHTML = ED.src === 'paste' ? 'Scratch pad <span class=\"gex-dim\">not a file yet</span>'\n",
 "        : esc(f.name || 'Loaded file') + (f.path && f.path.indexOf('/') > 0 ? ' <span class=\"gex-dim\">' + esc(f.path.slice(0, f.path.lastIndexOf('/'))) + '</span>' : '');\n",
 "    }\n",
 "\n",
 "    function edNote() {\n",
 "      var el = document.getElementById('gex-note');\n",
 "      if (!el) return;\n",
 "      var h = '';\n",
 "      if (ED.job.locked) h = '<b>A job is running.</b> Editing is locked so the file can\\u2019t change under the machine; you can still read and search.';\n",
 "      else if (ED.src === 'file' && ED.file.newer) h = 'ncSender now has <b>' + esc(ED.file.newer.name || 'another file') + '</b> loaded. You have unsaved edits here. ' +\n",
 "        '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdReload(true)\">Open the new file (drop my edits)</button>';\n",
 "      else if (ED.src === 'file' && ED.file.note) h = esc(ED.file.note);\n",
 "      el.innerHTML = h;\n",
 "      el.style.display = h ? '' : 'none';\n",
 "    }\n",
 "\n",
 "    function edJobBadge() {\n",
 "      var el = document.getElementById('gex-jobbadge');\n",
 "      if (el) el.style.display = ED.job.temp && ED.src === 'file' && ED.job.source && ED.job.source === ED.file.path ? '' : 'none';\n",
 "    }\n",
 "\n",
 "    function edDirtyChip() {\n",
 "      var el = document.getElementById('gex-dirty');\n",
 "      if (!el) return;\n",
 "      var n = 0;\n",
 "      if (ED.src === 'file') ED.hunks.forEach(function (x) { n += Math.max(x.add.length, x.del.length); });\n",
 "      var dirty = edDirty();\n",
 "      el.style.display = ED.src === 'file' && ED.file.status === 'ready' ? '' : 'none';\n",
 "      el.className = 'gex-chip' + (dirty ? ' warn' : '');\n",
 "      el.textContent = dirty ? (n ? n + ' line' + (n === 1 ? '' : 's') + ' changed, not saved' : 'Changed, not saved') : 'Saved';\n",
 "      var u = document.getElementById('gex-undo'), r = document.getElementById('gex-redo');\n",
 "      if (ED.cm) {\n",
 "        var hs = ED.cm.historySize();\n",
 "        if (u) u.disabled = !hs.undo || ED.job.locked;\n",
 "        if (r) r.disabled = !hs.redo || ED.job.locked;\n",
 "      }\n",
 "      var s = document.getElementById('gex-save');\n",
 "      if (s) s.disabled = !dirty || ED.job.locked || !ED.file.path;\n",
 "    }\n",
 "\n",
 "    function edApplyLock() {\n",
 "      if (ED.cm) ED.cm.setOption('readOnly', ED.job.locked ? true : false);\n",
 "      ['gex-commit', 'gex-saveas'].forEach(function (id) { var b = document.getElementById(id); if (b) b.disabled = ED.job.locked; });\n",
 "      edDirtyChip(); edNote(); edFindRow(); edRunBtn();\n",
 "      ['gex-toolsbtn', 'gex-insbtn'].forEach(function (id) { var b = document.getElementById(id); if (b) b.disabled = ED.job.locked; });\n",
 "    }\n",
 "\n",
 "    function edStartPoll() {\n",
 "      edStopPoll();\n",
 "      ED.poll = setInterval(function () {\n",
 "        if (!ED.on || state.tab !== 'explain' || !isShown()) return;\n",
 "        edJobStatus().catch(function () {});\n",
 "      }, 2500);\n",
 "    }\n",
 "    function edStopPoll() { if (ED.poll) { clearInterval(ED.poll); ED.poll = null; } }\n",
 "\n",
 "    /* ---------------- right-hand panels ---------------- */\n",
 "    function edPanel() {\n",
 "      var tabs = document.getElementById('gex-ptabs');\n",
 "      if (!tabs) return;\n",
 "      var ne = ED.probs.filter(function (p) { return p.sev !== 'info'; }).length;\n",
 "      function t(id, label, n, warn) {\n",
 "        return '<button class=\"gex-ptab' + (ED.panel === id ? ' on' : '') + '\" onclick=\"grefEdPanel(&quot;' + id + '&quot;)\">' + label +\n",
 "               (n === null ? '' : '<span class=\"gex-n' + (warn ? ' warn' : '') + '\">' + n + '</span>') + '</button>';\n",
 "      }\n",
 "      tabs.innerHTML = t('def', 'G-code Definitions', null) + t('prob', 'Problems', ED.probs.length, ne > 0) +\n",
 "                       (ED.src === 'file' ? t('chg', 'Changes', ED.hunks.length, false) : '') +\n",
 "                       t('out', 'Outline', (ED.outline || []).length, false) + (ED.src === 'file' ? t('hist', 'History', null) : '');\n",
 "      var out = document.getElementById('gref-exout'), pb = document.getElementById('gex-pbody');\n",
 "      if ((ED.panel === 'chg' || ED.panel === 'hist') && ED.src !== 'file') ED.panel = 'def';\n",
 "      out.style.display = ED.panel === 'def' ? '' : 'none';\n",
 "      pb.style.display = ED.panel === 'def' ? 'none' : '';\n",
 "      if (ED.panel === 'prob') pb.innerHTML = edProbHtml();\n",
 "      else if (ED.panel === 'chg') pb.innerHTML = edChgHtml();\n",
 "      else if (ED.panel === 'out') pb.innerHTML = edOutlineHtml();\n",
 "      else if (ED.panel === 'hist') pb.innerHTML = edHistHtml();\n",
 "    }\n",
 "    window.grefEdPanel = function (p) { ED.panel = p; edPanel(); if (p === 'def') edDefNow(); };\n",
 "\n",
 "    // definitions follow the cursor, or the selected lines\n",
 "    function edDefSoon() { clearTimeout(ED.defTimer); ED.defTimer = setTimeout(edDefNow, 60); }\n",
 "    function edDefNow() {\n",
 "      if (!ED.cm || ED.panel !== 'def') return;\n",
 "      var out = document.getElementById('gref-exout');\n",
 "      if (!out) return;\n",
 "      var a = ED.cm.getCursor('from'), b = ED.cm.getCursor('to');\n",
 "      var from = a.line, to = b.line;\n",
 "      if (to > from && b.ch === 0) to--;\n",
 "      to = Math.min(to, from + 49);\n",
 "      var lines = edLines();\n",
 "      state.explainText = lines.slice(from, to + 1).join('\\n');\n",
 "      out.innerHTML = state.explainText.trim()\n",
 "        ? renderExplainOutput(state.explainText, from)\n",
 "        : '<div class=\"gref-empty\">Line ' + (from + 1) + ' is blank. Move the cursor to a line to see it explained word by word; select lines to explain several.</div>';\n",
 "    }\n",
 "\n",
 "    function edStatus() {\n",
 "      var el = document.getElementById('gex-status');\n",
 "      if (!el || !ED.cm) return;\n",
 "      var c = ED.cm.getCursor(), lines = edLines();\n",
 "      var a = ED.cm.getCursor('from'), b = ED.cm.getCursor('to');\n",
 "      var st = modalAt(lines, c.line);\n",
 "      var sel = '';\n",
 "      if (b.line > a.line) sel = ' &middot; <b>' + (b.line - a.line + (b.ch ? 1 : 0)) + '</b> lines selected';\n",
 "      else if (b.ch > a.ch) sel = ' &middot; <b>' + (b.ch - a.ch) + '</b> characters selected';\n",
 "      var ec = 0, wc = 0;\n",
 "      ED.probs.forEach(function (p) { if (p.sev === 'err') ec++; else if (p.sev === 'warn') wc++; });\n",
 "      el.innerHTML = '<span>Line <b>' + (c.line + 1) + '</b>, col <b>' + (c.ch + 1) + '</b>' + sel + '</span>' +\n",
 "        '<span>' + (UNIT_WORD[st.units] === 'in' ? 'inches' : 'mm') + ' &middot; ' + DIST_WORD[st.dist] + ' &middot; ' + st.wcs +\n",
 "        (st.f !== null ? ' &middot; F' + st.f : '') + (st.s !== null ? ' &middot; S' + st.s : '') + '</span>' +\n",
 "        '<span style=\"flex:1\"></span>' +\n",
 "        '<a href=\"#\" onclick=\"grefEdPanel(&quot;prob&quot;);return false\" class=\"gex-pbcount\"><span style=\"color:#ff6b81\">&#9679; ' + ec + '</span> <span style=\"color:#e3b341\">&#9650; ' + wc + '</span></a>' +\n",
 "        '<span>' + lines.length + ' lines</span>';\n",
 "    }\n",
 "\n",
 "    /* ---------------- problems and changes, worked out while idle ---------------- */\n",
 "    function edSchedule(now) {\n",
 "      clearTimeout(ED.timer);\n",
 "      var n = ED.cm ? ED.cm.lineCount() : 0;\n",
 "      ED.timer = setTimeout(edAnalyze, now ? 0 : (n > 50000 ? 1500 : 450));\n",
 "    }\n",
 "    function edAnalyze() {\n",
 "      if (!ED.cm) return;\n",
 "      var lines = edLines();\n",
 "      ED.probs = edCheck(lines);\n",
 "      var base = edBaseline();\n",
 "      ED.hunks = base === null || ED.file.status !== 'ready' ? [] : edDiff(base.split('\\n'), lines);\n",
 "      ED.outline = edOutline(lines);\n",
 "      ED.parsed = edParse(lines);\n",
 "      edMarks();\n",
 "      edPanel(); edStatus(); edDirtyChip(); edRunBtn();\n",
 "      edDrawPreview(); edTravel();\n",
 "    }\n",
 "\n",
 "    var ED_MOTION = /^(0|1|2|3|38\\.[2-5]|73|76|80|8[1-9])$/;\n",
 "    function edCheck(lines) {\n",
 "      var out = [], units = false, feedSeen = false, abs = true, motion = null, minCut = Infinity, last = '', lastAt = 0;\n",
 "      var proto = MACHINE.protocol, supCache = {};\n",
 "      function add(i, sev, title, desc, ch, len, fix) {\n",
 "        if (out.length < 2000) out.push({ line: i, sev: sev, title: title, desc: desc, ch: ch || 0, len: len || 0, fix: fix || null });\n",
 "      }\n",
 "      for (var i = 0; i < lines.length; i++) {\n",
 "        var raw = lines[i];\n",
 "        if (!raw || !raw.trim()) continue;\n",
 "        // comments become spaces, so positions still match the line\n",
 "        var line = raw.replace(/\\([^)]*\\)?/g, function (m) { return new Array(m.length + 1).join(' '); })\n",
 "                      .replace(/;.*$/, function (m) { return new Array(m.length + 1).join(' '); });\n",
 "        if (!line.trim()) continue;\n",
 "        last = line.trim(); lastAt = i;\n",
 "        if (/^\\s*[$%]/.test(line)) continue;\n",
 "        var expr = /[#\\[]/.test(line);\n",
 "        var re = /([A-Za-z])\\s*([+-]?(?:\\d+\\.?\\d*|\\.\\d+))/g, m, words = [];\n",
 "        while ((m = re.exec(line)) !== null) words.push({ L: m[1].toUpperCase(), v: parseFloat(m[2]), t: m[0], at: m.index });\n",
 "        var motions = [], has = {}, val = {};\n",
 "        words.forEach(function (w) {\n",
 "          if (w.L === 'G' || w.L === 'M') {\n",
 "            var code = w.L + String(w.v);\n",
 "            has[code] = w;\n",
 "            if (w.L === 'G' && ED_MOTION.test(String(w.v))) motions.push(w);\n",
 "            if (proto) {\n",
 "              if (!(code in supCache)) { var e = CODEMAP[code]; supCache[code] = e ? (runsHere(e) === false ? (supportFor(e, proto)[1] || 'not supported') : '') : ''; }\n",
 "              if (supCache[code]) add(i, 'err', CTRL_LABEL[proto] + ' can\\u2019t run ' + code, supCache[code], w.at, w.t.length);\n",
 "            }\n",
 "          } else if (!(w.L in val)) val[w.L] = w;\n",
 "        });\n",
 "        if (has.G20 || has.G21) units = true;\n",
 "        if (has.G90) abs = true; if (has.G91) abs = false;\n",
 "        if (val.F) feedSeen = true;\n",
 "        if (motions.length > 1) add(i, 'err', 'Two move types on one line', motions.map(function (w) { return w.t; }).join(' and ') + ' can\\u2019t both apply; the controller stops with an error.', motions[1].at, motions[1].t.length);\n",
 "        if (motions.length) motion = 'G' + motions[motions.length - 1].v;\n",
 "        if (has.M6) minCut = Infinity;\n",
 "        var axes = !!(val.X || val.Y || val.Z);\n",
 "        var owner = has.G4 || has.G10 || has.G28 || has.G30 || has.G92 || has.G53 || has['G43.1'] || has['G28.1'] || has['G30.1'];\n",
 "        if (has.G4 && val.P && val.P.v >= 60 && !expr) {\n",
 "          var secs = val.P.v;\n",
 "          add(i, 'warn', 'Wait of ' + secs + ' seconds', 'On ' + (proto ? CTRL_LABEL[proto] : 'grblHAL') + ', P is seconds: ' + val.P.t.replace(/\\s+/g, '') +\n",
 "              ' waits ' + (secs >= 120 ? Math.round(secs / 60) + ' minutes' : secs + ' seconds') + '. If you meant milliseconds, use P' + (secs / 1000) + '.',\n",
 "              val.P.at, val.P.t.length, { label: 'Change to P' + (secs / 1000), from: val.P.at, to: val.P.at + val.P.t.length, text: 'P' + (secs / 1000) });\n",
 "        }\n",
 "        if (axes && !owner && !expr) {\n",
 "          var mo = motions.length ? motion : motion;\n",
 "          if (!mo) add(i, 'warn', 'Move with no motion code', 'No G0/G1/G2/G3 has been given yet, so the controller rejects this line.', words.length ? words[0].at : 0, 1);\n",
 "          if ((mo === 'G1' || mo === 'G2' || mo === 'G3') && !feedSeen && !has.G93)\n",
 "            add(i, 'err', 'Cutting move with no feed rate', 'No F has been set yet, so the controller refuses this line. Add a feed such as F' + (UNIT_WORD[modalAt(lines, i).units] === 'in' ? '40' : '1000') + '.', words[0].at, words[0].t.le",
 "ngth);\n",
 "          if ((mo === 'G2' || mo === 'G3') && !(val.I || val.J || val.K || val.R) && (motions.length || val.X || val.Y))\n",
 "            add(i, 'err', 'Arc without a centre', mo + ' needs I/J (the centre, from the start point) or R (the radius).', (motions[0] || words[0]).at, 2);\n",
 "          if (val.Z && abs) {\n",
 "            if (mo === 'G0' && val.Z.v < 0 && val.Z.v < minCut)\n",
 "              add(i, 'warn', 'Rapid move into uncut material', 'G0 to ' + val.Z.t.replace(/\\s+/g, '') + ' goes deeper than this tool has cut so far, at full speed. Use G1 with a feed for moves below the surface.', val.Z.at, val.Z.t.length);",
 "\n",
 "            if (mo === 'G1' || mo === 'G2' || mo === 'G3') minCut = Math.min(minCut, val.Z.v);\n",
 "          }\n",
 "        }\n",
 "      }\n",
 "      if (lines.join('').trim()) {\n",
 "        if (!/\\bM0*(2|30)\\b/i.test(last)) add(lastAt, 'info', 'No end-of-program line', 'The file doesn\\u2019t end with M30 or M2, so the spindle may keep running after the last move.', 0, 0);\n",
 "        if (!units) add(0, 'warn', 'No units set', 'Neither G20 (inches) nor G21 (mm) appears, so the machine uses whatever it was last set to.', 0, 0);\n",
 "      }\n",
 "      out.sort(function (a, b) { return a.line - b.line; });\n",
 "      return out;\n",
 "    }\n",
 "\n",
 "    // line-by-line differences; the part between the common start and end is\n",
 "    // compared exactly when it is small, else shown as one change\n",
 "    function edDiff(a, b) {\n",
 "      var s = 0, ea = a.length, eb = b.length;\n",
 "      while (s < ea && s < eb && a[s] === b[s]) s++;\n",
 "      while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }\n",
 "      var n = ea - s, m = eb - s, hunks = [];\n",
 "      if (!n && !m) return hunks;\n",
 "      if (n * m > 1500000) return [{ a0: s, b0: s, del: a.slice(s, ea), add: b.slice(s, eb) }];\n",
 "      var L = new Uint16Array((n + 1) * (m + 1)), W = m + 1, i, j;\n",
 "      for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--)\n",
 "        L[i * W + j] = a[s + i] === b[s + j] ? L[(i + 1) * W + j + 1] + 1 : Math.max(L[(i + 1) * W + j], L[i * W + j + 1]);\n",
 "      var h = null; i = 0; j = 0;\n",
 "      function open() { if (!h) { h = { a0: s + i, b0: s + j, del: [], add: [] }; hunks.push(h); } }\n",
 "      while (i < n || j < m) {\n",
 "        if (i < n && j < m && a[s + i] === b[s + j]) { h = null; i++; j++; }\n",
 "        else if (j >= m || (i < n && L[(i + 1) * W + j] >= L[i * W + j + 1])) { open(); h.del.push(a[s + i]); i++; }\n",
 "        else { open(); h.add.push(b[s + j]); j++; }\n",
 "      }\n",
 "      return hunks;\n",
 "    }\n",
 "\n",
 "    function edMarks() {\n",
 "      var cm = ED.cm;\n",
 "      cm.operation(function () {\n",
 "        ED.marks.forEach(function (mk) { mk.clear(); });\n",
 "        ED.marks = [];\n",
 "        cm.clearGutter('gex-gut-pb');\n",
 "        cm.clearGutter('gex-gut-chg');\n",
 "        var shown = {};\n",
 "        ED.probs.forEach(function (p) {\n",
 "          if (p.line >= cm.lineCount()) return;\n",
 "          if (!shown[p.line] || p.sev === 'err') {\n",
 "            var el = document.createElement('div');\n",
 "            el.className = 'gex-pbm ' + p.sev;\n",
 "            el.textContent = p.sev === 'err' ? '\\u25CF' : p.sev === 'warn' ? '\\u25B2' : 'i';\n",
 "            el.title = p.title;\n",
 "            cm.setGutterMarker(p.line, 'gex-gut-pb', el);\n",
 "            shown[p.line] = true;\n",
 "          }\n",
 "          if (p.len && p.sev !== 'info' && ED.marks.length < 1500)\n",
 "            ED.marks.push(cm.markText({ line: p.line, ch: p.ch }, { line: p.line, ch: p.ch + p.len }, { className: 'gex-sq ' + p.sev, title: p.title }));\n",
 "        });\n",
 "        ED.hunks.forEach(function (x) {\n",
 "          var k;\n",
 "          if (x.add.length) for (k = 0; k < x.add.length; k++) mark(x.b0 + k, x.del.length ? 'mod' : 'add');\n",
 "          else mark(Math.max(0, x.b0 - 1), 'del');\n",
 "        });\n",
 "        function mark(line, cls) {\n",
 "          if (line >= cm.lineCount()) return;\n",
 "          var el = document.createElement('div');\n",
 "          el.className = 'gex-chg ' + cls;\n",
 "          cm.setGutterMarker(line, 'gex-gut-chg', el);\n",
 "        }\n",
 "      });\n",
 "    }\n",
 "\n",
 "    function edProbHtml() {\n",
 "      if (!ED.probs.length) return '<div class=\"gref-empty\">No problems found.</div>';\n",
 "      var h = '<div class=\"gex-hint\">Checked as you type' + (MACHINE.protocol ? ', for ' + CTRL_LABEL[MACHINE.protocol] : '') + '. Tap one to go to its line.</div>';\n",
 "      ED.probs.slice(0, 300).forEach(function (p, i) {\n",
 "        h += '<div class=\"gex-prob\" onclick=\"grefEdGo(' + p.line + ',' + p.ch + ')\"><span class=\"gex-pbm ' + p.sev + '\">' +\n",
 "             (p.sev === 'err' ? '&#9679;' : p.sev === 'warn' ? '&#9650;' : 'i') + '</span><div><div class=\"gex-pt\">' + esc(p.title) +\n",
 "             ' <span class=\"gex-dim\">&middot; line ' + (p.line + 1) + '</span></div><div class=\"gex-pd\">' + esc(p.desc) + '</div>' +\n",
 "             (p.fix && !ED.job.locked ? '<button class=\"gcfg-btn gex-b gex-fix\" onclick=\"event.stopPropagation();grefEdFix(' + i + ')\">' + esc(p.fix.label) + '</button>' : '') +\n",
 "             '</div></div>';\n",
 "      });\n",
 "      if (ED.probs.length > 300) h += '<div class=\"gex-hint\">and ' + (ED.probs.length - 300) + ' more.</div>';\n",
 "      return h;\n",
 "    }\n",
 "    window.grefEdFix = function (i) {\n",
 "      var p = ED.probs[i];\n",
 "      if (!p || !p.fix || !ED.cm) return;\n",
 "      ED.cm.replaceRange(p.fix.text, { line: p.line, ch: p.fix.from }, { line: p.line, ch: p.fix.to }, '+gexfix');\n",
 "      edToast('Line ' + (p.line + 1) + ': ' + p.fix.label.charAt(0).toLowerCase() + p.fix.label.slice(1));\n",
 "      edSchedule(true);\n",
 "    };\n",
 "    window.grefEdGo = function (line, ch) { edGoLine(line, ch); };\n",
 "\n",
 "    function edHunkHtml(x, i, revert) {\n",
 "      var what = x.del.length && x.add.length ? 'changed' : x.add.length ? 'added' : 'removed';\n",
 "      var n = Math.max(x.add.length, 1);\n",
 "      var h = '<div class=\"gex-hunk\"><div class=\"gex-hunk-h\"><a href=\"#\" onclick=\"grefEdGo(' + x.b0 + ',0);return false\">Line ' + (x.b0 + 1) +\n",
 "              (x.add.length > 1 ? '\\u2013' + (x.b0 + n) : '') + '</a> &middot; ' + what +\n",
 "              (revert ? '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdRevert(' + i + ')\">Revert</button>' : '') + '</div>';\n",
 "      x.del.slice(0, 40).forEach(function (l) { h += '<div class=\"gex-dl minus\"><span>\\u2212</span>' + esc(l) + '</div>'; });\n",
 "      if (x.del.length > 40) h += '<div class=\"gex-dl\">\\u2026 ' + (x.del.length - 40) + ' more removed</div>';\n",
 "      x.add.slice(0, 40).forEach(function (l) { h += '<div class=\"gex-dl plus\"><span>+</span>' + esc(l) + '</div>'; });\n",
 "      if (x.add.length > 40) h += '<div class=\"gex-dl\">\\u2026 ' + (x.add.length - 40) + ' more added</div>';\n",
 "      return h + '</div>';\n",
 "    }\n",
 "    function edChgHtml() {\n",
 "      if (!ED.hunks.length) return '<div class=\"gref-empty\">No changes since the file was opened or saved.</div>';\n",
 "      var h = '<div class=\"gex-hint\">Compared with ' + esc(ED.file.name) + ' as saved on ncSender. Revert undoes one change.</div>';\n",
 "      ED.hunks.slice(0, 200).forEach(function (x, i) { h += edHunkHtml(x, i, !ED.job.locked); });\n",
 "      if (ED.hunks.length > 200) h += '<div class=\"gex-hint\">and ' + (ED.hunks.length - 200) + ' more changes.</div>';\n",
 "      return h;\n",
 "    }\n",
 "    window.grefEdRevert = function (i) {\n",
 "      var x = ED.hunks[i], cm = ED.cm;\n",
 "      if (!x || !cm) return;\n",
 "      var text = x.del.join('\\n');\n",
 "      if (x.add.length) {\n",
 "        var endLine = x.b0 + x.add.length - 1;\n",
 "        cm.replaceRange(text, { line: x.b0, ch: 0 }, { line: endLine, ch: cm.getLine(endLine).length }, '+gexrevert');\n",
 "      } else if (x.b0 >= cm.lineCount()) {\n",
 "        cm.replaceRange('\\n' + text, { line: cm.lineCount() - 1, ch: cm.getLine(cm.lineCount() - 1).length }, null, '+gexrevert');\n",
 "      } else {\n",
 "        cm.replaceRange(text + '\\n', { line: x.b0, ch: 0 }, null, '+gexrevert');\n",
 "      }\n",
 "      edSchedule(true);\n",
 "      edToast('Reverted the change at line ' + (x.b0 + 1));\n",
 "    };\n",
 "\n",
 "    /* ---------------- editing commands ---------------- */\n",
 "    function edGoLine(line, ch) {\n",
 "      var cm = ED.cm;\n",
 "      if (!cm) return;\n",
 "      line = Math.max(0, Math.min(cm.lineCount() - 1, line));\n",
 "      cm.setCursor({ line: line, ch: ch || 0 });\n",
 "      cm.scrollIntoView({ line: line, ch: ch || 0 }, Math.round(cm.getScrollInfo().clientHeight / 2.5));\n",
 "      cm.focus();\n",
 "    }\n",
 "    function edSelLines() {\n",
 "      var a = ED.cm.getCursor('from'), b = ED.cm.getCursor('to');\n",
 "      var to = b.line;\n",
 "      if (to > a.line && b.ch === 0) to--;\n",
 "      return [a.line, to];\n",
 "    }\n",
 "    function edToggleComment() {\n",
 "      var cm = ED.cm;\n",
 "      if (!cm || cm.getOption('readOnly')) return;\n",
 "      var r = edSelLines(), a = r[0], b = r[1], lines = [], i, all = true;\n",
 "      for (i = a; i <= b; i++) { lines.push(cm.getLine(i)); if (lines[lines.length - 1].trim() && !/^\\s*\\(.*\\)\\s*$/.test(lines[lines.length - 1])) all = false; }\n",
 "      var out = lines.map(function (l) {\n",
 "        if (!l.trim()) return l;\n",
 "        if (all) return l.replace(/^(\\s*)\\((.*)\\)\\s*$/, '$1$2');\n",
 "        return '(' + l.replace(/[()]/g, '') + ')';\n",
 "      });\n",
 "      cm.replaceRange(out.join('\\n'), { line: a, ch: 0 }, { line: b, ch: cm.getLine(b).length }, '+gexcomment');\n",
 "      cm.setSelection({ line: a, ch: 0 }, { line: b, ch: cm.getLine(b).length });\n",
 "    }\n",
 "    function edDupLine() {\n",
 "      var cm = ED.cm;\n",
 "      if (!cm || cm.getOption('readOnly')) return;\n",
 "      var r = edSelLines(), text = cm.getRange({ line: r[0], ch: 0 }, { line: r[1], ch: cm.getLine(r[1]).length });\n",
 "      cm.replaceRange('\\n' + text, { line: r[1], ch: cm.getLine(r[1]).length }, null, '+gexdup');\n",
 "    }\n",
 "    function edMoveLines(d) {\n",
 "      var cm = ED.cm;\n",
 "      if (!cm || cm.getOption('readOnly')) return;\n",
 "      var r = edSelLines(), a = r[0], b = r[1];\n",
 "      if (a + d < 0 || b + d >= cm.lineCount()) return;\n",
 "      cm.operation(function () {\n",
 "        var block = cm.getRange({ line: a, ch: 0 }, { line: b, ch: cm.getLine(b).length });\n",
 "        if (d < 0) {\n",
 "          var above = cm.getLine(a - 1);\n",
 "          cm.replaceRange(block + '\\n' + above, { line: a - 1, ch: 0 }, { line: b, ch: cm.getLine(b).length }, '+gexmove');\n",
 "          cm.setSelection({ line: a - 1, ch: 0 }, { line: b - 1, ch: cm.getLine(b - 1).length });\n",
 "        } else {\n",
 "          var below = cm.getLine(b + 1);\n",
 "          cm.replaceRange(below + '\\n' + block, { line: a, ch: 0 }, { line: b + 1, ch: below.length }, '+gexmove');\n",
 "          cm.setSelection({ line: a + 1, ch: 0 }, { line: b + 1, ch: cm.getLine(b + 1).length });\n",
 "        }\n",
 "      });\n",
 "    }\n",
 "    window.grefEdDo = function (what) {\n",
 "      var cm = ED.cm;\n",
 "      if (!cm) return;\n",
 "      if (what === 'undo') cm.undo();\n",
 "      else if (what === 'redo') cm.redo();\n",
 "      else if (what === 'comment') edToggleComment();\n",
 "      cm.focus();\n",
 "    };\n",
 "\n",
 "    // typing suggestions for G and M codes, from the Reference database\n",
 "    var ED_CODES = null;\n",
 "    function edCodes() {\n",
 "      if (ED_CODES) return ED_CODES;\n",
 "      ED_CODES = [];\n",
 "      var seen = {};\n",
 "      DATA.gcodes.forEach(function (e) {\n",
 "        [e.code].concat(e.aliases || []).forEach(function (c) {\n",
 "          if (!/^[GM]\\d+(\\.\\d+)?$/.test(c) || seen[c] || /^[GM]0\\d/.test(c)) return;\n",
 "          seen[c] = true;\n",
 "          ED_CODES.push({ code: c, name: e.name, n: parseFloat(c.slice(1)), L: c.charAt(0) });\n",
 "        });\n",
 "      });\n",
 "      ED_CODES.sort(function (a, b) { return a.L === b.L ? a.n - b.n : (a.L < b.L ? -1 : 1); });\n",
 "      return ED_CODES;\n",
 "    }\n",
 "    function edHint(cm, forced) {\n",
 "      if (cm.getOption('readOnly') || !ED.CM.showHint) return;\n",
 "      cm.showHint({\n",
 "        completeSingle: false, closeCharacters: /[\\s()\\[\\];]/, container: null,\n",
 "        hint: function (cm) {\n",
 "          var c = cm.getCursor(), before = cm.getLine(c.line).slice(0, c.ch);\n",
 "          if (before.indexOf('(') >= 0 && before.lastIndexOf('(') > before.lastIndexOf(')')) return null;\n",
 "          var m = /(^|[^A-Za-z0-9.#])([GgMm])(\\d*\\.?\\d*)$/.exec(before);\n",
 "          if (!m) return null;\n",
 "          var pre = (m[2] + m[3]).toUpperCase();\n",
 "          var list = edCodes().filter(function (x) { return x.code.indexOf(pre) === 0 && (forced || x.code !== pre); });\n",
 "          if (!list.length) return null;\n",
 "          return {\n",
 "            from: { line: c.line, ch: c.ch - pre.length }, to: c,\n",
 "            list: list.slice(0, 60).map(function (x) {\n",
 "              return { text: x.code + ' ', render: function (el) { el.innerHTML = '<b>' + esc(x.code) + '</b><span>' + esc(x.name) + '</span>'; } };\n",
 "            })\n",
 "          };\n",
 "        }\n",
 "      });\n",
 "      var w = cm.state.completionActive && cm.state.completionActive.widget;\n",
 "      if (w && w.hints) w.hints.className += ' gex-hints';\n",
 "    }\n",
 "\n",
 "    /* ---------------- touch keys ---------------- */\n",
 "    function edKeysRow() {\n",
 "      var el = document.getElementById('gex-keys');\n",
 "      if (!el) return;\n",
 "      // two full rows of 13, then Delete, a wide Space bar and New line\n",
 "      var keys = ['G', 'M', 'T', 'S', 'F', 'X', 'Y', 'Z', 'I', 'J', 'R', 'P', '(', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '-', ')'];\n",
 "      el.innerHTML = keys.map(function (k) { return '<button class=\"gcfg-btn gex-key\" data-k=\"' + k + '\">' + k + '</button>'; }).join('') +\n",
 "        '<button class=\"gcfg-btn gex-key wide\" data-k=\"BS\">&#9003; Delete</button>' +\n",
 "        '<button class=\"gcfg-btn gex-key space\" data-k=\" \">Space</button>' +\n",
 "        '<button class=\"gcfg-btn gex-key wide\" data-k=\"NL\">&#9166; New line</button>';\n",
 "      el.style.display = ED.keys ? '' : 'none';\n",
 "      var kb = document.getElementById('gex-keysbtn');\n",
 "      if (kb) kb.classList.toggle('on', ED.keys);\n",
 "      el.onpointerdown = function (e) { e.preventDefault(); };\n",
 "      el.onmousedown = function (e) { e.preventDefault(); };\n",
 "      el.onclick = function (e) {\n",
 "        var b = e.target.closest ? e.target.closest('[data-k]') : null;\n",
 "        var cm = ED.cm;\n",
 "        if (!b || !cm || cm.getOption('readOnly')) return;\n",
 "        var k = b.getAttribute('data-k');\n",
 "        if (k === 'BS') cm.execCommand('delCharBefore');\n",
 "        else if (k === 'NL') cm.replaceSelection('\\n');\n",
 "        else { cm.replaceSelection(k); if (/[GgMm0-9.]/.test(k)) edHint(cm, false); }\n",
 "        cm.focus();\n",
 "      };\n",
 "    }\n",
 "    window.grefEdKeys = function () { ED.keys = !ED.keys; edKeysRow(); if (ED.cm) ED.cm.refresh(); };\n",
 "\n",
 "    /* ---------------- find and replace ---------------- */\n",
 "    function edFindRe(flags) {\n",
 "      var f = ED.find;\n",
 "      if (!f.q) return null;\n",
 "      var src = f.re ? f.q : f.q.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');\n",
 "      if (f.word) src = '(?<![A-Za-z0-9.])(?:' + src + ')(?![0-9.])';\n",
 "      try { return new RegExp(src, (flags || 'g') + (f.cs ? '' : 'i')); } catch (e) { return null; }\n",
 "    }\n",
 "    function edFindRow() {\n",
 "      var el = document.getElementById('gex-find');\n",
 "      if (!el) return;\n",
 "      var f = ED.find;\n",
 "      el.style.display = f.open ? '' : 'none';\n",
 "      var fb = document.getElementById('gex-findbtn');\n",
 "      if (fb) fb.classList.toggle('on', f.open);\n",
 "      if (!f.open) return;\n",
 "      if (!document.getElementById('gex-fq')) {\n",
 "        var tog = function (k, label, title) { return '<button class=\"gcfg-btn gex-b gex-tog' + (f[k] ? ' on' : '') + '\" data-tog=\"' + k + '\" title=\"' + title + '\">' + label + '</button>'; };\n",
 "        el.innerHTML = '<div class=\"gex-frow\"><input id=\"gex-fq\" class=\"gex-in\" placeholder=\"Find (e.g. F60, or Z-0.0625)\" spellcheck=\"false\" autocomplete=\"off\">' +\n",
 "          tog('cs', 'Aa', 'Match case') + tog('word', 'Whole word', 'Whole word only: F6 won\\u2019t match F60') + tog('re', '.*', 'Pattern (regular expression)') +\n",
 "          tog('sel', 'In selection', 'Only inside the lines selected when this was switched on') +\n",
 "          '<span id=\"gex-fc\" class=\"gex-fc\"></span>' +\n",
 "          '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdFindStep(-1)\" title=\"Previous (Shift+Enter)\" aria-label=\"Previous match\">&#9650;</button>' +\n",
 "          '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdFindStep(1)\" title=\"Next (Enter)\" aria-label=\"Next match\">&#9660;</button>' +\n",
 "          '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdFindClose()\" title=\"Close (Escape)\" aria-label=\"Close find\">&#10005;</button></div>' +\n",
 "          '<div class=\"gex-frow\"><input id=\"gex-fr\" class=\"gex-in\" placeholder=\"Replace with\" spellcheck=\"false\" autocomplete=\"off\">' +\n",
 "          '<button class=\"gcfg-btn gex-b\" id=\"gex-rep1\" onclick=\"grefEdReplace(false)\">Replace</button>' +\n",
 "          '<button class=\"gcfg-btn gex-b\" id=\"gex-repall\" onclick=\"grefEdReplace(true)\">Replace all</button>' +\n",
 "          '<span class=\"gex-dim\" style=\"font-size:0.72rem\">Enter: next &middot; Shift+Enter: previous &middot; Ctrl+Enter: replace all</span></div>';\n",
 "        var fq = document.getElementById('gex-fq'), fr = document.getElementById('gex-fr');\n",
 "        fq.value = f.q; fr.value = f.repl;\n",
 "        fq.oninput = function () { f.q = fq.value; edFindUpdate(); edFindStep(0); };\n",
 "        fr.oninput = function () { f.repl = fr.value; };\n",
 "        var keys = function (e) {\n",
 "          if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); edFindClose(); return; }\n",
 "          if (e.key === 'Enter') {\n",
 "            e.preventDefault();\n",
 "            if (e.target === fr) { if (e.ctrlKey || e.metaKey) window.grefEdReplace(true); else window.grefEdReplace(false); }\n",
 "            else edFindStep(e.shiftKey ? -1 : 1);\n",
 "          }\n",
 "          if ((e.ctrlKey || e.metaKey) && /^[sS]$/.test(e.key)) { e.preventDefault(); edSave(); }\n",
 "        };\n",
 "        fq.onkeydown = keys; fr.onkeydown = keys;\n",
 "        el.onclick = function (e) {\n",
 "          var t = e.target.closest ? e.target.closest('[data-tog]') : null;\n",
 "          if (!t) return;\n",
 "          var k = t.getAttribute('data-tog');\n",
 "          f[k] = !f[k];\n",
 "          if (k === 'sel') f.range = f.sel && ED.cm ? edSelLines() : null;\n",
 "          t.classList.toggle('on', f[k]);\n",
 "          edFindUpdate();\n",
 "        };\n",
 "      }\n",
 "      var lock = ED.job.locked;\n",
 "      ['gex-rep1', 'gex-repall'].forEach(function (id) { var b = document.getElementById(id); if (b) b.disabled = lock; });\n",
 "      edFindUpdate();\n",
 "    }\n",
 "    function edFindOpen(replace) {\n",
 "      var f = ED.find, cm = ED.cm;\n",
 "      f.open = true;\n",
 "      if (cm) {\n",
 "        var s = cm.getSelection();\n",
 "        if (s && s.indexOf('\\n') < 0) f.q = s;\n",
 "      }\n",
 "      var fq = document.getElementById('gex-fq');\n",
 "      if (fq) fq.value = f.q;\n",
 "      edFindRow();\n",
 "      var target = document.getElementById(replace ? 'gex-fr' : 'gex-fq');\n",
 "      if (target) { target.focus(); target.select(); }\n",
 "    }\n",
 "    function edFindClose() {\n",
 "      ED.find.open = false;\n",
 "      if (ED.cm && ED.find.overlay) { ED.cm.removeOverlay(ED.find.overlay); ED.find.overlay = null; }\n",
 "      edFindRow();\n",
 "      if (ED.cm) ED.cm.focus();\n",
 "    }\n",
 "    window.grefEdFind = function () { if (ED.find.open) edFindClose(); else edFindOpen(false); };\n",
 "    window.grefEdFindClose = edFindClose;\n",
 "    window.grefEdFindStep = function (d) { edFindStep(d); };\n",
 "\n",
 "    function edInScope(line) { var f = ED.find; return !f.sel || !f.range || (line >= f.range[0] && line <= f.range[1]); }\n",
 "    function edFindUpdate() {\n",
 "      var cm = ED.cm, f = ED.find;\n",
 "      if (!cm) return;\n",
 "      if (f.overlay) { cm.removeOverlay(f.overlay); f.overlay = null; }\n",
 "      var re = edFindRe('g'), fc = document.getElementById('gex-fc');\n",
 "      f.count = 0;\n",
 "      if (re) {\n",
 "        var lines = edLines();\n",
 "        for (var i = 0; i < lines.length; i++) {\n",
 "          if (!edInScope(i)) continue;\n",
 "          re.lastIndex = 0;\n",
 "          var m;\n",
 "          while ((m = re.exec(lines[i])) !== null) { if (!m[0].length) { re.lastIndex++; continue; } f.count++; }\n",
 "        }\n",
 "        var ore = edFindRe('g');\n",
 "        f.overlay = { token: function (stream) {\n",
 "          if (!edInScope(stream.lineOracle ? stream.lineOracle.line : -1) && f.sel) { stream.skipToEnd(); return null; }\n",
 "          ore.lastIndex = stream.pos;\n",
 "          var mm = ore.exec(stream.string);\n",
 "          if (mm && mm.index === stream.pos && mm[0].length) { stream.pos += mm[0].length; return 'gex-hit'; }\n",
 "          if (mm && mm.index > stream.pos) { stream.pos = mm.index; return null; }\n",
 "          stream.skipToEnd(); return null;\n",
 "        } };\n",
 "        cm.addOverlay(f.overlay);\n",
 "      }\n",
 "      if (fc) fc.textContent = !f.q ? '' : !re ? 'pattern not valid' : f.count ? f.count + ' found' : 'not found';\n",
 "    }\n",
 "    // next / previous match from the cursor; 0 = from the start of the selection\n",
 "    function edFindStep(d) {\n",
 "      var cm = ED.cm, re = edFindRe('g');\n",
 "      if (!cm || !re) return;\n",
 "      var lines = edLines(), n = lines.length;\n",
 "      var start = d < 0 ? cm.getCursor('from') : d > 0 ? cm.getCursor('to') : cm.getCursor('from');\n",
 "      var found = null, i, k, m;\n",
 "      for (k = 0; k <= n && !found; k++) {\n",
 "        i = d < 0 ? (start.line - k + n) % n : (start.line + k) % n;\n",
 "        if (!edInScope(i)) continue;\n",
 "        var hits = [];\n",
 "        re.lastIndex = 0;\n",
 "        while ((m = re.exec(lines[i])) !== null) { if (!m[0].length) { re.lastIndex++; continue; } hits.push([m.index, m.index + m[0].length]); }\n",
 "        if (!hits.length) continue;\n",
 "        if (d < 0) {\n",
 "          for (var q = hits.length - 1; q >= 0; q--) if (k > 0 || hits[q][1] <= start.ch && !(hits[q][0] === start.ch)) { found = [i, hits[q]]; break; }\n",
 "          if (!found && k === n) found = [i, hits[hits.length - 1]];\n",
 "        } else {\n",
 "          for (var p = 0; p < hits.length; p++) if (k > 0 || hits[p][0] >= start.ch) { found = [i, hits[p]]; break; }\n",
 "          if (!found && k === n) found = [i, hits[0]];\n",
 "        }\n",
 "      }\n",
 "      var fc = document.getElementById('gex-fc');\n",
 "      if (!found) { if (fc && ED.find.q) fc.textContent = 'not found'; return; }\n",
 "      cm.setSelection({ line: found[0], ch: found[1][0] }, { line: found[0], ch: found[1][1] });\n",
 "      cm.scrollIntoView({ from: { line: found[0], ch: found[1][0] }, to: { line: found[0], ch: found[1][1] } }, Math.round(cm.getScrollInfo().clientHeight / 3));\n",
 "      if (fc && ED.find.count) {\n",
 "        var idx = 0;\n",
 "        for (var j = 0; j < found[0]; j++) if (edInScope(j)) { re.lastIndex = 0; while ((m = re.exec(lines[j])) !== null) { if (!m[0].length) { re.lastIndex++; continue; } idx++; } }\n",
 "        re.lastIndex = 0;\n",
 "        while ((m = re.exec(lines[found[0]])) !== null && m.index < found[1][0]) { if (!m[0].length) { re.lastIndex++; continue; } idx++; }\n",
 "        fc.textContent = (idx + 1) + ' of ' + ED.find.count;\n",
 "      }\n",
 "    }\n",
 "    function edReplText(match) {\n",
 "      var f = ED.find, one = edFindRe('');\n",
 "      if (!f.re) return f.repl;\n",
 "      return match.replace(one, f.repl);\n",
 "    }\n",
 "    window.grefEdReplace = function (all) {\n",
 "      var cm = ED.cm, f = ED.find, re = edFindRe('g');\n",
 "      if (!cm || !re || cm.getOption('readOnly')) return;\n",
 "      f.repl = (document.getElementById('gex-fr') || {}).value || '';\n",
 "      if (!all) {\n",
 "        var sel = cm.getSelection(), one = edFindRe('');\n",
 "        var whole = one && new RegExp('^(?:' + one.source + ')$', one.flags);\n",
 "        if (sel && whole && whole.test(sel)) cm.replaceSelection(edReplText(sel), 'end', '+gexreplace');\n",
 "        edFindUpdate();\n",
 "        edFindStep(1);\n",
 "        return;\n",
 "      }\n",
 "      var lines = edLines(), first = -1, last = -1, count = 0, out = [];\n",
 "      for (var i = 0; i < lines.length; i++) {\n",
 "        var nl = lines[i];\n",
 "        if (edInScope(i)) {\n",
 "          re.lastIndex = 0;\n",
 "          nl = lines[i].replace(re, function (mm) { if (!mm.length) return mm; count++; return edReplText(mm); });\n",
 "        }\n",
 "        if (nl !== lines[i]) { if (first < 0) first = i; last = i; }\n",
 "        out.push(nl);\n",
 "      }\n",
 "      if (!count) { edToast('Nothing to replace'); return; }\n",
 "      // one change, so a single Undo takes the whole replace back\n",
 "      cm.replaceRange(out.slice(first, last + 1).join('\\n'), { line: first, ch: 0 }, { line: last, ch: lines[last].length }, '+gexreplace');\n",
 "      edFindUpdate();\n",
 "      edToast('Replaced ' + count + ' on ' + (function () { var n = 0; for (var k = first; k <= last; k++) if (out[k] !== lines[k]) n++; return n; })() + ' lines. Undo takes them all back.');\n",
 "    };\n",
 "\n",
 "    /* ---------------- Save, Save as, Commit to job ---------------- */\n",
 "    function edModal(html, onKey) {\n",
 "      var el = document.getElementById('gex-modal');\n",
 "      if (!el) return;\n",
 "      el.innerHTML = '<div class=\"gex-dlg\" role=\"dialog\" aria-modal=\"true\">' + html + '</div>';\n",
 "      el.style.display = 'flex';\n",
 "      el.onclick = function (e) { if (e.target === el) edModalClose(); };\n",
 "      el.onkeydown = function (e) { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); edModalClose(); } else if (onKey) onKey(e); };\n",
 "      var f = el.querySelector('.gex-dlg .primary') || el.querySelector('.gex-dlg button');\n",
 "      if (f) try { f.focus({ preventScroll: true }); } catch (e) {}\n",
 "    }\n",
 "    function edModalClose() {\n",
 "      var el = document.getElementById('gex-modal');\n",
 "      if (el) { el.style.display = 'none'; el.innerHTML = ''; }\n",
 "      if (ED.cm) ED.cm.focus();\n",
 "    }\n",
 "    window.grefEdModalClose = edModalClose;\n",
 "    function edModalOpen() { var el = document.getElementById('gex-modal'); return !!el && el.style.display !== 'none'; }\n",
 "    function edToast(msg, bad) {\n",
 "      var t = document.getElementById('gex-toast');\n",
 "      if (!t) return;\n",
 "      t.textContent = msg;\n",
 "      t.className = 'gex-toast' + (bad ? ' bad' : '');\n",
 "      t.style.display = '';\n",
 "      clearTimeout(ED.toastT);\n",
 "      ED.toastT = setTimeout(function () { t.style.display = 'none'; }, bad ? 7000 : 3500);\n",
 "    }\n",
 "    function edProbSummary() {\n",
 "      var e = 0, w = 0;\n",
 "      ED.probs.forEach(function (p) { if (p.sev === 'err') e++; else if (p.sev === 'warn') w++; });\n",
 "      if (!e && !w) return '';\n",
 "      var list = ED.probs.filter(function (p) { return p.sev !== 'info'; }).slice(0, 4)\n",
 "        .map(function (p) { return esc(p.title) + ' (line ' + (p.line + 1) + ')'; }).join(' &middot; ');\n",
 "      return '<div class=\"gex-warnbox\">&#9650; ' + (e ? e + ' error' + (e > 1 ? 's' : '') : '') + (e && w ? ' and ' : '') +\n",
 "             (w ? w + ' warning' + (w > 1 ? 's' : '') : '') + ' still in the code: ' + list + '</div>';\n",
 "    }\n",
 "    function edText() { return ED.cm.getValue('\\n'); }\n",
 "    function edOut(text) { return ED.file.eol === '\\r\\n' ? text.replace(/\\n/g, '\\r\\n') : text; }\n",
 "\n",
 "    function edSave() {\n",
 "      if (!ED.cm || ED.job.locked) return;\n",
 "      if (ED.src === 'paste' || !ED.file.path) { edSaveAs(); return; }\n",
 "      edAnalyze();\n",
 "      if (!edDirty()) { edToast('Nothing to save: no changes since the file was opened'); return; }\n",
 "      var shown = ED.hunks.slice(0, 30).map(function (x) { return edHunkHtml(x, 0, false); }).join('') +\n",
 "                  (ED.hunks.length > 30 ? '<div class=\"gex-hint\">and ' + (ED.hunks.length - 30) + ' more changes.</div>' : '');\n",
 "      edModal('<h3>Save over ' + esc(ED.file.name) + '?</h3>' +\n",
 "        '<p class=\"gex-sub\">This replaces the file in ncSender\\u2019s file list and loads it again as the job. The old version is kept in History. What changed:</p>' +\n",
 "        '<div class=\"gex-mb\">' + edProbSummary() + shown + '</div>' +\n",
 "        '<div class=\"gex-mf\"><button class=\"gcfg-btn gex-b\" onclick=\"grefEdModalClose()\">Cancel</button>' +\n",
 "        '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdSaveAs()\">Save as a new file&hellip;</button>' +\n",
 "        '<button class=\"gcfg-btn gex-b primary\" id=\"gex-dosave\" onclick=\"grefEdDoSave(false)\">Save</button></div>');\n",
 "    }\n",
 "    window.grefEdSave = function () { edSave(); };\n",
 "    window.grefEdDoSave = function (overwrite) {\n",
 "      var path = ED.file.path, text = edText(), btn = document.getElementById('gex-dosave');\n",
 "      if (btn) { btn.disabled = true; btn.textContent = 'Saving\\u2026'; }\n",
 "      ED.busy = true;\n",
 "      // the file may have changed on ncSender since it was opened here\n",
 "      fetch(apiBase() + '/api/gcode-files/file?path=' + encodeURIComponent(path)).then(edJson).then(function (j) {\n",
 "        var now = String(j.content !== undefined ? j.content : j.Content || '').replace(/\\r\\n?/g, '\\n');\n",
 "        if (!overwrite && now !== ED.file.saved) {\n",
 "          edModal('<h3>' + esc(ED.file.name) + ' changed on ncSender</h3>' +\n",
 "            '<p class=\"gex-sub\">Someone saved or uploaded a different version since you opened it here. Saving now replaces that version with yours (it is kept in History).</p>' +\n",
 "            '<div class=\"gex-mf\"><button class=\"gcfg-btn gex-b\" onclick=\"grefEdModalClose()\">Cancel</button>' +\n",
 "            '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdSaveAs()\">Save mine as a new file&hellip;</button>' +\n",
 "            '<button class=\"gcfg-btn gex-b primary\" id=\"gex-dosave\" onclick=\"grefEdDoSave(true)\">Save over it</button></div>');\n",
 "          throw null;\n",
 "        }\n",
 "        return edHistKeep(path, edOut(now)).catch(function () { return null; });\n",
 "      }).then(function () {\n",
 "        return edPost('/api/gcode-files/file/save', { path: path, content: edOut(text) });\n",
 "      }).then(function () {\n",
 "        return edPost('/api/gcode-files/load', { path: path });\n",
 "      }).then(function () {\n",
 "        ED.file.saved = text;\n",
 "        ED.file.jobText = text;\n",
 "        edAfterJobChange();\n",
 "        edModalClose();\n",
 "        edToast('Saved ' + ED.file.name + ' and loaded it in ncSender');\n",
 "        ED.busy = false;\n",
 "      }).catch(function (err) {\n",
 "        ED.busy = false;\n",
 "        if (err === null) return;\n",
 "        edModal('<h3>Couldn\\u2019t save</h3><p class=\"gex-sub\">' + esc(String(err && err.message || err)) + '. Your edits are still here.</p>' +\n",
 "          '<div class=\"gex-mf\"><button class=\"gcfg-btn gex-b primary\" onclick=\"grefEdModalClose()\">OK</button></div>');\n",
 "      });\n",
 "    };\n",
 "\n",
 "    var ED_TREE = null;\n",
 "    function edSaveAs() {\n",
 "      if (!ED.cm || ED.job.locked) return;\n",
 "      var cur = ED.src === 'file' && ED.file.path ? ED.file.path : '';\n",
 "      var dir = cur.indexOf('/') > 0 ? cur.slice(0, cur.lastIndexOf('/')) : '';\n",
 "      var base = ED.src === 'paste' ? 'scratch.nc' : (ED.file.name || 'job.nc');\n",
 "      var dot = base.lastIndexOf('.');\n",
 "      var suggest = ED.src === 'paste' ? base : (dot > 0 ? base.slice(0, dot) + '-edited' + base.slice(dot) : base + '-edited');\n",
 "      ED_TREE = { folders: [''], files: {}, dir: dir };\n",
 "      edModal('<h3>Save as</h3><p class=\"gex-sub\">Pick a folder in ncSender\\u2019s file list and a name. The new file is loaded as the job.</p>' +\n",
 "        '<div class=\"gex-mb\"><div class=\"gex-tree\" id=\"gex-tree\"><div class=\"gex-hint\">Reading ncSender\\u2019s folders&hellip;</div></div>' +\n",
 "        '<label class=\"gex-field\">File name<input class=\"gex-in\" id=\"gex-saname\" spellcheck=\"false\" autocomplete=\"off\"></label>' +\n",
 "        '<div id=\"gex-samsg\" class=\"gex-hint\" style=\"min-height:1.2em\"></div></div>' +\n",
 "        '<div class=\"gex-mf\"><button class=\"gcfg-btn gex-b\" onclick=\"grefEdModalClose()\">Cancel</button>' +\n",
 "        '<button class=\"gcfg-btn gex-b primary\" id=\"gex-dosaveas\" onclick=\"grefEdDoSaveAs(false)\">Save</button></div>',\n",
 "        function (e) { if (e.key === 'Enter' && e.target && e.target.id === 'gex-saname') { e.preventDefault(); window.grefEdDoSaveAs(false); } });\n",
 "      var nm = document.getElementById('gex-saname');\n",
 "      nm.value = suggest;\n",
 "      nm.oninput = function () { var m = document.getElementById('gex-samsg'); if (m) m.textContent = ''; var b = document.getElementById('gex-dosaveas'); if (b) b.textContent = 'Save'; };\n",
 "      try { nm.focus(); nm.setSelectionRange(0, suggest.lastIndexOf('.') > 0 ? suggest.lastIndexOf('.') : suggest.length); } catch (e) {}\n",
 "      fetch(apiBase() + '/api/gcode-files').then(edJson).then(function (t) {\n",
 "        var tree = t.tree || t.Tree || [];\n",
 "        (function walk(list, depth) {\n",
 "          list.forEach(function (e) {\n",
 "            var type = e.type || e.Type, p = e.path || e.Path || '';\n",
 "            if (type === 'folder') { ED_TREE.folders.push(p); walk(e.children || e.Children || [], depth + 1); }\n",
 "            else ED_TREE.files[p] = true;\n",
 "          });\n",
 "        })(tree, 0);\n",
 "        if (ED_TREE.folders.indexOf(dir) < 0) ED_TREE.dir = '';\n",
 "        edTreeHtml();\n",
 "      }).catch(function () { edTreeHtml(); });\n",
 "    }\n",
 "    function edTreeHtml() {\n",
 "      var el = document.getElementById('gex-tree');\n",
 "      if (!el) return;\n",
 "      el.innerHTML = ED_TREE.folders.map(function (p) {\n",
 "        var depth = p ? p.split('/').length : 0;\n",
 "        return '<button class=\"gex-fold' + (p === ED_TREE.dir ? ' on' : '') + '\" style=\"padding-left:' + (10 + depth * 18) + 'px !important\" data-dir=\"' + esc(p) + '\">' +\n",
 "               '&#128193; ' + esc(p ? p.split('/').pop() : 'Files (top level)') + '</button>';\n",
 "      }).join('');\n",
 "      el.onclick = function (e) {\n",
 "        var b = e.target.closest ? e.target.closest('[data-dir]') : null;\n",
 "        if (!b) return;\n",
 "        ED_TREE.dir = b.getAttribute('data-dir');\n",
 "        edTreeHtml();\n",
 "        var s = document.getElementById('gex-dosaveas'); if (s) s.textContent = 'Save';\n",
 "      };\n",
 "    }\n",
 "    window.grefEdSaveAs = function () { edSaveAs(); };\n",
 "    window.grefEdDoSaveAs = function (overwrite) {\n",
 "      var nm = document.getElementById('gex-saname'), msg = document.getElementById('gex-samsg');\n",
 "      var name = (nm && nm.value || '').trim();\n",
 "      if (!name || /[\\/\\\\]/.test(name) || name.indexOf('..') >= 0 || name.charAt(0) === '.') {\n",
 "        if (msg) msg.textContent = 'Use a plain file name: no slashes, and not starting with a dot.';\n",
 "        return;\n",
 "      }\n",
 "      if (name.indexOf('.') < 0) name += '.nc';\n",
 "      var path = (ED_TREE.dir ? ED_TREE.dir + '/' : '') + name;\n",
 "      var btn = document.getElementById('gex-dosaveas');\n",
 "      if (ED_TREE.files[path] && !overwrite) {\n",
 "        if (msg) msg.innerHTML = '<span style=\"color:#e3b341\">' + esc(name) + ' already exists in this folder. Press <b>Replace it</b> to save over it.</span>';\n",
 "        if (btn) { btn.textContent = 'Replace it'; btn.onclick = function () { window.grefEdDoSaveAs(true); }; }\n",
 "        return;\n",
 "      }\n",
 "      var text = edText(), fromPaste = ED.src === 'paste';\n",
 "      if (btn) { btn.disabled = true; btn.textContent = 'Saving\\u2026'; }\n",
 "      ED.busy = true;\n",
 "      edPost('/api/gcode-files/file/save', { path: path, content: edOut(text) }).then(function () {\n",
 "        return edPost('/api/gcode-files/load', { path: path });\n",
 "      }).then(function () {\n",
 "        // the saved copy is now ncSender's job and what this editor has open\n",
 "        var doc = fromPaste ? new ED.CM.Doc(text, 'gcode-explorer') : ED.docs.file;\n",
 "        ED.docs.file = doc;\n",
 "        ED.file.path = path; ED.file.name = name; ED.file.saved = text; ED.file.note = ''; ED.file.newer = null; ED.file.status = 'ready';\n",
 "        ED.file.jobText = text; ED.hist = null;\n",
 "        if (fromPaste) { state.src = 'file'; ED.src = 'file'; }\n",
 "        edAfterJobChange();\n",
 "        edModalClose();\n",
 "        renderExplain();\n",
 "        edToast('Saved ' + path + ' and loaded it in ncSender');\n",
 "        ED.busy = false;\n",
 "      }).catch(function (err) {\n",
 "        ED.busy = false;\n",
 "        if (btn) { btn.disabled = false; btn.textContent = 'Save'; }\n",
 "        if (msg) msg.innerHTML = '<span style=\"color:#ff6b81\">Couldn\\u2019t save: ' + esc(String(err && err.message || err)) + '</span>';\n",
 "      });\n",
 "    };\n",
 "\n",
 "    function edCommit() {\n",
 "      if (!ED.cm || ED.job.locked) return;\n",
 "      edAnalyze();\n",
 "      var fromFile = ED.src === 'file';\n",
 "      var shown = fromFile ? (ED.hunks.length ? ED.hunks.slice(0, 30).map(function (x) { return edHunkHtml(x, 0, false); }).join('') : '<div class=\"gex-hint\">No changes from the saved file.</div>') : '';\n",
 "      edModal('<h3>Commit to the job</h3>' +\n",
 "        '<p class=\"gex-sub\">' + (fromFile\n",
 "          ? 'ncSender will run this edited copy. The file in ncSender\\u2019s list stays as it was, so you can try a change first and save it later.'\n",
 "          : 'ncSender will run the scratch pad as the job. Nothing is saved to a file.') + '</p>' +\n",
 "        '<div class=\"gex-mb\">' + edProbSummary() + shown + '</div>' +\n",
 "        '<div class=\"gex-mf\"><button class=\"gcfg-btn gex-b\" onclick=\"grefEdModalClose()\">Cancel</button>' +\n",
 "        '<button class=\"gcfg-btn gex-b primary\" id=\"gex-docommit\" onclick=\"grefEdDoCommit()\">Commit to job</button></div>');\n",
 "    }\n",
 "    window.grefEdCommit = function () { edCommit(); };\n",
 "    window.grefEdDoCommit = function () {\n",
 "      var fromFile = ED.src === 'file', btn = document.getElementById('gex-docommit');\n",
 "      if (btn) { btn.disabled = true; btn.textContent = 'Loading\\u2026'; }\n",
 "      ED.busy = true;\n",
 "      var name = fromFile ? (ED.file.name || 'job.nc') : 'scratch.nc';\n",
 "      var body = { content: edOut(edText()), filename: name };\n",
 "      if (fromFile && ED.file.path) body.sourceFile = ED.file.path;\n",
 "      var sent = edText();\n",
 "      edPost('/api/gcode-files/load-temp', body).then(function () {\n",
 "        ED.file.jobText = fromFile ? sent : null;\n",
 "        edAfterJobChange();\n",
 "        edModalClose();\n",
 "        ED.busy = false;\n",
 "        edToast(fromFile ? 'ncSender now runs your edited copy. The file is unchanged.' : 'ncSender now runs the scratch pad as the job.');\n",
 "      }).catch(function (err) {\n",
 "        ED.busy = false;\n",
 "        if (btn) { btn.disabled = false; btn.textContent = 'Commit to job'; }\n",
 "        edToast('Couldn\\u2019t load it in ncSender: ' + String(err && err.message || err), true);\n",
 "      });\n",
 "    };\n",
 "\n",
 "    // ncSender has a new job: the View list reloads it next time\n",
 "    function edAfterJobChange() {\n",
 "      state.gfile = { status: 'idle', name: '', lines: [] };\n",
 "      edJobStatus().catch(function () {});\n",
 "      edSchedule(true);\n",
 "      edDirtyChip();\n",
 "      edNote();\n",
 "    }\n",
 "\n",
 "    window.grefEdReload = function (force) {\n",
 "      if (!force && edDirtyFile()) {\n",
 "        edModal('<h3>Reload ' + esc(ED.file.name) + '?</h3><p class=\"gex-sub\">This opens the file from ncSender again. Your unsaved edits here are dropped.</p>' +\n",
 "          '<div class=\"gex-mf\"><button class=\"gcfg-btn gex-b\" onclick=\"grefEdModalClose()\">Cancel</button>' +\n",
 "          '<button class=\"gcfg-btn gex-b primary\" onclick=\"grefEdModalClose();grefEdReload(true)\">Reload</button></div>');\n",
 "        return;\n",
 "      }\n",
 "      state.gfile = { status: 'idle', name: '', lines: [] };\n",
 "      ED.docs.file = null;\n",
 "      ED.file = { status: 'idle', path: null, name: '', saved: '', eol: '\\n', note: '', newer: null, err: '' };\n",
 "      if (ED.cm && ED.src === 'file') ED.cm.swapDoc(edDoc('paste').copy(false));\n",
 "      edOpenFile(true);\n",
 "      if (typeof loadGcodeFile === 'function') loadGcodeFile();\n",
 "    };\n",
 "\n",
 "    // Escape: close the editor's own pop-ups first, not the ncSender dialog\n",
 "    function edWantsEscape(e) {\n",
 "      if (!ED.on || state.tab !== 'explain') return false;\n",
 "      if (edModalOpen()) return true;\n",
 "      var mn = document.getElementById('gex-menu');\n",
 "      if (mn && mn.style.display !== 'none') { edMenuClose(); if (e) { e.stopPropagation(); e.preventDefault(); } return true; }\n",
 "      if (ED.cm && ED.cm.state.completionActive) return true;\n",
 "      var t = e && e.target;\n",
 "      if (ED.find.open && t && t.closest && (t.closest('#gex-find') || t.closest('.CodeMirror'))) return true;\n",
 "      return false;\n",
 "    }\n",
 "    /* ================= end of G-code Editor ================= */\n",
 "\n",
 "    /* ================= G-code Editor tools (preview, Tools, Insert, Outline, History, Run from line) ================= */\n",
 "    var ED_HIST_DIR = '.gcode-explorer/history/';\n",
 "    var ED_HIST_KEEP = 10;\n",
 "    var ED_FUNC_COMMENT = /^\\(\\s*(MSG|PRINT|DEBUG|LOG|ABORT|DONGLE|PLUGIN)\\b/i;\n",
 "    function edLS(k, v) {\n",
 "      try { if (v === undefined) return window.localStorage ? localStorage.getItem('gex-' + k) : null; localStorage.setItem('gex-' + k, v); } catch (e) { return null; }\n",
 "    }\n",
 "\n",
 "    // plugin settings are stored whole, so read them and change only our part\n",
 "    function pluginSettingsSave(patch) {\n",
 "      var url = apiBase() + '/api/plugins/' + ED_PLUGIN + '/settings';\n",
 "      return fetch(url).then(function (r) { return r && r.ok ? r.json() : {}; }).catch(function () { return {}; })\n",
 "        .then(function (cur) {\n",
 "          var next = {}, k;\n",
 "          for (k in (cur || {})) next[k] = cur[k];\n",
 "          for (k in patch) next[k] = patch[k];\n",
 "          return fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next) });\n",
 "        });\n",
 "    }\n",
 "    function edLoadSettings() {\n",
 "      if (ED.settings) return Promise.resolve(ED.settings);\n",
 "      return Promise.all([\n",
 "        fetch(apiBase() + '/api/plugins/' + ED_PLUGIN + '/settings').then(function (r) { return r && r.ok ? r.json() : {}; }).catch(function () { return {}; }),\n",
 "        fetch(apiBase() + '/api/settings').then(function (r) { return r && r.ok ? r.json() : {}; }).catch(function () { return {}; })\n",
 "      ]).then(function (got) {\n",
 "        var snips = got[0] && got[0].snippets;\n",
 "        if (typeof snips === 'string') { try { snips = JSON.parse(snips); } catch (e) { snips = []; } }\n",
 "        var sz = parseFloat(got[1] && (got[1].safeZHeight !== undefined ? got[1].safeZHeight : got[1].SafeZHeight));\n",
 "        var up = got[1] && (got[1].unitsPreference || got[1].UnitsPreference) || '';\n",
 "        ED.settings = { snippets: Array.isArray(snips) ? snips : [], safeZ: isFinite(sz) ? sz : -5, inchApp: /imperial|inch/i.test(String(up)) };\n",
 "        return ED.settings;\n",
 "      });\n",
 "    }\n",
 "\n",
 "    /* ---------- reading words and modes on a line ---------- */\n",
 "    function edCode(line) { return line.replace(/\\([^)]*\\)?/g, ' ').replace(/;.*$/, ''); }\n",
 "    function edStep(st, line) {\n",
 "      var c = edCode(line).toUpperCase(), re = /G\\s*0*(\\d+(?:\\.\\d+)?)/g, m;\n",
 "      while ((m = re.exec(c)) !== null) {\n",
 "        var g = m[1];\n",
 "        if (g === '20') st.inch = true; else if (g === '21') st.inch = false;\n",
 "        else if (g === '90') st.abs = true; else if (g === '91') st.abs = false;\n",
 "        else if (g === '0' || g === '1' || g === '2' || g === '3') st.motion = +g;\n",
 "        else if (/^38\\.\\d$/.test(g) || g === '80') st.motion = -1;\n",
 "      }\n",
 "      st.g53 = /G\\s*0*53(?!\\.)/.test(c);\n",
 "      st.nonmove = /G\\s*0*(4|10|28|30|92)(?![.\\d])/.test(c) || /G\\s*0*(28|30|92)\\.\\d/.test(c);\n",
 "      return st;\n",
 "    }\n",
 "    // call fn(letter, number text, st) for each word outside comments; it\n",
 "    // returns the word's replacement or null to keep it\n",
 "    function edMapWords(line, st, fn) {\n",
 "      if (/[#\\[]/.test(edCode(line))) return line;\n",
 "      var out = '', i = 0, n = line.length, m;\n",
 "      while (i < n) {\n",
 "        var c = line.charAt(i);\n",
 "        if (c === '(') { var j = line.indexOf(')', i); if (j < 0) j = n - 1; out += line.slice(i, j + 1); i = j + 1; continue; }\n",
 "        if (c === ';') { out += line.slice(i); break; }\n",
 "        if (/[A-Za-z]/.test(c) && (m = /^([A-Za-z])(\\s*)([+-]?(?:\\d+\\.?\\d*|\\.\\d+))/.exec(line.slice(i)))) {\n",
 "          var r = fn(m[1].toUpperCase(), m[3], st);\n",
 "          out += r === null || r === undefined ? m[0] : r;\n",
 "          i += m[0].length; continue;\n",
 "        }\n",
 "        out += c; i++;\n",
 "      }\n",
 "      return out;\n",
 "    }\n",
 "    function edNum(v, dec) {\n",
 "      // round half away from zero on the decimal value (1.5875 -> 1.588), not its float\n",
 "      var a = Number(Math.abs(v).toPrecision(12));\n",
 "      var r = Number(Math.round(Number(a + 'e' + dec)) + 'e-' + dec) * (v < 0 ? -1 : 1);\n",
 "      var s = r.toFixed(dec);\n",
 "      if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\\.$/, '');\n",
 "      return s === '-0' ? '0' : s;\n",
 "    }\n",
 "    function edDecOf(t) { var k = t.indexOf('.'); return k < 0 ? 0 : t.length - k - 1; }\n",
 "\n",
 "    /* ---------- Tools ---------- */\n",
 "    var ED_TOOLS = {\n",
 "      feed: { label: 'Scale feed rates', hint: 'F \\u00d7 %', fields: [['pct', 'Feed rates to', '%', 80]],\n",
 "        map: function (o) { return function (L, t) { if (L !== 'F') return null; var v = parseFloat(t) * o.pct / 100; return 'F' + edNum(v, Math.max(edDecOf(t), v < 10 ? 2 : 1)); }; },\n",
 "        ok: function (o) { return o.pct > 0 && o.pct !== 100; } },\n",
 "      spindle: { label: 'Set spindle speed', hint: 'S', fields: [['rpm', 'Every spindle speed (S) above 0 becomes', 'rpm', 18000]],\n",
 "        map: function (o) { return function (L, t) { return L === 'S' && parseFloat(t) > 0 ? 'S' + edNum(o.rpm, 0) : null; }; },\n",
 "        ok: function (o) { return o.rpm > 0; } },\n",
 "      zshift: { label: 'Shift cut depths', hint: 'Z \\u00b1', fields: [['dz', 'Move every cutting depth below zero by', 'units', -0.1]],\n",
 "        note: 'Negative goes deeper, positive shallower. Only cutting moves (G1, G2, G3) below Z0 in absolute mode change; rapids and the safe heights above the work don\\u2019t.',\n",
 "        map: function (o) { return function (L, t, st) {\n",
 "          if (L !== 'Z' || !st.abs || st.g53 || st.nonmove || !(st.motion >= 1 && st.motion <= 3)) return null;\n",
 "          var v = parseFloat(t); if (!(v < 0)) return null;\n",
 "          var d = o.dz * (o.inch === st.inch ? 1 : (st.inch ? 1 / 25.4 : 25.4));\n",
 "          return 'Z' + edNum(v + d, Math.max(edDecOf(t), st.inch ? 4 : 3)); }; },\n",
 "        ok: function (o) { return o.dz !== 0; } },\n",
 "      round: { label: 'Round decimals', hint: 'X1.25000 \\u2192 X1.25', fields: [['dec', 'Keep at most', 'decimals', 3]],\n",
 "        map: function (o) { return function (L, t) { return /[XYZIJKRABC]/.test(L) && edDecOf(t) > o.dec ? L + edNum(parseFloat(t), o.dec) : null; }; },\n",
 "        ok: function (o) { return o.dec >= 0 && o.dec <= 6; } },\n",
 "      units: { label: 'Convert inches to mm', hint: 'G20 \\u2192 G21', fields: [],\n",
 "        note: 'Every distance and feed on lines in inches (after G20) is multiplied by 25.4, and G20 becomes G21. Lines already in mm stay as they are.',\n",
 "        map: function () { return function (L, t, st) {\n",
 "          if (L === 'G' && /^0*20$/.test(t)) return 'G21';\n",
 "          if (!st.inch) return null;\n",
 "          if (/[XYZIJKRQ]/.test(L) || L === 'F') return L + edNum(parseFloat(t) * 25.4, L === 'F' ? 1 : 3);\n",
 "          return null; }; },\n",
 "        ok: function () { return true; } },\n",
 "      strip: { label: 'Remove comments', hint: '( ) ;', fields: [], note: 'Comments that do something are kept: (MSG, \\u2026), (PRINT, \\u2026), (DEBUG, \\u2026) and ncSender\\u2019s (DONGLE\\u2026) and (PLUGIN\\u2026) lines.',\n",
 "        line: function (l) {\n",
 "          if (!/[(;]/.test(l)) return l;\n",
 "          var out = l.replace(/\\([^)]*\\)?/g, function (m) { return ED_FUNC_COMMENT.test(m) ? m : ''; }).replace(/;.*$/, '');\n",
 "          out = out.replace(/\\s+$/, '');\n",
 "          return out.trim() ? out : (l.trim() ? null : l);\n",
 "        }, ok: function () { return true; } },\n",
 "      nums: { label: 'Remove line numbers', hint: 'N123', fields: [],\n",
 "        map: function () { return function (L) { return L === 'N' ? '' : null; }; }, tidy: true, ok: function () { return true; } },\n",
 "      blank: { label: 'Remove blank lines', hint: '', fields: [], line: function (l) { return l.trim() ? l : null; }, ok: function () { return true; } }\n",
 "    };\n",
 "    function edToolRange() {\n",
 "      var cm = ED.cm, a = cm.getCursor('from'), b = cm.getCursor('to');\n",
 "      if (b.line > a.line) { var r = edSelLines(); return { from: r[0], to: r[1], sel: true }; }\n",
 "      return { from: 0, to: cm.lineCount() - 1, sel: false };\n",
 "    }\n",
 "    function edToolRun(id, o) {\n",
 "      var T = ED_TOOLS[id], lines = edLines(), rg = edToolRange(), st = { inch: false, abs: true, motion: 0 };\n",
 "      for (var k = 0; k < rg.from; k++) edStep(st, lines[k]);\n",
 "      var out = [], changed = [], fn = T.map ? T.map(o) : null;\n",
 "      for (var i = rg.from; i <= rg.to; i++) {\n",
 "        var l = lines[i], nl;\n",
 "        if (T.line) nl = T.line(l);\n",
 "        else {\n",
 "          // the units tool reads the line in the units it was written in\n",
 "          var before = { inch: st.inch };\n",
 "          edStep(st, l);\n",
 "          var use = id === 'units' ? { inch: before.inch || st.inch, abs: st.abs, motion: st.motion, g53: st.g53, nonmove: st.nonmove } : st;\n",
 "          if (id === 'units' && /G\\s*0*21(?!\\d)/i.test(edCode(l))) use.inch = false;\n",
 "          nl = edMapWords(l, use, fn);\n",
 "          if (T.tidy) nl = nl.replace(/^\\s+/, '');\n",
 "        }\n",
 "        if (nl !== null) out.push(nl);\n",
 "        if (nl !== l && changed.length < 2000000) changed.push([i, l, nl]);\n",
 "      }\n",
 "      return { rg: rg, out: out, changed: changed };\n",
 "    }\n",
 "    // one change in a tool's list: the part that changes is marked\n",
 "    function edChRow(c) {\n",
 "      var a = c[1], b = c[2];\n",
 "      if (b === null) return '<div class=\"gex-chrow\" data-ln=\"' + c[0] + '\"><span class=\"gex-chn\">' + (c[0] + 1) + '</span><div><div class=\"gex-dl minus\">' + esc(a) + '</div><div class=\"gex-dl gex-dim\">(line removed)</div></div></div>';\n",
 "      var p = 0, q = 0;\n",
 "      while (p < a.length && p < b.length && a.charAt(p) === b.charAt(p)) p++;\n",
 "      while (q < a.length - p && q < b.length - p && a.charAt(a.length - 1 - q) === b.charAt(b.length - 1 - q)) q++;\n",
 "      // widen to whole words, so S1000 -> S18000 marks the word, not one digit\n",
 "      while (p > 0 && /[A-Za-z0-9.+\\-]/.test(a.charAt(p - 1))) p--;\n",
 "      while (q > 0 && /[0-9.]/.test(a.charAt(a.length - q))) q--;\n",
 "      var mk = function (t) { return esc(t.slice(0, p)) + '<mark>' + esc(t.slice(p, t.length - q)) + '</mark>' + esc(t.slice(t.length - q)); };\n",
 "      return '<div class=\"gex-chrow\" data-ln=\"' + c[0] + '\"><span class=\"gex-chn\">' + (c[0] + 1) + '</span><div><div class=\"gex-dl minus\">' + mk(a) +\n",
 "             '</div><div class=\"gex-dl plus\">' + mk(b) + '</div></div></div>';\n",
 "    }\n",
 "    window.grefEdTool = function (id) {\n",
 "      edMenuClose();\n",
 "      if (!ED.cm || ED.job.locked) return;\n",
 "      if (id === 'comment') { edToggleComment(); return; }\n",
 "      if (id === 'dup') { edDupLine(); return; }\n",
 "      var T = ED_TOOLS[id], lines = edLines();\n",
 "      var first = { inch: false };\n",
 "      for (var i = 0; i < lines.length && i < 4000; i++) { var c = edCode(lines[i]).toUpperCase(); if (/G\\s*0*20(?!\\d)/.test(c)) { first.inch = true; break; } if (/G\\s*0*21(?!\\d)/.test(c)) break; }\n",
 "      var unit = first.inch ? 'in' : 'mm';\n",
 "      var rg = edToolRange();\n",
 "      var h = '<h3>' + esc(T.label) + '</h3><p class=\"gex-sub\">' + (rg.sel ? 'On the <b>' + (rg.to - rg.from + 1) + ' selected lines</b>' : 'On the <b>whole file</b> (select lines first to change only those)') + '.</p><div class=\"gex-mb\">';",
 "\n",
 "      T.fields.forEach(function (f) {\n",
 "        var dflt = f[3];\n",
 "        if (id === 'zshift' && first.inch) dflt = -0.005;\n",
 "        h += '<label class=\"gex-field\">' + esc(f[1]) + '<span style=\"display:flex;align-items:center;gap:8px\"><input class=\"gex-in gex-num\" data-f=\"' + f[0] + '\" type=\"number\" step=\"any\" value=\"' + dflt + '\">' +\n",
 "             '<span>' + esc(f[2] === 'units' ? unit : f[2]) + '</span></span></label>';\n",
 "      });\n",
 "      if (T.note) h += '<div class=\"gex-hint\">' + esc(T.note) + '</div>';\n",
 "      h += '<div id=\"gex-toolprev\"></div></div><div class=\"gex-mf\"><button class=\"gcfg-btn gex-b\" onclick=\"grefEdModalClose()\">Cancel</button>' +\n",
 "           '<button class=\"gcfg-btn gex-b primary\" id=\"gex-toolgo\">Apply</button></div>';\n",
 "      edModal(h, function (e) { if (e.key === 'Enter') { e.preventDefault(); var g = document.getElementById('gex-toolgo'); if (g && !g.disabled) g.click(); } });\n",
 "      var res = null;\n",
 "      function opts() {\n",
 "        var o = { inch: first.inch };\n",
 "        Array.prototype.forEach.call(document.querySelectorAll('#gex-modal .gex-num'), function (inp) { o[inp.getAttribute('data-f')] = parseFloat(inp.value); });\n",
 "        return o;\n",
 "      }\n",
 "      function update() {\n",
 "        var o = opts(), pv = document.getElementById('gex-toolprev'), go = document.getElementById('gex-toolgo');\n",
 "        if (!pv) return;\n",
 "        if (!T.ok(o)) { res = null; pv.innerHTML = '<div class=\"gex-hint\">Enter a value to see what changes.</div>'; go.disabled = true; return; }\n",
 "        res = edToolRun(id, o);\n",
 "        var n = res.changed.length;\n",
 "        go.disabled = !n;\n",
 "        go.textContent = n ? 'Change ' + n + ' line' + (n === 1 ? '' : 's') : 'Nothing to change';\n",
 "        pv.innerHTML = '<div class=\"gex-hint\"><b>' + n + '</b> line' + (n === 1 ? '' : 's') + ' will change' +\n",
 "          (n > 1 ? '. Scroll the list to see them all; tap one to see it in the file.' : n ? '.' : '.') + '</div>' +\n",
 "          (n ? '<div class=\"gex-chlist\" id=\"gex-chlist\"></div>' : '');\n",
 "        var list = document.getElementById('gex-chlist');\n",
 "        if (!list) return;\n",
 "        // rows are added as the list scrolls, so thousands of changes open at once\n",
 "        var shown = 0;\n",
 "        var more = function () {\n",
 "          var end = Math.min(n, shown + 200), h = '';\n",
 "          for (; shown < end; shown++) h += edChRow(res.changed[shown]);\n",
 "          list.insertAdjacentHTML('beforeend', h);\n",
 "        };\n",
 "        more();\n",
 "        list.onscroll = function () { if (shown < n && list.scrollTop + list.clientHeight > list.scrollHeight - 300) more(); };\n",
 "        list.onclick = function (e) {\n",
 "          var r = e.target.closest ? e.target.closest('[data-ln]') : null;\n",
 "          if (!r) return;\n",
 "          var ln = +r.getAttribute('data-ln');\n",
 "          ED.cm.scrollIntoView({ line: ln, ch: 0 }, 80);\n",
 "          ED.cm.setCursor({ line: ln, ch: 0 });\n",
 "          Array.prototype.forEach.call(list.querySelectorAll('.on'), function (x) { x.classList.remove('on'); });\n",
 "          r.classList.add('on');\n",
 "        };\n",
 "      }\n",
 "      Array.prototype.forEach.call(document.querySelectorAll('#gex-modal .gex-num'), function (inp) { inp.oninput = update; });\n",
 "      update();\n",
 "      var f0 = document.querySelector('#gex-modal .gex-num'); if (f0) { try { f0.focus(); f0.select(); } catch (e) {} }\n",
 "      document.getElementById('gex-toolgo').onclick = function () {\n",
 "        if (!res || !res.changed.length) return;\n",
 "        var cm = ED.cm, rg2 = res.rg;\n",
 "        var endCh = cm.getLine(rg2.to).length;\n",
 "        var txt = res.out.join('\\n');\n",
 "        if (!res.out.length) {\n",
 "          // every line went: take the line break before or after with it\n",
 "          if (rg2.to < cm.lineCount() - 1) cm.replaceRange('', { line: rg2.from, ch: 0 }, { line: rg2.to + 1, ch: 0 }, '+gextool');\n",
 "          else if (rg2.from > 0) cm.replaceRange('', { line: rg2.from - 1, ch: cm.getLine(rg2.from - 1).length }, { line: rg2.to, ch: endCh }, '+gextool');\n",
 "          else cm.setValue('');\n",
 "        } else cm.replaceRange(txt, { line: rg2.from, ch: 0 }, { line: rg2.to, ch: endCh }, '+gextool');\n",
 "        edModalClose();\n",
 "        edToast(T.label + ': ' + res.changed.length + ' line' + (res.changed.length === 1 ? '' : 's') + ' changed. Undo takes it back.');\n",
 "        edSchedule(true);\n",
 "      };\n",
 "    };\n",
 "\n",
 "    /* ---------- Insert ---------- */\n",
 "    function edSnips(inch) {\n",
 "      var sz = ED.settings ? ED.settings.safeZ : -5;\n",
 "      var u = function (mm) { return edNum(inch ? mm / 25.4 : mm, inch ? 4 : 3); };\n",
 "      return [\n",
 "        ['pause', 'Pause with a message', 'M0', '(MSG, Check the clamps, then press Resume)\\nM0'],\n",
 "        ['retract', 'Lift to safe height', 'G53 G0 Z', 'G53 G0 Z' + u(sz)],\n",
 "        ['dwell', 'Wait for the spindle', 'G4 P3', 'G4 P3'],\n",
 "        ['tool', 'Tool change block', 'M5 \\u2026 M6 \\u2026 M3', 'M5\\nG53 G0 Z' + u(sz) + '\\n(MSG, Next tool: T2)\\nT2 M6\\nS18000 M3\\nG4 P3'],\n",
 "        ['probe', 'Probe Z with a touch plate', 'G38.2', '(Touch plate ' + (inch ? '0.5 in' : '12.7 mm') + ' thick: change P1 Z to yours)\\nG91\\nG38.2 Z-' + u(25) + ' F' + u(120) + '\\nG0 Z' + u(1.5) +\n",
 "          '\\nG38.2 Z-' + u(3) + ' F' + u(25) + '\\nG10 L20 P1 Z' + u(12.7) + '\\nG0 Z' + u(6) + '\\nG90'],\n",
 "        ['note', 'Note for the operator', '(MSG, \\u2026)', '(MSG, Flip the board over now)']\n",
 "      ];\n",
 "    }\n",
 "    function edMenuClose() {\n",
 "      var m = document.getElementById('gex-menu');\n",
 "      if (m) { m.style.display = 'none'; m.innerHTML = ''; }\n",
 "      ['gex-toolsbtn', 'gex-insbtn'].forEach(function (id) { var b = document.getElementById(id); if (b) b.classList.remove('on'); });\n",
 "    }\n",
 "    function edMenuOpen(btnId, html) {\n",
 "      var m = document.getElementById('gex-menu'), b = document.getElementById(btnId), host = document.getElementById('gref-body') || document.getElementById('gref-exwrap');\n",
 "      if (!m || !b || !host) return;\n",
 "      if (m.style.display !== 'none' && m.getAttribute('data-for') === btnId) { edMenuClose(); return; }\n",
 "      edMenuClose();\n",
 "      m.innerHTML = html;\n",
 "      m.setAttribute('data-for', btnId);\n",
 "      m.style.display = '';\n",
 "      // place it under its button, measured from whatever the menu is positioned in\n",
 "      var op = m.offsetParent || host, br = b.getBoundingClientRect(), hr = op.getBoundingClientRect();\n",
 "      var left = Math.max(0, Math.min(br.left - hr.left, hr.width - m.offsetWidth - 4));\n",
 "      m.style.left = left + 'px';\n",
 "      m.style.top = (br.bottom - hr.top + (op.scrollTop || 0) + 4) + 'px';\n",
 "      b.classList.add('on');\n",
 "    }\n",
 "    function edInchAtCursor() {\n",
 "      var st = modalAt(edLines(), ED.cm.getCursor().line);\n",
 "      return UNIT_WORD[st.units] === 'in';\n",
 "    }\n",
 "    window.grefEdToolsMenu = function () {\n",
 "      var it = function (id, label, hint) { return '<button class=\"gex-mi\" onclick=\"grefEdTool(&quot;' + id + '&quot;)\">' + esc(label) + '\\u2026<small>' + esc(hint) + '</small></button>'; };\n",
 "      edMenuOpen('gex-toolsbtn', '<div class=\"gex-mh\">Change numbers (the selected lines, or the whole file)</div>' +\n",
 "        it('feed', 'Scale feed rates', 'F \\u00d7 %') + it('spindle', 'Set spindle speed', 'S') + it('zshift', 'Shift cut depths (deeper / shallower)', 'Z \\u00b1') +\n",
 "        it('round', 'Round decimals', 'X1.25000 \\u2192 X1.25') + it('units', 'Convert inches to mm', 'G20 \\u2192 G21') +\n",
 "        '<div class=\"gex-mh\">Tidy up</div>' + it('strip', 'Remove comments', '( )') + it('nums', 'Remove line numbers', 'N123') + it('blank', 'Remove blank lines', '') +\n",
 "        '<button class=\"gex-mi\" onclick=\"grefEdTool(&quot;comment&quot;)\">Comment / uncomment lines<small>Ctrl+/</small></button>' +\n",
 "        '<button class=\"gex-mi\" onclick=\"grefEdTool(&quot;dup&quot;)\">Duplicate lines<small>Ctrl+D</small></button>');\n",
 "    };\n",
 "    window.grefEdInsertMenu = function () {\n",
 "      edLoadSettings().then(function (s) {\n",
 "        var inch = edInchAtCursor();\n",
 "        var h = '<div class=\"gex-mh\">Inserted below the cursor line, in ' + (inch ? 'inches' : 'mm') + '</div>';\n",
 "        edSnips(inch).forEach(function (x, i) { h += '<button class=\"gex-mi\" onclick=\"grefEdInsert(' + i + ')\">' + esc(x[1]) + '<small>' + esc(x[2]) + '</small></button>'; });\n",
 "        h += '<div class=\"gex-mh\">Your snippets</div>';\n",
 "        if (!s.snippets.length) h += '<div class=\"gex-mnone\">None yet: select lines, then use the button below.</div>';\n",
 "        s.snippets.forEach(function (x, i) { h += '<button class=\"gex-mi\" onclick=\"grefEdInsert(' + (100 + i) + ')\">' + esc(x.name) + '<small>' + esc(String(x.text).split('\\n')[0].slice(0, 24)) + '</small></button>'; });\n",
 "        h += '<button class=\"gex-mi gex-mlink\" onclick=\"grefEdSnipManage()\">Add or remove your snippets\\u2026</button>';\n",
 "        edMenuOpen('gex-insbtn', h);\n",
 "      });\n",
 "    };\n",
 "    window.grefEdInsert = function (i) {\n",
 "      edMenuClose();\n",
 "      var cm = ED.cm;\n",
 "      if (!cm || cm.getOption('readOnly')) return;\n",
 "      var text = i >= 100 ? String(ED.settings.snippets[i - 100].text) : edSnips(edInchAtCursor())[i][3];\n",
 "      var line = cm.getCursor().line, n = text.split('\\n').length;\n",
 "      cm.replaceRange('\\n' + text, { line: line, ch: cm.getLine(line).length }, null, '+gexinsert');\n",
 "      cm.setSelection({ line: line + 1, ch: 0 }, { line: line + n, ch: cm.getLine(line + n).length });\n",
 "      cm.focus();\n",
 "      edToast('Inserted ' + n + ' line' + (n === 1 ? '' : 's') + ' after line ' + (line + 1));\n",
 "    };\n",
 "    window.grefEdSnipManage = function () {\n",
 "      edMenuClose();\n",
 "      edLoadSettings().then(function (s) {\n",
 "        var r = edSelLines(), selText = ED.cm.getRange({ line: r[0], ch: 0 }, { line: r[1], ch: ED.cm.getLine(r[1]).length });\n",
 "        var h = '<h3>Your snippets</h3><p class=\"gex-sub\">Blocks you use often. They are kept with the plugin\\u2019s settings on ncSender, so every screen sees them.</p><div class=\"gex-mb\">';\n",
 "        if (!s.snippets.length) h += '<div class=\"gex-hint\">None yet.</div>';\n",
 "        s.snippets.forEach(function (x, i) {\n",
 "          h += '<div class=\"gex-vrow\"><div><b>' + esc(x.name) + '</b><small>' + esc(String(x.text).split('\\n').join(' \\u00b7 ').slice(0, 90)) + '</small></div>' +\n",
 "               '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdSnipDel(' + i + ')\">Remove</button></div>';\n",
 "        });\n",
 "        h += '<div class=\"gex-hint\" style=\"margin-top:14px\">New snippet from the ' + (r[1] - r[0] + 1) + ' selected line' + (r[1] > r[0] ? 's' : '') + ':</div>' +\n",
 "             '<pre class=\"gex-snippre\">' + esc(selText.split('\\n').slice(0, 8).join('\\n')) + (r[1] - r[0] >= 8 ? '\\n\\u2026' : '') + '</pre>' +\n",
 "             '<label class=\"gex-field\">Name<input class=\"gex-in\" id=\"gex-snipname\" placeholder=\"e.g. Vacuum on, wait\" autocomplete=\"off\"></label></div>' +\n",
 "             '<div class=\"gex-mf\"><button class=\"gcfg-btn gex-b\" onclick=\"grefEdModalClose()\">Done</button>' +\n",
 "             '<button class=\"gcfg-btn gex-b primary\" onclick=\"grefEdSnipAdd()\"' + (selText.trim() ? '' : ' disabled') + '>Add snippet</button></div>';\n",
 "        edModal(h);\n",
 "        ED.snipText = selText;\n",
 "      });\n",
 "    };\n",
 "    function edSnipStore(list) {\n",
 "      ED.settings.snippets = list;\n",
 "      return pluginSettingsSave({ snippets: list }).then(function (r) { if (!r || !r.ok) throw new Error('not saved'); })\n",
 "        .catch(function () { edToast('Couldn\\u2019t save your snippets on ncSender', true); });\n",
 "    }\n",
 "    window.grefEdSnipAdd = function () {\n",
 "      var nm = (document.getElementById('gex-snipname') || {}).value || '';\n",
 "      nm = nm.trim() || ED.snipText.split('\\n')[0].slice(0, 30);\n",
 "      edSnipStore(ED.settings.snippets.concat([{ name: nm, text: ED.snipText }])).then(function () { window.grefEdSnipManage(); edToast('Snippet \\u201c' + nm + '\\u201d added to Insert'); });\n",
 "    };\n",
 "    window.grefEdSnipDel = function (i) {\n",
 "      var list = ED.settings.snippets.slice(); list.splice(i, 1);\n",
 "      edSnipStore(list).then(function () { window.grefEdSnipManage(); });\n",
 "    };\n",
 "\n",
 "    /* ---------- Outline and folding ---------- */\n",
 "    function edOutline(lines) {\n",
 "      var out = [], prevComment = false, lastTool = null, starts = [];\n",
 "      for (var i = 0; i < lines.length && out.length < 1000; i++) {\n",
 "        var l = lines[i], t = l.trim();\n",
 "        if (!t) { prevComment = false; continue; }\n",
 "        var onlyComment = /^\\([^)]*\\)\\s*$/.test(t) || /^;/.test(t);\n",
 "        if (onlyComment) {\n",
 "          if (!prevComment && !ED_FUNC_COMMENT.test(t)) out.push({ line: i, kind: 'op', label: t.replace(/^[(;]\\s*|\\s*\\)$/g, '') });\n",
 "          prevComment = true; continue;\n",
 "        }\n",
 "        prevComment = false;\n",
 "        var c = edCode(l).toUpperCase(), tm = /T\\s*0*(\\d+)/.exec(c);\n",
 "        if (/M\\s*0*6(?!\\d)/.test(c) || (tm && /M\\s*0*6/.test(c))) {\n",
 "          var tool = tm ? 'T' + tm[1] : (lastTool || 'tool');\n",
 "          // a heading just above the tool change names it\n",
 "          var prev = out.length ? out[out.length - 1] : null;\n",
 "          if (prev && prev.kind === 'op' && i - prev.line <= 3) { prev.kind = 'tool'; prev.tool = tool; }\n",
 "          else out.push({ line: i, kind: 'tool', label: 'Tool change', tool: tool });\n",
 "          lastTool = tool;\n",
 "        } else if (tm) lastTool = 'T' + tm[1];\n",
 "      }\n",
 "      out.forEach(function (o) { starts.push(o.line); });\n",
 "      ED.outStarts = starts;\n",
 "      return out;\n",
 "    }\n",
 "    function edFoldRange(cm, start) {\n",
 "      var s = ED.outStarts || [], lo = 0, hi = s.length - 1, k = -1;\n",
 "      while (lo <= hi) { var mid = (lo + hi) >> 1; if (s[mid] === start.line) { k = mid; break; } if (s[mid] < start.line) lo = mid + 1; else hi = mid - 1; }\n",
 "      if (k < 0) return null;\n",
 "      var end = k + 1 < s.length ? s[k + 1] - 1 : cm.lastLine();\n",
 "      while (end > start.line && !cm.getLine(end).trim()) end--;\n",
 "      if (end <= start.line) return null;\n",
 "      return { from: ED.CM.Pos(start.line, cm.getLine(start.line).length), to: ED.CM.Pos(end, cm.getLine(end).length) };\n",
 "    }\n",
 "    function edOutlineHtml() {\n",
 "      var o = ED.outline || [];\n",
 "      if (!o.length) return '<div class=\"gref-empty\">No tool changes or operation headings found. Headings are comment lines such as (2D Contour1) that start a block.</div>';\n",
 "      var cur = ED.cm ? ED.cm.getCursor().line : 0, at = -1;\n",
 "      o.forEach(function (x, i) { if (x.line <= cur) at = i; });\n",
 "      var h = '<div class=\"gex-hint\" style=\"display:flex;gap:6px;align-items:center;flex-wrap:wrap\">Tap one to go there. ' +\n",
 "        '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdToolJump(-1)\">&#9650; Previous tool change</button>' +\n",
 "        '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdToolJump(1)\">&#9660; Next tool change</button>' +\n",
 "        '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdFoldAll(true)\">Fold all</button><button class=\"gcfg-btn gex-b\" onclick=\"grefEdFoldAll(false)\">Unfold all</button></div>';\n",
 "      o.slice(0, 500).forEach(function (x, i) {\n",
 "        h += '<div class=\"gex-oline' + (x.kind === 'tool' ? ' tool' : '') + (i === at ? ' here' : '') + '\" onclick=\"grefEdGo(' + x.line + ',0)\">' +\n",
 "             (x.kind === 'tool' ? '<span class=\"gex-otool\">' + esc(x.tool) + '</span>' : '<span class=\"gex-oop\"></span>') +\n",
 "             '<span class=\"gex-olabel\">' + esc(x.label) + '</span><span class=\"gex-dim\">' + (x.line + 1) + '</span></div>';\n",
 "      });\n",
 "      return h;\n",
 "    }\n",
 "    window.grefEdToolJump = function (d) {\n",
 "      var cm = ED.cm; if (!cm) return;\n",
 "      var cur = cm.getCursor().line, t = (ED.outline || []).filter(function (x) { return x.kind === 'tool'; });\n",
 "      var hit = d > 0 ? t.filter(function (x) { return x.line > cur; })[0] : t.filter(function (x) { return x.line < cur; }).pop();\n",
 "      if (hit) edGoLine(hit.line); else edToast(d > 0 ? 'No tool change after this line' : 'No tool change before this line');\n",
 "    };\n",
 "    window.grefEdFoldAll = function (fold) {\n",
 "      var cm = ED.cm; if (!cm || !cm.foldCode) return;\n",
 "      cm.operation(function () { (ED.outStarts || []).forEach(function (l) { cm.foldCode(ED.CM.Pos(l, 0), { rangeFinder: edFoldRange, scanUp: false }, fold ? 'fold' : 'unfold'); }); });\n",
 "    };\n",
 "\n",
 "    /* ---------- Preview (a small map of the moves) and the travel check ---------- */\n",
 "    function edParse(lines) {\n",
 "      var st = { inch: false, abs: true, motion: 0 }, x = 0, y = 0, z = 0;\n",
 "      var seg = [], lineOf = [], box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };\n",
 "      var cut = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity, z0: Infinity };\n",
 "      var MAX = 400000;\n",
 "      for (var i = 0; i < lines.length; i++) {\n",
 "        var l = lines[i];\n",
 "        if (!l || l.charAt(0) === '(' && /^\\([^)]*\\)\\s*$/.test(l)) continue;\n",
 "        var c = edCode(l).toUpperCase();\n",
 "        if (!c.trim() || /[#\\[]/.test(c) || c.charAt(0) === '$') continue;\n",
 "        edStep(st, l);\n",
 "        if (st.g53 || st.nonmove || st.motion < 0) continue;\n",
 "        var w = {}, re = /([XYZIJKR])\\s*([+-]?(?:\\d+\\.?\\d*|\\.\\d+))/g, m;\n",
 "        while ((m = re.exec(c)) !== null) w[m[1]] = parseFloat(m[2]) * (st.inch ? 25.4 : 1);\n",
 "        if (!('X' in w) && !('Y' in w) && !('Z' in w)) continue;\n",
 "        var nx = 'X' in w ? (st.abs ? w.X : x + w.X) : x, ny = 'Y' in w ? (st.abs ? w.Y : y + w.Y) : y, nz = 'Z' in w ? (st.abs ? w.Z : z + w.Z) : z;\n",
 "        var kind = st.motion === 0 ? 0 : 1;\n",
 "        if ((st.motion === 2 || st.motion === 3) && ('I' in w || 'J' in w || 'R' in w)) {\n",
 "          var cx, cy, r;\n",
 "          if ('R' in w && !('I' in w) && !('J' in w)) {\n",
 "            var dx = nx - x, dy = ny - y, dd = Math.sqrt(dx * dx + dy * dy); r = Math.abs(w.R);\n",
 "            var hgt = Math.sqrt(Math.max(0, r * r - dd * dd / 4)) * ((st.motion === 2) === (w.R > 0) ? -1 : 1);\n",
 "            cx = x + dx / 2 - hgt * dy / (dd || 1); cy = y + dy / 2 + hgt * dx / (dd || 1);\n",
 "          } else { cx = x + (w.I || 0); cy = y + (w.J || 0); r = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy)); }\n",
 "          var a0 = Math.atan2(y - cy, x - cx), a1 = Math.atan2(ny - cy, nx - cx), sw = a1 - a0;\n",
 "          if (st.motion === 2) { if (sw >= 0) sw -= 2 * Math.PI; } else if (sw <= 0) sw += 2 * Math.PI;\n",
 "          var steps = Math.max(2, Math.min(64, Math.ceil(Math.abs(sw) * Math.max(r, 1) / 2)));\n",
 "          var px = x, py = y, pz = z;\n",
 "          for (var s = 1; s <= steps; s++) {\n",
 "            var a = a0 + sw * s / steps, qx = s === steps ? nx : cx + r * Math.cos(a), qy = s === steps ? ny : cy + r * Math.sin(a), qz = z + (nz - z) * s / steps;\n",
 "            if (seg.length < MAX * 6) { seg.push(px, py, pz, qx, qy, 1); lineOf.push(i); }\n",
 "            grow(qx, qy, qz, 1); px = qx; py = qy; pz = qz;\n",
 "          }\n",
 "        } else {\n",
 "          if (seg.length < MAX * 6) { seg.push(x, y, z, nx, ny, kind); lineOf.push(i); }\n",
 "          grow(nx, ny, nz, kind);\n",
 "          if (kind) grow(x, y, z, 1);\n",
 "        }\n",
 "        x = nx; y = ny; z = nz;\n",
 "      }\n",
 "      function grow(px, py, pz, k) {\n",
 "        if (px < box.x0) box.x0 = px; if (px > box.x1) box.x1 = px; if (py < box.y0) box.y0 = py; if (py > box.y1) box.y1 = py;\n",
 "        if (pz < box.z0) box.z0 = pz; if (pz > box.z1) box.z1 = pz;\n",
 "        if (k) { if (px < cut.x0) cut.x0 = px; if (px > cut.x1) cut.x1 = px; if (py < cut.y0) cut.y0 = py; if (py > cut.y1) cut.y1 = py; if (pz < cut.z0) cut.z0 = pz; }\n",
 "      }\n",
 "      return { seg: seg, lineOf: lineOf, box: box, cut: cut };\n",
 "    }\n",
 "    function edPvOpen() { return edLS('preview') !== '0'; }\n",
 "    window.grefEdPreview = function () {\n",
 "      edLS('preview', edPvOpen() ? '0' : '1');\n",
 "      edPvLayout();\n",
 "      edDrawPreview();\n",
 "    };\n",
 "    function edPvLayout() {\n",
 "      var pv = document.getElementById('gex-pv'), open = edPvOpen();\n",
 "      if (!pv) return;\n",
 "      pv.classList.toggle('closed', !open);\n",
 "      var t = document.getElementById('gex-pvtog');\n",
 "      if (t) t.innerHTML = open ? 'Hide &#9650;' : 'Show &#9660;';\n",
 "    }\n",
 "    function edDrawPreview() {\n",
 "      var cv = document.getElementById('gex-pvcv');\n",
 "      if (!cv || !edPvOpen() || !ED.parsed) return;\n",
 "      var P = ED.parsed, r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;\n",
 "      if (!r.width || !r.height) return;\n",
 "      cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);\n",
 "      var g = cv.getContext('2d');\n",
 "      g.setTransform(dpr, 0, 0, dpr, 0, 0);\n",
 "      g.clearRect(0, 0, r.width, r.height);\n",
 "      var b = P.box;\n",
 "      if (!(b.x1 >= b.x0)) { g.fillStyle = '#93a2b4'; g.font = '13px system-ui'; g.fillText('No moves to draw yet.', 12, 22); return; }\n",
 "      var pad = 14, w = Math.max(b.x1 - b.x0, 0.001), h = Math.max(b.y1 - b.y0, 0.001);\n",
 "      var k = Math.min((r.width - 2 * pad) / w, (r.height - 2 * pad) / h);\n",
 "      var ox = pad + (r.width - 2 * pad - w * k) / 2 - b.x0 * k, oy = r.height - pad - (r.height - 2 * pad - h * k) / 2 + b.y0 * k;\n",
 "      ED.pvMap = { k: k, ox: ox, oy: oy };\n",
 "      var X = function (v) { return ox + v * k; }, Y = function (v) { return oy - v * k; };\n",
 "      var s = P.seg, n = s.length / 6, i;\n",
 "      // work zero\n",
 "      g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 1;\n",
 "      g.beginPath(); g.moveTo(X(0) - 8, Y(0)); g.lineTo(X(0) + 8, Y(0)); g.moveTo(X(0), Y(0) - 8); g.lineTo(X(0), Y(0) + 8); g.stroke();\n",
 "      g.setLineDash([3, 3]); g.strokeStyle = 'rgba(255,140,0,0.55)'; g.beginPath();\n",
 "      for (i = 0; i < n; i++) if (!s[i * 6 + 5]) { g.moveTo(X(s[i * 6]), Y(s[i * 6 + 1])); g.lineTo(X(s[i * 6 + 3]), Y(s[i * 6 + 4])); }\n",
 "      g.stroke(); g.setLineDash([]);\n",
 "      g.strokeStyle = IS_LIGHT ? '#2E86C1' : '#56b6e6'; g.lineWidth = 1.2; g.beginPath();\n",
 "      for (i = 0; i < n; i++) if (s[i * 6 + 5]) { g.moveTo(X(s[i * 6]), Y(s[i * 6 + 1])); g.lineTo(X(s[i * 6 + 3]), Y(s[i * 6 + 4])); }\n",
 "      g.stroke();\n",
 "      // the lines the cursor is on, and where the tool is then\n",
 "      if (ED.cm) {\n",
 "        var a = ED.cm.getCursor('from').line, z = ED.cm.getCursor('to').line, lo = P.lineOf, last = -1;\n",
 "        g.strokeStyle = IS_LIGHT ? '#111' : '#fff'; g.lineWidth = 3; g.beginPath();\n",
 "        for (i = 0; i < n; i++) {\n",
 "          if (lo[i] > z) break;\n",
 "          if (lo[i] >= a) { g.moveTo(X(s[i * 6]), Y(s[i * 6 + 1])); g.lineTo(X(s[i * 6 + 3]), Y(s[i * 6 + 4])); }\n",
 "          last = i;\n",
 "        }\n",
 "        g.stroke();\n",
 "        if (last >= 0) {\n",
 "          g.fillStyle = '#10b981'; g.beginPath(); g.arc(X(s[last * 6 + 3]), Y(s[last * 6 + 4]), 5, 0, 2 * Math.PI); g.fill();\n",
 "          g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();\n",
 "        }\n",
 "      }\n",
 "    }\n",
 "    function edPvClick(e) {\n",
 "      var P = ED.parsed, M = ED.pvMap, cv = document.getElementById('gex-pvcv');\n",
 "      if (!P || !M || !cv) return;\n",
 "      var r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;\n",
 "      var s = P.seg, n = s.length / 6, best = -1, bd = 20 * 20;\n",
 "      for (var i = 0; i < n; i++) {\n",
 "        var x0 = M.ox + s[i * 6] * M.k, y0 = M.oy - s[i * 6 + 1] * M.k, x1 = M.ox + s[i * 6 + 3] * M.k, y1 = M.oy - s[i * 6 + 4] * M.k;\n",
 "        var dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((mx - x0) * dx + (my - y0) * dy) / L)) : 0;\n",
 "        var ex = x0 + t * dx - mx, ey = y0 + t * dy - my, d = ex * ex + ey * ey;\n",
 "        if (d < bd) { bd = d; best = i; }\n",
 "      }\n",
 "      if (best >= 0) edGoLine(P.lineOf[best]);\n",
 "    }\n",
 "    // the job against the machine's travel ($130-$132), from the current work zero\n",
 "    function edTravel() {\n",
 "      var el = document.getElementById('gex-travel');\n",
 "      if (!el || !ED.parsed) return;\n",
 "      var P = ED.parsed, b = P.box, inch = typeof appUnitsInch === 'function' ? appUnitsInch() : false;\n",
 "      var fmt = function (mm) { return inch ? edNum(mm / 25.4, 3) + ' in' : edNum(mm, 1) + ' mm'; };\n",
 "      if (!(b.x1 >= b.x0)) { el.innerHTML = ''; return; }\n",
 "      var size = 'Job: ' + fmt(b.x1 - b.x0) + ' \\u00d7 ' + fmt(b.y1 - b.y0) + (P.cut.z0 < 0 && isFinite(P.cut.z0) ? ', cuts to Z' + (inch ? edNum(P.cut.z0 / 25.4, 4) : edNum(P.cut.z0, 2)) : '');\n",
 "      var proto = MACHINE.protocol, v = MACHINE.values || {};\n",
 "      var T = [parseFloat(v[130]), parseFloat(v[131]), parseFloat(v[132])];\n",
 "      if (!(proto === 'grblhal' || proto === 'grbl') || !(T[0] > 0 && T[1] > 0)) { el.innerHTML = esc(size) + ' <span class=\"gex-dim\">\\u00b7 machine travel not known</span>'; return; }\n",
 "      var now = Date.now();\n",
 "      var go = function (wco) {\n",
 "        var lo = [b.x0, b.y0, b.z0], hi = [b.x1, b.y1, b.z1], bad = [];\n",
 "        ['X', 'Y', 'Z'].forEach(function (ax, i) {\n",
 "          if (!(T[i] > 0) || !isFinite(lo[i])) return;\n",
 "          var mlo = lo[i] + wco[i], mhi = hi[i] + wco[i];\n",
 "          if (mhi > 0.01) bad.push(ax + ' goes ' + fmt(mhi) + ' past the ' + (ax === 'Z' ? 'top' : 'end') + ' of its travel');\n",
 "          if (mlo < -T[i] - 0.01) bad.push(ax + ' goes ' + fmt(-T[i] - mlo) + ' past the ' + (ax === 'Z' ? 'bottom' : 'start') + ' of its travel');\n",
 "        });\n",
 "        el.innerHTML = esc(size) + ' \\u00b7 ' + (bad.length\n",
 "          ? '<span class=\"gex-tbad\">&#9650; ' + esc(bad.join('; ')) + ', from the current work zero</span>'\n",
 "          : '<span class=\"gex-tok\">&#10003; fits the machine\\u2019s travel from the current work zero</span>');\n",
 "      };\n",
 "      if (ED.wco && now - ED.wco.at < 5000) return go(ED.wco.v);\n",
 "      fetch(apiBase() + '/api/server-state').then(function (r) { return r.json(); }).then(function (s) {\n",
 "        var ms = s && (s.machineState || s.MachineState) || {};\n",
 "        var parse = function (t) { return String(t || '').split(',').map(parseFloat); };\n",
 "        var wco = ms.WCO ? parse(ms.WCO) : null;\n",
 "        if (!wco && ms.MPos && ms.WPos) { var mp = parse(ms.MPos), wp = parse(ms.WPos); wco = [mp[0] - wp[0], mp[1] - wp[1], mp[2] - wp[2]]; }\n",
 "        if (!wco || wco.some(function (x) { return !isFinite(x); })) { el.innerHTML = esc(size) + ' <span class=\"gex-dim\">\\u00b7 work zero not known</span>'; return; }\n",
 "        ED.wco = { at: Date.now(), v: wco };\n",
 "        go(wco);\n",
 "      }).catch(function () { el.innerHTML = esc(size); });\n",
 "    }\n",
 "    function appUnitsInch() { return ED.settings ? !!ED.settings.inchApp : false; }\n",
 "\n",
 "    /* ---------- Run from line ---------- */\n",
 "    // only when the editor holds exactly what ncSender runs, so line numbers match\n",
 "    function edMatchesJob() {\n",
 "      return ED.on && ED.src === 'file' && ED.cm && typeof ED.file.jobText === 'string' && ED.cm.getValue('\\n') === ED.file.jobText;\n",
 "    }\n",
 "    function edRunBtn() {\n",
 "      var b = document.getElementById('gex-run');\n",
 "      if (!b || !ED.cm) return;\n",
 "      var ok = edMatchesJob() && !ED.job.locked;\n",
 "      b.disabled = !ok;\n",
 "      b.innerHTML = '&#9654; Run from line <b>' + (ED.cm.getCursor().line + 1) + '</b>';\n",
 "      b.title = ok ? 'Start the job at the cursor line: the Explorer shows how it will resume before anything moves'\n",
 "        : ED.job.locked ? 'A job is running' : 'Commit to job or Save first, so ncSender runs what you see here';\n",
 "    }\n",
 "    window.grefEdRun = function () {\n",
 "      if (!edMatchesJob()) return;\n",
 "      var line = ED.cm.getCursor().line;\n",
 "      window.grefOpenInNavigator(line);\n",
 "      // once the Explorer has the line, open its Start from line check (nothing moves until it is confirmed there)\n",
 "      var tries = 0;\n",
 "      (function attempt() {\n",
 "        var btn = document.getElementById('gn-sfl-btn'), panel = document.getElementById('gn-sfl-panel'), inp = document.getElementById('gn-line-input');\n",
 "        if (panel && panel.style.display !== 'none') return;\n",
 "        if (btn && inp && inp.value === String(line + 1) && tries > 2) btn.click();\n",
 "        if (++tries < 40) setTimeout(attempt, 400);\n",
 "      })();\n",
 "    };\n",
 "\n",
 "    /* ---------- History: earlier saves, kept out of ncSender's file list ---------- */\n",
 "    function edHistDir(path) { return ED_HIST_DIR + path + '/'; }\n",
 "    function edHistIndex(path) {\n",
 "      return fetch(apiBase() + '/api/gcode-files/file?path=' + encodeURIComponent(edHistDir(path) + 'index.json'))\n",
 "        .then(function (r) { return r && r.ok ? r.json() : null; })\n",
 "        .then(function (j) { var list = []; try { list = JSON.parse(j && (j.content !== undefined ? j.content : j.Content) || '[]'); } catch (e) {} return Array.isArray(list) ? list : []; })\n",
 "        .catch(function () { return []; });\n",
 "    }\n",
 "    function edStamp(d) {\n",
 "      var p = function (x) { return (x < 10 ? '0' : '') + x; };\n",
 "      return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) +\n",
 "             '-' + ('00' + d.getMilliseconds()).slice(-3);\n",
 "    }\n",
 "    // keep the version a Save replaces\n",
 "    function edHistKeep(path, content) {\n",
 "      var d = new Date(), name = edStamp(d) + '.nc', dir = edHistDir(path);\n",
 "      return edPost('/api/gcode-files/file/save', { path: dir + name, content: content }).then(function () {\n",
 "        return edHistIndex(path);\n",
 "      }).then(function (list) {\n",
 "        list.unshift({ file: name, at: d.toISOString(), lines: content.split('\\n').length });\n",
 "        var drop = list.slice(ED_HIST_KEEP);\n",
 "        list = list.slice(0, ED_HIST_KEEP);\n",
 "        drop.forEach(function (x) { edPost('/api/gcode-files/file/delete', { path: dir + x.file }).catch(function () {}); });\n",
 "        ED.hist = { path: path, list: list };\n",
 "        return edPost('/api/gcode-files/file/save', { path: dir + 'index.json', content: JSON.stringify(list, null, 1) });\n",
 "      });\n",
 "    }\n",
 "    function edHistHtml() {\n",
 "      if (ED.src !== 'file' || !ED.file.path) return '<div class=\"gref-empty\">History is kept for files in ncSender\\u2019s list. Use Save as first.</div>';\n",
 "      if (!ED.hist || ED.hist.path !== ED.file.path) {\n",
 "        edHistIndex(ED.file.path).then(function (list) { ED.hist = { path: ED.file.path, list: list }; if (ED.panel === 'hist') edPanel(); });\n",
 "        return '<div class=\"gex-hint\">Reading the history&hellip;</div>';\n",
 "      }\n",
 "      var list = ED.hist.list;\n",
 "      if (!list.length) return '<div class=\"gref-empty\">No earlier versions yet. Each Save keeps the version it replaces here (the last ' + ED_HIST_KEEP + '), out of ncSender\\u2019s file list.</div>';\n",
 "      var h = '<div class=\"gex-hint\">The versions your Saves replaced, newest first. Restore puts one in the editor; nothing changes on ncSender until you save.</div>';\n",
 "      list.forEach(function (x, i) {\n",
 "        var d = new Date(x.at);\n",
 "        h += '<div class=\"gex-vrow\"><div><b>' + esc(isNaN(d) ? x.file : d.toLocaleString()) + '</b><small>' + (x.lines || '?') + ' lines</small></div>' +\n",
 "             '<button class=\"gcfg-btn gex-b\" onclick=\"grefEdHist(' + i + ',0)\">Compare</button>' +\n",
 "             '<button class=\"gcfg-btn gex-b\"' + (ED.job.locked ? ' disabled' : '') + ' onclick=\"grefEdHist(' + i + ',1)\">Restore</button></div>';\n",
 "      });\n",
 "      return h + '<div id=\"gex-histcmp\"></div>';\n",
 "    }\n",
 "    window.grefEdHist = function (i, restore) {\n",
 "      var x = ED.hist && ED.hist.list[i];\n",
 "      if (!x) return;\n",
 "      fetch(apiBase() + '/api/gcode-files/file?path=' + encodeURIComponent(edHistDir(ED.hist.path) + x.file)).then(edJson).then(function (j) {\n",
 "        var text = String(j.content !== undefined ? j.content : j.Content || '').replace(/\\r\\n?/g, '\\n');\n",
 "        if (restore) {\n",
 "          var cm = ED.cm, last = cm.lastLine();\n",
 "          cm.replaceRange(text, { line: 0, ch: 0 }, { line: last, ch: cm.getLine(last).length }, '+gexrestore');\n",
 "          edToast('Restored the version from ' + new Date(x.at).toLocaleString() + '. Save to keep it, or Undo.');\n",
 "          edSchedule(true);\n",
 "          return;\n",
 "        }\n",
 "        var hunks = edDiff(text.split('\\n'), edLines());\n",
 "        var el = document.getElementById('gex-histcmp');\n",
 "        if (el) el.innerHTML = '<div class=\"gex-hint\" style=\"margin-top:12px\"><b>That version \\u2192 now:</b> ' + hunks.length + ' change' + (hunks.length === 1 ? '' : 's') + '</div>' +\n",
 "          hunks.slice(0, 60).map(function (hk) { return edHunkHtml(hk, 0, false); }).join('');\n",
 "      }).catch(function () { edToast('Couldn\\u2019t read that version from ncSender', true); });\n",
 "    };\n",
 "    /* ================= end of G-code Editor tools ================= */\n",
 "\n",
 "\n",
 "    function renderExplain() {\n",
 "      var body = document.getElementById('gref-body');\n",
 "      if (ED.on) { edRender(body); return; }\n",
 "      var a = activeSrc();\n",
 "      state.rendered = 0;\n",
 "      var html = '<div class=\"gref-exwrap gref-exsplit\" id=\"gref-exwrap\" style=\"display:flex;flex-direction:row;flex:1;min-height:0;min-width:0;max-width:100%\">';\n",
 "\n",
 "      /* ---- left (top in portrait): source pane (loaded file OR pasted code) ---- */\n",
 "      html += '<div id=\"gref-leftpane\" style=\"--gx-split-v:' + state.splitPctV + '%;flex:0 0 ' + state.splitPct + '%;display:flex;flex-direction:column;min-width:0;min-height:0;' +\n",
 "              'border:1px solid var(--color-border,#333a45);border-radius:var(--radius-small,6px);overflow:hidden\">';\n",
 "\n",
 "      // source toggle\n",
 "      function seg(src, label, active) {\n",
 "        return '<button onclick=\"grefSetSrc(&quot;' + src + '&quot;)\" style=\"flex:1;padding:6px 0;font-size:0.75rem;' +\n",
 "               'cursor:pointer;border:none;border-radius:0;text-align:center;' +\n",
 "               (active ? 'background:var(--color-accent,#10b981);color:#fff;font-weight:600;'\n",
 "                       : 'background:transparent;color:var(--color-text-secondary,#9aa4b2);') + '\">' + label + '</button>';\n",
 "      }\n",
 "      html += '<div style=\"display:flex;border-bottom:1px solid var(--color-border,#333a45)\">' +\n",
 "              seg('file', 'Loaded file', state.src === 'file') +\n",
 "              seg('paste', 'Scratch pad', state.src === 'paste') +\n",
 "              '<button id=\"gref-editbtn\" onclick=\"grefEdit(true)\" title=\"Edit this G-code: find and replace, save, or send it to ncSender as the job\" ' +\n",
 "              'style=\"flex:0 0 auto;padding:6px 14px !important;font-size:0.75rem;cursor:pointer;border:none;border-left:1px solid var(--color-border,#333a45);' +\n",
 "              'border-radius:0;background:transparent !important;color:var(--color-accent,#10b981) !important;font-weight:600\">&#9998; Edit</button></div>';\n",
 "\n",
 "      var isPaste = state.src === 'paste';\n",
 "      var g = state.gfile;\n",
 "\n",
 "      if (!isPaste && (g.status === 'loading' || g.status === 'idle')) {\n",
 "        html += '<div class=\"gref-empty\" style=\"padding:20px\">Loading the current G-code file&hellip;</div>';\n",
 "      } else if (!isPaste && g.status === 'none') {\n",
 "        html += '<div class=\"gref-empty\" style=\"padding:20px\">No G-code file is loaded in ncSender ' +\n",
 "                '(<a href=\"#\" onclick=\"grefReloadFile();return false\" style=\"color:var(--color-accent,#10b981);text-decoration:none\">check again</a>).' +\n",
 "                '<br><br>Switch to <b>Scratch pad</b> above to explain any G-code you type or paste.</div>';\n",
 "      } else {\n",
 "        var n = a.lines.length;\n",
 "        var jv = state.gsel.from < 0 ? '' :\n",
 "                 (state.gsel.from === state.gsel.to ? String(state.gsel.from + 1)\n",
 "                  : (state.gsel.from + 1) + '-' + (state.gsel.to + 1));\n",
 "        // header: title | jump | of N lines | end | reload/clear\n",
 "        html += '<div style=\"padding:6px 10px;font-size:0.75rem;color:var(--color-text-secondary,#9aa4b2);' +\n",
 "                'border-bottom:1px solid var(--color-border,#333a45);display:flex;gap:8px;align-items:center\">' +\n",
 "                '<span id=\"gref-filename\" style=\"color:var(--color-text-primary,#e8eaed);font-weight:600\">' +\n",
 "                (isPaste ? 'Scratch pad' : (g.name ? esc(g.name) : 'Loaded file')) + '</span>' +\n",
 "                '<input id=\"gref-jump\" value=\"' + esc(jv) + '\" placeholder=\"line #\" ' +\n",
 "                'title=\"Type a line number (or a range like 120-135) and press Enter to jump\" ' +\n",
 "                'onkeydown=\"if(event.key===&quot;Enter&quot;){grefJump(this.value);}\" onchange=\"grefJump(this.value)\" ' +\n",
 "                'style=\"width:84px;padding:2px 6px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:0.74rem;' +\n",
 "                'background:var(--color-surface,#1a2027);color:var(--color-text-primary,#e8eaed);' +\n",
 "                'border:1px solid var(--color-border,#333a45);border-radius:4px;text-align:center\">' +\n",
 "                '<span>of <span id=\"gref-linecount\">' + n + '</span> lines</span>' +\n",
 "                '<a href=\"#\" onclick=\"grefJumpEnd();return false\" title=\"Jump to the last line\" ' +\n",
 "                'style=\"color:var(--color-accent,#10b981);text-decoration:none\">end &#8595;</a>' +\n",
 "                '<span style=\"flex:1\"></span>' +\n",
 "                (isPaste\n",
 "                  ? '<a href=\"#\" onclick=\"grefPasteClear();return false\" style=\"color:var(--color-accent,#10b981);text-decoration:none\">clear</a>'\n",
 "                  : '<a href=\"#\" onclick=\"grefReloadFile();return false\" style=\"color:var(--color-accent,#10b981);text-decoration:none\">reload</a>') +\n",
 "                '</div>';\n",
 "        // paste editor\n",
 "        if (isPaste) {\n",
 "          html += '<textarea id=\"gref-paste\" spellcheck=\"false\" oninput=\"grefPasteInput(this.value)\" ' +\n",
 "                  'placeholder=\"Paste one or more lines of G-code, e.g.&#10;G90 G21 G17&#10;G1 X10 Y5 F500&#10;M4 S800\" ' +\n",
 "                  'style=\"flex:0 0 auto;height:92px;margin:8px 8px 0;padding:6px 8px;resize:vertical;' +\n",
 "                  'font-family:ui-monospace,Menlo,Consolas,monospace;font-size:0.76rem;' +\n",
 "                  'background:var(--color-surface,#1a2027);color:var(--color-text-primary,#e8eaed);' +\n",
 "                  'border:1px solid var(--color-border,#333a45);border-radius:4px\">' + esc(state.paste.text) + '</textarea>';\n",
 "        }\n",
 "        // search row\n",
 "        var fbtn = 'background:transparent;border:1px solid var(--color-border,#333a45);' +\n",
 "                   'color:var(--color-text-secondary,#9aa4b2);border-radius:4px;padding:2px 8px;cursor:pointer;font-size:0.72rem;';\n",
 "        html += '<div style=\"display:flex;gap:6px;align-items:center;padding:6px 8px;' +\n",
 "                'border-bottom:1px solid var(--color-border,#333a45)\">' +\n",
 "                '<input id=\"gref-fsearch\" placeholder=\"Find&hellip;\" value=\"' + esc(state.fsearch.q) + '\" ' +\n",
 "                'oninput=\"grefFileSearch(this.value)\" ' +\n",
 "                'onkeydown=\"if(event.key===&quot;Enter&quot;){grefFileFind(event.shiftKey?-1:1);}\" ' +\n",
 "                'style=\"flex:1;min-width:0;padding:3px 8px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:0.76rem;' +\n",
 "                'background:var(--color-surface,#1a2027);color:var(--color-text-primary,#e8eaed);' +\n",
 "                'border:1px solid var(--color-border,#333a45);border-radius:4px\">' +\n",
 "                '<span id=\"gref-fsearch-count\" style=\"min-width:70px;text-align:right;font-size:0.7rem;' +\n",
 "                'color:var(--color-text-secondary,#9aa4b2)\"></span>' +\n",
 "                '<button title=\"Previous match (Shift+Enter)\" onclick=\"grefFileFind(-1)\" style=\"' + fbtn + '\">&#9650;</button>' +\n",
 "                '<button title=\"Next match (Enter)\" onclick=\"grefFileFind(1)\" style=\"' + fbtn + '\">&#9660;</button>' +\n",
 "                '<button title=\"Clear search\" onclick=\"grefFileSearchClear()\" style=\"' + fbtn + '\">&#10005;</button>' +\n",
 "                '</div>';\n",
 "        html += '<div style=\"padding:5px 10px;font-size:0.72rem;color:var(--color-text-secondary,#9aa4b2);' +\n",
 "                'border-bottom:1px solid var(--color-border,#333a45)\">Click a line to explain it &middot; Shift+click to explain a range</div>';\n",
 "        // the list itself: first chunk now, more on scroll / jump / search\n",
 "        html += '<div id=\"gref-filelist\" onscroll=\"grefListScroll(this)\" ' +\n",
 "                'style=\"flex:1;overflow-y:auto;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:0.78rem;line-height:1.45\">';\n",
 "        if (n === 0) {\n",
 "          html += '<div class=\"gref-empty\" style=\"padding:16px\">Paste G-code above to browse and explain it.</div>';\n",
 "        } else {\n",
 "          var first = Math.min(n, CHUNK_ROWS);\n",
 "          html += buildRows(a.lines, 0, first, String(n).length);\n",
 "        }\n",
 "        html += '</div>';\n",
 "        html += '<div id=\"gref-rendernote\" style=\"display:none;padding:4px 10px;font-size:0.7rem;' +\n",
 "                'color:var(--color-text-secondary,#9aa4b2);border-top:1px solid var(--color-border,#333a45)\"></div>';\n",
 "        if (n > 0) state.rendered = Math.min(n, CHUNK_ROWS);\n",
 "      }\n",
 "      html += '</div>';\n",
 "\n",
 "      /* ---- draggable divider ---- */\n",
 "      // pointer events so a finger can drag it on a touchscreen too\n",
 "      html += '<div class=\"gref-divider\" onpointerdown=\"grefSplitStart(event)\" ' +\n",
 "              'onmousedown=\"if(!window.PointerEvent)grefSplitStart(event)\" title=\"Drag to resize the panes\" ' +\n",
 "              'style=\"flex:0 0 6px;cursor:col-resize;align-self:stretch;margin:0 3px;border-radius:3px;' +\n",
 "              'background:var(--color-border,#333a45)\"></div>';\n",
 "\n",
 "      /* ---- right: the word-by-word breakdown ---- */\n",
 "      html += '<div style=\"flex:1;display:flex;flex-direction:column;min-width:0;min-height:0;' +\n",
 "              'border:1px solid var(--color-border,#333a45);border-radius:var(--radius-small,6px);overflow:hidden\">';\n",
 "      html += '<div style=\"padding:6px 10px;font-size:0.75rem;' +\n",
 "              'border-bottom:1px solid var(--color-border,#333a45);display:flex;align-items:center;min-height:29px\">' +\n",
 "              '<span style=\"color:var(--color-text-primary,#e8eaed);font-weight:600\">G-Code Definitions</span></div>';\n",
 "      html += '<div id=\"gref-exout\" style=\"flex:1;overflow-y:auto;min-width:0;padding:8px\">';\n",
 "      html += state.explainText.trim()\n",
 "        ? renderExplainOutput(state.explainText, exStartLine())\n",
 "        : '<div class=\"gref-empty\">' + (a.ready\n",
 "            ? 'Select a line on the left to see it explained word by word.'\n",
 "            : 'Explanations appear here.') + '</div>';\n",
 "      html += '</div></div></div>';\n",
 "      body.innerHTML = html;\n",
 "      updateRenderNote();\n",
 "      if (state.src === 'file' && state.gfile.status === 'idle') loadGcodeFile();\n",
 "      if (state.pendingJump && state.src === 'file' && state.gfile.status === 'ready') {\n",
 "        var pj = state.pendingJump;\n",
 "        state.pendingJump = null;\n",
 "        setTimeout(function () { try { window.grefJump(String(pj)); } catch (e) {} }, 0);\n",
 "      }\n",
 "    }\n",
 "\n",
 "    /* ---------------- modal context ----------------\n",
 "       What a number on a line means depends on modes set on EARLIER lines\n",
 "       of the file: G20/G21 units, G90/G91 absolute/relative, the work\n",
 "       offset G54-G59.3 (or G53 machine coordinates on the line itself),\n",
 "       G93/G94/G95 feed mode. These are read from the file up to the line\n",
 "       being explained, not from the machine, so the explanation is what\n",
 "       the line will do when the program reaches it. */\n",
 "    var MODAL_CP = 1000; // checkpoint every N lines, so long files stay quick\n",
 "    var modalMemo = { lines: null, cps: [] };\n",
 "    function modalNew() {\n",
 "      return { units: 'G21', unitsAt: 0, dist: 'G90', distAt: 0, wcs: 'G54', wcsAt: 0,\n",
 "               feed: 'G94', feedAt: 0, plane: 'G17', planeAt: 0, arc: 'G91.1', arcAt: 0,\n",
 "               motion: null, motionAt: 0, f: null, fAt: 0, spindle: 'M5', spindleAt: 0, s: null, sAt: 0,\n",
 "               g92: false, g92At: 0, tlo: false, tloAt: 0 };\n",
 "    }\n",
 "    function modalCopy(st) { var o = {}; for (var k in st) o[k] = st[k]; return o; }\n",
 "    // Applies one line's modal words to st. at = 1-based line number (or\n",
 "    // -1 for \"earlier in this text\"). Returns what the line itself adds:\n",
 "    // g53 (machine coordinates for this line only) and which modes it set.\n",
 "    function modalStep(st, line, at) {\n",
 "      var clean = String(line).replace(/\\([^)]*\\)/g, ' ').replace(/;.*$/, '')\n",
 "                              .replace(/#<[^>]*>/g, ' ').replace(/\\[[^\\]]*\\]/g, ' ');\n",
 "      var info = { g53: false, sets: false, end: false, motionHere: false, fHere: false, axes: false, axisOwner: false, raw: clean };\n",
 "      if (/^\\s*\\$/.test(clean)) return info; // $J= jogs and $ commands leave the program's modes alone\n",
 "      info.axes = /[XYZABCUVW]\\s*[+-]?(\\d|\\.\\d)/i.test(clean);\n",
 "      var fm = clean.match(/F\\s*([+-]?(?:\\d+\\.?\\d*|\\.\\d+))/i);\n",
 "      if (fm) { st.f = parseFloat(fm[1]); st.fAt = at; info.fHere = true; }\n",
 "      var sm = clean.match(/S\\s*([+-]?(?:\\d+\\.?\\d*|\\.\\d+))/i);\n",
 "      if (sm) { st.s = parseFloat(sm[1]); st.sAt = at; }\n",
 "      var re = /([GM])\\s*([+-]?\\d+(?:\\.\\d+)?)/gi, m;\n",
 "      while ((m = re.exec(clean)) !== null) {\n",
 "        var n = parseFloat(m[2]), L = m[1].toUpperCase();\n",
 "        if (L === 'M') {\n",
 "          if (n === 2 || n === 30) info.end = true;\n",
 "          else if (n === 3 || n === 4 || n === 5) { st.spindle = 'M' + n; st.spindleAt = at; }\n",
 "          continue;\n",
 "        }\n",
 "        if (n === 0 || n === 1 || n === 2 || n === 3 || n === 80 || n === 73 || n === 76 ||\n",
 "            (n >= 81 && n <= 89 && n % 1 === 0) || (n > 38 && n < 39)) {\n",
 "          st.motion = 'G' + n; st.motionAt = at; info.motionHere = true; continue;\n",
 "        }\n",
 "        // axis words on these lines are their arguments, not a move\n",
 "        if (n === 4 || n === 10 || n === 28 || n === 30 || n === 92 || n === 43.1 || n === 28.1 || n === 30.1) info.axisOwner = true;\n",
 "        if (n === 92) { st.g92 = true; st.g92At = at; }\n",
 "        else if (n === 92.1 || n === 92.2) { st.g92 = false; st.g92At = at; }\n",
 "        else if (n === 92.3) { st.g92 = true; st.g92At = at; }\n",
 "        else if (n === 43.1) { st.tlo = true; st.tloAt = at; }\n",
 "        else if (n === 49) { st.tlo = false; st.tloAt = at; }\n",
 "        var code = 'G' + (n % 1 === 0 ? String(n) : String(n));\n",
 "        if (n === 20 || n === 21) { st.units = code; st.unitsAt = at; info.sets = true; }\n",
 "        else if (n === 90 || n === 91) { st.dist = code; st.distAt = at; info.sets = true; }\n",
 "        else if (n === 90.1 || n === 91.1) { st.arc = code; st.arcAt = at; info.sets = true; }\n",
 "        else if (n === 93 || n === 94 || n === 95) { st.feed = code; st.feedAt = at; info.sets = true; }\n",
 "        else if (n === 17 || n === 18 || n === 19) { st.plane = code; st.planeAt = at; info.sets = true; }\n",
 "        else if ((n >= 54 && n <= 59 && n % 1 === 0) || n === 59.1 || n === 59.2 || n === 59.3) { st.wcs = code; st.wcsAt = at; info.sets = true; }\n",
 "        else if (n === 53) info.g53 = true;\n",
 "      }\n",
 "      return info;\n",
 "    }\n",
 "    // Program end resets most modes (Grbl/grblHAL): applied after the line.\n",
 "    function modalEnd(st, at) {\n",
 "      st.dist = 'G90'; st.distAt = at; st.wcs = 'G54'; st.wcsAt = at;\n",
 "      st.plane = 'G17'; st.planeAt = at; st.feed = 'G94'; st.feedAt = at;\n",
 "    }\n",
 "    // Modes in effect at the START of line idx (0-based) of lines.\n",
 "    function modalAt(lines, idx) {\n",
 "      if (modalMemo.lines !== lines) { modalMemo.lines = lines; modalMemo.cps = [modalNew()]; }\n",
 "      var k = Math.floor(idx / MODAL_CP), i, st;\n",
 "      while (modalMemo.cps.length <= k) {\n",
 "        var j = modalMemo.cps.length - 1;\n",
 "        st = modalCopy(modalMemo.cps[j]);\n",
 "        for (i = j * MODAL_CP; i < (j + 1) * MODAL_CP && i < lines.length; i++) {\n",
 "          if (modalStep(st, lines[i], i + 1).end) modalEnd(st, i + 1);\n",
 "        }\n",
 "        modalMemo.cps.push(st);\n",
 "      }\n",
 "      st = modalCopy(modalMemo.cps[k]);\n",
 "      for (i = k * MODAL_CP; i < idx && i < lines.length; i++) {\n",
 "        if (modalStep(st, lines[i], i + 1).end) modalEnd(st, i + 1);\n",
 "      }\n",
 "      return st;\n",
 "    }\n",
 "\n",
 "    var UNIT_WORD = { G20: 'in', G21: 'mm' };\n",
 "    var DIST_WORD = { G90: 'absolute', G91: 'relative' };\n",
 "    var FEED_WORD = { G93: 'inverse time', G94: '/min', G95: '/rev' };\n",
 "    var PLANE_WORD = { G18: 'XZ plane', G19: 'YZ plane' };\n",
 "    function modeWhere(at, what, dflt) {\n",
 "      if (at > 0) return what + ' set on line ' + at + '.';\n",
 "      if (at < 0) return what + ' set earlier in this code.';\n",
 "      return 'Not set earlier in the file: ' + dflt;\n",
 "    }\n",
 "    // badges under the line\n",
 "    function modalBadges(st, info) {\n",
 "      var u = UNIT_WORD[st.units];\n",
 "      var h = '<div class=\"gref-exline-modes\">';\n",
 "      function chip(cls, text, title) { h += '<span class=\"gref-mode ' + cls + '\" title=\"' + esc(title) + '\">' + esc(text) + '</span>'; }\n",
 "      chip(st.unitsAt ? 'set' : 'unset warn', (st.unitsAt ? '' : 'units? ') + u + ' \\u00b7 ' + st.units,\n",
 "           modeWhere(st.unitsAt, (st.units === 'G20' ? 'Inches' : 'Millimetres') + ' (' + st.units + ')',\n",
 "                     'the controller\\u2019s current units apply (G21 mm after a reset; G20 if ncSender is set to Imperial).'));\n",
 "      chip(st.distAt ? 'set' : 'unset', DIST_WORD[st.dist] + ' \\u00b7 ' + st.dist,\n",
 "           modeWhere(st.distAt, (st.dist === 'G91' ? 'Relative' : 'Absolute') + ' distance mode (' + st.dist + ')', 'absolute (G90) is the default.'));\n",
 "      if (info.g53) chip('set warn', 'machine coords \\u00b7 G53', 'G53 on this line: its coordinates are machine coordinates, ignoring work offsets (this line only).');\n",
 "      else chip(st.wcsAt ? 'set' : 'unset', st.wcs + ' work coords',\n",
 "                modeWhere(st.wcsAt, 'Work offset ' + st.wcs, 'G54 is the default.'));\n",
 "      chip(st.feedAt ? 'set' : 'unset', st.feed === 'G93' ? 'inverse time \\u00b7 G93' : u + FEED_WORD[st.feed] + ' \\u00b7 ' + st.feed,\n",
 "           modeWhere(st.feedAt, 'Feed mode ' + st.feed, 'units per minute (G94) is the default.'));\n",
 "      if (PLANE_WORD[st.plane]) chip('set', PLANE_WORD[st.plane] + ' \\u00b7 ' + st.plane, modeWhere(st.planeAt, 'Arc plane ' + st.plane, ''));\n",
 "      // what this line inherits from earlier lines, when it moves\n",
 "      if (info.axes && !info.axisOwner) {\n",
 "        var mo = st.motion;\n",
 "        if (!info.motionHere) {\n",
 "          if (!mo || mo === 'G80') chip('warn', 'no motion mode', 'No G0/G1/G2/G3 earlier in the file: the controller rejects axis words without one.');\n",
 "          else chip('warn', mo + ' carried over', 'No motion word on this line: it repeats ' + mo + ' set on line ' + (st.motionAt > 0 ? st.motionAt : '?') + '.');\n",
 "        }\n",
 "        if (mo && /^G(7[36]|8[1-9])$/.test(mo)) chip('warn', mo + ' cycle: each XY repeats it', 'A canned cycle is active (line ' + st.motionAt + '): every X/Y position runs the cycle again until G80.');\n",
 "        var feedMove = mo === 'G1' || mo === 'G2' || mo === 'G3';\n",
 "        if (feedMove && !info.fHere) {\n",
 "          if (st.f === null) chip('warn', 'no feed yet', 'No F word earlier in the file: the controller uses its current feed rate, or refuses the move.');\n",
 "          else chip('set', 'F' + st.f + ' from line ' + st.fAt, 'Feed rate carried over from line ' + st.fAt + '.');\n",
 "        }\n",
 "        if (feedMove && st.spindle === 'M5') {\n",
 "          chip('warn', st.spindleAt ? 'spindle off (M5)' : 'spindle not started',\n",
 "               st.spindleAt ? 'M5 on line ' + st.spindleAt + ' stopped the spindle before this cut.' : 'No M3/M4 earlier in the file: this cut runs with the spindle off unless something else started it.');\n",
 "        }\n",
 "        if (st.g92) chip('warn', 'G92 offset active', 'A G92 offset set on line ' + st.g92At + ' shifts these coordinates until G92.1.');\n",
 "        if (st.tlo && /Z\\s*[+-]?(\\d|\\.\\d)/i.test(info.raw || '')) chip('set', 'TLO (G43.1, line ' + st.tloAt + ')', 'Z includes the tool length offset set on line ' + st.tloAt + '.');\n",
 "      }\n",
 "      return h + '</div>';\n",
 "    }\n",
 "    // unit and coordinate type for one word's description\n",
 "    function modalNote(w, st, info, lineCmds) {\n",
 "      if (w.kind !== 'value' || !/^[A-Za-z][+-]?(\\d|\\.\\d)/.test(w.tok)) return '';\n",
 "      var L = w.tok.charAt(0).toUpperCase(), u = UNIT_WORD[st.units];\n",
 "      var setsOffsets = /\\b(G10|G92|G43\\.1)\\b/.test(lineCmds); // values are offsets, not moves\n",
 "      if ('XYZUVW'.indexOf(L) >= 0 || 'ABC'.indexOf(L) >= 0) {\n",
 "        var unit = 'ABC'.indexOf(L) >= 0 ? '\\u00b0' : ' ' + u;\n",
 "        if (setsOffsets) return unit;\n",
 "        if (info.g53) return unit + ', machine coordinates (G53)';\n",
 "        if (st.dist === 'G91') return unit + ', relative to where the tool is (G91)';\n",
 "        return unit + ', absolute in ' + st.wcs + ' work coordinates';\n",
 "      }\n",
 "      if ('IJK'.indexOf(L) >= 0) return ' ' + u + (st.arc === 'G90.1' ? ', absolute arc centre (G90.1)' : ', offset from the arc\\u2019s start');\n",
 "      if (L === 'R') return ' ' + u;\n",
 "      if (L === 'F') {\n",
 "        if (st.feed === 'G93') return ' \\u2014 inverse time: finish the move in 1/F minutes (G93)';\n",
 "        if (st.feed === 'G95') return ' ' + u + ' per spindle revolution (G95)';\n",
 "        return ' ' + u + '/min';\n",
 "      }\n",
 "      return '';\n",
 "    }\n",
 "\n",
 "    function renderExplainOutput(text, startLine) {\n",
 "      var out = '';\n",
 "      var all = text.split(/\\r?\\n/);\n",
 "      var MAX_EXPLAIN = 300;\n",
 "      var lines = all.length > MAX_EXPLAIN ? all.slice(0, MAX_EXPLAIN) : all;\n",
 "      // modes in effect where the explanation starts, read from the file\n",
 "      var srcLines = activeSrc().lines;\n",
 "      var mst = (startLine === null || startLine === undefined) ? modalNew() : modalAt(srcLines, startLine);\n",
 "      lines.forEach(function (line, li) {\n",
 "        var at = (startLine === null || startLine === undefined) ? -1 : startLine + li + 1;\n",
 "        var minfo = modalStep(mst, line, at);\n",
 "        var lineState = modalCopy(mst);\n",
 "        if (minfo.end) modalEnd(mst, at);\n",
 "        if (!line.trim()) return;\n",
 "        var wordsArr = explainLine(line);\n",
 "        var lineCmds = wordsArr.filter(function (w) { return w.kind === 'command'; }).map(function (w) { return w.tok.toUpperCase(); }).join(' ');\n",
 "        var hasNumbers = false;\n",
 "        wordsArr.forEach(function (w) {\n",
 "          var note = modalNote(w, lineState, minfo, lineCmds);\n",
 "          if (note) { w.desc += note; hasNumbers = true; }\n",
 "        });\n",
 "        var invalidCount = 0, commandCount = 0, blocked = [];\n",
 "        wordsArr.forEach(function (w) {\n",
 "          if (w.kind === 'invalid') invalidCount++;\n",
 "          if (w.kind === 'command') commandCount++;\n",
 "          if (w.entry && runsHere(w.entry) === false) blocked.push(w);\n",
 "        });\n",
 "        var fileIdx = startLine === null || startLine === undefined ? null : startLine + li;\n",
 "        var numHtml = fileIdx === null ? '' :\n",
 "          '<span style=\"color:var(--color-text-secondary,#9aa4b2);font-weight:400;margin-right:10px;user-select:none\">' + (fileIdx + 1) + '</span>';\n",
 "        var mapBtn = (fileIdx === null || state.src !== 'file' || (ED.on && !edMatchesJob())) ? '' :\n",
 "          '<button onclick=\"event.stopPropagation();grefOpenInNavigator(' + fileIdx + ')\" ' +\n",
 "          'title=\"Show this line on the Explorer map\" ' +\n",
 "          'style=\"float:right;background:transparent;border:1px solid var(--color-border,#333a45);' +\n",
 "          'color:var(--color-accent,#10b981);border-radius:4px;padding:1px 8px;cursor:pointer;font-size:0.7rem;margin-left:8px\">' +\n",
 "          '&#8982; Explorer</button>';\n",
 "        var attrs = fileIdx === null ? '' :\n",
 "          ' data-line=\"' + fileIdx + '\" onclick=\"grefExFocus(' + fileIdx + ', this)\" style=\"cursor:pointer\"' +\n",
 "          ' title=\"Click to locate line ' + (fileIdx + 1) + ' in the file\"';\n",
 "        out += '<div class=\"gref-exline\"' + attrs + '><div class=\"gref-exline-src\">' + mapBtn + numHtml + hlGcode(line.trim()) + '</div>';\n",
 "        // the modes this line runs under, read from the lines before it\n",
 "        if (hasNumbers || minfo.sets) out += modalBadges(lineState, minfo);\n",
 "        if (invalidCount > 0) {\n",
 "          var warnColor = IS_LIGHT ? '#9a6700' : '#e3b341';\n",
 "          out += '<div style=\"display:flex;gap:8px;align-items:center;padding:5px 10px;font-size:0.76rem;' +\n",
 "                 'color:' + warnColor + ';border-left:3px solid ' + warnColor + ';margin:4px 0;' +\n",
 "                 'background:rgba(227,179,65,0.08)\">&#9888; ' +\n",
 "                 (commandCount === 0\n",
 "                   ? 'This line does not appear to be G-code'\n",
 "                   : 'Parts of this line are not valid G-code') +\n",
 "                 ' &mdash; unrecognized text is marked in red below.</div>';\n",
 "        }\n",
 "        if (blocked.length > 0) {\n",
 "          var badColor = supportColor('no');\n",
 "          var firstWhy = supportFor(blocked[0].entry, MACHINE.protocol)[1];\n",
 "          out += '<div style=\"padding:5px 10px;font-size:0.76rem;color:' + badColor + ';border-left:3px solid ' + badColor +\n",
 "                 ';margin:4px 0;background:rgba(255,107,129,0.08)\">&#10007; ' +\n",
 "                 esc(CTRL_LABEL[MACHINE.protocol] + ' can\\u2019t run ' +\n",
 "                     // a parameter family is one entry: name the one on the line\n",
 "                     blocked.map(function (w) { return w.entry.category === 'params' ? w.tok : w.entry.code; }).join(', ') +\n",
 "                     (firstWhy ? ' \\u2014 ' + firstWhy : '')) + '</div>';\n",
 "        }\n",
 "        out += '<div class=\"gref-exline-words\">';\n",
 "        wordsArr.forEach(function (w) {\n",
 "          out += '<div class=\"gref-word ' + esc(w.kind) + '\">';\n",
 "          var tk = gcodeTokenKind(w.tok);\n",
 "          var tokStyle = tk ? ' style=\"color:#' + GCODE_COLORS[tk].c + (GCODE_COLORS[tk].b ? ';font-weight:600' : '') + '\"' : '';\n",
 "          if (w.kind === 'invalid') tokStyle = ' style=\"color:' + (IS_LIGHT ? '#c62839' : '#ff6b81') + '\"';\n",
 "          out += '<span class=\"gref-word-tok\"' + tokStyle + '>' + esc(w.tok) + '</span>';\n",
 "          out += '<span class=\"gref-word-desc\">' + esc(w.desc);\n",
 "          if (w.sub) out += '<br><span class=\"sub\">' + esc(w.sub) + '</span>';\n",
 "          // how the connected controller treats this word, when it isn't plain yes\n",
 "          if (w.entry && MACHINE.protocol) {\n",
 "            var sp = supportFor(w.entry, MACHINE.protocol);\n",
 "            if (sp[0] && sp[0] !== 'yes' && sp[0] !== 'plug' && sp[0] !== 'no') { // 'no' gets the line banner\n",
 "              out += '<br><span class=\"sub\" style=\"color:' + supportColor(sp[0]) + '\">' +\n",
 "                     SUPPORT_LOOK[sp[0]].sym + ' ' + esc(CTRL_LABEL[MACHINE.protocol] + ': ' + (sp[1] || SUPPORT_LOOK[sp[0]].word)) + '</span>';\n",
 "            }\n",
 "          }\n",
 "          out += '</span></div>';\n",
 "        });\n",
 "        out += '</div></div>';\n",
 "      });\n",
 "      if (all.length > MAX_EXPLAIN) {\n",
 "        out += '<div class=\"gref-empty\">Explained the first ' + MAX_EXPLAIN + ' of ' + all.length + ' selected lines.</div>';\n",
 "      }\n",
 "      return out || '<div class=\"gref-empty\">Nothing to explain yet.</div>';\n",
 "    }\n",
 "\n",
 "    // The category column, styled after ncSender's Settings sidebar: the\n",
 "    // selected item is filled (tinted with its category colour), the rest\n",
 "    // are plain rows. Colours are inline: the dialog lives in ncSender's\n",
 "    // main document, whose button styling would otherwise win.\n",
 "    function renderChips(counts) {\n",
 "      var el = document.getElementById('gref-catnav');\n",
 "      if (!el) return;\n",
 "      counts = counts || {};\n",
 "      el.innerHTML = CATEGORIES.map(function (c) {\n",
 "        var active = state.category === c.id;\n",
 "        var col = IS_LIGHT ? c.light : c.dark;\n",
 "        var n = counts[c.id] || 0;\n",
 "        var style = active\n",
 "          ? 'background:' + col + '26;border:1px solid ' + col + '70;color:var(--color-text-primary,#e8eaed);font-weight:600;'\n",
 "          : 'background:transparent;border:1px solid transparent;color:var(--color-text-secondary,#9aa4b2);font-weight:500;';\n",
 "        return '<button class=\"gref-cat\" type=\"button\" style=\"' + style + '\"' +\n",
 "               (active ? ' data-active=\"1\" aria-current=\"true\"' : '') +\n",
 "               (n === 0 && !active ? ' data-empty=\"1\"' : '') +\n",
 "               ' onclick=\"grefSetCategory(&quot;' + c.id + '&quot;)\">' +\n",
 "               '<span class=\"gref-cat-dot\" style=\"background:' + col + '\"></span>' +\n",
 "               '<span class=\"gref-cat-label\">' + esc(c.label) + '</span>' +\n",
 "               '<span class=\"gref-cat-n\">' + n + '</span></button>';\n",
 "      }).join('');\n",
 "    }\n",
 "\n",
 "    function styleTab(el, active, visible) {\n",
 "      // native ncSender tab look: transparent, icon + label, accent\n",
 "      // underline on the active tab (inline styles beat host button CSS)\n",
 "      el.style.display = visible === false ? 'none' : 'inline-flex';\n",
 "      el.style.alignItems = 'center';\n",
 "      el.style.gap = '7px';\n",
 "      el.style.padding = '11px 14px';\n",
 "      el.style.background = 'transparent';\n",
 "      el.style.border = 'none';\n",
 "      el.style.borderRadius = '0';\n",
 "      el.style.cursor = 'pointer';\n",
 "      el.style.fontSize = '0.9rem';\n",
 "      el.style.marginBottom = '-1px'; // underline sits on the bar's border\n",
 "      el.style.borderBottom = active\n",
 "        ? '2px solid var(--color-accent, #10b981)'\n",
 "        : '2px solid transparent';\n",
 "      el.style.color = active\n",
 "        ? 'var(--color-text-primary, #e8eaed)'\n",
 "        : 'var(--color-text-secondary, #9aa4b2)';\n",
 "      el.style.fontWeight = active ? '600' : '400';\n",
 "      el.style.opacity = '1';\n",
 "      try {\n",
 "        var ic = el.querySelector ? el.querySelector('.gref-tab-ic') : null;\n",
 "        if (ic) ic.style.color = active ? 'var(--color-accent, #10b981)' : 'inherit';\n",
 "      } catch (e) {}\n",
 "    }\n",
 "\n",
 "    var MANUAL_URL = 'https://siganberg.github.io/ncSender.manual/';\n",
 "\n",
 "    // ---- G-code Navigator pane (merged plugin) ----\n",
 "    // NAV_MARKUP / NAV_SCRIPT are injected by the build from\n",
 "    // build/navigator-panel.html. The navigator renders ONCE into #gn-host\n",
 "    // on first tab activation and persists (hidden) across tab switches so\n",
 "    // traced contours / analysis state survive. Its script is one strict\n",
 "    // IIFE with gn-prefixed ids and --gn-* CSS vars, so it coexists with\n",
 "    // the reference dialog without collisions.\n",
 "    var NAV_MARKUP = [\n",
 " \"<style>\\n\",\n",
 " \"  :root {\\n\",\n",
 " \"    --gn-bg: #1e1e1e;\\n\",\n",
 " \"    --gn-panel: #252526;\\n\",\n",
 " \"    --gn-border: #3c3c3c;\\n\",\n",
 " \"    --gn-text: #d4d4d4;\\n\",\n",
 " \"    --gn-accent: #569cd6;\\n\",\n",
 " \"    --gn-rapid: #ff8c00;\\n\",\n",
 " \"    --gn-feed: #4ec9b0;\\n\",\n",
 " \"    --gn-hull: #c586c0;\\n\",\n",
 " \"    --gn-danger: #f14c4c;\\n\",\n",
 " \"    --gn-jobstart: #43a047;\\n\",\n",
 " \"    /* gSender-style \\\"already executed\\\" gray for traced G-code */\\n\",\n",
 " \"    --gn-traced: #8c8c8c;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  body.theme-light {\\n\",\n",
 " \"    --gn-bg: #f8f8f8;\\n\",\n",
 " \"    --gn-panel: #ffffff;\\n\",\n",
 " \"    --gn-border: #d0d0d0;\\n\",\n",
 " \"    --gn-text: #1e1e1e;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  /* The host plugin dialog (.plugin-dialog-container in PluginDialog.vue)\\n\",\n",
 " \"     is width:auto — it sizes to its content, and the showDialog 'size'\\n\",\n",
 " \"     option is not applied to plugin dialogs at all. So the plugin content\\n\",\n",
 " \"     itself must declare the window size. 75vw wide; map height budgeted so\\n\",\n",
 " \"     header + tabs + status + legend fit inside the host's 85vh max-height\\n\",\n",
 " \"     without forcing the content scrollbar. */\\n\",\n",
 " \"  #gn-root { font-family: -apple-system, Segoe UI, sans-serif; color: var(--gn-text); font-size: 13px;\\n\",\n",
 " \"    /* hosted as a tab: fill the host pane; the map flexes to the space */\\n\",\n",
 " \"    width: 100%; max-width: none; flex: 1 1 auto; min-height: 0;\\n\",\n",
 " \"    display: flex; flex-direction: column; padding: 0 12px 10px; }\\n\",\n",
 " \"  #gn-header-strip { display: flex; align-items: center; gap: 10px; min-height: 22px; margin: 2px 0 5px; flex: 0 0 auto; }\\n\",\n",
 " \"  #gn-root * { box-sizing: border-box; }\\n\",\n",
 " \"  /* High-contrast selection color used for the selected vertex + list row */\\n\",\n",
 " \"  :root { --gn-select: #ffd400; }\\n\",\n",
 " \"  .gn-layout { position: relative; flex: 1 1 auto; min-height: 0; display: flex; gap: 14px; }\\n\",\n",
 " \"  .gn-map-col { min-width: 0; display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; }\\n\",\n",
 " \"  /* The map column is the sole height authority. The controls column is\\n\",\n",
 " \"     ABSOLUTELY positioned against the layout box (whose height comes only\\n\",\n",
 " \"     from the in-flow map column), pinned top:0/bottom:0 — its edges track\\n\",\n",
 " \"     the map exactly without contributing to layout height. (The previous\\n\",\n",
 " \"     height:0 + stretch attempt failed: an explicit height disables\\n\",\n",
 " \"     stretch, collapsing the column.) The map column reserves the width. */\\n\",\n",
 " \"  .gn-controls-col {\\n\",\n",
 " \"    /* flex sibling of the map column: top and bottom edges align with the\\n\",\n",
 " \"       rendering window (map + legend) automatically */\\n\",\n",
 " \"    flex: 0 0 296px; width: 296px;\\n\",\n",
 " \"    display: flex; flex-direction: column; min-height: 0;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  /* Upper controls scroll; the JOG & ZERO box stays pinned and always\\n\",\n",
 " \"     visible at the bottom of the column. */\\n\",\n",
 " \"  .gn-controls-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding-right: 2px; scrollbar-width: thin; }\\n\",\n",
 " \"  .gn-controls-col > #gn-jog-box { flex: 0 0 auto; margin-top: 7px; margin-bottom: 0; }\\n\",\n",
 " \"  .gn-map-wrap {\\n\",\n",
 " \"    border: 1px solid var(--gn-border); border-radius: 4px; background: var(--gn-panel);\\n\",\n",
 " \"    overflow: hidden; position: relative; flex: 1 1 auto;\\n\",\n",
 " \"    /* hosted: the map takes whatever the tab gives it */\\n\",\n",
 " \"    height: auto; min-height: 260px;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-map-wrap svg {\\n\",\n",
 " \"    display: block; width: 100%; height: 100%; cursor: crosshair;\\n\",\n",
 " \"    user-select: none; -webkit-user-select: none; touch-action: none;\\n\",\n",
 " \"    /* Promote to its own compositing layer: fixes iPad Safari failing to\\n\",\n",
 " \"       repaint the SVG during zoom/pan transform updates. */\\n\",\n",
 " \"    transform: translateZ(0); will-change: transform;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-fit-btn {\\n\",\n",
 " \"    position: absolute; top: 8px; right: 8px; z-index: 2;\\n\",\n",
 " \"    padding: 4px 10px; font-size: 11px; border-radius: 3px; cursor: pointer;\\n\",\n",
 " \"    background: var(--gn-bg); color: var(--gn-text); border: 1px solid var(--gn-border); opacity: 0.85;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-fit-btn:hover { border-color: var(--gn-accent); opacity: 1; }\\n\",\n",
 " \"  .gn-zoom-hint {\\n\",\n",
 " \"    position: absolute; bottom: 6px; left: 8px; z-index: 2; font-size: 10px; opacity: 0.55; pointer-events: none;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-field { margin-bottom: 6px; }\\n\",\n",
 " \"  .gn-field label { display: block; margin-bottom: 3px; opacity: 0.8; font-size: 12px; }\\n\",\n",
 " \"  .gn-field input[type=number], .gn-field input[type=text] {\\n\",\n",
 " \"    width: 100%; padding: 5px 7px; background: var(--gn-bg); color: var(--gn-text);\\n\",\n",
 " \"    border: 1px solid var(--gn-border); border-radius: 3px;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-row { display: flex; gap: 8px; }\\n\",\n",
 " \"  .gn-row > * { flex: 1; }\\n\",\n",
 " \"  .gn-btn {\\n\",\n",
 " \"    padding: 6px 12px; border-radius: 3px; border: 1px solid var(--gn-border); cursor: pointer;\\n\",\n",
 " \"    background: var(--gn-panel); color: var(--gn-text); font-size: 12px; width: 100%; margin-bottom: 5px;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-btn:hover { border-color: var(--gn-accent); }\\n\",\n",
 " \"  .gn-actions-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px; }\\n\",\n",
 " \"  /* one line each, short labels (the tooltips say what each does); !important\\n\",\n",
 " \"     beats the host dialog's own button padding */\\n\",\n",
 " \"  .gn-actions-grid .gn-btn { margin: 0; padding: 6px 6px !important; font-size: 12.5px; white-space: nowrap;\\n\",\n",
 " \"    overflow: hidden; text-overflow: ellipsis; line-height: 1.2; min-height: 0 !important; }\\n\",\n",
 " \"  .gn-btn.primary { background: var(--gn-accent); color: #fff; border-color: var(--gn-accent); }\\n\",\n",
 " \"  .gn-btn.danger { background: transparent; border-color: var(--gn-danger); color: var(--gn-danger); }\\n\",\n",
 " \"  /* !important: the host plugin dialog applies its own teal styling to\\n\",\n",
 " \"     button elements inside plugin content (same issue as the old tabs). */\\n\",\n",
 " \"  .gn-btn.yellow { background: var(--gn-select) !important; border-color: var(--gn-select) !important; color: #1e1e1e !important; font-weight: 600; }\\n\",\n",
 " \"  .gn-btn.pink { background: var(--gn-hull) !important; border-color: var(--gn-hull) !important; color: #1e1e1e !important; font-weight: 600; }\\n\",\n",
 " \"  .gn-analysis-row {\\n\",\n",
 " \"    font-size: 12px; font-family: Consolas, monospace; padding: 2px 0;\\n\",\n",
 " \"    user-select: text !important; -webkit-user-select: text !important;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  /* Click-to-copy chips: hover makes the affordance obvious, click copies. */\\n\",\n",
 " \"  .gn-copy {\\n\",\n",
 " \"    cursor: copy; padding: 1px 4px; border-radius: 4px;\\n\",\n",
 " \"    border-bottom: 1px dashed rgba(255,255,255,0.35);\\n\",\n",
 " \"    transition: background 0.12s, border-color 0.12s;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-copy:hover { background: rgba(86,156,214,0.28); border-bottom-color: var(--gn-accent); }\\n\",\n",
 " \"  .gn-copy.copied { background: rgba(53,196,143,0.4); border-bottom-color: #35c48f; }\\n\",\n",
 " \"  .gn-btn:disabled { opacity: 0.4; cursor: not-allowed; }\\n\",\n",
 " \"  .gn-panel-box {\\n\",\n",
 " \"    border: 1px solid var(--gn-border); border-radius: 4px; padding: 8px; margin-bottom: 7px; background: var(--gn-panel);\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-mono { font-family: Consolas, monospace; font-size: 11px; white-space: pre-wrap; word-break: break-all; max-height: 120px; overflow-y: auto; }\\n\",\n",
 " \"  .gn-note { font-size: 11px; opacity: 0.75; margin-top: 4px; }\\n\",\n",
 " \"  .gn-warn { color: #dcbf3c; font-size: 11px; margin-top: 4px; }\\n\",\n",
 " \"  .gn-error { color: var(--gn-danger); font-size: 12px; margin-top: 6px; }\\n\",\n",
 " \"  /* wraps onto a second row when narrow instead of breaking each label */\\n\",\n",
 " \"  /* the layer list floats over the map's left side as one column, like\\n\",\n",
 " \"     ncSender's own Laser / Machine / Zones toggles, so the map gets the\\n\",\n",
 " \"     tab's full height; Fit keeps the drawing clear of it (legendInset) */\\n\",\n",
 " \"  .gn-legend { position: absolute; top: 8px; left: 8px; z-index: 2;\\n\",\n",
 " \"    display: flex; flex-direction: column; align-items: flex-start; gap: 3px;\\n\",\n",
 " \"    font-size: 11.5px; padding: 6px 6px; border-radius: 6px;\\n\",\n",
 " \"    background: rgba(20, 23, 28, 0.78); border: 1px solid var(--gn-border);\\n\",\n",
 " \"    max-height: calc(100% - 40px); overflow-y: auto; scrollbar-width: thin; }\\n\",\n",
 " \"  body.theme-light .gn-legend { background: rgba(255, 255, 255, 0.85); }\\n\",\n",
 " \"  .gn-legend span { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }\\n\",\n",
 " \"  .gn-legend #gn-zfilter-wrap { flex-direction: column; align-items: flex-start !important; gap: 2px !important;\\n\",\n",
 " \"    margin-top: 4px; padding: 4px 4px 0; border-top: 1px solid var(--gn-border); }\\n\",\n",
 " \"  .gn-legend #gn-zfilter { width: 120px !important; }\\n\",\n",
 " \"  .gn-legend #gn-power-note, .gn-legend #gn-depth-note { margin-left: 0 !important; padding: 0 4px; }\\n\",\n",
 " \"  /* Portrait screens (ncSender's 1080x1920 kiosk): the map on top at full\\n\",\n",
 " \"     width, the three control boxes side by side beneath it - like\\n\",\n",
 " \"     ncSender's own portrait layout - instead of a tall, narrow map. */\\n\",\n",
 " \"  @media (orientation: portrait) {\\n\",\n",
 " \"    .gn-layout { flex-direction: column; gap: 8px; }\\n\",\n",
 " \"    .gn-controls-col { flex: 0 0 auto; width: auto; max-height: 36vh; }\\n\",\n",
 " \"    /* line check | creep & contour | jog (the jog box sits inside the\\n\",\n",
 " \"       scrolling column, so all three are its grid cells) */\\n\",\n",
 " \"    .gn-controls-scroll { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 272px;\\n\",\n",
 " \"                          gap: 8px; align-items: start; padding-right: 0; }\\n\",\n",
 " \"    .gn-controls-scroll > .gn-panel-box { margin: 0; }\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-legend-item { cursor: pointer; user-select: none; -webkit-user-select: none; border-radius: 4px; padding: 1px 4px; }\\n\",\n",
 " \"  .gn-legend-item:hover { background: rgba(255,255,255,0.08); }\\n\",\n",
 " \"  .gn-legend-item.gn-layer-off { opacity: 0.32; text-decoration: line-through; }\\n\",\n",
 " \"  .gn-progress { height: 6px; background: rgba(255,255,255,0.12); border-radius: 3px; overflow: hidden; }\\n\",\n",
 " \"  .gn-progress-fill { height: 100%; width: 0%; background: var(--gn-hull); border-radius: 3px; transition: width 0.25s ease; }\\n\",\n",
 " \"  /* Jog cluster styled after ncSender's own jog widget: dark gray rounded\\n\",\n",
 " \"     buttons on black, red stop square, teal only on the ACTIVE step pill\\n\",\n",
 " \"     and the \\\"Hold\\\" sublabels. Every colour is !important because the host\\n\",\n",
 " \"     plugin dialog applies its own teal styling to button elements inside\\n\",\n",
 " \"     plugin content (same bleed as .gn-btn.yellow/.pink). Layout: one\\n\",\n",
 " \"     shared 4-column rhythm so pills, pad, Z column, and zero buttons all\\n\",\n",
 " \"     share widths and margins. */\\n\",\n",
 " \"  .gn-view-tab {\\n\",\n",
 " \"    border: none !important; background: #262b36 !important; color: #aeb4bf !important;\\n\",\n",
 " \"    border-radius: 8px 8px 0 0 !important; padding: 6px 14px !important; cursor: pointer;\\n\",\n",
 " \"    font-size: 12px; box-shadow: none !important;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-view-tab:hover { background: #2f3542 !important; }\\n\",\n",
 " \"  .gn-view-tab.gn-tab-active { background: #2fc49b !important; color: #0d2a23 !important; font-weight: 700; }\\n\",\n",
 " \"  .gn-jog-cluster { width: fit-content; margin: 0 auto; display: flex; flex-direction: column; gap: 5px; }\\n\",\n",
 " \"  .gn-jog-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }\\n\",\n",
 " \"  .gn-jog-btn {\\n\",\n",
 " \"    height: 40px;\\n\",\n",
 " \"    border: none !important; background: #262b36 !important; color: #dfe3ea !important;\\n\",\n",
 " \"    border-radius: 10px !important; cursor: pointer; font-size: 13px; font-weight: 600;\\n\",\n",
 " \"    padding: 0 !important; touch-action: none; user-select: none; -webkit-user-select: none;\\n\",\n",
 " \"    box-shadow: none !important;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-jog-btn:hover { background: #2f3542 !important; }\\n\",\n",
 " \"  .gn-jog-btn:active, .gn-jog-btn.gn-jogging { background: #3a4252 !important; }\\n\",\n",
 " \"  .gn-jog-stop { background: #d84b4b !important; color: #fff !important; font-size: 15px; }\\n\",\n",
 " \"  .gn-jog-stop:hover { background: #e35c5c !important; }\\n\",\n",
 " \"  .gn-step-pill {\\n\",\n",
 " \"    height: 28px; border: none !important; background: #262b36 !important; color: #aeb4bf !important;\\n\",\n",
 " \"    border-radius: 999px !important; cursor: pointer; font-size: 12px; padding: 0 !important;\\n\",\n",
 " \"    touch-action: none; user-select: none; -webkit-user-select: none; box-shadow: none !important;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-step-pill:hover { background: #2f3542 !important; }\\n\",\n",
 " \"  .gn-step-pill.gn-step-active { background: #2fc49b !important; color: #0d2a23 !important; font-weight: 700; }\\n\",\n",
 " \"  .gn-feed-select {\\n\",\n",
 " \"    background: #262b36 !important; color: #dfe3ea !important; border: 1px solid #3a4252 !important;\\n\",\n",
 " \"    border-radius: 8px !important; padding: 4px 6px; font-size: 12px;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-zero-row .gn-hold-zero { grid-column: span 2; }\\n\",\n",
 " \"  .gn-hold-zero {\\n\",\n",
 " \"    border: none !important; background: #262b36 !important; color: #dfe3ea !important;\\n\",\n",
 " \"    border-radius: 10px !important; cursor: pointer; padding: 5px 0 4px !important;\\n\",\n",
 " \"    position: relative; overflow: hidden;\\n\",\n",
 " \"    display: flex; flex-direction: column; align-items: center; gap: 1px;\\n\",\n",
 " \"    touch-action: none; user-select: none; -webkit-user-select: none; box-shadow: none !important;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-hold-zero:hover { background: #2f3542 !important; }\\n\",\n",
 " \"  .gn-zero-label { font-size: 13px; font-weight: 700; position: relative; z-index: 1; }\\n\",\n",
 " \"  .gn-zero-sub { font-size: 10px; color: #2fc49b; font-weight: 600; position: relative; z-index: 1; }\\n\",\n",
 " \"  .gn-hold-zero::before {\\n\",\n",
 " \"    content: ''; position: absolute; inset: 0; background: rgba(47,196,155,0.35);\\n\",\n",
 " \"    transform: scaleX(0); transform-origin: left; z-index: 0;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  .gn-hold-zero.gn-holding::before { transform: scaleX(1); transition: transform 0.7s linear; }\\n\",\n",
 " \"  .gn-hold-zero.gn-zeroed { background: #2fc49b !important; }\\n\",\n",
 " \"  .gn-hold-zero.gn-zeroed .gn-zero-label, .gn-hold-zero.gn-zeroed .gn-zero-sub { color: #0d2a23; }\\n\",\n",
 " \"  .gn-swatch { width: 10px; height: 10px; border-radius: 2px; display: inline-block; }\\n\",\n",
 " \"  .gn-checkbox-row { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; }\\n\",\n",
 " \"  /* Custom context menu (native menus are suppressed app-wide by ncSender,\\n\",\n",
 " \"     matching its own TransformContextMenu pattern) */\\n\",\n",
 " \"  #gn-ctx-menu {\\n\",\n",
 " \"    position: fixed; z-index: 99999; display: none; min-width: 190px;\\n\",\n",
 " \"    background: var(--gn-panel); border: 1px solid var(--gn-border);\\n\",\n",
 " \"    border-radius: 8px; padding: 4px; box-shadow: 0 10px 30px rgba(0,0,0,0.45);\\n\",\n",
 " \"  }\\n\",\n",
 " \"  #gn-ctx-menu .gn-ctx-item {\\n\",\n",
 " \"    padding: 8px 12px; border-radius: 5px; cursor: pointer; font-size: 12.5px;\\n\",\n",
 " \"    color: var(--gn-text); white-space: nowrap;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  #gn-ctx-menu .gn-ctx-item:hover { background: rgba(86,156,214,0.18); }\\n\",\n",
 " \"  /* Styled confirmation card, matching ncSender's own Trace Outline dialog\\n\",\n",
 " \"     (dark rounded card, orange primary action) instead of window.confirm. */\\n\",\n",
 " \"  #gn-confirm-overlay {\\n\",\n",
 " \"    position: fixed; inset: 0; z-index: 100000; display: none;\\n\",\n",
 " \"    background: rgba(0,0,0,0.45); align-items: center; justify-content: center;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  #gn-confirm-card {\\n\",\n",
 " \"    background: var(--gn-panel); border: 1px solid var(--gn-border);\\n\",\n",
 " \"    border-radius: 14px; padding: 20px 22px; max-width: 440px; width: 90%;\\n\",\n",
 " \"    box-shadow: 0 18px 60px rgba(0,0,0,0.55);\\n\",\n",
 " \"  }\\n\",\n",
 " \"  #gn-confirm-title { font-size: 16px; font-weight: 700; margin-bottom: 12px; }\\n\",\n",
 " \"  #gn-confirm-body { font-size: 13px; line-height: 1.5; }\\n\",\n",
 " \"  #gn-confirm-body .gn-note { margin-top: 10px; }\\n\",\n",
 " \"  .gn-confirm-btns { display: flex; gap: 10px; justify-content: flex-end; margin-top: 18px; }\\n\",\n",
 " \"  .gn-confirm-btns .gn-btn { width: auto; margin: 0; padding: 9px 22px; border-radius: 8px; }\\n\",\n",
 " \"  .gn-btn.orange { background: #f0a030 !important; border-color: #f0a030 !important; color: #1e1e1e !important; font-weight: 700; }\\n\",\n",
 " \"  #gn-ctx-menu .gn-ctx-coords {\\n\",\n",
 " \"    padding: 6px 12px 4px; font-size: 11px; opacity: 0.6;\\n\",\n",
 " \"    border-bottom: 1px solid var(--gn-border); margin-bottom: 3px;\\n\",\n",
 " \"    font-family: Consolas, monospace;\\n\",\n",
 " \"  }\\n\",\n",
 " \"<\\/style>\\n\",\n",
 " \"\\n\",\n",
 " \"<div id=\\\"gn-root\\\">\\n\",\n",
 " \"  <div id=\\\"gn-header-strip\\\">\\n\",\n",
 " \"    <span id=\\\"gn-status\\\" class=\\\"gn-note\\\" style=\\\"margin:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex:1 1 auto; min-width:0;\\\"><\\/span>\\n\",\n",
 " \"    <span id=\\\"gn-view-tabs\\\" style=\\\"display:none; align-items:center; gap:6px; flex:0 0 auto;\\\">\\n\",\n",
 " \"      <span id=\\\"gn-rotary-badge\\\" style=\\\"font-size:12px; font-weight:700; color:#2fc49b;\\\" title=\\\"A-axis motion detected in this file &mdash; rendering as unwrapped X&ndash;A instead of flat XY\\\">&#8635; Rotary (A-axis)<\\/span>\\n\",\n",
 " \"      <span id=\\\"gn-rotary-dia-wrap\\\" style=\\\"display:inline-flex; align-items:center; gap:4px; margin-left:6px;\\\">\\n\",\n",
 " \"        <span style=\\\"font-size:12px; opacity:0.85;\\\" title=\\\"Stock diameter: scales A degrees to true surface distance so the unwrapped view has real proportions. Leave 0 to plot raw degrees.\\\">&Oslash; stock (<span class=\\\"gn-u-len\\\">mm",
 "<\\/span>)\",\n",
 " \"<\\/span>\\n\",\n",
 " \"        <input type=\\\"number\\\" id=\\\"gn-rotary-dia\\\" min=\\\"0\\\" step=\\\"1\\\" value=\\\"0\\\" style=\\\"width:60px;\\\" />\\n\",\n",
 " \"      <\\/span>\\n\",\n",
 " \"    <\\/span>\\n\",\n",
 " \"  <\\/div>\\n\",\n",
 " \"\\n\",\n",
 " \"  <div class=\\\"gn-layout\\\">\\n\",\n",
 " \"    <div class=\\\"gn-map-col\\\">\\n\",\n",
 " \"      <div class=\\\"gn-map-wrap\\\">\\n\",\n",
 " \"        <button class=\\\"gn-fit-btn\\\" id=\\\"gn-line-fit\\\">&#8689; Fit<\\/button>\\n\",\n",
 " \"        <div class=\\\"gn-zoom-hint\\\">scroll / pinch = zoom &middot; drag = pan &middot; drag marker = creep &middot; click = select &middot; hold-click / right-click = set point &middot; touch long-press = menu<\\/div>\\n\",\n",
 " \"        <svg id=\\\"gn-line-svg\\\"><\\/svg>\\n\",\n",
 " \"        <div class=\\\"gn-legend\\\" id=\\\"gn-legend\\\">\\n\",\n",
 " \"          <span class=\\\"gn-legend-item\\\" data-layer=\\\"rapid\\\" title=\\\"Click to hide/show this layer\\\"><i class=\\\"gn-swatch\\\" style=\\\"background:var(--gn-rapid)\\\"><\\/i>Rapid (G0)<\\/span>\\n\",\n",
 " \"          <span class=\\\"gn-legend-item\\\" data-layer=\\\"feed\\\" title=\\\"Click to hide/show this layer\\\"><i class=\\\"gn-swatch\\\" style=\\\"background:var(--gn-feed)\\\"><\\/i>Feed (G1/2/3)<\\/span>\\n\",\n",
 " \"          <span class=\\\"gn-legend-item\\\" data-layer=\\\"selline\\\" title=\\\"Click to hide/show this layer\\\"><i class=\\\"gn-swatch\\\" style=\\\"background:var(--gn-accent)\\\"><\\/i>Selected line<\\/span>\\n\",\n",
 " \"          <span class=\\\"gn-legend-item\\\" data-layer=\\\"contour\\\" title=\\\"Click to hide/show this layer\\\"><i class=\\\"gn-swatch\\\" style=\\\"background:var(--gn-hull)\\\"><\\/i>Outer contour<\\/span>\\n\",\n",
 " \"          <span class=\\\"gn-legend-item\\\" data-layer=\\\"jobstart\\\" title=\\\"Click to hide/show this layer\\\"><i class=\\\"gn-swatch\\\" style=\\\"background:var(--gn-jobstart)\\\"><\\/i>Job start<\\/span>\\n\",\n",
 " \"          <span class=\\\"gn-legend-item\\\" data-layer=\\\"jobend\\\" title=\\\"Click to hide/show this layer\\\"><i class=\\\"gn-swatch\\\" style=\\\"background:var(--gn-danger)\\\"><\\/i>Job end<\\/span>\\n\",\n",
 " \"          <span class=\\\"gn-legend-item\\\" data-layer=\\\"selpoint\\\" title=\\\"Click to hide/show this layer\\\"><i class=\\\"gn-swatch\\\" style=\\\"background:var(--gn-select)\\\"><\\/i>Selected point<\\/span>\\n\",\n",
 " \"          <span class=\\\"gn-legend-item\\\" data-layer=\\\"spindle\\\" title=\\\"Click to hide/show this layer\\\"><i class=\\\"gn-swatch\\\" style=\\\"background:rgba(255,255,255,0.75)\\\"><\\/i>Spindle<\\/span>\\n\",\n",
 " \"          <span id=\\\"gn-zfilter-wrap\\\" style=\\\"display:none; align-items:center; gap:6px;\\\" title=\\\"Hide moves that stay above this Z. Filters the display only (some CAM never emits rapids but still lifts Z between cuts) - the traced cont",
 "our is \",\n",
 " \"unaffected.\\\"><span style=\\\"white-space:nowrap;\\\">Z &#8804; <b id=\\\"gn-zfilter-val\\\">off<\\/b><\\/span><input type=\\\"range\\\" id=\\\"gn-zfilter\\\" style=\\\"width:130px;\\\" /><\\/span>\\n\",\n",
 " \"          <span class=\\\"gn-legend-item\\\" data-layer=\\\"moves\\\" id=\\\"gn-moves-item\\\" style=\\\"display:none;\\\" title=\\\"Hairline overlay of every move on top of the power shading, so lines stay visible and clickable\\\"><i class=\\\"gn-swatch\\\" st",
 "yle=\\\"backgroun\",\n",
 " \"d:#c8d2dc\\\"><\\/i>Moves<\\/span>\\n\",\n",
 " \"          <span id=\\\"gn-power-note\\\" style=\\\"display:none; font-size:11px; opacity:0.75; margin-left:4px;\\\" title=\\\"Feed lines are shaded by commanded S: faint/invisible = laser off or low power, solid = full power\\\">&#9673;&nbsp;shaded b",
 "y power \",\n",
 " \"(S)<\\/span>\\n\",\n",
 " \"          <span id=\\\"gn-depth-note\\\" style=\\\"display:none; font-size:11px; opacity:0.75; margin-left:4px;\\\" title=\\\"Feed lines are tinted by Z depth: lighter = shallower pass, darker = deeper pass\\\">&#9673;&nbsp;tinted by depth (Z)<\\/span",
 ">\\n",
 "\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"      <\\/div>\\n\",\n",
 " \"    <\\/div>\\n\",\n",
 " \"    <div class=\\\"gn-controls-col\\\">\\n\",\n",
 " \"      <div class=\\\"gn-controls-scroll\\\">\\n\",\n",
 " \"      <div class=\\\"gn-panel-box\\\">\\n\",\n",
 " \"        <div class=\\\"gn-field\\\">\\n\",\n",
 " \"          <label style=\\\"display:flex;align-items:center;justify-content:space-between;\\\"><span>Line to check (selects it on the map)<\\/span><a href=\\\"#\\\" style=\\\"color:var(--gn-accent);font-size:11px;text-decoration:none;\\\" title=\\\"Expla",
 "in this li\",\n",
 " \"ne word by word in the G-code tab\\\" onclick=\\\"window.grefExplainLineNum&amp;&amp;window.grefExplainLineNum(document.getElementById(&quot;gn-line-input&quot;).value);return false;\\\">G-code &#8599;<\\/a><\\/label>\\n\",\n",
 " \"          <input type=\\\"number\\\" id=\\\"gn-line-input\\\" min=\\\"1\\\" value=\\\"1\\\" />\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div id=\\\"gn-analysis-box\\\" style=\\\"display:none; margin-top:8px;\\\">\\n\",\n",
 " \"          <div class=\\\"gn-note\\\" style=\\\"margin-bottom:4px;\\\">LINE ANALYSIS:<\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-analysis-row\\\" id=\\\"gn-an-gcode\\\"><\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-analysis-row\\\" id=\\\"gn-an-start\\\"><\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-analysis-row\\\" id=\\\"gn-an-point\\\"><\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-analysis-row\\\" id=\\\"gn-an-end\\\"><\\/div>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-actions-grid\\\" style=\\\"margin:8px 0 0;\\\">\\n\",\n",
 " \"        <button class=\\\"gn-btn\\\" id=\\\"gn-sfl-btn\\\" style=\\\"background:#7a5a1e; border-color:#8a6a2e;\\\" title=\\\"Start the loaded job from the selected line using ncSender's resume engine: safe-Z retract, tool check, XY pre-position, spindl",
 "e spin-up\",\n",
 " \", approach + controlled plunge. You review the sequence before anything moves.\\\">Start from<\\/button>\\n\",\n",
 " \"        <button class=\\\"gn-btn\\\" id=\\\"gn-retract-btn\\\" title=\\\"Raises Z to the safe height (app setting or custom below). Also applied before Trace Outline and Rapid to Point when the checkbox is on.\\\">Safe Z<\\/button>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-checkbox-row\\\" style=\\\"margin-top:8px;\\\">\\n\",\n",
 " \"          <input type=\\\"checkbox\\\" id=\\\"gn-raisez\\\" checked />\\n\",\n",
 " \"          <label for=\\\"gn-raisez\\\" style=\\\"margin:0;\\\" title=\\\"Applies to both Trace Outline and Rapid to Point, including map-menu rapids.\\\">Raise Z to safe height first<\\/label>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-checkbox-row\\\" style=\\\"margin-bottom:0;\\\">\\n\",\n",
 " \"          <input type=\\\"checkbox\\\" id=\\\"gn-preset-z-toggle\\\" />\\n\",\n",
 " \"          <label for=\\\"gn-preset-z-toggle\\\" style=\\\"margin:0;\\\" title=\\\"Used instead of the app's Safe Z Retract Height setting everywhere in this panel.\\\">Custom safe height (<span class=\\\"gn-u-len\\\">mm<\\/span>, machine coords)<\\/label>",
 "\\n",
 "\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-field\\\" id=\\\"gn-preset-z-field\\\" style=\\\"display:none; margin:6px 0 0;\\\">\\n\",\n",
 " \"          <input type=\\\"number\\\" id=\\\"gn-preset-z-input\\\" step=\\\"0.5\\\" value=\\\"10\\\" />\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"                <div id=\\\"gn-sfl-panel\\\" style=\\\"display:none; margin-top:8px; border-top:1px solid var(--gn-border); padding-top:8px;\\\">\\n\",\n",
 " \"          <div class=\\\"gn-note\\\" id=\\\"gn-sfl-title\\\" style=\\\"margin-bottom:4px;\\\">RESUME FROM LINE<\\/div>\\n\",\n",
 " \"          <div id=\\\"gn-sfl-warnings\\\" style=\\\"font-size:11.5px; color:#e9c46a; margin-bottom:6px;\\\"><\\/div>\\n\",\n",
 " \"          <div id=\\\"gn-sfl-toolwarn\\\" style=\\\"display:none; font-size:11.5px; color:#e9a1a1; margin-bottom:6px;\\\"><\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-note\\\" style=\\\"margin:0 0 2px;\\\">Resume sequence the machine will run:<\\/div>\\n\",\n",
 " \"          <pre id=\\\"gn-sfl-seq\\\" style=\\\"font-size:10.5px; line-height:1.35; background:#16181d; border:1px solid var(--gn-border); border-radius:4px; padding:6px; max-height:130px; overflow-y:auto; margin:0 0 8px; white-space:pre-wrap;\\\"",
 "><\\/pre\",\n",
 " \">\\n\",\n",
 " \"          <div style=\\\"display:flex; gap:6px; margin-bottom:8px; align-items:flex-end;\\\">\\n\",\n",
 " \"            <div class=\\\"gn-field\\\" style=\\\"flex:1; margin:0;\\\" title=\\\"Dwell after spindle start before moving (seconds)\\\">\\n\",\n",
 " \"              <label>Spindle delay (s)<\\/label>\\n\",\n",
 " \"              <input type=\\\"number\\\" id=\\\"gn-sfl-delay\\\" min=\\\"0\\\" step=\\\"0.5\\\" value=\\\"2\\\" />\\n\",\n",
 " \"            <\\/div>\\n\",\n",
 " \"            <div class=\\\"gn-field\\\" style=\\\"flex:1; margin:0;\\\" title=\\\"Rapid to this height above the target Z, then plunge at the controlled feed\\\">\\n\",\n",
 " \"              <label>Approach (<span class=\\\"gn-u-len\\\">mm<\\/span>)<\\/label>\\n\",\n",
 " \"              <input type=\\\"number\\\" id=\\\"gn-sfl-approach\\\" min=\\\"0\\\" step=\\\"1\\\" value=\\\"5\\\" />\\n\",\n",
 " \"            <\\/div>\\n\",\n",
 " \"            <div class=\\\"gn-field\\\" style=\\\"flex:1; margin:0;\\\" title=\\\"Feed rate for the final plunge to depth\\\">\\n\",\n",
 " \"              <label>Plunge (<span class=\\\"gn-u-feed\\\">mm/min<\\/span>)<\\/label>\\n\",\n",
 " \"              <input type=\\\"number\\\" id=\\\"gn-sfl-plunge\\\" min=\\\"10\\\" step=\\\"50\\\" value=\\\"500\\\" />\\n\",\n",
 " \"            <\\/div>\\n\",\n",
 " \"          <\\/div>\\n\",\n",
 " \"          <div style=\\\"display:flex; gap:6px;\\\">\\n\",\n",
 " \"            <button class=\\\"gn-btn\\\" id=\\\"gn-sfl-go\\\" style=\\\"flex:1; background:#1e6b3a; border-color:#2e7b4a; margin:0;\\\">Confirm &amp; Start<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-btn\\\" id=\\\"gn-sfl-cancel\\\" style=\\\"flex:1; margin:0;\\\">Cancel<\\/button>\\n\",\n",
 " \"          <\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-error\\\" id=\\\"gn-sfl-error\\\"><\\/div>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"      <\\/div>\\n\",\n",
 " \"\\n\",\n",
 " \"            <div class=\\\"gn-panel-box\\\">\\n\",\n",
 " \"        <div class=\\\"gn-field\\\">\\n\",\n",
 " \"          <label>Creep along selected line (0% = start, 100% = end)<\\/label>\\n\",\n",
 " \"          <input type=\\\"range\\\" id=\\\"gn-creep-slider\\\" min=\\\"0\\\" max=\\\"100\\\" value=\\\"0\\\" style=\\\"width:100%;\\\" />\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-actions-grid\\\" style=\\\"margin:0;\\\">\\n\",\n",
 " \"        <button class=\\\"gn-btn yellow\\\" id=\\\"gn-rapid-point-btn\\\" title=\\\"Moves to the yellow marker: the creep position, a contour vertex, or a snapped point from the map menu. Use it to eyeball clearance over your stock before starting ",
 "a job.\\\"\",\n",
 " \">Rapid to Point<\\/button>\\n\",\n",
 " \"        <button class=\\\"gn-btn pink\\\" id=\\\"gn-trace-contour-btn\\\" title=\\\"Runs the spindle around the purple outline with rapids and returns to the first vertex — like ncSender's built-in Trace Outline, but following the true silhouette i",
 "nstead \",\n",
 " \"of a bounding box.\\\">Trace Outline<\\/button>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-error\\\" id=\\\"gn-line-error\\\"><\\/div>\\n\",\n",
 " \"\\n\",\n",
 " \"      <div id=\\\"gn-contour-box\\\" style=\\\"margin-top:6px;\\\">\\n\",\n",
 " \"        <div id=\\\"gn-contour-pending\\\" style=\\\"display:none; margin:6px 0;\\\">\\n\",\n",
 " \"          <div class=\\\"gn-note\\\" style=\\\"margin-bottom:4px;\\\">Contour skipped on this large file to keep loading fast.<\\/div>\\n\",\n",
 " \"          <button class=\\\"gn-btn\\\" id=\\\"gn-contour-compute-btn\\\" style=\\\"background:#3a3d41;\\\">Compute Contour Outline<\\/button>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div id=\\\"gn-contour-working\\\" style=\\\"display:none; margin:6px 0;\\\">\\n\",\n",
 " \"          <div class=\\\"gn-progress\\\"><div class=\\\"gn-progress-fill\\\" id=\\\"gn-contour-bar\\\"><\\/div><\\/div>\\n\",\n",
 " \"          <div style=\\\"display:flex; justify-content:space-between; align-items:center; margin-top:4px;\\\">\\n\",\n",
 " \"            <span class=\\\"gn-note\\\" id=\\\"gn-contour-stage\\\" style=\\\"margin:0;\\\">Working&hellip;<\\/span>\\n\",\n",
 " \"            <button id=\\\"gn-contour-cancel-btn\\\" style=\\\"background:none; border:1px solid #666; color:inherit; border-radius:4px; padding:2px 10px; cursor:pointer; font-size:11px;\\\">Cancel<\\/button>\\n\",\n",
 " \"          <\\/div>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-field\\\" style=\\\"margin-bottom:2px;\\\">\\n\",\n",
 " \"          <label title=\\\"Bounding box, convex hull, merged single shape, or shrink-wrapped to every part — with gradients between.\\\">Outline style: box &#8594; convex &#8594; merged &#8594; shrink-wrapped<\\/label>\\n\",\n",
 " \"          <input type=\\\"range\\\" id=\\\"gn-tightness\\\" min=\\\"0\\\" max=\\\"12\\\" value=\\\"12\\\" step=\\\"1\\\" list=\\\"gn-tightness-ticks\\\" style=\\\"width:100%;\\\" />\\n\",\n",
 " \"          <datalist id=\\\"gn-tightness-ticks\\\">\\n\",\n",
 " \"            <option value=\\\"0\\\"><\\/option><option value=\\\"4\\\"><\\/option><option value=\\\"8\\\"><\\/option><option value=\\\"12\\\"><\\/option>\\n\",\n",
 " \"          <\\/datalist>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-checkbox-row\\\" style=\\\"margin-bottom:0;\\\">\\n\",\n",
 " \"          <input type=\\\"checkbox\\\" id=\\\"gn-include-rapids\\\" />\\n\",\n",
 " \"          <label for=\\\"gn-include-rapids\\\" style=\\\"margin:0;\\\">Include rapid (G0) moves in contour<\\/label>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-error\\\" id=\\\"gn-trace-error\\\"><\\/div>\\n\",\n",
 " \"      <\\/div>\\n\",\n",
 " \"\\n\",\n",
 " \"      <\\/div>\\n\",\n",
 " \"      <div class=\\\"gn-panel-box\\\" id=\\\"gn-jog-box\\\">\\n\",\n",
 " \"        <div style=\\\"display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;\\\">\\n\",\n",
 " \"          <span class=\\\"gn-note\\\" style=\\\"margin:0;\\\">JOG &amp; ZERO<\\/span>\\n\",\n",
 " \"          <span style=\\\"display:flex; align-items:center; gap:5px;\\\">\\n\",\n",
 " \"            <span style=\\\"font-size:12px; opacity:0.85;\\\">Feed (<span class=\\\"gn-u-feed\\\">mm/min<\\/span>)<\\/span>\\n\",\n",
 " \"            <select id=\\\"gn-jog-feed\\\" class=\\\"gn-feed-select\\\" title=\\\"XY jog feed; Z jogs are capped at 1200 mm/min (47 in/min)\\\">\\n\",\n",
 " \"              <option value=\\\"500\\\">500<\\/option>\\n\",\n",
 " \"              <option value=\\\"1000\\\">1000<\\/option>\\n\",\n",
 " \"              <option value=\\\"2000\\\" selected>2000<\\/option>\\n\",\n",
 " \"              <option value=\\\"4000\\\">4000<\\/option>\\n\",\n",
 " \"            <\\/select>\\n\",\n",
 " \"          <\\/span>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-jog-cluster\\\">\\n\",\n",
 " \"          <div class=\\\"gn-note\\\" style=\\\"margin:0 0 2px; grid-column: 1 / -1;\\\">Step (<span class=\\\"gn-u-len\\\">mm<\\/span>) &middot; tap = step &middot; hold = continuous<\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-jog-row\\\" id=\\\"gn-jog-steps\\\" title=\\\"Jog step (tap = one step, hold = continuous)\\\">\\n\",\n",
 " \"            <button class=\\\"gn-step-pill\\\" data-step=\\\"0.1\\\">0.1<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-step-pill gn-step-active\\\" data-step=\\\"1\\\">1<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-step-pill\\\" data-step=\\\"10\\\">10<\\/button>\\n\",\n",
 " \"            <span><\\/span>\\n\",\n",
 " \"          <\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-jog-row\\\">\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn\\\" data-jog=\\\"-1,1\\\">&#8598;<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn\\\" data-jog=\\\"0,1\\\">Y+<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn\\\" data-jog=\\\"1,1\\\">&#8599;<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn gn-jog-z\\\" data-jogz=\\\"1\\\">Z+<\\/button>\\n\",\n",
 " \"          <\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-jog-row\\\">\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn\\\" data-jog=\\\"-1,0\\\">X&minus;<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn gn-jog-stop\\\" id=\\\"gn-jog-cancel\\\" title=\\\"Jog cancel (0x85)\\\">&#9632;<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn\\\" data-jog=\\\"1,0\\\">X+<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn gn-jog-z\\\" data-jogz=\\\"-1\\\">Z&minus;<\\/button>\\n\",\n",
 " \"          <\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-jog-row\\\">\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn\\\" data-jog=\\\"-1,-1\\\">&#8601;<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn\\\" data-jog=\\\"0,-1\\\">Y&minus;<\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-jog-btn\\\" data-jog=\\\"1,-1\\\">&#8600;<\\/button>\\n\",\n",
 " \"            <span><\\/span>\\n\",\n",
 " \"          <\\/div>\\n\",\n",
 " \"          <div class=\\\"gn-jog-row gn-zero-row\\\">\\n\",\n",
 " \"            <button class=\\\"gn-hold-zero\\\" data-zero=\\\"X0 Y0\\\"><span class=\\\"gn-zero-label\\\">XY0<\\/span><span class=\\\"gn-zero-sub\\\">Hold<\\/span><\\/button>\\n\",\n",
 " \"            <button class=\\\"gn-hold-zero\\\" data-zero=\\\"Z0\\\"><span class=\\\"gn-zero-label\\\">Z0<\\/span><span class=\\\"gn-zero-sub\\\">Hold<\\/span><\\/button>\\n\",\n",
 " \"          <\\/div>\\n\",\n",
 " \"        <\\/div>\\n\",\n",
 " \"        <div class=\\\"gn-note\\\" id=\\\"gn-jog-msg\\\" style=\\\"margin:4px 0 0; color:#e9a1a1; display:none;\\\"><\\/div>\\n\",\n",
 " \"      <\\/div>\\n\",\n",
 " \"    <\\/div>\\n\",\n",
 " \"  <\\/div>\\n\",\n",
 " \"<\\/div>\\n\",\n",
 " \"\\n\",\n",
 " \"<div id=\\\"gn-ctx-menu\\\"><\\/div>\\n\",\n",
 " \"\\n\",\n",
 " \"<div id=\\\"gn-confirm-overlay\\\">\\n\",\n",
 " \"  <div id=\\\"gn-confirm-card\\\">\\n\",\n",
 " \"    <div id=\\\"gn-confirm-title\\\"><\\/div>\\n\",\n",
 " \"    <div id=\\\"gn-confirm-body\\\"><\\/div>\\n\",\n",
 " \"    <div class=\\\"gn-confirm-btns\\\">\\n\",\n",
 " \"      <button class=\\\"gn-btn\\\" id=\\\"gn-confirm-abort\\\">Abort<\\/button>\\n\",\n",
 " \"      <button class=\\\"gn-btn orange\\\" id=\\\"gn-confirm-ok\\\">Confirm<\\/button>\\n\",\n",
 " \"    <\\/div>\\n\",\n",
 " \"  <\\/div>\\n\",\n",
 " \"<\\/div>\\n\",\n",
 " \"\\n\"\n",
 "].join(\"\");\n",
 "    var NAV_SCRIPT = [\n",
 " \"\\n\",\n",
 " \"(function () {\\n\",\n",
 " \"  'use strict';\\n\",\n",
 " \"\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  // Host API bridge — same convention as ncSender's own plugin\\n\",\n",
 " \"  // config UIs: window.ncSender.getApiBaseUrl() is injected by\\n\",\n",
 " \"  // the dialog host.\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  var FALLBACK_PORT = 8090;\\n\",\n",
 " \"  var resolveApiBaseUrl = function () {\\n\",\n",
 " \"    if (window.ncSender && typeof window.ncSender.getApiBaseUrl === 'function') {\\n\",\n",
 " \"      return window.ncSender.getApiBaseUrl(FALLBACK_PORT);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return '';\\n\",\n",
 " \"  };\\n\",\n",
 " \"  var BASE_URL = resolveApiBaseUrl();\\n\",\n",
 " \"\\n\",\n",
 " \"  function api(path, options) {\\n\",\n",
 " \"    return fetch(BASE_URL + path, options).then(function (res) {\\n\",\n",
 " \"      return res.json().catch(function () { return {}; }).then(function (body) {\\n\",\n",
 " \"        if (!res.ok) {\\n\",\n",
 " \"          var err = new Error((body && (body.error || body.message)) || ('Request failed: ' + path));\\n\",\n",
 " \"          err.body = body;\\n\",\n",
 " \"          throw err;\\n\",\n",
 " \"        }\\n\",\n",
 " \"        return body;\\n\",\n",
 " \"      });\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function getSettings() { return api('/api/settings'); }\\n\",\n",
 " \"  function getCurrentGcodeText() {\\n\",\n",
 " \"    return fetch(BASE_URL + '/api/gcode-files/current/download').then(function (res) {\\n\",\n",
 " \"      if (!res.ok) throw new Error('No G-code file is currently loaded in ncSender.');\\n\",\n",
 " \"      return res.text();\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"  function sendCommand(command, displayCommand) {\\n\",\n",
 " \"    return api('/api/send-command', {\\n\",\n",
 " \"      method: 'POST',\\n\",\n",
 " \"      headers: { 'Content-Type': 'application/json' },\\n\",\n",
 " \"      body: JSON.stringify({ command: command, displayCommand: displayCommand || command })\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function setStatus(msg, isError) {\\n\",\n",
 " \"    var el = document.getElementById('gn-status');\\n\",\n",
 " \"    el.textContent = msg || '';\\n\",\n",
 " \"    el.style.color = isError ? 'var(--gn-danger)' : '';\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  // G-code parsing (unchanged from v0.1)\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  function stripComments(line) {\\n\",\n",
 " \"    var result = line;\\n\",\n",
 " \"    while (true) {\\n\",\n",
 " \"      var start = result.indexOf('(');\\n\",\n",
 " \"      if (start < 0) break;\\n\",\n",
 " \"      var end = result.indexOf(')', start);\\n\",\n",
 " \"      if (end < 0) break;\\n\",\n",
 " \"      result = result.slice(0, start) + result.slice(end + 1);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var semi = result.indexOf(';');\\n\",\n",
 " \"    if (semi >= 0) result = result.slice(0, semi);\\n\",\n",
 " \"    return result.trim();\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function parseWords(line) {\\n\",\n",
 " \"    if (line.length > 1 && /[Nn]/.test(line[0]) && /\\\\d/.test(line[1])) {\\n\",\n",
 " \"      var spaceIdx = line.indexOf(' ');\\n\",\n",
 " \"      if (spaceIdx > 0) line = line.slice(spaceIdx + 1);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var words = [];\\n\",\n",
 " \"    var i = 0;\\n\",\n",
 " \"    while (i < line.length) {\\n\",\n",
 " \"      var c = line[i];\\n\",\n",
 " \"      if (/\\\\s/.test(c)) { i++; continue; }\\n\",\n",
 " \"      if (!/[A-Za-z]/.test(c)) { i++; continue; }\\n\",\n",
 " \"      var letter = c.toUpperCase();\\n\",\n",
 " \"      i++;\\n\",\n",
 " \"      var start = i;\\n\",\n",
 " \"      while (i < line.length && /[0-9.\\\\-+]/.test(line[i])) i++;\\n\",\n",
 " \"      var numStr = line.slice(start, i);\\n\",\n",
 " \"      var value = parseFloat(numStr);\\n\",\n",
 " \"      if (start < i && !isNaN(value)) {\\n\",\n",
 " \"        words.push({ letter: letter, value: value });\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return words;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function tessellateArc(x0, y0, x1, y1, i, j, clockwise, steps) {\\n\",\n",
 " \"    var cx = x0 + i, cy = y0 + j;\\n\",\n",
 " \"    var r = Math.hypot(i, j);\\n\",\n",
 " \"    var a0 = Math.atan2(y0 - cy, x0 - cx);\\n\",\n",
 " \"    var a1 = Math.atan2(y1 - cy, x1 - cx);\\n\",\n",
 " \"    var span;\\n\",\n",
 " \"    if (clockwise) {\\n\",\n",
 " \"      span = a0 - a1;\\n\",\n",
 " \"      if (span <= 0) span += 2 * Math.PI;\\n\",\n",
 " \"      span = -span;\\n\",\n",
 " \"    } else {\\n\",\n",
 " \"      span = a1 - a0;\\n\",\n",
 " \"      if (span <= 0) span += 2 * Math.PI;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var n = Math.max(6, steps || Math.ceil(Math.abs(span) / (Math.PI / 24)));\\n\",\n",
 " \"    var pts = [];\\n\",\n",
 " \"    for (var k = 1; k <= n; k++) {\\n\",\n",
 " \"      var t = a0 + (span * k) / n;\\n\",\n",
 " \"      pts.push({ x: cx + r * Math.cos(t), y: cy + r * Math.sin(t) });\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return pts;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Parser core: split into init / processRange / finish so huge files can\\n\",\n",
 " \"  // be parsed in chunks off the event loop (parseGcodeAsync) while small\\n\",\n",
 " \"  // files and the test harness keep the synchronous parseGcode.\\n\",\n",
 " \"  function createGcodeParser(text) {\\n\",\n",
 " \"    var lines = text.split('\\\\n');\\n\",\n",
 " \"    var state = { x: 0, y: 0, z: 0, a: 0, s: 0, motion: null, positioning: 'G90', unitsMode: null, tool: null };\\n\",\n",
 " \"    var sawRotary = false;\\n\",\n",
 " \"    var segments = [];\\n\",\n",
 " \"    var tools = [];\\n\",\n",
 " \"    // S (spindle/laser power) and Z (pass depth) tracking, used to shade\\n\",\n",
 " \"    // feed segments so laser-power-modulated raster jobs render as the\\n\",\n",
 " \"    // actual burned image instead of a solid block, and multi-pass carves\\n\",\n",
 " \"    // show which lines belong to which depth.\\n\",\n",
 " \"    var maxS = 0;\\n\",\n",
 " \"    var zLevelSet = {};\\n\",\n",
 " \"    // Units: every coordinate is stored in mm, converted with the G20/G21\\n\",\n",
 " \"    // mode in effect on ITS line (no declaration = G21, as ncSender\\n\",\n",
 " \"    // assumes). A file may switch units part way - some generators end\\n\",\n",
 " \"    // with G20 to put an inch user's controller back - so the last mode\\n\",\n",
 " \"    // seen says nothing about the rest of the file.\\n\",\n",
 " \"    var unitsSeen = {};\\n\",\n",
 " \"    var firstMotionUnits = null;\\n\",\n",
 " \"    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;\\n\",\n",
 " \"\\n\",\n",
 " \"    function extend(x, y) {\\n\",\n",
 " \"      if (x < minX) minX = x; if (x > maxX) maxX = x;\\n\",\n",
 " \"      if (y < minY) minY = y; if (y > maxY) maxY = y;\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    function processRange(fromIdx, toIdx) {\\n\",\n",
 " \"    for (var idx = fromIdx; idx < toIdx; idx++) {\\n\",\n",
 " \"      var lineNo = idx + 1;\\n\",\n",
 " \"      var clean = stripComments(lines[idx].trim());\\n\",\n",
 " \"      if (!clean) continue;\\n\",\n",
 " \"      var words = parseWords(clean);\\n\",\n",
 " \"      if (!words.length) continue;\\n\",\n",
 " \"\\n\",\n",
 " \"      var iVal = 0, jVal = 0, hasI = false, hasJ = false;\\n\",\n",
 " \"      var xVal = null, yVal = null, zVal = null, aVal = null;\\n\",\n",
 " \"\\n\",\n",
 " \"      for (var w = 0; w < words.length; w++) {\\n\",\n",
 " \"        var wd = words[w];\\n\",\n",
 " \"        switch (wd.letter) {\\n\",\n",
 " \"          case 'G':\\n\",\n",
 " \"            if (wd.value === 0 || wd.value === 1 || wd.value === 2 || wd.value === 3) {\\n\",\n",
 " \"              state.motion = 'G' + wd.value;\\n\",\n",
 " \"            } else if (wd.value === 90 || wd.value === 91) {\\n\",\n",
 " \"              state.positioning = 'G' + wd.value;\\n\",\n",
 " \"            } else if (wd.value === 20 || wd.value === 21) {\\n\",\n",
 " \"              state.unitsMode = 'G' + wd.value;\\n\",\n",
 " \"            }\\n\",\n",
 " \"            break;\\n\",\n",
 " \"          case 'X': xVal = wd.value; break;\\n\",\n",
 " \"          case 'Y': yVal = wd.value; break;\\n\",\n",
 " \"          case 'Z': zVal = wd.value; break;\\n\",\n",
 " \"          case 'A': aVal = wd.value; break;\\n\",\n",
 " \"          case 'I': iVal = wd.value; hasI = true; break;\\n\",\n",
 " \"          case 'J': jVal = wd.value; hasJ = true; break;\\n\",\n",
 " \"          case 'S':\\n\",\n",
 " \"            state.s = wd.value;\\n\",\n",
 " \"            if (state.s > maxS) maxS = state.s;\\n\",\n",
 " \"            break;\\n\",\n",
 " \"          case 'M':\\n\",\n",
 " \"            // M5 = spindle/laser stop. Many laser posts leave the last S\\n\",\n",
 " \"            // word in place and rely on M5 alone to mean \\\"off\\\" — without\\n\",\n",
 " \"            // this the segments after a mid-file M5 would keep shading at\\n\",\n",
 " \"            // the old power level.\\n\",\n",
 " \"            if (wd.value === 5) state.s = 0;\\n\",\n",
 " \"            break;\\n\",\n",
 " \"          case 'T':\\n\",\n",
 " \"            state.tool = wd.value;\\n\",\n",
 " \"            if (tools.indexOf(wd.value) < 0) tools.push(wd.value);\\n\",\n",
 " \"            break;\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"\\n\",\n",
 " \"      var hasMotionWord = xVal !== null || yVal !== null || zVal !== null || aVal !== null || hasI || hasJ;\\n\",\n",
 " \"      if (!hasMotionWord || !state.motion) continue;\\n\",\n",
 " \"\\n\",\n",
 " \"      // a G20/G21 on this line applies to this line's numbers too\\n\",\n",
 " \"      var lineUnits = state.unitsMode === 'G20' ? 'G20' : 'G21';\\n\",\n",
 " \"      unitsSeen[lineUnits] = true;\\n\",\n",
 " \"      if (!firstMotionUnits) firstMotionUnits = lineUnits;\\n\",\n",
 " \"      if (lineUnits === 'G20') {\\n\",\n",
 " \"        if (xVal !== null) xVal *= 25.4;\\n\",\n",
 " \"        if (yVal !== null) yVal *= 25.4;\\n\",\n",
 " \"        if (zVal !== null) zVal *= 25.4;\\n\",\n",
 " \"        iVal *= 25.4; jVal *= 25.4; // A stays in degrees\\n\",\n",
 " \"      }\\n\",\n",
 " \"\\n\",\n",
 " \"      var x0 = state.x, y0 = state.y, z0 = state.z, a0 = state.a;\\n\",\n",
 " \"      var x1 = x0, y1 = y0, z1 = z0, a1 = a0;\\n\",\n",
 " \"      if (state.positioning === 'G90') {\\n\",\n",
 " \"        if (xVal !== null) x1 = xVal;\\n\",\n",
 " \"        if (yVal !== null) y1 = yVal;\\n\",\n",
 " \"        if (zVal !== null) z1 = zVal;\\n\",\n",
 " \"        if (aVal !== null) a1 = aVal;\\n\",\n",
 " \"      } else {\\n\",\n",
 " \"        if (xVal !== null) x1 = x0 + xVal;\\n\",\n",
 " \"        if (yVal !== null) y1 = y0 + yVal;\\n\",\n",
 " \"        if (zVal !== null) z1 = z0 + zVal;\\n\",\n",
 " \"        if (aVal !== null) a1 = a0 + aVal;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      if (a1 !== a0) sawRotary = true;\\n\",\n",
 " \"\\n\",\n",
 " \"      var seg = { line: lineNo, type: state.motion, tool: state.tool, x0: x0, y0: y0, z0: z0, x1: x1, y1: y1, z1: z1, a0: a0, a1: a1, s: state.s, points: null, u: lineUnits };\\n\",\n",
 " \"      if (state.motion === 'G2' || state.motion === 'G3') {\\n\",\n",
 " \"        seg.points = tessellateArc(x0, y0, x1, y1, iVal, jVal, state.motion === 'G2');\\n\",\n",
 " \"      }\\n\",\n",
 " \"      if (state.motion !== 'G0') zLevelSet[z1.toFixed(3)] = true;\\n\",\n",
 " \"\\n\",\n",
 " \"      segments.push(seg);\\n\",\n",
 " \"      extend(x0, y0); extend(x1, y1);\\n\",\n",
 " \"      if (seg.points) seg.points.forEach(function (p) { extend(p.x, p.y); });\\n\",\n",
 " \"\\n\",\n",
 " \"      state.x = x1; state.y = y1; state.z = z1; state.a = a1;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    function finish() {\\n\",\n",
 " \"      if (!isFinite(minX)) { minX = minY = 0; maxX = maxY = 1; }\\n\",\n",
 " \"      var zLevels = Object.keys(zLevelSet).map(Number).sort(function (a, b) { return a - b; });\\n\",\n",
 " \"      return {\\n\",\n",
 " \"        segments: segments, hasRotary: sawRotary, totalLines: lines.length, tools: tools,\\n\",\n",
 " \"        bounds: { minX: minX, minY: minY, maxX: maxX, maxY: maxY },\\n\",\n",
 " \"        // coordinates above are mm; units says what the file was written in\\n\",\n",
 " \"        units: unitsSeen.G20 && unitsSeen.G21 ? 'mixed' : (firstMotionUnits || null),\\n\",\n",
 " \"        maxS: maxS, zLevels: zLevels\\n\",\n",
 " \"      };\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    return { lineCount: lines.length, processRange: processRange, finish: finish };\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function parseGcode(text) {\\n\",\n",
 " \"    var p = createGcodeParser(text);\\n\",\n",
 " \"    p.processRange(0, p.lineCount);\\n\",\n",
 " \"    return p.finish();\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Chunked parse: yields to the event loop every CHUNK lines so the\\n\",\n",
 " \"  // dialog stays responsive and can show progress on multi-hundred-\\n\",\n",
 " \"  // thousand-line files instead of freezing.\\n\",\n",
 " \"  function parseGcodeAsync(text, onProgress) {\\n\",\n",
 " \"    return new Promise(function (resolve) {\\n\",\n",
 " \"      var p = createGcodeParser(text);\\n\",\n",
 " \"      var CHUNK = 80000;\\n\",\n",
 " \"      var idx = 0;\\n\",\n",
 " \"      function step() {\\n\",\n",
 " \"        var end = Math.min(idx + CHUNK, p.lineCount);\\n\",\n",
 " \"        p.processRange(idx, end);\\n\",\n",
 " \"        idx = end;\\n\",\n",
 " \"        if (onProgress) onProgress(idx, p.lineCount);\\n\",\n",
 " \"        if (idx < p.lineCount) setTimeout(step, 0);\\n\",\n",
 " \"        else resolve(p.finish());\\n\",\n",
 " \"      }\\n\",\n",
 " \"      step();\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function findSegmentForLine(parsed, lineNumber) {\\n\",\n",
 " \"    var best = null;\\n\",\n",
 " \"    for (var i = 0; i < parsed.segments.length; i++) {\\n\",\n",
 " \"      var s = parsed.segments[i];\\n\",\n",
 " \"      if (s.line === lineNumber) return s;\\n\",\n",
 " \"      if (s.line < lineNumber) best = s;\\n\",\n",
 " \"      if (s.line > lineNumber) break;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return best;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Distance from point to a line segment (world units) — used for hit\\n\",\n",
 " \"  // testing so a click lands on the *nearest drawn path*, not just the\\n\",\n",
 " \"  // nearest endpoint like v0.1 did.\\n\",\n",
 " \"  function pointSegDist(px, py, ax, ay, bx, by) {\\n\",\n",
 " \"    var dx = bx - ax, dy = by - ay;\\n\",\n",
 " \"    var len2 = dx * dx + dy * dy;\\n\",\n",
 " \"    if (len2 === 0) return Math.hypot(px - ax, py - ay);\\n\",\n",
 " \"    var t = ((px - ax) * dx + (py - ay) * dy) / len2;\\n\",\n",
 " \"    t = Math.max(0, Math.min(1, t));\\n\",\n",
 " \"    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Tiered snap for context-menu targeting: prefer a true vertex when the\\n\",\n",
 " \"  // point is within vTol of one, else the perpendicular projection onto the\\n\",\n",
 " \"  // nearest edge when within eTol, else the raw free-space point. Returns\\n\",\n",
 " \"  // {x, y, kind: 'vertex'|'edge'|'free', vIndex, polyIndex}.\\n\",\n",
 " \"  function snapToPolylines(world, polylines, vTol, eTol) {\\n\",\n",
 " \"    var bestV = null, bestVD = Infinity, bestVI = -1, bestVP = -1;\\n\",\n",
 " \"    var bestE = null, bestED = Infinity;\\n\",\n",
 " \"    for (var pi = 0; pi < polylines.length; pi++) {\\n\",\n",
 " \"      var poly = polylines[pi];\\n\",\n",
 " \"      for (var vi = 0; vi < poly.length; vi++) {\\n\",\n",
 " \"        var dv = Math.hypot(poly[vi].x - world.x, poly[vi].y - world.y);\\n\",\n",
 " \"        if (dv < bestVD) { bestVD = dv; bestV = poly[vi]; bestVI = vi; bestVP = pi; }\\n\",\n",
 " \"        if (vi < poly.length - 1) {\\n\",\n",
 " \"          var ax = poly[vi].x, ay = poly[vi].y, bx = poly[vi + 1].x, by = poly[vi + 1].y;\\n\",\n",
 " \"          var dx = bx - ax, dy = by - ay;\\n\",\n",
 " \"          var len2 = dx * dx + dy * dy;\\n\",\n",
 " \"          var t = len2 === 0 ? 0 : ((world.x - ax) * dx + (world.y - ay) * dy) / len2;\\n\",\n",
 " \"          t = Math.max(0, Math.min(1, t));\\n\",\n",
 " \"          var qx = ax + t * dx, qy = ay + t * dy;\\n\",\n",
 " \"          var de = Math.hypot(world.x - qx, world.y - qy);\\n\",\n",
 " \"          if (de < bestED) { bestED = de; bestE = { x: qx, y: qy }; }\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (bestV && bestVD <= vTol) {\\n\",\n",
 " \"      return { x: bestV.x, y: bestV.y, kind: 'vertex', vIndex: bestVI, polyIndex: bestVP };\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (bestE && bestED <= eTol) {\\n\",\n",
 " \"      return { x: bestE.x, y: bestE.y, kind: 'edge', vIndex: -1, polyIndex: -1 };\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return { x: world.x, y: world.y, kind: 'free', vIndex: -1, polyIndex: -1 };\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function findNearestSegment(parsed, x, y, segFilter) {\\n\",\n",
 " \"    var best = null, bestDist = Infinity;\\n\",\n",
 " \"    parsed.segments.forEach(function (s) {\\n\",\n",
 " \"      if (segFilter && !segFilter(s)) return;\\n\",\n",
 " \"      var pts = s.points ? [{ x: s.x0, y: s.y0 }].concat(s.points) : [{ x: s.x0, y: s.y0 }, { x: s.x1, y: s.y1 }];\\n\",\n",
 " \"      for (var i = 0; i < pts.length - 1; i++) {\\n\",\n",
 " \"        var d = pointSegDist(x, y, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y);\\n\",\n",
 " \"        if (d < bestDist) { bestDist = d; best = s; }\\n\",\n",
 " \"      }\\n\",\n",
 " \"    });\\n\",\n",
 " \"    return { segment: best, dist: bestDist };\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  // Concave hull\\n\",\n",
 " \"  //\\n\",\n",
 " \"  // v0.5 fix: the hull previously ran on segment ENDPOINTS only. Long\\n\",\n",
 " \"  // straight outer edges contribute just two points, far apart, while\\n\",\n",
 " \"  // interior passes (pocket spirals etc.) are dense — so the k-nearest\\n\",\n",
 " \"  // neighbours of an outer corner were interior points and the hull cut\\n\",\n",
 " \"  // across concave features regardless of the concavity setting. The fix\\n\",\n",
 " \"  // is to densify: resample every segment at a regular step so boundary\\n\",\n",
 " \"  // edges are as dense as everything else, run the hull, then simplify\\n\",\n",
 " \"  // the result back down to true corners (collinear-point removal) so the\\n\",\n",
 " \"  // vertex list stays short and meaningful.\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  function densifySegments(segments, includeRapids, bounds, units) {\\n\",\n",
 " \"    var bw = Math.max(bounds.maxX - bounds.minX, 0.001);\\n\",\n",
 " \"    var bh = Math.max(bounds.maxY - bounds.minY, 0.001);\\n\",\n",
 " \"    var step = Math.max(bw, bh) / 1000;\\n\",\n",
 " \"    var pts = [];\\n\",\n",
 " \"    var polys = []; // exact polylines (segment endpoints + arc tessellation) for snapping\\n\",\n",
 " \"    function addLine(x0, y0, x1, y1) {\\n\",\n",
 " \"      var len = Math.hypot(x1 - x0, y1 - y0);\\n\",\n",
 " \"      var n = Math.max(1, Math.ceil(len / step));\\n\",\n",
 " \"      for (var i = 0; i <= n; i++) {\\n\",\n",
 " \"        pts.push({ x: x0 + (x1 - x0) * i / n, y: y0 + (y1 - y0) * i / n });\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    segments.forEach(function (s) {\\n\",\n",
 " \"      if (s.type === 'G0' && !includeRapids) return;\\n\",\n",
 " \"      var poly = s.points\\n\",\n",
 " \"        ? [{ x: s.x0, y: s.y0 }].concat(s.points)\\n\",\n",
 " \"        : [{ x: s.x0, y: s.y0 }, { x: s.x1, y: s.y1 }];\\n\",\n",
 " \"      polys.push(poly);\\n\",\n",
 " \"      for (var i = 0; i < poly.length - 1; i++) {\\n\",\n",
 " \"        addLine(poly[i].x, poly[i].y, poly[i + 1].x, poly[i + 1].y);\\n\",\n",
 " \"      }\\n\",\n",
 " \"    });\\n\",\n",
 " \"    // Cap the point LIST only (it is used just for the convex-hull\\n\",\n",
 " \"    // fallback); the occupancy grid is rasterized from the exact polylines\\n\",\n",
 " \"    // in traceOuterContour, so the cap no longer coarsens the grid step.\\n\",\n",
 " \"    // (Previously step *= stride here silently degraded the grid to a few\\n\",\n",
 " \"    // hundred cells on long engraving files — the real cause of the\\n\",\n",
 " \"    // corner-cutting the resolution bumps never fixed.)\\n\",\n",
 " \"    var MAX_POINTS = 40000;\\n\",\n",
 " \"    if (pts.length > MAX_POINTS) {\\n\",\n",
 " \"      var stride = Math.ceil(pts.length / MAX_POINTS);\\n\",\n",
 " \"      pts = pts.filter(function (_, i) { return i % stride === 0; });\\n\",\n",
 " \"    }\\n\",\n",
 " \"    // the parser stores every coordinate in mm\\n\",\n",
 " \"    return { points: pts, step: step, polys: polys, mmScale: 1 };\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Remove hull vertices that are (nearly) collinear with their neighbours,\\n\",\n",
 " \"  // so densified boundary runs collapse back to their true corner points.\\n\",\n",
 " \"  // Linear-time collinear reduction for huge raster contours (a comb-like\\n\",\n",
 " \"  // boundary can be hundreds of thousands of cells; the iterative\\n\",\n",
 " \"  // splice-removal simplifier is O(n^2) on that). A few one-directional\\n\",\n",
 " \"  // passes cut it to a few thousand vertices before the precise simplifier\\n\",\n",
 " \"  // runs.\\n\",\n",
 " \"  // Lossless direction-run compression for raster boundaries: keep a point\\n\",\n",
 " \"  // only where the step direction changes, so straight runs collapse to\\n\",\n",
 " \"  // their endpoints EXACTLY. (The previous epsilon-based reducer compared\\n\",\n",
 " \"  // each point against the chord from the last KEPT point to the next RAW\\n\",\n",
 " \"  // point; on smooth arcs that chord always hugs the curve, so the anchor\\n\",\n",
 " \"  // receded point by point and whole arcs were silently eaten — rectangles\\n\",\n",
 " \"  // and combs masked it because corners always survive.)\\n\",\n",
 " \"  function fastCollinearReduce(pts) {\\n\",\n",
 " \"    var n = pts.length;\\n\",\n",
 " \"    if (n <= 3) return pts;\\n\",\n",
 " \"    var out = [];\\n\",\n",
 " \"    for (var i = 0; i < n; i++) {\\n\",\n",
 " \"      var a = pts[(i - 1 + n) % n], b = pts[i], c = pts[(i + 1) % n];\\n\",\n",
 " \"      var d1x = Math.sign(b.x - a.x), d1y = Math.sign(b.y - a.y);\\n\",\n",
 " \"      var d2x = Math.sign(c.x - b.x), d2y = Math.sign(c.y - b.y);\\n\",\n",
 " \"      if (d1x !== d2x || d1y !== d2y) out.push(b);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return out.length >= 3 ? out : pts;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function simplifyHull(hullPts, eps) {\\n\",\n",
 " \"    if (!hullPts || hullPts.length <= 3) return hullPts;\\n\",\n",
 " \"    var out = hullPts.slice();\\n\",\n",
 " \"    var changed = true;\\n\",\n",
 " \"    while (changed && out.length > 3) {\\n\",\n",
 " \"      changed = false;\\n\",\n",
 " \"      for (var i = 0; i < out.length; i++) {\\n\",\n",
 " \"        var prev = out[(i - 1 + out.length) % out.length];\\n\",\n",
 " \"        var cur = out[i];\\n\",\n",
 " \"        var next = out[(i + 1) % out.length];\\n\",\n",
 " \"        if (pointSegDist(cur.x, cur.y, prev.x, prev.y, next.x, next.y) < eps) {\\n\",\n",
 " \"          out.splice(i, 1);\\n\",\n",
 " \"          changed = true;\\n\",\n",
 " \"          i--;\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return out;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function pointInPolygon(pt, poly) {\\n\",\n",
 " \"    var inside = false;\\n\",\n",
 " \"    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {\\n\",\n",
 " \"      var xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y;\\n\",\n",
 " \"      var intersect = ((yi > pt.y) !== (yj > pt.y)) &&\\n\",\n",
 " \"        (pt.x < (xj - xi) * (pt.y - yi) / (yj - yi) + xi);\\n\",\n",
 " \"      if (intersect) inside = !inside;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return inside;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // The bridging dial was removed from the UI (v0.7): tracing at the\\n\",\n",
 " \"  // tightest setting is always correct for connected geometry, and the only\\n\",\n",
 " \"  // real use for bridging was disconnected geometry (multiple parts on a\\n\",\n",
 " \"  // sheet), where the tracer would otherwise outline only the region\\n\",\n",
 " \"  // containing the lowest point. That is now handled automatically: trace\\n\",\n",
 " \"  // tight, measure how many toolpath points the result actually encloses,\\n\",\n",
 " \"  // and only escalate dilation if geometry turns out to be disconnected.\\n\",\n",
 " \"  // If parts are too far apart to bridge sensibly, fall back to the convex\\n\",\n",
 " \"  // hull, which is guaranteed to enclose everything.\\n\",\n",
 " \"  function autoTraceContour(dens, closeRadius, onProgress) {\\n\",\n",
 " \"    // Single pass: MST corridor bridging inside traceOuterContour connects\\n\",\n",
 " \"    // all components at their closest points, so there is no escalation\\n\",\n",
 " \"    // ladder any more. Coverage (traced component + enclosed cells) is kept\\n\",\n",
 " \"    // as a sanity check with a convex-hull fallback.\\n\",\n",
 " \"    var hullPts = traceOuterContour(dens, closeRadius, onProgress);\\n\",\n",
 " \"    if (hullPts && hullPts.length >= 3 && hullPts.coverage >= 0.995) {\\n\",\n",
 " \"      return { hull: hullPts, bridges: hullPts.bridgeCount, parts: hullPts.componentCount, fallback: false };\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return { hull: convexHull(dens.points), bridges: 0, parts: hullPts ? hullPts.componentCount : 0, fallback: true };\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function convexHull(points) {\\n\",\n",
 " \"    var pts = points.slice().sort(function (a, b) { return a.x - b.x || a.y - b.y; });\\n\",\n",
 " \"    function cross(o, a, b) { return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }\\n\",\n",
 " \"    var lower = [];\\n\",\n",
 " \"    for (var i = 0; i < pts.length; i++) {\\n\",\n",
 " \"      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], pts[i]) <= 0) lower.pop();\\n\",\n",
 " \"      lower.push(pts[i]);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var upper = [];\\n\",\n",
 " \"    for (var j = pts.length - 1; j >= 0; j--) {\\n\",\n",
 " \"      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], pts[j]) <= 0) upper.pop();\\n\",\n",
 " \"      upper.push(pts[j]);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    lower.pop(); upper.pop();\\n\",\n",
 " \"    return lower.concat(upper);\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  // Outer contour via occupancy-grid boundary tracing (v0.5).\\n\",\n",
 " \"  //\\n\",\n",
 " \"  // v0.4 and earlier used a k-nearest-neighbours concave hull. That\\n\",\n",
 " \"  // algorithm is designed for scattered point clouds; on densely sampled\\n\",\n",
 " \"  // *boundary* points its \\\"sharpest right turn\\\" step prefers hairpin\\n\",\n",
 " \"  // reversals along the same collinear edge (and a ccw-based intersection\\n\",\n",
 " \"  // test cannot reject collinear overlaps), so it failed on real toolpaths\\n\",\n",
 " \"  // and silently fell back to the convex hull — which is exactly the\\n\",\n",
 " \"  // corner-bridging seen on the spiral pocket test file.\\n\",\n",
 " \"  //\\n\",\n",
 " \"  // The replacement is the standard image-outlining approach:\\n\",\n",
 " \"  //   1. rasterize the densified toolpath points into an occupancy grid\\n\",\n",
 " \"  //      (cell size == densify step, so consecutive samples always land in\\n\",\n",
 " \"  //      the same or an 8-adjacent cell — the path is grid-connected);\\n\",\n",
 " \"  //   2. optionally dilate by the \\\"bridging\\\" radius (the old concavity\\n\",\n",
 " \"  //      slider, now with a physical meaning: how large a gap or notch\\n\",\n",
 " \"  //      gets smoothed over);\\n\",\n",
 " \"  //   3. trace the outer boundary with Moore neighbour tracing;\\n\",\n",
 " \"  //   4. map boundary cells back to world coordinates, snap each vertex to\\n\",\n",
 " \"  //      the nearest actual toolpath point, and collapse collinear runs.\\n\",\n",
 " \"  // This cannot self-intersect, follows concave features by construction,\\n\",\n",
 " \"  // and is O(grid) fast.\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  function traceOuterContour(densified, closeRadius, onProgress) {\\n\",\n",
 " \"    if (onProgress) onProgress('raster');\\n\",\n",
 " \"    var pts = densified.points;\\n\",\n",
 " \"    var step = densified.step;\\n\",\n",
 " \"    if (!pts.length) return [];\\n\",\n",
 " \"\\n\",\n",
 " \"    // Fixed dilation of 1: Moore tracing on a 1-cell-wide curve can double\\n\",\n",
 " \"    // back on itself and terminate early (classic thin-line failure of the\\n\",\n",
 " \"    // simple stop criterion). One cell of dilation makes the region at\\n\",\n",
 " \"    // least 3 cells wide so the outer boundary is well-defined, and vertex\\n\",\n",
 " \"    // snapping (below) pulls the result back onto exact toolpath points, so\\n\",\n",
 " \"    // no tightness is lost. Cross-part bridging is handled separately by\\n\",\n",
 " \"    // the MST corridors below, not by dilation.\\n\",\n",
 " \"    var dil = 1;\\n\",\n",
 " \"\\n\",\n",
 " \"    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;\\n\",\n",
 " \"    (densified.polys || []).forEach(function (poly) {\\n\",\n",
 " \"      poly.forEach(function (p) {\\n\",\n",
 " \"        if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;\\n\",\n",
 " \"        if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;\\n\",\n",
 " \"      });\\n\",\n",
 " \"    });\\n\",\n",
 " \"    if (!isFinite(minX)) return [];\\n\",\n",
 " \"\\n\",\n",
 " \"    var margin = (dil + 2) * step;\\n\",\n",
 " \"    minX -= margin; minY -= margin; maxX += margin; maxY += margin;\\n\",\n",
 " \"    var W = Math.max(4, Math.ceil((maxX - minX) / step) + 1);\\n\",\n",
 " \"    var H = Math.max(4, Math.ceil((maxY - minY) / step) + 1);\\n\",\n",
 " \"    var occ = new Uint8Array(W * H);\\n\",\n",
 " \"\\n\",\n",
 " \"    // Rasterize directly from the exact segment polylines (NOT the capped\\n\",\n",
 " \"    // point list): full grid resolution regardless of how long the file is.\\n\",\n",
 " \"    function markCell(px, py) {\\n\",\n",
 " \"      var cx = Math.floor((px - minX) / step);\\n\",\n",
 " \"      var cy = Math.floor((py - minY) / step);\\n\",\n",
 " \"      if (cx >= 0 && cy >= 0 && cx < W && cy < H) occ[cy * W + cx] = 1;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var polysR = densified.polys || [];\\n\",\n",
 " \"    for (var pr = 0; pr < polysR.length; pr++) {\\n\",\n",
 " \"      var poly = polysR[pr];\\n\",\n",
 " \"      for (var sv = 0; sv < poly.length - 1; sv++) {\\n\",\n",
 " \"        var ax = poly[sv].x, ay = poly[sv].y, bx = poly[sv + 1].x, by = poly[sv + 1].y;\\n\",\n",
 " \"        var segLen = Math.hypot(bx - ax, by - ay);\\n\",\n",
 " \"        var nSteps = Math.max(1, Math.ceil(segLen / (step * 0.5)));\\n\",\n",
 " \"        for (var ss = 0; ss <= nSteps; ss++) {\\n\",\n",
 " \"          markCell(ax + (bx - ax) * ss / nSteps, ay + (by - ay) * ss / nSteps);\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    // MST corridor bridging (v0.17). Uniform closing had to dilate until\\n\",\n",
 " \"    // the LARGEST gap anywhere merged — on text-engraving sheets (thousands\\n\",\n",
 " \"    // of disconnected strokes) that meant heavy dilation, which rounds and\\n\",\n",
 " \"    // cuts corners regardless of grid resolution. Instead: label the\\n\",\n",
 " \"    // connected components, run one multi-source Chebyshev BFS to find each\\n\",\n",
 " \"    // pair's closest approach, take the minimum spanning tree, and carve a\\n\",\n",
 " \"    // thin corridor between each MST pair at exactly their nearest points.\\n\",\n",
 " \"    // Everywhere else the region is the true geometry dilated by just 1\\n\",\n",
 " \"    // cell (Moore-trace thin-line safety) — the outline hugs the real shape\\n\",\n",
 " \"    // within ~1 cell and cannot cut corners, and there is no escalation\\n\",\n",
 " \"    // loop: one pass regardless of how many parts the sheet has.\\n\",\n",
 " \"\\n\",\n",
 " \"    // -- dilate by 1 FIRST (before labeling): heals the 1-cell gaps that\\n\",\n",
 " \"    //    floating-point cell assignment can leave in the raw raster (e.g.\\n\",\n",
 " \"    //    0.3/0.1 floors to 2 while 0.4/0.1 floors to 4), and provides the\\n\",\n",
 " \"    //    Moore-trace thin-line safety. Labeling the raw raster instead\\n\",\n",
 " \"    //    fragmented a single rectangle into hundreds of components. --\\n\",\n",
 " \"    var grown = new Uint8Array(W * H);\\n\",\n",
 " \"    for (var dyy = 0; dyy < H; dyy++) {\\n\",\n",
 " \"      for (var dxx = 0; dxx < W; dxx++) {\\n\",\n",
 " \"        if (!occ[dyy * W + dxx]) continue;\\n\",\n",
 " \"        for (var oy = -1; oy <= 1; oy++) {\\n\",\n",
 " \"          for (var ox = -1; ox <= 1; ox++) {\\n\",\n",
 " \"            var zx = dxx + ox, zy = dyy + oy;\\n\",\n",
 " \"            if (zx >= 0 && zy >= 0 && zx < W && zy < H) grown[zy * W + zx] = 1;\\n\",\n",
 " \"          }\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    occ = grown;\\n\",\n",
 " \"    if (onProgress) onProgress('bridge');\\n\",\n",
 " \"\\n\",\n",
 " \"    // -- label components (8-conn) and bridge them with thin MST corridors\\n\",\n",
 " \"    //    at their nearest points (the fully-cinched baseline outline) --\\n\",\n",
 " \"    function labelComponents() {\\n\",\n",
 " \"      var labels = new Int32Array(W * H);\\n\",\n",
 " \"      var ncomp = 0;\\n\",\n",
 " \"      var fstack = [];\\n\",\n",
 " \"      for (var si = 0; si < W * H; si++) {\\n\",\n",
 " \"        if (!occ[si] || labels[si]) continue;\\n\",\n",
 " \"        ncomp++;\\n\",\n",
 " \"        labels[si] = ncomp;\\n\",\n",
 " \"        fstack.push(si);\\n\",\n",
 " \"        while (fstack.length) {\\n\",\n",
 " \"          var fc = fstack.pop();\\n\",\n",
 " \"          var fy = (fc / W) | 0, fx = fc % W;\\n\",\n",
 " \"          for (var qy = -1; qy <= 1; qy++) {\\n\",\n",
 " \"            for (var qx = -1; qx <= 1; qx++) {\\n\",\n",
 " \"              var gx = fx + qx, gy = fy + qy;\\n\",\n",
 " \"              if (gx < 0 || gy < 0 || gx >= W || gy >= H) continue;\\n\",\n",
 " \"              var gi = gy * W + gx;\\n\",\n",
 " \"              if (occ[gi] && !labels[gi]) { labels[gi] = ncomp; fstack.push(gi); }\\n\",\n",
 " \"            }\\n\",\n",
 " \"          }\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"      return { labels: labels, ncomp: ncomp };\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    function bridgeComponents(lab, ncomp, carve) {\\n\",\n",
 " \"      var INF = 1 << 29;\\n\",\n",
 " \"      var dist = new Int32Array(W * H).fill(INF);\\n\",\n",
 " \"      var near = new Int32Array(W * H);\\n\",\n",
 " \"      var frontier = [];\\n\",\n",
 " \"      for (var bi = 0; bi < W * H; bi++) {\\n\",\n",
 " \"        if (lab[bi]) { dist[bi] = 0; near[bi] = lab[bi]; frontier.push(bi); }\\n\",\n",
 " \"      }\\n\",\n",
 " \"      var edgeBest = {};\\n\",\n",
 " \"      while (frontier.length) {\\n\",\n",
 " \"        var nextFrontier = [];\\n\",\n",
 " \"        for (var qf = 0; qf < frontier.length; qf++) {\\n\",\n",
 " \"          var cc = frontier[qf];\\n\",\n",
 " \"          var cyq = (cc / W) | 0, cxq = cc % W;\\n\",\n",
 " \"          for (var ey = -1; ey <= 1; ey++) {\\n\",\n",
 " \"            for (var ex = -1; ex <= 1; ex++) {\\n\",\n",
 " \"              if (!ex && !ey) continue;\\n\",\n",
 " \"              var hx = cxq + ex, hy = cyq + ey;\\n\",\n",
 " \"              if (hx < 0 || hy < 0 || hx >= W || hy >= H) continue;\\n\",\n",
 " \"              var hi = hy * W + hx;\\n\",\n",
 " \"              if (dist[hi] === INF) {\\n\",\n",
 " \"                dist[hi] = dist[cc] + 1;\\n\",\n",
 " \"                near[hi] = near[cc];\\n\",\n",
 " \"                nextFrontier.push(hi);\\n\",\n",
 " \"              } else if (near[hi] !== near[cc]) {\\n\",\n",
 " \"                var a = Math.min(near[hi], near[cc]), b = Math.max(near[hi], near[cc]);\\n\",\n",
 " \"                var key = a + ':' + b;\\n\",\n",
 " \"                var gap = dist[hi] + dist[cc];\\n\",\n",
 " \"                if (!edgeBest[key] || gap < edgeBest[key].gap) {\\n\",\n",
 " \"                  edgeBest[key] = { gap: gap, c1: cc, c2: hi, a: a, b: b };\\n\",\n",
 " \"                }\\n\",\n",
 " \"              }\\n\",\n",
 " \"            }\\n\",\n",
 " \"          }\\n\",\n",
 " \"        }\\n\",\n",
 " \"        frontier = nextFrontier;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      var edges = Object.keys(edgeBest).map(function (k) { return edgeBest[k]; });\\n\",\n",
 " \"      edges.sort(function (u, v) { return u.gap - v.gap; });\\n\",\n",
 " \"      var parent = new Int32Array(ncomp + 1);\\n\",\n",
 " \"      for (var pi = 0; pi <= ncomp; pi++) parent[pi] = pi;\\n\",\n",
 " \"      function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }\\n\",\n",
 " \"      function mark(cell) {\\n\",\n",
 " \"        var my = (cell / W) | 0, mx = cell % W;\\n\",\n",
 " \"        for (var ky = -1; ky <= 1; ky++) {\\n\",\n",
 " \"          for (var kx = -1; kx <= 1; kx++) {\\n\",\n",
 " \"            var px3 = mx + kx, py3 = my + ky;\\n\",\n",
 " \"            if (px3 >= 0 && py3 >= 0 && px3 < W && py3 < H) occ[py3 * W + px3] = 1;\\n\",\n",
 " \"          }\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"      function descend(cell) {\\n\",\n",
 " \"        var cur = cell;\\n\",\n",
 " \"        var guard = 0;\\n\",\n",
 " \"        while (dist[cur] > 0 && guard++ < W * H) {\\n\",\n",
 " \"          mark(cur);\\n\",\n",
 " \"          var by3 = (cur / W) | 0, bx3 = cur % W;\\n\",\n",
 " \"          var bestN = cur;\\n\",\n",
 " \"          for (var wy = -1; wy <= 1; wy++) {\\n\",\n",
 " \"            for (var wx = -1; wx <= 1; wx++) {\\n\",\n",
 " \"              var vx = bx3 + wx, vy = by3 + wy;\\n\",\n",
 " \"              if (vx < 0 || vy < 0 || vx >= W || vy >= H) continue;\\n\",\n",
 " \"              var vi = vy * W + vx;\\n\",\n",
 " \"              if (dist[vi] < dist[bestN]) bestN = vi;\\n\",\n",
 " \"            }\\n\",\n",
 " \"          }\\n\",\n",
 " \"          if (bestN === cur) break;\\n\",\n",
 " \"          cur = bestN;\\n\",\n",
 " \"        }\\n\",\n",
 " \"        mark(cur);\\n\",\n",
 " \"      }\\n\",\n",
 " \"      var used = 0, maxGap = 0;\\n\",\n",
 " \"      for (var eix = 0; eix < edges.length; eix++) {\\n\",\n",
 " \"        var ed = edges[eix];\\n\",\n",
 " \"        var ra = find(ed.a), rb = find(ed.b);\\n\",\n",
 " \"        if (ra === rb) continue;\\n\",\n",
 " \"        parent[ra] = rb;\\n\",\n",
 " \"        used++;\\n\",\n",
 " \"        if (ed.gap > maxGap) maxGap = ed.gap;\\n\",\n",
 " \"        if (carve) { descend(ed.c1); descend(ed.c2); }\\n\",\n",
 " \"      }\\n\",\n",
 " \"      return { bridges: used, maxGap: maxGap };\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    // ==== Four-state outline model (v0.25) ====\\n\",\n",
 " \"    // Slider t in 0..12 with semantic anchors, spacing-independent because\\n\",\n",
 " \"    // the merge radius derives from the MEASURED largest inter-part gap:\\n\",\n",
 " \"    //   t = 12  shrink-wrapped: every shape hugged, thin traversal necks\\n\",\n",
 " \"    //   t = 8   merged single shape: interstitial gaps filled (closing at\\n\",\n",
 " \"    //           the radius that unifies all parts), still following bumps\\n\",\n",
 " \"    //   t = 4   convex hull: one loop catching the extreme x/y features\\n\",\n",
 " \"    //   t = 0   bounding box\\n\",\n",
 " \"    //   8..12 interpolates merge radius; 4..8 interpolates pocket depth on\\n\",\n",
 " \"    //   the merged shape; 0..4 morphs convex hull toward the box.\\n\",\n",
 " \"    var t12 = (closeRadius === undefined || closeRadius === null) ? 12 : Math.max(0, Math.min(12, closeRadius));\\n\",\n",
 " \"\\n\",\n",
 " \"    var lab1 = labelComponents();\\n\",\n",
 " \"    var ncomp = lab1.ncomp;\\n\",\n",
 " \"    var bridgeCount = ncomp > 1 ? bridgeComponents(lab1.labels, ncomp, true).bridges : 0;\\n\",\n",
 " \"    if (onProgress) onProgress('trace');\\n\",\n",
 " \"\\n\",\n",
 " \"        function at(x, y) { return x >= 0 && y >= 0 && x < W && y < H && occ[y * W + x] === 1; }\\n\",\n",
 " \"\\n\",\n",
 " \"    // Start cell: first occupied scanning rows from min Y up, then min X —\\n\",\n",
 " \"    // guaranteed to be on the outer boundary, with its W neighbour empty.\\n\",\n",
 " \"    var start = null;\\n\",\n",
 " \"    for (var sy = 0; sy < H && !start; sy++) {\\n\",\n",
 " \"      for (var sx = 0; sx < W; sx++) {\\n\",\n",
 " \"        if (at(sx, sy)) { start = [sx, sy]; break; }\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (!start) return [];\\n\",\n",
 " \"\\n\",\n",
 " \"    // Coverage: an occupied cell counts as covered if it belongs to the\\n\",\n",
 " \"    // traced component OR is enclosed by it (not exposed to the exterior).\\n\",\n",
 " \"    // The enclosure part matters: pocket/spiral interior passes are\\n\",\n",
 " \"    // separate components geometrically but sit inside the outline and\\n\",\n",
 " \"    // need no bridging. Unlike point-in-polygon on the snapped hull, this\\n\",\n",
 " \"    // grid test cannot be fooled by snapping-induced self-intersections.\\n\",\n",
 " \"    var totalOcc = 0;\\n\",\n",
 " \"    for (var ti = 0; ti < W * H; ti++) if (occ[ti]) totalOcc++;\\n\",\n",
 " \"\\n\",\n",
 " \"    // (a) cells connected to the traced start component (8-conn)\\n\",\n",
 " \"    var visited = new Uint8Array(W * H);\\n\",\n",
 " \"    var stack = [start[1] * W + start[0]];\\n\",\n",
 " \"    visited[stack[0]] = 1;\\n\",\n",
 " \"    while (stack.length) {\\n\",\n",
 " \"      var cell = stack.pop();\\n\",\n",
 " \"      var cy0 = (cell / W) | 0, cx0 = cell % W;\\n\",\n",
 " \"      for (var ddy = -1; ddy <= 1; ddy++) {\\n\",\n",
 " \"        for (var ddx = -1; ddx <= 1; ddx++) {\\n\",\n",
 " \"          var nx0 = cx0 + ddx, ny0 = cy0 + ddy;\\n\",\n",
 " \"          if (nx0 < 0 || ny0 < 0 || nx0 >= W || ny0 >= H) continue;\\n\",\n",
 " \"          var ni = ny0 * W + nx0;\\n\",\n",
 " \"          if (occ[ni] && !visited[ni]) { visited[ni] = 1; stack.push(ni); }\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    // (b) exterior empty space: flood the empty cells from the grid border\\n\",\n",
 " \"    // (4-conn so it can't leak diagonally through an 8-connected wall)\\n\",\n",
 " \"    var outside = new Uint8Array(W * H);\\n\",\n",
 " \"    var ostack = [];\\n\",\n",
 " \"    for (var bx = 0; bx < W; bx++) {\\n\",\n",
 " \"      if (!occ[bx]) { outside[bx] = 1; ostack.push(bx); }\\n\",\n",
 " \"      var bi = (H - 1) * W + bx;\\n\",\n",
 " \"      if (!occ[bi] && !outside[bi]) { outside[bi] = 1; ostack.push(bi); }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    for (var by = 0; by < H; by++) {\\n\",\n",
 " \"      var li = by * W;\\n\",\n",
 " \"      if (!occ[li] && !outside[li]) { outside[li] = 1; ostack.push(li); }\\n\",\n",
 " \"      var ri = by * W + (W - 1);\\n\",\n",
 " \"      if (!occ[ri] && !outside[ri]) { outside[ri] = 1; ostack.push(ri); }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    while (ostack.length) {\\n\",\n",
 " \"      var oc = ostack.pop();\\n\",\n",
 " \"      var oy = (oc / W) | 0, ox = oc % W;\\n\",\n",
 " \"      var nbs = [[ox - 1, oy], [ox + 1, oy], [ox, oy - 1], [ox, oy + 1]];\\n\",\n",
 " \"      for (var nb = 0; nb < 4; nb++) {\\n\",\n",
 " \"        var qx = nbs[nb][0], qy = nbs[nb][1];\\n\",\n",
 " \"        if (qx < 0 || qy < 0 || qx >= W || qy >= H) continue;\\n\",\n",
 " \"        var qi = qy * W + qx;\\n\",\n",
 " \"        if (!occ[qi] && !outside[qi]) { outside[qi] = 1; ostack.push(qi); }\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    var covered = 0;\\n\",\n",
 " \"    for (var cy2 = 0; cy2 < H; cy2++) {\\n\",\n",
 " \"      for (var cx2 = 0; cx2 < W; cx2++) {\\n\",\n",
 " \"        var ii = cy2 * W + cx2;\\n\",\n",
 " \"        if (!occ[ii]) continue;\\n\",\n",
 " \"        if (visited[ii]) { covered++; continue; }\\n\",\n",
 " \"        // Enclosed if no 8-neighbour is exterior empty space\\n\",\n",
 " \"        var exposed = false;\\n\",\n",
 " \"        for (var ey = -1; ey <= 1 && !exposed; ey++) {\\n\",\n",
 " \"          for (var ex = -1; ex <= 1 && !exposed; ex++) {\\n\",\n",
 " \"            var px2 = cx2 + ex, py2 = cy2 + ey;\\n\",\n",
 " \"            if (px2 < 0 || py2 < 0 || px2 >= W || py2 >= H) { exposed = true; break; }\\n\",\n",
 " \"            if (outside[py2 * W + px2]) exposed = true;\\n\",\n",
 " \"          }\\n\",\n",
 " \"        }\\n\",\n",
 " \"        if (!exposed) covered++;\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var coverage = totalOcc > 0 ? covered / totalOcc : 0;\\n\",\n",
 " \"\\n\",\n",
 " \"    // Moore neighbour tracing, 8 directions clockwise starting at W.\\n\",\n",
 " \"    var NB = [[-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1]];\\n\",\n",
 " \"    function dirIndex(dx, dy) {\\n\",\n",
 " \"      for (var i = 0; i < 8; i++) { if (NB[i][0] === dx && NB[i][1] === dy) return i; }\\n\",\n",
 " \"      return 0;\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    var cells = [start.slice()];\\n\",\n",
 " \"    var p = start.slice();\\n\",\n",
 " \"    var backtrack = 0; // W of start is empty by construction of the scan\\n\",\n",
 " \"    var firstFound = -1;\\n\",\n",
 " \"    var startVisits = 0;\\n\",\n",
 " \"    var maxSteps = W * H * 4;\\n\",\n",
 " \"    for (var s = 0; s < maxSteps; s++) {\\n\",\n",
 " \"      var found = -1;\\n\",\n",
 " \"      for (var i = 1; i <= 8; i++) {\\n\",\n",
 " \"        var d = (backtrack + i) % 8;\\n\",\n",
 " \"        if (at(p[0] + NB[d][0], p[1] + NB[d][1])) { found = d; break; }\\n\",\n",
 " \"      }\\n\",\n",
 " \"      if (found < 0) break; // isolated single cell\\n\",\n",
 " \"      if (s === 0) {\\n\",\n",
 " \"        firstFound = found;\\n\",\n",
 " \"      } else if (p[0] === start[0] && p[1] === start[1]) {\\n\",\n",
 " \"        // Jacob's stopping criterion, exit-direction form: we are back at\\n\",\n",
 " \"        // the start cell and about to move again. If the move we would\\n\",\n",
 " \"        // make equals the very first move, the boundary walk has closed —\\n\",\n",
 " \"        // stop BEFORE re-walking it (a same-cell-revisit stop terminates\\n\",\n",
 " \"        // too early on spurs/necks where the boundary legitimately passes\\n\",\n",
 " \"        // the start cell twice; a lenient visit-count stop walks the whole\\n\",\n",
 " \"        // boundary twice, doubling the polygon and breaking everything\\n\",\n",
 " \"        // downstream). Visit cap kept as a pure safety net.\\n\",\n",
 " \"        if (found === firstFound) break;\\n\",\n",
 " \"        if (++startVisits >= 3) break;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      var prevD = (found + 7) % 8; // last empty neighbour before the hit\\n\",\n",
 " \"      var ex = p[0] + NB[prevD][0], ey = p[1] + NB[prevD][1];\\n\",\n",
 " \"      p = [p[0] + NB[found][0], p[1] + NB[found][1]];\\n\",\n",
 " \"      backtrack = dirIndex(ex - p[0], ey - p[1]);\\n\",\n",
 " \"      if (!(p[0] === start[0] && p[1] === start[1])) cells.push(p.slice());\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"        if (onProgress) onProgress('snap');\\n\",\n",
 " \"    // Cells -> world coordinates (cell centers).\\n\",\n",
 " \"    var contour = cells.map(function (c) {\\n\",\n",
 " \"      return { x: minX + (c[0] + 0.5) * step, y: minY + (c[1] + 0.5) * step };\\n\",\n",
 " \"    });\\n\",\n",
 " \"\\n\",\n",
 " \"    // Coarse pre-simplify on the raster contour, then snap to exact\\n\",\n",
 " \"    // toolpath geometry, then final collinear cleanup. The fast linear\\n\",\n",
 " \"    // reduction first makes this tractable on huge boundaries.\\n\",\n",
 " \"    contour = fastCollinearReduce(contour);\\n\",\n",
 " \"    contour = simplifyHull(contour, step * 0.75);\\n\",\n",
 " \"\\n\",\n",
 " \"    // Geometry-exact snapping (v0.6). Nearest-SAMPLE snapping left vertices\\n\",\n",
 " \"    // up to a grid cell off (≈5.5 mm on a 48\\\" part). Instead:\\n\",\n",
 " \"    //  - a contour vertex whose neighbours turn sharply is a CORNER: snap it\\n\",\n",
 " \"    //    to the nearest true toolpath vertex (segment endpoint / arc\\n\",\n",
 " \"    //    tessellation point), giving exact corner coordinates;\\n\",\n",
 " \"    //  - a straight-run vertex snaps by perpendicular projection onto the\\n\",\n",
 " \"    //    nearest toolpath segment, so it lies exactly ON the path.\\n\",\n",
 " \"    // Accuracy is now independent of grid resolution.\\n\",\n",
 " \"    var polys = densified.polys || [];\\n\",\n",
 " \"    var snapR = (dil + 2.5) * step;\\n\",\n",
 " \"\\n\",\n",
 " \"    function nearestPolyVertex(v) {\\n\",\n",
 " \"      var best = null, bestD = Infinity;\\n\",\n",
 " \"      for (var pi = 0; pi < polys.length; pi++) {\\n\",\n",
 " \"        var poly = polys[pi];\\n\",\n",
 " \"        for (var vi = 0; vi < poly.length; vi++) {\\n\",\n",
 " \"          var d = Math.hypot(poly[vi].x - v.x, poly[vi].y - v.y);\\n\",\n",
 " \"          if (d < bestD) { bestD = d; best = poly[vi]; }\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"      return { p: best, d: bestD };\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    function nearestPolyProjection(v) {\\n\",\n",
 " \"      var best = null, bestD = Infinity;\\n\",\n",
 " \"      for (var pi = 0; pi < polys.length; pi++) {\\n\",\n",
 " \"        var poly = polys[pi];\\n\",\n",
 " \"        for (var vi = 0; vi < poly.length - 1; vi++) {\\n\",\n",
 " \"          var ax = poly[vi].x, ay = poly[vi].y, bx = poly[vi + 1].x, by = poly[vi + 1].y;\\n\",\n",
 " \"          var dx = bx - ax, dy = by - ay;\\n\",\n",
 " \"          var len2 = dx * dx + dy * dy;\\n\",\n",
 " \"          var t = len2 === 0 ? 0 : ((v.x - ax) * dx + (v.y - ay) * dy) / len2;\\n\",\n",
 " \"          t = Math.max(0, Math.min(1, t));\\n\",\n",
 " \"          var qx = ax + t * dx, qy = ay + t * dy;\\n\",\n",
 " \"          var d = Math.hypot(v.x - qx, v.y - qy);\\n\",\n",
 " \"          if (d < bestD) { bestD = d; best = { x: qx, y: qy }; }\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"      return { p: best, d: bestD };\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    function turnAngleDeg(prev, cur, next) {\\n\",\n",
 " \"      var a1 = Math.atan2(cur.y - prev.y, cur.x - prev.x);\\n\",\n",
 " \"      var a2 = Math.atan2(next.y - cur.y, next.x - cur.x);\\n\",\n",
 " \"      var d = Math.abs(a2 - a1);\\n\",\n",
 " \"      if (d > Math.PI) d = 2 * Math.PI - d;\\n\",\n",
 " \"      return d * 180 / Math.PI;\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    var snapped = contour.map(function (v, i) {\\n\",\n",
 " \"      var prev = contour[(i - 1 + contour.length) % contour.length];\\n\",\n",
 " \"      var next = contour[(i + 1) % contour.length];\\n\",\n",
 " \"      var isCorner = turnAngleDeg(prev, v, next) > 25;\\n\",\n",
 " \"      if (isCorner) {\\n\",\n",
 " \"        var nv = nearestPolyVertex(v);\\n\",\n",
 " \"        if (nv.p && nv.d <= snapR) return { x: nv.p.x, y: nv.p.y };\\n\",\n",
 " \"      }\\n\",\n",
 " \"      var np = nearestPolyProjection(v);\\n\",\n",
 " \"      if (np.p && np.d <= snapR) return np.p;\\n\",\n",
 " \"      var nv2 = nearestPolyVertex(v);\\n\",\n",
 " \"      return (nv2.p && nv2.d <= snapR) ? { x: nv2.p.x, y: nv2.p.y } : v;\\n\",\n",
 " \"    });\\n\",\n",
 " \"\\n\",\n",
 " \"    // Drop consecutive duplicates introduced by snapping.\\n\",\n",
 " \"    var cleaned = [];\\n\",\n",
 " \"    snapped.forEach(function (v) {\\n\",\n",
 " \"      var last = cleaned[cleaned.length - 1];\\n\",\n",
 " \"      if (!last || Math.hypot(last.x - v.x, last.y - v.y) > step * 0.4) cleaned.push(v);\\n\",\n",
 " \"    });\\n\",\n",
 " \"    if (cleaned.length > 2) {\\n\",\n",
 " \"      var first = cleaned[0], lastV = cleaned[cleaned.length - 1];\\n\",\n",
 " \"      if (Math.hypot(first.x - lastV.x, first.y - lastV.y) <= step * 0.4) cleaned.pop();\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    var finalHull = simplifyHull(cleaned, step * 0.6);\\n\",\n",
 " \"\\n\",\n",
 " \"    // Rubber-band tension (the \\\"Outline tightness\\\" slider). The tight hull\\n\",\n",
 " \"    // above is the fully-cinched band. Lower tension lets the band pull\\n\",\n",
 " \"    // taut across concave POCKETS: compute the convex hull of the outline\\n\",\n",
 " \"    // vertices, walk the outline pocket by pocket (runs between\\n\",\n",
 " \"    // consecutive convex-hull vertices), and drop any pocket whose depth\\n\",\n",
 " \"    // exceeds what the tension allows. tension 8 keeps every pocket\\n\",\n",
 " \"    // (tight, necks included); tension 0 keeps none (pure convex belt —\\n\",\n",
 " \"    // tangent wrap, like a band around pulleys); in between, the deepest\\n\",\n",
 " \"    // dips (inter-part necks) are the first to be pulled straight —\\n\",\n",
 " \"    // matching how a physical band relaxes. Closing could not do this:\\n\",\n",
 " \"    // dilate-erode cannot bridge between convexly curving parts at any\\n\",\n",
 " \"    // radius, because the dilated waist is thinner than the radius and\\n\",\n",
 " \"    // erodes away.\\n\",\n",
 " \"    if (onProgress) onProgress('finish');\\n\",\n",
 " \"    // ==== Four-state outline model (v0.25) ====\\n\",\n",
 " \"    // Slider t in 0..12, spacing-independent (thresholds derive from the\\n\",\n",
 " \"    // measured pocket depths of THIS file's outline):\\n\",\n",
 " \"    //   t = 12  shrink-wrapped: every shape hugged, thin traversal necks\\n\",\n",
 " \"    //   t = 8   merged: the band lifts off the deep inter-shape necks and\\n\",\n",
 " \"    //           crosses gaps as straight chords — one ring, still visiting\\n\",\n",
 " \"    //           and hugging every shape (allowed dip = maxDepth/4)\\n\",\n",
 " \"    //   t = 4   convex hull (allowed dip = 0)\\n\",\n",
 " \"    //   t = 0   bounding box\\n\",\n",
 " \"    //   4..12 is the continuous rubber-band allowance maxDepth*((t-4)/8)^2;\\n\",\n",
 " \"    //   0..4 morphs the convex hull toward the box.\\n\",\n",
 " \"    var t12 = (closeRadius === undefined || closeRadius === null) ? 12 : Math.max(0, Math.min(12, closeRadius));\\n\",\n",
 " \"    if (t12 <= 4 && finalHull.length > 3) {\\n\",\n",
 " \"      // Convex end of the range: the true convex hull, computed directly —\\n\",\n",
 " \"      // always simple, always contains every part.\\n\",\n",
 " \"      finalHull = convexHull(finalHull);\\n\",\n",
 " \"      if (t12 < 4 && finalHull.length >= 3) {\\n\",\n",
 " \"        // Support-function interpolation between the convex hull and its\\n\",\n",
 " \"        // bounding box: h_f(theta) = f*h_CH + (1-f)*h_Box. Since the box\\n\",\n",
 " \"        // contains the hull, h_Box >= h_CH everywhere, so h_f >= h_CH — the\\n\",\n",
 " \"        // morph shape PROVABLY contains the convex hull at every slider\\n\",\n",
 " \"        // position (the previous pointwise vertex lerp could cut corners\\n\",\n",
 " \"        // of the geometry when sample correspondences misaligned).\\n\",\n",
 " \"        var f2 = Math.max(0, Math.min(1, t12 / 4));\\n\",\n",
 " \"        var mnX2 = Infinity, mnY2 = Infinity, mxX2 = -Infinity, mxY2 = -Infinity;\\n\",\n",
 " \"        for (var b2 = 0; b2 < finalHull.length; b2++) {\\n\",\n",
 " \"          var bv2 = finalHull[b2];\\n\",\n",
 " \"          if (bv2.x < mnX2) mnX2 = bv2.x; if (bv2.x > mxX2) mxX2 = bv2.x;\\n\",\n",
 " \"          if (bv2.y < mnY2) mnY2 = bv2.y; if (bv2.y > mxY2) mxY2 = bv2.y;\\n\",\n",
 " \"        }\\n\",\n",
 " \"        var KD = 72;\\n\",\n",
 " \"        var hs = new Array(KD);\\n\",\n",
 " \"        for (var kd = 0; kd < KD; kd++) {\\n\",\n",
 " \"          var th = 2 * Math.PI * kd / KD;\\n\",\n",
 " \"          var cth = Math.cos(th), sth = Math.sin(th);\\n\",\n",
 " \"          var hCH = -Infinity;\\n\",\n",
 " \"          for (var hv = 0; hv < finalHull.length; hv++) {\\n\",\n",
 " \"            var dth = finalHull[hv].x * cth + finalHull[hv].y * sth;\\n\",\n",
 " \"            if (dth > hCH) hCH = dth;\\n\",\n",
 " \"          }\\n\",\n",
 " \"          var hBox = Math.max(mnX2 * cth, mxX2 * cth) + Math.max(mnY2 * sth, mxY2 * sth);\\n\",\n",
 " \"          hs[kd] = f2 * hCH + (1 - f2) * hBox;\\n\",\n",
 " \"        }\\n\",\n",
 " \"        // polygon from support lines: intersect consecutive lines, then\\n\",\n",
 " \"        // convex-hull the candidates to prune redundant-line artifacts\\n\",\n",
 " \"        var cand = [];\\n\",\n",
 " \"        for (var kc = 0; kc < KD; kc++) {\\n\",\n",
 " \"          var t1 = 2 * Math.PI * kc / KD, t2 = 2 * Math.PI * ((kc + 1) % KD) / KD;\\n\",\n",
 " \"          var c1 = Math.cos(t1), s1 = Math.sin(t1), c2 = Math.cos(t2), s2 = Math.sin(t2);\\n\",\n",
 " \"          var det = c1 * s2 - c2 * s1;\\n\",\n",
 " \"          if (Math.abs(det) < 1e-12) continue;\\n\",\n",
 " \"          cand.push({ x: (hs[kc] * s2 - hs[(kc + 1) % KD] * s1) / det, y: (c1 * hs[(kc + 1) % KD] - c2 * hs[kc]) / det });\\n\",\n",
 " \"        }\\n\",\n",
 " \"        var morphedH = convexHull(cand);\\n\",\n",
 " \"        if (morphedH && morphedH.length >= 3) {\\n\",\n",
 " \"          var simp2 = simplifyHull(morphedH, step * 0.3);\\n\",\n",
 " \"          finalHull = (simp2 && simp2.length >= 3) ? simp2 : morphedH;\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"    } else if (t12 < 12 && finalHull.length > 3) {\\n\",\n",
 " \"      // 4 < t < 12: top-down recursive band refinement. Anchors start at\\n\",\n",
 " \"      // the convex-hull vertices; each unanchored run between anchors is\\n\",\n",
 " \"      // decided as a whole:\\n\",\n",
 " \"      //   conform  — its max depth fits the allowance (ratio of its own\\n\",\n",
 " \"      //              mouth width + an absolute term ramping over 8..12)\\n\",\n",
 " \"      //   drop     — replaced by the straight chord between its anchors\\n\",\n",
 " \"      //   split    — if the chord would TRAP geometry (a band cannot pass\\n\",\n",
 " \"      //              through material), pin the deepest point and recurse\\n\",\n",
 " \"      //              on both sides\\n\",\n",
 " \"      // Decisions are per-run and top-down, so anchoring cannot creep\\n\",\n",
 " \"      // point-by-point down smooth corridors (the failure of iterative\\n\",\n",
 " \"      // propagation), and trapped-geometry splits make tour-order chords\\n\",\n",
 " \"      // slicing across other parts impossible by construction.\\n\",\n",
 " \"      var chT = convexHull(finalHull);\\n\",\n",
 " \"      var chSetT = new Set(chT);\\n\",\n",
 " \"      var startIdxT = -1;\\n\",\n",
 " \"      for (var siT = 0; siT < finalHull.length; siT++) { if (chSetT.has(finalHull[siT])) { startIdxT = siT; break; } }\\n\",\n",
 " \"      if (startIdxT >= 0) {\\n\",\n",
 " \"        var rot = finalHull.slice(startIdxT).concat(finalHull.slice(0, startIdxT));\\n\",\n",
 " \"        var N = rot.length;\\n\",\n",
 " \"        var anchor = new Uint8Array(N + 1);\\n\",\n",
 " \"        for (var aiT = 0; aiT < N; aiT++) if (chSetT.has(rot[aiT])) anchor[aiT] = 1;\\n\",\n",
 " \"        anchor[N] = 1; // cyclic sentinel (same point as index 0)\\n\",\n",
 " \"        var kRatio, absAllow, maxDepthT = 0;\\n\",\n",
 " \"        // measure max pocket depth for the absolute ramp scale\\n\",\n",
 " \"        {\\n\",\n",
 " \"          var mA = 0;\\n\",\n",
 " \"          for (var mi2 = 1; mi2 <= N; mi2++) {\\n\",\n",
 " \"            if (anchor[mi2]) {\\n\",\n",
 " \"              if (mi2 - mA > 1) {\\n\",\n",
 " \"                var ma2 = rot[mA], mb2 = rot[mi2 % N];\\n\",\n",
 " \"                for (var mq = mA + 1; mq < mi2; mq++) {\\n\",\n",
 " \"                  var mdp = pointSegDist(rot[mq].x, rot[mq].y, ma2.x, ma2.y, mb2.x, mb2.y);\\n\",\n",
 " \"                  if (mdp > maxDepthT) maxDepthT = mdp;\\n\",\n",
 " \"                }\\n\",\n",
 " \"              }\\n\",\n",
 " \"              mA = mi2;\\n\",\n",
 " \"            }\\n\",\n",
 " \"          }\\n\",\n",
 " \"        }\\n\",\n",
 " \"        if (t12 >= 8) {\\n\",\n",
 " \"          kRatio = 0.15;\\n\",\n",
 " \"          absAllow = maxDepthT * Math.pow((t12 - 8) / 4, 2);\\n\",\n",
 " \"        } else {\\n\",\n",
 " \"          kRatio = 0.15 * Math.pow((t12 - 4) / 4, 2);\\n\",\n",
 " \"          absAllow = 0;\\n\",\n",
 " \"        }\\n\",\n",
 " \"        var gpts = densified.points || [];\\n\",\n",
 " \"        var trapStride = Math.max(1, Math.floor(gpts.length / 4000));\\n\",\n",
 " \"        function runTrapsGeometry(from, to) {\\n\",\n",
 " \"          var poly = [];\\n\",\n",
 " \"          for (var rp = from; rp <= to; rp++) poly.push(rot[rp % N]);\\n\",\n",
 " \"          if (poly.length < 3) return false;\\n\",\n",
 " \"          var mnPX = Infinity, mnPY = Infinity, mxPX = -Infinity, mxPY = -Infinity;\\n\",\n",
 " \"          for (var rb = 0; rb < poly.length; rb++) {\\n\",\n",
 " \"            var rv = poly[rb];\\n\",\n",
 " \"            if (rv.x < mnPX) mnPX = rv.x; if (rv.x > mxPX) mxPX = rv.x;\\n\",\n",
 " \"            if (rv.y < mnPY) mnPY = rv.y; if (rv.y > mxPY) mxPY = rv.y;\\n\",\n",
 " \"          }\\n\",\n",
 " \"          for (var gp = 0; gp < gpts.length; gp += trapStride) {\\n\",\n",
 " \"            var q = gpts[gp];\\n\",\n",
 " \"            if (q.x < mnPX || q.x > mxPX || q.y < mnPY || q.y > mxPY) continue;\\n\",\n",
 " \"            var inside = false;\\n\",\n",
 " \"            for (var pi2 = 0, pj2 = poly.length - 1; pi2 < poly.length; pj2 = pi2++) {\\n\",\n",
 " \"              var qi = poly[pi2], qj = poly[pj2];\\n\",\n",
 " \"              if ((qi.y > q.y) !== (qj.y > q.y) && q.x < (qj.x - qi.x) * (q.y - qi.y) / (qj.y - qi.y) + qi.x) inside = !inside;\\n\",\n",
 " \"            }\\n\",\n",
 " \"            if (inside) {\\n\",\n",
 " \"              // boundary points of the run itself register as epsilon-inside;\\n\",\n",
 " \"              // trapped MATERIAL is well inside — require a clear margin\\n\",\n",
 " \"              var margin = step * 2.5;\\n\",\n",
 " \"              var clear = true;\\n\",\n",
 " \"              for (var me = 0; me < poly.length; me++) {\\n\",\n",
 " \"                var ea2 = poly[me], eb2 = poly[(me + 1) % poly.length];\\n\",\n",
 " \"                if (pointSegDist(q.x, q.y, ea2.x, ea2.y, eb2.x, eb2.y) < margin) { clear = false; break; }\\n\",\n",
 " \"              }\\n\",\n",
 " \"              if (clear) return true;\\n\",\n",
 " \"            }\\n\",\n",
 " \"          }\\n\",\n",
 " \"          return false;\\n\",\n",
 " \"        }\\n\",\n",
 " \"        // polygon orientation: interior is LEFT of travel for CCW\\n\",\n",
 " \"        var shoel = 0;\\n\",\n",
 " \"        for (var so = 0; so < N; so++) {\\n\",\n",
 " \"          var sp1 = rot[so], sp2 = rot[(so + 1) % N];\\n\",\n",
 " \"          shoel += sp1.x * sp2.y - sp2.x * sp1.y;\\n\",\n",
 " \"        }\\n\",\n",
 " \"        var ccwS = shoel >= 0 ? 1 : -1;\\n\",\n",
 " \"        var refineStack = [];\\n\",\n",
 " \"        var rA = 0;\\n\",\n",
 " \"        for (var w4 = 1; w4 <= N; w4++) {\\n\",\n",
 " \"          if (anchor[w4]) { if (w4 - rA > 1) refineStack.push([rA, w4]); rA = w4; }\\n\",\n",
 " \"        }\\n\",\n",
 " \"        var guard = 0;\\n\",\n",
 " \"        while (refineStack.length && guard++ < N * 4) {\\n\",\n",
 " \"          var seg2 = refineStack.pop();\\n\",\n",
 " \"          var sa = seg2[0], sb = seg2[1];\\n\",\n",
 " \"          if (sb - sa <= 1) continue;\\n\",\n",
 " \"          var pa3 = rot[sa], pb3 = rot[sb % N];\\n\",\n",
 " \"          var mouth = Math.hypot(pb3.x - pa3.x, pb3.y - pa3.y);\\n\",\n",
 " \"          var runAllowed = kRatio * mouth + absAllow;\\n\",\n",
 " \"          var maxD2 = -1, maxI2 = -1, maxOut = -1, maxOutI = -1;\\n\",\n",
 " \"          var ex2 = pb3.x - pa3.x, ey2 = pb3.y - pa3.y;\\n\",\n",
 " \"          var elen2 = Math.hypot(ex2, ey2) || 1e-9;\\n\",\n",
 " \"          for (var q3 = sa + 1; q3 < sb; q3++) {\\n\",\n",
 " \"            var d3 = pointSegDist(rot[q3].x, rot[q3].y, pa3.x, pa3.y, pb3.x, pb3.y);\\n\",\n",
 " \"            if (d3 > maxD2) { maxD2 = d3; maxI2 = q3; }\\n\",\n",
 " \"            // signed side: negative cross*ccw = OUTWARD of the chord\\n\",\n",
 " \"            var crs = ((ex2) * (rot[q3].y - pa3.y) - (ey2) * (rot[q3].x - pa3.x)) * ccwS;\\n\",\n",
 " \"            var outD = -crs / elen2;\\n\",\n",
 " \"            if (outD > maxOut) { maxOut = outD; maxOutI = q3; }\\n\",\n",
 " \"          }\\n\",\n",
 " \"          if (maxOut > step) {\\n\",\n",
 " \"            // The run bulges OUTWARD past its chord (sub-chords after\\n\",\n",
 " \"            // splits aren't convex-hull edges). Dropping would slice the\\n\",\n",
 " \"            // bulge off the outline — pin the most outward point instead\\n\",\n",
 " \"            // and refine both sides.\\n\",\n",
 " \"            anchor[maxOutI] = 1;\\n\",\n",
 " \"            refineStack.push([sa, maxOutI]);\\n\",\n",
 " \"            refineStack.push([maxOutI, sb]);\\n\",\n",
 " \"          } else if (maxD2 <= runAllowed) {\\n\",\n",
 " \"            for (var q4 = sa + 1; q4 < sb; q4++) anchor[q4] = 1; // conform\\n\",\n",
 " \"          } else if (runTrapsGeometry(sa, sb)) {\\n\",\n",
 " \"            anchor[maxI2] = 1; // pin on the trapped material, refine both sides\\n\",\n",
 " \"            refineStack.push([sa, maxI2]);\\n\",\n",
 " \"            refineStack.push([maxI2, sb]);\\n\",\n",
 " \"          }\\n\",\n",
 " \"          // else: whole run stays dropped (straight chord)\\n\",\n",
 " \"        }\\n\",\n",
 " \"        var banded = [];\\n\",\n",
 " \"        for (var bi2 = 0; bi2 < N; bi2++) if (anchor[bi2]) banded.push(rot[bi2]);\\n\",\n",
 " \"        if (banded.length >= 3) finalHull = banded;\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    // Outward clearance offset (all slider positions): hull vertices sit ON\\n\",\n",
 " \"    // the toolpath, so chords between them cut inside smooth arcs by the\\n\",\n",
 " \"    // sagitta (measured up to ~0.7 mm). The outline's contract is \\\"always\\n\",\n",
 " \"    // OUTSIDE the cut\\\", so push every vertex out along its angle-bisector\\n\",\n",
 " \"    // normal by a small clearance. Thin neck out-and-backs offset away from\\n\",\n",
 " \"    // each other (outward normals oppose), so no self-crossing at this\\n\",\n",
 " \"    // scale.\\n\",\n",
 " \"    var clearance = Math.max(step * 2, 1.0 / (densified.mmScale || 1)); // >= 1 mm in real units\\n\",\n",
 " \"    if (finalHull.length >= 3) {\\n\",\n",
 " \"      var sgn = 0;\\n\",\n",
 " \"      for (var oa = 0; oa < finalHull.length; oa++) {\\n\",\n",
 " \"        var ov1 = finalHull[oa], ov2 = finalHull[(oa + 1) % finalHull.length];\\n\",\n",
 " \"        sgn += ov1.x * ov2.y - ov2.x * ov1.y;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      var ccw = sgn >= 0 ? 1 : -1;\\n\",\n",
 " \"      var offset = [];\\n\",\n",
 " \"      for (var ob = 0; ob < finalHull.length; ob++) {\\n\",\n",
 " \"        var pv = finalHull[(ob - 1 + finalHull.length) % finalHull.length];\\n\",\n",
 " \"        var cv = finalHull[ob];\\n\",\n",
 " \"        var nv = finalHull[(ob + 1) % finalHull.length];\\n\",\n",
 " \"        var e1x = cv.x - pv.x, e1y = cv.y - pv.y;\\n\",\n",
 " \"        var e2x = nv.x - cv.x, e2y = nv.y - cv.y;\\n\",\n",
 " \"        var l1 = Math.hypot(e1x, e1y) || 1e-9, l2 = Math.hypot(e2x, e2y) || 1e-9;\\n\",\n",
 " \"        // outward normals for CCW polygons point right of travel: (dy, -dx)\\n\",\n",
 " \"        var n1x = ccw * e1y / l1, n1y = -ccw * e1x / l1;\\n\",\n",
 " \"        var n2x = ccw * e2y / l2, n2y = -ccw * e2x / l2;\\n\",\n",
 " \"        var bx = n1x + n2x, by = n1y + n2y;\\n\",\n",
 " \"        var bl = Math.hypot(bx, by);\\n\",\n",
 " \"        if (bl < 1e-9) { bx = n1x; by = n1y; bl = 1; }\\n\",\n",
 " \"        bx /= bl; by /= bl;\\n\",\n",
 " \"        var cosHalf = Math.max(0.34, (1 + (n1x * n2x + n1y * n2y)) / 2 > 0 ? Math.sqrt((1 + (n1x * n2x + n1y * n2y)) / 2) : 0.34);\\n\",\n",
 " \"        var d = Math.min(clearance / cosHalf, clearance * 3);\\n\",\n",
 " \"        offset.push({ x: cv.x + bx * d, y: cv.y + by * d });\\n\",\n",
 " \"      }\\n\",\n",
 " \"      finalHull = offset;\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    finalHull.coverage = coverage;\\n\",\n",
 " \"    finalHull.componentCount = ncomp;\\n\",\n",
 " \"    finalHull.bridgeCount = bridgeCount;\\n\",\n",
 " \"    return finalHull;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  // Viewer — rewritten for v0.2.\\n\",\n",
 " \"  //\\n\",\n",
 " \"  // v0.1 bug: the SVG had a viewBox captured from clientWidth/Height at\\n\",\n",
 " \"  // render time (often before the dialog finished layout), and click math\\n\",\n",
 " \"  // assumed the drawing filled the element. SVG's default\\n\",\n",
 " \"  // preserveAspectRatio letterboxes instead, so the effective scale\\n\",\n",
 " \"  // differed per-axis: clicks were accurate at center and drifted outward\\n\",\n",
 " \"  // with quadrant-dependent sign — exactly the symptom reported.\\n\",\n",
 " \"  //\\n\",\n",
 " \"  // v0.2 removes viewBox entirely (so 1 SVG user unit == 1 CSS pixel,\\n\",\n",
 " \"  // always exact), renders geometry in raw world (mm) coordinates inside a\\n\",\n",
 " \"  // single <g>, and maps world<->screen through one explicit affine\\n\",\n",
 " \"  // transform we fully control:\\n\",\n",
 " \"  //     screenX = tx + scale * worldX\\n\",\n",
 " \"  //     screenY = ty - scale * worldY   (Y-up flip)\\n\",\n",
 " \"  // Zoom (wheel, anchored at the cursor), pan (drag), fit, and click\\n\",\n",
 " \"  // hit-testing all share this same transform, so they can't disagree.\\n\",\n",
 " \"  // Stroke widths use vector-effect=\\\"non-scaling-stroke\\\"; dash patterns\\n\",\n",
 " \"  // and marker radii are divided by scale on every transform change so\\n\",\n",
 " \"  // they stay screen-sized at any zoom.\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  var FIT_PAD = 26;\\n\",\n",
 " \"\\n\",\n",
 " \"  function Viewer(svgEl, onSelect) {\\n\",\n",
 " \"    var self = this;\\n\",\n",
 " \"    this.svg = svgEl;\\n\",\n",
 " \"    this.onSelect = onSelect;\\n\",\n",
 " \"    this.scale = 1;\\n\",\n",
 " \"    this.tx = 0;\\n\",\n",
 " \"    this.ty = 0;\\n\",\n",
 " \"    this.minScale = 1;\\n\",\n",
 " \"    this.parsed = null;\\n\",\n",
 " \"    this.overlay = {};\\n\",\n",
 " \"    this.userTransformed = false;\\n\",\n",
 " \"\\n\",\n",
 " \"    svgEl.addEventListener('wheel', function (e) {\\n\",\n",
 " \"      if (!self.parsed) return;\\n\",\n",
 " \"      e.preventDefault();\\n\",\n",
 " \"      var rect = svgEl.getBoundingClientRect();\\n\",\n",
 " \"      var sx = e.clientX - rect.left, sy = e.clientY - rect.top;\\n\",\n",
 " \"      var w = self.screenToWorld(sx, sy);\\n\",\n",
 " \"      var factor = e.deltaY < 0 ? 1.25 : 0.8;\\n\",\n",
 " \"      var ns = self.scale * factor;\\n\",\n",
 " \"      ns = Math.max(self.minScale * 0.2, Math.min(self.minScale * 500, ns));\\n\",\n",
 " \"      self.scale = ns;\\n\",\n",
 " \"      // keep the world point under the cursor fixed while zooming\\n\",\n",
 " \"      self.tx = sx - ns * w.x;\\n\",\n",
 " \"      self.ty = sy + ns * w.y;\\n\",\n",
 " \"      self.userTransformed = true;\\n\",\n",
 " \"      self.applyTransform();\\n\",\n",
 " \"      self.scheduleCullRender();\\n\",\n",
 " \"    }, { passive: false });\\n\",\n",
 " \"\\n\",\n",
 " \"    var drag = null;\\n\",\n",
 " \"    var mouseLongTimer = null;\\n\",\n",
 " \"    function worldAtClient(cx, cy) {\\n\",\n",
 " \"      var rect = svgEl.getBoundingClientRect();\\n\",\n",
 " \"      return self.screenToWorld(cx - rect.left, cy - rect.top);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    svgEl.addEventListener('mousedown', function (e) {\\n\",\n",
 " \"      if (e.button !== 0) return;\\n\",\n",
 " \"      var w = worldAtClient(e.clientX, e.clientY);\\n\",\n",
 " \"      // Grabbing the target marker enters creep-drag mode instead of pan.\\n\",\n",
 " \"      var mode = (self.hitTarget && self.hitTarget(w)) ? 'target' : 'pan';\\n\",\n",
 " \"      drag = { x: e.clientX, y: e.clientY, tx: self.tx, ty: self.ty, moved: false, target: e.target, mode: mode, longFired: false };\\n\",\n",
 " \"      // Hold-left-click (600 ms, no movement) sets the target point —\\n\",\n",
 " \"      // mouse equivalent of a touch long-press, but with no context menu.\\n\",\n",
 " \"      if (mode === 'pan' && self.onLongPress) {\\n\",\n",
 " \"        mouseLongTimer = setTimeout(function () {\\n\",\n",
 " \"          mouseLongTimer = null;\\n\",\n",
 " \"          if (drag && !drag.moved) {\\n\",\n",
 " \"            drag.longFired = true;\\n\",\n",
 " \"            self.onLongPress(worldAtClient(drag.x, drag.y));\\n\",\n",
 " \"          }\\n\",\n",
 " \"        }, 600);\\n\",\n",
 " \"      }\\n\",\n",
 " \"      e.preventDefault();\\n\",\n",
 " \"    });\\n\",\n",
 " \"    window.addEventListener('mousemove', function (e) {\\n\",\n",
 " \"      if (!drag) return;\\n\",\n",
 " \"      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;\\n\",\n",
 " \"      if (!drag.moved && Math.hypot(dx, dy) < 4) return;\\n\",\n",
 " \"      drag.moved = true;\\n\",\n",
 " \"      if (mouseLongTimer) { clearTimeout(mouseLongTimer); mouseLongTimer = null; }\\n\",\n",
 " \"      if (drag.mode === 'target') {\\n\",\n",
 " \"        if (self.onTargetDrag) self.onTargetDrag(worldAtClient(e.clientX, e.clientY));\\n\",\n",
 " \"        svgEl.style.cursor = 'move';\\n\",\n",
 " \"        return;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      self.userTransformed = true;\\n\",\n",
 " \"      self.tx = drag.tx + dx;\\n\",\n",
 " \"      self.ty = drag.ty + dy;\\n\",\n",
 " \"      self.applyTransform();\\n\",\n",
 " \"      self.scheduleCullRender();\\n\",\n",
 " \"      svgEl.style.cursor = 'grabbing';\\n\",\n",
 " \"    });\\n\",\n",
 " \"    window.addEventListener('mouseup', function (e) {\\n\",\n",
 " \"      if (mouseLongTimer) { clearTimeout(mouseLongTimer); mouseLongTimer = null; }\\n\",\n",
 " \"      if (!drag) return;\\n\",\n",
 " \"      var d = drag;\\n\",\n",
 " \"      drag = null;\\n\",\n",
 " \"      svgEl.style.cursor = 'crosshair';\\n\",\n",
 " \"      if (d.mode === 'target' || d.moved || d.longFired || !self.parsed || !self.onSelect) return;\\n\",\n",
 " \"      var rect = svgEl.getBoundingClientRect();\\n\",\n",
 " \"      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) return;\\n\",\n",
 " \"      var w = self.screenToWorld(e.clientX - rect.left, e.clientY - rect.top);\\n\",\n",
 " \"      self.onSelect(w, d.target);\\n\",\n",
 " \"    });\\n\",\n",
 " \"\\n\",\n",
 " \"    // Right-click context menu. ncSender suppresses the NATIVE menu\\n\",\n",
 " \"    // globally (document-level preventDefault in main.ts) but the event\\n\",\n",
 " \"    // itself still fires here first, so a custom-rendered menu — the same\\n\",\n",
 " \"    // pattern as the host's own TransformContextMenu — works fine.\\n\",\n",
 " \"    svgEl.addEventListener('contextmenu', function (e) {\\n\",\n",
 " \"      e.preventDefault();\\n\",\n",
 " \"      e.stopPropagation();\\n\",\n",
 " \"      if (!self.parsed || !self.onContext) return;\\n\",\n",
 " \"      var rect = svgEl.getBoundingClientRect();\\n\",\n",
 " \"      var w = self.screenToWorld(e.clientX - rect.left, e.clientY - rect.top);\\n\",\n",
 " \"      self.onContext(w, e.clientX, e.clientY);\\n\",\n",
 " \"    });\\n\",\n",
 " \"\\n\",\n",
 " \"    // Touch: single-finger drag pans, tap selects, long-press (600 ms,\\n\",\n",
 " \"    // cancelled by >8 px movement) opens the context menu — mirroring the\\n\",\n",
 " \"    // host visualizer's own long-press implementation, since suppressing\\n\",\n",
 " \"    // the native menu also suppresses the OS long-press menu.\\n\",\n",
 " \"    // Two fingers: pinch to zoom, anchored at the finger midpoint. Because\\n\",\n",
 " \"    // the anchor world point is recomputed from the pre-update transform at\\n\",\n",
 " \"    // the CURRENT midpoint each frame, moving both fingers together also\\n\",\n",
 " \"    // pans — one gesture handles zoom + pan combined.\\n\",\n",
 " \"    var touch = null;\\n\",\n",
 " \"    var pinch = null;\\n\",\n",
 " \"    var LONG_PRESS_MS = 600;\\n\",\n",
 " \"\\n\",\n",
 " \"    function touchDist(t1, t2) { return Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY); }\\n\",\n",
 " \"\\n\",\n",
 " \"    svgEl.addEventListener('touchstart', function (e) {\\n\",\n",
 " \"      if (e.touches.length === 2) {\\n\",\n",
 " \"        e.preventDefault();\\n\",\n",
 " \"        clearTouch(); // cancel single-finger state + long-press timer\\n\",\n",
 " \"        var rect0 = svgEl.getBoundingClientRect();\\n\",\n",
 " \"        pinch = {\\n\",\n",
 " \"          prevD: touchDist(e.touches[0], e.touches[1]),\\n\",\n",
 " \"          prevMx: (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect0.left,\\n\",\n",
 " \"          prevMy: (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect0.top\\n\",\n",
 " \"        };\\n\",\n",
 " \"        return;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      if (e.touches.length !== 1 || pinch) { clearTouch(); return; }\\n\",\n",
 " \"      e.preventDefault();\\n\",\n",
 " \"      var t = e.touches[0];\\n\",\n",
 " \"      var tw = worldAtClient(t.clientX, t.clientY);\\n\",\n",
 " \"      touch = {\\n\",\n",
 " \"        x: t.clientX, y: t.clientY, tx: self.tx, ty: self.ty,\\n\",\n",
 " \"        mode: (self.hitTarget && self.hitTarget(tw)) ? 'target' : 'pan',\\n\",\n",
 " \"        moved: false, menuFired: false,\\n\",\n",
 " \"        timer: window.setTimeout(function () {\\n\",\n",
 " \"          if (!touch || touch.moved) return;\\n\",\n",
 " \"          touch.menuFired = true;\\n\",\n",
 " \"          if (self.parsed && self.onContext) {\\n\",\n",
 " \"            var rect = svgEl.getBoundingClientRect();\\n\",\n",
 " \"            var w = self.screenToWorld(touch.x - rect.left, touch.y - rect.top);\\n\",\n",
 " \"            self.onContext(w, touch.x, touch.y);\\n\",\n",
 " \"          }\\n\",\n",
 " \"        }, LONG_PRESS_MS)\\n\",\n",
 " \"      };\\n\",\n",
 " \"    }, { passive: false });\\n\",\n",
 " \"    svgEl.addEventListener('touchmove', function (e) {\\n\",\n",
 " \"      if (pinch && e.touches.length === 2) {\\n\",\n",
 " \"        e.preventDefault();\\n\",\n",
 " \"        var t1 = e.touches[0], t2 = e.touches[1];\\n\",\n",
 " \"        var d = touchDist(t1, t2);\\n\",\n",
 " \"        if (d < 1 || pinch.prevD < 1) { pinch.prevD = d; return; }\\n\",\n",
 " \"        var rect = svgEl.getBoundingClientRect();\\n\",\n",
 " \"        var mx = (t1.clientX + t2.clientX) / 2 - rect.left;\\n\",\n",
 " \"        var my = (t1.clientY + t2.clientY) / 2 - rect.top;\\n\",\n",
 " \"        // Anchor: the world point that was under the PREVIOUS midpoint must\\n\",\n",
 " \"        // land under the NEW midpoint. This makes pure finger-spread zoom\\n\",\n",
 " \"        // about the gesture center, and moving both fingers together pan —\\n\",\n",
 " \"        // and any combination of the two behaves correctly.\\n\",\n",
 " \"        var w = self.screenToWorld(pinch.prevMx, pinch.prevMy);\\n\",\n",
 " \"        var ns = self.scale * (d / pinch.prevD);\\n\",\n",
 " \"        ns = Math.max(self.minScale * 0.2, Math.min(self.minScale * 500, ns));\\n\",\n",
 " \"        self.scale = ns;\\n\",\n",
 " \"        self.tx = mx - ns * w.x;\\n\",\n",
 " \"        self.ty = my + ns * w.y;\\n\",\n",
 " \"        self.userTransformed = true;\\n\",\n",
 " \"        self.applyTransform();\\n\",\n",
 " \"        self.scheduleCullRender();\\n\",\n",
 " \"        pinch.prevD = d;\\n\",\n",
 " \"        pinch.prevMx = mx;\\n\",\n",
 " \"        pinch.prevMy = my;\\n\",\n",
 " \"        return;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      if (!touch || e.touches.length !== 1) return;\\n\",\n",
 " \"      e.preventDefault();\\n\",\n",
 " \"      var t = e.touches[0];\\n\",\n",
 " \"      var dx = t.clientX - touch.x, dy = t.clientY - touch.y;\\n\",\n",
 " \"      if (!touch.moved && Math.hypot(dx, dy) < 8) return;\\n\",\n",
 " \"      touch.moved = true;\\n\",\n",
 " \"      if (touch.timer) { clearTimeout(touch.timer); touch.timer = null; }\\n\",\n",
 " \"      if (touch.mode === 'target') {\\n\",\n",
 " \"        if (self.onTargetDrag) self.onTargetDrag(worldAtClient(t.clientX, t.clientY));\\n\",\n",
 " \"        return;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      self.userTransformed = true;\\n\",\n",
 " \"      self.tx = touch.tx + dx;\\n\",\n",
 " \"      self.ty = touch.ty + dy;\\n\",\n",
 " \"      self.applyTransform();\\n\",\n",
 " \"      self.scheduleCullRender();\\n\",\n",
 " \"    }, { passive: false });\\n\",\n",
 " \"    svgEl.addEventListener('touchend', function (e) {\\n\",\n",
 " \"      if (pinch) {\\n\",\n",
 " \"        // Pinch ends when fewer than 2 fingers remain; require a clean\\n\",\n",
 " \"        // lift before tap/drag resumes so the trailing finger can't select.\\n\",\n",
 " \"        if (e.touches.length < 2) pinch = null;\\n\",\n",
 " \"        return;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      if (!touch) return;\\n\",\n",
 " \"      var wasTap = !touch.moved && !touch.menuFired;\\n\",\n",
 " \"      var tapX = touch.x, tapY = touch.y;\\n\",\n",
 " \"      clearTouch();\\n\",\n",
 " \"      if (wasTap && self.parsed && self.onSelect) {\\n\",\n",
 " \"        var rect = svgEl.getBoundingClientRect();\\n\",\n",
 " \"        var w = self.screenToWorld(tapX - rect.left, tapY - rect.top);\\n\",\n",
 " \"        var target = document.elementFromPoint(tapX, tapY);\\n\",\n",
 " \"        self.onSelect(w, target);\\n\",\n",
 " \"      }\\n\",\n",
 " \"    });\\n\",\n",
 " \"    svgEl.addEventListener('touchcancel', function () { pinch = null; clearTouch(); });\\n\",\n",
 " \"    function clearTouch() {\\n\",\n",
 " \"      if (touch && touch.timer) clearTimeout(touch.timer);\\n\",\n",
 " \"      touch = null;\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    // Refit whenever the map area changes size (dialog opening animation,\\n\",\n",
 " \"    // window resize, tab becoming visible) — unless the user has already\\n\",\n",
 " \"    // zoomed/panned, in which case leave their view alone.\\n\",\n",
 " \"    if (typeof ResizeObserver !== 'undefined') {\\n\",\n",
 " \"      this._ro = new ResizeObserver(function () {\\n\",\n",
 " \"        if (self.parsed && !self.userTransformed) self.fit();\\n\",\n",
 " \"      });\\n\",\n",
 " \"      this._ro.observe(svgEl.parentElement);\\n\",\n",
 " \"    }\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  Viewer.prototype.screenToWorld = function (sx, sy) {\\n\",\n",
 " \"    return { x: (sx - this.tx) / this.scale, y: (this.ty - sy) / this.scale };\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  Viewer.prototype.pxToWorld = function (px) {\\n\",\n",
 " \"    return px / this.scale;\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  // how much of the map's left side the floating layer list covers\\n\",\n",
 " \"  function legendInset(rect, w) {\\n\",\n",
 " \"    var lg = document.getElementById('gn-legend');\\n\",\n",
 " \"    if (!lg || !lg.offsetParent || !lg.getBoundingClientRect) return 0;\\n\",\n",
 " \"    var r = lg.getBoundingClientRect();\\n\",\n",
 " \"    var inset = r.right - rect.left - 4;\\n\",\n",
 " \"    return inset > 0 && inset < w * 0.4 ? inset : 0;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  Viewer.prototype.fit = function () {\\n\",\n",
 " \"    if (!this.parsed) return;\\n\",\n",
 " \"    var rect = this.svg.getBoundingClientRect();\\n\",\n",
 " \"    var w = rect.width || 800, h = rect.height || 500;\\n\",\n",
 " \"    var b = this.parsed.bounds;\\n\",\n",
 " \"    var bw = Math.max(b.maxX - b.minX, 0.001);\\n\",\n",
 " \"    var bh = Math.max(b.maxY - b.minY, 0.001);\\n\",\n",
 " \"    var inset = legendInset(rect, w);\\n\",\n",
 " \"    var s = Math.min((w - inset - 2 * FIT_PAD) / bw, (h - 2 * FIT_PAD) / bh);\\n\",\n",
 " \"    this.minScale = s;\\n\",\n",
 " \"    this.scale = s;\\n\",\n",
 " \"    this.tx = inset + (w - inset - s * bw) / 2 - s * b.minX;\\n\",\n",
 " \"    this.ty = (h - s * bh) / 2 + s * b.maxY;\\n\",\n",
 " \"    this.userTransformed = false;\\n\",\n",
 " \"    this._fitted = true;\\n\",\n",
 " \"    this.applyTransform();\\n\",\n",
 " \"    this.scheduleCullRender();\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  Viewer.prototype.worldViewport = function (marginFactor) {\\n\",\n",
 " \"    var w = this.svg.clientWidth || 1, h = this.svg.clientHeight || 1;\\n\",\n",
 " \"    var a = this.screenToWorld(0, 0), b = this.screenToWorld(w, h);\\n\",\n",
 " \"    var minX = Math.min(a.x, b.x), maxX = Math.max(a.x, b.x);\\n\",\n",
 " \"    var minY = Math.min(a.y, b.y), maxY = Math.max(a.y, b.y);\\n\",\n",
 " \"    var mx = (maxX - minX) * (marginFactor - 1) / 2;\\n\",\n",
 " \"    var my = (maxY - minY) * (marginFactor - 1) / 2;\\n\",\n",
 " \"    return { minX: minX - mx, maxX: maxX + mx, minY: minY - my, maxY: maxY + my };\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  // Debounced viewport-culled re-render after zoom/pan settles. Only big\\n\",\n",
 " \"  // files bother: the 60%-margin rect means gentle panning stays covered\\n\",\n",
 " \"  // until the next settle, and zooming out briefly shows the culled\\n\",\n",
 " \"  // window before the rebuild fills it back in (140 ms).\\n\",\n",
 " \"  Viewer.prototype.scheduleCullRender = function () {\\n\",\n",
 " \"    var self = this;\\n\",\n",
 " \"    if (this._cullTimer) clearTimeout(this._cullTimer);\\n\",\n",
 " \"    this._cullTimer = setTimeout(function () {\\n\",\n",
 " \"      self._cullTimer = null;\\n\",\n",
 " \"      if (!self.parsed || !self.parsed.segments) return;\\n\",\n",
 " \"      if (self.parsed.segments.length < 1500) return; // small files never need culling\\n\",\n",
 " \"      var o = self.overlay || {};\\n\",\n",
 " \"      o.cullRect = self.worldViewport(1.6);\\n\",\n",
 " \"      self.render(self.parsed, o);\\n\",\n",
 " \"    }, 140);\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  Viewer.prototype.applyTransform = function () {\\n\",\n",
 " \"    // Batch DOM writes into one animation frame: coalesces rapid wheel /\\n\",\n",
 " \"    // pinch events, and gives iPad Safari a clean paint boundary — without\\n\",\n",
 " \"    // this (plus the translateZ(0) layer promotion in CSS) iOS would\\n\",\n",
 " \"    // sometimes skip repainting the SVG during zoom/pan.\\n\",\n",
 " \"    var self = this;\\n\",\n",
 " \"    if (this._raf) return;\\n\",\n",
 " \"    this._raf = requestAnimationFrame(function () {\\n\",\n",
 " \"      self._raf = null;\\n\",\n",
 " \"      var g = self.svg.querySelector('g.gn-world');\\n\",\n",
 " \"      if (!g) return;\\n\",\n",
 " \"      g.setAttribute('transform',\\n\",\n",
 " \"        'matrix(' + self.scale + ',0,0,' + (-self.scale) + ',' + self.tx + ',' + self.ty + ')');\\n\",\n",
 " \"      var s = self.scale;\\n\",\n",
 " \"      // Keep dashes and markers screen-sized regardless of zoom — but only\\n\",\n",
 " \"      // rewrite the attributes when the SCALE changed (or after a rebuild):\\n\",\n",
 " \"      // touching stroke-dasharray on the batched multi-MB rapid path forces\\n\",\n",
 " \"      // the browser to re-rasterise it, which made pure pans expensive.\\n\",\n",
 " \"      if (self._lastAttrScale !== s || self._attrsDirty) {\\n\",\n",
 " \"        self._lastAttrScale = s;\\n\",\n",
 " \"        self._attrsDirty = false;\\n\",\n",
 " \"        self.svg.querySelectorAll('[data-dash]').forEach(function (el) {\\n\",\n",
 " \"          var d = 4 / s;\\n\",\n",
 " \"          el.setAttribute('stroke-dasharray', d + ',' + d);\\n\",\n",
 " \"        });\\n\",\n",
 " \"        self.svg.querySelectorAll('circle[data-r]').forEach(function (el) {\\n\",\n",
 " \"          el.setAttribute('r', String(parseFloat(el.getAttribute('data-r')) / s));\\n\",\n",
 " \"        });\\n\",\n",
 " \"        var crossLen = 14 / s;\\n\",\n",
 " \"        self.svg.querySelectorAll('line[data-crossline]').forEach(function (el) {\\n\",\n",
 " \"          if (el.getAttribute('data-crossline') === 'x') {\\n\",\n",
 " \"            el.setAttribute('x1', -crossLen); el.setAttribute('x2', crossLen);\\n\",\n",
 " \"            el.setAttribute('y1', 0); el.setAttribute('y2', 0);\\n\",\n",
 " \"          } else {\\n\",\n",
 " \"            el.setAttribute('x1', 0); el.setAttribute('x2', 0);\\n\",\n",
 " \"            el.setAttribute('y1', -crossLen); el.setAttribute('y2', crossLen);\\n\",\n",
 " \"          }\\n\",\n",
 " \"        });\\n\",\n",
 " \"      }\\n\",\n",
 " \"      // Nudge WebKit into compositing the new frame.\\n\",\n",
 " \"      void self.svg.getBoundingClientRect();\\n\",\n",
 " \"    });\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  // Surgical target-marker update: repositions the existing ring/dot\\n\",\n",
 " \"  // instead of rebuilding the whole SVG. Rebuilding on every creep-slider\\n\",\n",
 " \"  // tick caused visible strobing/flashing on Windows Chrome.\\n\",\n",
 " \"  // Live spindle crosshair: a <g> translated to the work position with two\\n\",\n",
 " \"  // screen-sized cross lines and a ring. Created/moved surgically (no scene\\n\",\n",
 " \"  // rebuild); re-created after any innerHTML rebuild by the next poll tick.\\n\",\n",
 " \"  Viewer.prototype.updateSpindle = function (pt) {\\n\",\n",
 " \"    var world = this.svg.querySelector('.gn-world');\\n\",\n",
 " \"    if (!world) return;\\n\",\n",
 " \"    var g = world.querySelector('[data-spindle]');\\n\",\n",
 " \"    if (!pt) {\\n\",\n",
 " \"      if (g) g.remove();\\n\",\n",
 " \"      return;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (!g) {\\n\",\n",
 " \"      g = document.createElementNS('http://www.w3.org/2000/svg', 'g');\\n\",\n",
 " \"      g.setAttribute('data-spindle', '1');\\n\",\n",
 " \"      var mk = function (tag, attrs) {\\n\",\n",
 " \"        var el = document.createElementNS('http://www.w3.org/2000/svg', tag);\\n\",\n",
 " \"        Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });\\n\",\n",
 " \"        g.appendChild(el);\\n\",\n",
 " \"        return el;\\n\",\n",
 " \"      };\\n\",\n",
 " \"      mk('line', { 'data-crossline': 'x', stroke: 'rgba(255,255,255,0.75)', 'stroke-width': '1.4', 'vector-effect': 'non-scaling-stroke' });\\n\",\n",
 " \"      mk('line', { 'data-crossline': 'y', stroke: 'rgba(255,255,255,0.75)', 'stroke-width': '1.4', 'vector-effect': 'non-scaling-stroke' });\\n\",\n",
 " \"      mk('circle', { 'data-r': '6', r: '1', fill: 'none', stroke: 'rgba(255,255,255,0.75)', 'stroke-width': '1.4', 'vector-effect': 'non-scaling-stroke' });\\n\",\n",
 " \"      world.appendChild(g);\\n\",\n",
 " \"      this._attrsDirty = true;\\n\",\n",
 " \"      this.applyTransform();\\n\",\n",
 " \"    }\\n\",\n",
 " \"    g.setAttribute('transform', 'translate(' + pt.x.toFixed(4) + ',' + pt.y.toFixed(4) + ')');\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  Viewer.prototype.updateOverlayPoint = function (pt) {\\n\",\n",
 " \"    this._attrsDirty = true;\\n\",\n",
 " \"    // keep the cached overlay in sync: cull re-renders (zoom/pan on large\\n\",\n",
 " \"    // files) rebuild the scene from this.overlay, and without this line the\\n\",\n",
 " \"    // creep marker snapped back to its position at selection time\\n\",\n",
 " \"    this.overlay = this.overlay || {};\\n\",\n",
 " \"    this.overlay.selectedPoint = pt;\\n\",\n",
 " \"    var g = this.svg.querySelector('g.gn-world');\\n\",\n",
 " \"    if (!g) return;\\n\",\n",
 " \"    var ring = g.querySelector('circle.gn-target-ring');\\n\",\n",
 " \"    var dot = g.querySelector('circle.gn-target-dot');\\n\",\n",
 " \"    if (!pt) {\\n\",\n",
 " \"      if (ring) ring.remove();\\n\",\n",
 " \"      if (dot) dot.remove();\\n\",\n",
 " \"      return;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var NS = 'http://www.w3.org/2000/svg';\\n\",\n",
 " \"    if (!ring) {\\n\",\n",
 " \"      ring = document.createElementNS(NS, 'circle');\\n\",\n",
 " \"      ring.setAttribute('class', 'gn-target-ring');\\n\",\n",
 " \"      ring.setAttribute('data-r', '11');\\n\",\n",
 " \"      ring.setAttribute('fill', 'none');\\n\",\n",
 " \"      ring.setAttribute('stroke', 'var(--gn-select)');\\n\",\n",
 " \"      ring.setAttribute('stroke-width', '2.5');\\n\",\n",
 " \"      ring.setAttribute('vector-effect', 'non-scaling-stroke');\\n\",\n",
 " \"      g.appendChild(ring);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (!dot) {\\n\",\n",
 " \"      dot = document.createElementNS(NS, 'circle');\\n\",\n",
 " \"      dot.setAttribute('class', 'gn-target-dot');\\n\",\n",
 " \"      dot.setAttribute('data-r', '4.5');\\n\",\n",
 " \"      dot.setAttribute('fill', 'var(--gn-select)');\\n\",\n",
 " \"      dot.setAttribute('stroke', '#000');\\n\",\n",
 " \"      dot.setAttribute('stroke-width', '1');\\n\",\n",
 " \"      dot.setAttribute('vector-effect', 'non-scaling-stroke');\\n\",\n",
 " \"      g.appendChild(dot);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var s = this.scale || 1;\\n\",\n",
 " \"    [ring, dot].forEach(function (el) {\\n\",\n",
 " \"      el.setAttribute('cx', pt.x.toFixed(4));\\n\",\n",
 " \"      el.setAttribute('cy', pt.y.toFixed(4));\\n\",\n",
 " \"      el.setAttribute('r', String(parseFloat(el.getAttribute('data-r')) / s));\\n\",\n",
 " \"    });\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  Viewer.prototype.render = function (parsed, overlay) {\\n\",\n",
 " \"    var firstRender = this.parsed === null;\\n\",\n",
 " \"    this.parsed = parsed;\\n\",\n",
 " \"    this.overlay = overlay || {};\\n\",\n",
 " \"    var o = this.overlay;\\n\",\n",
 " \"    var parts = ['<g class=\\\"gn-world\\\">'];\\n\",\n",
 " \"\\n\",\n",
 " \"    var vis = o.layerVis || {};\\n\",\n",
 " \"    function layerOn(k) { return vis[k] !== false; }\\n\",\n",
 " \"\\n\",\n",
 " \"    // Performance model (v0.23): batched paths (few DOM nodes regardless\\n\",\n",
 " \"    // of file size) + a NUMERIC per-file cache (bboxes only, no strings) +\\n\",\n",
 " \"    // scale-adaptive vertex decimation. At fit zoom on an 840k-segment\\n\",\n",
 " \"    // relief carve most moves are sub-pixel, so consecutive same-style\\n\",\n",
 " \"    // segments are chained into polylines and vertices closer than ~0.6\\n\",\n",
 " \"    // screen px to the last emitted vertex are skipped; deep zooms rely on\\n\",\n",
 " \"    // viewport culling instead (debounced rebuild after zoom/pan). Chain\\n\",\n",
 " \"    // continuity uses exact float equality, which holds because the parser\\n\",\n",
 " \"    // threads the same coordinate values from one segment to the next.\\n\",\n",
 " \"    if (this._segCacheFor !== parsed) {\\n\",\n",
 " \"      this._segCacheFor = parsed;\\n\",\n",
 " \"      this._fitted = false;\\n\",\n",
 " \"      // Flat typed array (minX,minY,maxX,maxY per segment): ~10x faster to\\n\",\n",
 " \"      // build than 840k cache objects and a fraction of the memory.\\n\",\n",
 " \"      var nSegs = parsed.segments.length;\\n\",\n",
 " \"      var box = new Float64Array(nSegs * 4);\\n\",\n",
 " \"      for (var ci0 = 0; ci0 < nSegs; ci0++) {\\n\",\n",
 " \"        var s0 = parsed.segments[ci0];\\n\",\n",
 " \"        var mnX = s0.x0 < s0.x1 ? s0.x0 : s0.x1, mxX = s0.x0 < s0.x1 ? s0.x1 : s0.x0;\\n\",\n",
 " \"        var mnY = s0.y0 < s0.y1 ? s0.y0 : s0.y1, mxY = s0.y0 < s0.y1 ? s0.y1 : s0.y0;\\n\",\n",
 " \"        if (s0.points) {\\n\",\n",
 " \"          for (var pi0 = 0; pi0 < s0.points.length; pi0++) {\\n\",\n",
 " \"            var pp = s0.points[pi0];\\n\",\n",
 " \"            if (pp.x < mnX) mnX = pp.x; else if (pp.x > mxX) mxX = pp.x;\\n\",\n",
 " \"            if (pp.y < mnY) mnY = pp.y; else if (pp.y > mxY) mxY = pp.y;\\n\",\n",
 " \"          }\\n\",\n",
 " \"        }\\n\",\n",
 " \"        var bo = ci0 * 4;\\n\",\n",
 " \"        box[bo] = mnX; box[bo + 1] = mnY; box[bo + 2] = mxX; box[bo + 3] = mxY;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      this._segBox = box;\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    var effScale = this.scale;\\n\",\n",
 " \"    if (!this.userTransformed && !this._fitted) {\\n\",\n",
 " \"      // First paint happens before fit(); estimate the fit scale so the\\n\",\n",
 " \"      // decimation tolerance is right from the start.\\n\",\n",
 " \"      var rect0 = this.svg.getBoundingClientRect();\\n\",\n",
 " \"      var ew = rect0.width || 1200, eh = rect0.height || 700;\\n\",\n",
 " \"      var eb = parsed.bounds;\\n\",\n",
 " \"      effScale = Math.min(ew / Math.max(eb.maxX - eb.minX, 0.001), eh / Math.max(eb.maxY - eb.minY, 0.001));\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var tol = 0.6 / Math.max(effScale, 1e-9);\\n\",\n",
 " \"    var tol2 = tol * tol;\\n\",\n",
 " \"    // Coordinate precision scales with the decimation tolerance: no point\\n\",\n",
 " \"    // writing 4 decimals when vertices closer than 0.1 are being skipped.\\n\",\n",
 " \"    var DEC = tol >= 0.05 ? 2 : (tol >= 0.005 ? 3 : 4);\\n\",\n",
 " \"    var cull = o.cullRect || null;\\n\",\n",
 " \"    // Normalise a cull rect that covers the whole file to 'ALL' so panning\\n\",\n",
 " \"    // at fit zoom doesn't count as a scene change.\\n\",\n",
 " \"    var cullKey = 'ALL';\\n\",\n",
 " \"    if (cull) {\\n\",\n",
 " \"      var pb = parsed.bounds;\\n\",\n",
 " \"      if (cull.minX > pb.minX || cull.minY > pb.minY || cull.maxX < pb.maxX || cull.maxY < pb.maxY) {\\n\",\n",
 " \"        cullKey = cull.minX.toFixed(2) + ',' + cull.minY.toFixed(2) + ',' + cull.maxX.toFixed(2) + ',' + cull.maxY.toFixed(2);\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    // Scene signature: if nothing that affects the drawn content changed,\\n\",\n",
 " \"    // skip the innerHTML rebuild entirely (a rebuild on a big file paints a\\n\",\n",
 " \"    // blank frame while multi-MB paths re-rasterise) and just re-apply the\\n\",\n",
 " \"    // transform.\\n\",\n",
 " \"    var sig = [parsed.totalLines, parsed.segments.length, cullKey, DEC, Math.round(Math.log(Math.max(effScale, 1e-9)) * 6),\\n\",\n",
 " \"      o.selectedLine, JSON.stringify(o.layerVis || {}), o.traced ? 1 : 0, o.tracedIncludeRapids ? 1 : 0,\\n\",\n",
 " \"      o.hull ? o.hull.length : 0,\\n\",\n",
 " \"      o.selectedPoint ? o.selectedPoint.x.toFixed(3) + ',' + o.selectedPoint.y.toFixed(3) : '-',\\n\",\n",
 " \"      o.jobStart ? 1 : 0, o.jobEnd ? 1 : 0].join('|');\\n\",\n",
 " \"    if (sig === this._sceneSig && !firstRender) {\\n\",\n",
 " \"      this.overlay = o;\\n\",\n",
 " \"      this.applyTransform();\\n\",\n",
 " \"      return;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    this._sceneSig = sig;\\n\",\n",
 " \"    var multiTool = parsed.tools && parsed.tools.length > 0;\\n\",\n",
 " \"    var toolColorFn = o.toolColor || function () { return 'var(--gn-feed)'; };\\n\",\n",
 " \"\\n\",\n",
 " \"    var groups = {};\\n\",\n",
 " \"    var groupOrder = [];\\n\",\n",
 " \"    function groupGet(key, color, dashed, opacity) {\\n\",\n",
 " \"      var g = groups[key];\\n\",\n",
 " \"      if (!g) {\\n\",\n",
 " \"        g = groups[key] = { d: '', lx: NaN, ly: NaN, ex: NaN, ey: NaN, color: color, dashed: dashed, opacity: opacity };\\n\",\n",
 " \"        groupOrder.push(key);\\n\",\n",
 " \"      }\\n\",\n",
 " \"      return g;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    function emitPoint(g, x, y) {\\n\",\n",
 " \"      g.ex = x; g.ey = y;\\n\",\n",
 " \"      var dx = x - g.lx, dy = y - g.ly;\\n\",\n",
 " \"      if (dx * dx + dy * dy >= tol2) {\\n\",\n",
 " \"        g.d += 'L' + x.toFixed(DEC) + ',' + y.toFixed(DEC);\\n\",\n",
 " \"        g.lx = x; g.ly = y;\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    var hlSeg = null;\\n\",\n",
 " \"    var movesOverlay = parsed.maxS > 0 && layerOn('moves');\\n\",\n",
 " \"    var segsAll = parsed.segments;\\n\",\n",
 " \"    var boxArr = this._segBox;\\n\",\n",
 " \"    for (var ci = 0; ci < segsAll.length; ci++) {\\n\",\n",
 " \"      var seg = segsAll[ci];\\n\",\n",
 " \"      var bo2 = ci * 4;\\n\",\n",
 " \"      if (o.selectedLine === seg.line && layerOn('selline')) hlSeg = seg; // never culled\\n\",\n",
 " \"      var typeOn;\\n\",\n",
 " \"      if (seg.type === 'G0') typeOn = layerOn('rapid');\\n\",\n",
 " \"      else if (multiTool) typeOn = layerOn('tool:' + (seg.tool === null || seg.tool === undefined ? '_' : seg.tool));\\n\",\n",
 " \"      else typeOn = layerOn('feed');\\n\",\n",
 " \"      if (!typeOn) continue;\\n\",\n",
 " \"      if (cull && (boxArr[bo2 + 2] < cull.minX || boxArr[bo2] > cull.maxX || boxArr[bo2 + 3] < cull.minY || boxArr[bo2 + 1] > cull.maxY)) continue;\\n\",\n",
 " \"      var traced = o.traced && (seg.type !== 'G0' || o.tracedIncludeRapids);\\n\",\n",
 " \"      var g;\\n\",\n",
 " \"      if (seg.type === 'G0') {\\n\",\n",
 " \"        g = traced ? groupGet('r_t', 'var(--gn-traced)', true) : groupGet('r', 'var(--gn-rapid)', true);\\n\",\n",
 " \"      } else if (traced) {\\n\",\n",
 " \"        g = groupGet('f_t', 'var(--gn-traced)', false);\\n\",\n",
 " \"      } else {\\n\",\n",
 " \"        // Power (S) always quantizes into an opacity bucket. Depth (Z), when\\n\",\n",
 " \"        // present, lightens/darkens each segment's OWN color (the tool hue\\n\",\n",
 " \"        // in multi-tool files, teal otherwise) rather than substituting a\\n\",\n",
 " \"        // separate hue — so which tool AND which pass are both visible at\\n\",\n",
 " \"        // once instead of one overriding the other.\\n\",\n",
 " \"        var sBucket = sOpacityBucket(parsed, seg.s || 0);\\n\",\n",
 " \"        var opacity = sBucket / S_OPACITY_BUCKETS;\\n\",\n",
 " \"        var tk = seg.tool === null || seg.tool === undefined ? '_' : seg.tool;\\n\",\n",
 " \"        // toolHex is always a concrete, blend-able color (never the\\n\",\n",
 " \"        // 'var(--gn-feed)' CSS reference) so depthShadedColor's arithmetic\\n\",\n",
 " \"        // works the same regardless of tool count.\\n\",\n",
 " \"        var toolHex = (multiTool && tk !== '_') ? toolColorFn(seg.tool) : '#4ec9b0';\\n\",\n",
 " \"        var zOn = zShadeEnabled(parsed);\\n\",\n",
 " \"        if (zOn) {\\n\",\n",
 " \"          var zIdx = parsed.zLevels.indexOf(Number(seg.z1.toFixed(3)));\\n\",\n",
 " \"          var key = 'f_' + (multiTool ? tk : 'x') + '_z' + zIdx + '_s' + sBucket;\\n\",\n",
 " \"          g = groupGet(key, depthShadedColor(toolHex, parsed.zLevels, seg.z1), false, opacity);\\n\",\n",
 " \"        } else if (multiTool) {\\n\",\n",
 " \"          g = groupGet('f_' + tk + '_s' + sBucket, tk === '_' ? 'var(--gn-feed)' : toolHex, false, opacity);\\n\",\n",
 " \"        } else {\\n\",\n",
 " \"          g = groupGet('f_s' + sBucket, 'var(--gn-feed)', false, opacity);\\n\",\n",
 " \"        }\\n\",\n",
 " \"      }\\n\",\n",
 " \"      // Moves overlay: with power shading active, low/zero-S moves render\\n\",\n",
 " \"      // at near-zero opacity and the engraved areas fuse into an image —\\n\",\n",
 " \"      // the individual toolpath lines vanish. This extra hairline pass\\n\",\n",
 " \"      // draws EVERY visible move thin and faint ON TOP of the shading, so\\n\",\n",
 " \"      // the graphic and the clickable moves coexist. Toggled by the\\n\",\n",
 " \"      // \\\"Moves\\\" legend item; only built when the file has S words.\\n\",\n",
 " \"      if (movesOverlay && seg.type !== 'G0') {\\n\",\n",
 " \"        var mg = groupGet('mv', '#c8d2dc', false, 0.35);\\n\",\n",
 " \"        if (mg.ex !== seg.x0 || mg.ey !== seg.y0) {\\n\",\n",
 " \"          if (mg.d) mg.d += 'L' + mg.ex.toFixed(DEC) + ',' + mg.ey.toFixed(DEC);\\n\",\n",
 " \"          mg.d += 'M' + seg.x0.toFixed(DEC) + ',' + seg.y0.toFixed(DEC);\\n\",\n",
 " \"          mg.lx = seg.x0; mg.ly = seg.y0; mg.ex = seg.x0; mg.ey = seg.y0;\\n\",\n",
 " \"        }\\n\",\n",
 " \"        if (seg.points) {\\n\",\n",
 " \"          for (var mp = 0; mp < seg.points.length; mp++) emitPoint(mg, seg.points[mp].x, seg.points[mp].y);\\n\",\n",
 " \"        }\\n\",\n",
 " \"        emitPoint(mg, seg.x1, seg.y1);\\n\",\n",
 " \"      }\\n\",\n",
 " \"      if (g.ex !== seg.x0 || g.ey !== seg.y0) {\\n\",\n",
 " \"        // chain break: close the previous chain at its true endpoint, then move\\n\",\n",
 " \"        if (g.d && (g.ex !== g.lx || g.ey !== g.ly)) g.d += 'L' + g.ex.toFixed(DEC) + ',' + g.ey.toFixed(DEC);\\n\",\n",
 " \"        g.d += 'M' + seg.x0.toFixed(DEC) + ',' + seg.y0.toFixed(DEC);\\n\",\n",
 " \"        g.lx = seg.x0; g.ly = seg.y0; g.ex = seg.x0; g.ey = seg.y0;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      if (seg.points) {\\n\",\n",
 " \"        for (var pi = 0; pi < seg.points.length; pi++) emitPoint(g, seg.points[pi].x, seg.points[pi].y);\\n\",\n",
 " \"        emitPoint(g, seg.x1, seg.y1);\\n\",\n",
 " \"      } else {\\n\",\n",
 " \"        emitPoint(g, seg.x1, seg.y1);\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }\\n\",\n",
 " \"    // traced groups render first (underneath), then feeds, then rapids,\\n\",\n",
 " \"    // then the moves hairline overlay on top of everything\\n\",\n",
 " \"    groupOrder.sort(function (a, b) {\\n\",\n",
 " \"      function rank(k) { return k === 'f_t' || k === 'r_t' ? 0 : (k === 'mv' ? 3 : (k.charAt(0) === 'f' ? 1 : 2)); }\\n\",\n",
 " \"      return rank(a) - rank(b);\\n\",\n",
 " \"    });\\n\",\n",
 " \"    for (var gi = 0; gi < groupOrder.length; gi++) {\\n\",\n",
 " \"      var gk = groups[groupOrder[gi]];\\n\",\n",
 " \"      if (!gk.d) continue;\\n\",\n",
 " \"      if (gk.ex !== gk.lx || gk.ey !== gk.ly) gk.d += 'L' + gk.ex.toFixed(DEC) + ',' + gk.ey.toFixed(DEC);\\n\",\n",
 " \"      var opAttr = (gk.opacity !== undefined && gk.opacity < 1) ? ' stroke-opacity=\\\"' + gk.opacity.toFixed(3) + '\\\"' : '';\\n\",\n",
 " \"      var swAttr = groupOrder[gi] === 'mv' ? '0.7' : '1.1';\\n\",\n",
 " \"      parts.push('<path d=\\\"' + gk.d + '\\\" stroke=\\\"' + gk.color + '\\\" stroke-width=\\\"' + swAttr + '\\\" fill=\\\"none\\\" vector-effect=\\\"non-scaling-stroke\\\"' + (gk.dashed ? ' data-dash=\\\"1\\\"' : '') + opAttr + '/>');\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (hlSeg) {\\n\",\n",
 " \"      // Selected segment on top, full detail: soft glow underlay + accent stroke.\\n\",\n",
 " \"      var hpts = hlSeg.points ? [{ x: hlSeg.x0, y: hlSeg.y0 }].concat(hlSeg.points, [{ x: hlSeg.x1, y: hlSeg.y1 }]) : [{ x: hlSeg.x0, y: hlSeg.y0 }, { x: hlSeg.x1, y: hlSeg.y1 }];\\n\",\n",
 " \"      var hlD = hpts.map(function (p, i2) { return (i2 === 0 ? 'M' : 'L') + p.x.toFixed(4) + ',' + p.y.toFixed(4); }).join('');\\n\",\n",
 " \"      parts.push('<path d=\\\"' + hlD + '\\\" stroke=\\\"var(--gn-accent)\\\" stroke-width=\\\"8\\\" opacity=\\\"0.30\\\" fill=\\\"none\\\" vector-effect=\\\"non-scaling-stroke\\\"/>');\\n\",\n",
 " \"      parts.push('<path d=\\\"' + hlD + '\\\" stroke=\\\"var(--gn-accent)\\\" stroke-width=\\\"2.5\\\" fill=\\\"none\\\" vector-effect=\\\"non-scaling-stroke\\\"/>');\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    if (o.hull && layerOn('contour')) {\\n\",\n",
 " \"      var hd = o.hull.map(function (p, i) {\\n\",\n",
 " \"        return (i === 0 ? 'M' : 'L') + p.x.toFixed(4) + ',' + p.y.toFixed(4);\\n\",\n",
 " \"      }).join(' ') + ' Z';\\n\",\n",
 " \"      // Bold stroke, no per-vertex dots: the outline reads as one clear\\n\",\n",
 " \"      // shape distinct from toolpath lines. Vertex SNAPPING still works\\n\",\n",
 " \"      // (right-click / long-press near the outline) — only the visual\\n\",\n",
 " \"      // bullets are gone.\\n\",\n",
 " \"      parts.push('<path d=\\\"' + hd + '\\\" stroke=\\\"var(--gn-hull)\\\" stroke-width=\\\"3.5\\\" fill=\\\"rgba(197,134,192,0.08)\\\" vector-effect=\\\"non-scaling-stroke\\\"/>');\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    if (o.jobStart && layerOn('jobstart')) {\\n\",\n",
 " \"      parts.push('<circle cx=\\\"' + o.jobStart.x.toFixed(4) + '\\\" cy=\\\"' + o.jobStart.y.toFixed(4) +\\n\",\n",
 " \"        '\\\" data-r=\\\"4.5\\\" r=\\\"1\\\" fill=\\\"var(--gn-jobstart)\\\" stroke=\\\"#fff\\\" stroke-width=\\\"1\\\" vector-effect=\\\"non-scaling-stroke\\\"/>');\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (o.jobEnd && layerOn('jobend')) {\\n\",\n",
 " \"      parts.push('<circle cx=\\\"' + o.jobEnd.x.toFixed(4) + '\\\" cy=\\\"' + o.jobEnd.y.toFixed(4) +\\n\",\n",
 " \"        '\\\" data-r=\\\"4.5\\\" r=\\\"1\\\" fill=\\\"var(--gn-danger)\\\" stroke=\\\"#fff\\\" stroke-width=\\\"1\\\" vector-effect=\\\"non-scaling-stroke\\\"/>');\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    if (o.selectedPoint && layerOn('selpoint')) {\\n\",\n",
 " \"      // Bright ring + solid dot; classed so updateOverlayPoint can move\\n\",\n",
 " \"      // them without a full re-render (the strobing fix).\\n\",\n",
 " \"      parts.push('<circle class=\\\"gn-target-ring\\\" cx=\\\"' + o.selectedPoint.x.toFixed(4) + '\\\" cy=\\\"' + o.selectedPoint.y.toFixed(4) +\\n\",\n",
 " \"        '\\\" data-r=\\\"11\\\" r=\\\"1\\\" fill=\\\"none\\\" stroke=\\\"var(--gn-select)\\\" stroke-width=\\\"2.5\\\" vector-effect=\\\"non-scaling-stroke\\\"/>');\\n\",\n",
 " \"      parts.push('<circle class=\\\"gn-target-dot\\\" cx=\\\"' + o.selectedPoint.x.toFixed(4) + '\\\" cy=\\\"' + o.selectedPoint.y.toFixed(4) +\\n\",\n",
 " \"        '\\\" data-r=\\\"4.5\\\" r=\\\"1\\\" fill=\\\"var(--gn-select)\\\" stroke=\\\"#000\\\" stroke-width=\\\"1\\\" vector-effect=\\\"non-scaling-stroke\\\"/>');\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    parts.push('<\\/g>');\\n\",\n",
 " \"    this.svg.innerHTML = parts.join('');\\n\",\n",
 " \"    this._attrsDirty = true;\\n\",\n",
 " \"\\n\",\n",
 " \"    if (firstRender || (!this.userTransformed && !this._fitted)) {\\n\",\n",
 " \"      // Defer one frame so the dialog's layout has settled and\\n\",\n",
 " \"      // getBoundingClientRect reports the real size. _fitted guards the\\n\",\n",
 " \"      // cull-refine render from re-fitting: fit -> scheduleCullRender ->\\n\",\n",
 " \"      // render -> fit was an infinite rebuild loop that strobed the whole\\n\",\n",
 " \"      // map on large files (each cycle rebuilt a multi-MB SVG, painting a\\n\",\n",
 " \"      // blank frame while the new paths rasterized).\\n\",\n",
 " \"      var self = this;\\n\",\n",
 " \"      requestAnimationFrame(function () { self.fit(); });\\n\",\n",
 " \"    } else {\\n\",\n",
 " \"      this.applyTransform();\\n\",\n",
 " \"    }\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  // App state + wiring (single unified view as of v0.12)\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  var gcodeText = null;\\n\",\n",
 " \"  var parsed = null;\\n\",\n",
 " \"  var selectedSegment = null;\\n\",\n",
 " \"  var hull = null;\\n\",\n",
 " \"  var appSettings = null;\\n\",\n",
 " \"  var loadStatus = '';\\n\",\n",
 " \"\\n\",\n",
 " \"  // ---- Units ----\\n\",\n",
 " \"  // Everything this panel shows or asks for follows ncSender's own units\\n\",\n",
 " \"  // setting (Metric / Imperial), like the main window. Three unit worlds\\n\",\n",
 " \"  // meet here:\\n\",\n",
 " \"  //   - the map is drawn in the FILE's units (G20 = inch, else mm),\\n\",\n",
 " \"  //   - ncSender reports positions and stores Safe Z in mm,\\n\",\n",
 " \"  //   - the operator reads and types in the APP's units.\\n\",\n",
 " \"  // Commands carry the app's unit mode (G20/G21) with converted numbers,\\n\",\n",
 " \"  // as ncSender's own moves do, so the controller is left in the units\\n\",\n",
 " \"  // the main window expects.\\n\",\n",
 " \"  var appImperial = false;\\n\",\n",
 " \"  var unitsApplied = false;\\n\",\n",
 " \"  var JOG_STEPS = { mm: [0.1, 1, 10], inch: [0.01, 0.1, 1] };\\n\",\n",
 " \"  var JOG_FEEDS = { mm: [500, 1000, 2000, 4000], inch: [20, 40, 80, 160] };\\n\",\n",
 " \"  function appScale() { return appImperial ? 25.4 : 1; }          // mm per app unit\\n\",\n",
 " \"  function uLen() { return appImperial ? 'in' : 'mm'; }\\n\",\n",
 " \"  function uFeed() { return appImperial ? 'in/min' : 'mm/min'; }\\n\",\n",
 " \"  function uDp() { return appImperial ? 4 : 3; }\\n\",\n",
 " \"  function unitCode() { return appImperial ? 'G20' : 'G21'; }\\n\",\n",
 " \"  function mmToApp(mm) { return mm / appScale(); }\\n\",\n",
 " \"  function appToMm(v) { return v * appScale(); }\\n\",\n",
 " \"  function fileToApp(v) { return v * (fileUnitsScale || 1) / appScale(); }\\n\",\n",
 " \"  // a file-unit coordinate as app-unit text (display and commands alike)\\n\",\n",
 " \"  function fc(v) { return fileToApp(v).toFixed(uDp()); }\\n\",\n",
 " \"  // a mm value as app-unit text\\n\",\n",
 " \"  function mc(mm) { return mmToApp(mm).toFixed(uDp()); }\\n\",\n",
 " \"  function roundTo(v, d) { var f = Math.pow(10, d); return Math.round(v * f) / f; }\\n\",\n",
 " \"\\n\",\n",
 " \"  function fillJogControls(stepIdx, feedIdx) {\\n\",\n",
 " \"    var key = appImperial ? 'inch' : 'mm';\\n\",\n",
 " \"    var steps = JOG_STEPS[key], feeds = JOG_FEEDS[key];\\n\",\n",
 " \"    var stepsEl = document.getElementById('gn-jog-steps');\\n\",\n",
 " \"    if (stepsEl) {\\n\",\n",
 " \"      if (stepIdx < 0 || stepIdx >= steps.length) stepIdx = 1;\\n\",\n",
 " \"      jogStep = steps[stepIdx];\\n\",\n",
 " \"      stepsEl.innerHTML = steps.map(function (v, i) {\\n\",\n",
 " \"        return '<button class=\\\"gn-step-pill' + (i === stepIdx ? ' gn-step-active' : '') + '\\\" data-step=\\\"' + v + '\\\">' + v + '<\\/button>';\\n\",\n",
 " \"      }).join('') + '<span><\\/span>';\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var feedEl = document.getElementById('gn-jog-feed');\\n\",\n",
 " \"    if (feedEl) {\\n\",\n",
 " \"      if (feedIdx < 0 || feedIdx >= feeds.length) feedIdx = 2;\\n\",\n",
 " \"      feedEl.innerHTML = feeds.map(function (v, i) {\\n\",\n",
 " \"        return '<option value=\\\"' + v + '\\\"' + (i === feedIdx ? ' selected' : '') + '>' + v + '<\\/option>';\\n\",\n",
 " \"      }).join('');\\n\",\n",
 " \"    }\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Switch the panel to the app's units. Typed values keep their physical\\n\",\n",
 " \"  // size (10 mm becomes 0.394 in); the first switch to inches uses round\\n\",\n",
 " \"  // inch defaults instead. Returns true when the units changed.\\n\",\n",
 " \"  function applyUnits(imperial) {\\n\",\n",
 " \"    imperial = !!imperial;\\n\",\n",
 " \"    if (unitsApplied && imperial === appImperial) return false;\\n\",\n",
 " \"    var first = !unitsApplied;\\n\",\n",
 " \"    var oldKey = appImperial ? 'inch' : 'mm';\\n\",\n",
 " \"    var stepIdx = JOG_STEPS[oldKey].indexOf(jogStep);\\n\",\n",
 " \"    var feedEl = document.getElementById('gn-jog-feed');\\n\",\n",
 " \"    var feedIdx = feedEl ? JOG_FEEDS[oldKey].indexOf(parseFloat(feedEl.value)) : 2;\\n\",\n",
 " \"    var oldScale = appScale();\\n\",\n",
 " \"    unitsApplied = true;\\n\",\n",
 " \"    appImperial = imperial;\\n\",\n",
 " \"    var k = oldScale / appScale();\\n\",\n",
 " \"    var lenDp = imperial ? 3 : 1, feedDp = imperial ? 1 : 0;\\n\",\n",
 " \"    function conv(id, d, inchDefault) {\\n\",\n",
 " \"      var el = document.getElementById(id);\\n\",\n",
 " \"      if (!el) return;\\n\",\n",
 " \"      var v = parseFloat(el.value);\\n\",\n",
 " \"      if (first && imperial && inchDefault !== undefined) { el.value = inchDefault; return; }\\n\",\n",
 " \"      if (isFinite(v)) el.value = roundTo(v * k, d);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (first && !imperial) { /* markup defaults are already mm */ } else {\\n\",\n",
 " \"      conv('gn-preset-z-input', lenDp, 0.4);\\n\",\n",
 " \"      conv('gn-sfl-approach', lenDp, 0.2);\\n\",\n",
 " \"      conv('gn-sfl-plunge', feedDp, 20);\\n\",\n",
 " \"      conv('gn-rotary-dia', lenDp);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    ['gn-preset-z-input', 'gn-sfl-approach', 'gn-rotary-dia'].forEach(function (id) {\\n\",\n",
 " \"      var el = document.getElementById(id);\\n\",\n",
 " \"      if (el) el.step = imperial ? (id === 'gn-sfl-approach' ? '0.05' : '0.01') : (id === 'gn-preset-z-input' ? '0.5' : '1');\\n\",\n",
 " \"    });\\n\",\n",
 " \"    var pl = document.getElementById('gn-sfl-plunge');\\n\",\n",
 " \"    if (pl) { pl.step = imperial ? '1' : '50'; pl.min = imperial ? '0.5' : '10'; }\\n\",\n",
 " \"    var root = document.getElementById('gn-root');\\n\",\n",
 " \"    if (root) {\\n\",\n",
 " \"      root.querySelectorAll('.gn-u-len').forEach(function (el) { el.textContent = uLen(); });\\n\",\n",
 " \"      root.querySelectorAll('.gn-u-feed').forEach(function (el) { el.textContent = uFeed(); });\\n\",\n",
 " \"    }\\n\",\n",
 " \"    fillJogControls(stepIdx, feedIdx);\\n\",\n",
 " \"    return true;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Read ncSender's settings again (units, Safe Z) and follow them.\\n\",\n",
 " \"  function refreshAppSettings() {\\n\",\n",
 " \"    return getSettings().then(function (s) {\\n\",\n",
 " \"      if (!s) return;\\n\",\n",
 " \"      appSettings = s;\\n\",\n",
 " \"      var changed = applyUnits(s.unitsPreference === 'imperial');\\n\",\n",
 " \"      if (changed && parsed) {\\n\",\n",
 " \"        loadStatus = buildLoadStatus();\\n\",\n",
 " \"        setStatus(loadStatus);\\n\",\n",
 " \"        if (typeof updateLineAnalysis === 'function') updateLineAnalysis();\\n\",\n",
 " \"        refreshZFilterLabel();\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }).catch(function () {});\\n\",\n",
 " \"  }\\n\",\n",
 " \"  window.addEventListener('settings-changed', function (e) {\\n\",\n",
 " \"    var d = e && e.detail;\\n\",\n",
 " \"    if (!d || d.unitsPreference !== undefined || d.safeZHeight !== undefined) refreshAppSettings();\\n\",\n",
 " \"  });\\n\",\n",
 " \"  // dialog-core fires this each time the Explorer tab is shown\\n\",\n",
 " \"  window.addEventListener('gcode-explorer-show', function () { refreshAppSettings(); });\\n\",\n",
 " \"\\n\",\n",
 " \"  function buildLoadStatus() {\\n\",\n",
 " \"    var sz = (appSettings && appSettings.safeZHeight !== undefined) ? Number(appSettings.safeZHeight) : -5;\\n\",\n",
 " \"    return 'Loaded ' + parsed.totalLines + ' lines, ' + parsed.segments.length + ' motion segments' +\\n\",\n",
 " \"      (parsed.units === 'G20' ? ' (inch file)' : parsed.units === 'mixed' ? ' (file switches between mm and inch)' : '') +\\n\",\n",
 " \"      '. Safe Z Retract Height: ' + mc(sz) + ' ' + uLen() + ' (app setting).';\\n\",\n",
 " \"  }\\n\",\n",
 " \"  // The yellow target marker always shows the CURRENT target: the creep\\n\",\n",
 " \"  // position on the selected line, a contour vertex, or a snapped point\\n\",\n",
 " \"  // from the context menu. \\\"Rapid to Point\\\" goes wherever it is.\\n\",\n",
 " \"  var targetOverride = null;\\n\",\n",
 " \"\\n\",\n",
 " \"  // ---- Styled confirmation (ncSender-dialog look) ----\\n\",\n",
 " \"  var confirmResolve = null;\\n\",\n",
 " \"  function showConfirm(title, bodyHtml, okLabel) {\\n\",\n",
 " \"    return new Promise(function (resolve) {\\n\",\n",
 " \"      confirmResolve = resolve;\\n\",\n",
 " \"      document.getElementById('gn-confirm-title').textContent = title;\\n\",\n",
 " \"      document.getElementById('gn-confirm-body').innerHTML = bodyHtml;\\n\",\n",
 " \"      document.getElementById('gn-confirm-ok').textContent = okLabel || 'Confirm';\\n\",\n",
 " \"      document.getElementById('gn-confirm-overlay').style.display = 'flex';\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"  function closeConfirm(result) {\\n\",\n",
 " \"    document.getElementById('gn-confirm-overlay').style.display = 'none';\\n\",\n",
 " \"    if (confirmResolve) { confirmResolve(result); confirmResolve = null; }\\n\",\n",
 " \"  }\\n\",\n",
 " \"  document.getElementById('gn-confirm-ok').addEventListener('click', function () { closeConfirm(true); });\\n\",\n",
 " \"  document.getElementById('gn-confirm-abort').addEventListener('click', function () { closeConfirm(false); });\\n\",\n",
 " \"  document.getElementById('gn-confirm-overlay').addEventListener('click', function (e) {\\n\",\n",
 " \"    if (e.target === this) closeConfirm(false);\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  // First-motion gate: the confirmation card appears only before the FIRST\\n\",\n",
 " \"  // motion command of the session (trace, rapid to point, retract);\\n\",\n",
 " \"  // afterwards buttons act immediately.\\n\",\n",
 " \"  var motionWarned = false;\\n\",\n",
 " \"  function confirmMotion(title, bodyHtml, okLabel) {\\n\",\n",
 " \"    if (motionWarned) return Promise.resolve(true);\\n\",\n",
 " \"    var note = '<div class=\\\"gn-note\\\">This confirmation appears only before your first motion command \\\\u2014 after this, these buttons act immediately.<\\/div>';\\n\",\n",
 " \"    return showConfirm(title, bodyHtml + note, okLabel).then(function (ok) {\\n\",\n",
 " \"      if (ok) motionWarned = true;\\n\",\n",
 " \"      return ok;\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ---- Context menu ----\\n\",\n",
 " \"  var ctxMenuEl = document.getElementById('gn-ctx-menu');\\n\",\n",
 " \"\\n\",\n",
 " \"  function hideCtxMenu() { ctxMenuEl.style.display = 'none'; }\\n\",\n",
 " \"  document.addEventListener('mousedown', function (e) {\\n\",\n",
 " \"    if (!ctxMenuEl.contains(e.target)) hideCtxMenu();\\n\",\n",
 " \"  }, true);\\n\",\n",
 " \"  document.addEventListener('touchstart', function (e) {\\n\",\n",
 " \"    if (!ctxMenuEl.contains(e.target)) hideCtxMenu();\\n\",\n",
 " \"  }, true);\\n\",\n",
 " \"  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideCtxMenu(); });\\n\",\n",
 " \"  window.addEventListener('wheel', hideCtxMenu, true);\\n\",\n",
 " \"\\n\",\n",
 " \"  function showCtxMenu(clientX, clientY, world, items) {\\n\",\n",
 " \"    ctxMenuEl.innerHTML = '';\\n\",\n",
 " \"    var coords = document.createElement('div');\\n\",\n",
 " \"    coords.className = 'gn-ctx-coords';\\n\",\n",
 " \"    coords.textContent = (viewMode === 'rotary')\\n\",\n",
 " \"      ? 'X' + fc(world.x) + ' ' + uLen() + '  A' + (world.y / (rotaryK || 1)).toFixed(2) + '\\\\u00b0'\\n\",\n",
 " \"      : 'X' + fc(world.x) + '  Y' + fc(world.y) + ' ' + uLen();\\n\",\n",
 " \"    ctxMenuEl.appendChild(coords);\\n\",\n",
 " \"    items.forEach(function (item) {\\n\",\n",
 " \"      var el = document.createElement('div');\\n\",\n",
 " \"      el.className = 'gn-ctx-item';\\n\",\n",
 " \"      el.textContent = item.label;\\n\",\n",
 " \"      el.addEventListener('click', function () {\\n\",\n",
 " \"        hideCtxMenu();\\n\",\n",
 " \"        item.action();\\n\",\n",
 " \"      });\\n\",\n",
 " \"      ctxMenuEl.appendChild(el);\\n\",\n",
 " \"    });\\n\",\n",
 " \"    ctxMenuEl.style.display = 'block';\\n\",\n",
 " \"    var mw = ctxMenuEl.offsetWidth, mh = ctxMenuEl.offsetHeight;\\n\",\n",
 " \"    var x = Math.min(clientX, window.innerWidth - mw - 8);\\n\",\n",
 " \"    var y = Math.min(clientY, window.innerHeight - mh - 8);\\n\",\n",
 " \"    ctxMenuEl.style.left = x + 'px';\\n\",\n",
 " \"    ctxMenuEl.style.top = y + 'px';\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ---- Viewer ----\\n\",\n",
 " \"  var viewer = new Viewer(document.getElementById('gn-line-svg'), function (world, target) {\\n\",\n",
 " \"    if (!parsed) return;\\n\",\n",
 " \"    // (Vertex dots removed in v0.21 — vertex targeting now goes through the\\n\",\n",
 " \"    // right-click / long-press snap, which still snaps to hull vertices.)\\n\",\n",
 " \"    var hit = findNearestSegment(viewParsed(), world.x, world.y, visibleSegFilter);\\n\",\n",
 " \"    if (!hit.segment) return;\\n\",\n",
 " \"    if (hit.dist > viewer.pxToWorld(14)) return;\\n\",\n",
 " \"    selectLine(hit.segment);\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  document.getElementById('gn-line-fit').addEventListener('click', function () { viewer.fit(); });\\n\",\n",
 " \"\\n\",\n",
 " \"  function renderMain() {\\n\",\n",
 " \"    if (!parsed) return;\\n\",\n",
 " \"    var vp = viewParsed();\\n\",\n",
 " \"    var selPoint = targetOverride ||\\n\",\n",
 " \"      (selectedSegment ? creepPoint(selectedSegment, creepFraction()) : null);\\n\",\n",
 " \"    var first = vp.segments[0] || null;\\n\",\n",
 " \"    var last = vp.segments[vp.segments.length - 1] || null;\\n\",\n",
 " \"    viewer.render(vp, {\\n\",\n",
 " \"      selectedLine: selectedSegment ? selectedSegment.line : null,\\n\",\n",
 " \"      selectedPoint: selPoint,\\n\",\n",
 " \"      hull: viewMode === 'rotary' ? null : hull,\\n\",\n",
 " \"      jobStart: first ? { x: first.x0, y: first.y0 } : null,\\n\",\n",
 " \"      jobEnd: last ? { x: last.x1, y: last.y1 } : null,\\n\",\n",
 " \"      layerVis: layerVis,\\n\",\n",
 " \"      toolColor: toolColor\\n\",\n",
 " \"    });\\n\",\n",
 " \"    if (typeof syncSpindleMarker === 'function') syncSpindleMarker();\\n\",\n",
 " \"    updateLineAnalysis();\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function selectLine(segment) {\\n\",\n",
 " \"    selectedSegment = segment;\\n\",\n",
 " \"    document.getElementById('gn-line-input').value = segment.line;\\n\",\n",
 " \"    document.getElementById('gn-creep-slider').value = 0;\\n\",\n",
 " \"    targetOverride = null;\\n\",\n",
 " \"    renderMain();\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function creepFraction() {\\n\",\n",
 " \"    return parseFloat(document.getElementById('gn-creep-slider').value) / 100;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function creepPoint(seg, t) {\\n\",\n",
 " \"    if (seg.points) {\\n\",\n",
 " \"      var pts = [{ x: seg.x0, y: seg.y0 }].concat(seg.points);\\n\",\n",
 " \"      var idx = Math.min(pts.length - 1, Math.round(t * (pts.length - 1)));\\n\",\n",
 " \"      return pts[idx];\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return { x: seg.x0 + (seg.x1 - seg.x0) * t, y: seg.y0 + (seg.y1 - seg.y0) * t };\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Fraction (0..1) along a segment's polyline nearest to a world point —\\n\",\n",
 " \"  // by arc length, so arcs behave the same as straight lines.\\n\",\n",
 " \"  function fractionAlongSegment(seg, pt) {\\n\",\n",
 " \"    var pts = seg.points\\n\",\n",
 " \"      ? [{ x: seg.x0, y: seg.y0 }].concat(seg.points)\\n\",\n",
 " \"      : [{ x: seg.x0, y: seg.y0 }, { x: seg.x1, y: seg.y1 }];\\n\",\n",
 " \"    var total = 0, lens = [];\\n\",\n",
 " \"    for (var i = 0; i < pts.length - 1; i++) {\\n\",\n",
 " \"      var L = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);\\n\",\n",
 " \"      lens.push(L);\\n\",\n",
 " \"      total += L;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (total === 0) return 0;\\n\",\n",
 " \"    var bestD = Infinity, bestLen = 0, acc = 0;\\n\",\n",
 " \"    for (var j = 0; j < pts.length - 1; j++) {\\n\",\n",
 " \"      var ax = pts[j].x, ay = pts[j].y, bx = pts[j + 1].x, by = pts[j + 1].y;\\n\",\n",
 " \"      var dx = bx - ax, dy = by - ay;\\n\",\n",
 " \"      var len2 = dx * dx + dy * dy;\\n\",\n",
 " \"      var t = len2 === 0 ? 0 : ((pt.x - ax) * dx + (pt.y - ay) * dy) / len2;\\n\",\n",
 " \"      t = Math.max(0, Math.min(1, t));\\n\",\n",
 " \"      var d = Math.hypot(pt.x - (ax + t * dx), pt.y - (ay + t * dy));\\n\",\n",
 " \"      if (d < bestD) { bestD = d; bestLen = acc + t * lens[j]; }\\n\",\n",
 " \"      acc += lens[j];\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return bestLen / total;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ---- Point targeting (right-click, hold-left-click, touch long-press) ----\\n\",\n",
 " \"  // Snap the point (hull vertices first, then toolpath), then: if it lies on\\n\",\n",
 " \"  // a motion segment, SELECT that segment and sync the creep slider to the\\n\",\n",
 " \"  // point's fraction along it — so sliding afterwards continues from the\\n\",\n",
 " \"  // point instead of jumping back to the line start. Free-space points\\n\",\n",
 " \"  // stay as a plain target override.\\n\",\n",
 " \"  function visibleSegFilter(s) {\\n\",\n",
 " \"    if (s.type === 'G0') return layerVis.rapid;\\n\",\n",
 " \"    if (parsed && parsed.tools && parsed.tools.length > 0) {\\n\",\n",
 " \"      var key = 'tool:' + (s.tool === null || s.tool === undefined ? '_' : s.tool);\\n\",\n",
 " \"      return layerVis[key] !== false;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return layerVis.feed;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function setPointTarget(world) {\\n\",\n",
 " \"    var polys = [];\\n\",\n",
 " \"    var hullPolyIndex = -1;\\n\",\n",
 " \"    if (hull && hull.length >= 3 && layerVis.contour) {\\n\",\n",
 " \"      hullPolyIndex = 0;\\n\",\n",
 " \"      polys.push(hull.concat([hull[0]]));\\n\",\n",
 " \"    }\\n\",\n",
 " \"    parsed.segments.forEach(function (s) {\\n\",\n",
 " \"      if (!visibleSegFilter(s)) return;\\n\",\n",
 " \"      polys.push(s.points ? [{ x: s.x0, y: s.y0 }].concat(s.points) : [{ x: s.x0, y: s.y0 }, { x: s.x1, y: s.y1 }]);\\n\",\n",
 " \"    });\\n\",\n",
 " \"    var snap = snapToPolylines(world, polys, viewer.pxToWorld(14), viewer.pxToWorld(20));\\n\",\n",
 " \"    var snapVertexNo = -1;\\n\",\n",
 " \"    if (snap.kind === 'vertex' && snap.polyIndex === hullPolyIndex && hull) {\\n\",\n",
 " \"      snapVertexNo = snap.vIndex === hull.length ? 0 : snap.vIndex;\\n\",\n",
 " \"    }\\n\",\n",
 " \"\\n\",\n",
 " \"    var pt = { x: snap.x, y: snap.y };\\n\",\n",
 " \"    var hit = findNearestSegment(viewParsed(), pt.x, pt.y, visibleSegFilter);\\n\",\n",
 " \"    if (hit.segment && hit.dist <= viewer.pxToWorld(3)) {\\n\",\n",
 " \"      // Point is on the toolpath: select its segment and sync the slider.\\n\",\n",
 " \"      selectedSegment = hit.segment;\\n\",\n",
 " \"      document.getElementById('gn-line-input').value = hit.segment.line;\\n\",\n",
 " \"      var f = fractionAlongSegment(hit.segment, pt);\\n\",\n",
 " \"      document.getElementById('gn-creep-slider').value = Math.round(f * 100);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    targetOverride = pt; // exact snapped point (slider is the rounded echo)\\n\",\n",
 " \"    renderMain();\\n\",\n",
 " \"    snap.vertexNo = snapVertexNo;\\n\",\n",
 " \"    return snap;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  viewer.onContext = function (world, cx, cy) {\\n\",\n",
 " \"    var snap = setPointTarget(world);\\n\",\n",
 " \"    var items = [];\\n\",\n",
 " \"    var rapidLabel = snap.vertexNo >= 0 ? 'Rapid to vertex #' + (snap.vertexNo + 1)\\n\",\n",
 " \"      : snap.kind === 'vertex' ? 'Rapid to vertex (snapped)'\\n\",\n",
 " \"      : snap.kind === 'edge' ? 'Rapid to edge point (snapped)'\\n\",\n",
 " \"      : 'Rapid to this point';\\n\",\n",
 " \"    items.push({ label: rapidLabel, action: function () {\\n\",\n",
 " \"      confirmMotion('Rapid to Point',\\n\",\n",
 " \"        'The machine will move to <b>X' + fc(snap.x) + ' Y' + fc(snap.y) + ' ' + uLen() + '<\\/b>' +\\n\",\n",
 " \"        (document.getElementById('gn-raisez').checked ? ', raising Z to safe height first.' : ' <b>without raising Z first<\\/b>.'),\\n\",\n",
 " \"        'Move')\\n\",\n",
 " \"        .then(function (ok) {\\n\",\n",
 " \"          if (!ok) return;\\n\",\n",
 " \"          return sendCommand(rapidToPointCmd({ x: snap.x, y: snap.y }), rapidLabel + ' X' + fc(snap.x) + ' Y' + fc(snap.y) + ' (G-code Explorer)');\\n\",\n",
 " \"        })\\n\",\n",
 " \"        .catch(function (err) { document.getElementById('gn-line-error').textContent = err.message; });\\n\",\n",
 " \"    }});\\n\",\n",
 " \"    if (selectedSegment) {\\n\",\n",
 " \"      items.push({ label: 'Start from line ' + selectedSegment.line + '\\\\u2026', action: function () {\\n\",\n",
 " \"        sflOpen();\\n\",\n",
 " \"      }});\\n\",\n",
 " \"    }\\n\",\n",
 " \"    items.push({ label: 'Fit view', action: function () { viewer.fit(); } });\\n\",\n",
 " \"    showCtxMenu(cx, cy, { x: snap.x, y: snap.y }, items);\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  // Hold-left-click: set the point, no menu (mouse twin of touch long-press).\\n\",\n",
 " \"  viewer.onLongPress = function (world) {\\n\",\n",
 " \"    setPointTarget(world);\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  // Dragging the target marker creeps along the selected segment — same as\\n\",\n",
 " \"  // the slider, mouse or touch. Uses the surgical marker update, not a full\\n\",\n",
 " \"  // re-render, so there is no flashing.\\n\",\n",
 " \"  viewer.hitTarget = function (world) {\\n\",\n",
 " \"    if (!layerVis.selpoint) return false;\\n\",\n",
 " \"    if (!parsed || !selectedSegment) return false;\\n\",\n",
 " \"    var pt = targetOverride || creepPoint(selectedSegment, creepFraction());\\n\",\n",
 " \"    if (!pt) return false;\\n\",\n",
 " \"    return Math.hypot(world.x - pt.x, world.y - pt.y) <= viewer.pxToWorld(16);\\n\",\n",
 " \"  };\\n\",\n",
 " \"  viewer.onTargetDrag = function (world) {\\n\",\n",
 " \"    if (!selectedSegment) return;\\n\",\n",
 " \"    var f = fractionAlongSegment(selectedSegment, world);\\n\",\n",
 " \"    document.getElementById('gn-creep-slider').value = Math.round(f * 100);\\n\",\n",
 " \"    var pt = creepPoint(selectedSegment, f);\\n\",\n",
 " \"    targetOverride = pt;\\n\",\n",
 " \"    viewer.updateOverlayPoint(layerVis.selpoint ? pt : null);\\n\",\n",
 " \"    updateLineAnalysis();\\n\",\n",
 " \"  };\\n\",\n",
 " \"\\n\",\n",
 " \"  // ---- Load ----\\n\",\n",
 " \"  var AUTO_CONTOUR_MAX_SEGMENTS = 20000;\\n\",\n",
 " \"  var contourDeferred = false;\\n\",\n",
 " \"\\n\",\n",
 " \"  function loadGcodeAndSettings() {\\n\",\n",
 " \"    setStatus('Loading current G-code file and settings\\\\u2026');\\n\",\n",
 " \"    return Promise.all([getCurrentGcodeText(), getSettings().catch(function () { return {}; })])\\n\",\n",
 " \"      .then(function (results) {\\n\",\n",
 " \"        gcodeText = results[0];\\n\",\n",
 " \"        appSettings = results[1] || {};\\n\",\n",
 " \"        applyUnits(appSettings.unitsPreference === 'imperial');\\n\",\n",
 " \"        return parseGcodeAsync(gcodeText, function (done, total) {\\n\",\n",
 " \"          if (total > 200000) {\\n\",\n",
 " \"            setStatus('Parsing ' + done.toLocaleString() + ' / ' + total.toLocaleString() + ' lines (' + Math.round(done / total * 100) + '%)\\\\u2026');\\n\",\n",
 " \"          }\\n\",\n",
 " \"        });\\n\",\n",
 " \"      })\\n\",\n",
 " \"      .then(function (result) {\\n\",\n",
 " \"        parsed = result;\\n\",\n",
 " \"        fileUnitsScale = 1; // the parser stores every coordinate in mm\\n\",\n",
 " \"        rotaryParsedCache = null;\\n\",\n",
 " \"        var tabsEl = document.getElementById('gn-view-tabs');\\n\",\n",
 " \"        tabsEl.style.display = parsed.hasRotary ? 'flex' : 'none';\\n\",\n",
 " \"        if (parsed.hasRotary && viewMode !== 'rotary') {\\n\",\n",
 " \"          // rotary files render as a flat line in XY — open unwrapped\\n\",\n",
 " \"          setTimeout(function () { setViewMode('rotary'); }, 0);\\n\",\n",
 " \"        } else if (!parsed.hasRotary && viewMode === 'rotary') {\\n\",\n",
 " \"          setViewMode('xy');\\n\",\n",
 " \"        }\\n\",\n",
 " \"        loadStatus = buildLoadStatus();\\n\",\n",
 " \"        rebuildLegend();\\n\",\n",
 " \"        initZFilter();\\n\",\n",
 " \"        // Select the first motion segment so the map highlight and LINE\\n\",\n",
 " \"        // ANALYSIS panel are populated immediately at open.\\n\",\n",
 " \"        if (parsed.segments.length) {\\n\",\n",
 " \"          selectLine(parsed.segments[0]);\\n\",\n",
 " \"        } else {\\n\",\n",
 " \"          renderMain();\\n\",\n",
 " \"        }\\n\",\n",
 " \"        // On big files the contour is NOT computed automatically: a\\n\",\n",
 " \"        // \\\"Compute Contour Outline\\\" affordance appears in the contour box\\n\",\n",
 " \"        // instead, and computation runs as a cancellable background job\\n\",\n",
 " \"        // with a progress bar. Small files start the job automatically —\\n\",\n",
 " \"        // same non-blocking path, so the map never flashes mid-compute.\\n\",\n",
 " \"        hull = null;\\n\",\n",
 " \"        if (parsed.segments.length > AUTO_CONTOUR_MAX_SEGMENTS) {\\n\",\n",
 " \"          contourDeferred = true;\\n\",\n",
 " \"          setContourUI('pending');\\n\",\n",
 " \"          setStatus(loadStatus);\\n\",\n",
 " \"        } else if (parsed.hasRotary) {\\n\",\n",
 " \"          // rotary files collapse to a line in XY — a contour is meaningless\\n\",\n",
 " \"          // and the machinery is hidden in this view; don't compute one\\n\",\n",
 " \"          contourDeferred = false;\\n\",\n",
 " \"          setStatus(loadStatus);\\n\",\n",
 " \"        } else {\\n\",\n",
 " \"          contourDeferred = false;\\n\",\n",
 " \"          setStatus(loadStatus);\\n\",\n",
 " \"          startContourJob();\\n\",\n",
 " \"        }\\n\",\n",
 " \"      })\\n\",\n",
 " \"      .catch(function (err) {\\n\",\n",
 " \"        setStatus(err.message || String(err), true);\\n\",\n",
 " \"      });\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function ensureContour(cb) {\\n\",\n",
 " \"    if (hull || !parsed) { if (cb) cb(); return; }\\n\",\n",
 " \"    startContourJob(cb);\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ---- Target line: auto-analyze ----\\n\",\n",
 " \"  document.getElementById('gn-preset-z-toggle').addEventListener('change', function () {\\n\",\n",
 " \"    document.getElementById('gn-preset-z-field').style.display = this.checked ? '' : 'none';\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  function currentPresetZ() {\\n\",\n",
 " \"    var enabled = document.getElementById('gn-preset-z-toggle').checked;\\n\",\n",
 " \"    if (!enabled) return null;\\n\",\n",
 " \"    var v = parseFloat(document.getElementById('gn-preset-z-input').value);\\n\",\n",
 " \"    return isNaN(v) ? null : appToMm(v); // typed in app units; Z values here are mm\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function safeZValue() {\\n\",\n",
 " \"    var preset = currentPresetZ();\\n\",\n",
 " \"    if (preset !== null) return preset;\\n\",\n",
 " \"    return (appSettings && appSettings.safeZHeight !== undefined) ? appSettings.safeZHeight : -5;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Motion commands use the app's unit mode (see Units above): file\\n\",\n",
 " \"  // coordinates are converted with fc(), mm values (Safe Z) with mc().\\n\",\n",
 " \"  function motionPrefix() {\\n\",\n",
 " \"    return unitCode() + ' G90 ';\\n\",\n",
 " \"  }\\n\",\n",
 " \"  function safeZCmd(zMm) {\\n\",\n",
 " \"    return unitCode() + ' G90 G53 G0 Z' + mc(zMm);\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // LINE ANALYSIS (client-side, per the mockup): raw G-code of the selected\\n\",\n",
 " \"  // line, start XY, the currently targeted point XY (live — follows the\\n\",\n",
 " \"  // creep slider, a targeted vertex, or a snapped map-menu point), end XY.\\n\",\n",
 " \"  function escHtml(s) {\\n\",\n",
 " \"    return String(s).replace(/&/g, '&amp;').replace(/<\\/g, '&lt;').replace(/>/g, '&gt;').replace(/\\\"/g, '&quot;');\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function copyChip(text) {\\n\",\n",
 " \"    return '<span class=\\\"gn-copy\\\" data-copy=\\\"' + escHtml(text) + '\\\">' + escHtml(text) + '<\\/span>';\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function updateLineAnalysis() {\\n\",\n",
 " \"    var box = document.getElementById('gn-analysis-box');\\n\",\n",
 " \"    if (!selectedSegment || !gcodeText) { box.style.display = 'none'; return; }\\n\",\n",
 " \"    box.style.display = '';\\n\",\n",
 " \"    var raw = (gcodeText.split('\\\\n')[selectedSegment.line - 1] || '').trim();\\n\",\n",
 " \"    var pt = targetOverride || creepPoint(selectedSegment, creepFraction());\\n\",\n",
 " \"    document.getElementById('gn-an-gcode').innerHTML = 'G-code: ' + (raw ? copyChip(raw) : '(line ' + selectedSegment.line + ')');\\n\",\n",
 " \"    var sSeg = selectedSegment;\\n\",\n",
 " \"    // Z on every row; flag it when this line never wrote Z (modal carry\\n\",\n",
 " \"    // from an earlier line - some CAM lifts Z on its own line, then moves XY)\\n\",\n",
 " \"    var zExplicit = /(^|[^A-Za-z])[Zz][+\\\\-.0-9]/.test(raw);\\n\",\n",
 " \"    var zNote = zExplicit ? '' :\\n\",\n",
 " \"      ' <span style=\\\"opacity:0.6;font-size:10.5px;\\\" title=\\\"This line does not set Z - the value is carried from an earlier line\\\">(Z inferred)<\\/span>';\\n\",\n",
 " \"    var t = targetOverride ? null : creepFraction();\\n\",\n",
 " \"    var ptZ = t === null ? sSeg.z1 : sSeg.z0 + (sSeg.z1 - sSeg.z0) * t;\\n\",\n",
 " \"    // coordinates in the app's units (A stays in degrees)\\n\",\n",
 " \"    var uTag = ' <span style=\\\"opacity:0.6;font-size:10.5px;\\\">' + uLen() + '<\\/span>';\\n\",\n",
 " \"    if (sSeg.aSrc) {\\n\",\n",
 " \"      document.getElementById('gn-an-start').innerHTML = 'Start: ' + copyChip('X' + fc(sSeg.aSrc.x0) + ' A' + sSeg.aSrc.a0.toFixed(3) + ' Z' + fc(sSeg.aSrc.z0)) + uTag;\\n\",\n",
 " \"      document.getElementById('gn-an-point').innerHTML = 'Point: ' + copyChip('X' + fc(pt.x) + ' A' + (pt.y / (rotaryK || 1)).toFixed(3) + ' Z' + fc(ptZ)) + uTag;\\n\",\n",
 " \"      document.getElementById('gn-an-end').innerHTML = 'End: ' + copyChip('X' + fc(sSeg.aSrc.x1) + ' A' + sSeg.aSrc.a1.toFixed(3) + ' Z' + fc(sSeg.aSrc.z1)) + uTag + zNote;\\n\",\n",
 " \"    } else {\\n\",\n",
 " \"      document.getElementById('gn-an-start').innerHTML = 'Start: ' + copyChip('X' + fc(sSeg.x0) + ' Y' + fc(sSeg.y0) + ' Z' + fc(sSeg.z0)) + uTag;\\n\",\n",
 " \"      document.getElementById('gn-an-point').innerHTML = 'Point: ' + copyChip('X' + fc(pt.x) + ' Y' + fc(pt.y) + ' Z' + fc(ptZ)) + uTag;\\n\",\n",
 " \"      document.getElementById('gn-an-end').innerHTML = 'End: ' + copyChip('X' + fc(sSeg.x1) + ' Y' + fc(sSeg.y1) + ' Z' + fc(sSeg.z1)) + uTag + zNote;\\n\",\n",
 " \"    }\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Copy helper that also works on insecure origins (http://ncsender:8090),\\n\",\n",
 " \"  // where navigator.clipboard is unavailable.\\n\",\n",
 " \"  function copyText(text) {\\n\",\n",
 " \"    if (navigator.clipboard && window.isSecureContext) {\\n\",\n",
 " \"      return navigator.clipboard.writeText(text);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return new Promise(function (resolve, reject) {\\n\",\n",
 " \"      var ta = document.createElement('textarea');\\n\",\n",
 " \"      ta.value = text;\\n\",\n",
 " \"      ta.style.position = 'fixed';\\n\",\n",
 " \"      ta.style.opacity = '0';\\n\",\n",
 " \"      document.body.appendChild(ta);\\n\",\n",
 " \"      ta.select();\\n\",\n",
 " \"      try {\\n\",\n",
 " \"        document.execCommand('copy') ? resolve() : reject(new Error('copy failed'));\\n\",\n",
 " \"      } catch (e) { reject(e); }\\n\",\n",
 " \"      document.body.removeChild(ta);\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  document.getElementById('gn-analysis-box').addEventListener('click', function (e) {\\n\",\n",
 " \"    var chip = e.target.closest ? e.target.closest('.gn-copy') : null;\\n\",\n",
 " \"    if (!chip) return;\\n\",\n",
 " \"    var text = chip.getAttribute('data-copy');\\n\",\n",
 " \"    copyText(text).then(function () {\\n\",\n",
 " \"      chip.classList.add('copied');\\n\",\n",
 " \"      var prev = chip.textContent;\\n\",\n",
 " \"      chip.textContent = 'Copied!';\\n\",\n",
 " \"      setTimeout(function () {\\n\",\n",
 " \"        chip.classList.remove('copied');\\n\",\n",
 " \"        // Point row may have been re-rendered meanwhile; only restore if\\n\",\n",
 " \"        // this chip is still in the document with our placeholder text.\\n\",\n",
 " \"        if (chip.isConnected && chip.textContent === 'Copied!') chip.textContent = prev;\\n\",\n",
 " \"      }, 900);\\n\",\n",
 " \"    }).catch(function () { /* leave silently; selection still possible */ });\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  // Selecting by line number: find the motion segment at (or nearest\\n\",\n",
 " \"  // before) that line and select it on the map.\\n\",\n",
 " \"  function selectByLineNumber() {\\n\",\n",
 " \"    var lineErr = document.getElementById('gn-line-error');\\n\",\n",
 " \"    lineErr.textContent = '';\\n\",\n",
 " \"    var lineNo = parseInt(document.getElementById('gn-line-input').value, 10);\\n\",\n",
 " \"    if (!lineNo || lineNo < 1 || !parsed) return;\\n\",\n",
 " \"    var seg = findSegmentForLine(viewParsed(), lineNo);\\n\",\n",
 " \"    if (!seg) {\\n\",\n",
 " \"      lineErr.textContent = 'No motion segment at or before line ' + lineNo + '.';\\n\",\n",
 " \"      return;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    selectedSegment = seg;\\n\",\n",
 " \"    document.getElementById('gn-creep-slider').value = 0;\\n\",\n",
 " \"    targetOverride = null;\\n\",\n",
 " \"    renderMain();\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ==== Start From Line (ncSender's native resume engine) ====\\n\",\n",
 " \"  // Two-step for safety: analyze-line first (reconstructs modal state at\\n\",\n",
 " \"  // the line, adjusts mid-arc picks to the arc start, flags tool\\n\",\n",
 " \"  // mismatches, and returns the exact resume sequence), shown for review;\\n\",\n",
 " \"  // start-from-line runs only on explicit confirm. Server requires Idle.\\n\",\n",
 " \"  var sflAnalysis = null;\\n\",\n",
 " \"\\n\",\n",
 " \"  function sflHide() {\\n\",\n",
 " \"    sflAnalysis = null;\\n\",\n",
 " \"    document.getElementById('gn-sfl-panel').style.display = 'none';\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function sflOpen() {\\n\",\n",
 " \"    var errEl = document.getElementById('gn-sfl-error');\\n\",\n",
 " \"    errEl.textContent = '';\\n\",\n",
 " \"    if (!selectedSegment) { errEl.textContent = 'Select a line first (click the map or type a line number).'; return; }\\n\",\n",
 " \"    var lineNo = selectedSegment.line;\\n\",\n",
 " \"    api('/api/gcode-job/analyze-line', {\\n\",\n",
 " \"      method: 'POST',\\n\",\n",
 " \"      headers: { 'Content-Type': 'application/json' },\\n\",\n",
 " \"      body: JSON.stringify({ lineNumber: lineNo })\\n\",\n",
 " \"    }).then(function (res) {\\n\",\n",
 " \"      sflAnalysis = res;\\n\",\n",
 " \"      var panel = document.getElementById('gn-sfl-panel');\\n\",\n",
 " \"      document.getElementById('gn-sfl-title').textContent =\\n\",\n",
 " \"        'RESUME FROM LINE ' + res.lineNumber + (res.lineAdjusted ? ' (adjusted from ' + lineNo + ' \\\\u2014 arc start)' : '');\\n\",\n",
 " \"      var warns = [];\\n\",\n",
 " \"      (res.warnings || []).forEach(function (w) { warns.push(String(w).replace(/<[^>]+>/g, '')); });\\n\",\n",
 " \"      if (parsed && parsed.hasRotary) {\\n\",\n",
 " \"        warns.push('Rotary file: the resume sequence pre-positions X/Y but NOT the A axis \\\\u2014 A will rotate into position on the first resumed move.');\\n\",\n",
 " \"      }\\n\",\n",
 " \"      document.getElementById('gn-sfl-warnings').textContent = warns.join(' ');\\n\",\n",
 " \"      var toolWarn = document.getElementById('gn-sfl-toolwarn');\\n\",\n",
 " \"      if (res.toolMismatch) {\\n\",\n",
 " \"        toolWarn.style.display = '';\\n\",\n",
 " \"        toolWarn.textContent = 'Tool mismatch: line needs T' + res.targetTool + ' but T' + res.currentTool +\\n\",\n",
 " \"          ' is loaded. The resume sequence includes the M6 tool change.';\\n\",\n",
 " \"      } else {\\n\",\n",
 " \"        toolWarn.style.display = 'none';\\n\",\n",
 " \"      }\\n\",\n",
 " \"      document.getElementById('gn-sfl-seq').textContent = (res.resumeSequence || []).join('\\\\n');\\n\",\n",
 " \"      panel.style.display = '';\\n\",\n",
 " \"      // opened from the map context menu, the panel may be scrolled away\\n\",\n",
 " \"      panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });\\n\",\n",
 " \"    }).catch(function (e) {\\n\",\n",
 " \"      errEl.textContent = e.message || String(e);\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"  document.getElementById('gn-sfl-btn').addEventListener('click', sflOpen);\\n\",\n",
 " \"\\n\",\n",
 " \"  // ncSender's resume engine switches to the FILE's units before the\\n\",\n",
 " \"  // approach and plunge, so those two go over in file units; the\\n\",\n",
 " \"  // operator typed them in the app's units. fallbackMm: when empty.\\n\",\n",
 " \"  function sflToFileUnits(id, fallbackMm) {\\n\",\n",
 " \"    var v = parseFloat(document.getElementById(id).value);\\n\",\n",
 " \"    var mm = (isFinite(v) && v > 0) ? appToMm(v) : fallbackMm;\\n\",\n",
 " \"    var st = sflAnalysis && sflAnalysis.state;\\n\",\n",
 " \"    var fileUnits = (st && (st.units || st.Units)) || (selectedSegment && selectedSegment.u) || 'G21';\\n\",\n",
 " \"    var out = fileUnits === 'G20' ? mm / 25.4 : mm;\\n\",\n",
 " \"    return Math.round(out * 10000) / 10000;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  document.getElementById('gn-sfl-cancel').addEventListener('click', sflHide);\\n\",\n",
 " \"\\n\",\n",
 " \"  document.getElementById('gn-sfl-go').addEventListener('click', function () {\\n\",\n",
 " \"    var errEl = document.getElementById('gn-sfl-error');\\n\",\n",
 " \"    errEl.textContent = '';\\n\",\n",
 " \"    if (!sflAnalysis) { sflHide(); return; }\\n\",\n",
 " \"    var goBtn = document.getElementById('gn-sfl-go');\\n\",\n",
 " \"    goBtn.disabled = true;\\n\",\n",
 " \"    goBtn.textContent = 'Starting\\\\u2026';\\n\",\n",
 " \"    api('/api/gcode-job/start-from-line', {\\n\",\n",
 " \"      method: 'POST',\\n\",\n",
 " \"      headers: { 'Content-Type': 'application/json' },\\n\",\n",
 " \"      body: JSON.stringify({\\n\",\n",
 " \"        startLine: sflAnalysis.lineNumber,\\n\",\n",
 " \"        skipToolCheck: false,\\n\",\n",
 " \"        spindleDelaySec: parseFloat(document.getElementById('gn-sfl-delay').value) || 0,\\n\",\n",
 " \"        approachHeight: sflToFileUnits('gn-sfl-approach', 5),\\n\",\n",
 " \"        plungeFeedRate: sflToFileUnits('gn-sfl-plunge', 500)\\n\",\n",
 " \"      })\\n\",\n",
 " \"    }).then(function (res) {\\n\",\n",
 " \"      goBtn.disabled = false;\\n\",\n",
 " \"      goBtn.textContent = 'Confirm & Start';\\n\",\n",
 " \"      if (res && res.success === false) throw new Error(res.error || 'Start from line failed');\\n\",\n",
 " \"      sflHide();\\n\",\n",
 " \"      var lineErr = document.getElementById('gn-line-error');\\n\",\n",
 " \"      lineErr.style.color = '#7ec98f';\\n\",\n",
 " \"      lineErr.textContent = (res && res.message) || 'Job started from line.';\\n\",\n",
 " \"      setTimeout(function () { lineErr.textContent = ''; lineErr.style.color = ''; }, 5000);\\n\",\n",
 " \"    }).catch(function (e) {\\n\",\n",
 " \"      goBtn.disabled = false;\\n\",\n",
 " \"      goBtn.textContent = 'Confirm & Start';\\n\",\n",
 " \"      errEl.textContent = e.message || String(e);\\n\",\n",
 " \"    });\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  var selectDebounce = null;\\n\",\n",
 " \"  document.getElementById('gn-line-input').addEventListener('input', function () {\\n\",\n",
 " \"    if (selectDebounce) clearTimeout(selectDebounce);\\n\",\n",
 " \"    selectDebounce = setTimeout(selectByLineNumber, 450);\\n\",\n",
 " \"  });\\n\",\n",
 " \"  document.getElementById('gn-line-input').addEventListener('change', function () {\\n\",\n",
 " \"    if (selectDebounce) { clearTimeout(selectDebounce); selectDebounce = null; }\\n\",\n",
 " \"    selectByLineNumber();\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  document.getElementById('gn-creep-slider').addEventListener('input', function () {\\n\",\n",
 " \"    if (!selectedSegment) return;\\n\",\n",
 " \"    targetOverride = null;\\n\",\n",
 " \"    var pt = creepPoint(selectedSegment, creepFraction());\\n\",\n",
 " \"    viewer.updateOverlayPoint(pt);\\n\",\n",
 " \"    updateLineAnalysis();\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  // ---- Motion buttons ----\\n\",\n",
 " \"  document.getElementById('gn-retract-btn').addEventListener('click', function () {\\n\",\n",
 " \"    var z = Number(safeZValue());\\n\",\n",
 " \"    confirmMotion('Retract to Safe Z',\\n\",\n",
 " \"      'The machine will raise Z to <b>' + mc(z) + ' ' + uLen() + '<\\/b> (machine coordinates).', 'Retract')\\n\",\n",
 " \"      .then(function (ok) {\\n\",\n",
 " \"        if (!ok) return;\\n\",\n",
 " \"        return sendCommand(safeZCmd(z), 'Retract to Z' + mc(z) + ' (G-code Explorer)');\\n\",\n",
 " \"      })\\n\",\n",
 " \"      .catch(function (err) { document.getElementById('gn-line-error').textContent = err.message; });\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  // Builds the (optionally Z-raised) rapid command to a world point.\\n\",\n",
 " \"  function rapidToPointCmd(pt) {\\n\",\n",
 " \"    var cmds = [];\\n\",\n",
 " \"    if (document.getElementById('gn-raisez').checked) {\\n\",\n",
 " \"      cmds.push(safeZCmd(Number(safeZValue())));\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (viewMode === 'rotary') {\\n\",\n",
 " \"      // unwrapped view: vertical axis is A (view-units = rotaryK per degree)\\n\",\n",
 " \"      cmds.push(motionPrefix() + 'G0 X' + fc(pt.x) + ' A' + (pt.y / (rotaryK || 1)).toFixed(3));\\n\",\n",
 " \"    } else {\\n\",\n",
 " \"      cmds.push(motionPrefix() + 'G0 X' + fc(pt.x) + ' Y' + fc(pt.y));\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return cmds.join('\\\\n');\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  document.getElementById('gn-rapid-point-btn').addEventListener('click', function () {\\n\",\n",
 " \"    var lineErr = document.getElementById('gn-line-error');\\n\",\n",
 " \"    lineErr.textContent = '';\\n\",\n",
 " \"    var pt = targetOverride || (selectedSegment ? creepPoint(selectedSegment, creepFraction()) : null);\\n\",\n",
 " \"    if (!pt) { lineErr.textContent = 'No target: select a line, move the creep slider, or pick a point from the map menu.'; return; }\\n\",\n",
 " \"    confirmMotion('Rapid to Point',\\n\",\n",
 " \"      'The machine will move to <b>X' + fc(pt.x) + ' Y' + fc(pt.y) + ' ' + uLen() + '<\\/b>' +\\n\",\n",
 " \"      (document.getElementById('gn-raisez').checked ? ', raising Z to safe height first.' : ' <b>without raising Z first<\\/b>.'),\\n\",\n",
 " \"      'Move')\\n\",\n",
 " \"      .then(function (ok) {\\n\",\n",
 " \"        if (!ok) return;\\n\",\n",
 " \"        return sendCommand(rapidToPointCmd(pt), 'Rapid to point X' + fc(pt.x) + ' Y' + fc(pt.y) + ' (G-code Explorer)');\\n\",\n",
 " \"      })\\n\",\n",
 " \"      .catch(function (err) { lineErr.textContent = err.message; });\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  function fmt(v) { return (v === undefined || v === null) ? '?' : Number(v).toFixed(3); }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ---- Contour ----\\n\",\n",
 " \"  // ==== Contour computation as a cancellable background job ====\\n\",\n",
 " \"  // The trace pipeline runs in a Web Worker assembled at runtime from the\\n\",\n",
 " \"  // real function sources (no duplicated code), so the UI never blocks and\\n\",\n",
 " \"  // never repaints mid-computation — the map redraws exactly once, when\\n\",\n",
 " \"  // the hull arrives. Cancel = worker.terminate(), which is instantaneous\\n\",\n",
 " \"  // and total. If the host CSP blocks blob workers, a synchronous fallback\\n\",\n",
 " \"  // runs on the next tick with the same UI (minus mid-stage cancel).\\n\",\n",
 " \"  var contourJob = null;\\n\",\n",
 " \"  var contourWorkerURL = null;\\n\",\n",
 " \"  var CONTOUR_STAGES = { raster: [15, 'Rasterizing toolpath\\\\u2026'], bridge: [40, 'Connecting parts\\\\u2026'], trace: [60, 'Tracing silhouette\\\\u2026'], snap: [80, 'Snapping to geometry\\\\u2026'], finish: [92, 'Finishing\\\\u2026'] };\\n\",\n",
 " \"\\n\",\n",
 " \"  function setContourUI(state, pct, label) {\\n\",\n",
 " \"    var pending = document.getElementById('gn-contour-pending');\\n\",\n",
 " \"    var working = document.getElementById('gn-contour-working');\\n\",\n",
 " \"    pending.style.display = state === 'pending' ? '' : 'none';\\n\",\n",
 " \"    working.style.display = state === 'working' ? '' : 'none';\\n\",\n",
 " \"    if (state === 'working') {\\n\",\n",
 " \"      document.getElementById('gn-contour-bar').style.width = (pct || 0) + '%';\\n\",\n",
 " \"      document.getElementById('gn-contour-stage').textContent = label || 'Working\\\\u2026';\\n\",\n",
 " \"    }\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function buildContourWorkerURL() {\\n\",\n",
 " \"    if (contourWorkerURL) return contourWorkerURL;\\n\",\n",
 " \"    var fns = [pointSegDist, convexHull, simplifyHull, fastCollinearReduce, traceOuterContour, autoTraceContour];\\n\",\n",
 " \"    var src = fns.map(function (f) { return f.toString(); }).join('\\\\n') +\\n\",\n",
 " \"      '\\\\nself.onmessage = function (ev) {' +\\n\",\n",
 " \"      '\\\\n  var d = ev.data;' +\\n\",\n",
 " \"      '\\\\n  var polys = [];' +\\n\",\n",
 " \"      '\\\\n  var off = d.polyOffsets, fl = d.polyCoords;' +\\n\",\n",
 " \"      '\\\\n  for (var i = 0; i + 1 < off.length; i++) {' +\\n\",\n",
 " \"      '\\\\n    var poly = [];' +\\n\",\n",
 " \"      '\\\\n    for (var k = off[i]; k < off[i + 1]; k += 2) poly.push({ x: fl[k], y: fl[k + 1] });' +\\n\",\n",
 " \"      '\\\\n    polys.push(poly);' +\\n\",\n",
 " \"      '\\\\n  }' +\\n\",\n",
 " \"      '\\\\n  var pts = [];' +\\n\",\n",
 " \"      '\\\\n  for (var p = 0; p + 1 < d.points.length; p += 2) pts.push({ x: d.points[p], y: d.points[p + 1] });' +\\n\",\n",
 " \"      '\\\\n  var dens = { points: pts, step: d.step, polys: polys, mmScale: d.mmScale || 1 };' +\\n\",\n",
 " \"      '\\\\n  var res = autoTraceContour(dens, d.tightness, function (stage) { self.postMessage({ type: \\\"progress\\\", stage: stage }); });' +\\n\",\n",
 " \"      '\\\\n  var h = res.hull || [];' +\\n\",\n",
 " \"      '\\\\n  var flat = new Float64Array(h.length * 2);' +\\n\",\n",
 " \"      '\\\\n  for (var q = 0; q < h.length; q++) { flat[q * 2] = h[q].x; flat[q * 2 + 1] = h[q].y; }' +\\n\",\n",
 " \"      '\\\\n  self.postMessage({ type: \\\"done\\\", hull: flat.buffer, parts: res.parts, bridges: res.bridges, fallback: res.fallback }, [flat.buffer]);' +\\n\",\n",
 " \"      '\\\\n};';\\n\",\n",
 " \"    contourWorkerURL = URL.createObjectURL(new Blob([src], { type: 'application/javascript' }));\\n\",\n",
 " \"    return contourWorkerURL;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function cancelContourJob(silent) {\\n\",\n",
 " \"    if (!contourJob) return;\\n\",\n",
 " \"    if (contourJob.worker) contourJob.worker.terminate();\\n\",\n",
 " \"    if (contourJob.timer) clearTimeout(contourJob.timer);\\n\",\n",
 " \"    contourJob = null;\\n\",\n",
 " \"    setContourUI(hull ? 'done' : 'pending');\\n\",\n",
 " \"    if (!silent) setStatus(loadStatus + ' Contour computation cancelled.');\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function finishContourJob(newHull, meta, onDone) {\\n\",\n",
 " \"    contourJob = null;\\n\",\n",
 " \"    contourDeferred = false;\\n\",\n",
 " \"    hull = newHull;\\n\",\n",
 " \"    setContourUI('done');\\n\",\n",
 " \"    if (!hull || hull.length < 3) {\\n\",\n",
 " \"      document.getElementById('gn-trace-error').textContent = 'Contour trace produced no usable outline.';\\n\",\n",
 " \"      hull = null;\\n\",\n",
 " \"    } else if (meta.fallback) {\\n\",\n",
 " \"      setStatus(loadStatus + ' Contour: trace failed sanity checks — showing the convex hull of everything.');\\n\",\n",
 " \"    } else if (meta.bridges > 0) {\\n\",\n",
 " \"      setStatus(loadStatus + ' Contour: ' + hull.length + ' vertices; ' + meta.parts + ' separate parts connected by ' + meta.bridges + ' bridges at their closest points.');\\n\",\n",
 " \"    } else {\\n\",\n",
 " \"      setStatus(loadStatus + ' Contour: ' + hull.length + ' vertices.');\\n\",\n",
 " \"    }\\n\",\n",
 " \"    renderMain(); // the single post-computation redraw\\n\",\n",
 " \"    if (onDone && hull) onDone();\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function startContourJob(onDone) {\\n\",\n",
 " \"    if (!parsed) return;\\n\",\n",
 " \"    cancelContourJob(true);\\n\",\n",
 " \"    var errEl = document.getElementById('gn-trace-error');\\n\",\n",
 " \"    errEl.textContent = '';\\n\",\n",
 " \"    setContourUI('working', 4, 'Sampling toolpath\\\\u2026');\\n\",\n",
 " \"    contourJob = { worker: null, timer: null };\\n\",\n",
 " \"    // Yield one tick so the progress UI paints before the densify pass.\\n\",\n",
 " \"    contourJob.timer = setTimeout(function () {\\n\",\n",
 " \"      if (!contourJob) return;\\n\",\n",
 " \"      contourJob.timer = null;\\n\",\n",
 " \"      var includeRapids = document.getElementById('gn-include-rapids').checked;\\n\",\n",
 " \"      // the outline shrink-wraps what you SEE: Z filter + layer toggles\\n\",\n",
 " \"      var src = contourSourceSegments();\\n\",\n",
 " \"      var dens = densifySegments(src.segments, includeRapids, src.bounds, parsed.units);\\n\",\n",
 " \"      if (dens.points.length < 3) {\\n\",\n",
 " \"        contourJob = null;\\n\",\n",
 " \"        setContourUI('pending');\\n\",\n",
 " \"        errEl.textContent = 'Not enough geometry to compute a contour (try enabling rapid moves).';\\n\",\n",
 " \"        return;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      var tightness = parseInt(document.getElementById('gn-tightness').value, 10);\\n\",\n",
 " \"      if (isNaN(tightness)) tightness = 12;\\n\",\n",
 " \"\\n\",\n",
 " \"      function runSyncFallback() {\\n\",\n",
 " \"        setContourUI('working', 30, 'Computing (worker unavailable)\\\\u2026');\\n\",\n",
 " \"        setTimeout(function () {\\n\",\n",
 " \"          if (!contourJob) return;\\n\",\n",
 " \"          var res = autoTraceContour(dens, tightness);\\n\",\n",
 " \"          var h = res.hull;\\n\",\n",
 " \"          if (!h || h.length < 3) { h = convexHull(dens.points); res.fallback = true; }\\n\",\n",
 " \"          finishContourJob(h, res, onDone);\\n\",\n",
 " \"        }, 30);\\n\",\n",
 " \"      }\\n\",\n",
 " \"\\n\",\n",
 " \"      try {\\n\",\n",
 " \"        var w = new Worker(buildContourWorkerURL());\\n\",\n",
 " \"        contourJob.worker = w;\\n\",\n",
 " \"        w.onmessage = function (ev) {\\n\",\n",
 " \"          if (!contourJob || contourJob.worker !== w) return;\\n\",\n",
 " \"          var msg = ev.data;\\n\",\n",
 " \"          if (msg.type === 'progress') {\\n\",\n",
 " \"            var st = CONTOUR_STAGES[msg.stage];\\n\",\n",
 " \"            if (st) setContourUI('working', st[0], st[1]);\\n\",\n",
 " \"          } else if (msg.type === 'done') {\\n\",\n",
 " \"            w.terminate();\\n\",\n",
 " \"            var flat = new Float64Array(msg.hull);\\n\",\n",
 " \"            var h = [];\\n\",\n",
 " \"            for (var i = 0; i + 1 < flat.length; i += 2) h.push({ x: flat[i], y: flat[i + 1] });\\n\",\n",
 " \"            if (h.length < 3) { h = convexHull(dens.points); msg.fallback = true; }\\n\",\n",
 " \"            finishContourJob(h, msg, onDone);\\n\",\n",
 " \"          }\\n\",\n",
 " \"        };\\n\",\n",
 " \"        w.onerror = function () {\\n\",\n",
 " \"          if (!contourJob || contourJob.worker !== w) return;\\n\",\n",
 " \"          w.terminate();\\n\",\n",
 " \"          contourJob.worker = null;\\n\",\n",
 " \"          runSyncFallback();\\n\",\n",
 " \"        };\\n\",\n",
 " \"        // Pack the densified geometry into transferable flat buffers —\\n\",\n",
 " \"        // zero-copy handoff even for hundreds of thousands of polyline points.\\n\",\n",
 " \"        var total = 0;\\n\",\n",
 " \"        for (var pi = 0; pi < dens.polys.length; pi++) total += dens.polys[pi].length;\\n\",\n",
 " \"        var polyCoords = new Float64Array(total * 2);\\n\",\n",
 " \"        var polyOffsets = new Int32Array(dens.polys.length + 1);\\n\",\n",
 " \"        var wIdx = 0;\\n\",\n",
 " \"        for (var pj = 0; pj < dens.polys.length; pj++) {\\n\",\n",
 " \"          polyOffsets[pj] = wIdx;\\n\",\n",
 " \"          var pl = dens.polys[pj];\\n\",\n",
 " \"          for (var pk = 0; pk < pl.length; pk++) { polyCoords[wIdx++] = pl[pk].x; polyCoords[wIdx++] = pl[pk].y; }\\n\",\n",
 " \"        }\\n\",\n",
 " \"        polyOffsets[dens.polys.length] = wIdx;\\n\",\n",
 " \"        var ptsFlat = new Float64Array(dens.points.length * 2);\\n\",\n",
 " \"        for (var pq = 0; pq < dens.points.length; pq++) { ptsFlat[pq * 2] = dens.points[pq].x; ptsFlat[pq * 2 + 1] = dens.points[pq].y; }\\n\",\n",
 " \"        w.postMessage(\\n\",\n",
 " \"          { points: ptsFlat, step: dens.step, mmScale: dens.mmScale || 1, polyCoords: polyCoords, polyOffsets: polyOffsets, tightness: tightness },\\n\",\n",
 " \"          [ptsFlat.buffer, polyCoords.buffer, polyOffsets.buffer]\\n\",\n",
 " \"        );\\n\",\n",
 " \"      } catch (e) {\\n\",\n",
 " \"        runSyncFallback();\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }, 30);\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  document.getElementById('gn-contour-compute-btn').addEventListener('click', function () { startContourJob(); });\\n\",\n",
 " \"  document.getElementById('gn-contour-cancel-btn').addEventListener('click', function () { cancelContourJob(); });\\n\",\n",
 " \"\\n\",\n",
 " \"  document.getElementById('gn-include-rapids').addEventListener('change', function () {\\n\",\n",
 " \"    hull = null;\\n\",\n",
 " \"    startContourJob();\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  // Layer visibility (legend items toggle these; hidden layers are also\\n\",\n",
 " \"  // excluded from hit-testing so underlying geometry becomes clickable).\\n\",\n",
 " \"  var layerVis = { rapid: true, feed: true, selline: true, contour: true, jobstart: true, jobend: true, selpoint: true };\\n\",\n",
 " \"  document.getElementById('gn-legend').addEventListener('click', function (ev) {\\n\",\n",
 " \"    var item = ev.target.closest('.gn-legend-item');\\n\",\n",
 " \"    if (!item) return;\\n\",\n",
 " \"    var key = item.getAttribute('data-layer');\\n\",\n",
 " \"    layerVis[key] = !layerVis[key];\\n\",\n",
 " \"    item.classList.toggle('gn-layer-off', !layerVis[key]);\\n\",\n",
 " \"    if (key === 'contour' && layerVis.contour && contourDeferred) {\\n\",\n",
 " \"      ensureContour(); // computing renders when done\\n\",\n",
 " \"      return;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    renderMain();\\n\",\n",
 " \"    // hiding/showing geometry layers changes what the contour should wrap\\n\",\n",
 " \"    if (key === 'rapid' || key === 'feed' || key.indexOf('tool:') === 0) contourRefilter();\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  // Per-tool legend entries: when the file changes tools, the single\\n\",\n",
 " \"  // \\\"Feed\\\" item is replaced by one toggleable, color-coded item per tool.\\n\",\n",
 " \"  var TOOL_COLORS = ['#4ec9b0', '#dcdcaa', '#9cdcfe', '#ce9178', '#b5cea8', '#f48fb1', '#4fc1ff', '#d7ba7d'];\\n\",\n",
 " \"  function toolColor(tool) {\\n\",\n",
 " \"    if (!parsed || !parsed.tools || parsed.tools.length === 0) return 'var(--gn-feed)';\\n\",\n",
 " \"    var i = parsed.tools.indexOf(tool);\\n\",\n",
 " \"    return i < 0 ? 'var(--gn-feed)' : TOOL_COLORS[i % TOOL_COLORS.length];\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ==== Depth (Z) and power (S) shading ====\\n\",\n",
 " \"  // Z-depth: distinct pass heights get tinted along a light-to-dark ramp\\n\",\n",
 " \"  // (shallow = lighter, deep = darker) so overlapping passes are visually\\n\",\n",
 " \"  // separable instead of collapsing into one solid color. Only kicks in for\\n\",\n",
 " \"  // a small, discrete set of Z levels (real multi-pass jobs); continuously\\n\",\n",
 " \"  // varying Z (3D relief carving) has too many distinct values and falls\\n\",\n",
 " \"  // back to the plain feed/tool color, matching pre-existing behavior.\\n\",\n",
 " \"  var Z_SHADE_MIN_LEVELS = 2, Z_SHADE_MAX_LEVELS = 24;\\n\",\n",
 " \"  function zShadeEnabled(p) {\\n\",\n",
 " \"    return !!(p && p.zLevels && p.zLevels.length >= Z_SHADE_MIN_LEVELS && p.zLevels.length <= Z_SHADE_MAX_LEVELS);\\n\",\n",
 " \"  }\\n\",\n",
 " \"  function hexToRgb(hex) {\\n\",\n",
 " \"    hex = hex.replace('#', '');\\n\",\n",
 " \"    if (hex.length === 3) hex = hex.split('').map(function (c) { return c + c; }).join('');\\n\",\n",
 " \"    var n = parseInt(hex, 16);\\n\",\n",
 " \"    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];\\n\",\n",
 " \"  }\\n\",\n",
 " \"  function mixRgb(a, b, t) {\\n\",\n",
 " \"    return [\\n\",\n",
 " \"      Math.round(a[0] + (b[0] - a[0]) * t),\\n\",\n",
 " \"      Math.round(a[1] + (b[1] - a[1]) * t),\\n\",\n",
 " \"      Math.round(a[2] + (b[2] - a[2]) * t)\\n\",\n",
 " \"    ];\\n\",\n",
 " \"  }\\n\",\n",
 " \"  // Depth shading lightens shallow passes toward white and darkens deep\\n\",\n",
 " \"  // passes toward black, centered on the segment's OWN color (tool hue in\\n\",\n",
 " \"  // multi-tool files, teal otherwise) — so tool identity and pass depth\\n\",\n",
 " \"  // are both visible at once instead of Z-hue overriding tool-hue.\\n\",\n",
 " \"  // Capped short of pure white/black (0.70 / 0.55) so the base hue never\\n\",\n",
 " \"  // fully washes out or blacks out at the extremes.\\n\",\n",
 " \"  var DEPTH_LIGHTEN_MAX = 0.70, DEPTH_DARKEN_MAX = 0.55;\\n\",\n",
 " \"  function depthShadedColor(baseHex, zLevels, z1) {\\n\",\n",
 " \"    var n = zLevels.length;\\n\",\n",
 " \"    var idx = zLevels.indexOf(Number(z1.toFixed(3)));\\n\",\n",
 " \"    if (idx < 0 || n <= 1) return baseHex;\\n\",\n",
 " \"    var t = (idx / (n - 1)) * 2 - 1; // -1 shallowest .. 0 middle .. 1 deepest\\n\",\n",
 " \"    var base = hexToRgb(baseHex);\\n\",\n",
 " \"    var mixed = t < 0 ? mixRgb(base, [255, 255, 255], -t * DEPTH_LIGHTEN_MAX) : mixRgb(base, [0, 0, 0], t * DEPTH_DARKEN_MAX);\\n\",\n",
 " \"    return 'rgb(' + mixed.join(',') + ')';\\n\",\n",
 " \"  }\\n\",\n",
 " \"  // S-power: opacity quantized into buckets so a laser raster (thousands\\n\",\n",
 " \"  // of distinct S values) reduces to a manageable number of <path> groups\\n\",\n",
 " \"  // instead of one per segment. Files with constant/no S (ordinary milling)\\n\",\n",
 " \"  // all land in the top bucket, i.e. full opacity everywhere — unchanged\\n\",\n",
 " \"  // from pre-existing behavior.\\n\",\n",
 " \"  var S_OPACITY_BUCKETS = 20;\\n\",\n",
 " \"  function sOpacityBucket(p, s) {\\n\",\n",
 " \"    if (!p || !p.maxS) return S_OPACITY_BUCKETS;\\n\",\n",
 " \"    var frac = Math.max(0, Math.min(1, s / p.maxS));\\n\",\n",
 " \"    return Math.round(frac * S_OPACITY_BUCKETS);\\n\",\n",
 " \"  }\\n\",\n",
 " \"  function rebuildLegend() {\\n\",\n",
 " \"    var feedItem = document.querySelector('#gn-legend .gn-legend-item[data-layer=\\\"feed\\\"]');\\n\",\n",
 " \"    // remove any previous per-tool items\\n\",\n",
 " \"    document.querySelectorAll('#gn-legend .gn-legend-item[data-layer^=\\\"tool:\\\"]').forEach(function (el) { el.remove(); });\\n\",\n",
 " \"    var multiTool = parsed && parsed.tools && parsed.tools.length > 0;\\n\",\n",
 " \"    if (feedItem) feedItem.style.display = multiTool ? 'none' : '';\\n\",\n",
 " \"    var powerNote = document.getElementById('gn-power-note');\\n\",\n",
 " \"    var depthNote = document.getElementById('gn-depth-note');\\n\",\n",
 " \"    if (powerNote) powerNote.style.display = (parsed && parsed.maxS > 0) ? '' : 'none';\\n\",\n",
 " \"    var movesItem = document.getElementById('gn-moves-item');\\n\",\n",
 " \"    if (movesItem) movesItem.style.display = (parsed && parsed.maxS > 0) ? '' : 'none';\\n\",\n",
 " \"    if (depthNote) depthNote.style.display = zShadeEnabled(parsed) ? '' : 'none';\\n\",\n",
 " \"    if (!multiTool) return;\\n\",\n",
 " \"    var frag = document.createDocumentFragment();\\n\",\n",
 " \"    var keys = parsed.tools.slice();\\n\",\n",
 " \"    var hasUntooled = parsed.segments.some(function (s) { return s.type !== 'G0' && (s.tool === null || s.tool === undefined); });\\n\",\n",
 " \"    if (hasUntooled) keys.unshift(null);\\n\",\n",
 " \"    keys.forEach(function (t) {\\n\",\n",
 " \"      var span = document.createElement('span');\\n\",\n",
 " \"      span.className = 'gn-legend-item';\\n\",\n",
 " \"      var key = 'tool:' + (t === null ? '_' : t);\\n\",\n",
 " \"      span.setAttribute('data-layer', key);\\n\",\n",
 " \"      span.title = 'Click to hide/show this layer';\\n\",\n",
 " \"      if (layerVis[key] === undefined) layerVis[key] = true;\\n\",\n",
 " \"      if (!layerVis[key]) span.classList.add('gn-layer-off');\\n\",\n",
 " \"      var sw = document.createElement('i');\\n\",\n",
 " \"      sw.className = 'gn-swatch';\\n\",\n",
 " \"      sw.style.background = t === null ? 'var(--gn-feed)' : toolColor(t);\\n\",\n",
 " \"      span.appendChild(sw);\\n\",\n",
 " \"      span.appendChild(document.createTextNode(t === null ? 'Feed (no tool)' : 'Feed T' + t));\\n\",\n",
 " \"      frag.appendChild(span);\\n\",\n",
 " \"    });\\n\",\n",
 " \"    feedItem.parentNode.insertBefore(frag, feedItem.nextSibling);\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ==== Jog & Zero controls + live spindle position ====\\n\",\n",
 " \"  var jogStep = 1;\\n\",\n",
 " \"  var lastMachine = null; // { status, wx, wy, wz } — always millimetres\\n\",\n",
 " \"  // The map is drawn in FILE units; grbl reports WPos in mm. For G20\\n\",\n",
 " \"  // (inch) files the crosshair must divide by 25.4 or it lands 25.4x off\\n\",\n",
 " \"  // and \\\"drifts\\\" every jog — the sync bug you observed.\\n\",\n",
 " \"  var fileUnitsScale = 1; // mm per map unit: always 1 now that the parser converts to mm\\n\",\n",
 " \"  var JOG_FEED_Z_CAP_MM = 1200;\\n\",\n",
 " \"  // jog feeds and distances are in the app's units (see Units)\\n\",\n",
 " \"  function jogFeedXY() {\\n\",\n",
 " \"    var sel = document.getElementById('gn-jog-feed');\\n\",\n",
 " \"    var v = sel ? parseFloat(sel.value) : NaN;\\n\",\n",
 " \"    return isNaN(v) ? Math.round(mmToApp(2000)) : v;\\n\",\n",
 " \"  }\\n\",\n",
 " \"  function jogFeedZCap() { return Math.floor(mmToApp(JOG_FEED_Z_CAP_MM)); }\\n\",\n",
 " \"  var CONT_DIST_MM = 800; // continuous jog travel cap; released -> 0x85 cancel\\n\",\n",
 " \"  function contDist() { return roundTo(mmToApp(CONT_DIST_MM), 2); }\\n\",\n",
 " \"\\n\",\n",
 " \"  function jogMsg(text) {\\n\",\n",
 " \"    var el = document.getElementById('gn-jog-msg');\\n\",\n",
 " \"    if (!text) { el.style.display = 'none'; return; }\\n\",\n",
 " \"    el.textContent = text;\\n\",\n",
 " \"    el.style.display = '';\\n\",\n",
 " \"    clearTimeout(jogMsg._t);\\n\",\n",
 " \"    jogMsg._t = setTimeout(function () { el.style.display = 'none'; }, 4000);\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // sendCommand resolves on HTTP 200 even when the body reports failure;\\n\",\n",
 " \"  // surface those so a rejected jog is never silent.\\n\",\n",
 " \"  function sendMachine(cmd, label) {\\n\",\n",
 " \"    return sendCommand(cmd, label || cmd).then(function (resp) {\\n\",\n",
 " \"      if (resp && resp.success === false) {\\n\",\n",
 " \"        throw new Error(resp.message || resp.error || ('Rejected: ' + cmd));\\n\",\n",
 " \"      }\\n\",\n",
 " \"      // refresh the DRO/crosshair right away and again shortly after,\\n\",\n",
 " \"      // so the display tracks motion instead of waiting for the next poll\\n\",\n",
 " \"      pollMachineState();\\n\",\n",
 " \"      setTimeout(pollMachineState, 280);\\n\",\n",
 " \"      return resp;\\n\",\n",
 " \"    }).catch(function (e) {\\n\",\n",
 " \"      jogMsg(e.message || String(e));\\n\",\n",
 " \"      throw e;\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function jogAllowed() {\\n\",\n",
 " \"    if (lastMachine && (lastMachine.status === 'Run' || lastMachine.status === 'Hold' || lastMachine.status === 'Alarm' || lastMachine.status === 'Home')) {\\n\",\n",
 " \"      jogMsg('Jogging blocked while machine is in ' + lastMachine.status + '.');\\n\",\n",
 " \"      return false;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return true;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function jogCommandFor(dxs, dys, dzs, dist) {\\n\",\n",
 " \"    var cmd = '$J=G91 ' + unitCode();\\n\",\n",
 " \"    if (dxs) cmd += ' X' + roundTo(dxs * dist, 4);\\n\",\n",
 " \"    if (dys) cmd += ' Y' + roundTo(dys * dist, 4);\\n\",\n",
 " \"    cmd += dzs ? (' Z' + roundTo(dzs * dist, 4) + ' F' + Math.min(jogFeedXY(), jogFeedZCap())) : (' F' + jogFeedXY());\\n\",\n",
 " \"    return cmd;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Pointer-based jog: tap = one step, hold (>=280 ms) = continuous jog that\\n\",\n",
 " \"  // is cancelled (0x85) the instant the pointer lifts, leaves the button, or\\n\",\n",
 " \"  // the page loses visibility — the dead-man behaviours a jog pad needs.\\n\",\n",
 " \"  var jogHold = null; // { btn, dxs, dys, dzs, timer, continuous, t0 }\\n\",\n",
 " \"  var jogBoxEl = document.getElementById('gn-jog-box');\\n\",\n",
 " \"\\n\",\n",
 " \"  function endJogHold(commitTap) {\\n\",\n",
 " \"    if (!jogHold) return;\\n\",\n",
 " \"    var h = jogHold;\\n\",\n",
 " \"    jogHold = null;\\n\",\n",
 " \"    clearTimeout(h.timer);\\n\",\n",
 " \"    h.btn.classList.remove('gn-jogging');\\n\",\n",
 " \"    if (h.continuous) {\\n\",\n",
 " \"      sendMachine('0x85', 'Jog cancel');\\n\",\n",
 " \"    } else if (commitTap) {\\n\",\n",
 " \"      if (jogAllowed()) sendMachine(jogCommandFor(h.dxs, h.dys, h.dzs, jogStep));\\n\",\n",
 " \"    }\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  var zeroHold = null; // { btn, timer }\\n\",\n",
 " \"  function endZeroHold() {\\n\",\n",
 " \"    if (!zeroHold) return;\\n\",\n",
 " \"    clearTimeout(zeroHold.timer);\\n\",\n",
 " \"    zeroHold.btn.classList.remove('gn-holding');\\n\",\n",
 " \"    zeroHold = null;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  jogBoxEl.addEventListener('pointerdown', function (ev) {\\n\",\n",
 " \"    var b = ev.target.closest('button');\\n\",\n",
 " \"    if (!b || b.disabled) return;\\n\",\n",
 " \"    if (b.id === 'gn-jog-cancel') { sendMachine('0x85', 'Jog cancel'); return; }\\n\",\n",
 " \"    if (b.hasAttribute('data-step')) {\\n\",\n",
 " \"      jogStep = parseFloat(b.getAttribute('data-step'));\\n\",\n",
 " \"      document.querySelectorAll('#gn-jog-steps .gn-step-pill').forEach(function (el) {\\n\",\n",
 " \"        el.classList.toggle('gn-step-active', el === b);\\n\",\n",
 " \"      });\\n\",\n",
 " \"      return;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (b.hasAttribute('data-zero')) {\\n\",\n",
 " \"      endZeroHold();\\n\",\n",
 " \"      var axes = b.getAttribute('data-zero');\\n\",\n",
 " \"      b.classList.add('gn-holding');\\n\",\n",
 " \"      zeroHold = {\\n\",\n",
 " \"        btn: b,\\n\",\n",
 " \"        timer: setTimeout(function () {\\n\",\n",
 " \"          zeroHold = null;\\n\",\n",
 " \"          b.classList.remove('gn-holding');\\n\",\n",
 " \"          b.classList.add('gn-zeroed');\\n\",\n",
 " \"          setTimeout(function () { b.classList.remove('gn-zeroed'); }, 700);\\n\",\n",
 " \"          sendMachine('G10 L20 P0 ' + axes, 'Zero ' + axes);\\n\",\n",
 " \"        }, 700)\\n\",\n",
 " \"      };\\n\",\n",
 " \"      try { b.setPointerCapture(ev.pointerId); } catch (e) {}\\n\",\n",
 " \"      return;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var jd = b.getAttribute('data-jog');\\n\",\n",
 " \"    var jz = b.getAttribute('data-jogz');\\n\",\n",
 " \"    if (!jd && !jz) return;\\n\",\n",
 " \"    if (!jogAllowed()) return;\\n\",\n",
 " \"    var dxs = 0, dys = 0, dzs = 0;\\n\",\n",
 " \"    if (jd) { var pr = jd.split(','); dxs = parseInt(pr[0], 10); dys = parseInt(pr[1], 10); }\\n\",\n",
 " \"    if (jz) dzs = parseInt(jz, 10);\\n\",\n",
 " \"    endJogHold(false);\\n\",\n",
 " \"    var hold = { btn: b, dxs: dxs, dys: dys, dzs: dzs, continuous: false, t0: Date.now() };\\n\",\n",
 " \"    hold.timer = setTimeout(function () {\\n\",\n",
 " \"      if (jogHold !== hold) return;\\n\",\n",
 " \"      hold.continuous = true;\\n\",\n",
 " \"      b.classList.add('gn-jogging');\\n\",\n",
 " \"      sendMachine(jogCommandFor(dxs, dys, dzs, contDist())).catch(function () {\\n\",\n",
 " \"        if (jogHold === hold) { jogHold = null; b.classList.remove('gn-jogging'); }\\n\",\n",
 " \"      });\\n\",\n",
 " \"    }, 280);\\n\",\n",
 " \"    jogHold = hold;\\n\",\n",
 " \"    try { b.setPointerCapture(ev.pointerId); } catch (e) {}\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  ['pointerup', 'pointercancel'].forEach(function (evName) {\\n\",\n",
 " \"    jogBoxEl.addEventListener(evName, function () {\\n\",\n",
 " \"      endJogHold(evName === 'pointerup');\\n\",\n",
 " \"      endZeroHold();\\n\",\n",
 " \"    });\\n\",\n",
 " \"  });\\n\",\n",
 " \"  jogBoxEl.addEventListener('pointerleave', function () { endJogHold(false); endZeroHold(); });\\n\",\n",
 " \"  document.addEventListener('visibilitychange', function () { if (document.hidden) { endJogHold(false); endZeroHold(); } });\\n\",\n",
 " \"\\n\",\n",
 " \"  // Live position poll: drives the DRO readout and the map crosshair.\\n\",\n",
 " \"  // Crosshair moves are surgical DOM updates — never a scene rebuild.\\n\",\n",
 " \"  // The panel lives on between dialog opens (see dialog-core), so only\\n\",\n",
 " \"  // poll while it is actually on screen.\\n\",\n",
 " \"  function panelShown() {\\n\",\n",
 " \"    var r = document.getElementById('gn-root');\\n\",\n",
 " \"    return !!(r && r.offsetParent !== null);\\n\",\n",
 " \"  }\\n\",\n",
 " \"  function pollMachineState() {\\n\",\n",
 " \"    if (!panelShown()) return;\\n\",\n",
 " \"    api('/api/server-state').then(function (st) {\\n\",\n",
 " \"      var ms = st && (st.machineState || st.MachineState);\\n\",\n",
 " \"      if (!ms) return;\\n\",\n",
 " \"      var wposStr = ms.WPos || ms.wPos || ms.wpos || '0,0,0';\\n\",\n",
 " \"      var pp = String(wposStr).split(',').map(Number);\\n\",\n",
 " \"      lastMachine = { status: ms.Status || ms.status || '?', wx: pp[0] || 0, wy: pp[1] || 0, wz: pp[2] || 0, wa: pp.length > 3 && isFinite(pp[3]) ? pp[3] : null };\\n\",\n",
 " \"      var droEl = document.getElementById('gn-dro');\\n\",\n",
 " \"      if (droEl) {\\n\",\n",
 " \"        droEl.textContent =\\n\",\n",
 " \"          lastMachine.status + ' \\\\u00b7 X' + mc(lastMachine.wx) +\\n\",\n",
 " \"          ' Y' + mc(lastMachine.wy) +\\n\",\n",
 " \"          ' Z' + mc(lastMachine.wz) + ' ' + uLen();\\n\",\n",
 " \"      }\\n\",\n",
 " \"      syncSpindleMarker();\\n\",\n",
 " \"    }).catch(function () { /* transient poll errors are fine */ });\\n\",\n",
 " \"  }\\n\",\n",
 " \"  function syncSpindleMarker() {\\n\",\n",
 " \"    if (lastMachine && layerVis.spindle !== false) {\\n\",\n",
 " \"      var us = fileUnitsScale || 1;\\n\",\n",
 " \"      if (viewMode === 'rotary') {\\n\",\n",
 " \"        // vertical axis is unwrapped A; degrees are unit-independent\\n\",\n",
 " \"        viewer.updateSpindle({ x: lastMachine.wx / us, y: (lastMachine.wa || 0) * (rotaryK || 1) });\\n\",\n",
 " \"      } else {\\n\",\n",
 " \"        viewer.updateSpindle({ x: lastMachine.wx / us, y: lastMachine.wy / us });\\n\",\n",
 " \"      }\\n\",\n",
 " \"    } else {\\n\",\n",
 " \"      viewer.updateSpindle(null);\\n\",\n",
 " \"    }\\n\",\n",
 " \"  }\\n\",\n",
 " \"  var pollTimer = setInterval(pollMachineState, 300);\\n\",\n",
 " \"  pollMachineState();\\n\",\n",
 " \"\\n\",\n",
 " \"  // Reopened dialog: a different file loaded in ncSender meanwhile gets\\n\",\n",
 " \"  // loaded here; the same file keeps the map, selection and contour.\\n\",\n",
 " \"  window.addEventListener('gcode-explorer-resume', function () {\\n\",\n",
 " \"    getCurrentGcodeText().then(function (text) {\\n\",\n",
 " \"      if (text !== gcodeText) loadGcodeAndSettings();\\n\",\n",
 " \"    }).catch(function () {\\n\",\n",
 " \"      if (gcodeText !== null) loadGcodeAndSettings(); // file unloaded: show that\\n\",\n",
 " \"    });\\n\",\n",
 " \"  });\\n\",\n",
 " \"  // A newer plugin build took over: stop this copy's polling.\\n\",\n",
 " \"  window.addEventListener('gcode-explorer-dispose', function (e) {\\n\",\n",
 " \"    var root = e && e.detail && e.detail.root, mine = document.getElementById('gn-root');\\n\",\n",
 " \"    if (!root || (mine && root.contains(mine)) || !mine) clearInterval(pollTimer);\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  // ==== Rotary (4th-axis) unwrapped view ====\\n\",\n",
 " \"  // Rotary G-code moves mostly in X and A, so the XY view collapses to a\\n\",\n",
 " \"  // line. The rotary tab maps A onto the vertical axis (degrees, or true\\n\",\n",
 " \"  // surface mm when a stock diameter is given), turning the file into a\\n\",\n",
 " \"  // clickable graphic — click a move, get its line number, start from it.\\n\",\n",
 " \"  var viewMode = 'xy';\\n\",\n",
 " \"  var rotaryParsedCache = null;\\n\",\n",
 " \"  var rotaryK = 1; // view-units per degree A\\n\",\n",
 " \"\\n\",\n",
 " \"  function rotaryScale() {\\n\",\n",
 " \"    var dia = parseFloat(document.getElementById('gn-rotary-dia').value);\\n\",\n",
 " \"    if (!(isFinite(dia) && dia > 0)) return 1;\\n\",\n",
 " \"    var diaFile = appToMm(dia) / (fileUnitsScale || 1);\\n\",\n",
 " \"    return Math.PI * diaFile / 360;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function getRotaryParsed() {\\n\",\n",
 " \"    var k = rotaryScale();\\n\",\n",
 " \"    if (rotaryParsedCache && rotaryParsedCache._k === k && rotaryParsedCache._src === parsed) return rotaryParsedCache;\\n\",\n",
 " \"    rotaryK = k;\\n\",\n",
 " \"    var segs = parsed.segments;\\n\",\n",
 " \"    var out = new Array(segs.length);\\n\",\n",
 " \"    var mnX = Infinity, mnY = Infinity, mxX = -Infinity, mxY = -Infinity;\\n\",\n",
 " \"    for (var i = 0; i < segs.length; i++) {\\n\",\n",
 " \"      var s = segs[i];\\n\",\n",
 " \"      var ry0 = (s.a0 || 0) * k, ry1 = (s.a1 || 0) * k;\\n\",\n",
 " \"      out[i] = {\\n\",\n",
 " \"        line: s.line, type: s.type, tool: s.tool,\\n\",\n",
 " \"        x0: s.x0, y0: ry0, x1: s.x1, y1: ry1,\\n\",\n",
 " \"        z0: s.z0, z1: s.z1, s: s.s, points: null, aSrc: s\\n\",\n",
 " \"      };\\n\",\n",
 " \"      if (s.x0 < mnX) mnX = s.x0; if (s.x0 > mxX) mxX = s.x0;\\n\",\n",
 " \"      if (s.x1 < mnX) mnX = s.x1; if (s.x1 > mxX) mxX = s.x1;\\n\",\n",
 " \"      if (ry0 < mnY) mnY = ry0; if (ry0 > mxY) mxY = ry0;\\n\",\n",
 " \"      if (ry1 < mnY) mnY = ry1; if (ry1 > mxY) mxY = ry1;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (!isFinite(mnX)) { mnX = mnY = 0; mxX = mxY = 1; }\\n\",\n",
 " \"    rotaryParsedCache = {\\n\",\n",
 " \"      segments: out, bounds: { minX: mnX, minY: mnY, maxX: mxX, maxY: mxY },\\n\",\n",
 " \"      tools: parsed.tools, units: parsed.units, totalLines: parsed.totalLines,\\n\",\n",
 " \"      maxS: parsed.maxS, zLevels: parsed.zLevels,\\n\",\n",
 " \"      hasRotary: true, _k: k, _src: parsed\\n\",\n",
 " \"    };\\n\",\n",
 " \"    return rotaryParsedCache;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  var zFilterMax = null; // null = off; otherwise hide segments entirely above this Z\\n\",\n",
 " \"\\n\",\n",
 " \"  // Everything the contour consumes flows through here: the Z filter AND\\n\",\n",
 " \"  // the legend layer toggles (rapid / feed / per-tool). If it isn't drawn,\\n\",\n",
 " \"  // it doesn't shape the outline.\\n\",\n",
 " \"  function contourSourceSegments() {\\n\",\n",
 " \"    var base = zFiltered(parsed);\\n\",\n",
 " \"    if (!base || !base.segments) return { segments: [], bounds: parsed ? parsed.bounds : null };\\n\",\n",
 " \"    var multiTool = parsed.tools && parsed.tools.length > 0;\\n\",\n",
 " \"    var segs = base.segments.filter(function (s) {\\n\",\n",
 " \"      if (s.type === 'G0') return layerVis.rapid !== false; // checkbox decides inclusion later\\n\",\n",
 " \"      if (multiTool) {\\n\",\n",
 " \"        var key = 'tool:' + (s.tool === null || s.tool === undefined ? '_' : s.tool);\\n\",\n",
 " \"        return layerVis[key] !== false;\\n\",\n",
 " \"      }\\n\",\n",
 " \"      return layerVis.feed !== false;\\n\",\n",
 " \"    });\\n\",\n",
 " \"    // bounds of what remains, so the sampling step matches the visible\\n\",\n",
 " \"    // geometry instead of the whole file\\n\",\n",
 " \"    var b = null;\\n\",\n",
 " \"    if (segs.length) {\\n\",\n",
 " \"      b = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };\\n\",\n",
 " \"      segs.forEach(function (s) {\\n\",\n",
 " \"        b.minX = Math.min(b.minX, s.x0, s.x1); b.maxX = Math.max(b.maxX, s.x0, s.x1);\\n\",\n",
 " \"        b.minY = Math.min(b.minY, s.y0, s.y1); b.maxY = Math.max(b.maxY, s.y0, s.y1);\\n\",\n",
 " \"      });\\n\",\n",
 " \"    }\\n\",\n",
 " \"    return { segments: segs, bounds: b || parsed.bounds };\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // Shared invalidation for anything that changes which segments are\\n\",\n",
 " \"  // visible: drop the stale outline immediately, then (debounced) either\\n\",\n",
 " \"  // recompute automatically (small visible set) or re-offer the button.\\n\",\n",
 " \"  var _contourRefilterTimer = null;\\n\",\n",
 " \"  function contourRefilter() {\\n\",\n",
 " \"    if (hull || contourJob) {\\n\",\n",
 " \"      cancelContourJob(true);\\n\",\n",
 " \"      hull = null;\\n\",\n",
 " \"      renderMain();\\n\",\n",
 " \"    }\\n\",\n",
 " \"    if (_contourRefilterTimer) clearTimeout(_contourRefilterTimer);\\n\",\n",
 " \"    if (viewMode === 'rotary') return;\\n\",\n",
 " \"    _contourRefilterTimer = setTimeout(function () {\\n\",\n",
 " \"      _contourRefilterTimer = null;\\n\",\n",
 " \"      var src = contourSourceSegments();\\n\",\n",
 " \"      if (src.segments.length && src.segments.length <= AUTO_CONTOUR_MAX_SEGMENTS) {\\n\",\n",
 " \"        contourDeferred = false;\\n\",\n",
 " \"        startContourJob();\\n\",\n",
 " \"      } else {\\n\",\n",
 " \"        contourDeferred = true;\\n\",\n",
 " \"        setContourUI('pending');\\n\",\n",
 " \"      }\\n\",\n",
 " \"    }, 450);\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  var _zfCache = { src: null, z: undefined, out: null };\\n\",\n",
 " \"  function zFiltered(vp) {\\n\",\n",
 " \"    if (zFilterMax === null || !vp || !vp.segments) return vp;\\n\",\n",
 " \"    // memoized: keeps object identity stable across renders so the\\n\",\n",
 " \"    // viewer's per-file bbox cache survives pan/zoom between slider moves\\n\",\n",
 " \"    if (_zfCache.src === vp && _zfCache.z === zFilterMax) return _zfCache.out;\\n\",\n",
 " \"    var out = { };\\n\",\n",
 " \"    for (var k in vp) if (Object.prototype.hasOwnProperty.call(vp, k)) out[k] = vp[k];\\n\",\n",
 " \"    out.segments = vp.segments.filter(function (s) {\\n\",\n",
 " \"      return Math.min(s.z0, s.z1) <= zFilterMax;\\n\",\n",
 " \"    });\\n\",\n",
 " \"    _zfCache.src = vp; _zfCache.z = zFilterMax; _zfCache.out = out;\\n\",\n",
 " \"    return out;\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function viewParsed() {\\n\",\n",
 " \"    var vp = (viewMode === 'rotary' && parsed && parsed.hasRotary) ? getRotaryParsed() : parsed;\\n\",\n",
 " \"    return zFiltered(vp);\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function refreshZFilterLabel() {\\n\",\n",
 " \"    var val = document.getElementById('gn-zfilter-val');\\n\",\n",
 " \"    if (val && zFilterMax !== null && zFilterMax !== undefined) {\\n\",\n",
 " \"      val.textContent = fileToApp(zFilterMax).toFixed(appImperial ? 3 : 2) + ' ' + uLen();\\n\",\n",
 " \"    }\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function initZFilter() {\\n\",\n",
 " \"    var wrap = document.getElementById('gn-zfilter-wrap');\\n\",\n",
 " \"    var slider = document.getElementById('gn-zfilter');\\n\",\n",
 " \"    var val = document.getElementById('gn-zfilter-val');\\n\",\n",
 " \"    if (!wrap || !slider || !parsed || !parsed.segments || !parsed.segments.length) return;\\n\",\n",
 " \"    var zmin = Infinity, zmax = -Infinity;\\n\",\n",
 " \"    parsed.segments.forEach(function (s) {\\n\",\n",
 " \"      if (s.z0 < zmin) zmin = s.z0; if (s.z1 < zmin) zmin = s.z1;\\n\",\n",
 " \"      if (s.z0 > zmax) zmax = s.z0; if (s.z1 > zmax) zmax = s.z1;\\n\",\n",
 " \"    });\\n\",\n",
 " \"    if (!isFinite(zmin) || !isFinite(zmax) || zmax - zmin < 0.001) return;\\n\",\n",
 " \"    var STEPS = 200;\\n\",\n",
 " \"    slider.min = '0'; slider.max = String(STEPS); slider.value = String(STEPS);\\n\",\n",
 " \"    wrap.style.display = 'inline-flex';\\n\",\n",
 " \"    var toZ = function (v) { return zmin + (zmax - zmin) * (v / STEPS); };\\n\",\n",
 " \"    slider.addEventListener('input', function () {\\n\",\n",
 " \"      var v = parseInt(slider.value, 10);\\n\",\n",
 " \"      if (v >= STEPS) { zFilterMax = null; val.textContent = 'off'; }\\n\",\n",
 " \"      else { zFilterMax = toZ(v); val.textContent = fileToApp(zFilterMax).toFixed(appImperial ? 3 : 2) + ' ' + uLen(); }\\n\",\n",
 " \"      renderMain();\\n\",\n",
 " \"      contourRefilter();\\n\",\n",
 " \"    });\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  function setViewMode(mode) {\\n\",\n",
 " \"    if (mode === viewMode) return;\\n\",\n",
 " \"    viewMode = mode;\\n\",\n",
 " \"    // Trace/outline machinery is XY-only: hide the whole box and its\\n\",\n",
 " \"    // legend entry in rotary view rather than showing disabled controls.\\n\",\n",
 " \"    document.getElementById('gn-contour-box').style.display = mode === 'rotary' ? 'none' : '';\\n\",\n",
 " \"    var traceBtn = document.getElementById('gn-trace-contour-btn');\\n\",\n",
 " \"    if (traceBtn) traceBtn.style.display = mode === 'rotary' ? 'none' : '';\\n\",\n",
 " \"    var contourLegend = document.querySelector('#gn-legend .gn-legend-item[data-layer=\\\"contour\\\"]');\\n\",\n",
 " \"    if (contourLegend) contourLegend.style.display = mode === 'rotary' ? 'none' : '';\\n\",\n",
 " \"    // re-select the same line in the other view's segment array\\n\",\n",
 " \"    var line = selectedSegment ? selectedSegment.line : null;\\n\",\n",
 " \"    var vp = viewParsed();\\n\",\n",
 " \"    if (line !== null && vp) {\\n\",\n",
 " \"      var match = null;\\n\",\n",
 " \"      for (var i = 0; i < vp.segments.length; i++) { if (vp.segments[i].line === line) { match = vp.segments[i]; break; } }\\n\",\n",
 " \"      selectedSegment = match;\\n\",\n",
 " \"    }\\n\",\n",
 " \"    targetOverride = null;\\n\",\n",
 " \"    renderMain();\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  document.getElementById('gn-rotary-dia').addEventListener('change', function () {\\n\",\n",
 " \"    rotaryParsedCache = null;\\n\",\n",
 " \"    if (viewMode === 'rotary') renderMain();\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  var tightnessDebounce = null;\\n\",\n",
 " \"  document.getElementById('gn-tightness').addEventListener('input', function () {\\n\",\n",
 " \"    if (tightnessDebounce) clearTimeout(tightnessDebounce);\\n\",\n",
 " \"    tightnessDebounce = setTimeout(function () {\\n\",\n",
 " \"      hull = null;\\n\",\n",
 " \"      startContourJob();\\n\",\n",
 " \"    }, 250);\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  // Run the spindle around the traced contour — like the built-in \\\"Trace\\n\",\n",
 " \"  // Outline\\\", but following the true silhouette instead of a bounding box.\\n\",\n",
 " \"  document.getElementById('gn-trace-contour-btn').addEventListener('click', function () {\\n\",\n",
 " \"    var errEl = document.getElementById('gn-trace-error');\\n\",\n",
 " \"    errEl.textContent = '';\\n\",\n",
 " \"    if (!hull && parsed) { ensureContour(traceContourClicked); return; } // deferred on large files\\n\",\n",
 " \"    traceContourClicked();\\n\",\n",
 " \"  });\\n\",\n",
 " \"\\n\",\n",
 " \"  function traceContourClicked() {\\n\",\n",
 " \"    var errEl = document.getElementById('gn-trace-error');\\n\",\n",
 " \"    if (!hull || hull.length < 3) { errEl.textContent = 'No contour computed yet.'; return; }\\n\",\n",
 " \"\\n\",\n",
 " \"    var raiseZ = document.getElementById('gn-raisez').checked;\\n\",\n",
 " \"    var safeZ = Number(safeZValue());\\n\",\n",
 " \"\\n\",\n",
 " \"    var perimeter = 0;\\n\",\n",
 " \"    for (var i = 0; i < hull.length; i++) {\\n\",\n",
 " \"      var a = hull[i], b = hull[(i + 1) % hull.length];\\n\",\n",
 " \"      perimeter += Math.hypot(b.x - a.x, b.y - a.y);\\n\",\n",
 " \"    }\\n\",\n",
 " \"    var unitLabel = uLen();\\n\",\n",
 " \"    perimeter = fileToApp(perimeter);\\n\",\n",
 " \"\\n\",\n",
 " \"    var body = '<b>' + hull.length + ' vertices<\\/b>, perimeter ~<b>' + perimeter.toFixed(1) + ' ' + unitLabel + '<\\/b>.<br>' +\\n\",\n",
 " \"      (raiseZ\\n\",\n",
 " \"        ? 'Z will be raised to safe height (G53 Z' + mc(safeZ) + ' ' + unitLabel + ') first, then '\\n\",\n",
 " \"        : '<b>Z will NOT be raised first<\\/b> \\\\u2014 ') +\\n\",\n",
 " \"      'the spindle rapids around every vertex and returns to the first. Feed hold / Stop halts the trace at any time.';\\n\",\n",
 " \"\\n\",\n",
 " \"    confirmMotion('Trace Contour Outline', body, 'Trace').then(function (ok) {\\n\",\n",
 " \"      if (!ok) return;\\n\",\n",
 " \"      var cmds = [];\\n\",\n",
 " \"      if (raiseZ) cmds.push(safeZCmd(safeZ));\\n\",\n",
 " \"      var prefix = motionPrefix();\\n\",\n",
 " \"      hull.forEach(function (p, idx) {\\n\",\n",
 " \"        cmds.push((idx === 0 ? prefix : '') + 'G0 X' + fc(p.x) + ' Y' + fc(p.y));\\n\",\n",
 " \"      });\\n\",\n",
 " \"      cmds.push('G0 X' + fc(hull[0].x) + ' Y' + fc(hull[0].y));\\n\",\n",
 " \"      return sendCommand(cmds.join('\\\\n'), 'Trace contour outline (' + hull.length + ' vertices, ~' + perimeter.toFixed(0) + ' ' + unitLabel + ')')\\n\",\n",
 " \"        .then(function () {\\n\",\n",
 " \"          setStatus(loadStatus + ' Tracing contour: ' + hull.length + ' vertices, ~' + perimeter.toFixed(1) + ' ' + unitLabel + ' perimeter.');\\n\",\n",
 " \"        });\\n\",\n",
 " \"    }).catch(function (err) { errEl.textContent = err.message || String(err); });\\n\",\n",
 " \"  }\\n\",\n",
 " \"\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  // Boot\\n\",\n",
 " \"  // ============================================================\\n\",\n",
 " \"  // follow the app's units even when no file is loaded yet\\n\",\n",
 " \"  getSettings().then(function (s) {\\n\",\n",
 " \"    if (s && !appSettings) appSettings = s;\\n\",\n",
 " \"    applyUnits(!!(s && s.unitsPreference === 'imperial'));\\n\",\n",
 " \"  }).catch(function () { applyUnits(false); });\\n\",\n",
 " \"  loadGcodeAndSettings();\\n\",\n",
 " \"})();\\n\"\n",
 "].join(\"\");\n",
 "    var gnBooted = false;\n",
 "    function gnActivate(host) {\n",
 "      try {\n",
 "        if (!gnBooted) {\n",
 "          gnBooted = true;\n",
 "          host.innerHTML = NAV_MARKUP;\n",
 "          var sc = document.createElement('script');\n",
 "          sc.textContent = NAV_SCRIPT;\n",
 "          (document.body || host).appendChild(sc);\n",
 "        }\n",
 "        // canvas measures itself against a visible container; the panel\n",
 "        // also re-reads ncSender's settings (units) each time it is shown\n",
 "        if (typeof window.dispatchEvent === 'function' && typeof Event === 'function') {\n",
 "          setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 30);\n",
 "          try { window.dispatchEvent(new Event('gcode-explorer-show')); } catch (e) {}\n",
 "        }\n",
 "      } catch (e) {\n",
 "        try { if (typeof console !== 'undefined' && console.log) console.log('[gcode-explorer] navigator activation failed:', e && e.message); } catch (e2) {}\n",
 "      }\n",
 "    }\n",
 "\n",
 "\n",
 "    // our Close presses ncSender's own (hidden) close button, so the usual\n",
 "    // close path runs and this instance is kept for the next open\n",
 "    window.grefClose = function () {\n",
 "      var bd = dialogOf();\n",
 "      var x = bd && bd.querySelector ? bd.querySelector('.close-button') : null;\n",
 "      if (x) { x.click(); return; }\n",
 "      rescue();\n",
 "      try { window.postMessage({ type: 'close-plugin-dialog' }, '*'); } catch (e) {}\n",
 "    };\n",
 "    function brandSync() {\n",
 "      var v = document.getElementById('gref-version');\n",
 "      if (v && !v.textContent) v.textContent = 'v' + String(BUILD_ID).split('-')[0];\n",
 "      var l = document.getElementById('gref-logo');\n",
 "      if (l && !l.getAttribute('src')) l.setAttribute('src', apiBase() + '/api/plugins/com.cncdocs.gcode-reference/icon');\n",
 "    }\n",
 "\n",
 "    function applyTabWidth() {\n",
 "      // Per-tab width: Explain stretches to 1800px since G-code lines use\n",
 "      // every pixel. NC Manual caps at 1260px - the manual is Material for\n",
 "      // MkDocs, whose content grid maxes out at 61rem (~976px) and whose\n",
 "      // sidebars+TOC layout completes at the 1220px breakpoint, so anything\n",
 "      // wider is centered dead margin. Reference gets 1400px for its\n",
 "      // category column plus long descriptions; Settings 1100px.\n",
 "      // In ncSender's dialog the whole plugin fills the screen on every tab,\n",
 "      // so switching tabs never changes the window's size. The per-tab caps\n",
 "      // below only apply in Settings > Plugins, where it sits in a page.\n",
 "      try {\n",
 "        var root = document.getElementById('gref-root');\n",
 "        if (!root) return;\n",
 "        var cont = root.closest ? root.closest('.plugin-dialog-container') : null;\n",
 "        if (cont) {\n",
 "          brandSync();\n",
 "          if (cont.classList && !cont.classList.contains('gex-full')) cont.classList.add('gex-full');\n",
 "          root.style.maxWidth = '';\n",
 "          return;\n",
 "        }\n",
 "        if (state.tab === 'explain' || state.tab === 'navigator') {\n",
 "          root.style.maxWidth = '1800px';\n",
 "        } else if (state.tab === 'manual') {\n",
 "          root.style.maxWidth = '1260px';\n",
 "        } else if (state.tab === 'reference') {\n",
 "          // category column + room for long descriptions\n",
 "          root.style.maxWidth = '1400px';\n",
 "        } else {\n",
 "          root.style.maxWidth = '1100px';\n",
 "        }\n",
 "      } catch (e) {}\n",
 "    }\n",
 "\n",
 "    function renderTabs() {\n",
 "      styleTab(document.getElementById('gref-tab-reference'), state.tab === 'reference');\n",
 "      styleTab(document.getElementById('gref-tab-explain'), state.tab === 'explain');\n",
 "      styleTab(document.getElementById('gref-tab-navigator'), state.tab === 'navigator');\n",
 "      styleTab(document.getElementById('gref-tab-manual'), state.tab === 'manual');\n",
 "      styleTab(document.getElementById('gref-tab-settings'), state.tab === 'settings', !!DATA.showSettingsTab);\n",
 "      document.getElementById('gref-panel-search').style.display = state.tab === 'reference' ? '' : 'none';\n",
 "      // its padding would leave an empty strip under the tabs elsewhere\n",
 "      var hd = document.querySelector ? document.querySelector('#gref-root > .gref-head') : null;\n",
 "      if (hd) hd.style.display = state.tab === 'reference' ? '' : 'none';\n",
 "      var kn = document.getElementById('gn-keys-note');\n",
 "      if (kn) kn.style.display = state.tab === 'navigator' ? '' : 'none';\n",
 "    }\n",
 "\n",
 "    function render() {\n",
 "      renderTabs();\n",
 "      guardSync();\n",
 "      applyTabWidth();\n",
 "      var foot = document.getElementById('gref-foot');\n",
 "      if (foot) foot.style.display = (state.tab === 'reference' || state.tab === 'explain') ? '' : 'none';\n",
 "      var body = document.getElementById('gref-body');\n",
 "      var slot = document.getElementById('gref-settings');\n",
 "      var manual = document.getElementById('gref-manual');\n",
 "      var nav = document.getElementById('gn-host');\n",
 "      body.style.display = 'none';\n",
 "      slot.style.display = 'none';\n",
 "      manual.style.display = 'none';\n",
 "      if (nav) nav.style.display = 'none';\n",
 "      if (state.tab === 'settings') {\n",
 "        slot.style.display = 'block';\n",
 "        return;\n",
 "      }\n",
 "      if (state.tab === 'navigator') {\n",
 "        if (nav) {\n",
 "          nav.style.display = 'flex';\n",
 "          gnActivate(nav);\n",
 "        }\n",
 "        return;\n",
 "      }\n",
 "      if (state.tab === 'manual') {\n",
 "        manual.style.display = 'flex';\n",
 "        // lazy-load: only hit the manual site the first time the tab opens\n",
 "        var frame = document.getElementById('gref-manual-frame');\n",
 "        if (frame && !frame.src) frame.src = MANUAL_URL;\n",
 "        return;\n",
 "      }\n",
 "      body.style.display = '';\n",
 "      if (state.tab === 'reference') {\n",
 "        // reference: category column + results list, each scrolling on\n",
 "        // its own (see .gref-refmode)\n",
 "        body.classList.add('gref-refmode');\n",
 "        body.style.overflowY = '';\n",
 "        body.style.overflowX = '';\n",
 "        renderReference();\n",
 "      } else {\n",
 "        body.classList.remove('gref-refmode');\n",
 "        // explain: the body is a fixed flex frame; the file list and the\n",
 "        // explanation pane each scroll independently inside it, and\n",
 "        // horizontal overflow is clipped so no content can ever push\n",
 "        // the dialog wider than its frame\n",
 "        body.style.display = 'flex';\n",
 "        body.style.overflowY = 'hidden';\n",
 "        body.style.overflowX = 'hidden';\n",
 "        renderExplain();\n",
 "      }\n",
 "    }\n",
 "\n",
 "    /* ---------------- global handlers (dialog scope) ---------------- */\n",
 "    window.grefSwitchTab = function (tab) {\n",
 "      if (tab === state.tab) { render(); return; }\n",
 "      state.tab = tab;\n",
 "      render();\n",
 "      restoreScroll(tab);\n",
 "    };\n",
 "    window.grefSetCategory = function (cat) {\n",
 "      state.category = cat;\n",
 "      renderReference();\n",
 "      var list = document.getElementById('gref-reflist');\n",
 "      if (list) list.scrollTop = 0;\n",
 "      if (tabScroll.reference) delete tabScroll.reference['gref-reflist'];\n",
 "    };\n",
 "    window.grefToggle = function (headEl) {\n",
 "      var card = headEl.parentElement;\n",
 "      var code = card.getAttribute('data-code');\n",
 "      state.open[code] = !state.open[code];\n",
 "      card.classList.toggle('open');\n",
 "    };\n",
 "    function scrollToLine(idx) {\n",
 "      try {\n",
 "        var list = document.getElementById('gref-filelist');\n",
 "        if (list && list.children && list.children[idx] && list.children[idx].scrollIntoView) {\n",
 "          list.children[idx].scrollIntoView({ block: 'center' });\n",
 "        }\n",
 "      } catch (e) {}\n",
 "    }\n",
 "\n",
 "    function selectLine(from, to) {\n",
 "      state.gfocus = -1;\n",
 "      var s = state.gsel;\n",
 "      s.anchor = from; s.from = from; s.to = (to === undefined ? from : to);\n",
 "      ensureRendered(s.from);\n",
 "      applySelectionHighlights();\n",
 "      scrollToLine(s.from);\n",
 "      state.explainText = activeSrc().lines.slice(s.from, s.to + 1).join('\\n');\n",
 "      updateExout();\n",
 "    }\n",
 "\n",
 "    function fsearchCount() {\n",
 "      var f = state.fsearch;\n",
 "      var el = document.getElementById('gref-fsearch-count');\n",
 "      if (!el) return;\n",
 "      el.innerHTML = f.matches.length ? (f.cur + 1) + ' of ' + f.matches.length\n",
 "                   : (f.q ? 'no matches' : '');\n",
 "    }\n",
 "\n",
 "    window.grefFileSearch = function (q) {\n",
 "      var f = state.fsearch;\n",
 "      f.q = q;\n",
 "      f.matches = [];\n",
 "      if (q) {\n",
 "        var needle = q.toLowerCase();\n",
 "        var lines = activeSrc().lines;\n",
 "        for (var i = 0; i < lines.length; i++) {\n",
 "          if (lines[i].toLowerCase().indexOf(needle) !== -1) f.matches.push(i);\n",
 "        }\n",
 "      }\n",
 "      f.cur = f.matches.length ? 0 : -1;\n",
 "      fsearchCount();\n",
 "      if (f.cur >= 0) selectLine(f.matches[f.cur]);\n",
 "    };\n",
 "    window.grefFileFind = function (dir) {\n",
 "      var f = state.fsearch;\n",
 "      if (!f.matches.length) return;\n",
 "      f.cur = (f.cur + dir + f.matches.length) % f.matches.length;\n",
 "      fsearchCount();\n",
 "      selectLine(f.matches[f.cur]);\n",
 "    };\n",
 "    window.grefFileSearchClear = function () {\n",
 "      state.fsearch = { q: '', matches: [], cur: -1 };\n",
 "      var inp = document.getElementById('gref-fsearch');\n",
 "      if (inp) inp.value = '';\n",
 "      fsearchCount();\n",
 "    };\n",
 "\n",
 "    window.grefLineClick = function (ev, i) {\n",
 "      state.gfocus = -1;\n",
 "      var s = state.gsel;\n",
 "      if (ev && ev.shiftKey && s.anchor >= 0) {\n",
 "        s.from = Math.min(s.anchor, i);\n",
 "        s.to = Math.max(s.anchor, i);\n",
 "      } else {\n",
 "        s.anchor = i; s.from = i; s.to = i;\n",
 "      }\n",
 "      applySelectionHighlights();\n",
 "      state.explainText = activeSrc().lines.slice(s.from, s.to + 1).join('\\n');\n",
 "      updateExout();\n",
 "    };\n",
 "    window.grefJump = function (val) {\n",
 "      state.gfocus = -1;\n",
 "      var m = String(val).trim().match(/^(\\d+)(?:\\s*[-\\u2013]\\s*(\\d+))?$/);\n",
 "      var src = activeSrc();\n",
 "      if (!m || !src.ready) return;\n",
 "      var n = src.lines.length;\n",
 "      var a = Math.max(1, Math.min(n, parseInt(m[1], 10))) - 1;\n",
 "      var b = m[2] ? Math.max(1, Math.min(n, parseInt(m[2], 10))) - 1 : a;\n",
 "      var s = state.gsel;\n",
 "      s.anchor = Math.min(a, b); s.from = Math.min(a, b); s.to = Math.max(a, b);\n",
 "      ensureRendered(s.to);\n",
 "      applySelectionHighlights();\n",
 "      scrollToLine(s.from);\n",
 "      state.explainText = src.lines.slice(s.from, s.to + 1).join('\\n');\n",
 "      updateExout();\n",
 "    };\n",
 "    window.grefJumpEnd = function () {\n",
 "      var src = activeSrc();\n",
 "      if (src.ready) window.grefJump(String(src.lines.length));\n",
 "    };\n",
 "    window.grefSetSrc = function (src) {\n",
 "      if (state.src === src) return;\n",
 "      state.src = src;\n",
 "      state.gsel = { anchor: -1, from: -1, to: -1 };\n",
 "      state.gfocus = -1;\n",
 "      state.fsearch = { q: '', matches: [], cur: -1 };\n",
 "      state.explainText = '';\n",
 "      renderExplain();\n",
 "    };\n",
 "    window.grefPasteInput = function (v) {\n",
 "      state.paste.text = v;\n",
 "      state.paste.lines = v ? v.split(/\\r?\\n/) : [];\n",
 "      state.gfocus = -1;\n",
 "      state.fsearch.matches = []; state.fsearch.cur = -1;\n",
 "      var n = state.paste.lines.length;\n",
 "      var lc = document.getElementById('gref-linecount');\n",
 "      if (lc) lc.innerHTML = String(n);\n",
 "      var list = document.getElementById('gref-filelist');\n",
 "      if (list) {\n",
 "        list.innerHTML = n ? '' : '<div class=\"gref-empty\" style=\"padding:16px\">Paste G-code above to browse and explain it.</div>';\n",
 "        state.rendered = 0;\n",
 "        if (n) appendChunk();\n",
 "      }\n",
 "      fsearchCount();\n",
 "      if (n) {\n",
 "        // explain the whole paste right away (output caps at 300 lines)\n",
 "        state.gsel = { anchor: 0, from: 0, to: n - 1 };\n",
 "        applySelectionHighlights();\n",
 "        state.explainText = state.paste.text;\n",
 "        updateExout();\n",
 "      } else {\n",
 "        state.gsel = { anchor: -1, from: -1, to: -1 };\n",
 "        state.explainText = '';\n",
 "        updateExout();\n",
 "      }\n",
 "    };\n",
 "    window.grefSplitStart = function (ev) {\n",
 "      try {\n",
 "        var wrap = document.getElementById('gref-exwrap');\n",
 "        var left = document.getElementById('gref-leftpane');\n",
 "        if (!wrap || !left || typeof wrap.getBoundingClientRect !== 'function' ||\n",
 "            typeof document.addEventListener !== 'function') return;\n",
 "        var rect = wrap.getBoundingClientRect();\n",
 "        // stacked (portrait): the divider moves up and down\n",
 "        var vertical = false;\n",
 "        try { vertical = window.getComputedStyle(wrap).flexDirection === 'column'; } catch (e) {}\n",
 "        var move = function (e) {\n",
 "          if (vertical) {\n",
 "            var pv = ((e.clientY - rect.top) / rect.height) * 100;\n",
 "            pv = Math.max(15, Math.min(80, pv));\n",
 "            state[ED.on ? 'splitPctVEd' : 'splitPctV'] = pv;\n",
 "            left.style.setProperty('--gx-split-v', pv + '%');\n",
 "            return;\n",
 "          }\n",
 "          var pct = ((e.clientX - rect.left) / rect.width) * 100;\n",
 "          pct = Math.max(20, Math.min(78, pct));\n",
 "          state[ED.on ? 'splitPctEd' : 'splitPct'] = pct;\n",
 "          left.style.flex = '0 0 ' + pct + '%';\n",
 "        };\n",
 "        var P = !!window.PointerEvent;\n",
 "        var evMove = P ? 'pointermove' : 'mousemove', evUp = P ? 'pointerup' : 'mouseup';\n",
 "        var up = function () {\n",
 "          document.removeEventListener(evMove, move);\n",
 "          document.removeEventListener(evUp, up);\n",
 "          if (P) document.removeEventListener('pointercancel', up);\n",
 "        };\n",
 "        document.addEventListener(evMove, move);\n",
 "        document.addEventListener(evUp, up);\n",
 "        if (P) document.addEventListener('pointercancel', up);\n",
 "        if (ev && ev.preventDefault) ev.preventDefault();\n",
 "      } catch (e) {}\n",
 "    };\n",
 "    window.grefPasteClear = function () {\n",
 "      var ta = document.getElementById('gref-paste');\n",
 "      if (ta) ta.value = '';\n",
 "      window.grefPasteInput('');\n",
 "    };\n",
 "    window.grefReloadFile = function () {\n",
 "      state.gfile = { status: 'idle', name: '', lines: [] };\n",
 "      state.gsel = { anchor: -1, from: -1, to: -1 };\n",
 "      renderExplain();\n",
 "    };\n",
 "\n",
 "    /* ---------------- settings tab wiring ---------------- */\n",
 "    if (DATA.showSettingsTab) (function initSettings() {\n",
 "      var chk = document.getElementById('gcfg-terminal-lookup');\n",
 "      var statusEl = document.getElementById('gcfg-status');\n",
 "      if (!chk || typeof chk.addEventListener !== 'function') return;\n",
 "\n",
 "      var SETTINGS_URL = apiBase() + '/api/plugins/com.cncdocs.gcode-reference/settings';\n",
 "\n",
 "      function applySettings(s) {\n",
 "        s = s || {};\n",
 "        chk.checked = s.terminalLookup !== false && s.terminalLookup !== 'false';\n",
 "      }\n",
 "\n",
 "      if (typeof fetch !== 'undefined') {\n",
 "        try {\n",
 "          fetch(SETTINGS_URL)\n",
 "            .then(function (r) { return r && r.ok ? r.json() : {}; })\n",
 "            .then(applySettings)\n",
 "            .catch(function () { applySettings({}); });\n",
 "        } catch (e) { applySettings({}); }\n",
 "      } else {\n",
 "        applySettings({});\n",
 "      }\n",
 "\n",
 "      var saveTimer = null;\n",
 "      function save() {\n",
 "        if (typeof fetch === 'undefined') return;\n",
 "        // ncSender stores the settings whole: keep the editor's snippets\n",
 "        pluginSettingsSave({ terminalLookup: chk.checked }).then(function (r) {\n",
 "          statusEl.textContent = r && r.ok ? 'Saved' : 'Save failed';\n",
 "          if (saveTimer) clearTimeout(saveTimer);\n",
 "          saveTimer = setTimeout(function () { statusEl.textContent = ''; }, 2000);\n",
 "        }).catch(function () {\n",
 "          statusEl.textContent = 'Save failed';\n",
 "        });\n",
 "      }\n",
 "\n",
 "      chk.addEventListener('change', save);\n",
 "    })();\n",
 "\n",
 "    /* ---------------- keyboard shortcut ----------------\n",
 "       ncSender (2.0.210+) lets each plugin Tools-menu entry be bound to a\n",
 "       key in Settings -> Controls; the binding lives in ncSender's own\n",
 "       settings (keyboardBindings, keyed by action id), and saving it\n",
 "       there reaches every open ncSender window. This card reads and\n",
 "       writes that same entry, so the shortcut can be found from here. */\n",
 "    var shortcutCapturing = false;\n",
 "    if (DATA.showSettingsTab) (function initShortcut() {\n",
 "      var ACTION = 'Plugin:com.cncdocs.gcode-reference:open-explorer';\n",
 "      var BY_LABEL = 'Plugin:com.cncdocs.gcode-reference:G-code Explorer'; // older hosts key on the label\n",
 "      // ncSender's built-in keys, so a clash with them is caught too\n",
 "      var BUILT_IN = { JogYPlus: 'ArrowUp', JogYMinus: 'ArrowDown', JogXMinus: 'ArrowLeft', JogXPlus: 'ArrowRight',\n",
 "                       JogZPlus: 'PageUp', JogZMinus: 'PageDown', JobStart: 'Shift+~', JobPause: 'Shift+!',\n",
 "                       JobStop: 'Shift+@', CycleSteps: 'Shift+Z', 'SetStep0.1': 'Shift+X', SetStep1: 'Shift+C', SetStep10: 'Shift+V' };\n",
 "      var keyEl = document.getElementById('gcfg-shortcut');\n",
 "      var setBtn = document.getElementById('gcfg-shortcut-set');\n",
 "      var clearBtn = document.getElementById('gcfg-shortcut-clear');\n",
 "      var statusEl = document.getElementById('gcfg-shortcut-status');\n",
 "      if (!keyEl || !setBtn || typeof fetch === 'undefined') return;\n",
 "      var bindings = {};\n",
 "\n",
 "      function current() { return bindings[ACTION] || bindings[BY_LABEL] || null; }\n",
 "      function show() {\n",
 "        keyEl.classList.toggle('capturing', shortcutCapturing);\n",
 "        keyEl.value = shortcutCapturing ? 'Press a key combination\\u2026' : (current() || 'Not set');\n",
 "        setBtn.textContent = shortcutCapturing ? 'Cancel' : 'Change\\u2026';\n",
 "        clearBtn.disabled = shortcutCapturing || !current();\n",
 "      }\n",
 "      function status(html) { statusEl.innerHTML = html || ''; }\n",
 "      function nice(actionId) {\n",
 "        if (/^Plugin:/.test(actionId)) return actionId.split(':').slice(2).join(':') + ' (plugin)';\n",
 "        return actionId.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/Plus$/, '+').replace(/Minus$/, '\\u2212');\n",
 "      }\n",
 "      function load() {\n",
 "        return fetch(apiBase() + '/api/settings')\n",
 "          .then(function (r) { return r && r.ok ? r.json() : {}; })\n",
 "          .then(function (s) {\n",
 "            bindings = {};\n",
 "            Object.keys(BUILT_IN).forEach(function (k) { bindings[k] = BUILT_IN[k]; });\n",
 "            var saved = (s && s.keyboardBindings) || {};\n",
 "            Object.keys(saved).forEach(function (k) { bindings[k] = saved[k]; });\n",
 "            show();\n",
 "          })\n",
 "          .catch(function () { show(); });\n",
 "      }\n",
 "      // ncSender's own key naming (modifiers Ctrl, Meta, Alt, Shift, then\n",
 "      // the key as the browser names it), so the saved combo matches what\n",
 "      // ncSender sees when the keys are pressed\n",
 "      var MOD = { control: 1, ctrl: 1, meta: 1, alt: 1, shift: 1, os: 1 };\n",
 "      var SPECIAL = { ' ': 'Space', arrowup: 'ArrowUp', arrowdown: 'ArrowDown', arrowleft: 'ArrowLeft', arrowright: 'ArrowRight',\n",
 "                      pageup: 'PageUp', pagedown: 'PageDown', escape: 'Escape', enter: 'Enter', tab: 'Tab',\n",
 "                      backspace: 'Backspace', 'delete': 'Delete', home: 'Home', end: 'End' };\n",
 "      function comboOf(e) {\n",
 "        var parts = [];\n",
 "        if (e.ctrlKey) parts.push('Ctrl');\n",
 "        if (e.metaKey) parts.push('Meta');\n",
 "        if (e.altKey) parts.push('Alt');\n",
 "        if (e.shiftKey) parts.push('Shift');\n",
 "        var k = e.key || '', lower = k.toLowerCase();\n",
 "        if (!k || MOD[lower]) return { partial: parts.join('+') };\n",
 "        k = SPECIAL[lower] || (lower.length === 1 ? k.toUpperCase() : k.replace(/^[a-z]/, function (c) { return c.toUpperCase(); }));\n",
 "        parts.push(k);\n",
 "        return { combo: parts.join('+') };\n",
 "      }\n",
 "      function save(changes, done) {\n",
 "        fetch(apiBase() + '/api/settings', {\n",
 "          method: 'PATCH',\n",
 "          headers: { 'Content-Type': 'application/json' },\n",
 "          body: JSON.stringify({ keyboardBindings: changes })\n",
 "        }).then(function (r) {\n",
 "          if (!r || !r.ok) throw new Error('save failed');\n",
 "          Object.keys(changes).forEach(function (k) { bindings[k] = changes[k]; });\n",
 "          show();\n",
 "          status(done);\n",
 "        }).catch(function () { status('Couldn\\u2019t save the shortcut.'); });\n",
 "      }\n",
 "      function assign(combo) {\n",
 "        var changes = {};\n",
 "        changes[ACTION] = combo;\n",
 "        if (bindings[BY_LABEL]) changes[BY_LABEL] = null;\n",
 "        Object.keys(bindings).forEach(function (k) {\n",
 "          if (k !== ACTION && k !== BY_LABEL && bindings[k] === combo) changes[k] = null; // the key moves here\n",
 "        });\n",
 "        save(changes, 'Saved: press <b>' + esc(combo) + '</b> anywhere in ncSender to open G-code Explorer.');\n",
 "      }\n",
 "      function finish(combo) {\n",
 "        shortcutCapturing = false;\n",
 "        show();\n",
 "        var owner = null;\n",
 "        Object.keys(bindings).forEach(function (k) {\n",
 "          if (k !== ACTION && k !== BY_LABEL && bindings[k] === combo) owner = k;\n",
 "        });\n",
 "        if (combo === current()) { status(''); return; }\n",
 "        if (!owner) { assign(combo); return; }\n",
 "        status('<b>' + esc(combo) + '</b> is already used by <b>' + esc(nice(owner)) + '</b>. ' +\n",
 "               '<button type=\"button\" class=\"gcfg-btn primary\" id=\"gcfg-shortcut-take\">Use it for G-code Explorer</button> ' +\n",
 "               '<button type=\"button\" class=\"gcfg-btn\" id=\"gcfg-shortcut-keep\">Keep it there</button>');\n",
 "        document.getElementById('gcfg-shortcut-take').onclick = function () { assign(combo); };\n",
 "        document.getElementById('gcfg-shortcut-keep').onclick = function () { status(''); };\n",
 "      }\n",
 "      setBtn.addEventListener('click', function () {\n",
 "        shortcutCapturing = !shortcutCapturing;\n",
 "        status(shortcutCapturing ? 'Press the keys you want, or Esc to cancel.' : '');\n",
 "        show();\n",
 "        if (shortcutCapturing) keyEl.focus();\n",
 "      });\n",
 "      clearBtn.addEventListener('click', function () {\n",
 "        var changes = {};\n",
 "        changes[ACTION] = null;\n",
 "        if (bindings[BY_LABEL]) changes[BY_LABEL] = null;\n",
 "        save(changes, 'Shortcut removed.');\n",
 "      });\n",
 "      // keys go to this field while capturing; ncSender ignores keys typed\n",
 "      // into fields, so nothing else reacts to them\n",
 "      keyEl.addEventListener('keydown', function (e) {\n",
 "        if (!shortcutCapturing) return;\n",
 "        e.preventDefault();\n",
 "        e.stopPropagation();\n",
 "        if (e.key === 'Escape' && !e.ctrlKey && !e.altKey && !e.metaKey && !e.shiftKey) {\n",
 "          shortcutCapturing = false; status(''); show(); return;\n",
 "        }\n",
 "        var c = comboOf(e);\n",
 "        if (c.combo) finish(c.combo);\n",
 "        else keyEl.value = (c.partial ? c.partial + '+' : '') + '\\u2026';\n",
 "      });\n",
 "      keyEl.addEventListener('blur', function () {\n",
 "        if (shortcutCapturing) setTimeout(function () {\n",
 "          if (shortcutCapturing && document.activeElement !== keyEl) { shortcutCapturing = false; status(''); show(); }\n",
 "        }, 150);\n",
 "      });\n",
 "      load();\n",
 "      // a change made in Settings -> Controls (or another window)\n",
 "      window.addEventListener('settings-changed', function (e) {\n",
 "        var d = e && e.detail;\n",
 "        if (d && d.keyboardBindings) load();\n",
 "      });\n",
 "      window.addEventListener('gcode-explorer-resume', function () { if (!shortcutCapturing) load(); });\n",
 "    })();\n",
 "\n",
 "    /* ---------------- boot ---------------- */\n",
 "    render();\n",
 "    var searchEl = document.getElementById('gref-search');\n",
 "    var clearEl = document.getElementById('gref-search-clear');\n",
 "    function syncClear() { if (clearEl) clearEl.style.display = searchEl.value ? '' : 'none'; }\n",
 "    searchEl.value = state.query;\n",
 "    syncClear();\n",
 "    searchEl.addEventListener('input', function () {\n",
 "      state.query = searchEl.value;\n",
 "      state.open = {}; // collapse on new search\n",
 "      syncClear();\n",
 "      renderReference();\n",
 "    });\n",
 "    // one click back to the full, unfiltered list\n",
 "    if (clearEl) clearEl.addEventListener('click', function () {\n",
 "      searchEl.value = '';\n",
 "      state.query = '';\n",
 "      state.open = {};\n",
 "      delete tabScroll.reference;\n",
 "      syncClear();\n",
 "      renderReference();\n",
 "      var list = document.getElementById('gref-reflist');\n",
 "      if (list) list.scrollTop = 0;\n",
 "      searchEl.focus();\n",
 "    });\n",
 "    if (state.tab === 'reference') searchEl.focus();\n",
 "\n",
 "    /* ---------------- scroll memory ----------------\n",
 "       The Reference and G-code tabs share #gref-body and are redrawn on\n",
 "       every switch, so their scroll positions are remembered per tab and\n",
 "       put back after the redraw (and after a reopen). The other tabs are\n",
 "       only hidden, which keeps their scroll anyway. */\n",
 "    var ROOT = FRESH_ROOT || document.getElementById('gref-root');\n",
 "    var SCROLL_IDS = { reference: ['gref-reflist', 'gref-catnav'], explain: ['gref-filelist', 'gref-exout', 'gref-paste'] };\n",
 "    var tabScroll = {};\n",
 "    var scrollQuietUntil = 0;\n",
 "    ROOT.addEventListener('scroll', function (e) {\n",
 "      if (Date.now() < scrollQuietUntil) return;\n",
 "      var t = e.target, ids = SCROLL_IDS[state.tab];\n",
 "      if (!t || !t.id || !ids || ids.indexOf(t.id) < 0) return;\n",
 "      (tabScroll[state.tab] = tabScroll[state.tab] || {})[t.id] = t.scrollTop;\n",
 "    }, true);\n",
 "    function restoreScroll(tab) {\n",
 "      var m = tabScroll[tab];\n",
 "      if (!m) return;\n",
 "      scrollQuietUntil = Date.now() + 300;\n",
 "      Object.keys(m).forEach(function (id) {\n",
 "        var el = document.getElementById(id);\n",
 "        if (!el) return;\n",
 "        if (id === 'gref-filelist') {\n",
 "          // the file list renders in chunks: render far enough first\n",
 "          var src = activeSrc(), guard = 0;\n",
 "          while (el.scrollHeight - el.clientHeight < m[id] && state.rendered < src.lines.length && guard++ < 100) appendChunk();\n",
 "        }\n",
 "        el.scrollTop = m[id];\n",
 "      });\n",
 "    }\n",
 "\n",
 "    /* ---------------- NC Manual back / forward ----------------\n",
 "       The manual is another site, so its iframe can't be asked where it\n",
 "       is. Its pages do share the browser's history with ncSender, though,\n",
 "       so Back/Forward step through that history, but only across entries\n",
 "       the manual itself added while open here. The count is kept on the\n",
 "       low side (an unexplained page load is assumed to be a step back),\n",
 "       so Back can never step past the manual into ncSender's own\n",
 "       history. */\n",
 "    var MAN = { base: -1, cur: -1, max: -1, len: 0, pending: 0, timer: null, reset: true }; // pending: our steps still loading\n",
 "    var manFrame = document.getElementById('gref-manual-frame');\n",
 "    function manButtons() {\n",
 "      var b = document.getElementById('gref-man-back'), f = document.getElementById('gref-man-fwd');\n",
 "      if (b) b.disabled = !(MAN.cur > MAN.base);\n",
 "      if (f) f.disabled = !(MAN.cur < MAN.max);\n",
 "    }\n",
 "    function manSync() {\n",
 "      var len = history.length;\n",
 "      if (len !== MAN.len) {\n",
 "        if (len > MAN.len && !MAN.pending && MAN.base >= 0) { MAN.cur = MAN.max = len - 1; } // new page or #anchor at the end\n",
 "        MAN.len = len;\n",
 "        if (MAN.max > len - 1) MAN.max = len - 1;\n",
 "        if (MAN.cur > len - 1) MAN.cur = len - 1;\n",
 "      }\n",
 "      manButtons();\n",
 "    }\n",
 "    if (manFrame) {\n",
 "      manFrame.addEventListener('load', function () {\n",
 "        if (!manFrame.getAttribute('src')) return; // the initial about:blank\n",
 "        var len = history.length;\n",
 "        if (MAN.reset || MAN.base < 0) {\n",
 "          MAN.base = MAN.cur = MAN.max = len - 1;\n",
 "          MAN.reset = false;\n",
 "        } else if (MAN.pending > 0) {\n",
 "          MAN.pending--; // one of our own Back/Forward/Home steps arriving\n",
 "        } else if (len > MAN.len) {\n",
 "          MAN.cur = MAN.max = len - 1; // a link, with nothing ahead of it\n",
 "        } else {\n",
 "          // a link after stepping back, or the browser's own Back/Forward:\n",
 "          // assume the step back, which can only undercount\n",
 "          MAN.cur = Math.max(MAN.base, MAN.cur - 1);\n",
 "          MAN.max = MAN.cur;\n",
 "        }\n",
 "        MAN.len = len;\n",
 "        manButtons();\n",
 "      });\n",
 "      setInterval(function () { if (state.tab === 'manual' && isShown()) manSync(); }, 400);\n",
 "    }\n",
 "    // #anchor steps fire no load, so forget pending steps a little after\n",
 "    // the last click\n",
 "    function manPending() {\n",
 "      MAN.pending++;\n",
 "      clearTimeout(MAN.timer);\n",
 "      MAN.timer = setTimeout(function () { MAN.pending = 0; }, 2500);\n",
 "    }\n",
 "    window.grefManualNav = function (dir) {\n",
 "      if (!manFrame) return;\n",
 "      manSync();\n",
 "      if (dir === 0) {\n",
 "        // a fresh page load: counts as a new step forward\n",
 "        manPending();\n",
 "        MAN.cur = MAN.cur + 1; MAN.max = MAN.cur;\n",
 "        manFrame.src = MANUAL_URL;\n",
 "        manButtons();\n",
 "        return;\n",
 "      }\n",
 "      if (dir < 0 && !(MAN.cur > MAN.base)) return;\n",
 "      if (dir > 0 && !(MAN.cur < MAN.max)) return;\n",
 "      manPending();\n",
 "      MAN.cur += dir;\n",
 "      manButtons();\n",
 "      if (dir < 0) history.back(); else history.forward();\n",
 "    };\n",
 "\n",
 "    /* ---------------- ncSender's keyboard jogging ----------------\n",
 "       ncSender jogs the machine with its own keys (arrows, Page Up/Down\n",
 "       by default, set in Settings -> Controls) and listens for them on\n",
 "       the whole window before anything else can, so keys pressed in this\n",
 "       dialog used to move the machine on every tab. Its handler leaves\n",
 "       alone keys typed into an editor, which it spots by a few selectors\n",
 "       (input, textarea, contenteditable, .monaco-editor). Outside the\n",
 "       Explorer tab the root wears that .monaco-editor mark (with the\n",
 "       editor's styles undone, see #gref-root.monaco-editor) and keeps the\n",
 "       focus, so the keys stay here. Keys that cannot move the machine\n",
 "       (Pause, Stop, step size, plugin shortcuts) are handed back to\n",
 "       ncSender. On the Explorer tab its keys work as usual, and a note\n",
 "       there says which keys jog. */\n",
 "    var KEYS = { bindings: null, on: true };\n",
 "    var KEY_DEFAULTS = { JogYPlus: 'ArrowUp', JogYMinus: 'ArrowDown', JogXMinus: 'ArrowLeft', JogXPlus: 'ArrowRight',\n",
 "                         JogZPlus: 'PageUp', JogZMinus: 'PageDown', JobStart: 'Shift+~', JobPause: 'Shift+!',\n",
 "                         JobStop: 'Shift+@', CycleSteps: 'Shift+Z', 'SetStep0.1': 'Shift+X', SetStep1: 'Shift+C', SetStep10: 'Shift+V' };\n",
 "    // what may still reach ncSender from the other tabs: nothing that moves the machine\n",
 "    function keyPassesThrough(actionId) {\n",
 "      return /^(JobPause|JobStop|CycleSteps|SetStep[\\d.]+)$/.test(actionId) || /^Plugin:/.test(actionId);\n",
 "    }\n",
 "    function keysApply(s) {\n",
 "      if (!s) return;\n",
 "      if (s.keyboardBindings || !KEYS.bindings) {\n",
 "        var b = KEYS.bindings || {};\n",
 "        if (!KEYS.bindings) Object.keys(KEY_DEFAULTS).forEach(function (k) { b[k] = KEY_DEFAULTS[k]; });\n",
 "        var saved = s.keyboardBindings || {};\n",
 "        Object.keys(saved).forEach(function (k) { b[k] = saved[k]; });\n",
 "        KEYS.bindings = b;\n",
 "      }\n",
 "      if (s.keyboard || s.features) {\n",
 "        var feat = s.features ? s.features.keyboardShortcuts !== false : (KEYS.feat !== false);\n",
 "        var sc = s.keyboard ? s.keyboard.shortcutsEnabled !== false : (KEYS.sc !== false);\n",
 "        KEYS.feat = feat; KEYS.sc = sc;\n",
 "        KEYS.on = feat && sc;\n",
 "      }\n",
 "      renderKeysNote();\n",
 "    }\n",
 "    function keysLoad() {\n",
 "      if (typeof fetch === 'undefined') return;\n",
 "      fetch(apiBase() + '/api/settings')\n",
 "        .then(function (r) { return r && r.ok ? r.json() : null; })\n",
 "        .then(function (s) { if (s) { KEYS.bindings = null; keysApply(s); } })\n",
 "        .catch(function () {});\n",
 "    }\n",
 "    // ncSender's own naming of a key press (modifiers Ctrl, Meta, Alt, Shift, then the key)\n",
 "    var KEY_SPECIAL = { ' ': 'Space', arrowup: 'ArrowUp', arrowdown: 'ArrowDown', arrowleft: 'ArrowLeft', arrowright: 'ArrowRight',\n",
 "                        pageup: 'PageUp', pagedown: 'PageDown', escape: 'Escape', enter: 'Enter', tab: 'Tab',\n",
 "                        backspace: 'Backspace', 'delete': 'Delete', home: 'Home', end: 'End' };\n",
 "    var KEY_MODS = { control: 1, ctrl: 1, meta: 1, alt: 1, shift: 1 };\n",
 "    function keyCombo(e) {\n",
 "      var k = e.key || '', lower = k.toLowerCase();\n",
 "      if (!k || KEY_MODS[lower]) return null;\n",
 "      var parts = [];\n",
 "      if (e.ctrlKey) parts.push('Ctrl');\n",
 "      if (e.metaKey) parts.push('Meta');\n",
 "      if (e.altKey) parts.push('Alt');\n",
 "      if (e.shiftKey) parts.push('Shift');\n",
 "      parts.push(KEY_SPECIAL[lower] || (lower.length === 1 ? k.toUpperCase() : k.replace(/^[a-z]/, function (c) { return c.toUpperCase(); })));\n",
 "      return parts.join('+');\n",
 "    }\n",
 "    function keyAction(combo) {\n",
 "      var b = KEYS.bindings || KEY_DEFAULTS, found = null;\n",
 "      if (!combo) return null;\n",
 "      Object.keys(b).forEach(function (k) { if (!found && b[k] && String(b[k]).toLowerCase() === combo.toLowerCase()) found = k; });\n",
 "      return found;\n",
 "    }\n",
 "    function keysGuarding() {\n",
 "      return !!ROOT && ROOT.classList && ROOT.classList.contains('monaco-editor');\n",
 "    }\n",
 "    // the editor mark goes on and off with the tab; with it on, the focus\n",
 "    // stays inside the dialog, since a key pressed with nothing focused\n",
 "    // goes to the page itself and ncSender would act on it\n",
 "    function guardSync() {\n",
 "      if (!ROOT || !ROOT.classList) return;\n",
 "      var on = isShown() && state.tab !== 'navigator';\n",
 "      if (ROOT.classList.contains('monaco-editor') !== on) ROOT.classList.toggle('monaco-editor', on);\n",
 "      if (!on) return;\n",
 "      var a = document.activeElement;\n",
 "      if (!a || a === document.body || a === document.documentElement || !a.isConnected) {\n",
 "        try { ROOT.focus({ preventScroll: true }); } catch (e) {}\n",
 "      }\n",
 "    }\n",
 "    if (ROOT && ROOT.setAttribute) {\n",
 "      ROOT.setAttribute('tabindex', '-1');\n",
 "      ROOT.addEventListener('pointerup', function () { setTimeout(guardSync, 0); }, true);\n",
 "      ROOT.addEventListener('keydown', function (e) {\n",
 "        if (!keysGuarding() || e.__gexForwarded) return;\n",
 "        var t = e.target;\n",
 "        if (t && t.closest && t.closest('input, textarea, select, [contenteditable=\"true\"], [contenteditable=\"\"]')) return;\n",
 "        var id = keyAction(keyCombo(e));\n",
 "        if (!id || !keyPassesThrough(id)) return;\n",
 "        // hand it to ncSender from outside the dialog, where it isn't held back\n",
 "        try {\n",
 "          var ev = new KeyboardEvent('keydown', { key: e.key, code: e.code, ctrlKey: e.ctrlKey, metaKey: e.metaKey,\n",
 "                                                  altKey: e.altKey, shiftKey: e.shiftKey, repeat: e.repeat,\n",
 "                                                  bubbles: true, cancelable: true });\n",
 "          ev.__gexForwarded = true;\n",
 "          e.preventDefault();\n",
 "          (document.body || document.documentElement).dispatchEvent(ev);\n",
 "        } catch (err) {}\n",
 "      });\n",
 "      setInterval(function () { if (isShown()) guardSync(); }, 300);\n",
 "    }\n",
 "\n",
 "    // the note on the Explorer tab: which keys jog, and where to change them\n",
 "    var KEY_GLYPH = { ArrowUp: '\\u2191', ArrowDown: '\\u2193', ArrowLeft: '\\u2190', ArrowRight: '\\u2192', PageUp: 'PgUp', PageDown: 'PgDn' };\n",
 "    function keyName(c) { return c ? String(c).split('+').map(function (p) { return KEY_GLYPH[p] || p; }).join('+') : ''; }\n",
 "    function renderKeysNote() {\n",
 "      var el = document.getElementById('gn-keys-note');\n",
 "      if (!el) return;\n",
 "      var b = KEYS.bindings || KEY_DEFAULTS;\n",
 "      var axes = [['X', 'JogXMinus', 'JogXPlus'], ['Y', 'JogYMinus', 'JogYPlus'], ['Z', 'JogZMinus', 'JogZPlus']];\n",
 "      var bits = [];\n",
 "      axes.forEach(function (a) {\n",
 "        var keys = [b[a[1]], b[a[2]]].filter(Boolean).map(keyName);\n",
 "        if (keys.length) bits.push(a[0] + ' ' + keys.join(' '));\n",
 "      });\n",
 "      var link = ' <button type=\"button\" class=\"gn-keys-link\" onclick=\"grefOpenControls()\" ' +\n",
 "                 'title=\"Open ncSender Settings \\u203a Controls to see or change the keys\">Settings \\u203a Controls</button>';\n",
 "      if (!KEYS.on || !bits.length) {\n",
 "        el.className = 'gn-keys-note gn-keys-off';\n",
 "        el.innerHTML = '<span>\\u2328 Keyboard jogging is off<span class=\"gn-keys-long\"> in ncSender</span></span>' + link;\n",
 "        el.title = 'Turn it on, or set the keys, in Settings \\u203a Controls.';\n",
 "      } else {\n",
 "        el.className = 'gn-keys-note';\n",
 "        el.innerHTML = '<span><b>\\u2328 Keyboard jogging on</b><span class=\"gn-keys-list\"><span class=\"gn-keys-long\"> \\u2013 these keys move the machine</span>: ' +\n",
 "                       esc(bits.join(' \\u00b7 ')) + '</span></span>' + link;\n",
 "        el.title = 'These keys move the machine: ' + bits.join(' \\u00b7 ') + '. ncSender\\u2019s jog keys work on this tab only. On the other tabs they do nothing, so they can\\u2019t move the machine by accident.';\n",
 "      }\n",
 "    }\n",
 "    // Close this dialog and open ncSender's Settings on its Controls page.\n",
 "    // ncSender has no call for this, so it presses its own buttons; if they\n",
 "    // aren't there (a job is running, or a newer layout), it says where to go.\n",
 "    window.grefOpenControls = function () {\n",
 "      var gear = document.querySelector('button.theme-toggle[title=\"Settings\"]');\n",
 "      var note = document.getElementById('gn-keys-note');\n",
 "      function tell(msg) {\n",
 "        if (!note) return;\n",
 "        note.className = 'gn-keys-note gn-keys-off';\n",
 "        note.innerHTML = '<span>' + esc(msg) + '</span>';\n",
 "        setTimeout(renderKeysNote, 6000);\n",
 "      }\n",
 "      if (!gear) { tell('Open ncSender\\u2019s Settings (the gear at the top) and choose Controls.'); return; }\n",
 "      if (gear.disabled) { tell('Settings can\\u2019t be opened while a job runs. Afterwards: Settings (gear) \\u203a Controls.'); return; }\n",
 "      var backdrop = dialogOf();\n",
 "      var closeBtn = backdrop && backdrop.querySelector('.close-button');\n",
 "      if (closeBtn) closeBtn.click();\n",
 "      setTimeout(function () {\n",
 "        gear.click();\n",
 "        var tries = 0;\n",
 "        (function pick() {\n",
 "          var tabs = document.querySelectorAll('.settings-container .tab-button');\n",
 "          for (var i = 0; i < tabs.length; i++) {\n",
 "            if (/^\\s*Controls\\s*$/.test(tabs[i].textContent || '')) { tabs[i].click(); return; }\n",
 "          }\n",
 "          if (++tries < 20) setTimeout(pick, 100);\n",
 "        })();\n",
 "      }, 60);\n",
 "    };\n",
 "    keysLoad();\n",
 "    window.addEventListener('settings-changed', function (e) {\n",
 "      var d = e && e.detail;\n",
 "      if (d && (d.keyboardBindings || d.keyboard || d.features)) keysApply(d);\n",
 "    });\n",
 "    window.addEventListener('gcode-explorer-resume', keysLoad);\n",
 "    window.addEventListener('gcode-explorer-show', function () { renderKeysNote(); guardSync(); });\n",
 "\n",
 "    /* ---------------- keep this instance for the next open ---------------- */\n",
 "    var keptWhole = false; // the last close moved the root out intact\n",
 "    function holderEl() {\n",
 "      var h = document.getElementById('gex-holder');\n",
 "      if (!h) {\n",
 "        h = document.createElement('div');\n",
 "        h.id = 'gex-holder';\n",
 "        h.style.display = 'none';\n",
 "        document.body.appendChild(h);\n",
 "      }\n",
 "      return h;\n",
 "    }\n",
 "    function isShown() {\n",
 "      var h = document.getElementById('gex-holder');\n",
 "      return ROOT.isConnected && !(h && h.contains(ROOT));\n",
 "    }\n",
 "    // moveBefore keeps scroll positions and the manual's iframe alive\n",
 "    function moveInto(parent, node, before) {\n",
 "      if (typeof parent.moveBefore === 'function' && node.isConnected) {\n",
 "        try { parent.moveBefore(node, before || null); return true; } catch (e) {}\n",
 "      }\n",
 "      parent.insertBefore(node, before || null);\n",
 "      return false;\n",
 "    }\n",
 "    function dialogOf() { return ROOT.closest ? ROOT.closest('.plugin-dialog-backdrop') : null; }\n",
 "    // ncSender's dialog closes on its X, a click on the backdrop and\n",
 "    // Escape; move the root out just before it removes the content.\n",
 "    function rescue() {\n",
 "      var backdrop = dialogOf();\n",
 "      if (!backdrop || !isShown()) return;\n",
 "      var content = ROOT.parentNode, next = ROOT.nextSibling;\n",
 "      var cont = backdrop.querySelector ? backdrop.querySelector('.plugin-dialog-container') : null;\n",
 "      keptWhole = moveInto(holderEl(), ROOT, null);\n",
 "      // the next plugin to use this dialog gets its usual size back\n",
 "      if (cont && cont.classList) cont.classList.remove('gex-full');\n",
 "      setTimeout(function () {\n",
 "        // the dialog stayed open after all: put the root back\n",
 "        if (backdrop.isConnected && content.isConnected && !isShown()) {\n",
 "          moveInto(content, ROOT, next && next.parentNode === content ? next : null);\n",
 "          applyTabWidth();\n",
 "        }\n",
 "      }, 500);\n",
 "    }\n",
 "    // ncSender closes its dialog on any click that lands on the backdrop,\n",
 "    // and a drag that starts inside (selecting text, moving a slider) and\n",
 "    // ends outside produces exactly that click. Only a press AND a release\n",
 "    // outside the dialog close it; anything else is stopped here, before\n",
 "    // ncSender's own handler sees it.\n",
 "    var press = { down: false, up: false };\n",
 "    function onBackdrop(e) { var b = isShown() && dialogOf(); return !!b && e.target === b; }\n",
 "    document.addEventListener('pointerdown', function (e) { press.down = onBackdrop(e); press.up = false; }, true);\n",
 "    document.addEventListener('pointerup', function (e) { press.up = onBackdrop(e); }, true);\n",
 "    document.addEventListener('click', function (e) {\n",
 "      var backdrop = isShown() && dialogOf();\n",
 "      if (!backdrop) return;\n",
 "      var t = e.target, btn = t && t.closest ? t.closest('.close-button') : null;\n",
 "      if (t === backdrop) {\n",
 "        // e.detail === 0: a click without a pointer (keyboard, scripts)\n",
 "        if (e.detail !== 0 && !(press.down && press.up)) {\n",
 "          e.stopPropagation();\n",
 "          e.preventDefault();\n",
 "          return;\n",
 "        }\n",
 "        rescue();\n",
 "      } else if (btn && backdrop.contains(btn) && !ROOT.contains(btn)) {\n",
 "        rescue();\n",
 "      }\n",
 "    }, true);\n",
 "    window.addEventListener('keydown', function (e) {\n",
 "      if (e.key === 'Escape' && shortcutCapturing) return; // cancels the shortcut capture instead\n",
 "      if (e.key === 'Escape' && isShown() && edWantsEscape(e)) {\n",
 "        // the editor's own pop-ups close first; a dialog box closes even when focus is elsewhere\n",
 "        if (edModalOpen() && !(e.target && e.target.closest && e.target.closest('#gex-modal'))) {\n",
 "          e.stopPropagation(); e.preventDefault(); edModalClose();\n",
 "        }\n",
 "        return;\n",
 "      }\n",
 "      if (e.key === 'Escape' && isShown() && dialogOf()) rescue();\n",
 "    }, true);\n",
 "\n",
 "    // Put this instance into a newly opened dialog in place of its fresh\n",
 "    // copy. A terminal lookup (?word, ??line, ??) still opens on what was\n",
 "    // asked for; the Tools menu opens on whatever was showing last.\n",
 "    function adopt(fresh, data) {\n",
 "      var parent = fresh.parentNode;\n",
 "      var whole = keptWhole && ROOT.isConnected;\n",
 "      moveInto(parent, ROOT, fresh);\n",
 "      parent.removeChild(fresh);\n",
 "      keptWhole = false;\n",
 "      applyTabWidth();\n",
 "      if (!whole) MAN.reset = true; // the manual's iframe reloaded from scratch\n",
 "      var redraw = false;\n",
 "      if (data && data.initialExplain) {\n",
 "        state.tab = 'explain';\n",
 "        state.src = 'paste';\n",
 "        state.explainText = data.initialExplain;\n",
 "        state.paste.text = data.initialExplain;\n",
 "        state.paste.lines = data.initialExplain.split(/\\r?\\n/);\n",
 "        state.gsel = { anchor: 0, from: 0, to: state.paste.lines.length - 1 };\n",
 "        delete tabScroll.explain;\n",
 "        redraw = true;\n",
 "      } else if (data && (data.initialQuery || data.entry === 'blank')) {\n",
 "        state.tab = 'reference';\n",
 "        state.query = data.initialQuery || '';\n",
 "        if (!data.initialQuery) state.category = 'all';\n",
 "        state.open = {};\n",
 "        delete tabScroll.reference;\n",
 "        redraw = true;\n",
 "      }\n",
 "      var se = document.getElementById('gref-search');\n",
 "      if (se) se.value = state.query;\n",
 "      syncClear();\n",
 "      if (redraw || !whole) render();\n",
 "      else if (state.tab === 'navigator') gnActivate(document.getElementById('gn-host'));\n",
 "      setTimeout(function () { restoreScroll(state.tab); }, 0);\n",
 "      // catch up with anything that changed while closed\n",
 "      loadMachineSettings();\n",
 "      refreshGcodeFile();\n",
 "      if (ED.on && ED.cm && state.tab === 'explain') { ED.cm.refresh(); if (state.src === 'file') edOpenFile(false); edStartPoll(); }\n",
 "      try { window.dispatchEvent(new Event('gcode-explorer-resume')); } catch (e) {}\n",
 "      try { window.dispatchEvent(new Event('resize')); } catch (e) {}\n",
 "      if (state.tab === 'reference' && se) se.focus();\n",
 "      guardSync();\n",
 "    }\n",
 "    function dispose() {\n",
 "      try { window.dispatchEvent(new CustomEvent('gcode-explorer-dispose', { detail: { root: ROOT } })); } catch (e) {}\n",
 "      if (ROOT.parentNode) ROOT.parentNode.removeChild(ROOT);\n",
 "    }\n",
 "    window.__gcodeExplorer = { build: BUILD_ID, root: ROOT, isShown: isShown, adopt: adopt, dispose: dispose };\n",
 "  })();\n",
 "</script>\n"
].join("");

/* ================================================================
 * Terminal interception
 *
 * ncSender runs this file in an embedded Jint (.NET) JS engine:
 *   - no import/require - everything must live in this one file
 *   - handlers must be plain `function` declarations (the host looks
 *     them up as globals via GetValue)
 *   - `pluginContext` global provides log(), showDialog() and, on
 *     ncSender 2.0.191+, showDialogAsync() / closeDialog()
 *   - buildInitialConfig(raw) is REQUIRED - the host evaluates it at
 *     load time to sanitize saved settings
 *
 * onBeforeCommand fires for every command before it reaches the
 * controller. We only touch ORIGINAL commands typed in the Console
 * (sourceId === 'client'), so jobs and macros are never affected.
 *
 *   ?keyword   -> documentation lookup dialog (?dwell, ?$110, ?G38.2)
 *   ??<line>   -> word-by-word explanation of a G-code line
 *   bare ?     -> untouched (grblHAL real-time status query)
 *
 * Intercepted text is NEVER sent to grblHAL: the command is replaced
 * with a harmless parenthesis comment marked silent, so the controller
 * just answers "ok" and nothing appears in the terminal.
 *
 * Dialogs open with showDialogAsync when the host has it: the plugin
 * engine stays free, so console commands, jogs and the Explorer tab's
 * moves go through while the dialog is open. Older hosts fall back to
 * showDialog, which holds every command until the dialog is closed.
 * ================================================================ */

/** Sanitize persisted settings (required by the plugin host). */
function buildInitialConfig(raw) {
  if (!raw) raw = {};
  return {
    terminalLookup: raw.terminalLookup === undefined ? true : raw.terminalLookup !== false && raw.terminalLookup !== 'false'
  };
}

/** Build the self-contained dialog HTML with the data payload injected. */
function buildDialogHTML(opts) {
  var payload = {
    gcodes: GCODE_DB,
    settings: SETTINGS_DB,
    system: SYSTEM_DB,
    letters: LETTER_DB,
    initialTab: opts.initialTab || 'reference',
    initialQuery: opts.initialQuery || '',
    initialExplain: opts.initialExplain || '',
    entry: opts.entry || '',
    showSettingsTab: true
  };
  // split/join (not String.replace) so '$' sequences in the JSON - like
  // the "$$" entry - are never treated as replacement patterns, and
  // escape '</' so the payload can't terminate the <script> tag.
  var json = JSON.stringify(payload).split('</').join('<\\/');
  return DIALOG_TEMPLATE.split('@@PAYLOAD@@').join(json);
}

// Id of the dialog this plugin last opened without waiting. The client
// shows one plugin dialog at a time, so a new lookup replaces the old one
// on screen; closing it on the server too keeps its handle from waiting
// forever for an answer that will never come.
var lastDialogId = null;

function openDialog(title, html) {
  var options = { size: 'large', closable: true };
  if (typeof pluginContext.showDialogAsync === 'function') {
    if (lastDialogId !== null && typeof pluginContext.closeDialog === 'function') {
      try { pluginContext.closeDialog(lastDialogId); } catch (ignored) {}
    }
    lastDialogId = pluginContext.showDialogAsync(title, html, options);
    return;
  }
  pluginContext.showDialog(title, html, options);
}

/** Main hook: intercept ?keyword and ??line typed in the Console. */
function onBeforeCommand(commands, context, settings) {
  try {
    if (!settings || settings.terminalLookup === false) return commands;
    if (!context || context.sourceId !== 'client') return commands;

    for (var i = 0; i < commands.length; i++) {
      var cmd = commands[i];
      if (!cmd || !cmd.isOriginal || typeof cmd.command !== 'string') continue;

      var raw = cmd.command.trim();

      // "??"              -> open the reference blank (no filter/query)
      // "??<gcode line>"  -> explain word by word
      // "?<keyword>"      -> documentation lookup
      // bare "?" (real-time status query) never matches below
      var isBlank = /^\?\?\s*$/.test(raw);
      var explainMatch = isBlank ? null : raw.match(/^\?\?\s*(\S.*)$/);
      var lookupMatch = (isBlank || explainMatch) ? null : raw.match(/^\?\s*(\S.*)$/);
      if (!isBlank && !explainMatch && !lookupMatch) continue;

      // Neutralize FIRST so the typed text can't reach grblHAL even if
      // the dialog fails: a parenthesis comment is a valid no-op line
      // (controller replies "ok") and meta.silent hides it.
      var prevSourceId = cmd.meta && cmd.meta.sourceId ? cmd.meta.sourceId : null;
      cmd.command = '(GCODE-REF)';
      cmd.displayCommand = null;
      cmd.meta = { silent: true, sourceId: prevSourceId };

      var title, html;
      if (isBlank) {
        title = 'G-code Explorer';
        // "??" alone: the reference, unfiltered, even when the dialog
        // comes back with the last search still in it
        html = buildDialogHTML({
          initialTab: 'reference',
          entry: 'blank'
        });
      } else if (explainMatch) {
        title = 'G-code Explorer';
        html = buildDialogHTML({
          initialTab: 'explain',
          initialExplain: explainMatch[1]
        });
      } else {
        title = 'G-code Explorer';
        html = buildDialogHTML({
          initialTab: 'reference',
          initialQuery: lookupMatch[1]
        });
      }

      try {
        openDialog(title, html);
      } catch (dlgErr) {
        try { pluginContext.log('gcode-reference: showDialog failed: ' + dlgErr); } catch (ignored) {}
      }
    }

    return commands; // ALWAYS return the array (modified or not)
  } catch (err) {
    try { pluginContext.log('gcode-reference: onBeforeCommand error: ' + err); } catch (ignored) {}
    return commands; // fail open - never break the command chain
  }
}

export { onBeforeCommand, buildInitialConfig };
