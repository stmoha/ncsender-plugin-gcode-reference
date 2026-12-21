/**
 * Build script for the G-code Explorer ncSender plugin.
 * Assembles:
 *   commands.js  = database (as plain vars) + dialog template string + logic
 *                  (single Jint-compatible file, no imports)
 *   config.html  = settings form + reference UI with the database embedded
 *
 * Run: node build/build.mjs
 */
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = await import(join(root, 'gcode-database.js'));

// Merge the controller tables into the entries so both outputs carry
// them: G/M/$ commands get `support`, numbered settings get `ctrl`.
const withSupport = (list) => list.map((e) => {
  const s = src.CONTROLLER_SUPPORT[e.code];
  return s ? { ...e, support: s } : e;
});
const withNotes = (list) => list.map((e) => {
  const n = src.SETTING_NOTES[e.code];
  return n ? { ...e, ctrl: n } : e;
});
const db = {
  GCODE_DB: withSupport(src.GCODE_DB),
  SYSTEM_DB: withSupport(src.SYSTEM_DB),
  SETTINGS_DB: withNotes(src.SETTINGS_DB),
  LETTER_DB: src.LETTER_DB
};
{
  const codes = new Set([...db.GCODE_DB, ...db.SYSTEM_DB].map((e) => e.code));
  const missing = [...codes].filter((c) => !src.CONTROLLER_SUPPORT[c]);
  if (missing.length) console.warn('note: no controller-support row for', missing.join(' '));
}

// ---- readable output ----
// The registry's bot reads every release, and holds one for a person when a
// script looks compressed: over 20,000 characters and more than 500
// characters a line on average (is_minified in its bot/plugin_files.py).
// So the generated files are written with ordinary lines: the database
// indented, and the dialog template as a list of short pieces. The pieces
// joined together are the template, character for character.
const PIECE = 240; // longest piece of template text on one line

/** Text cut into pieces of at most PIECE characters; pieces.join('') === text. */
function pieces(text) {
  const out = [];
  // 1. the template's own lines, each keeping its line break
  for (const line of text.match(/[^\n]*\n|[^\n]+$/g) || []) {
    if (line.length <= PIECE) { out.push(line); continue; }
    // 2. a long line (the Explorer panel is embedded as two JSON strings):
    //    break after each "\n" escape, which is where its own lines end
    for (const part of line.split(/(?<=\\n)/)) {
      // 3. whatever is still too long is cut at PIECE, never inside a
      //    surrogate pair or straight after a backslash
      let rest = part;
      while (rest.length > PIECE) {
        let at = PIECE;
        while (at > 1 && (rest[at - 1] === '\\' || (rest.charCodeAt(at - 1) >= 0xD800 && rest.charCodeAt(at - 1) <= 0xDBFF))) at--;
        out.push(rest.slice(0, at));
        rest = rest.slice(at);
      }
      if (rest) out.push(rest);
    }
  }
  if (out.join('') !== text) throw new Error('build: the template pieces do not add up to the template');
  return out;
}
/** A JS expression for `text`: [ "piece", "piece", ... ].join("") */
const asPieces = (text) => '[\n' + pieces(text).map((p) => ' ' + JSON.stringify(p)).join(',\n') + '\n].join("")';
const pretty = (v) => JSON.stringify(v, null, 1);

let dialogCore = readFileSync(join(root, 'build/dialog-core.html'), 'utf8');

