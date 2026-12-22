// G-code Editor (Edit mode of the G-code Editor tab): opens the original file,
// edits, finds and replaces, checks problems, and saves / saves as / commits
// with the right requests. Keys typed into it never reach ncSender's jogging.
// Run: node test/e2e-editor.cjs   (needs Playwright with Chromium; screenshots go to test/out/)
const { chromium } = require('playwright');
const fs = require('fs'); const http = require('http'); const path = require('path');
const REPO = path.resolve(__dirname, '..');
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const cfg = fs.readFileSync(path.join(REPO, 'config.html'), 'utf8').split('__TOOL_MENU_LABEL__').join('G-code Explorer');

// the file as stored (Windows line endings), and the copy ncSender runs after
// another plugin changed it on load
const RAW = ['(Fixture labels - 60 deg V-bit)', 'G21 G90 G17 G94', 'G54', 'T1 M6', 'M3 S18000', 'G4 P500', 'G0 Z5.000',
  'G0 X10 Y10', 'G1 Z-0.381 F508', 'G1 X20 Y10 F1016', 'G1 X20 Y20 F1016', 'G0 Z1', 'G0 Z-2', 'G1 X30 Y20 F1016', 'G0 Z5', 'M5', 'M30'].join('\r\n') + '\r\n';
const TRANSFORMED = RAW.replace('T1 M6', '(ATC: tool change)\r\nT1 M6');
const files = { 'jobs/fixture.nc': RAW, 'other.nc': 'G21\nM30\n' };
const job = { filename: 'fixture.nc', sourceFile: 'jobs/fixture.nc', isTemporary: false, status: 'idle' };
const posts = []; let jogs = 0; const analyzed = []; let started = 0;
const settings = { unitsPreference: 'metric', safeZHeight: -5, keyboardBindings: {} };
const halSettings = {}; [0, 1, 22, 32, 110].forEach(n => halSettings[n] = { id: n, name: 'S' + n, value: 1 });
halSettings[130] = { id: 130, value: 800 }; halSettings[131] = { id: 131, value: 600 }; halSettings[132] = { id: 132, value: 100 };
let pluginSettings = { terminalLookup: true }; const puts = [];
let wco = '-400,-300,-20';

