// The README's screenshots, into .github/readme-images/ (fixed names, so a run
// replaces them). Exactly 1920x1080 or 1080x1920: ncSender's kiosk screen, one
// pixel per CSS pixel.
//
//   node build/build.mjs && node test/readme-shots.cjs
//
//   reference.png         Reference tab, landscape (via test/shots.cjs)
//   explorer.png          Explorer tab, landscape (via test/shots.cjs)
//   editor-landscape.png  G-code Editor, landscape, three lines explained
//   editor-tools.png      Scale feed rates listing its changes, landscape
//   editor-portrait.png   G-code Editor, portrait, preview and definitions
// Mostly landscape (less scrolling for readers), with one portrait shot to
// show the plugin works both ways.
//
// The job is a made-up three-tool sign in inches, the way a Fusion 360 post
// writes one; keep real customer files out of the repo.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path'); const http = require('http');
const { spawnSync } = require('child_process');

const REPO = path.resolve(__dirname, '..');
const OUT = path.join(REPO, '.github', 'readme-images'); fs.mkdirSync(OUT, { recursive: true });
const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'gex-readme-'));
const f4 = (v) => v.toFixed(4);

// ---- the job --------------------------------------------------------------
const L = ['(Shop sign)', '(T1 D=0.25 CR=0 - flat end mill)', '(T2 D=0.125 - 60 deg V-bit)', '(T3 D=0.125 CR=0 - flat end mill)',
  '(Stock: 12 x 5 x 0.75 in, zero at front left top)', 'G90 G94 G17', 'G20', 'G54', ''];
// 1. pocket the panel, zigzag
L.push('(2D Pocket1)', 'T1 M6', 'S18000 M3', 'G0 X1.0000 Y1.0000', 'G0 Z0.2000', 'G1 Z-0.0625 F20');
for (let r = 0, y = 1; y <= 4.0001; r++, y += 0.15) {
  L.push('G1 X' + f4(r % 2 ? 1 : 11) + ' Y' + f4(y) + ' F80');
  if (y + 0.15 <= 4.0001) L.push('G1 Y' + f4(y + 0.15));
}
L.push('G0 Z0.2000', '');
// 2. engrave strokes on the pocket floor: zigzag "letters" and a ring
L.push('(Engrave1)', 'T2 M6', 'S20000 M3');
for (let k = 0; k < 6; k++) {
  const x0 = 1.6 + k * 1.15;
  L.push('G0 X' + f4(x0) + ' Y1.6000', 'G0 Z0.1000', 'G1 Z-0.0900 F15');
  L.push('G1 X' + f4(x0 + 0.35) + ' Y3.4000 F40', 'G1 X' + f4(x0 + 0.7) + ' Y1.6000');
  if (k % 2) L.push('G1 X' + f4(x0 + 0.2) + ' Y2.4000', 'G1 X' + f4(x0 + 0.5));
  L.push('G0 Z0.1000');
}
L.push('G0 X9.4000 Y2.5000', 'G1 Z-0.0900 F15', 'G2 X9.4000 Y2.5000 I0.7500 J0.0000 F40', 'G0 Z0.2000', 'M5', 'G53 G0 Z0.', '');
// 3. cut the sign out: rounded rectangle, two passes
L.push('(2D Contour1)', 'T3 M6', 'S18000 M3', 'G0 X0.2500 Y-0.0625', 'G0 Z0.2000');
for (const z of [-0.4, -0.78]) {
  L.push('G1 Z' + f4(z) + ' F20', 'G1 X11.7500 F60', 'G3 X12.0625 Y0.2500 I0.0000 J0.3125', 'G1 Y4.7500',
    'G3 X11.7500 Y5.0625 I-0.3125 J0.0000', 'G1 X0.2500', 'G3 X-0.0625 Y4.7500 I0.0000 J-0.3125', 'G1 Y0.2500',
    'G3 X0.2500 Y-0.0625 I0.3125 J0.0000');
}
L.push('G0 Z0.2000', 'M5', 'G53 G0 Z0.', 'M30');
const FILE = L.join('\r\n') + '\r\n';
const NAME = 'shop-sign.nc';
const lineOf = (s, from = 0) => L.indexOf(s, from) + 1;
fs.writeFileSync(path.join(TMP, NAME), FILE);

// ---- Reference and Explorer through shots.cjs -----------------------------
const shots = (only, extra) => {
  const r = spawnSync(process.execPath, [path.join(__dirname, 'shots.cjs'), '--version', 'readme', '--only', only, '--landscape', '--scale', '1',
    '--out', TMP, '--file', path.join(TMP, NAME), '--units', 'imperial', ...extra], { stdio: 'inherit' });
  if (r.status) throw new Error('shots.cjs failed');
};
shots('reference', ['--search', 'probe']);
fs.copyFileSync(path.join(TMP, 'readme-reference.png'), path.join(OUT, 'reference.png'));
shots('explorer', ['--line', String(lineOf('G1 X' + f4(1.6 + 2 * 1.15 + 0.35) + ' Y3.4000 F40'))]);
fs.copyFileSync(path.join(TMP, 'readme-explorer.png'), path.join(OUT, 'explorer.png'));