// ---- merge the G-code Navigator panel (build/navigator-panel.html) ----
// The panel is a self-contained fragment: <style> + markup + one <script>
// IIFE. Markup (incl. styles) and script are embedded as strings (written
// as short pieces, one per line of the panel, see "readable output") and
// injected lazily on first Navigator-tab activation (see gnActivate in
// dialog-core). __SERVER_PORT__ is a last-resort fallback only (the host
// bridge window.ncSender.getApiBaseUrl is preferred), so 8090 is safe.
{
  const panel = readFileSync(join(root, 'build/navigator-panel.html'), 'utf8');
  const scriptOpen = panel.indexOf('<script>');
  const scriptClose = panel.lastIndexOf('</' + 'script>');
  if (scriptOpen < 0 || scriptClose < 0) throw new Error('navigator-panel.html: script block not found');
  const navMarkup = panel.slice(0, scriptOpen);
  const navScript = panel.slice(scriptOpen + '<script>'.length, scriptClose)
    .replace('__SERVER_PORT__', '8090');
  // '</' is escaped so the pieces can never end the dialog's <script> block
  const markupJson = asPieces(navMarkup).split('</').join('<\\/');
  const scriptJson = asPieces(navScript).split('</').join('<\\/');
  if (!dialogCore.includes("'__NAV_MARKUP__'") || !dialogCore.includes("'__NAV_SCRIPT__'"))
    throw new Error('dialog-core.html: NAV tokens missing');
  dialogCore = dialogCore
    .replace("'__NAV_MARKUP__'", () => markupJson)
    .replace("'__NAV_SCRIPT__'", () => scriptJson);
}
// ---- the G-code Editor (build/editor.js) goes into the dialog's own script,
// so it shares the dialog's state and helpers ----
{
  const editor = readFileSync(join(root, 'build/editor.js'), 'utf8');
  if (/<\/script/i.test(editor)) throw new Error('editor.js must not contain a closing script tag');
  if (!dialogCore.includes('/*__EDITOR_JS__*/')) throw new Error('dialog-core.html: EDITOR_JS token missing');
  dialogCore = dialogCore.replace('/*__EDITOR_JS__*/', () => editor);
}
// Build id: a dialog only adopts the live instance left by an earlier
// open (see "one live instance" in dialog-core) when it is the same build.
{
  const { createHash } = await import('crypto');
  const version = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8')).version;
  const hash = createHash('sha1').update(dialogCore).update(JSON.stringify(db)).digest('hex').slice(0, 12);
  if (!dialogCore.includes('__BUILD_ID__')) throw new Error('dialog-core.html: __BUILD_ID__ token missing');
  dialogCore = dialogCore.split('__BUILD_ID__').join(version + '-' + hash);
}
const logic = readFileSync(join(root, 'build/commands-logic.js'), 'utf8');
const configTemplate = readFileSync(join(root, 'build/config-template.html'), 'utf8');

// Escape '</' so embedded JSON can never terminate a <script> block.
// Indented, one value per line: see "readable output" below.
const safeJson = (v) => JSON.stringify(v, null, 1).split('</').join('<\\/');


// ---------- commands.js ----------
const header = `/**
 * G-code Explorer - ncSender plugin (commands file)
 * ------------------------------------------------------------------
 * GENERATED FILE - edit gcode-database.js / build/*.js|html and re-run
 * \`node build/build.mjs\`. Runs inside ncSender's embedded Jint engine:
 * one self-contained file, function declarations, no imports.
 * ------------------------------------------------------------------
 */

/* ---------- documentation database (generated) ---------- */
var GCODE_DB = ${pretty(db.GCODE_DB)};
var SETTINGS_DB = ${pretty(db.SETTINGS_DB)};
var SYSTEM_DB = ${pretty(db.SYSTEM_DB)};
var LETTER_DB = ${pretty(db.LETTER_DB)};

/* ---------- dialog UI template (generated) ----------
 * The dialog's HTML as short pieces, joined back into one string. */
var DIALOG_TEMPLATE = ${asPieces(dialogCore)};

`;
writeFileSync(join(root, 'commands.js'), header + logic);

// ---------- config.html ----------
const payload = safeJson({
  gcodes: db.GCODE_DB,
  settings: db.SETTINGS_DB,
  system: db.SYSTEM_DB,
  letters: db.LETTER_DB,
  initialTab: 'reference',
  initialQuery: '',
  initialExplain: '',
  maxResults: 8,
  showSettingsTab: true
});
const referenceUi = dialogCore.split('@@PAYLOAD@@').join(payload);
const configHtml = configTemplate.split('@@REFERENCE_UI@@').join(referenceUi);
writeFileSync(join(root, 'config.html'), configHtml);

console.log('built commands.js (%d KB) and config.html (%d KB)',
  Math.round((header + logic).length / 1024), Math.round(configHtml.length / 1024));