const THEME = `<style>
:root{--color-bg:#111720;--color-surface:#1a222e;--color-surface-muted:#202a38;--color-text-primary:#e6ecf2;--color-text-secondary:#93a2b4;
--color-border:rgba(255,255,255,0.08);--color-accent:#1abc9c;--radius-medium:16px;--radius-small:10px;--gap-xs:8px;--gap-sm:16px;--gap-md:24px}
html,body{margin:0;height:100%;background:#0b0f15;font-family:system-ui,sans-serif;color:var(--color-text-primary)}
.plugin-dialog-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center}
.plugin-dialog-container{background:var(--color-surface);border-radius:16px;width:auto;min-width:320px;max-height:85vh;display:flex;flex-direction:column;overflow:hidden}
.plugin-dialog{display:flex;flex-direction:column;height:100%;overflow:hidden}
.plugin-dialog-header{display:flex;justify-content:space-between;align-items:center;padding:var(--gap-md);border-bottom:1px solid var(--color-border);flex-shrink:0}
.plugin-dialog-content{flex:1;overflow-y:auto;display:flex;flex-direction:column}
.plugin-dialog-content[data-v-x] button{background:var(--color-accent);color:white;border:none;padding:var(--gap-sm) var(--gap-md);border-radius:var(--radius-small);cursor:pointer;font-weight:500}
</style>`;
const HOST = `<!doctype html><html><head><meta charset="utf-8">${THEME}</head><body>
<div class="plugin-dialog-backdrop"><div class="plugin-dialog-container"><div class="plugin-dialog"><div class="plugin-dialog-header"><h3>G-code Explorer</h3>
<button class="close-button" id="xbtn">X</button></div>
<div class="plugin-dialog-content" data-v-x id="content"></div></div></div></div>
<script>
  // ncSender's jog keys: window, capture phase, skipped when typing in an editor
  window.__jogKeys = [];
  window.addEventListener('keydown', function (e) {
    var t = e.target;
    var editable = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable || (t.closest && t.closest('.monaco-editor')));
    if (!editable) window.__jogKeys.push(e.key);
  }, true);
  // ncSender's dialog closes on Escape (window, bubble phase)
  window.__closedByEscape = 0;
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') window.__closedByEscape++; });
</script></body></html>`;

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  const j = (o, c) => { res.writeHead(c || 200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
  const body = (fn) => { let b = ''; req.on('data', c => b += c); req.on('end', () => fn(b ? JSON.parse(b) : {})); };
  if (u.pathname === '/api/settings') return j(settings);
  if (u.pathname === '/api/firmware') return j({ firmwareVersion: '1.1f.20261215', settings: halSettings, protocol: 'grblhal' });
  if (u.pathname === '/api/gcode-files/current/download') {
    // what ncSender runs: the fixture comes back changed by "another plugin"
    const t = job.isTemporary ? job.temp : job.sourceFile === 'jobs/fixture.nc' && files[job.sourceFile] === RAW ? TRANSFORMED : files[job.sourceFile];
    res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end(t || '');
  }
  if (u.pathname === '/api/gcode-job/status') return j({ jobLoaded: true, job });
  if (u.pathname === '/api/server-state') return j({ machineState: { WPos: '0,0,5', WCO: wco, status: 'Idle' } });
  if (u.pathname === '/api/plugins/com.cncdocs.gcode-reference/settings') {
    if (req.method === 'PUT') return body(b => { puts.push(b); pluginSettings = b; j({ success: true }); });
    return j(pluginSettings);
  }
  if (u.pathname === '/api/send-command') { jogs++; return j({ success: true }); }
  if (u.pathname === '/api/gcode-job/analyze-line') return body(b => { analyzed.push(b.lineNumber); j({ lineNumber: b.lineNumber, state: { units: 'G21' }, resumeSequence: ['G21', 'G0 Z5'], warnings: [] }); });
  if (u.pathname === '/api/gcode-job/start-from-line') { started++; return j({ success: true }); }
  if (u.pathname === '/api/gcode-files/file' && req.method === 'GET') {
    const p = u.searchParams.get('path');
    return p in files ? j({ content: files[p] }) : j({ error: 'not found' }, 404);
  }
  if (u.pathname === '/api/gcode-files' && req.method === 'GET') {
    return j({ storagePath: '/data', tree: [
      { id: 'jobs', name: 'jobs', type: 'folder', path: 'jobs', children: [{ id: 'f', name: 'fixture.nc', type: 'file', path: 'jobs/fixture.nc', size: 1 }] },
      { id: 'o', name: 'other.nc', type: 'file', path: 'other.nc', size: 1 }] });
  }
  if (req.method === 'POST' && u.pathname.startsWith('/api/gcode-files/')) {
    return body(b => {
      posts.push({ url: u.pathname, body: b });
      if (u.pathname === '/api/gcode-files/file/save') files[b.path] = b.content;
      if (u.pathname === '/api/gcode-files/file/delete') delete files[b.path];
      if (u.pathname === '/api/gcode-files/load') { job.filename = b.path.split('/').pop(); job.sourceFile = b.path; job.isTemporary = false; }
      if (u.pathname === '/api/gcode-files/load-temp') { job.filename = b.filename; job.sourceFile = b.sourceFile || null; job.isTemporary = true; job.temp = b.content; }
      j({ success: true });
    });
  }
  if (u.pathname === '/api/plugins/com.cncdocs.gcode-reference/icon') {
    const f = u.searchParams.get('file') || 'icon.png';
    const full = path.join(REPO, f);
    if (!full.startsWith(REPO) || !fs.existsSync(full)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': f.endsWith('.png') ? 'image/png' : 'application/octet-stream' });
    return res.end(fs.readFileSync(full));
  }
  if (u.pathname.startsWith('/api/')) return j({}, 404);
  res.writeHead(200, { 'Content-Type': 'text/html' }); res.end(HOST);
});

let failed = 0;
function check(name, ok, info) { if (!ok) failed++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok || info === undefined ? '' : '  ' + JSON.stringify(info))); }

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errors = []; p.on('pageerror', e => errors.push(String(e)));
  await p.goto(base);
  await p.evaluate(h => { const c = document.getElementById('content'); c.innerHTML = h;
    c.querySelectorAll('script').forEach(o => { const n = document.createElement('script'); n.textContent = o.textContent; o.parentNode.replaceChild(n, o); }); }, cfg);
  await p.waitForTimeout(400);
  const cmv = () => p.evaluate(() => document.querySelector('#gex-slot .CodeMirror').CodeMirror.getValue());
  const cm = (fn, arg) => p.evaluate(([f, a]) => (new Function('cm', 'a', f))(document.querySelector('#gex-slot .CodeMirror').CodeMirror, a), [fn, arg]);

  // ---- header and tab ----
  const head = await p.evaluate(() => ({ tab: document.getElementById('gref-tab-explain').textContent.trim(),
    ver: document.getElementById('gref-version').textContent, full: document.querySelector('.plugin-dialog-container').classList.contains('gex-full'),
    hostHeader: getComputedStyle(document.querySelector('.plugin-dialog-header')).display }));
  check('tab is called G-code Editor', head.tab === 'G-code Editor', head.tab);
  check('own title bar with the version; ncSender\u2019s hidden', /^v\d+\.\d+\.\d+$/.test(head.ver) && head.full && head.hostHeader === 'none', head);

  // ---- View mode first, then Edit ----
  await p.evaluate(() => grefSwitchTab('explain')); await p.waitForTimeout(500);
  await p.waitForSelector('#gex-slot .CodeMirror', { timeout: 5000 });
  await p.waitForTimeout(600);
  const pick = async id => { await p.click('#gex-savebtn'); await p.click('#gex-' + id); };
  const ui = () => p.evaluate(() => { const o = {}, sb = document.getElementById('gex-savebtn');
    // what the Save menu offers; the button itself is off when nothing is
    if (!sb.disabled) sb.click();
    for (const id of ['save', 'saveas', 'commit']) { const b = document.getElementById('gex-' + id); o[id] = sb.disabled || !b || b.disabled ? 'disabled' : 'on'; }
    if (!sb.disabled) sb.click();
    for (const id of ['toolsbtn', 'insbtn', 'keysbtn', 'findbtn', 'run']) {
    const b = document.getElementById('gex-' + id); o[id] = b.disabled ? 'disabled' : b.classList.contains('gex-off') ? 'grey' : 'on'; }
    o.view = document.getElementById('gex-view').classList.contains('on'); o.edit = document.getElementById('gex-editon').classList.contains('on'); return o; });
  const boxes = () => p.evaluate(() => ['gref-leftpane', 'gex-slot', 'gex-pv', 'gref-exout', 'gex-bar1', 'gex-bar2', 'gex-savebtn'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(','); }).join(' | '));
  let u = await ui();
  check('opens in View, in the same layout, with the editing tools grey', u.view && !u.edit && u.toolsbtn === 'grey' && u.insbtn === 'grey' && u.keysbtn === 'grey' && u.findbtn === 'on', u);
  const outline = () => p.evaluate(() => [...document.querySelectorAll('.gex-seg .on')].map(b => { const c = getComputedStyle(b), r = b.getBoundingClientRect();
    return ['Top', 'Right', 'Bottom', 'Left'].every(s => c['border' + s + 'Width'] === '1px' && c['border' + s + 'Color'] === c.borderTopColor) &&
      document.elementFromPoint(r.right - 0.5, r.y + r.height / 2) === b && document.elementFromPoint(r.left + 0.5, r.y + r.height / 2) === b; }));
  check('the chosen button of each pair is outlined on all four sides', JSON.stringify(await outline()) === '[true,true]', await outline());
  check('grey tools look grey', (await p.evaluate(() => getComputedStyle(document.getElementById('gex-toolsbtn')).opacity)) === '0.45');
  check('one Save button sits at the lower right of the code', await p.evaluate(() => { const c = document.getElementById('gex-savebtn').getBoundingClientRect(), s = document.getElementById('gex-slot').getBoundingClientRect(); return c.top >= s.bottom && s.right - c.right < 20; }));
  check('Save, Save as and Commit are off until something changes', u.save === 'disabled' && u.saveas === 'disabled' && u.commit === 'disabled', u);
  const vBoxes = await boxes();
  await p.screenshot({ path: path.join(OUT, 'editor-view.png') });
  // trying to change something in View asks first
  const vText = await cmv();
  const asks = () => p.locator('#gex-doedit').isVisible();
  for (const k of ['x', 'Space', 'Backspace', 'Delete', 'Enter', 'Control+v', 'Control+x', 'Control+/', 'Control+d', 'Alt+ArrowDown']) {
    await cm('cm.focus(); cm.setCursor({ line: 1, ch: 3 });');
    await p.keyboard.press(k); await p.waitForTimeout(40);
    check('View: ' + k + ' asks to turn on editing', await asks() && (await cmv()) === vText && (await ui()).view);
    await p.click('#gex-modal button:has-text("Stay in View")');
  }
  await cm('cm.focus(); cm.setCursor({ line: 1, ch: 3 });');
  for (const k of ['ArrowDown', 'ArrowRight', 'PageDown', 'Home', 'Control+c', 'Control+a']) await p.keyboard.press(k);
  check('View: moving, selecting and copying don\u2019t ask', !(await asks()) && (await ui()).view);
  await p.fill('#gex-goto', '3-5'); await p.press('#gex-goto', 'Enter');
  check('Go to selects a range of lines', JSON.stringify(await cm('return [cm.getCursor("from").line, cm.getCursor("to").line];')) === '[2,4]');
  await p.click('.gex-ptab:has-text("Problems")'); await p.click('.gex-fix'); await p.waitForTimeout(50);
  check('View: a quick fix asks too', await asks() && (await cmv()) === vText);
  await p.click('#gex-modal button:has-text("Stay in View")');
  await p.click('.gex-ptab:has-text("Definitions")');
  await p.click('#gex-toolsbtn'); await p.waitForTimeout(50);
  check('View: a grey tool asks', await asks());
  await p.click('#gex-doedit'); await p.waitForTimeout(100);
  u = await ui();
  check('turning editing on carries on with the tool', u.edit && !u.view && await p.locator('#gex-menu').isVisible(), u);
  await p.keyboard.press('Escape');
  check('nothing moves between View and Edit', (await boxes()) === vBoxes, [vBoxes, await boxes()]);
  check('editing on, nothing changed yet: Save, Save as and Commit still off', u.save === 'disabled' && u.saveas === 'disabled' && u.commit === 'disabled', u);
  // unsaved edits can still be saved from View, and survive the switch
  await cm('cm.replaceRange("(t)", { line: 2, ch: 3 });'); u = await ui();
  check('a change turns them on', u.save === 'on' && u.saveas === 'on' && u.commit === 'on', u);
  await p.click('#gex-savebtn');
  const mn = await p.evaluate(() => { const m = document.getElementById('gex-menu').getBoundingClientRect(), b = document.getElementById('gex-savebtn').getBoundingClientRect();
    return { items: [...document.querySelectorAll('#gex-menu b')].map(x => x.textContent), above: m.bottom <= b.top && m.top > 0, right: Math.abs(m.right - b.right) < 2 }; });
  check('Save opens a menu above it: Save, Save as, Commit to job', JSON.stringify(mn.items) === '["Save","Save as\u2026","Commit to job"]' && mn.above && mn.right, mn);
  await p.screenshot({ path: path.join(OUT, 'editor-savemenu.png') });
  await p.keyboard.press('Escape');
  check('Escape closes the Save menu', !(await p.locator('#gex-menu').isVisible()) && await p.locator('#gref-root').isVisible());
  await p.click('#gex-view'); u = await ui();
  check('back in View the edit is kept and can be saved', u.view && u.save === 'on' && /G54\(t\)/.test(await cmv()), u);
  await p.click('#gex-editon'); await cm('cm.undo(); cm.setCursor({ line: 0, ch: 0 });'); u = await ui();
  check('undoing it turns them off again', u.save === 'disabled' && u.commit === 'disabled', u);
  // the Explorer numbers lines as ncSender's copy does, which has one more line here
  await cm('cm.setCursor({ line: 9, ch: 0 });'); await p.waitForTimeout(150);
  check('the Explorer button uses the running copy\u2019s line number', /grefOpenInNavigator\(10\)/.test(await p.innerHTML('#gref-exout')));
  await p.evaluate(() => { grefSwitchTab('reference'); grefExplainLineNum('11'); }); await p.waitForTimeout(200);
  check('and the Explorer\u2019s line 11 is line 10 of the original', (await cm('return cm.getCursor().line;')) === 9, await cm('return cm.getCursor().line;'));
  const opened = await cmv();
  check('edits the original file, not the copy another plugin changed', opened === RAW.replace(/\r\n/g, '\n'), opened.slice(0, 80));
  check('says another plugin changed the running copy', /Another plugin changed/.test(await p.textContent('#gex-note')));
  check('G-code is coloured', await p.locator('#gex-slot .cm-gx-rapid').count() > 0 && await p.locator('#gex-slot .cm-gx-feed').count() > 0);
  check('file name shown', (await p.textContent('#gex-name')).startsWith('fixture.nc'));
  await p.screenshot({ path: path.join(OUT, 'editor-landscape.png') });

  // ---- definitions follow the cursor ----
  await cm('cm.focus(); cm.setCursor({ line: 5, ch: 0 });'); await p.waitForTimeout(200);
  check('definitions follow the cursor (G4 line)', /G4/.test(await p.textContent('#gref-exout')) && /Dwell|wait/i.test(await p.textContent('#gref-exout')));

  // ---- problems ----
  await p.click('.gex-ptab:has-text("Problems")'); await p.waitForTimeout(150);
  const probs = await p.textContent('#gex-pbody');
  check('problem: G4 P500 waits 500 seconds', /Wait of 500 seconds/.test(probs), probs.slice(0, 200));
  check('problem: rapid into uncut material (G0 Z-2)', /Rapid move into uncut material/.test(probs));
  await p.click('.gex-fix'); await p.waitForTimeout(300);
  check('quick fix changes P500 to P0.5', (await cm('return cm.getLine(5);')) === 'G4 P0.5');
  await p.click('.gex-ptab:has-text("Changes")'); await p.waitForTimeout(150);
  check('Changes lists the edit', /G4 P500/.test(await p.textContent('#gex-pbody')) && /G4 P0\.5/.test(await p.textContent('#gex-pbody')));
  check('marked as not saved', /not saved/.test(await p.textContent('#gex-dirty')));

  // ---- typing: no jog keys reach ncSender ----
  const snap = await cmv();
  await cm('cm.focus(); cm.setCursor({ line: 16, ch: 3 });');
  await p.keyboard.press('Enter');
  await p.keyboard.type('G0 X1 Y-1');
  for (const k of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End']) await p.keyboard.press(k);
  await p.waitForTimeout(200);
  const jk = await p.evaluate(() => window.__jogKeys.slice());
  check('typing and arrow keys never reach ncSender\u2019s jog keys', jk.length === 0 && jogs === 0, { jk, jogs });
  check('typed text is in the file', (await cm('return cm.getLine(17);')) === 'G0 X1 Y-1');
  await p.keyboard.press('Escape'); // closes the suggestion list if open
  await cm('cm.setValue(a);', snap);

  // ---- touch keys ----
  await p.click('#gex-keysbtn'); await p.waitForTimeout(100);
  const sp = await p.evaluate(() => { const s = document.querySelector('.gex-key.space').getBoundingClientRect(), g = document.querySelector('.gex-key[data-k="G"]').getBoundingClientRect(); return [s.width, g.width]; });
  check('touch keys: Space bar is the widest key', sp[0] > sp[1] * 6, sp);
  await cm('cm.focus(); cm.setCursor({ line: 2, ch: 3 });');
  await p.click('.gex-key[data-k=" "]'); await p.click('.gex-key[data-k="G"]'); await p.click('.gex-key[data-k="4"]'); await p.click('.gex-key[data-k="0"]');
  await p.waitForTimeout(100);
  check('touch keys type into the line', (await cm('return cm.getLine(2);')) === 'G54 G40', await cm('return cm.getLine(2);'));
  await p.keyboard.press('Escape');
  await cm('cm.setValue(a);', snap);
  await p.click('#gex-keysbtn');

  // ---- find and replace ----
  await cm('cm.focus();');
  await p.keyboard.press('Control+h'); await p.waitForTimeout(150);
  await p.fill('#gex-fq', 'F1016'); await p.waitForTimeout(150);
  check('find counts matches', /3 found|of 3/.test(await p.textContent('#gex-fc')), await p.textContent('#gex-fc'));
  await p.fill('#gex-fr', 'F900');
  await p.click('#gex-repall'); await p.waitForTimeout(200);
  const afterRep = await cmv();
  check('Replace all', !/F1016/.test(afterRep) && (afterRep.match(/F900/g) || []).length === 3);
  await cm('cm.undo();');
  check('one Undo takes the whole replace back', ((await cmv()).match(/F1016/g) || []).length === 3);
  await p.fill('#gex-fq', 'F1'); await p.click('[data-tog="word"]'); await p.waitForTimeout(100);
  check('whole word: F1 doesn\u2019t match F1016', /not found/.test(await p.textContent('#gex-fc')), await p.textContent('#gex-fc'));
  await p.click('[data-tog="word"]');
  const closedBefore = await p.evaluate(() => window.__closedByEscape);
  await p.focus('#gex-fq'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  check('Escape closes find, not the dialog', !(await p.locator('#gex-find').isVisible()) &&
    (await p.evaluate(() => window.__closedByEscape)) === closedBefore && await p.locator('#gref-root').isVisible());

  // ---- Save: backup, then the file (same line endings), then load ----
  posts.length = 0;
  await pick('save'); await p.waitForTimeout(200);
  check('Save shows what changed first', /Save over fixture\.nc/.test(await p.textContent('#gex-modal')) && /P0\.5/.test(await p.textContent('#gex-modal')));
  await p.click('#gex-dosave'); await p.waitForTimeout(600);
  const urls = posts.map(x => x.url + (x.body.path ? ':' + x.body.path.replace(/\d{8}-\d{6}-\d{3}/, 'STAMP') : ''));
  const H = '.gcode-explorer/history/jobs/fixture.nc/';
  check('Save: old version to History, then the file, then load', JSON.stringify(urls) === JSON.stringify(['/api/gcode-files/file/save:' + H + 'STAMP.nc',
    '/api/gcode-files/file/save:' + H + 'index.json', '/api/gcode-files/file/save:jobs/fixture.nc', '/api/gcode-files/load:jobs/fixture.nc']), urls);
  const idx = JSON.parse(files[H + 'index.json'] || '[]');
  check('History keeps the old file', idx.length === 1 && files[H + idx[0].file] === RAW, idx);
  check('saved file keeps Windows line endings', /G4 P0\.5\r\nG0 Z5/.test(files['jobs/fixture.nc']) && !/[^\r]\n/.test(files['jobs/fixture.nc']));
  check('shown as saved', /^Saved$/.test(await p.textContent('#gex-dirty')));

  // ---- Save notices a newer copy on ncSender ----
  files['jobs/fixture.nc'] = files['jobs/fixture.nc'].replace('M30', 'M30 (changed elsewhere)');
  await cm('cm.replaceRange("(note)\\n", { line: 0, ch: 0 });');
  posts.length = 0;
  await pick('save'); await p.click('#gex-dosave'); await p.waitForTimeout(400);
  check('warns when the file changed on ncSender meanwhile', /changed on ncSender/.test(await p.textContent('#gex-modal')) && posts.length === 0, posts);
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  check('Escape closes the box, not the dialog', !(await p.locator('#gex-modal').isVisible()) && await p.locator('#gref-root').isVisible());

  // ---- Commit to job ----
  posts.length = 0;
  await pick('commit'); await p.click('#gex-docommit'); await p.waitForTimeout(400);
  const lt = posts.find(x => x.url === '/api/gcode-files/load-temp');
  check('Commit loads the text as the job, file untouched', lt && lt.body.sourceFile === 'jobs/fixture.nc' && lt.body.filename === 'fixture.nc' &&
    /^\(note\)\r\n/.test(lt.body.content) && !posts.some(x => x.url.endsWith('/file/save')), posts);

  // ---- Save as ----
  posts.length = 0;
  await pick('saveas'); await p.waitForTimeout(400);
  check('Save as lists ncSender\u2019s folders', await p.locator('.gex-fold').count() === 2);
  const nh = await p.evaluate(() => document.getElementById('gex-saname').getBoundingClientRect().height);
  check('Save as: the file name box is one line high', nh < 48, nh);
  await p.fill('#gex-saname', 'fixture'); await p.click('#gex-dosaveas'); await p.waitForTimeout(150);
  check('Save as asks before replacing a file', /already exists/.test(await p.textContent('#gex-samsg')) && posts.length === 0);
  await p.fill('#gex-saname', 'fixture-v2'); await p.click('#gex-dosaveas'); await p.waitForTimeout(500);
  const sa = posts.map(x => x.url + ':' + x.body.path);
  check('Save as: adds .nc, saves in the folder and loads it', JSON.stringify(sa) === JSON.stringify(['/api/gcode-files/file/save:jobs/fixture-v2.nc', '/api/gcode-files/load:jobs/fixture-v2.nc']), sa);
  check('now editing the new file', (await p.textContent('#gex-name')).startsWith('fixture-v2.nc'));

  // ---- Run from line: only when the editor holds what ncSender runs ----
  check('Run from line ready after Save as (editor = job)', !(await p.locator('#gex-run').isDisabled()));
  await cm('cm.replaceRange("(x)\\n", { line: 0, ch: 0 });'); await p.waitForTimeout(100);
  check('Run from line off while there are edits ncSender doesn\u2019t have', await p.locator('#gex-run').isDisabled());
  await cm('cm.undo();'); await p.waitForTimeout(100);
  check('a file just saved: Save, Save as and Commit are off again', (u = await ui()).save === 'disabled' && u.saveas === 'disabled' && u.commit === 'disabled', u);

  // ---- History: Compare and Restore ----
  // save twice more so there are versions
  for (const tag of ['(v3)', '(v4)']) {
    await cm('cm.replaceRange(a + "\\n", { line: 0, ch: 0 });', tag);
    await pick('save'); await p.click('#gex-dosave'); await p.waitForTimeout(500);
  }
  await p.click('.gex-ptab:has-text("History")'); await p.waitForTimeout(400);
  check('History lists earlier saves', await p.locator('#gex-pbody .gex-vrow').count() === 2, await p.locator('#gex-pbody .gex-vrow').count());
  await p.click('#gex-pbody .gex-vrow >> nth=1 >> text=Compare'); await p.waitForTimeout(300);
  check('Compare shows what changed since that version', /\(v3\)/.test(await p.textContent('#gex-histcmp')) && /\(v4\)/.test(await p.textContent('#gex-histcmp')));
  await p.click('#gex-pbody .gex-vrow >> nth=1 >> text=Restore'); await p.waitForTimeout(300);
  check('Restore puts that version in the editor (not saved yet)', !/\(v3\)|\(v4\)/.test(await cmv()) && /not saved/.test(await p.textContent('#gex-dirty')));
  await cm('cm.undo();');
  check('and Undo takes the restore back', /^\(v4\)\n\(v3\)/.test(await cmv()));

  // ---- Tools ----
  const tool = async (id, vals) => {
    await p.click('#gex-toolsbtn'); await p.click(`.gex-mi[onclick*="${id}"]`); await p.waitForTimeout(150);
    for (const [k, v] of Object.entries(vals || {})) await p.fill(`#gex-modal .gex-num[data-f="${k}"]`, String(v));
    await p.waitForTimeout(150);
    const label = await p.textContent('#gex-toolgo');
    await p.click('#gex-toolgo'); await p.waitForTimeout(200);
    return label;
  };
  await cm('cm.setCursor({ line: 0, ch: 0 });');
  let lbl = await tool('feed', { pct: 50 });
  let v = await cmv();
  check('Tools: scale feeds shows the count, then changes them', /Change 4 lines/.test(lbl) && /F254(?!\d)/.test(v) && /F508(?!\d)/.test(v) && !/F1016/.test(v), lbl);
  await cm('cm.undo();');
  lbl = await tool('zshift', { dz: -0.2 });
  v = await cmv();
  check('Tools: shift cut depths moves only cutting Z below 0', /G1 Z-0\.581 F508/.test(v) && /G0 Z-2(?!\.)/.test(v) && /G0 Z5\.000/.test(v), lbl);
  await cm('cm.undo();');
  await cm('cm.replaceRange("(MSG, keep me)\\n(drop me)\\nN10 G0 X1 ; and me\\n", { line: 0, ch: 0 });');
  await tool('strip'); v = await cmv();
  check('Tools: remove comments keeps (MSG, ...) lines', /^\(MSG, keep me\)\nN10 G0 X1\n/.test(v) && !/drop me/.test(v), v.slice(0, 60));
  await tool('nums'); check('Tools: remove line numbers', /^\(MSG, keep me\)\nG0 X1\n/.test(await cmv()));
  await cm('cm.undo(); cm.undo(); cm.undo();');
  await cm('cm.setValue("G20 G90\\nG1 X1 Y0.5 Z-0.0625 F40\\nG21\\nG1 X10");');
  await tool('units'); v = await cmv();
  check('Tools: inches to mm converts only the inch lines', v === 'G21 G90\nG1 X25.4 Y12.7 Z-1.588 F1016\nG21\nG1 X10', v);
  await cm('cm.setValue("G21\\nG1 X1.234567 Y2.5 F100");');
  await tool('round', { dec: 2 }); check('Tools: round decimals', (await cmv()) === 'G21\nG1 X1.23 Y2.5 F100', await cmv());
  await cm('cm.setValue("G21\\nG1 X1.234567 Y2.5 F100");');
  await cm('cm.setSelection({ line: 0, ch: 0 }, { line: 1, ch: 3 });');
  await p.click('#gex-toolsbtn'); await p.click('.gex-mi[onclick*="round"]'); await p.waitForTimeout(150);
  check('Tools work on the selected lines when lines are selected', /2 selected lines/.test(await p.textContent('#gex-modal')));
  await p.keyboard.press('Escape');
  check('Escape closes the tool box', !(await p.locator('#gex-modal').isVisible()));
  await cm('cm.undo(); cm.undo(); cm.undo(); cm.undo(); cm.undo(); cm.undo();');
  await p.click('#gex-editon'); // no-op
  await p.evaluate(() => grefEdReload(true)); await p.waitForTimeout(700);

  // ---- a tool's list scrolls through every change ----
  await cm('const L = ["G21 M4 S1000"]; for (let i = 0; i < 3000; i++) L.push("G1 X" + i + " S" + (i % 2 ? 0 : 1000)); cm.setValue(L.join("\\n")); cm.setCursor({ line: 0, ch: 0 });');
  await p.click('#gex-toolsbtn'); await p.click('.gex-mi[onclick*="spindle"]'); await p.waitForTimeout(300);
  let rows0 = await p.locator('#gex-chlist .gex-chrow').count();
  for (let k = 0; k < 20; k++) { await p.evaluate(() => { const l = document.getElementById('gex-chlist'); l.scrollTop = l.scrollHeight; l.dispatchEvent(new Event('scroll')); }); await p.waitForTimeout(30); }
  const rowsAll = await p.locator('#gex-chlist .gex-chrow').count();
  const lastRow = await p.textContent('#gex-chlist .gex-chrow >> nth=-1');
  check('tool list: starts short, then scrolls through every change', rows0 === 200 && rowsAll === 1501 && /^3000G1 X2998 S1000/.test(lastRow.trim()), { rows0, rowsAll, lastRow });
  check('tool list: the changed part is marked', (await p.textContent('#gex-chlist .gex-dl.plus mark >> nth=0')) === 'S18000');
  await p.click('#gex-chlist .gex-chrow >> nth=5'); await p.waitForTimeout(100);
  check('tool list: tapping a change shows it in the file', (await cm('return cm.getCursor().line;')) === 9);
  await p.keyboard.press('Escape');
  await p.evaluate(() => grefEdReload(true)); await p.waitForTimeout(700);

  // ---- Insert and your snippets ----
  await cm('cm.setCursor({ line: 2, ch: 0 });');
  await p.click('#gex-insbtn'); await p.waitForTimeout(300);
  check('Insert menu says the units', /in mm/.test(await p.textContent('#gex-menu')));
  const mp = await p.evaluate(() => [document.getElementById('gex-menu').getBoundingClientRect().top, document.getElementById('gex-insbtn').getBoundingClientRect().bottom]);
  check('the menu opens just under its button', mp[0] >= mp[1] && mp[0] - mp[1] < 12, mp);
  await p.click('.gex-mi:has-text("Lift to safe height")'); await p.waitForTimeout(100);
  check('Insert: lift to ncSender\u2019s safe height, below the cursor line', (await cm('return cm.getLine(3);')) === 'G53 G0 Z-5', await cm('return cm.getLine(3);'));
  await cm('cm.setSelection({ line: 3, ch: 0 }, { line: 4, ch: 2 });');
  await p.click('#gex-insbtn'); await p.waitForTimeout(200); await p.click('.gex-mlink'); await p.waitForTimeout(300);
  await p.fill('#gex-snipname', 'Lift then park');
  await p.click('#gex-modal button:has-text("Add snippet")'); await p.waitForTimeout(500);
  const ps = puts[puts.length - 1] || {};
  check('your snippet is saved with the plugin settings, keeping the others', ps.terminalLookup === true && ps.snippets && ps.snippets[0].name === 'Lift then park' &&
    /^G53 G0 Z-5\n./.test(ps.snippets[0].text) && ps.snippets[0].text.split('\n').length === 2, ps);
  await p.click('#gex-modal button:has-text("Done")');
  await cm('cm.setCursor({ line: 0, ch: 0 });');
  await p.click('#gex-insbtn'); await p.waitForTimeout(200);
  await p.click('.gex-mi:has-text("Lift then park")'); await p.waitForTimeout(100);
  check('your snippet is in Insert', (await cm('return cm.getLine(1) + "\\n" + cm.getLine(2);')) === ps.snippets[0].text);
  await p.click('#gex-insbtn'); await p.waitForTimeout(100); await p.mouse.click(5, 300); await p.waitForTimeout(100);
  check('a tap outside closes the menu', !(await p.locator('#gex-menu').isVisible()));
  await p.evaluate(() => grefEdReload(true)); await p.waitForTimeout(700);

  // ---- Outline and folding ----
  await cm('cm.setValue(a);', ['(Program)', 'G21 G90', '', '(2D Contour1)', 'T1 M6', 'S18000 M3', 'G0 X0 Y0', 'G1 Z-1 F300', 'G1 X10', '', '(Drill1)', 'T2 M6', 'G1 Z-3', 'G0 Z5', 'M30'].join('\n'));
  await p.waitForTimeout(600);
  await p.click('.gex-ptab:has-text("Outline")'); await p.waitForTimeout(150);
  const ol = await p.$$eval('#gex-pbody .gex-oline', els => els.map(e => e.textContent));
  check('Outline: headings and tool changes', ol.length === 3 && /T12D Contour1/.test(ol[1]) && /T2Drill1/.test(ol[2]), ol);
  await cm('cm.setCursor({ line: 0, ch: 0 });');
  await p.click('#gex-pbody button:has-text("Next tool change")');
  check('next tool change', (await cm('return cm.getCursor().line;')) === 3);
  await p.click('#gex-pbody button:has-text("Next tool change")');
  check('and the one after', (await cm('return cm.getCursor().line;')) === 10);
  await p.click('#gex-pbody button:has-text("Fold all")'); await p.waitForTimeout(100);
  check('fold by operation', await p.locator('#gex-slot .CodeMirror-foldmarker').count() === 3, await p.locator('#gex-slot .CodeMirror-foldmarker').count());
  await p.click('#gex-pbody button:has-text("Unfold all")');

  // ---- Preview and the travel check ----
  await p.waitForTimeout(400);
  const ink = await p.evaluate(() => { const c = document.getElementById('gex-pvcv'), g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; });
  check('preview draws the moves', ink > 200, ink);
  // zoom and pan, on a 100 x 50 outline with a 0.5 mm square in it
  const M = () => p.evaluate(() => { const c = document.getElementById('gex-pvcv').getBoundingClientRect(); return { x: c.x, y: c.y, w: c.width, h: c.height, fit: document.getElementById('gex-pvfit').style.visibility === 'hidden' }; });
  const shot = () => p.evaluate(() => document.getElementById('gex-pvcv').toDataURL());
  await cm('cm.setValue(a);', ['G21 G90', 'G0 X0 Y0', 'G1 X100 F900', 'G1 Y50', 'G1 X0', 'G1 Y0', 'G0 X40 Y20', 'G1 X40.5', 'G1 Y20.5', 'G1 X40', 'G1 Y20'].join('\n')); await p.waitForTimeout(700);
  let m = await M(); const whole = await shot();
  // where job point (x, y) is when the whole 100 x 50 job shows
  const k0 = Math.min((m.w - 28) / 100, (m.h - 28) / 50), sx = x => m.x + m.w / 2 + (x - 50) * k0, sy = y => m.y + m.h / 2 - (y - 25) * k0;
  check('preview: starts on the whole job', m.fit);
  // browsers report the wheel's position in whole pixels, so point at one
  const zx = Math.round(sx(40.25)), zy = Math.round(sy(20.25)), jx = 50 + (zx - m.x - m.w / 2) / k0, jy = 25 - (zy - m.y - m.h / 2) / k0;
  await p.mouse.move(zx, zy);
  for (let i = 0; i < 14; i++) await p.mouse.wheel(0, -120);
  await p.waitForTimeout(150);
  check('preview: the wheel zooms in and Fit appears', !(await M()).fit && (await shot()) !== whole);
  // the pocket's right side (line 9) is now well to the right of the pointer: tap it
  const kz = k0 * Math.exp(14 * 0.24);
  await p.mouse.click(zx + (40.5 - jx) * kz, zy - (20.25 - jy) * kz); await p.waitForTimeout(150);
  check('preview: it zooms at the pointer, and a tap picks the move there', (await cm('return cm.getCursor().line;')) === 8, await cm('return cm.getCursor().line;'));
  let before = await shot();
  await p.mouse.move(m.x + m.w / 2, m.y + m.h / 2); await p.mouse.down(); await p.mouse.move(m.x + m.w / 2 + 90, m.y + m.h / 2 + 30, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(150);
  check('preview: dragging moves the map, not the cursor', (await shot()) !== before && (await cm('return cm.getCursor().line;')) === 8);
  before = await shot();
  await cm('cm.setCursor({ line: 3, ch: 0 });'); await p.waitForTimeout(150);
  check('preview: zoomed in, a line out of sight is brought in', (await shot()) !== before && !(await M()).fit);
  await p.click('#gex-pvfit'); await cm('cm.setCursor({ line: 0, ch: 0 });'); await p.waitForTimeout(150);
  check('preview: Fit shows the whole job again', (await M()).fit && (await shot()) === whole);
  // two fingers
  const cdp = await p.context().newCDPSession(p);
  const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
  const mx = m.x + m.w / 2, my = m.y + m.h / 2;
  const pinch = async (a, z) => { await T('touchStart', [[mx - a, my]]); await T('touchStart', [[mx - a, my], [mx + a, my]]);
    for (let i = 1; i <= 6; i++) { const d = a + (z - a) * i / 6; await T('touchMove', [[mx - d, my], [mx + d, my]]); } await T('touchEnd', []); await p.waitForTimeout(150); };
  await pinch(30, 120);
  check('preview: spreading two fingers zooms in', !(await M()).fit && (await shot()) !== whole && (await cm('return cm.getCursor().line;')) === 0);
  await pinch(150, 20);
  check('preview: pinching out stops at the whole job', (await M()).fit && (await shot()) === whole);
  await cm('cm.undo();'); await p.waitForTimeout(600);
  check('travel check: fits from the current work zero', /fits the machine/.test(await p.textContent('#gex-travel')), await p.textContent('#gex-travel'));
  wco = '-5,-300,-20';
  await p.evaluate(() => new Promise(r => setTimeout(r, 5200)));
  await cm('cm.replaceRange(" ", { line: 0, ch: 0 });'); await p.waitForTimeout(800);
  check('travel check: says which axis goes past the end', /X goes 5 mm past the end/.test(await p.textContent('#gex-travel')), await p.textContent('#gex-travel'));
  wco = '-400,-300,-20';
  await p.click('#gex-pvtog'); await p.waitForTimeout(100);
  check('preview hides', !(await p.locator('#gex-pvcv').isVisible()) && (await p.evaluate(() => localStorage.getItem('gex-preview'))) === '0');
  await p.click('#gex-pvtog');
  await p.evaluate(() => grefEdReload(true)); await p.waitForTimeout(700);

  // ---- locked while a job runs ----
  job.status = 'running';
  await p.waitForTimeout(3000);
  const lock = await p.evaluate(() => ({ ro: document.querySelector('#gex-slot .CodeMirror').CodeMirror.getOption('readOnly'),
    note: document.getElementById('gex-note').textContent, commit: document.getElementById('gex-savebtn').disabled }));
  check('locked while a job runs', lock.ro === true && /job is running/.test(lock.note) && lock.commit, lock);
  job.status = 'completed';
  await p.waitForTimeout(3000);
  check('unlocked when it ends', (await cm('return cm.getOption("readOnly");')) === false);

  // ---- ncSender loads another file: shown in View; the same name re-posted: refreshed on reopen ----
  const was = Object.assign({}, job);
  Object.assign(job, { filename: 'other.nc', sourceFile: 'other.nc', isTemporary: false });
  await p.waitForTimeout(3200);
  check('another file loaded in ncSender opens in View', (await p.textContent('#gex-name')).startsWith('other.nc') && (await ui()).view, await ui());
  files['other.nc'] = 'G20\nM30\n';
  await p.evaluate(() => { const r = document.getElementById('gref-root'), f = r.cloneNode(false), par = r.parentNode; par.appendChild(f); window.__gcodeExplorer.adopt(f, {}); });
  await p.waitForTimeout(500);
  check('reopening shows the new contents of a re-posted file', (await cmv()) === 'G20\nM30\n', await cmv());
  Object.assign(job, was); await p.waitForTimeout(3200);
  await p.click('#gex-editon');

  // ---- portrait ----
  await p.setViewportSize({ width: 1080, height: 1920 }); await p.waitForTimeout(300);
  const pl = await p.evaluate(() => { const l = document.getElementById('gref-leftpane').getBoundingClientRect(), r = document.getElementById('gex-ptabs').getBoundingClientRect(); return { ly: l.y, lh: l.height, ry: r.y }; });
  const slotH = () => p.evaluate(() => document.getElementById('gex-slot').getBoundingClientRect().height);
  await cm('cm.setCursor({ line: 0, ch: 0 });'); const h0 = await slotH();
  await cm('cm.replaceRange("(a longer status)\\n", { line: 0, ch: 0 }); cm.execCommand("selectAll");'); await p.waitForTimeout(700);
  check('portrait: a longer status never changes the code panel\u2019s height', (await slotH()) === h0, [h0, await slotH()]);
  await cm('cm.undo();'); await p.waitForTimeout(600);
  check('portrait: editor above the definitions', pl.ry > pl.ly + pl.lh - 2 && pl.lh > 800, pl);
  await p.screenshot({ path: path.join(OUT, 'editor-portrait.png') });

  // ---- a big file in the scratch pad ----
  await p.evaluate(() => grefSetSrc('paste')); await p.waitForTimeout(300);
  const big = await p.evaluate(() => {
    const lines = []; for (let i = 0; i < 100000; i++) lines.push('G1 X' + (i % 400) + '.125 Y' + (i % 300) + '.5 F' + (i % 7 ? 1200 : 900));
    const cm = document.querySelector('#gex-slot .CodeMirror').CodeMirror;
    const t0 = performance.now(); cm.setValue(lines.join('\n')); const t1 = performance.now();
    return { open: Math.round(t1 - t0) };
  });
  await cm('cm.focus();'); await p.keyboard.press('Control+f'); const t0 = Date.now();
  await p.fill('#gex-fq', 'F900'); await p.waitForTimeout(50);
  const fc = await p.textContent('#gex-fc'); const ft = Date.now() - t0;
  check('100,000 lines open fast', big.open < 2000, big);
  check('and search fast', /14286/.test(fc) && ft < 2500, { fc, ft });
  await p.keyboard.press('Escape');

  // ---- back to View ----
  await p.evaluate(() => grefSetSrc('file'));
  await p.click('#gex-view'); await p.waitForTimeout(800);
  check('View again: same editor, read-only', (await cm('return cm.getOption("readOnly");')) === true && await p.locator('#gex-slot .CodeMirror').count() === 1);

  // ---- Run from line hands over to the Explorer's check; nothing starts by itself ----
  await cm('cm.setCursor({ line: 10, ch: 0 });');
  check('Run from line names the cursor line', /Run from line 11/.test(await p.textContent('#gex-run')) && !(await p.locator('#gex-run').isDisabled()));
  await p.click('#gex-run');
  await p.waitForFunction(() => { const x = document.getElementById('gn-sfl-panel'); return x && x.style.display !== 'none'; }, null, { timeout: 15000 }).catch(() => {});
  check('Run from line opens the Explorer’s start-from-line check at that line', analyzed[analyzed.length - 1] === 11 && started === 0, { analyzed, started });
  await p.screenshot({ path: path.join(OUT, 'editor-run.png') });

  check('no page errors', errors.length === 0, errors);
  console.log(failed ? failed + ' FAILED' : 'ALL PASSED');
  process.exitCode = failed ? 1 : 0;
  await b.close(); server.close();
})().catch(e => { console.error(e); process.exitCode = 1; server.close(); process.exit(1); });
