// ncSender's keyboard jogging: held back on every tab but the Explorer, the
// keys that can't move the machine still reach ncSender, the Explorer says
// which keys jog, and its link opens Settings > Controls.
// Run: node test/e2e-keys.cjs   (needs Playwright with Chromium; screenshots go to test/out/)
const { chromium } = require('playwright');
const fs = require('fs'); const http = require('http'); const path = require('path');
const REPO = path.resolve(__dirname, '..');
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const cfg = fs.readFileSync(path.join(REPO, 'config.html'), 'utf8').split('__TOOL_MENU_LABEL__').join('G-code Explorer');
const FILE = 'G21 G90\nG0 Z5\nG0 X0 Y0\nG1 Z-1 F300\n' + Array.from({ length: 200 }, (_, i) => 'G1 X' + (i % 40) + ' Y' + Math.floor(i / 40) + ' F1000').join('\n') + '\nM30\n';
const appSettings = { unitsPreference: 'metric', safeZHeight: -5, keyboardBindings: {}, keyboard: { shortcutsEnabled: true } };
// A stand-in for ncSender: PluginDialog.vue's open/close/executeScripts, the
// Settings gear and its Controls page, and keyboard-manager.ts's handler
// (registered first, on the window, in the capture phase, skipping keys
// typed into editors, exactly as ncSender does).
const HOST = `<!doctype html><html><head><meta charset="utf-8"></head><body style="background:#111;color:#eee">
<style>:root{--color-accent:#1abc9c;--gap-sm:8px;--gap-md:16px;--radius-small:6px}
.plugin-dialog-content[data-v-x] button{background:var(--color-accent);color:white;border:none;padding:var(--gap-sm) var(--gap-md);border-radius:var(--radius-small);cursor:pointer;font-weight:500}
.plugin-dialog-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:10}
.plugin-dialog-container{width:85vw;height:90vh;overflow:auto;background:#1c2128}</style>
<div id="app">main screen <button class="theme-toggle" title="Settings" id="gear">gear</button></div>
<script>
  window.acts = [];
  var DEF = { JogYPlus: 'ArrowUp', JogYMinus: 'ArrowDown', JogXMinus: 'ArrowLeft', JogXPlus: 'ArrowRight',
              JogZPlus: 'PageUp', JogZMinus: 'PageDown', JobStart: 'Shift+~', JobPause: 'Shift+!', JobStop: 'Shift+@' };
  window.ncsBindings = Object.assign({}, DEF);
  function combo(e) {
    var p = []; if (e.ctrlKey) p.push('Ctrl'); if (e.metaKey) p.push('Meta'); if (e.altKey) p.push('Alt'); if (e.shiftKey) p.push('Shift');
    var k = e.key; if (/^(Shift|Control|Alt|Meta)$/.test(k)) return null;
    p.push(k.length === 1 ? k.toUpperCase() : k); return p.join('+');
  }
  window.addEventListener('keydown', function (e) {
    if (e.defaultPrevented) return;
    var t = e.target, sel = 'input, textarea, [contenteditable="true"], [contenteditable=""], .monaco-editor';
    if (t instanceof HTMLElement && (t.matches(sel) || t.closest(sel))) return;
    var c = combo(e); if (!c) return;
    for (var id in ncsBindings) if (ncsBindings[id] === c) { e.preventDefault(); e.stopPropagation(); acts.push(id); return; }
  }, { capture: true });
  document.getElementById('gear').addEventListener('click', function () {
    var d = document.createElement('div'); d.className = 'settings-container';
    d.innerHTML = '<button class="tab-button"><span class="tab-label">General</span></button>' +
                  '<button class="tab-button"><span class="tab-label">Controls</span></button>';
    d.querySelectorAll('.tab-button')[1].addEventListener('click', function () { window.controlsShown = true; });
    setTimeout(function () { document.body.appendChild(d); }, 150); // Vue renders it a little later
  });
  window.openDlg = function (html) {
    closeDlgNow();
    var bd = document.createElement('div'); bd.className = 'plugin-dialog-backdrop';
    bd.innerHTML = '<div class="plugin-dialog-container"><div class="plugin-dialog"><div class="plugin-dialog-header"><h3>G-code Explorer</h3>' +
      '<button class="close-button" id="xbtn">X</button></div><div class="plugin-dialog-content" data-v-x></div></div></div>';
    bd.addEventListener('click', function (e) { if (e.target === bd) closeDlg(); });
    bd.querySelector('.close-button').addEventListener('click', function () { closeDlg(); });
    document.body.appendChild(bd);
    var c = bd.querySelector('.plugin-dialog-content'); c.innerHTML = html;
    c.querySelectorAll('script').forEach(function (o) { var n = document.createElement('script'); n.textContent = o.textContent; o.parentNode.replaceChild(n, o); });
  };
  function closeDlgNow() { var bd = document.querySelector('.plugin-dialog-backdrop'); if (bd) bd.remove(); }
  window.closeDlg = function () { setTimeout(closeDlgNow, 0); };
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDlg(); });
  // Monaco's stylesheet, as ncSender loads it once a code editor has been shown
  window.addMonacoCss = function () {
    var s = document.createElement('style');
    s.textContent = '.monaco-editor{position:relative;overflow:visible;color:red;background-color:blue;overflow-wrap:initial;font-family:serif}';
    document.head.appendChild(s);
  };
</script></body></html>`;
const server = http.createServer((req, res) => {
  const j = (o, c) => { res.writeHead(c || 200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
  if (req.url === '/api/settings') return j(appSettings);
  if (req.url === '/api/gcode-files/current/download') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end(FILE); }
  if (req.url === '/api/gcode-job/status') return j({ jobLoaded: false, filename: 'keys.nc' });
  if (req.url === '/api/server-state') return j({ machineState: { WPos: '0,0,0', status: 'Idle' } });
  if (req.url.startsWith('/api/')) return j({}, 404);
  res.writeHead(200, { 'Content-Type': 'text/html' }); res.end(HOST);
});
let failures = 0;
const check = (n, ok, x) => { console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  -> ' + JSON.stringify(x))); if (!ok) failures++; };
(async () => {
  await new Promise(r => server.listen(0, r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1500, height: 1000 } });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', e => errors.push(String(e)));
  await p.goto(base);
  const acts = () => p.evaluate(() => window.acts.splice(0));
  const press = async (k) => { await p.keyboard.press(k); await p.waitForTimeout(60); return acts(); };

  // the main screen jogs as usual before the dialog opens
  check('arrow keys jog on ncSender\'s main screen', (await press('ArrowRight')).join() === 'JogXPlus');

  await p.evaluate(h => openDlg(h), cfg); await p.waitForTimeout(500);
  await p.evaluate(() => addMonacoCss());
  await p.evaluate(() => grefSwitchTab('reference')); await p.waitForTimeout(200);
  check('Reference: arrows in the search box don\'t jog', (await press('ArrowRight')).length === 0);
  await p.click('.gref-foot'); await p.waitForTimeout(100);
  check('Reference: after a click on plain text, no jog', (await press('ArrowUp')).length === 0, await p.evaluate(() => document.activeElement.id));
  await p.click('#gref-catnav button >> nth=2'); await p.waitForTimeout(150);
  check('Reference: after a category click (the list redraws), no jog', (await press('ArrowDown')).length === 0);
  await p.evaluate(() => { document.activeElement.blur(); }); await p.waitForTimeout(400);
  check('focus left on the page goes back to the dialog', await p.evaluate(() => document.activeElement.id === 'gref-root'));
  check('Reference: Page Up / Page Down don\'t jog Z', (await press('PageUp')).concat(await press('PageDown')).length === 0);
  check('Reference: Job pause (Shift+!) still reaches ncSender', (await press('Shift+Digit1')).join() === 'JobPause');
  check('Reference: Job stop (Shift+@) still reaches ncSender', (await press('Shift+Digit2')).join() === 'JobStop');
  check('Reference: Job start (Shift+~) is held back', (await press('Shift+Backquote')).length === 0);

  // the editor mark doesn't bring Monaco's look along
  const st = await p.evaluate(() => { const r = document.getElementById('gref-root'), c = getComputedStyle(r);
    return { mark: r.classList.contains('monaco-editor'), pos: c.position, ox: c.overflowX, color: c.color, bg: c.backgroundColor, font: c.fontFamily, wrap: c.overflowWrap }; });
  check('Monaco\'s styles are undone on the dialog', st.mark && st.pos === 'static' && st.ox === 'hidden' && st.color !== 'rgb(255, 0, 0)' &&
        st.bg === 'rgba(0, 0, 0, 0)' && !/serif$/.test(st.font.replace(/sans-serif/, '')) && st.wrap === 'normal', st);

  await p.evaluate(() => grefSwitchTab('explain')); await p.waitForTimeout(300);
  await p.click('.gref-tabsbar'); await p.waitForTimeout(100);
  check('G-code tab: no jog', (await press('ArrowLeft')).length === 0);
  await p.evaluate(() => grefSwitchTab('settings')); await p.waitForTimeout(200);
  check('Settings tab: no jog', (await press('ArrowLeft')).length === 0);

  // Explorer: ncSender's keys work, and the note says so
  await p.click('#gref-tab-navigator'); await p.waitForTimeout(800);
  check('Explorer: arrows jog', (await press('ArrowRight')).join() === 'JogXPlus');
  check('Explorer: Page Down jogs Z', (await press('PageDown')).join() === 'JogZMinus');
  check('Explorer: the dialog carries no editor mark', await p.evaluate(() => !document.getElementById('gref-root').classList.contains('monaco-editor')));
  const note = () => p.evaluate(() => { const n = document.getElementById('gn-keys-note'); return n && n.offsetParent ? n.textContent : ''; });
  let t = await note();
  check('Explorer: note says keyboard jogging is on, with the keys', /Keyboard jogging on/.test(t) && /X \u2190 \u2192/.test(t) && /Y \u2193 \u2191/.test(t) && /Z PgDn PgUp/.test(t) && /Settings \u203a Controls/.test(t), t);
  const btns = await p.evaluate(() => ['gn-sfl-btn', 'gn-retract-btn', 'gn-rapid-point-btn', 'gn-trace-contour-btn'].map(id => {
    const e = document.getElementById(id); return [e.textContent.trim(), Math.round(e.getBoundingClientRect().height), e.scrollWidth <= e.clientWidth]; }));
  check('Explorer: the four action buttons are one short line each', btns.map(b => b[0]).join('|') === 'Start from|Safe Z|Rapid to Point|Trace Outline' &&
        btns.every(b => b[1] < 36 && b[2]), btns);
  await p.screenshot({ path: path.join(OUT, 'keys-note.png'), clip: { x: 100, y: 40, width: 1300, height: 200 } });

  // a key changed in Settings > Controls shows up
  await p.evaluate(() => window.dispatchEvent(new CustomEvent('settings-changed', { detail: { keyboardBindings: { JogXPlus: 'D' } } })));
  await p.waitForTimeout(100);
  t = await note();
  check('a changed key shows in the note', /X \u2190 D/.test(t), t);
  await p.evaluate(() => window.dispatchEvent(new CustomEvent('settings-changed', { detail: { keyboard: { shortcutsEnabled: false } } })));
  await p.waitForTimeout(100);
  t = await note();
  check('shortcuts switched off: the note says so', /Keyboard jogging is off|Keyboard jogging off/.test(t), t);
  await p.evaluate(() => window.dispatchEvent(new CustomEvent('settings-changed', { detail: { keyboard: { shortcutsEnabled: true }, keyboardBindings: { JogXPlus: 'ArrowRight' } } })));

  // back to another tab: held back again
  await p.click('#gref-tab-reference'); await p.waitForTimeout(200);
  check('back on Reference: no jog', (await press('ArrowRight')).length === 0);

  // Settings > Controls link
  await p.click('#gref-tab-navigator'); await p.waitForTimeout(400);
  await p.click('#gn-keys-note .gn-keys-link'); await p.waitForTimeout(700);
  check('the link closes the dialog and opens Settings \u203a Controls',
        await p.evaluate(() => !document.querySelector('.plugin-dialog-backdrop') && window.controlsShown === true));

  // closed: the main screen jogs again
  await p.evaluate(() => document.querySelectorAll('.settings-container').forEach(n => n.remove()));
  await p.evaluate(() => document.activeElement && document.activeElement.blur());
  check('after closing, arrows jog on the main screen again', (await press('ArrowLeft')).join() === 'JogXMinus');

  // reopened on the Explorer (one live instance): still jogs; on Reference: doesn't
  await p.evaluate(h => openDlg(h), cfg); await p.waitForTimeout(500);
  await p.evaluate(() => grefSwitchTab('reference')); await p.waitForTimeout(400);
  check('reopened on Reference: no jog', (await press('ArrowUp')).length === 0);

  // a job running: Settings can't open, the note says where to go instead
  await p.evaluate(() => grefSwitchTab('navigator')); await p.waitForTimeout(300);
  await p.evaluate(() => { document.getElementById('gear').disabled = true; });
  await p.click('#gn-keys-note .gn-keys-link'); await p.waitForTimeout(100);
  t = await note();
  check('job running: the link explains instead', /while a job runs/.test(t) && !!(await p.$('.plugin-dialog-backdrop')), t);

  check('no page errors', errors.length === 0, errors);
  await b.close(); server.close();
  console.log(failures ? failures + ' FAILED' : 'ALL PASSED');
  process.exitCode = failures ? 1 : 0;
})();