// ---- the editor -----------------------------------------------------------
const cfg = fs.readFileSync(path.join(REPO, 'config.html'), 'utf8').split('__TOOL_MENU_LABEL__').join('G-code Explorer');
const THEME = fs.readFileSync(path.join(__dirname, 'e2e-editor.cjs'), 'utf8').match(/const THEME = `([\s\S]*?)`;/)[1];
const job = { filename: NAME, sourceFile: 'jobs/' + NAME, isTemporary: false, status: 'idle' };
const hal = {}; [0, 1, 22, 32, 110].forEach(n => hal[n] = { id: n, value: 1 });
hal[130] = { value: 800 }; hal[131] = { value: 600 }; hal[132] = { value: 100 };
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  const j = (o) => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
  if (u.pathname === '/api/settings') return j({ unitsPreference: 'imperial', safeZHeight: -5 });
  if (u.pathname === '/api/firmware') return j({ settings: hal, protocol: 'grblhal' });
  if (u.pathname === '/api/gcode-files/current/download') { res.writeHead(200); return res.end(FILE); }
  if (u.pathname === '/api/gcode-job/status') return j({ jobLoaded: true, job });
  if (u.pathname === '/api/server-state') return j({ machineState: { WPos: '0,0,5', WCO: '-700,-500,-60' } });
  if (u.pathname === '/api/gcode-files/file') return j({ content: FILE });
  if (u.pathname.endsWith('/settings')) return j({ snippets: [{ name: 'Vacuum on, wait', text: 'M7\nG4 P5' }] });
  if (u.pathname === '/api/plugins/com.cncdocs.gcode-reference/icon') {
    res.writeHead(200); return res.end(fs.readFileSync(path.join(REPO, u.searchParams.get('file') || 'icon.png')));
  }
  if (u.pathname.startsWith('/api/')) return j({});
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<!doctype html><html><head><meta charset="utf-8">' + THEME + '</head><body><div class="plugin-dialog-backdrop"><div class="plugin-dialog-container"><div class="plugin-dialog"><div class="plugin-dialog-header"><h3>x</h3><button class="close-button">X</button></div><div class="plugin-dialog-content" data-v-x id="content"></div></div></div></div></body></html>');
});

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch();
  const open = async (width, height, edit = true) => {
    const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await p.goto(base);
    await p.evaluate(h => { const c = document.getElementById('content'); c.innerHTML = h;
      c.querySelectorAll('script').forEach(o => { const n = document.createElement('script'); n.textContent = o.textContent; o.parentNode.replaceChild(n, o); }); }, cfg);
    await p.waitForTimeout(400); await p.evaluate(() => grefSwitchTab('explain')); await p.waitForTimeout(400);
    await p.waitForSelector('#gex-slot .CodeMirror'); await p.waitForTimeout(1200);
    if (edit) await p.click('#gex-editon');
    return p;
  };
  // select lines a..z (1-based) with the cursor at the start, scrolled so a few lines show above
  const select = (p, a, z) => p.evaluate(([a, z]) => {
    const cm = document.querySelector('#gex-slot .CodeMirror').CodeMirror; cm.focus();
    cm.setSelection({ line: z - 1, ch: cm.getLine(z - 1).length }, { line: a - 1, ch: 0 });
    cm.scrollTo(null, cm.heightAtLine(Math.max(0, a - 12), 'local'));
  }, [a, z]);
  const engrave = lineOf('(Engrave1)');

  let p = await open(1920, 1080);
  await select(p, engrave + 6, engrave + 8); await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(OUT, 'editor-landscape.png') });
  await p.evaluate(() => { const cm = document.querySelector('#gex-slot .CodeMirror').CodeMirror; cm.setCursor({ line: 15, ch: 0 }); });
  await p.click('#gex-toolsbtn'); await p.waitForTimeout(200);
  await p.click('.gex-mi[onclick*="feed"]'); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, 'editor-tools.png') });
  await p.close();

  p = await open(1080, 1920);
  await select(p, engrave + 6, engrave + 7); await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(OUT, 'editor-portrait.png') });
  await p.close();

  await b.close(); server.close();
  // shrink, as shots.cjs does, when pngquant is around
  for (const f of ['editor-landscape.png', 'editor-tools.png', 'editor-portrait.png']) {
    const r = spawnSync('pngquant', ['--force', '--skip-if-larger', '--ext', '.png', '--quality', '70-95', path.join(OUT, f)]);
    if (r.error) break;
  }
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log('wrote', OUT);
})();
