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
const posts = []; let jogs = 0;
const settings = { unitsPreference: 'metric', safeZHeight: -5, keyboardBindings: {} };
const halSettings = {}; [0, 1, 22, 32, 110, 130].forEach(n => halSettings[n] = { id: n, name: 'S' + n, value: 1 });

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
  if (u.pathname === '/api/gcode-files/current/download') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end(TRANSFORMED); }
  if (u.pathname === '/api/gcode-job/status') return j({ jobLoaded: true, job });
  if (u.pathname === '/api/server-state') return j({ machineState: { WPos: '0,0,5', status: 'Idle' } });
  if (u.pathname === '/api/send-command') { jogs++; return j({ success: true }); }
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
      if (u.pathname === '/api/gcode-files/load') { job.filename = b.path.split('/').pop(); job.sourceFile = b.path; job.isTemporary = false; }
      if (u.pathname === '/api/gcode-files/load-temp') { job.filename = b.filename; job.sourceFile = b.sourceFile || null; job.isTemporary = true; }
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
  check('View mode has an Edit button', await p.locator('#gref-editbtn').isVisible());
  await p.click('#gref-editbtn');
  await p.waitForSelector('#gex-slot .CodeMirror', { timeout: 5000 });
  await p.waitForTimeout(600);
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
  await p.click('#gex-save'); await p.waitForTimeout(200);
  check('Save shows what changed first', /Save over fixture\.nc/.test(await p.textContent('#gex-modal')) && /P0\.5/.test(await p.textContent('#gex-modal')));
  await p.click('#gex-dosave'); await p.waitForTimeout(600);
  const urls = posts.map(x => x.url + (x.body.path ? ':' + x.body.path : ''));
  check('Save: backup, file, then load', JSON.stringify(urls) === JSON.stringify(['/api/gcode-files/file/save:.gcode-explorer/backup/jobs/fixture.nc',
    '/api/gcode-files/file/save:jobs/fixture.nc', '/api/gcode-files/load:jobs/fixture.nc']), urls);
  check('backup is the old file', files['.gcode-explorer/backup/jobs/fixture.nc'] === RAW);
  check('saved file keeps Windows line endings', /G4 P0\.5\r\nG0 Z5/.test(files['jobs/fixture.nc']) && !/[^\r]\n/.test(files['jobs/fixture.nc']));
  check('shown as saved', /^Saved$/.test(await p.textContent('#gex-dirty')));

  // ---- Save notices a newer copy on ncSender ----
  files['jobs/fixture.nc'] = files['jobs/fixture.nc'].replace('M30', 'M30 (changed elsewhere)');
  await cm('cm.replaceRange("(note)\\n", { line: 0, ch: 0 });');
  posts.length = 0;
  await p.click('#gex-save'); await p.click('#gex-dosave'); await p.waitForTimeout(400);
  check('warns when the file changed on ncSender meanwhile', /changed on ncSender/.test(await p.textContent('#gex-modal')) && posts.length === 0, posts);
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  check('Escape closes the box, not the dialog', !(await p.locator('#gex-modal').isVisible()) && await p.locator('#gref-root').isVisible());

  // ---- Commit to job ----
  posts.length = 0;
  await p.click('#gex-commit'); await p.click('#gex-docommit'); await p.waitForTimeout(400);
  const lt = posts.find(x => x.url === '/api/gcode-files/load-temp');
  check('Commit loads the text as the job, file untouched', lt && lt.body.sourceFile === 'jobs/fixture.nc' && lt.body.filename === 'fixture.nc' &&
    /^\(note\)\r\n/.test(lt.body.content) && !posts.some(x => x.url.endsWith('/file/save')), posts);

  // ---- Save as ----
  posts.length = 0;
  await p.click('#gex-saveas'); await p.waitForTimeout(400);
  check('Save as lists ncSender\u2019s folders', await p.locator('.gex-fold').count() === 2);
  await p.fill('#gex-saname', 'fixture'); await p.click('#gex-dosaveas'); await p.waitForTimeout(150);
  check('Save as asks before replacing a file', /already exists/.test(await p.textContent('#gex-samsg')) && posts.length === 0);
  await p.fill('#gex-saname', 'fixture-v2'); await p.click('#gex-dosaveas'); await p.waitForTimeout(500);
  const sa = posts.map(x => x.url + ':' + x.body.path);
  check('Save as: adds .nc, saves in the folder and loads it', JSON.stringify(sa) === JSON.stringify(['/api/gcode-files/file/save:jobs/fixture-v2.nc', '/api/gcode-files/load:jobs/fixture-v2.nc']), sa);
  check('now editing the new file', (await p.textContent('#gex-name')).startsWith('fixture-v2.nc'));

  // ---- locked while a job runs ----
  job.status = 'running';
  await p.waitForTimeout(3000);
  const lock = await p.evaluate(() => ({ ro: document.querySelector('#gex-slot .CodeMirror').CodeMirror.getOption('readOnly'),
    note: document.getElementById('gex-note').textContent, commit: document.getElementById('gex-commit').disabled }));
  check('locked while a job runs', lock.ro === true && /job is running/.test(lock.note) && lock.commit, lock);
  job.status = 'completed';
  await p.waitForTimeout(3000);
  check('unlocked when it ends', (await cm('return cm.getOption("readOnly");')) === false);

  // ---- portrait ----
  await p.setViewportSize({ width: 1080, height: 1920 }); await p.waitForTimeout(300);
  const pl = await p.evaluate(() => { const l = document.getElementById('gref-leftpane').getBoundingClientRect(), r = document.getElementById('gex-ptabs').getBoundingClientRect(); return { ly: l.y, lh: l.height, ry: r.y }; });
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
  await p.click('.gex-seg button:has-text("View")'); await p.waitForTimeout(300);
  check('View mode is back', await p.locator('#gref-filelist').count() === 1 && await p.locator('#gex-slot').count() === 0);

  check('no page errors', errors.length === 0, errors);
  console.log(failed ? failed + ' FAILED' : 'ALL PASSED');
  process.exitCode = failed ? 1 : 0;
  await b.close(); server.close();
})().catch(e => { console.error(e); process.exitCode = 1; server.close(); process.exit(1); });
