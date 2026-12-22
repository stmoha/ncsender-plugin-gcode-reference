    /* ================= G-code Editor (the G-code Editor tab) =================
       The build pastes this file into dialog-core.html's script (at
       EDITOR_JS), so it shares the dialog's state and helpers: explainLine,
       renderExplainOutput, modalAt, hlGcode's colours, apiBase, esc.

       View and Edit are the same screen. View (where a file opens) only makes
       the editor read-only and greys out the editing buttons; anything that
       would change the text goes through edNeed, which asks to turn editing on.

       CodeMirror 5 holds the file as it is on ncSender's disk, not the copy
       ncSender runs, because ncSender lets other plugins rewrite a file as it
       loads (onGcodeProgramLoad); saving that rewritten copy would bake their
       changes in, and they would run again on the next load. When the two
       differ, edFromJob / edToJob translate line numbers for the Explorer,
       which shows the running copy.

       If CodeMirror can't be loaded, ED.on goes off and renderExplain draws
       the plain, read-only list instead.

       CodeMirror is shipped unchanged from its npm release in vendor/ and
       fetched from ncSender's plugin-file address when the tab is first
       opened (the registry approves an unchanged npm file without reading it).

       ncSender endpoints used:
         GET  /api/gcode-job/status            job.filename, job.sourceFile, job.status, job.isTemporary
         GET  /api/gcode-files/file?path=      { content } of a stored file
         GET  /api/gcode-files/current/download  the copy ncSender runs
         GET  /api/gcode-files                 folder tree, for Save as
         POST /api/gcode-files/file/save       { path, content }
         POST /api/gcode-files/load            { path }  (load it as the job)
         POST /api/gcode-files/load-temp       { content, filename, sourceFile }  (Commit to job) */
    var ED_PLUGIN = 'com.cncdocs.gcode-reference';
    var ED_CM_VERSION = '5.65.21';
    var ED = {
      on: true, edit: { file: false, paste: true }, openTok: 0, opening: false, openKey: null, lib: null, CM: null, cm: null, wrap: null, libErr: '',
      src: 'file', docs: { file: null, paste: null },
      file: edNewFile(),
      panel: 'def', keys: false,
      find: { open: false, q: '', repl: '', cs: false, word: false, re: false, sel: false, range: null, count: 0, overlay: null },
      job: { locked: false, status: '', temp: false, source: null },
      lines: null, probs: [], hunks: [], marks: [], gmarks: [], timer: null, defTimer: null, poll: null, toastT: null
    };

    // src: the job's source as ncSender reports it; path: where Save writes (null: not a stored file);
    // jobCopy: the text ncSender runs (null: not known)
    function edNewFile() { return { status: 'idle', src: null, path: null, name: '', saved: '', eol: '\n', note: '', newer: null, err: '', jobCopy: null, stale: false }; }
    function edNorm(t) { return String(t).replace(/\r\n?/g, '\n'); }
    function edVersion() { return String(BUILD_ID).split('-')[0]; }
    function edFileUrl(f) {
      return apiBase() + '/api/plugins/' + ED_PLUGIN + '/icon?v=' + encodeURIComponent(edVersion()) + '&file=' + encodeURIComponent(f);
    }
    function edJson(r) { if (!r || !r.ok) throw new Error('ncSender answered ' + (r ? r.status : 'nothing')); return r.json(); }
    function edPost(url, body) {
      return fetch(apiBase() + url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { if (!r || !r.ok) throw new Error('ncSender answered ' + (r ? r.status : 'nothing')); return r; });
    }

    /* ---------------- loading CodeMirror ---------------- */
    function edLoadLib() {
      if (ED.lib) return ED.lib;
      var have = window.CodeMirror;
      if (have && /^5\./.test(have.version || '') && have.showHint && have.defineOption && have.prototype.foldCode) {
        ED.CM = have; edDefineMode(); edStyle(); return (ED.lib = Promise.resolve(have));
      }
      function get(f) {
        return fetch(edFileUrl(f)).then(function (r) {
          if (!r || !r.ok) throw new Error(f + ' is missing from the plugin (' + (r ? r.status : '?') + ')');
          return r.text();
        });
      }
      ED.lib = Promise.all([get('vendor/codemirror/lib/codemirror.js'), get('vendor/codemirror/addon/selection/active-line.js'),
                            get('vendor/codemirror/addon/hint/show-hint.js'), get('vendor/codemirror/lib/codemirror.css'),
                            get('vendor/codemirror/addon/hint/show-hint.css'), get('vendor/codemirror/addon/fold/foldcode.js'),
                            get('vendor/codemirror/addon/fold/foldgutter.js'), get('vendor/codemirror/addon/fold/foldgutter.css')])
        .then(function (got) {
          var css = document.createElement('style');
          css.id = 'gex-cm-lib-css';
          css.textContent = got[3] + '\n' + got[4] + '\n' + got[7];
          document.head.appendChild(css);
          // The page may have a module loader (define/exports); CodeMirror's
          // files would then register with it instead of setting the global.
          var saved = { define: window.define, exports: window.exports, module: window.module };
          try {
            window.define = undefined; window.exports = undefined; window.module = undefined;
            [got[0], got[1], got[2], got[5], got[6]].forEach(function (src) {
              var s = document.createElement('script');
              s.textContent = src;
              document.head.appendChild(s);
            });
          } finally {
            window.define = saved.define; window.exports = saved.exports; window.module = saved.module;
          }
          if (!window.CodeMirror) throw new Error('the editor did not start');
          ED.CM = window.CodeMirror;
          edDefineMode();
          edStyle();
          return ED.CM;
        })
        .catch(function (err) { ED.lib = null; ED.libErr = String(err && err.message || err); throw err; });
      return ED.lib;
    }

    // G-code colours: the same rules and colours as the View list (hlGcode)
    function edDefineMode() {
      var CM = ED.CM;
      if (CM.modes['gcode-explorer']) return;
      CM.defineMode('gcode-explorer', function () {
        return {
          token: function (stream) {
            var ch = stream.peek();
            if (ch === ';') { stream.skipToEnd(); return 'gx-comment'; }
            if (ch === '(') { if (!stream.match(/^\(.*?\)/)) stream.skipToEnd(); return 'gx-comment'; }
            var prev = stream.pos > 0 ? stream.string.charAt(stream.pos - 1) : '';
            if (/[A-Za-z]/.test(ch) && !/[A-Za-z]/.test(prev)) {
              for (var r = 0; r < GCODE_WORD_RULES.length; r++) {
                if (!GCODE_WORD_RULES[r][0].test(ch)) continue;
                if (stream.match(GCODE_WORD_RULES[r][1])) return 'gx-' + GCODE_WORD_RULES[r][2];
              }
            }
            stream.next();
            return null;
          }
        };
      });
    }

    function edStyle() {
      if (document.getElementById('gex-cm-css')) return;
      var c = '';
      Object.keys(GCODE_COLORS).forEach(function (k) {
        var s = GCODE_COLORS[k];
        c += '#gref-root .cm-gx-' + k + '{color:#' + s.c + (s.b ? ';font-weight:600' : '') + (s.i ? ';font-style:italic' : '') + '}';
      });
      var st = document.createElement('style');
      st.id = 'gex-cm-css';
      st.textContent = c +
        '#gref-root .CodeMirror{height:100%;background:var(--color-surface,#1a2027);color:var(--color-text-primary,#e8eaed);' +
        'font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:0.86rem;line-height:1.5}' +
        '#gref-root .CodeMirror-gutters{background:var(--color-surface-muted,#232a33);border-right:1px solid var(--color-border,#333a45)}' +
        '#gref-root .CodeMirror-linenumber{color:var(--color-text-secondary,#9aa4b2);padding:0 6px 0 4px}' +
        '#gref-root .CodeMirror-cursor{border-left:2px solid var(--color-text-primary,#e8eaed)}' +
        '#gref-root .CodeMirror-selected{background:rgba(96,165,250,0.22)}' +
        '#gref-root .CodeMirror-focused .CodeMirror-selected{background:rgba(96,165,250,0.32)}' +
        '#gref-root .CodeMirror-activeline-background{background:rgba(255,255,255,0.05)}' +
        '#gref-root .CodeMirror-activeline-gutter{background:rgba(255,255,255,0.07)}' +
        (IS_LIGHT ? '#gref-root .CodeMirror-activeline-background{background:rgba(0,0,0,0.05)}' : '') +
        '#gref-root .gex-spot{background:rgba(16,185,129,0.25)}' +
        '#gref-root .cm-gex-hit{background:rgba(245,176,65,0.32);border-radius:2px}' +
        '#gref-root .gex-gut-pb{width:16px}#gref-root .gex-gut-chg{width:5px}' +
        '#gref-root .gex-chg{width:3px;height:100%;min-height:1.2em;border-radius:2px;margin-left:1px}' +
        '#gref-root .gex-chg.mod{background:#60a5fa}#gref-root .gex-chg.add{background:#10b981}' +
        '#gref-root .gex-chg.del{width:0;height:0;min-height:0;border:4px solid transparent;border-left:5px solid #f87171;margin-top:1.1em}' +
        '#gref-root .gex-pbm{font-size:11px;line-height:1.5;text-align:center;cursor:pointer}' +
        '#gref-root .gex-pbm.err{color:#ff6b81}#gref-root .gex-pbm.warn{color:#e3b341}#gref-root .gex-pbm.info{color:#48dbfb}' +
        '#gref-root .gex-sq{text-decoration:underline wavy;text-underline-offset:2px;text-decoration-skip-ink:none}' +
        '#gref-root .gex-sq.err{text-decoration-color:#ff6b81}#gref-root .gex-sq.warn{text-decoration-color:#e3b341}' +
        '.CodeMirror-hints.gex-hints{z-index:100000;background:#1e252e;border:1px solid #424c5a;border-radius:7px;' +
        'box-shadow:0 10px 26px rgba(0,0,0,0.5);font-family:system-ui,-apple-system,sans-serif;font-size:13px;padding:4px;max-height:16em}' +
        '.CodeMirror-hints.gex-hints .CodeMirror-hint{color:#e8eaed;padding:5px 9px;border-radius:4px;white-space:nowrap}' +
        '.CodeMirror-hints.gex-hints .CodeMirror-hint b{font-family:ui-monospace,Menlo,Consolas,monospace;color:#10b981;display:inline-block;min-width:4.2em}' +
        '.CodeMirror-hints.gex-hints .CodeMirror-hint span{color:#9aa4b2}' +
        '.CodeMirror-hints.gex-hints li.CodeMirror-hint-active{background:rgba(16,185,129,0.22)}' +
        '.CodeMirror-hints.gex-hints li.CodeMirror-hint-active span{color:#e8eaed}';
      document.head.appendChild(st);
    }

    /* ---------------- the editor itself ---------------- */
    function edMake() {
      var CM = ED.CM;
      if (ED.cm) return ED.cm;
      var mod = CM.keyMap['default'] === CM.keyMap.macDefault ? 'Cmd-' : 'Ctrl-';
      var keys = {};
      keys[mod + 'S'] = function () { edSave(); };
      keys[mod + 'F'] = function () { edFindOpen(false); };
      keys[mod + 'G'] = function () { var g = document.getElementById('gex-goto'); if (g) { g.focus(); g.select(); } };
      keys[mod + 'H'] = function () { edFindOpen(true); };
      keys[mod + '/'] = function () { edToggleComment(); };
      keys[mod + 'D'] = function () { edDupLine(); };
      keys[mod + 'Space'] = function (cm) { edHint(cm, true); };
      keys['Alt-Up'] = function () { edMoveLines(-1); };
      keys['Alt-Down'] = function () { edMoveLines(1); };
      keys['F3'] = function () { edFindStep(1); };
      keys['Shift-F3'] = function () { edFindStep(-1); };
      ED.cm = CM(function (el) { ED.wrap = el; }, {
        value: '', mode: 'gcode-explorer', lineNumbers: true, styleActiveLine: true,
        gutters: ['gex-gut-pb', 'CodeMirror-linenumbers', 'gex-gut-chg', 'CodeMirror-foldgutter'],
        foldGutter: { rangeFinder: edFoldRange }, foldOptions: { rangeFinder: edFoldRange, widget: '\u2026', scanUp: false },
        tabSize: 4, indentUnit: 2, indentWithTabs: false, smartIndent: false, electricChars: false,
        lineWrapping: false, dragDrop: false, spellcheck: false, autocorrect: false, autocapitalize: false,
        inputStyle: 'textarea', viewportMargin: 20, extraKeys: keys
      });
      ED.cm.on('changes', function () { ED.lines = null; edDirtyChip(); edRunBtn(); edSchedule(); if (ED.src === 'paste') edPasteSync(); });
      ED.cm.on('cursorActivity', function () { ED.pvFollow = true; edSpot(-1); edStatus(); edDefSoon(); edRunBtn(); edPvSoon(); });
      ED.cm.on('inputRead', function (cm, ch) { if (/^[GgMm0-9.]$/.test(ch.text.join(''))) edHint(cm, false); });
      ED.cm.on('gutterClick', function (cm, line, gutter) { if (gutter === 'gex-gut-pb') { ED.panel = 'prob'; edPanel(); } });
      // in View, trying to change the text asks whether to turn editing on
      ED.cm.on('keydown', function (cm, e) {
        if (!cm.getOption('readOnly') || !edWouldEdit(e)) return;
        e.preventDefault();
        edNeed();
      });
      ['paste', 'cut'].forEach(function (ev) {
        ED.cm.on(ev, function (cm, e) { if (cm.getOption('readOnly')) { e.preventDefault(); edNeed(); } });
      });
      // Escape closes what is open here instead of the whole ncSender dialog
      ED.cm.on('keydown', function (cm, e) {
        if (e.key !== 'Escape') return;
        if (cm.state.completionActive) { e.stopPropagation(); return; }
        if (ED.find.open) { e.stopPropagation(); edFindClose(); }
      });
      return ED.cm;
    }

    function edWouldEdit(e) {
      var k = e.key || '', mod = e.ctrlKey || e.metaKey;
      if (mod && e.altKey) return false;
      if (mod) return /^[vxzyd\/]$/i.test(k);
      if (e.altKey) return k === 'ArrowUp' || k === 'ArrowDown';
      return k.length === 1 || k === 'Backspace' || k === 'Delete' || k === 'Enter';
    }

    function edDoc(src) {
      if (!ED.docs[src]) ED.docs[src] = new ED.CM.Doc(src === 'paste' ? (state.paste.text || '') : '', 'gcode-explorer');
      return ED.docs[src];
    }
    function edLines() {
      if (!ED.lines) ED.lines = ED.cm ? ED.cm.getValue('\n').split('\n') : [];
      return ED.lines;
    }
    function edBaseline() { return ED.src === 'file' ? ED.file.saved : null; }
    function edDirty() { var b = edBaseline(); return b !== null && ED.cm && ED.file.status === 'ready' && ED.cm.getValue('\n') !== b; }

    // the scratch pad is the same text in View and Edit
    function edPasteSync() {
      var v = ED.cm.getValue('\n');
      state.paste.text = v;
      state.paste.lines = v ? v.split('\n') : [];
    }

    /* ---------------- opening the file from ncSender ---------------- */
    function edJobStatus() {
      return fetch(apiBase() + '/api/gcode-job/status').then(edJson).then(function (s) {
        var job = s && (s.job || s.Job) || null;
        ED.job.status = job ? String(job.status || job.Status || '') : '';
        var wasTemp = ED.job.temp;
        ED.job.temp = !!(job && (job.isTemporary || job.IsTemporary));
        ED.job.source = job ? (job.sourceFile || job.SourceFile || null) : null;
        var nm = (job && (job.filename || job.Filename)) || (s && (s.currentFile || s.CurrentFile || s.fileName || s.FileName ||
                 s.currentGcodeFile || s.CurrentGcodeFile)) || '';
        ED.job.name = String(nm).split(/[\\/]/).pop();
        ED.job.loaded = !!(s && (s.jobLoaded || s.JobLoaded)) && !!job;
        var locked = /^(running|paused)$/i.test(ED.job.status);
        if (locked !== ED.job.locked) { ED.job.locked = locked; edApplyLock(); }
        edJobBadge();
        // ncSender loaded another file meanwhile
        var f = ED.file;
        if (!ED.on || ED.busy || ED.opening || f.status !== 'ready' || !ED.job.loaded || f.newer) return ED.job;
        if ((ED.job.source || null) === f.src) {
          if (ED.job.temp !== wasTemp) edReadCopy();
        } else {
          if (edDirtyFile()) { f.newer = { path: ED.job.source, name: ED.job.name }; edNote(); }
          else if (ED.job.source || !ED.job.temp) setTimeout(function () { edOpenFile(true); }, 0);
        }
        return ED.job;
      });
    }

    function edReadText(url) {
      return fetch(apiBase() + url).then(function (r) { return r && r.ok ? r.text() : null; });
    }
    // what ncSender runs, for Run from line and the Explorer's line numbers
    function edSetCopy(raw) {
      var f = ED.file;
      f.jobCopy = raw === null || raw === undefined || (ED.job.source || null) !== f.src ? null : edNorm(raw);
      f.note = !f.path ? 'This job isn\u2019t a file in ncSender\u2019s list, so it can only be kept with Save as.'
             : (f.jobCopy !== null && !ED.job.temp && f.jobCopy.trimEnd() !== f.saved.trimEnd())
               ? 'Another plugin changed this file when ncSender loaded it. This is your original; ncSender runs the changed copy.' : '';
      edNote(); edDirtyChip(); edRunBtn();
    }
    function edReadCopy() {
      var f = ED.file;
      return edReadText('/api/gcode-files/current/download').catch(function () { return null; })
        .then(function (raw) { if (f === ED.file) { edSetCopy(raw); edDefNow(); } });
    }

    // force: open it even over unsaved edits. Without it, a file that is
    // already open is only checked: replaced when it changed on ncSender and
    // there are no unsaved edits, else left as it is.
    function edOpenFile(force) {
      var f = ED.file, had = f.status === 'ready' && !!ED.docs.file, tok = ++ED.openTok;
      function done(status) { f.status = status; ED.opening = false; edShowSlot(); edNote(); edDirtyChip(); edRunBtn(); }
      f.stale = false; f.err = ''; f.newer = null;
      if (!had || force) f.status = 'loading';
      ED.opening = true;
      edShowSlot(); edButtons();
      return edJobStatus().catch(function () { ED.job.loaded = false; ED.job.source = null; ED.job.name = ''; return ED.job; }).then(function (job) {
        if (tok !== ED.openTok) return;
        var src = job.loaded && job.source || null, keep = !force && had && edDirtyFile();
        // a different job while there are unsaved edits: ask first
        if (keep && (src !== f.src || (!src && job.name !== f.name))) {
          if (job.loaded) f.newer = { path: src, name: job.name };
          done('ready'); return;
        }
        return Promise.all([
          src ? edReadText('/api/gcode-files/file?path=' + encodeURIComponent(src)) : null,
          edReadText('/api/gcode-files/current/download').catch(function () { return null; })
        ]).then(function (got) {
          if (tok !== ED.openTok) return;
          var stored = got[0] === null ? null : (function (j) { return String(j.content !== undefined ? j.content : j.Content || ''); })(JSON.parse(got[0]));
          var raw = stored !== null ? stored : got[1];
          if (raw === null || (!raw && !job.loaded)) {
            if (keep) { done('ready'); return; }
            if (src) throw new Error('ncSender didn\u2019t send the file');
            f.src = f.path = null; f.name = f.saved = f.note = ''; f.jobCopy = null; ED.openKey = null;
            edPutDoc('');
            done('none'); return;
          }
          var text = edNorm(raw);
          if (!force && had && src === f.src && (keep || text === f.saved)) { edSetCopy(got[1]); done('ready'); return; }
          f.eol = /\r\n/.test(raw) ? '\r\n' : '\n';
          f.src = src; f.path = stored !== null ? src : null;
          f.name = src ? String(src).split('/').pop() : (job.name || 'Loaded file');
          f.saved = text;
          ED.hist = null;
          // another file opens in View; the same one again stays as it was
          var key = src || 'job:' + f.name;
          if (key !== ED.openKey) ED.edit.file = false;
          ED.openKey = key;
          edPutDoc(text);
          edSetCopy(got[1]);
          done('ready');
          edApplyLock();
          edDefNow();
        });
      }).catch(function (err) {
        if (tok !== ED.openTok) return;
        f.err = String(err && err.message || err);
        done('error');
      }).then(function () { if (tok === ED.openTok) edJumpPending(); });
    }
    function edPutDoc(text) {
      ED.docs.file = new ED.CM.Doc(text, 'gcode-explorer');
      if (ED.src === 'file' && ED.cm) { ED.cm.swapDoc(ED.docs.file); ED.lines = null; edSchedule(true); }
    }
    // the Explorer asked for one of its lines
    function edJumpPending() {
      if (!state.pendingJump || ED.opening || ED.src !== 'file' || !ED.cm || ED.file.status !== 'ready' || !document.getElementById('gex-slot')) return;
      var n = state.pendingJump;
      state.pendingJump = null;
      edGoLine(edFromJob(n - 1));
    }

    // line numbers between the copy ncSender runs and the text in the editor
    function edJobHunks() {
      var f = ED.file, c = ED.jobDiff, lines = edLines();
      if (!c || c.lines !== lines || c.copy !== f.jobCopy)
        c = ED.jobDiff = { lines: lines, copy: f.jobCopy, hunks: edDiff(f.jobCopy.split('\n'), lines) };
      return c.hunks;
    }
    function edFromJob(i) {
      if (ED.file.jobCopy === null || edMatchesJob()) return i;
      var shift = 0;
      edJobHunks().every(function (h) {
        if (i < h.a0) return false;
        if (i < h.a0 + h.del.length) { i = h.b0; shift = 0; return false; }
        shift = h.b0 + h.add.length - h.a0 - h.del.length;
        return true;
      });
      return i + shift;
    }
    // -1: ncSender's copy doesn't have this line
    function edToJob(i) {
      if (ED.src !== 'file' || ED.file.jobCopy === null) return -1;
      if (edMatchesJob()) return i;
      var shift = 0, gone = false;
      edJobHunks().every(function (h) {
        if (i < h.b0) return false;
        if (i < h.b0 + h.add.length) { gone = true; return false; }
        shift = h.a0 + h.del.length - h.b0 - h.add.length;
        return true;
      });
      return gone ? -1 : i + shift;
    }
    function edDirtyFile() { return !!ED.docs.file && ED.docs.file.getValue('\n') !== ED.file.saved; }

    /* ---------------- View and Edit ---------------- */
    window.grefEdit = function (on) {
      if (!ED.cm) return;
      if (on && ED.job.locked) { edToast('A job is running: editing is locked until it ends', true); return; }
      if (!on) { edMenuClose(); if (ED.cm.state.completionActive) ED.cm.closeHint(); }
      ED.edit[ED.src] = !!on;
      edApplyLock();
      ED.cm.focus();
    };
    // run fn, which changes the text; in View, ask to turn editing on first
    function edNeed(fn) {
      if (!ED.cm || !edReady()) return;
      if (ED.job.locked) { edToast('A job is running: editing is locked until it ends', true); return; }
      if (ED.edit[ED.src]) { if (fn) fn(); return; }
      ED.after = fn || null;
      edModal('<h3>Turn on editing?</h3><p class="gex-sub">You\u2019re in View, so nothing can change by accident. With editing on, your changes stay here until you press Save or Commit to job.</p>' +
        '<div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Stay in View</button>' +
        '<button class="gcfg-btn gex-b primary" id="gex-doedit" onclick="grefEdTurnOn()">Turn on editing</button></div>');
    }
    window.grefEdTurnOn = function () {
      var fn = ED.after;
      ED.after = null;
      edModalClose();
      window.grefEdit(true);
      if (fn && !ED.cm.getOption('readOnly')) fn();
    };
    // the plain list's way back to the editor
    window.grefEdRetry = function () { ED.on = true; ED.libErr = ''; renderExplain(); };

    function edRender(body) {
      var isPaste = state.src === 'paste';
      ED.src = isPaste ? 'paste' : 'file';
      var btn = 'class="gcfg-btn gex-b"', flat = 'class="gcfg-btn gex-b gex-flat"', sep = '<span class="gex-sep"></span>';
      function seg(src, label, active) {
        return '<button class="gcfg-btn gex-b' + (active ? ' on' : '') + '" onclick="grefSetSrc(&quot;' + src + '&quot;)">' + label + '</button>';
      }
      var ic = function (d) { return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
      var h = '<div class="gref-exwrap gref-exsplit gex-edit" id="gref-exwrap" style="display:flex;flex-direction:row;flex:1;min-height:0;min-width:0;max-width:100%">';
      h += '<div id="gref-leftpane" style="--gx-split-v:' + state.splitPctVEd + '%;flex:0 0 ' + state.splitPctEd + '%;display:flex;flex-direction:column;min-width:0;min-height:0;' +
           'border:1px solid var(--color-border,#333a45);border-radius:var(--radius-small,6px);overflow:hidden">';
      // row 1: what is open, and View or Edit
      h += '<div class="gex-bar" id="gex-bar1">' +
           '<span class="gex-seg" id="gex-srcseg">' + seg('file', 'Loaded file', !isPaste) + seg('paste', 'Scratch pad', isPaste) + '</span>' +
           '<span id="gex-name" class="gex-name"></span>' +
           (isPaste ? '' : '<button ' + flat + ' id="gex-reload" onclick="grefEdReload()" title="Open the file from ncSender again" aria-label="Reload the file">' + ic('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>') + '</button>') +
           '<span class="gex-grow"></span>' +
           '<span class="gex-seg"><button ' + btn + ' id="gex-view" onclick="grefEdit(false)" title="Read and look things up; nothing can change by accident">View</button>' +
           '<button ' + btn + ' id="gex-editon" onclick="grefEdit(true)" title="Turn on editing">Edit</button></span>' +
           '</div>';
      // row 2: the tools that change the text, then finding and running
      h += '<div class="gex-bar" id="gex-bar2">' +
           '<button ' + flat + ' id="gex-undo" onclick="grefEdDo(&quot;undo&quot;)" title="Undo (Ctrl+Z)" aria-label="Undo">' + ic('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>') + '</button>' +
           '<button ' + flat + ' id="gex-redo" onclick="grefEdDo(&quot;redo&quot;)" title="Redo (Ctrl+Y)" aria-label="Redo">' + ic('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>') + '</button>' + sep +
           '<button ' + flat + ' id="gex-toolsbtn" onclick="grefEdToolsMenu()" title="Change many lines at once: feeds, speeds, depths, decimals, units, comments, tidying">' + ic('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>') + ' Tools &#9662;</button>' +
           '<button ' + flat + ' id="gex-insbtn" onclick="grefEdInsertMenu()" title="Insert a ready-made block, or one of your own snippets">' + ic('<path d="M12 5v14M5 12h14"/>') + ' Insert &#9662;</button>' +
           '<button ' + flat + ' id="gex-keysbtn" onclick="grefEdKeys()" title="Big G-code keys for the touch screen">' + ic('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10"/>') + ' Keys</button>' +
           '<span class="gex-grow"></span>' +
           '<button ' + flat + ' id="gex-findbtn" onclick="grefEdFind()" title="Find and replace (Ctrl+F, Ctrl+H)">' + ic('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>') + ' Find &amp; replace</button>' +
           (isPaste ? '' : sep + '<button ' + flat + ' id="gex-run" onclick="grefEdRun()" disabled>&#9654; Run from line</button>') +
           '</div>';
      h += '<div id="gex-find" class="gex-find" style="display:none"></div>';
      h += '<div id="gex-note" class="gex-note" style="display:none"></div>';
      h += '<div id="gex-slot" style="flex:1;min-height:0;position:relative"></div>';
      h += '<div id="gex-keys" class="gex-keys" style="display:none"></div>';
      // the last row: where the cursor is, and at the right what happens to the text
      h += '<div class="gex-foot"><div class="gex-status"><label title="Type a line number, or a range like 120-135, and press Enter (Ctrl+G)">Go to <input id="gex-goto" placeholder="line" autocomplete="off" ' +
           'onkeydown="if(event.key===&quot;Enter&quot;)grefEdGoto(this.value)"></label><span id="gex-status" style="display:contents"></span></div><div class="gex-savebar">' +
           '<span id="gex-dirty" class="gex-chip" style="display:none"></span>' +
           '<span id="gex-jobbadge" class="gex-chip job" style="display:none">ncSender runs your edited copy</span>' +
           '<button class="gcfg-btn gex-b primary" id="gex-savebtn" aria-haspopup="menu" onclick="grefEdSaveMenu()" title="Save the file, save to a new one, or only load your edits as the job">Save <span aria-hidden="true">\u25b4</span></button>' +
           '</div></div>';
      h += '</div>';
      h += '<div class="gref-divider" onpointerdown="grefSplitStart(event)" onmousedown="if(!window.PointerEvent)grefSplitStart(event)" title="Drag to resize the panes" ' +
           'style="flex:0 0 6px;cursor:col-resize;align-self:stretch;margin:0 3px;border-radius:3px;background:var(--color-border,#333a45)"></div>';
      // right: definitions / problems / changes
      h += '<div style="flex:1;display:flex;flex-direction:column;min-width:0;min-height:0;' +
           'border:1px solid var(--color-border,#333a45);border-radius:var(--radius-small,6px);overflow:hidden">';
      h += '<div id="gex-pv" class="gex-pv' + (edPvOpen() ? '' : ' closed') + '"><div class="gex-pvh"><b>Preview</b>' +
           '<span class="gex-pvkey"><i class="cut"></i>cutting <i class="rap"></i>rapid <i class="cur"></i>the cursor\u2019s lines</span>' +
           '<span style="flex:1"></span><button class="gex-pvtog" id="gex-pvfit" onclick="grefEdPvFit()" title="Show the whole job again" style="visibility:hidden">Fit</button>' +
           '<button class="gex-pvtog" id="gex-pvtog" onclick="grefEdPreview()"></button></div>' +
           '<canvas id="gex-pvcv" class="gex-pvcv" title="Tap a move to go to its line. Scroll or pinch to zoom, drag to move around."></canvas><div id="gex-travel" class="gex-travel"></div></div>';
      h += '<div class="gex-ptabs" id="gex-ptabs"></div>';
      h += '<div id="gref-exout" style="flex:1;overflow-y:auto;min-width:0;padding:8px">' +
           (!ED.cm && state.explainText.trim() ? renderExplainOutput(state.explainText, isPaste ? 0 : null) : '') + '</div>';
      h += '<div id="gex-pbody" style="flex:1;overflow-y:auto;min-width:0;padding:8px;display:none"></div>';
      h += '</div></div>';
      h += '<div id="gex-menu" class="gex-menu" style="display:none"></div>';
      h += '<div id="gex-modal" class="gex-ov" style="display:none"></div><div id="gex-toast" class="gex-toast" style="display:none"></div>';
      body.innerHTML = h;
      edKeysRow();
      edPanel();
      edButtons();
      if (ED.find.open) edFindRow();
      if (!ED.cm) {
        document.getElementById('gex-slot').innerHTML = '<div class="gref-empty">Starting the editor&hellip;</div>';
        edLoadLib().then(function () {
          edMake();
          edAttach();
        }).catch(function (err) {
          // no editor: the plain list still shows and explains the code
          ED.libErr = ED.libErr || String(err && err.message || err);
          ED.on = false;
          if (state.tab === 'explain') renderExplain();
        });
      } else edAttach();
    }

    // put the (one, long-lived) editor into this render's slot, on the right document
    function edAttach() {
      var slot = document.getElementById('gex-slot');
      if (!slot || !ED.cm) return;
      ED.cm.swapDoc(edDoc(ED.src));
      if (ED.src === 'paste' && ED.cm.getValue('\n') !== (state.paste.text || '')) ED.cm.setValue(state.paste.text || '');
      ED.lines = null;
      if (ED.src === 'paste' && state.pasteAll) {
        // lines sent from the Console: explain them all
        var end = ED.cm.lastLine();
        if (end > 0) ED.cm.setSelection({ line: end, ch: ED.cm.getLine(end).length }, { line: 0, ch: 0 });
        else ED.cm.setCursor({ line: 0, ch: 0 });
        state.pasteAll = false;
      }
      if (ED.src === 'file' && !ED.opening && (ED.file.stale || ED.file.status !== 'ready')) edOpenFile(false);
      else edShowSlot();
      edNote(); edApplyLock(); edStatus(); edDefNow();
      edJumpPending();
      if (!ED.poll) edStartPoll();
      edPvLayout();
      var cv = document.getElementById('gex-pvcv');
      if (cv) edPvWire(cv);
      // coming back to the tab: nothing to work out again if the text is the same
      if (ED.anDoc === ED.cm.getDoc() && ED.cm.isClean(ED.anGen)) { edPanel(); edDrawPreview(); edTravel(); }
      else edSchedule(true);
      if (!ED.settings) edLoadSettings().then(function () { edTravel(); });
      if (!ED.wired) {
        ED.wired = true;
        // a tap outside an open menu closes it
        document.addEventListener('pointerdown', function (e) {
          var m = document.getElementById('gex-menu');
          if (!m || m.style.display === 'none') return;
          var t = e.target;
          if (m.contains(t) || (t.closest && (t.closest('#gex-toolsbtn') || t.closest('#gex-insbtn') || t.closest('#gex-savebtn')))) return;
          edMenuClose();
        }, true);
        window.addEventListener('resize', function () { if (ED.on) edPvSoon(); });
      }
    }
    function edPvSoon() {
      if (ED.pvRaf) return;
      ED.pvRaf = (window.requestAnimationFrame || setTimeout)(function () { ED.pvRaf = null; edDrawPreview(); });
    }

    function edShowSlot() {
      var slot = document.getElementById('gex-slot');
      if (!slot) return;
      var f = ED.file, msg = '';
      if (ED.src === 'file') {
        if (f.status === 'loading' && !f.name) msg = 'Opening the file from ncSender&hellip;';
        else if (f.status === 'none') msg = 'No G-code file is loaded in ncSender. Load one there, or use the <b>Scratch pad</b> above.';
        else if (f.status === 'error') msg = 'Couldn\u2019t open the file from ncSender: ' + esc(f.err) + ' (<a href="#" onclick="grefEdReload();return false" style="color:var(--color-accent,#10b981)">try again</a>).';
      }
      if (msg) {
        if (ED.wrap && ED.wrap.parentNode === slot) slot.removeChild(ED.wrap);
        slot.innerHTML = '<div class="gref-empty">' + msg + '</div>';
        return;
      }
      if (!ED.wrap) return;
      if (ED.wrap.parentNode !== slot) { slot.innerHTML = ''; slot.appendChild(ED.wrap); }
      ED.cm.refresh();
      var nm = document.getElementById('gex-name');
      if (nm) nm.innerHTML = ED.src === 'paste' ? 'Scratch pad <span class="gex-dim">not a file yet</span>'
        : esc(f.name || 'Loaded file') + (f.path && f.path.indexOf('/') > 0 ? ' <span class="gex-dim">' + esc(f.path.slice(0, f.path.lastIndexOf('/'))) + '</span>' : '');
    }

    function edNote() {
      var el = document.getElementById('gex-note');
      if (!el) return;
      var h = '';
      if (ED.job.locked) h = '<b>A job is running.</b> Editing is locked so the file can\u2019t change under the machine; you can still read and search.';
      else if (ED.src === 'file' && ED.file.newer) h = 'ncSender now has <b>' + esc(ED.file.newer.name || 'another file') + '</b> loaded. You have unsaved edits here. ' +
        '<button class="gcfg-btn gex-b" onclick="grefEdReload(true)">Open the new file (drop my edits)</button>';
      else if (ED.src === 'file' && ED.file.note) h = esc(ED.file.note);
      el.innerHTML = h;
      el.style.display = h ? '' : 'none';
    }

    function edJobBadge() {
      var el = document.getElementById('gex-jobbadge');
      if (el) el.style.display = ED.job.temp && ED.src === 'file' && ED.job.source && ED.job.source === ED.file.src ? '' : 'none';
    }

    function edDirtyChip() {
      edButtons();
      var el = document.getElementById('gex-dirty');
      if (!el) return;
      var n = 0;
      if (ED.src === 'file') ED.hunks.forEach(function (x) { n += Math.max(x.add.length, x.del.length); });
      var dirty = edDirty();
      el.style.display = ED.src === 'file' && ED.file.status === 'ready' ? '' : 'none';
      el.className = 'gex-chip' + (dirty ? ' warn' : '');
      el.textContent = dirty ? (n ? n + ' line' + (n === 1 ? '' : 's') + ' changed, not saved' : 'Changed, not saved') : 'Saved';
    }

    function edReady() { return !!ED.cm && (ED.src === 'paste' || ED.file.status === 'ready'); }
    // the Save menu (Save, Save as, Commit to job) waits for a change; the editing tools are grey
    // in View, where tapping one asks to turn editing on
    function edButtons() {
      var ready = edReady(), locked = ED.job.locked, view = !ED.edit[ED.src], f = ED.file;
      function set(id, dis, grey) {
        var b = document.getElementById(id);
        if (!b) return;
        b.disabled = !!dis;
        b.classList.toggle('gex-off', !!grey && !dis);
      }
      var hs = ready ? ED.cm.historySize() : { undo: 0, redo: 0 };
      set('gex-undo', !hs.undo || locked, view); set('gex-redo', !hs.redo || locked, view);
      ['gex-toolsbtn', 'gex-insbtn', 'gex-keysbtn', 'gex-rep1', 'gex-repall'].forEach(function (id) { set(id, !ready || locked, view); });
      set('gex-findbtn', !ready);
      set('gex-view', !ready); set('gex-editon', !ready || locked);
      var v = document.getElementById('gex-view'), e = document.getElementById('gex-editon');
      if (v) v.classList.toggle('on', view);
      if (e) e.classList.toggle('on', !view);
      var saveAs = false, commit = false, save = false;
      if (ready && !locked) {
        if (ED.src === 'paste') saveAs = commit = /\S/.test(ED.cm.getValue('\n'));
        else {
          var dirty = edDirty();
          save = dirty && !!f.path;
          // a job that isn't a stored file can be kept as it is
          saveAs = dirty || !f.path;
          // also to go back to the file as saved while ncSender runs an edited copy
          commit = (dirty || (ED.job.temp && !!f.path && ED.job.source === f.src)) && !edMatchesJob();
        }
      }
      ED.can = { save: save, saveAs: saveAs, commit: commit };
      set('gex-savebtn', !(save || saveAs || commit));
      // an open Save menu follows along, e.g. when a job starts meanwhile
      var mn = document.getElementById('gex-menu');
      if (mn && mn.style.display !== 'none' && mn.getAttribute('data-for') === 'gex-savebtn') {
        if (!(save || saveAs || commit)) edMenuClose();
        else { set('gex-save', !save); set('gex-saveas', !saveAs); set('gex-commit', !commit); }
      }
    }

    function edApplyLock() {
      if (ED.cm) ED.cm.setOption('readOnly', ED.job.locked || !ED.edit[ED.src]);
      edDirtyChip(); edNote(); edFindRow(); edRunBtn();
    }

    function edStartPoll() {
      edStopPoll();
      ED.poll = setInterval(function () {
        if (!ED.on || state.tab !== 'explain' || !isShown()) return;
        edJobStatus().catch(function () {});
      }, 2500);
    }
    function edStopPoll() { if (ED.poll) { clearInterval(ED.poll); ED.poll = null; } }

    /* ---------------- right-hand panels ---------------- */
    function edPanel() {
      var tabs = document.getElementById('gex-ptabs');
      if (!tabs) return;
      var ne = ED.probs.filter(function (p) { return p.sev !== 'info'; }).length;
      function t(id, label, n, warn) {
        return '<button class="gex-ptab' + (ED.panel === id ? ' on' : '') + '" onclick="grefEdPanel(&quot;' + id + '&quot;)">' + label +
               (n === null ? '' : '<span class="gex-n' + (warn ? ' warn' : '') + '">' + n + '</span>') + '</button>';
      }
      tabs.innerHTML = t('def', 'G-code Definitions', null) + t('prob', 'Problems', ED.probs.length, ne > 0) +
                       (ED.src === 'file' ? t('chg', 'Changes', ED.hunks.length, false) : '') +
                       t('out', 'Outline', (ED.outline || []).length, false) + (ED.src === 'file' ? t('hist', 'History', null) : '');
      var out = document.getElementById('gref-exout'), pb = document.getElementById('gex-pbody');
      if ((ED.panel === 'chg' || ED.panel === 'hist') && ED.src !== 'file') ED.panel = 'def';
      out.style.display = ED.panel === 'def' ? '' : 'none';
      pb.style.display = ED.panel === 'def' ? 'none' : '';
      if (ED.panel === 'prob') pb.innerHTML = edProbHtml();
      else if (ED.panel === 'chg') pb.innerHTML = edChgHtml();
      else if (ED.panel === 'out') pb.innerHTML = edOutlineHtml();
      else if (ED.panel === 'hist') pb.innerHTML = edHistHtml();
    }
    window.grefEdPanel = function (p) { ED.panel = p; edPanel(); if (p === 'def') edDefNow(); };

    // definitions follow the cursor, or the selected lines
    function edDefSoon() { clearTimeout(ED.defTimer); ED.defTimer = setTimeout(edDefNow, 60); }
    function edDefNow() {
      if (!ED.cm || ED.panel !== 'def') return;
      var out = document.getElementById('gref-exout');
      if (!out) return;
      var a = ED.cm.getCursor('from'), b = ED.cm.getCursor('to');
      var from = a.line, to = b.line;
      if (to > from && b.ch === 0) to--;
      var lines = edLines();
      state.explainText = lines.slice(from, to + 1).join('\n');
      out.innerHTML = state.explainText.trim()
        ? renderExplainOutput(state.explainText, from)
        : !edReady() ? '<div class="gref-empty">Explanations appear here.</div>'
        : ED.src === 'paste' && lines.length < 2 && !lines[0] ? '<div class="gref-empty">Type or paste G-code on the left to have it explained word by word.</div>'
        : '<div class="gref-empty">Line ' + (from + 1) + ' is blank. Move the cursor to a line to see it explained word by word; select lines to explain several.</div>';
    }

    function edStatus() {
      var el = document.getElementById('gex-status');
      if (!el || !ED.cm) return;
      var c = ED.cm.getCursor(), lines = edLines();
      var a = ED.cm.getCursor('from'), b = ED.cm.getCursor('to');
      var st = modalAt(lines, c.line);
      var sel = '';
      if (b.line > a.line) sel = ' &middot; <b>' + (b.line - a.line + (b.ch ? 1 : 0)) + '</b> lines selected';
      else if (b.ch > a.ch) sel = ' &middot; <b>' + (b.ch - a.ch) + '</b> characters selected';
      var ec = 0, wc = 0;
      ED.probs.forEach(function (p) { if (p.sev === 'err') ec++; else if (p.sev === 'warn') wc++; });
      // most useful first: the end is cut off when there is no room
      el.innerHTML = '<a href="#" onclick="grefEdPanel(&quot;prob&quot;);return false" class="gex-pbcount" title="Problems found"><span style="color:#ff6b81">&#9679; ' + ec + '</span> <span style="color:#e3b341">&#9650; ' + wc + '</span></a>' +
        '<span>Line <b>' + (c.line + 1) + '</b> of ' + lines.length + ', col <b>' + (c.ch + 1) + '</b>' + sel + '</span>' +
        '<span>' + (UNIT_WORD[st.units] === 'in' ? 'inches' : 'mm') + ' &middot; ' + DIST_WORD[st.dist] + ' &middot; ' + st.wcs +
        (st.f !== null ? ' &middot; F' + st.f : '') + (st.s !== null ? ' &middot; S' + st.s : '') + '</span>';
    }

    /* ---------------- problems and changes, worked out while idle ---------------- */
    function edSchedule(now) {
      clearTimeout(ED.timer);
      var n = ED.cm ? ED.cm.lineCount() : 0;
      ED.timer = setTimeout(edAnalyze, now ? 0 : (n > 50000 ? 1500 : 450));
    }
    function edAnalyze() {
      if (!ED.cm) return;
      var lines = edLines();
      ED.probs = edCheck(lines);
      var base = edBaseline();
      ED.hunks = base === null || ED.file.status !== 'ready' ? [] : edDiff(base.split('\n'), lines);
      ED.outline = edOutline(lines);
      ED.parsed = edParse(lines);
      ED.anDoc = ED.cm.getDoc(); ED.anGen = ED.cm.changeGeneration();
      edMarks();
      edPanel(); edStatus(); edDirtyChip(); edRunBtn();
      edDrawPreview(); edTravel();
    }

    var ED_MOTION = /^(0|1|2|3|38\.[2-5]|73|76|80|8[1-9])$/;
    function edCheck(lines) {
      var out = [], units = false, feedSeen = false, abs = true, motion = null, minCut = Infinity, last = '', lastAt = 0;
      var proto = MACHINE.protocol, supCache = {};
      function add(i, sev, title, desc, ch, len, fix) {
        if (out.length < 2000) out.push({ line: i, sev: sev, title: title, desc: desc, ch: ch || 0, len: len || 0, fix: fix || null });
      }
      for (var i = 0; i < lines.length; i++) {
        var raw = lines[i];
        if (!raw || !raw.trim()) continue;
        // comments become spaces, so positions still match the line
        var line = raw.replace(/\([^)]*\)?/g, function (m) { return new Array(m.length + 1).join(' '); })
                      .replace(/;.*$/, function (m) { return new Array(m.length + 1).join(' '); });
        if (!line.trim()) continue;
        last = line.trim(); lastAt = i;
        if (/^\s*[$%]/.test(line)) continue;
        var expr = /[#\[]/.test(line);
        var re = /([A-Za-z])\s*([+-]?(?:\d+\.?\d*|\.\d+))/g, m, words = [];
        while ((m = re.exec(line)) !== null) words.push({ L: m[1].toUpperCase(), v: parseFloat(m[2]), t: m[0], at: m.index });
        var motions = [], has = {}, val = {};
        words.forEach(function (w) {
          if (w.L === 'G' || w.L === 'M') {
            var code = w.L + String(w.v);
            has[code] = w;
            if (w.L === 'G' && ED_MOTION.test(String(w.v))) motions.push(w);
            if (proto) {
              if (!(code in supCache)) { var e = CODEMAP[code]; supCache[code] = e ? (runsHere(e) === false ? (supportFor(e, proto)[1] || 'not supported') : '') : ''; }
              if (supCache[code]) add(i, 'err', CTRL_LABEL[proto] + ' can\u2019t run ' + code, supCache[code], w.at, w.t.length);
            }
          } else if (!(w.L in val)) val[w.L] = w;
        });
        if (has.G20 || has.G21) units = true;
        if (has.G90) abs = true; if (has.G91) abs = false;
        if (val.F) feedSeen = true;
        if (motions.length > 1) add(i, 'err', 'Two move types on one line', motions.map(function (w) { return w.t; }).join(' and ') + ' can\u2019t both apply; the controller stops with an error.', motions[1].at, motions[1].t.length);
        if (motions.length) motion = 'G' + motions[motions.length - 1].v;
        if (has.M6) minCut = Infinity;
        var axes = !!(val.X || val.Y || val.Z);
        var owner = has.G4 || has.G10 || has.G28 || has.G30 || has.G92 || has.G53 || has['G43.1'] || has['G28.1'] || has['G30.1'];
        if (has.G4 && val.P && val.P.v >= 60 && !expr) {
          var secs = val.P.v;
          add(i, 'warn', 'Wait of ' + secs + ' seconds', 'On ' + (proto ? CTRL_LABEL[proto] : 'grblHAL') + ', P is seconds: ' + val.P.t.replace(/\s+/g, '') +
              ' waits ' + (secs >= 120 ? Math.round(secs / 60) + ' minutes' : secs + ' seconds') + '. If you meant milliseconds, use P' + (secs / 1000) + '.',
              val.P.at, val.P.t.length, { label: 'Change to P' + (secs / 1000), from: val.P.at, to: val.P.at + val.P.t.length, text: 'P' + (secs / 1000) });
        }
        if (axes && !owner && !expr) {
          var mo = motions.length ? motion : motion;
          if (!mo) add(i, 'warn', 'Move with no motion code', 'No G0/G1/G2/G3 has been given yet, so the controller rejects this line.', words.length ? words[0].at : 0, 1);
          if ((mo === 'G1' || mo === 'G2' || mo === 'G3') && !feedSeen && !has.G93)
            add(i, 'err', 'Cutting move with no feed rate', 'No F has been set yet, so the controller refuses this line. Add a feed such as F' + (UNIT_WORD[modalAt(lines, i).units] === 'in' ? '40' : '1000') + '.', words[0].at, words[0].t.length);
          if ((mo === 'G2' || mo === 'G3') && !(val.I || val.J || val.K || val.R) && (motions.length || val.X || val.Y))
            add(i, 'err', 'Arc without a centre', mo + ' needs I/J (the centre, from the start point) or R (the radius).', (motions[0] || words[0]).at, 2);
          if (val.Z && abs) {
            if (mo === 'G0' && val.Z.v < 0 && val.Z.v < minCut)
              add(i, 'warn', 'Rapid move into uncut material', 'G0 to ' + val.Z.t.replace(/\s+/g, '') + ' goes deeper than this tool has cut so far, at full speed. Use G1 with a feed for moves below the surface.', val.Z.at, val.Z.t.length);
            if (mo === 'G1' || mo === 'G2' || mo === 'G3') minCut = Math.min(minCut, val.Z.v);
          }
        }
      }
      if (lines.join('').trim()) {
        if (!/\bM0*(2|30)\b/i.test(last)) add(lastAt, 'info', 'No end-of-program line', 'The file doesn\u2019t end with M30 or M2, so the spindle may keep running after the last move.', 0, 0);
        if (!units) add(0, 'warn', 'No units set', 'Neither G20 (inches) nor G21 (mm) appears, so the machine uses whatever it was last set to.', 0, 0);
      }
      out.sort(function (a, b) { return a.line - b.line; });
      return out;
    }

    // line-by-line differences; the part between the common start and end is
    // compared exactly when it is small, else shown as one change
    function edDiff(a, b) {
      var s = 0, ea = a.length, eb = b.length;
      while (s < ea && s < eb && a[s] === b[s]) s++;
      while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }
      var n = ea - s, m = eb - s, hunks = [];
      if (!n && !m) return hunks;
      if (n * m > 1500000) return [{ a0: s, b0: s, del: a.slice(s, ea), add: b.slice(s, eb) }];
      var L = new Uint16Array((n + 1) * (m + 1)), W = m + 1, i, j;
      for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--)
        L[i * W + j] = a[s + i] === b[s + j] ? L[(i + 1) * W + j + 1] + 1 : Math.max(L[(i + 1) * W + j], L[i * W + j + 1]);
      var h = null; i = 0; j = 0;
      function open() { if (!h) { h = { a0: s + i, b0: s + j, del: [], add: [] }; hunks.push(h); } }
      while (i < n || j < m) {
        if (i < n && j < m && a[s + i] === b[s + j]) { h = null; i++; j++; }
        else if (j >= m || (i < n && L[(i + 1) * W + j] >= L[i * W + j + 1])) { open(); h.del.push(a[s + i]); i++; }
        else { open(); h.add.push(b[s + j]); j++; }
      }
      return hunks;
    }

    function edMarks() {
      var cm = ED.cm;
      cm.operation(function () {
        ED.marks.forEach(function (mk) { mk.clear(); });
        ED.marks = [];
        cm.clearGutter('gex-gut-pb');
        cm.clearGutter('gex-gut-chg');
        var shown = {};
        ED.probs.forEach(function (p) {
          if (p.line >= cm.lineCount()) return;
          if (!shown[p.line] || p.sev === 'err') {
            var el = document.createElement('div');
            el.className = 'gex-pbm ' + p.sev;
            el.textContent = p.sev === 'err' ? '\u25CF' : p.sev === 'warn' ? '\u25B2' : 'i';
            el.title = p.title;
            cm.setGutterMarker(p.line, 'gex-gut-pb', el);
            shown[p.line] = true;
          }
          if (p.len && p.sev !== 'info' && ED.marks.length < 1500)
            ED.marks.push(cm.markText({ line: p.line, ch: p.ch }, { line: p.line, ch: p.ch + p.len }, { className: 'gex-sq ' + p.sev, title: p.title }));
        });
        ED.hunks.forEach(function (x) {
          var k;
          if (x.add.length) for (k = 0; k < x.add.length; k++) mark(x.b0 + k, x.del.length ? 'mod' : 'add');
          else mark(Math.max(0, x.b0 - 1), 'del');
        });
        function mark(line, cls) {
          if (line >= cm.lineCount()) return;
          var el = document.createElement('div');
          el.className = 'gex-chg ' + cls;
          cm.setGutterMarker(line, 'gex-gut-chg', el);
        }
      });
    }

    function edProbHtml() {
      if (!ED.probs.length) return '<div class="gref-empty">No problems found.</div>';
      var h = '<div class="gex-hint">Checked as you type' + (MACHINE.protocol ? ', for ' + CTRL_LABEL[MACHINE.protocol] : '') + '. Tap one to go to its line.</div>';
      ED.probs.slice(0, 300).forEach(function (p, i) {
        h += '<div class="gex-prob" onclick="grefEdGo(' + p.line + ',' + p.ch + ')"><span class="gex-pbm ' + p.sev + '">' +
             (p.sev === 'err' ? '&#9679;' : p.sev === 'warn' ? '&#9650;' : 'i') + '</span><div><div class="gex-pt">' + esc(p.title) +
             ' <span class="gex-dim">&middot; line ' + (p.line + 1) + '</span></div><div class="gex-pd">' + esc(p.desc) + '</div>' +
             (p.fix && !ED.job.locked ? '<button class="gcfg-btn gex-b gex-fix" onclick="event.stopPropagation();grefEdFix(' + i + ')">' + esc(p.fix.label) + '</button>' : '') +
             '</div></div>';
      });
      if (ED.probs.length > 300) h += '<div class="gex-hint">and ' + (ED.probs.length - 300) + ' more.</div>';
      return h;
    }
    window.grefEdFix = function (i) {
      var p = ED.probs[i];
      if (!p || !p.fix || !ED.cm) return;
      if (ED.cm.getOption('readOnly')) { edNeed(function () { window.grefEdFix(i); }); return; }
      ED.cm.replaceRange(p.fix.text, { line: p.line, ch: p.fix.from }, { line: p.line, ch: p.fix.to }, '+gexfix');
      edToast('Line ' + (p.line + 1) + ': ' + p.fix.label.charAt(0).toLowerCase() + p.fix.label.slice(1));
      edSchedule(true);
    };
    window.grefEdGo = function (line, ch) { edGoLine(line, ch); };

    function edHunkHtml(x, i, revert) {
      var what = x.del.length && x.add.length ? 'changed' : x.add.length ? 'added' : 'removed';
      var n = Math.max(x.add.length, 1);
      var h = '<div class="gex-hunk"><div class="gex-hunk-h"><a href="#" onclick="grefEdGo(' + x.b0 + ',0);return false">Line ' + (x.b0 + 1) +
              (x.add.length > 1 ? '\u2013' + (x.b0 + n) : '') + '</a> &middot; ' + what +
              (revert ? '<button class="gcfg-btn gex-b" onclick="grefEdRevert(' + i + ')">Revert</button>' : '') + '</div>';
      x.del.slice(0, 40).forEach(function (l) { h += '<div class="gex-dl minus"><span>\u2212</span>' + esc(l) + '</div>'; });
      if (x.del.length > 40) h += '<div class="gex-dl">\u2026 ' + (x.del.length - 40) + ' more removed</div>';
      x.add.slice(0, 40).forEach(function (l) { h += '<div class="gex-dl plus"><span>+</span>' + esc(l) + '</div>'; });
      if (x.add.length > 40) h += '<div class="gex-dl">\u2026 ' + (x.add.length - 40) + ' more added</div>';
      return h + '</div>';
    }
    function edChgHtml() {
      if (!ED.hunks.length) return '<div class="gref-empty">No changes since the file was opened or saved.</div>';
      var h = '<div class="gex-hint">Compared with ' + esc(ED.file.name) + ' as saved on ncSender. Revert undoes one change.</div>';
      ED.hunks.slice(0, 200).forEach(function (x, i) { h += edHunkHtml(x, i, !ED.job.locked); });
      if (ED.hunks.length > 200) h += '<div class="gex-hint">and ' + (ED.hunks.length - 200) + ' more changes.</div>';
      return h;
    }
    window.grefEdRevert = function (i) {
      var x = ED.hunks[i], cm = ED.cm;
      if (!x || !cm) return;
      if (cm.getOption('readOnly')) { edNeed(function () { window.grefEdRevert(i); }); return; }
      var text = x.del.join('\n');
      if (x.add.length) {
        var endLine = x.b0 + x.add.length - 1;
        cm.replaceRange(text, { line: x.b0, ch: 0 }, { line: endLine, ch: cm.getLine(endLine).length }, '+gexrevert');
      } else if (x.b0 >= cm.lineCount()) {
        cm.replaceRange('\n' + text, { line: cm.lineCount() - 1, ch: cm.getLine(cm.lineCount() - 1).length }, null, '+gexrevert');
      } else {
        cm.replaceRange(text + '\n', { line: x.b0, ch: 0 }, null, '+gexrevert');
      }
      edSchedule(true);
      edToast('Reverted the change at line ' + (x.b0 + 1));
    };

    /* ---------------- editing commands ---------------- */
    function edGoLine(line, ch) {
      var cm = ED.cm;
      if (!cm) return;
      line = Math.max(0, Math.min(cm.lineCount() - 1, line));
      cm.setCursor({ line: line, ch: ch || 0 });
      cm.scrollIntoView({ line: line, ch: ch || 0 }, Math.round(cm.getScrollInfo().clientHeight / 2.5));
      cm.focus();
    }
    // "120", or "120-135" to select those lines
    window.grefEdGoto = function (v) {
      var m = /^\s*(\d+)(?:\s*[-\u2013]\s*(\d+))?\s*$/.exec(v), cm = ED.cm;
      if (!m || !cm) return;
      var last = cm.lineCount() - 1, at = function (t) { return Math.max(0, Math.min(last, parseInt(t, 10) - 1)); };
      var a = at(m[1]), b = m[2] ? at(m[2]) : a;
      edGoLine(Math.min(a, b));
      if (a !== b) { var z = Math.max(a, b); cm.setSelection({ line: z, ch: cm.getLine(z).length }, { line: Math.min(a, b), ch: 0 }, { scroll: false }); }
    };
    // tapping an explanation shows its line without losing the selection
    function edSpot(line) {
      if (!ED.cm) return;
      if (ED.spot) { ED.cm.removeLineClass(ED.spot, 'wrap', 'gex-spot'); ED.spot = null; }
      if (line < 0 || line >= ED.cm.lineCount()) return;
      ED.spot = ED.cm.addLineClass(line, 'wrap', 'gex-spot');
      ED.cm.scrollIntoView({ line: line, ch: 0 }, 60);
    }
    function edSelLines() {
      var a = ED.cm.getCursor('from'), b = ED.cm.getCursor('to');
      var to = b.line;
      if (to > a.line && b.ch === 0) to--;
      return [a.line, to];
    }
    function edToggleComment() {
      var cm = ED.cm;
      if (!cm || cm.getOption('readOnly')) return;
      var r = edSelLines(), a = r[0], b = r[1], lines = [], i, all = true;
      for (i = a; i <= b; i++) { lines.push(cm.getLine(i)); if (lines[lines.length - 1].trim() && !/^\s*\(.*\)\s*$/.test(lines[lines.length - 1])) all = false; }
      var out = lines.map(function (l) {
        if (!l.trim()) return l;
        if (all) return l.replace(/^(\s*)\((.*)\)\s*$/, '$1$2');
        return '(' + l.replace(/[()]/g, '') + ')';
      });
      cm.replaceRange(out.join('\n'), { line: a, ch: 0 }, { line: b, ch: cm.getLine(b).length }, '+gexcomment');
      cm.setSelection({ line: a, ch: 0 }, { line: b, ch: cm.getLine(b).length });
    }
    function edDupLine() {
      var cm = ED.cm;
      if (!cm || cm.getOption('readOnly')) return;
      var r = edSelLines(), text = cm.getRange({ line: r[0], ch: 0 }, { line: r[1], ch: cm.getLine(r[1]).length });
      cm.replaceRange('\n' + text, { line: r[1], ch: cm.getLine(r[1]).length }, null, '+gexdup');
    }
    function edMoveLines(d) {
      var cm = ED.cm;
      if (!cm || cm.getOption('readOnly')) return;
      var r = edSelLines(), a = r[0], b = r[1];
      if (a + d < 0 || b + d >= cm.lineCount()) return;
      cm.operation(function () {
        var block = cm.getRange({ line: a, ch: 0 }, { line: b, ch: cm.getLine(b).length });
        if (d < 0) {
          var above = cm.getLine(a - 1);
          cm.replaceRange(block + '\n' + above, { line: a - 1, ch: 0 }, { line: b, ch: cm.getLine(b).length }, '+gexmove');
          cm.setSelection({ line: a - 1, ch: 0 }, { line: b - 1, ch: cm.getLine(b - 1).length });
        } else {
          var below = cm.getLine(b + 1);
          cm.replaceRange(below + '\n' + block, { line: a, ch: 0 }, { line: b + 1, ch: below.length }, '+gexmove');
          cm.setSelection({ line: a + 1, ch: 0 }, { line: b + 1, ch: cm.getLine(b + 1).length });
        }
      });
    }
    window.grefEdDo = function (what) {
      var cm = ED.cm;
      if (!cm) return;
      if (cm.getOption('readOnly')) { edNeed(function () { window.grefEdDo(what); }); return; }
      if (what === 'undo') cm.undo();
      else if (what === 'redo') cm.redo();
      else if (what === 'comment') edToggleComment();
      cm.focus();
    };

    // typing suggestions for G and M codes, from the Reference database
    var ED_CODES = null;
    function edCodes() {
      if (ED_CODES) return ED_CODES;
      ED_CODES = [];
      var seen = {};
      DATA.gcodes.forEach(function (e) {
        [e.code].concat(e.aliases || []).forEach(function (c) {
          if (!/^[GM]\d+(\.\d+)?$/.test(c) || seen[c] || /^[GM]0\d/.test(c)) return;
          seen[c] = true;
          ED_CODES.push({ code: c, name: e.name, n: parseFloat(c.slice(1)), L: c.charAt(0) });
        });
      });
      ED_CODES.sort(function (a, b) { return a.L === b.L ? a.n - b.n : (a.L < b.L ? -1 : 1); });
      return ED_CODES;
    }
    function edHint(cm, forced) {
      if (cm.getOption('readOnly') || !ED.CM.showHint) return;
      cm.showHint({
        completeSingle: false, closeCharacters: /[\s()\[\];]/, container: null,
        hint: function (cm) {
          var c = cm.getCursor(), before = cm.getLine(c.line).slice(0, c.ch);
          if (before.indexOf('(') >= 0 && before.lastIndexOf('(') > before.lastIndexOf(')')) return null;
          var m = /(^|[^A-Za-z0-9.#])([GgMm])(\d*\.?\d*)$/.exec(before);
          if (!m) return null;
          var pre = (m[2] + m[3]).toUpperCase();
          var list = edCodes().filter(function (x) { return x.code.indexOf(pre) === 0 && (forced || x.code !== pre); });
          if (!list.length) return null;
          return {
            from: { line: c.line, ch: c.ch - pre.length }, to: c,
            list: list.slice(0, 60).map(function (x) {
              return { text: x.code + ' ', render: function (el) { el.innerHTML = '<b>' + esc(x.code) + '</b><span>' + esc(x.name) + '</span>'; } };
            })
          };
        }
      });
      var w = cm.state.completionActive && cm.state.completionActive.widget;
      if (w && w.hints) w.hints.className += ' gex-hints';
    }

    /* ---------------- touch keys ---------------- */
    function edKeysRow() {
      var el = document.getElementById('gex-keys');
      if (!el) return;
      // two full rows of 13, then Delete, a wide Space bar and New line
      var keys = ['G', 'M', 'T', 'S', 'F', 'X', 'Y', 'Z', 'I', 'J', 'R', 'P', '(', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '-', ')'];
      el.innerHTML = keys.map(function (k) { return '<button class="gcfg-btn gex-key" data-k="' + k + '">' + k + '</button>'; }).join('') +
        '<button class="gcfg-btn gex-key wide" data-k="BS">&#9003; Delete</button>' +
        '<button class="gcfg-btn gex-key space" data-k=" ">Space</button>' +
        '<button class="gcfg-btn gex-key wide" data-k="NL">&#9166; New line</button>';
      el.style.display = ED.keys ? '' : 'none';
      var kb = document.getElementById('gex-keysbtn');
      if (kb) kb.classList.toggle('on', ED.keys);
      el.onpointerdown = function (e) { e.preventDefault(); };
      el.onmousedown = function (e) { e.preventDefault(); };
      el.onclick = function (e) {
        var b = e.target.closest ? e.target.closest('[data-k]') : null;
        var cm = ED.cm;
        if (!b || !cm) return;
        if (cm.getOption('readOnly')) { edNeed(); return; }
        var k = b.getAttribute('data-k');
        if (k === 'BS') cm.execCommand('delCharBefore');
        else if (k === 'NL') cm.replaceSelection('\n');
        else { cm.replaceSelection(k); if (/[GgMm0-9.]/.test(k)) edHint(cm, false); }
        cm.focus();
      };
    }
    window.grefEdKeys = function () {
      // in View it only asks when opening them: closing them changes nothing
      if (!ED.keys && ED.cm && ED.cm.getOption('readOnly')) { edNeed(window.grefEdKeys); return; }
      ED.keys = !ED.keys; edKeysRow(); if (ED.cm) ED.cm.refresh();
    };

    /* ---------------- find and replace ---------------- */
    function edFindRe(flags) {
      var f = ED.find;
      if (!f.q) return null;
      var src = f.re ? f.q : f.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (f.word) src = '(?<![A-Za-z0-9.])(?:' + src + ')(?![0-9.])';
      try { return new RegExp(src, (flags || 'g') + (f.cs ? '' : 'i')); } catch (e) { return null; }
    }
    function edFindRow() {
      var el = document.getElementById('gex-find');
      if (!el) return;
      var f = ED.find;
      el.style.display = f.open ? '' : 'none';
      var fb = document.getElementById('gex-findbtn');
      if (fb) fb.classList.toggle('on', f.open);
      if (!f.open) return;
      if (!document.getElementById('gex-fq')) {
        var tog = function (k, label, title) { return '<button class="gcfg-btn gex-b gex-tog' + (f[k] ? ' on' : '') + '" data-tog="' + k + '" title="' + title + '">' + label + '</button>'; };
        el.innerHTML = '<div class="gex-frow"><input id="gex-fq" class="gex-in" placeholder="Find (e.g. F60, or Z-0.0625)" spellcheck="false" autocomplete="off">' +
          tog('cs', 'Aa', 'Match case') + tog('word', 'Whole word', 'Whole word only: F6 won\u2019t match F60') + tog('re', '.*', 'Pattern (regular expression)') +
          tog('sel', 'In selection', 'Only inside the lines selected when this was switched on') +
          '<span id="gex-fc" class="gex-fc"></span>' +
          '<button class="gcfg-btn gex-b" onclick="grefEdFindStep(-1)" title="Previous (Shift+Enter)" aria-label="Previous match">&#9650;</button>' +
          '<button class="gcfg-btn gex-b" onclick="grefEdFindStep(1)" title="Next (Enter)" aria-label="Next match">&#9660;</button>' +
          '<button class="gcfg-btn gex-b" onclick="grefEdFindClose()" title="Close (Escape)" aria-label="Close find">&#10005;</button></div>' +
          '<div class="gex-frow"><input id="gex-fr" class="gex-in" placeholder="Replace with" spellcheck="false" autocomplete="off">' +
          '<button class="gcfg-btn gex-b" id="gex-rep1" onclick="grefEdReplace(false)">Replace</button>' +
          '<button class="gcfg-btn gex-b" id="gex-repall" onclick="grefEdReplace(true)">Replace all</button>' +
          '<span class="gex-dim" style="font-size:0.72rem">Enter: next &middot; Shift+Enter: previous &middot; Ctrl+Enter: replace all</span></div>';
        var fq = document.getElementById('gex-fq'), fr = document.getElementById('gex-fr');
        fq.value = f.q; fr.value = f.repl;
        fq.oninput = function () { f.q = fq.value; edFindUpdate(); edFindStep(0); };
        fr.oninput = function () { f.repl = fr.value; };
        var keys = function (e) {
          if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); edFindClose(); return; }
          if (e.key === 'Enter') {
            e.preventDefault();
            if (e.target === fr) { if (e.ctrlKey || e.metaKey) window.grefEdReplace(true); else window.grefEdReplace(false); }
            else edFindStep(e.shiftKey ? -1 : 1);
          }
          if ((e.ctrlKey || e.metaKey) && /^[sS]$/.test(e.key)) { e.preventDefault(); edSave(); }
        };
        fq.onkeydown = keys; fr.onkeydown = keys;
        el.onclick = function (e) {
          var t = e.target.closest ? e.target.closest('[data-tog]') : null;
          if (!t) return;
          var k = t.getAttribute('data-tog');
          f[k] = !f[k];
          if (k === 'sel') f.range = f.sel && ED.cm ? edSelLines() : null;
          t.classList.toggle('on', f[k]);
          edFindUpdate();
        };
      }
      edButtons();
      edFindUpdate();
    }
    function edFindOpen(replace) {
      var f = ED.find, cm = ED.cm;
      f.open = true;
      if (cm) {
        var s = cm.getSelection();
        if (s && s.indexOf('\n') < 0) f.q = s;
      }
      var fq = document.getElementById('gex-fq');
      if (fq) fq.value = f.q;
      edFindRow();
      var target = document.getElementById(replace ? 'gex-fr' : 'gex-fq');
      if (target) { target.focus(); target.select(); }
    }
    function edFindClose() {
      ED.find.open = false;
      if (ED.cm && ED.find.overlay) { ED.cm.removeOverlay(ED.find.overlay); ED.find.overlay = null; }
      edFindRow();
      if (ED.cm) ED.cm.focus();
    }
    window.grefEdFind = function () { if (ED.find.open) edFindClose(); else edFindOpen(false); };
    window.grefEdFindClose = edFindClose;
    window.grefEdFindStep = function (d) { edFindStep(d); };

    function edInScope(line) { var f = ED.find; return !f.sel || !f.range || (line >= f.range[0] && line <= f.range[1]); }
    function edFindUpdate() {
      var cm = ED.cm, f = ED.find;
      if (!cm) return;
      if (f.overlay) { cm.removeOverlay(f.overlay); f.overlay = null; }
      var re = edFindRe('g'), fc = document.getElementById('gex-fc');
      f.count = 0;
      if (re) {
        var lines = edLines();
        for (var i = 0; i < lines.length; i++) {
          if (!edInScope(i)) continue;
          re.lastIndex = 0;
          var m;
          while ((m = re.exec(lines[i])) !== null) { if (!m[0].length) { re.lastIndex++; continue; } f.count++; }
        }
        var ore = edFindRe('g');
        f.overlay = { token: function (stream) {
          if (!edInScope(stream.lineOracle ? stream.lineOracle.line : -1) && f.sel) { stream.skipToEnd(); return null; }
          ore.lastIndex = stream.pos;
          var mm = ore.exec(stream.string);
          if (mm && mm.index === stream.pos && mm[0].length) { stream.pos += mm[0].length; return 'gex-hit'; }
          if (mm && mm.index > stream.pos) { stream.pos = mm.index; return null; }
          stream.skipToEnd(); return null;
        } };
        cm.addOverlay(f.overlay);
      }
      if (fc) fc.textContent = !f.q ? '' : !re ? 'pattern not valid' : f.count ? f.count + ' found' : 'not found';
    }
    // next / previous match from the cursor; 0 = from the start of the selection
    function edFindStep(d) {
      var cm = ED.cm, re = edFindRe('g');
      if (!cm || !re) return;
      var lines = edLines(), n = lines.length;
      var start = d < 0 ? cm.getCursor('from') : d > 0 ? cm.getCursor('to') : cm.getCursor('from');
      var found = null, i, k, m;
      for (k = 0; k <= n && !found; k++) {
        i = d < 0 ? (start.line - k + n) % n : (start.line + k) % n;
        if (!edInScope(i)) continue;
        var hits = [];
        re.lastIndex = 0;
        while ((m = re.exec(lines[i])) !== null) { if (!m[0].length) { re.lastIndex++; continue; } hits.push([m.index, m.index + m[0].length]); }
        if (!hits.length) continue;
        if (d < 0) {
          for (var q = hits.length - 1; q >= 0; q--) if (k > 0 || hits[q][1] <= start.ch && !(hits[q][0] === start.ch)) { found = [i, hits[q]]; break; }
          if (!found && k === n) found = [i, hits[hits.length - 1]];
        } else {
          for (var p = 0; p < hits.length; p++) if (k > 0 || hits[p][0] >= start.ch) { found = [i, hits[p]]; break; }
          if (!found && k === n) found = [i, hits[0]];
        }
      }
      var fc = document.getElementById('gex-fc');
      if (!found) { if (fc && ED.find.q) fc.textContent = 'not found'; return; }
      cm.setSelection({ line: found[0], ch: found[1][0] }, { line: found[0], ch: found[1][1] });
      cm.scrollIntoView({ from: { line: found[0], ch: found[1][0] }, to: { line: found[0], ch: found[1][1] } }, Math.round(cm.getScrollInfo().clientHeight / 3));
      if (fc && ED.find.count) {
        var idx = 0;
        for (var j = 0; j < found[0]; j++) if (edInScope(j)) { re.lastIndex = 0; while ((m = re.exec(lines[j])) !== null) { if (!m[0].length) { re.lastIndex++; continue; } idx++; } }
        re.lastIndex = 0;
        while ((m = re.exec(lines[found[0]])) !== null && m.index < found[1][0]) { if (!m[0].length) { re.lastIndex++; continue; } idx++; }
        fc.textContent = (idx + 1) + ' of ' + ED.find.count;
      }
    }
    function edReplText(match) {
      var f = ED.find, one = edFindRe('');
      if (!f.re) return f.repl;
      return match.replace(one, f.repl);
    }
    window.grefEdReplace = function (all) {
      var cm = ED.cm, f = ED.find, re = edFindRe('g');
      if (!cm || !re) return;
      if (cm.getOption('readOnly')) { edNeed(function () { window.grefEdReplace(all); }); return; }
      f.repl = (document.getElementById('gex-fr') || {}).value || '';
      if (!all) {
        var sel = cm.getSelection(), one = edFindRe('');
        var whole = one && new RegExp('^(?:' + one.source + ')$', one.flags);
        if (sel && whole && whole.test(sel)) cm.replaceSelection(edReplText(sel), 'end', '+gexreplace');
        edFindUpdate();
        edFindStep(1);
        return;
      }
      var lines = edLines(), first = -1, last = -1, count = 0, out = [];
      for (var i = 0; i < lines.length; i++) {
        var nl = lines[i];
        if (edInScope(i)) {
          re.lastIndex = 0;
          nl = lines[i].replace(re, function (mm) { if (!mm.length) return mm; count++; return edReplText(mm); });
        }
        if (nl !== lines[i]) { if (first < 0) first = i; last = i; }
        out.push(nl);
      }
      if (!count) { edToast('Nothing to replace'); return; }
      // one change, so a single Undo takes the whole replace back
      cm.replaceRange(out.slice(first, last + 1).join('\n'), { line: first, ch: 0 }, { line: last, ch: lines[last].length }, '+gexreplace');
      edFindUpdate();
      edToast('Replaced ' + count + ' on ' + (function () { var n = 0; for (var k = first; k <= last; k++) if (out[k] !== lines[k]) n++; return n; })() + ' lines. Undo takes them all back.');
    };

    /* ---------------- Save, Save as, Commit to job ---------------- */
    function edModal(html, onKey) {
      var el = document.getElementById('gex-modal');
      if (!el) return;
      el.innerHTML = '<div class="gex-dlg" role="dialog" aria-modal="true">' + html + '</div>';
      el.style.display = 'flex';
      el.onclick = function (e) { if (e.target === el) edModalClose(); };
      el.onkeydown = function (e) { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); edModalClose(); } else if (onKey) onKey(e); };
      var f = el.querySelector('.gex-dlg .primary') || el.querySelector('.gex-dlg button');
      if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
    }
    function edModalClose() {
      var el = document.getElementById('gex-modal');
      if (el) { el.style.display = 'none'; el.innerHTML = ''; }
      if (ED.cm) ED.cm.focus();
    }
    window.grefEdModalClose = edModalClose;
    function edModalOpen() { var el = document.getElementById('gex-modal'); return !!el && el.style.display !== 'none'; }
    function edToast(msg, bad) {
      var t = document.getElementById('gex-toast');
      if (!t) return;
      t.textContent = msg;
      t.className = 'gex-toast' + (bad ? ' bad' : '');
      t.style.display = '';
      clearTimeout(ED.toastT);
      ED.toastT = setTimeout(function () { t.style.display = 'none'; }, bad ? 7000 : 3500);
    }
    function edProbSummary() {
      var e = 0, w = 0;
      ED.probs.forEach(function (p) { if (p.sev === 'err') e++; else if (p.sev === 'warn') w++; });
      if (!e && !w) return '';
      var list = ED.probs.filter(function (p) { return p.sev !== 'info'; }).slice(0, 4)
        .map(function (p) { return esc(p.title) + ' (line ' + (p.line + 1) + ')'; }).join(' &middot; ');
      return '<div class="gex-warnbox">&#9650; ' + (e ? e + ' error' + (e > 1 ? 's' : '') : '') + (e && w ? ' and ' : '') +
             (w ? w + ' warning' + (w > 1 ? 's' : '') : '') + ' still in the code: ' + list + '</div>';
    }
    function edText() { return ED.cm.getValue('\n'); }
    function edOut(text) { return ED.file.eol === '\r\n' ? text.replace(/\n/g, '\r\n') : text; }

    function edSave() {
      if (!ED.cm || ED.job.locked) return;
      if (ED.src === 'paste' || !ED.file.path) { edSaveAs(); return; }
      edAnalyze();
      if (!edDirty()) { edToast('Nothing to save: no changes since the file was opened'); return; }
      var shown = ED.hunks.slice(0, 30).map(function (x) { return edHunkHtml(x, 0, false); }).join('') +
                  (ED.hunks.length > 30 ? '<div class="gex-hint">and ' + (ED.hunks.length - 30) + ' more changes.</div>' : '');
      edModal('<h3>Save over ' + esc(ED.file.name) + '?</h3>' +
        '<p class="gex-sub">This replaces the file in ncSender\u2019s file list and loads it again as the job. The old version is kept in History. What changed:</p>' +
        '<div class="gex-mb">' + edProbSummary() + shown + '</div>' +
        '<div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Cancel</button>' +
        '<button class="gcfg-btn gex-b" onclick="grefEdSaveAs()">Save as a new file&hellip;</button>' +
        '<button class="gcfg-btn gex-b primary" id="gex-dosave" onclick="grefEdDoSave(false)">Save</button></div>');
    }
    window.grefEdSave = function () { edMenuClose(); edSave(); };
    window.grefEdSaveMenu = function () {
      var can = ED.can || {}, paste = ED.src === 'paste';
      var it = function (id, on, fn, label, key, hint) {
        return '<button class="gex-mi gex-mi2" id="' + id + '" role="menuitem"' + (on ? '' : ' disabled') + ' onclick="' + fn + '()"><span><b>' + label + '</b>' + (key ? '<kbd>' + key + '</kbd>' : '') + '<i>' + hint + '</i></span></button>';
      };
      edMenuOpen('gex-savebtn',
        (paste ? '' : it('gex-save', can.save, 'grefEdSave', 'Save', 'Ctrl+S', ED.file.path ? 'Replace ' + esc(ED.file.name) + '. The old version is kept in History.' : 'This job isn\u2019t a file in ncSender\u2019s list yet: use Save as.')) +
        it('gex-saveas', can.saveAs, 'grefEdSaveAs', 'Save as\u2026', '', 'Keep it as a new file, and load that as the job.') +
        it('gex-commit', can.commit, 'grefEdCommit', 'Commit to job', '', 'Load your edits as the job, without changing any file.'), true);
    };
    window.grefEdDoSave = function (overwrite) {
      var path = ED.file.path, text = edText(), btn = document.getElementById('gex-dosave');
      if (btn) { btn.disabled = true; btn.textContent = 'Saving\u2026'; }
      ED.busy = true;
      // the file may have changed on ncSender since it was opened here
      fetch(apiBase() + '/api/gcode-files/file?path=' + encodeURIComponent(path)).then(edJson).then(function (j) {
        var now = String(j.content !== undefined ? j.content : j.Content || '').replace(/\r\n?/g, '\n');
        if (!overwrite && now !== ED.file.saved) {
          edModal('<h3>' + esc(ED.file.name) + ' changed on ncSender</h3>' +
            '<p class="gex-sub">Someone saved or uploaded a different version since you opened it here. Saving now replaces that version with yours (it is kept in History).</p>' +
            '<div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Cancel</button>' +
            '<button class="gcfg-btn gex-b" onclick="grefEdSaveAs()">Save mine as a new file&hellip;</button>' +
            '<button class="gcfg-btn gex-b primary" id="gex-dosave" onclick="grefEdDoSave(true)">Save over it</button></div>');
          throw null;
        }
        return edHistKeep(path, edOut(now)).catch(function () { return null; });
      }).then(function () {
        return edPost('/api/gcode-files/file/save', { path: path, content: edOut(text) });
      }).then(function () {
        return edPost('/api/gcode-files/load', { path: path });
      }).then(function () {
        ED.file.saved = text;
        edAfterJobChange();
        edModalClose();
        edToast('Saved ' + ED.file.name + ' and loaded it in ncSender');
        ED.busy = false;
      }).catch(function (err) {
        ED.busy = false;
        if (err === null) return;
        edModal('<h3>Couldn\u2019t save</h3><p class="gex-sub">' + esc(String(err && err.message || err)) + '. Your edits are still here.</p>' +
          '<div class="gex-mf"><button class="gcfg-btn gex-b primary" onclick="grefEdModalClose()">OK</button></div>');
      });
    };

    var ED_TREE = null;
    function edSaveAs() {
      if (!ED.cm || ED.job.locked) return;
      var cur = ED.src === 'file' && ED.file.path ? ED.file.path : '';
      var dir = cur.indexOf('/') > 0 ? cur.slice(0, cur.lastIndexOf('/')) : '';
      var base = ED.src === 'paste' ? 'scratch.nc' : (ED.file.name || 'job.nc');
      var dot = base.lastIndexOf('.');
      var suggest = ED.src === 'paste' ? base : (dot > 0 ? base.slice(0, dot) + '-edited' + base.slice(dot) : base + '-edited');
      ED_TREE = { folders: [''], files: {}, dir: dir };
      edModal('<h3>Save as</h3><p class="gex-sub">Pick a folder in ncSender\u2019s file list and a name. The new file is loaded as the job.</p>' +
        '<div class="gex-mb"><div class="gex-tree" id="gex-tree"><div class="gex-hint">Reading ncSender\u2019s folders&hellip;</div></div>' +
        '<label class="gex-field">File name<input class="gex-in" id="gex-saname" spellcheck="false" autocomplete="off"></label>' +
        '<div id="gex-samsg" class="gex-hint" style="min-height:1.2em"></div></div>' +
        '<div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Cancel</button>' +
        '<button class="gcfg-btn gex-b primary" id="gex-dosaveas" onclick="grefEdDoSaveAs(false)">Save</button></div>',
        function (e) { if (e.key === 'Enter' && e.target && e.target.id === 'gex-saname') { e.preventDefault(); window.grefEdDoSaveAs(false); } });
      var nm = document.getElementById('gex-saname');
      nm.value = suggest;
      nm.oninput = function () { var m = document.getElementById('gex-samsg'); if (m) m.textContent = ''; var b = document.getElementById('gex-dosaveas'); if (b) b.textContent = 'Save'; };
      try { nm.focus(); nm.setSelectionRange(0, suggest.lastIndexOf('.') > 0 ? suggest.lastIndexOf('.') : suggest.length); } catch (e) {}
      fetch(apiBase() + '/api/gcode-files').then(edJson).then(function (t) {
        var tree = t.tree || t.Tree || [];
        (function walk(list, depth) {
          list.forEach(function (e) {
            var type = e.type || e.Type, p = e.path || e.Path || '';
            if (type === 'folder') { ED_TREE.folders.push(p); walk(e.children || e.Children || [], depth + 1); }
            else ED_TREE.files[p] = true;
          });
        })(tree, 0);
        if (ED_TREE.folders.indexOf(dir) < 0) ED_TREE.dir = '';
        edTreeHtml();
      }).catch(function () { edTreeHtml(); });
    }
    function edTreeHtml() {
      var el = document.getElementById('gex-tree');
      if (!el) return;
      el.innerHTML = ED_TREE.folders.map(function (p) {
        var depth = p ? p.split('/').length : 0;
        return '<button class="gex-fold' + (p === ED_TREE.dir ? ' on' : '') + '" style="padding-left:' + (10 + depth * 18) + 'px !important" data-dir="' + esc(p) + '">' +
               '&#128193; ' + esc(p ? p.split('/').pop() : 'Files (top level)') + '</button>';
      }).join('');
      el.onclick = function (e) {
        var b = e.target.closest ? e.target.closest('[data-dir]') : null;
        if (!b) return;
        ED_TREE.dir = b.getAttribute('data-dir');
        edTreeHtml();
        var s = document.getElementById('gex-dosaveas'); if (s) s.textContent = 'Save';
      };
    }
    window.grefEdSaveAs = function () { edMenuClose(); edSaveAs(); };
    window.grefEdDoSaveAs = function (overwrite) {
      var nm = document.getElementById('gex-saname'), msg = document.getElementById('gex-samsg');
      var name = (nm && nm.value || '').trim();
      if (!name || /[\/\\]/.test(name) || name.indexOf('..') >= 0 || name.charAt(0) === '.') {
        if (msg) msg.textContent = 'Use a plain file name: no slashes, and not starting with a dot.';
        return;
      }
      if (name.indexOf('.') < 0) name += '.nc';
      var path = (ED_TREE.dir ? ED_TREE.dir + '/' : '') + name;
      var btn = document.getElementById('gex-dosaveas');
      if (ED_TREE.files[path] && !overwrite) {
        if (msg) msg.innerHTML = '<span style="color:#e3b341">' + esc(name) + ' already exists in this folder. Press <b>Replace it</b> to save over it.</span>';
        if (btn) { btn.textContent = 'Replace it'; btn.onclick = function () { window.grefEdDoSaveAs(true); }; }
        return;
      }
      var text = edText(), fromPaste = ED.src === 'paste';
      if (btn) { btn.disabled = true; btn.textContent = 'Saving\u2026'; }
      ED.busy = true;
      edPost('/api/gcode-files/file/save', { path: path, content: edOut(text) }).then(function () {
        return edPost('/api/gcode-files/load', { path: path });
      }).then(function () {
        // the saved copy is now ncSender's job and what this editor has open
        var doc = fromPaste ? new ED.CM.Doc(text, 'gcode-explorer') : ED.docs.file;
        ED.docs.file = doc;
        ED.file.path = ED.file.src = ED.openKey = path; ED.file.name = name; ED.file.saved = text; ED.file.note = ''; ED.file.newer = null; ED.file.status = 'ready';
        ED.hist = null;
        if (fromPaste) { ED.edit.file = true; state.src = 'file'; ED.src = 'file'; }
        edAfterJobChange();
        edModalClose();
        renderExplain();
        edToast('Saved ' + path + ' and loaded it in ncSender');
        ED.busy = false;
      }).catch(function (err) {
        ED.busy = false;
        if (btn) { btn.disabled = false; btn.textContent = 'Save'; }
        if (msg) msg.innerHTML = '<span style="color:#ff6b81">Couldn\u2019t save: ' + esc(String(err && err.message || err)) + '</span>';
      });
    };

    function edCommit() {
      if (!ED.cm || ED.job.locked) return;
      edAnalyze();
      var fromFile = ED.src === 'file';
      var shown = fromFile ? (ED.hunks.length ? ED.hunks.slice(0, 30).map(function (x) { return edHunkHtml(x, 0, false); }).join('') : '<div class="gex-hint">No changes from the saved file.</div>') : '';
      edModal('<h3>Commit to the job</h3>' +
        '<p class="gex-sub">' + (fromFile
          ? 'ncSender will run this edited copy. The file in ncSender\u2019s list stays as it was, so you can try a change first and save it later.'
          : 'ncSender will run the scratch pad as the job. Nothing is saved to a file.') + '</p>' +
        '<div class="gex-mb">' + edProbSummary() + shown + '</div>' +
        '<div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Cancel</button>' +
        '<button class="gcfg-btn gex-b primary" id="gex-docommit" onclick="grefEdDoCommit()">Commit to job</button></div>');
    }
    window.grefEdCommit = function () { edMenuClose(); edCommit(); };
    window.grefEdDoCommit = function () {
      var fromFile = ED.src === 'file', btn = document.getElementById('gex-docommit');
      if (btn) { btn.disabled = true; btn.textContent = 'Loading\u2026'; }
      ED.busy = true;
      var name = fromFile ? (ED.file.name || 'job.nc') : 'scratch.nc';
      var body = { content: edOut(edText()), filename: name };
      if (fromFile && ED.file.path) body.sourceFile = ED.file.path;
      edPost('/api/gcode-files/load-temp', body).then(function () {
        edAfterJobChange();
        edModalClose();
        ED.busy = false;
        edToast(fromFile ? 'ncSender now runs your edited copy. The file is unchanged.' : 'ncSender now runs the scratch pad as the job.');
      }).catch(function (err) {
        ED.busy = false;
        if (btn) { btn.disabled = false; btn.textContent = 'Commit to job'; }
        edToast('Couldn\u2019t load it in ncSender: ' + String(err && err.message || err), true);
      });
    };

    // ncSender has a new job: read back what it runs now
    function edAfterJobChange() {
      ED.file.jobCopy = null;
      edJobStatus().then(edReadCopy).catch(function () {});
      edSchedule(true);
      edDirtyChip();
      edNote();
    }

    window.grefEdReload = function (force) {
      if (!force && edDirtyFile()) {
        edModal('<h3>Reload ' + esc(ED.file.name) + '?</h3><p class="gex-sub">This opens the file from ncSender again. Your unsaved edits here are dropped.</p>' +
          '<div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Cancel</button>' +
          '<button class="gcfg-btn gex-b primary" onclick="grefEdModalClose();grefEdReload(true)">Reload</button></div>');
        return;
      }
      ED.docs.file = null;
      ED.file = edNewFile();
      edOpenFile(true);
    };

    // Escape: close the editor's own pop-ups first, not the ncSender dialog
    function edWantsEscape(e) {
      if (!ED.on || state.tab !== 'explain') return false;
      if (edModalOpen()) return true;
      var mn = document.getElementById('gex-menu');
      if (mn && mn.style.display !== 'none') { edMenuClose(); if (e) { e.stopPropagation(); e.preventDefault(); } return true; }
      if (ED.cm && ED.cm.state.completionActive) return true;
      var t = e && e.target;
      if (ED.find.open && t && t.closest && (t.closest('#gex-find') || t.closest('.CodeMirror'))) return true;
      return false;
    }
    /* ================= end of G-code Editor ================= */

    /* ================= G-code Editor tools (preview, Tools, Insert, Outline, History, Run from line) ================= */
    var ED_HIST_DIR = '.gcode-explorer/history/';
    var ED_HIST_KEEP = 10;
    var ED_FUNC_COMMENT = /^\(\s*(MSG|PRINT|DEBUG|LOG|ABORT|DONGLE|PLUGIN)\b/i;
    function edLS(k, v) {
      try { if (v === undefined) return window.localStorage ? localStorage.getItem('gex-' + k) : null; localStorage.setItem('gex-' + k, v); } catch (e) { return null; }
    }

    // plugin settings are stored whole, so read them and change only our part
    function pluginSettingsSave(patch) {
      var url = apiBase() + '/api/plugins/' + ED_PLUGIN + '/settings';
      return fetch(url).then(function (r) { return r && r.ok ? r.json() : {}; }).catch(function () { return {}; })
        .then(function (cur) {
          var next = {}, k;
          for (k in (cur || {})) next[k] = cur[k];
          for (k in patch) next[k] = patch[k];
          return fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next) });
        });
    }
    function edLoadSettings() {
      if (ED.settings) return Promise.resolve(ED.settings);
      return Promise.all([
        fetch(apiBase() + '/api/plugins/' + ED_PLUGIN + '/settings').then(function (r) { return r && r.ok ? r.json() : {}; }).catch(function () { return {}; }),
        fetch(apiBase() + '/api/settings').then(function (r) { return r && r.ok ? r.json() : {}; }).catch(function () { return {}; })
      ]).then(function (got) {
        var snips = got[0] && got[0].snippets;
        if (typeof snips === 'string') { try { snips = JSON.parse(snips); } catch (e) { snips = []; } }
        var sz = parseFloat(got[1] && (got[1].safeZHeight !== undefined ? got[1].safeZHeight : got[1].SafeZHeight));
        var up = got[1] && (got[1].unitsPreference || got[1].UnitsPreference) || '';
        ED.settings = { snippets: Array.isArray(snips) ? snips : [], safeZ: isFinite(sz) ? sz : -5, inchApp: /imperial|inch/i.test(String(up)) };
        return ED.settings;
      });
    }

    /* ---------- reading words and modes on a line ---------- */
    function edCode(line) { return line.replace(/\([^)]*\)?/g, ' ').replace(/;.*$/, ''); }
    function edStep(st, line) {
      var c = edCode(line).toUpperCase(), re = /G\s*0*(\d+(?:\.\d+)?)/g, m;
      while ((m = re.exec(c)) !== null) {
        var g = m[1];
        if (g === '20') st.inch = true; else if (g === '21') st.inch = false;
        else if (g === '90') st.abs = true; else if (g === '91') st.abs = false;
        else if (g === '0' || g === '1' || g === '2' || g === '3') st.motion = +g;
        else if (/^38\.\d$/.test(g) || g === '80') st.motion = -1;
      }
      st.g53 = /G\s*0*53(?!\.)/.test(c);
      st.nonmove = /G\s*0*(4|10|28|30|92)(?![.\d])/.test(c) || /G\s*0*(28|30|92)\.\d/.test(c);
      return st;
    }
    // call fn(letter, number text, st) for each word outside comments; it
    // returns the word's replacement or null to keep it
    function edMapWords(line, st, fn) {
      if (/[#\[]/.test(edCode(line))) return line;
      var out = '', i = 0, n = line.length, m;
      while (i < n) {
        var c = line.charAt(i);
        if (c === '(') { var j = line.indexOf(')', i); if (j < 0) j = n - 1; out += line.slice(i, j + 1); i = j + 1; continue; }
        if (c === ';') { out += line.slice(i); break; }
        if (/[A-Za-z]/.test(c) && (m = /^([A-Za-z])(\s*)([+-]?(?:\d+\.?\d*|\.\d+))/.exec(line.slice(i)))) {
          var r = fn(m[1].toUpperCase(), m[3], st);
          out += r === null || r === undefined ? m[0] : r;
          i += m[0].length; continue;
        }
        out += c; i++;
      }
      return out;
    }
    function edNum(v, dec) {
      // round half away from zero on the decimal value (1.5875 -> 1.588), not its float
      var a = Number(Math.abs(v).toPrecision(12));
      var r = Number(Math.round(Number(a + 'e' + dec)) + 'e-' + dec) * (v < 0 ? -1 : 1);
      var s = r.toFixed(dec);
      if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
      return s === '-0' ? '0' : s;
    }
    function edDecOf(t) { var k = t.indexOf('.'); return k < 0 ? 0 : t.length - k - 1; }

    /* ---------- Tools ---------- */
    var ED_TOOLS = {
      feed: { label: 'Scale feed rates', hint: 'F \u00d7 %', fields: [['pct', 'Feed rates to', '%', 80]],
        map: function (o) { return function (L, t) { if (L !== 'F') return null; var v = parseFloat(t) * o.pct / 100; return 'F' + edNum(v, Math.max(edDecOf(t), v < 10 ? 2 : 1)); }; },
        ok: function (o) { return o.pct > 0 && o.pct !== 100; } },
      spindle: { label: 'Set spindle speed', hint: 'S', fields: [['rpm', 'Every spindle speed (S) above 0 becomes', 'rpm', 18000]],
        map: function (o) { return function (L, t) { return L === 'S' && parseFloat(t) > 0 ? 'S' + edNum(o.rpm, 0) : null; }; },
        ok: function (o) { return o.rpm > 0; } },
      zshift: { label: 'Shift cut depths', hint: 'Z \u00b1', fields: [['dz', 'Move every cutting depth below zero by', 'units', -0.1]],
        note: 'Negative goes deeper, positive shallower. Only cutting moves (G1, G2, G3) below Z0 in absolute mode change; rapids and the safe heights above the work don\u2019t.',
        map: function (o) { return function (L, t, st) {
          if (L !== 'Z' || !st.abs || st.g53 || st.nonmove || !(st.motion >= 1 && st.motion <= 3)) return null;
          var v = parseFloat(t); if (!(v < 0)) return null;
          var d = o.dz * (o.inch === st.inch ? 1 : (st.inch ? 1 / 25.4 : 25.4));
          return 'Z' + edNum(v + d, Math.max(edDecOf(t), st.inch ? 4 : 3)); }; },
        ok: function (o) { return o.dz !== 0; } },
      round: { label: 'Round decimals', hint: 'X1.25000 \u2192 X1.25', fields: [['dec', 'Keep at most', 'decimals', 3]],
        map: function (o) { return function (L, t) { return /[XYZIJKRABC]/.test(L) && edDecOf(t) > o.dec ? L + edNum(parseFloat(t), o.dec) : null; }; },
        ok: function (o) { return o.dec >= 0 && o.dec <= 6; } },
      units: { label: 'Convert inches to mm', hint: 'G20 \u2192 G21', fields: [],
        note: 'Every distance and feed on lines in inches (after G20) is multiplied by 25.4, and G20 becomes G21. Lines already in mm stay as they are.',
        map: function () { return function (L, t, st) {
          if (L === 'G' && /^0*20$/.test(t)) return 'G21';
          if (!st.inch) return null;
          if (/[XYZIJKRQ]/.test(L) || L === 'F') return L + edNum(parseFloat(t) * 25.4, L === 'F' ? 1 : 3);
          return null; }; },
        ok: function () { return true; } },
      strip: { label: 'Remove comments', hint: '( ) ;', fields: [], note: 'Comments that do something are kept: (MSG, \u2026), (PRINT, \u2026), (DEBUG, \u2026) and ncSender\u2019s (DONGLE\u2026) and (PLUGIN\u2026) lines.',
        line: function (l) {
          if (!/[(;]/.test(l)) return l;
          var out = l.replace(/\([^)]*\)?/g, function (m) { return ED_FUNC_COMMENT.test(m) ? m : ''; }).replace(/;.*$/, '');
          out = out.replace(/\s+$/, '');
          return out.trim() ? out : (l.trim() ? null : l);
        }, ok: function () { return true; } },
      nums: { label: 'Remove line numbers', hint: 'N123', fields: [],
        map: function () { return function (L) { return L === 'N' ? '' : null; }; }, tidy: true, ok: function () { return true; } },
      blank: { label: 'Remove blank lines', hint: '', fields: [], line: function (l) { return l.trim() ? l : null; }, ok: function () { return true; } }
    };
    function edToolRange() {
      var cm = ED.cm, a = cm.getCursor('from'), b = cm.getCursor('to');
      if (b.line > a.line) { var r = edSelLines(); return { from: r[0], to: r[1], sel: true }; }
      return { from: 0, to: cm.lineCount() - 1, sel: false };
    }
    function edToolRun(id, o) {
      var T = ED_TOOLS[id], lines = edLines(), rg = edToolRange(), st = { inch: false, abs: true, motion: 0 };
      for (var k = 0; k < rg.from; k++) edStep(st, lines[k]);
      var out = [], changed = [], fn = T.map ? T.map(o) : null;
      for (var i = rg.from; i <= rg.to; i++) {
        var l = lines[i], nl;
        if (T.line) nl = T.line(l);
        else {
          // the units tool reads the line in the units it was written in
          var before = { inch: st.inch };
          edStep(st, l);
          var use = id === 'units' ? { inch: before.inch || st.inch, abs: st.abs, motion: st.motion, g53: st.g53, nonmove: st.nonmove } : st;
          if (id === 'units' && /G\s*0*21(?!\d)/i.test(edCode(l))) use.inch = false;
          nl = edMapWords(l, use, fn);
          if (T.tidy) nl = nl.replace(/^\s+/, '');
        }
        if (nl !== null) out.push(nl);
        if (nl !== l && changed.length < 2000000) changed.push([i, l, nl]);
      }
      return { rg: rg, out: out, changed: changed };
    }
    // one change in a tool's list: the part that changes is marked
    function edChRow(c) {
      var a = c[1], b = c[2];
      if (b === null) return '<div class="gex-chrow" data-ln="' + c[0] + '"><span class="gex-chn">' + (c[0] + 1) + '</span><div><div class="gex-dl minus">' + esc(a) + '</div><div class="gex-dl gex-dim">(line removed)</div></div></div>';
      var p = 0, q = 0;
      while (p < a.length && p < b.length && a.charAt(p) === b.charAt(p)) p++;
      while (q < a.length - p && q < b.length - p && a.charAt(a.length - 1 - q) === b.charAt(b.length - 1 - q)) q++;
      // widen to whole words, so S1000 -> S18000 marks the word, not one digit
      while (p > 0 && /[A-Za-z0-9.+\-]/.test(a.charAt(p - 1))) p--;
      while (q > 0 && /[0-9.]/.test(a.charAt(a.length - q))) q--;
      var mk = function (t) { return esc(t.slice(0, p)) + '<mark>' + esc(t.slice(p, t.length - q)) + '</mark>' + esc(t.slice(t.length - q)); };
      return '<div class="gex-chrow" data-ln="' + c[0] + '"><span class="gex-chn">' + (c[0] + 1) + '</span><div><div class="gex-dl minus">' + mk(a) +
             '</div><div class="gex-dl plus">' + mk(b) + '</div></div></div>';
    }
    window.grefEdTool = function (id) {
      edMenuClose();
      if (!ED.cm || ED.job.locked) return;
      if (id === 'comment') { edToggleComment(); return; }
      if (id === 'dup') { edDupLine(); return; }
      var T = ED_TOOLS[id], lines = edLines();
      var first = { inch: false };
      for (var i = 0; i < lines.length && i < 4000; i++) { var c = edCode(lines[i]).toUpperCase(); if (/G\s*0*20(?!\d)/.test(c)) { first.inch = true; break; } if (/G\s*0*21(?!\d)/.test(c)) break; }
      var unit = first.inch ? 'in' : 'mm';
      var rg = edToolRange();
      var h = '<h3>' + esc(T.label) + '</h3><p class="gex-sub">' + (rg.sel ? 'On the <b>' + (rg.to - rg.from + 1) + ' selected lines</b>' : 'On the <b>whole file</b> (select lines first to change only those)') + '.</p><div class="gex-mb">';
      T.fields.forEach(function (f) {
        var dflt = f[3];
        if (id === 'zshift' && first.inch) dflt = -0.005;
        h += '<label class="gex-field">' + esc(f[1]) + '<span style="display:flex;align-items:center;gap:8px"><input class="gex-in gex-num" data-f="' + f[0] + '" type="number" step="any" value="' + dflt + '">' +
             '<span>' + esc(f[2] === 'units' ? unit : f[2]) + '</span></span></label>';
      });
      if (T.note) h += '<div class="gex-hint">' + esc(T.note) + '</div>';
      h += '<div id="gex-toolprev"></div></div><div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Cancel</button>' +
           '<button class="gcfg-btn gex-b primary" id="gex-toolgo">Apply</button></div>';
      edModal(h, function (e) { if (e.key === 'Enter') { e.preventDefault(); var g = document.getElementById('gex-toolgo'); if (g && !g.disabled) g.click(); } });
      var res = null;
      function opts() {
        var o = { inch: first.inch };
        Array.prototype.forEach.call(document.querySelectorAll('#gex-modal .gex-num'), function (inp) { o[inp.getAttribute('data-f')] = parseFloat(inp.value); });
        return o;
      }
      function update() {
        var o = opts(), pv = document.getElementById('gex-toolprev'), go = document.getElementById('gex-toolgo');
        if (!pv) return;
        if (!T.ok(o)) { res = null; pv.innerHTML = '<div class="gex-hint">Enter a value to see what changes.</div>'; go.disabled = true; return; }
        res = edToolRun(id, o);
        var n = res.changed.length;
        go.disabled = !n;
        go.textContent = n ? 'Change ' + n + ' line' + (n === 1 ? '' : 's') : 'Nothing to change';
        pv.innerHTML = '<div class="gex-hint"><b>' + n + '</b> line' + (n === 1 ? '' : 's') + ' will change' +
          (n > 1 ? '. Scroll the list to see them all; tap one to see it in the file.' : n ? '.' : '.') + '</div>' +
          (n ? '<div class="gex-chlist" id="gex-chlist"></div>' : '');
        var list = document.getElementById('gex-chlist');
        if (!list) return;
        // rows are added as the list scrolls, so thousands of changes open at once
        var shown = 0;
        var more = function () {
          var end = Math.min(n, shown + 200), h = '';
          for (; shown < end; shown++) h += edChRow(res.changed[shown]);
          list.insertAdjacentHTML('beforeend', h);
        };
        more();
        list.onscroll = function () { if (shown < n && list.scrollTop + list.clientHeight > list.scrollHeight - 300) more(); };
        list.onclick = function (e) {
          var r = e.target.closest ? e.target.closest('[data-ln]') : null;
          if (!r) return;
          var ln = +r.getAttribute('data-ln');
          ED.cm.scrollIntoView({ line: ln, ch: 0 }, 80);
          ED.cm.setCursor({ line: ln, ch: 0 });
          Array.prototype.forEach.call(list.querySelectorAll('.on'), function (x) { x.classList.remove('on'); });
          r.classList.add('on');
        };
      }
      Array.prototype.forEach.call(document.querySelectorAll('#gex-modal .gex-num'), function (inp) { inp.oninput = update; });
      update();
      var f0 = document.querySelector('#gex-modal .gex-num'); if (f0) { try { f0.focus(); f0.select(); } catch (e) {} }
      document.getElementById('gex-toolgo').onclick = function () {
        if (!res || !res.changed.length) return;
        var cm = ED.cm, rg2 = res.rg;
        var endCh = cm.getLine(rg2.to).length;
        var txt = res.out.join('\n');
        if (!res.out.length) {
          // every line went: take the line break before or after with it
          if (rg2.to < cm.lineCount() - 1) cm.replaceRange('', { line: rg2.from, ch: 0 }, { line: rg2.to + 1, ch: 0 }, '+gextool');
          else if (rg2.from > 0) cm.replaceRange('', { line: rg2.from - 1, ch: cm.getLine(rg2.from - 1).length }, { line: rg2.to, ch: endCh }, '+gextool');
          else cm.setValue('');
        } else cm.replaceRange(txt, { line: rg2.from, ch: 0 }, { line: rg2.to, ch: endCh }, '+gextool');
        edModalClose();
        edToast(T.label + ': ' + res.changed.length + ' line' + (res.changed.length === 1 ? '' : 's') + ' changed. Undo takes it back.');
        edSchedule(true);
      };
    };

    /* ---------- Insert ---------- */
    function edSnips(inch) {
      var sz = ED.settings ? ED.settings.safeZ : -5;
      var u = function (mm) { return edNum(inch ? mm / 25.4 : mm, inch ? 4 : 3); };
      return [
        ['pause', 'Pause with a message', 'M0', '(MSG, Check the clamps, then press Resume)\nM0'],
        ['retract', 'Lift to safe height', 'G53 G0 Z', 'G53 G0 Z' + u(sz)],
        ['dwell', 'Wait for the spindle', 'G4 P3', 'G4 P3'],
        ['tool', 'Tool change block', 'M5 \u2026 M6 \u2026 M3', 'M5\nG53 G0 Z' + u(sz) + '\n(MSG, Next tool: T2)\nT2 M6\nS18000 M3\nG4 P3'],
        ['probe', 'Probe Z with a touch plate', 'G38.2', '(Touch plate ' + (inch ? '0.5 in' : '12.7 mm') + ' thick: change P1 Z to yours)\nG91\nG38.2 Z-' + u(25) + ' F' + u(120) + '\nG0 Z' + u(1.5) +
          '\nG38.2 Z-' + u(3) + ' F' + u(25) + '\nG10 L20 P1 Z' + u(12.7) + '\nG0 Z' + u(6) + '\nG90'],
        ['note', 'Note for the operator', '(MSG, \u2026)', '(MSG, Flip the board over now)']
      ];
    }
    function edMenuClose() {
      var m = document.getElementById('gex-menu');
      if (m) { m.style.display = 'none'; m.innerHTML = ''; }
      ['gex-toolsbtn', 'gex-insbtn', 'gex-savebtn'].forEach(function (id) { var b = document.getElementById(id); if (b) b.classList.remove('on'); });
    }
    function edMenuOpen(btnId, html, above) {
      var m = document.getElementById('gex-menu'), b = document.getElementById(btnId), host = document.getElementById('gref-body') || document.getElementById('gref-exwrap');
      if (!m || !b || !host) return;
      if (m.style.display !== 'none' && m.getAttribute('data-for') === btnId) { edMenuClose(); return; }
      edMenuClose();
      m.innerHTML = html;
      m.setAttribute('data-for', btnId);
      m.style.display = '';
      // place it under its button, measured from whatever the menu is positioned in
      var op = m.offsetParent || host, br = b.getBoundingClientRect(), hr = op.getBoundingClientRect();
      var left = Math.max(0, Math.min(br.left - hr.left, hr.width - m.offsetWidth - 4));
      m.style.left = left + 'px';
      if (above) m.style.left = Math.max(0, br.right - hr.left - m.offsetWidth) + 'px';
      m.style.top = ((above ? br.top - m.offsetHeight - 4 : br.bottom + 4) - hr.top + (op.scrollTop || 0)) + 'px';
      b.classList.add('on');
    }
    function edInchAtCursor() {
      var st = modalAt(edLines(), ED.cm.getCursor().line);
      return UNIT_WORD[st.units] === 'in';
    }
    window.grefEdToolsMenu = function () {
      if (ED.cm && ED.cm.getOption('readOnly')) { edNeed(window.grefEdToolsMenu); return; }
      var it = function (id, label, hint) { return '<button class="gex-mi" onclick="grefEdTool(&quot;' + id + '&quot;)">' + esc(label) + '\u2026<small>' + esc(hint) + '</small></button>'; };
      edMenuOpen('gex-toolsbtn', '<div class="gex-mh">Change numbers (the selected lines, or the whole file)</div>' +
        it('feed', 'Scale feed rates', 'F \u00d7 %') + it('spindle', 'Set spindle speed', 'S') + it('zshift', 'Shift cut depths (deeper / shallower)', 'Z \u00b1') +
        it('round', 'Round decimals', 'X1.25000 \u2192 X1.25') + it('units', 'Convert inches to mm', 'G20 \u2192 G21') +
        '<div class="gex-mh">Tidy up</div>' + it('strip', 'Remove comments', '( )') + it('nums', 'Remove line numbers', 'N123') + it('blank', 'Remove blank lines', '') +
        '<button class="gex-mi" onclick="grefEdTool(&quot;comment&quot;)">Comment / uncomment lines<small>Ctrl+/</small></button>' +
        '<button class="gex-mi" onclick="grefEdTool(&quot;dup&quot;)">Duplicate lines<small>Ctrl+D</small></button>');
    };
    window.grefEdInsertMenu = function () {
      if (ED.cm && ED.cm.getOption('readOnly')) { edNeed(window.grefEdInsertMenu); return; }
      edLoadSettings().then(function (s) {
        var inch = edInchAtCursor();
        var h = '<div class="gex-mh">Inserted below the cursor line, in ' + (inch ? 'inches' : 'mm') + '</div>';
        edSnips(inch).forEach(function (x, i) { h += '<button class="gex-mi" onclick="grefEdInsert(' + i + ')">' + esc(x[1]) + '<small>' + esc(x[2]) + '</small></button>'; });
        h += '<div class="gex-mh">Your snippets</div>';
        if (!s.snippets.length) h += '<div class="gex-mnone">None yet: select lines, then use the button below.</div>';
        s.snippets.forEach(function (x, i) { h += '<button class="gex-mi" onclick="grefEdInsert(' + (100 + i) + ')">' + esc(x.name) + '<small>' + esc(String(x.text).split('\n')[0].slice(0, 24)) + '</small></button>'; });
        h += '<button class="gex-mi gex-mlink" onclick="grefEdSnipManage()">Add or remove your snippets\u2026</button>';
        edMenuOpen('gex-insbtn', h);
      });
    };
    window.grefEdInsert = function (i) {
      edMenuClose();
      var cm = ED.cm;
      if (!cm || cm.getOption('readOnly')) return;
      var text = i >= 100 ? String(ED.settings.snippets[i - 100].text) : edSnips(edInchAtCursor())[i][3];
      var line = cm.getCursor().line, n = text.split('\n').length;
      cm.replaceRange('\n' + text, { line: line, ch: cm.getLine(line).length }, null, '+gexinsert');
      cm.setSelection({ line: line + 1, ch: 0 }, { line: line + n, ch: cm.getLine(line + n).length });
      cm.focus();
      edToast('Inserted ' + n + ' line' + (n === 1 ? '' : 's') + ' after line ' + (line + 1));
    };
    window.grefEdSnipManage = function () {
      edMenuClose();
      edLoadSettings().then(function (s) {
        var r = edSelLines(), selText = ED.cm.getRange({ line: r[0], ch: 0 }, { line: r[1], ch: ED.cm.getLine(r[1]).length });
        var h = '<h3>Your snippets</h3><p class="gex-sub">Blocks you use often. They are kept with the plugin\u2019s settings on ncSender, so every screen sees them.</p><div class="gex-mb">';
        if (!s.snippets.length) h += '<div class="gex-hint">None yet.</div>';
        s.snippets.forEach(function (x, i) {
          h += '<div class="gex-vrow"><div><b>' + esc(x.name) + '</b><small>' + esc(String(x.text).split('\n').join(' \u00b7 ').slice(0, 90)) + '</small></div>' +
               '<button class="gcfg-btn gex-b" onclick="grefEdSnipDel(' + i + ')">Remove</button></div>';
        });
        h += '<div class="gex-hint" style="margin-top:14px">New snippet from the ' + (r[1] - r[0] + 1) + ' selected line' + (r[1] > r[0] ? 's' : '') + ':</div>' +
             '<pre class="gex-snippre">' + esc(selText.split('\n').slice(0, 8).join('\n')) + (r[1] - r[0] >= 8 ? '\n\u2026' : '') + '</pre>' +
             '<label class="gex-field">Name<input class="gex-in" id="gex-snipname" placeholder="e.g. Vacuum on, wait" autocomplete="off"></label></div>' +
             '<div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Done</button>' +
             '<button class="gcfg-btn gex-b primary" onclick="grefEdSnipAdd()"' + (selText.trim() ? '' : ' disabled') + '>Add snippet</button></div>';
        edModal(h);
        ED.snipText = selText;
      });
    };
    function edSnipStore(list) {
      ED.settings.snippets = list;
      return pluginSettingsSave({ snippets: list }).then(function (r) { if (!r || !r.ok) throw new Error('not saved'); })
        .catch(function () { edToast('Couldn\u2019t save your snippets on ncSender', true); });
    }
    window.grefEdSnipAdd = function () {
      var nm = (document.getElementById('gex-snipname') || {}).value || '';
      nm = nm.trim() || ED.snipText.split('\n')[0].slice(0, 30);
      edSnipStore(ED.settings.snippets.concat([{ name: nm, text: ED.snipText }])).then(function () { window.grefEdSnipManage(); edToast('Snippet \u201c' + nm + '\u201d added to Insert'); });
    };
    window.grefEdSnipDel = function (i) {
      var list = ED.settings.snippets.slice(); list.splice(i, 1);
      edSnipStore(list).then(function () { window.grefEdSnipManage(); });
    };

    /* ---------- Outline and folding ---------- */
    function edOutline(lines) {
      var out = [], prevComment = false, lastTool = null, starts = [];
      for (var i = 0; i < lines.length && out.length < 1000; i++) {
        var l = lines[i], t = l.trim();
        if (!t) { prevComment = false; continue; }
        var onlyComment = /^\([^)]*\)\s*$/.test(t) || /^;/.test(t);
        if (onlyComment) {
          if (!prevComment && !ED_FUNC_COMMENT.test(t)) out.push({ line: i, kind: 'op', label: t.replace(/^[(;]\s*|\s*\)$/g, '') });
          prevComment = true; continue;
        }
        prevComment = false;
        var c = edCode(l).toUpperCase(), tm = /T\s*0*(\d+)/.exec(c);
        if (/M\s*0*6(?!\d)/.test(c) || (tm && /M\s*0*6/.test(c))) {
          var tool = tm ? 'T' + tm[1] : (lastTool || 'tool');
          // a heading just above the tool change names it
          var prev = out.length ? out[out.length - 1] : null;
          if (prev && prev.kind === 'op' && i - prev.line <= 3) { prev.kind = 'tool'; prev.tool = tool; }
          else out.push({ line: i, kind: 'tool', label: 'Tool change', tool: tool });
          lastTool = tool;
        } else if (tm) lastTool = 'T' + tm[1];
      }
      out.forEach(function (o) { starts.push(o.line); });
      ED.outStarts = starts;
      return out;
    }
    function edFoldRange(cm, start) {
      var s = ED.outStarts || [], lo = 0, hi = s.length - 1, k = -1;
      while (lo <= hi) { var mid = (lo + hi) >> 1; if (s[mid] === start.line) { k = mid; break; } if (s[mid] < start.line) lo = mid + 1; else hi = mid - 1; }
      if (k < 0) return null;
      var end = k + 1 < s.length ? s[k + 1] - 1 : cm.lastLine();
      while (end > start.line && !cm.getLine(end).trim()) end--;
      if (end <= start.line) return null;
      return { from: ED.CM.Pos(start.line, cm.getLine(start.line).length), to: ED.CM.Pos(end, cm.getLine(end).length) };
    }
    function edOutlineHtml() {
      var o = ED.outline || [];
      if (!o.length) return '<div class="gref-empty">No tool changes or operation headings found. Headings are comment lines such as (2D Contour1) that start a block.</div>';
      var cur = ED.cm ? ED.cm.getCursor().line : 0, at = -1;
      o.forEach(function (x, i) { if (x.line <= cur) at = i; });
      var h = '<div class="gex-hint" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">Tap one to go there. ' +
        '<button class="gcfg-btn gex-b" onclick="grefEdToolJump(-1)">&#9650; Previous tool change</button>' +
        '<button class="gcfg-btn gex-b" onclick="grefEdToolJump(1)">&#9660; Next tool change</button>' +
        '<button class="gcfg-btn gex-b" onclick="grefEdFoldAll(true)">Fold all</button><button class="gcfg-btn gex-b" onclick="grefEdFoldAll(false)">Unfold all</button></div>';
      o.slice(0, 500).forEach(function (x, i) {
        h += '<div class="gex-oline' + (x.kind === 'tool' ? ' tool' : '') + (i === at ? ' here' : '') + '" onclick="grefEdGo(' + x.line + ',0)">' +
             (x.kind === 'tool' ? '<span class="gex-otool">' + esc(x.tool) + '</span>' : '<span class="gex-oop"></span>') +
             '<span class="gex-olabel">' + esc(x.label) + '</span><span class="gex-dim">' + (x.line + 1) + '</span></div>';
      });
      return h;
    }
    window.grefEdToolJump = function (d) {
      var cm = ED.cm; if (!cm) return;
      var cur = cm.getCursor().line, t = (ED.outline || []).filter(function (x) { return x.kind === 'tool'; });
      var hit = d > 0 ? t.filter(function (x) { return x.line > cur; })[0] : t.filter(function (x) { return x.line < cur; }).pop();
      if (hit) edGoLine(hit.line); else edToast(d > 0 ? 'No tool change after this line' : 'No tool change before this line');
    };
    window.grefEdFoldAll = function (fold) {
      var cm = ED.cm; if (!cm || !cm.foldCode) return;
      cm.operation(function () { (ED.outStarts || []).forEach(function (l) { cm.foldCode(ED.CM.Pos(l, 0), { rangeFinder: edFoldRange, scanUp: false }, fold ? 'fold' : 'unfold'); }); });
    };

    /* ---------- Preview (a small map of the moves) and the travel check ---------- */
    function edParse(lines) {
      var st = { inch: false, abs: true, motion: 0 }, x = 0, y = 0, z = 0;
      var seg = [], lineOf = [], box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };
      var cut = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity, z0: Infinity };
      var MAX = 400000;
      for (var i = 0; i < lines.length; i++) {
        var l = lines[i];
        if (!l || l.charAt(0) === '(' && /^\([^)]*\)\s*$/.test(l)) continue;
        var c = edCode(l).toUpperCase();
        if (!c.trim() || /[#\[]/.test(c) || c.charAt(0) === '$') continue;
        edStep(st, l);
        if (st.g53 || st.nonmove || st.motion < 0) continue;
        var w = {}, re = /([XYZIJKR])\s*([+-]?(?:\d+\.?\d*|\.\d+))/g, m;
        while ((m = re.exec(c)) !== null) w[m[1]] = parseFloat(m[2]) * (st.inch ? 25.4 : 1);
        if (!('X' in w) && !('Y' in w) && !('Z' in w)) continue;
        var nx = 'X' in w ? (st.abs ? w.X : x + w.X) : x, ny = 'Y' in w ? (st.abs ? w.Y : y + w.Y) : y, nz = 'Z' in w ? (st.abs ? w.Z : z + w.Z) : z;
        var kind = st.motion === 0 ? 0 : 1;
        if ((st.motion === 2 || st.motion === 3) && ('I' in w || 'J' in w || 'R' in w)) {
          var cx, cy, r;
          if ('R' in w && !('I' in w) && !('J' in w)) {
            var dx = nx - x, dy = ny - y, dd = Math.sqrt(dx * dx + dy * dy); r = Math.abs(w.R);
            var hgt = Math.sqrt(Math.max(0, r * r - dd * dd / 4)) * ((st.motion === 2) === (w.R > 0) ? -1 : 1);
            cx = x + dx / 2 - hgt * dy / (dd || 1); cy = y + dy / 2 + hgt * dx / (dd || 1);
          } else { cx = x + (w.I || 0); cy = y + (w.J || 0); r = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy)); }
          var a0 = Math.atan2(y - cy, x - cx), a1 = Math.atan2(ny - cy, nx - cx), sw = a1 - a0;
          if (st.motion === 2) { if (sw >= 0) sw -= 2 * Math.PI; } else if (sw <= 0) sw += 2 * Math.PI;
          var steps = Math.max(2, Math.min(64, Math.ceil(Math.abs(sw) * Math.max(r / 2, 5.7)))); // at most 10 degrees a step, so small arcs stay round zoomed in
          var px = x, py = y, pz = z;
          for (var s = 1; s <= steps; s++) {
            var a = a0 + sw * s / steps, qx = s === steps ? nx : cx + r * Math.cos(a), qy = s === steps ? ny : cy + r * Math.sin(a), qz = z + (nz - z) * s / steps;
            if (seg.length < MAX * 6) { seg.push(px, py, pz, qx, qy, 1); lineOf.push(i); }
            grow(qx, qy, qz, 1); px = qx; py = qy; pz = qz;
          }
        } else {
          if (seg.length < MAX * 6) { seg.push(x, y, z, nx, ny, kind); lineOf.push(i); }
          grow(nx, ny, nz, kind);
          if (kind) grow(x, y, z, 1);
        }
        x = nx; y = ny; z = nz;
      }
      function grow(px, py, pz, k) {
        if (px < box.x0) box.x0 = px; if (px > box.x1) box.x1 = px; if (py < box.y0) box.y0 = py; if (py > box.y1) box.y1 = py;
        if (pz < box.z0) box.z0 = pz; if (pz > box.z1) box.z1 = pz;
        if (k) { if (px < cut.x0) cut.x0 = px; if (px > cut.x1) cut.x1 = px; if (py < cut.y0) cut.y0 = py; if (py > cut.y1) cut.y1 = py; if (pz < cut.z0) cut.z0 = pz; }
      }
      return { seg: seg, lineOf: lineOf, box: box, cut: cut };
    }
    function edPvOpen() { return edLS('preview') !== '0'; }
    window.grefEdPreview = function () {
      edLS('preview', edPvOpen() ? '0' : '1');
      edPvLayout();
      edDrawPreview();
    };
    function edPvLayout() {
      var pv = document.getElementById('gex-pv'), open = edPvOpen();
      if (!pv) return;
      pv.classList.toggle('closed', !open);
      var t = document.getElementById('gex-pvtog');
      if (t) t.innerHTML = open ? 'Hide &#9650;' : 'Show &#9660;';
    }
    function edDrawPreview() {
      var cv = document.getElementById('gex-pvcv');
      if (!cv || !edPvOpen() || !ED.parsed) return;
      var P = ED.parsed, r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      if (!r.width || !r.height) return;
      cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
      var g = cv.getContext('2d');
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, r.width, r.height);
      var b = P.box;
      if (!(b.x1 >= b.x0)) { ED.pvMap = null; g.fillStyle = '#93a2b4'; g.font = '13px system-ui'; g.fillText('No moves to draw yet.', 12, 22); return; }
      var pad = 14, w = Math.max(b.x1 - b.x0, 0.001), h = Math.max(b.y1 - b.y0, 0.001);
      var fit = Math.max(1e-6, Math.min((r.width - 2 * pad) / w, (r.height - 2 * pad) / h));
      // pvView: where the user zoomed or dragged to (scale and middle, in mm);
      // null shows the whole job. It belongs to one text, so another file starts whole.
      if (ED.pvView && ED.pvView.doc !== ED.anDoc) ED.pvView = null;
      var V = ED.pvView, s = P.seg, n = s.length / 6, i;
      var sel0 = ED.cm ? ED.cm.getCursor('from').line : -1, sel1 = ED.cm ? ED.cm.getCursor('to').line : -1, last = -1;
      for (i = 0; i < n && P.lineOf[i] <= sel1; i++) last = i;
      if (V && ED.pvFollow && last >= 0) {
        // the cursor moved to a line that is out of sight: bring it in
        var tx = s[last * 6 + 3], ty = s[last * 6 + 4];
        if (Math.abs(tx - V.cx) * V.k > r.width / 2 || Math.abs(ty - V.cy) * V.k > r.height / 2) { V.cx = tx; V.cy = ty; }
      }
      ED.pvFollow = false;
      var k = V ? V.k : fit, cx = V ? V.cx : (b.x0 + b.x1) / 2, cy = V ? V.cy : (b.y0 + b.y1) / 2;
      var ox = r.width / 2 - cx * k, oy = r.height / 2 + cy * k;
      ED.pvMap = { k: k, ox: ox, oy: oy, fit: fit, cx: cx, cy: cy };
      var fb = document.getElementById('gex-pvfit');
      if (fb) fb.style.visibility = V ? '' : 'hidden';
      var X = function (v) { return ox + v * k; }, Y = function (v) { return oy - v * k; };
      // draw only the part of a move that shows: zoomed in, a move can be
      // hundreds of screens long, and dashing all of it is slow
      var seg = function (i) {
        var x0 = X(s[i * 6]), y0 = Y(s[i * 6 + 1]), dx = X(s[i * 6 + 3]) - x0, dy = Y(s[i * 6 + 4]) - y0, t0 = 0, t1 = 1, m = 6, t;
        if (dx) { t = [(-m - x0) / dx, (r.width + m - x0) / dx]; t0 = Math.max(t0, Math.min(t[0], t[1])); t1 = Math.min(t1, Math.max(t[0], t[1])); }
        else if (x0 < -m || x0 > r.width + m) return;
        if (dy) { t = [(-m - y0) / dy, (r.height + m - y0) / dy]; t0 = Math.max(t0, Math.min(t[0], t[1])); t1 = Math.min(t1, Math.max(t[0], t[1])); }
        else if (y0 < -m || y0 > r.height + m) return;
        if (t0 > t1) return;
        g.moveTo(x0 + dx * t0, y0 + dy * t0); g.lineTo(x0 + dx * t1, y0 + dy * t1);
      };
      // work zero
      g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(X(0) - 8, Y(0)); g.lineTo(X(0) + 8, Y(0)); g.moveTo(X(0), Y(0) - 8); g.lineTo(X(0), Y(0) + 8); g.stroke();
      g.setLineDash([3, 3]); g.strokeStyle = 'rgba(255,140,0,0.55)'; g.beginPath();
      for (i = 0; i < n; i++) if (!s[i * 6 + 5]) seg(i);
      g.stroke(); g.setLineDash([]);
      g.strokeStyle = IS_LIGHT ? '#2E86C1' : '#56b6e6'; g.lineWidth = 1.2; g.beginPath();
      for (i = 0; i < n; i++) if (s[i * 6 + 5]) seg(i);
      g.stroke();
      // the lines the cursor is on, and where the tool is then
      if (ED.cm) {
        g.strokeStyle = IS_LIGHT ? '#111' : '#fff'; g.lineWidth = 3; g.beginPath();
        for (i = 0; i <= last; i++) if (P.lineOf[i] >= sel0) seg(i);
        g.stroke();
        if (last >= 0) {
          g.fillStyle = '#10b981'; g.beginPath(); g.arc(X(s[last * 6 + 3]), Y(s[last * 6 + 4]), 5, 0, 2 * Math.PI); g.fill();
          g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();
        }
      }
    }
    function edPvClick(e) {
      var P = ED.parsed, M = ED.pvMap, cv = document.getElementById('gex-pvcv');
      if (!P || !M || !cv) return;
      var r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      var s = P.seg, n = s.length / 6, best = -1, bd = 20 * 20;
      for (var i = 0; i < n; i++) {
        var x0 = M.ox + s[i * 6] * M.k, y0 = M.oy - s[i * 6 + 1] * M.k, x1 = M.ox + s[i * 6 + 3] * M.k, y1 = M.oy - s[i * 6 + 4] * M.k;
        var dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((mx - x0) * dx + (my - y0) * dy) / L)) : 0;
        var ex = x0 + t * dx - mx, ey = y0 + t * dy - my, d = ex * ex + ey * ey;
        if (d < bd) { bd = d; best = i; }
      }
      if (best >= 0) { edGoLine(P.lineOf[best]); ED.pvFollow = false; }
    }
    window.grefEdPvFit = function () { ED.pvView = null; edPvSoon(); };
    // Show scale k with the job point (wx, wy) at (px, py) on the canvas
    function edPvSet(k, wx, wy, px, py, cv) {
      var M = ED.pvMap, b = ED.parsed && ED.parsed.box, r = cv.getBoundingClientRect();
      if (!M || !b) return;
      // zooming out stops at the whole job
      if (k < M.k && k <= M.fit) { ED.pvView = null; edPvSoon(); return; }
      k = Math.min(k, M.fit * 400);
      var cx = wx + (r.width / 2 - px) / k, cy = wy - (r.height / 2 - py) / k;
      // the middle stays on the job, so it can't be dragged out of sight
      cx = Math.max(b.x0, Math.min(b.x1, cx)); cy = Math.max(b.y0, Math.min(b.y1, cy));
      ED.pvView = { doc: ED.anDoc, k: k, cx: cx, cy: cy };
      // the next event may come before the redraw
      ED.pvMap = { k: k, fit: M.fit, cx: cx, cy: cy, ox: r.width / 2 - cx * k, oy: r.height / 2 + cy * k };
      edPvSoon();
    }
    // wheel and pinch zoom, drag (one finger, two, or the mouse) moves; a tap still goes to the line
    function edPvWire(cv) {
      var pts = {}, moved = false, startX = 0, startY = 0, grip = null;
      function at(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
      // the middle of the fingers, how far apart they are, and what is under them
      function hold() {
        var ids = Object.keys(pts), M = ED.pvMap;
        if (!ids.length || !M) return null;
        var a = pts[ids[0]], b = pts[ids[1]] || a, x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
        return { x: x, y: y, d: Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y)), k: M.k, wx: (x - M.ox) / M.k, wy: (M.oy - y) / M.k };
      }
      cv.addEventListener('wheel', function (e) {
        var M = ED.pvMap;
        e.preventDefault();
        if (!M) return;
        var p = at(e), d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
        // a trackpad pinch arrives as small wheel steps with Ctrl
        var f = Math.exp(-Math.max(-2400, Math.min(2400, d)) * (e.ctrlKey && Math.abs(d) < 50 ? 0.01 : 0.002));
        edPvSet(M.k * f, (p.x - M.ox) / M.k, (M.oy - p.y) / M.k, p.x, p.y, cv);
      }, { passive: false });
      cv.addEventListener('pointerdown', function (e) {
        if (!Object.keys(pts).length) { moved = false; startX = e.clientX; startY = e.clientY; } else moved = true;
        if (Object.keys(pts).length > 1) return;
        pts[e.pointerId] = at(e);
        try { cv.setPointerCapture(e.pointerId); } catch (err) {}
        grip = hold();
      });
      cv.addEventListener('pointermove', function (e) {
        if (!pts[e.pointerId]) return;
        pts[e.pointerId] = at(e);
        if (!moved) {
          if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) < 8) return;
          moved = true;
          cv.style.cursor = 'grabbing';
        }
        var h = hold();
        if (!h || !grip) return;
        edPvSet(grip.d > 10 && h.d > 0 ? grip.k * h.d / grip.d : ED.pvMap.k, grip.wx, grip.wy, h.x, h.y, cv);
      });
      var end = function (e) {
        if (!pts[e.pointerId]) return;
        delete pts[e.pointerId];
        grip = hold();
        cv.style.cursor = '';
      };
      cv.addEventListener('pointerup', end);
      cv.addEventListener('pointercancel', end);
      cv.onclick = function (e) { if (!moved) edPvClick(e); };
    }
    // the job against the machine's travel ($130-$132), from the current work zero
    function edTravel() {
      var el = document.getElementById('gex-travel');
      if (!el || !ED.parsed) return;
      var P = ED.parsed, b = P.box, inch = typeof appUnitsInch === 'function' ? appUnitsInch() : false;
      var fmt = function (mm) { return inch ? edNum(mm / 25.4, 3) + ' in' : edNum(mm, 1) + ' mm'; };
      if (!(b.x1 >= b.x0)) { el.innerHTML = ''; return; }
      var size = 'Job: ' + fmt(b.x1 - b.x0) + ' \u00d7 ' + fmt(b.y1 - b.y0) + (P.cut.z0 < 0 && isFinite(P.cut.z0) ? ', cuts to Z' + (inch ? edNum(P.cut.z0 / 25.4, 4) : edNum(P.cut.z0, 2)) : '');
      var proto = MACHINE.protocol, v = MACHINE.values || {};
      var T = [parseFloat(v[130]), parseFloat(v[131]), parseFloat(v[132])];
      if (!(proto === 'grblhal' || proto === 'grbl') || !(T[0] > 0 && T[1] > 0)) { el.innerHTML = esc(size) + ' <span class="gex-dim">\u00b7 machine travel not known</span>'; return; }
      var now = Date.now();
      var go = function (wco) {
        var lo = [b.x0, b.y0, b.z0], hi = [b.x1, b.y1, b.z1], bad = [];
        ['X', 'Y', 'Z'].forEach(function (ax, i) {
          if (!(T[i] > 0) || !isFinite(lo[i])) return;
          var mlo = lo[i] + wco[i], mhi = hi[i] + wco[i];
          if (mhi > 0.01) bad.push(ax + ' goes ' + fmt(mhi) + ' past the ' + (ax === 'Z' ? 'top' : 'end') + ' of its travel');
          if (mlo < -T[i] - 0.01) bad.push(ax + ' goes ' + fmt(-T[i] - mlo) + ' past the ' + (ax === 'Z' ? 'bottom' : 'start') + ' of its travel');
        });
        el.innerHTML = esc(size) + ' \u00b7 ' + (bad.length
          ? '<span class="gex-tbad">&#9650; ' + esc(bad.join('; ')) + ', from the current work zero</span>'
          : '<span class="gex-tok">&#10003; fits the machine\u2019s travel from the current work zero</span>');
      };
      if (ED.wco && now - ED.wco.at < 5000) return go(ED.wco.v);
      fetch(apiBase() + '/api/server-state').then(function (r) { return r.json(); }).then(function (s) {
        var ms = s && (s.machineState || s.MachineState) || {};
        var parse = function (t) { return String(t || '').split(',').map(parseFloat); };
        var wco = ms.WCO ? parse(ms.WCO) : null;
        if (!wco && ms.MPos && ms.WPos) { var mp = parse(ms.MPos), wp = parse(ms.WPos); wco = [mp[0] - wp[0], mp[1] - wp[1], mp[2] - wp[2]]; }
        if (!wco || wco.some(function (x) { return !isFinite(x); })) { el.innerHTML = esc(size) + ' <span class="gex-dim">\u00b7 work zero not known</span>'; return; }
        ED.wco = { at: Date.now(), v: wco };
        go(wco);
      }).catch(function () { el.innerHTML = esc(size); });
    }
    function appUnitsInch() { return ED.settings ? !!ED.settings.inchApp : false; }

    /* ---------- Run from line ---------- */
    // only when the editor holds exactly what ncSender runs, so line numbers match
    function edMatchesJob() {
      if (!ED.on || ED.src !== 'file' || !ED.cm || ED.file.status !== 'ready' || ED.file.jobCopy === null) return false;
      var c = ED.jobMatch, lines = edLines(), copy = ED.file.jobCopy;
      if (!c || c.lines !== lines || c.copy !== copy)
        c = ED.jobMatch = { lines: lines, copy: copy, same: lines.join('\n').trimEnd() === copy.trimEnd() };
      return c.same;
    }
    function edRunBtn() {
      var b = document.getElementById('gex-run');
      if (!b || !ED.cm) return;
      var ok = edMatchesJob() && !ED.job.locked;
      b.disabled = !ok;
      b.innerHTML = '&#9654; Run from line <b>' + (ED.cm.getCursor().line + 1) + '</b>';
      b.title = ok ? 'Start the job at the cursor line: the Explorer shows how it will resume before anything moves'
        : ED.job.locked ? 'A job is running'
        : !edDirty() ? 'ncSender runs a different copy of this file, so the line numbers may not match' : 'Commit to job or Save first, so ncSender runs what you see here';
    }
    window.grefEdRun = function () {
      if (!edMatchesJob()) return;
      var line = ED.cm.getCursor().line;
      window.grefOpenInNavigator(line);
      // once the Explorer has the line, open its Start from line check (nothing moves until it is confirmed there)
      var tries = 0;
      (function attempt() {
        var btn = document.getElementById('gn-sfl-btn'), panel = document.getElementById('gn-sfl-panel'), inp = document.getElementById('gn-line-input');
        if (panel && panel.style.display !== 'none') return;
        if (btn && inp && inp.value === String(line + 1) && tries > 2) btn.click();
        if (++tries < 40) setTimeout(attempt, 400);
      })();
    };

    /* ---------- History: earlier saves, kept out of ncSender's file list ---------- */
    function edHistDir(path) { return ED_HIST_DIR + path + '/'; }
    function edHistIndex(path) {
      return fetch(apiBase() + '/api/gcode-files/file?path=' + encodeURIComponent(edHistDir(path) + 'index.json'))
        .then(function (r) { return r && r.ok ? r.json() : null; })
        .then(function (j) { var list = []; try { list = JSON.parse(j && (j.content !== undefined ? j.content : j.Content) || '[]'); } catch (e) {} return Array.isArray(list) ? list : []; })
        .catch(function () { return []; });
    }
    function edStamp(d) {
      var p = function (x) { return (x < 10 ? '0' : '') + x; };
      return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) +
             '-' + ('00' + d.getMilliseconds()).slice(-3);
    }
    // keep the version a Save replaces
    function edHistKeep(path, content) {
      var d = new Date(), name = edStamp(d) + '.nc', dir = edHistDir(path);
      return edPost('/api/gcode-files/file/save', { path: dir + name, content: content }).then(function () {
        return edHistIndex(path);
      }).then(function (list) {
        list.unshift({ file: name, at: d.toISOString(), lines: content.split('\n').length });
        var drop = list.slice(ED_HIST_KEEP);
        list = list.slice(0, ED_HIST_KEEP);
        drop.forEach(function (x) { edPost('/api/gcode-files/file/delete', { path: dir + x.file }).catch(function () {}); });
        ED.hist = { path: path, list: list };
        return edPost('/api/gcode-files/file/save', { path: dir + 'index.json', content: JSON.stringify(list, null, 1) });
      });
    }
    function edHistHtml() {
      if (ED.src !== 'file' || !ED.file.path) return '<div class="gref-empty">History is kept for files in ncSender\u2019s list. Use Save as first.</div>';
      if (!ED.hist || ED.hist.path !== ED.file.path) {
        edHistIndex(ED.file.path).then(function (list) { ED.hist = { path: ED.file.path, list: list }; if (ED.panel === 'hist') edPanel(); });
        return '<div class="gex-hint">Reading the history&hellip;</div>';
      }
      var list = ED.hist.list;
      if (!list.length) return '<div class="gref-empty">No earlier versions yet. Each Save keeps the version it replaces here (the last ' + ED_HIST_KEEP + '), out of ncSender\u2019s file list.</div>';
      var h = '<div class="gex-hint">The versions your Saves replaced, newest first. Restore puts one in the editor; nothing changes on ncSender until you save.</div>';
      list.forEach(function (x, i) {
        var d = new Date(x.at);
        h += '<div class="gex-vrow"><div><b>' + esc(isNaN(d) ? x.file : d.toLocaleString()) + '</b><small>' + (x.lines || '?') + ' lines</small></div>' +
             '<button class="gcfg-btn gex-b" onclick="grefEdHist(' + i + ',0)">Compare</button>' +
             '<button class="gcfg-btn gex-b"' + (ED.job.locked ? ' disabled' : '') + ' onclick="grefEdHist(' + i + ',1)">Restore</button></div>';
      });
      return h + '<div id="gex-histcmp"></div>';
    }
    window.grefEdHist = function (i, restore) {
      var x = ED.hist && ED.hist.list[i];
      if (!x) return;
      fetch(apiBase() + '/api/gcode-files/file?path=' + encodeURIComponent(edHistDir(ED.hist.path) + x.file)).then(edJson).then(function (j) {
        var text = String(j.content !== undefined ? j.content : j.Content || '').replace(/\r\n?/g, '\n');
        if (restore) {
          if (ED.cm.getOption('readOnly')) { edNeed(function () { window.grefEdHist(i, restore); }); return; }
          var cm = ED.cm, last = cm.lastLine();
          cm.replaceRange(text, { line: 0, ch: 0 }, { line: last, ch: cm.getLine(last).length }, '+gexrestore');
          edToast('Restored the version from ' + new Date(x.at).toLocaleString() + '. Save to keep it, or Undo.');
          edSchedule(true);
          return;
        }
        var hunks = edDiff(text.split('\n'), edLines());
        var el = document.getElementById('gex-histcmp');
        if (el) el.innerHTML = '<div class="gex-hint" style="margin-top:12px"><b>That version \u2192 now:</b> ' + hunks.length + ' change' + (hunks.length === 1 ? '' : 's') + '</div>' +
          hunks.slice(0, 60).map(function (hk) { return edHunkHtml(hk, 0, false); }).join('');
      }).catch(function () { edToast('Couldn\u2019t read that version from ncSender', true); });
    };
    /* ================= end of G-code Editor tools ================= */
