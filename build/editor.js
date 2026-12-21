    /* ================= G-code Editor (Edit mode of the G-code Editor tab) =================
       The build pastes this file into dialog-core.html's script (at
       EDITOR_JS), so it shares the dialog's state and helpers: explainLine,
       renderExplainOutput, modalAt, hlGcode's colours, apiBase, esc.

       View mode is the old G-code tab, unchanged: it shows the copy of the
       file ncSender runs. Edit mode opens CodeMirror 5 on the file as it is
       on ncSender's disk, because ncSender lets other plugins rewrite a file
       as it loads (onGcodeProgramLoad); saving that rewritten copy would
       bake their changes in, and they would run again on the next load.

       CodeMirror is shipped unchanged from its npm release in vendor/ and
       fetched from ncSender's plugin-file address only when Edit is first
       used (the registry approves an unchanged npm file without reading it).

       ncSender endpoints used:
         GET  /api/gcode-job/status            job.filename, job.sourceFile, job.status, job.isTemporary
         GET  /api/gcode-files/file?path=      { content } of a stored file
         GET  /api/gcode-files                 folder tree, for Save as
         POST /api/gcode-files/file/save       { path, content }
         POST /api/gcode-files/load            { path }  (load it as the job)
         POST /api/gcode-files/load-temp       { content, filename, sourceFile }  (Commit to job) */
    var ED_PLUGIN = 'com.cncdocs.gcode-reference';
    var ED_CM_VERSION = '5.65.21';
    var ED_BACKUP_DIR = '.gcode-explorer/backup/';
    var ED = {
      on: false, lib: null, CM: null, cm: null, wrap: null, libErr: '',
      src: 'file', docs: { file: null, paste: null },
      file: { status: 'idle', path: null, name: '', saved: '', eol: '\n', note: '', newer: null, err: '' },
      panel: 'def', keys: false,
      find: { open: false, q: '', repl: '', cs: false, word: false, re: false, sel: false, range: null, count: 0, overlay: null },
      job: { locked: false, status: '', temp: false, source: null },
      lines: null, probs: [], hunks: [], marks: [], gmarks: [], timer: null, defTimer: null, poll: null, toastT: null
    };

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
      if (have && /^5\./.test(have.version || '') && have.showHint && have.defineOption) {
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
                            get('vendor/codemirror/addon/hint/show-hint.css')])
        .then(function (got) {
          var css = document.createElement('style');
          css.id = 'gex-cm-lib-css';
          css.textContent = got[3] + '\n' + got[4];
          document.head.appendChild(css);
          // The page may have a module loader (define/exports); CodeMirror's
          // files would then register with it instead of setting the global.
          var saved = { define: window.define, exports: window.exports, module: window.module };
          try {
            window.define = undefined; window.exports = undefined; window.module = undefined;
            [got[0], got[1], got[2]].forEach(function (src) {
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
        gutters: ['gex-gut-pb', 'CodeMirror-linenumbers', 'gex-gut-chg'],
        tabSize: 4, indentUnit: 2, indentWithTabs: false, smartIndent: false, electricChars: false,
        lineWrapping: false, dragDrop: false, spellcheck: false, autocorrect: false, autocapitalize: false,
        inputStyle: 'textarea', viewportMargin: 20, extraKeys: keys
      });
      ED.cm.on('changes', function () { ED.lines = null; edDirtyChip(); edSchedule(); if (ED.src === 'paste') edPasteSync(); });
      ED.cm.on('cursorActivity', function () { edStatus(); edDefSoon(); });
      ED.cm.on('inputRead', function (cm, ch) { if (/^[GgMm0-9.]$/.test(ch.text.join(''))) edHint(cm, false); });
      ED.cm.on('gutterClick', function (cm, line, gutter) { if (gutter === 'gex-gut-pb') { ED.panel = 'prob'; edPanel(); } });
      // Escape closes what is open here instead of the whole ncSender dialog
      ED.cm.on('keydown', function (cm, e) {
        if (e.key !== 'Escape') return;
        if (cm.state.completionActive) { e.stopPropagation(); return; }
        if (ED.find.open) { e.stopPropagation(); edFindClose(); }
      });
      return ED.cm;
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
        ED.job.temp = !!(job && (job.isTemporary || job.IsTemporary));
        ED.job.source = job ? (job.sourceFile || job.SourceFile || null) : null;
        ED.job.name = job ? String(job.filename || job.Filename || '') : '';
        ED.job.loaded = !!(s && (s.jobLoaded || s.JobLoaded)) && !!job;
        var locked = /^(running|paused)$/i.test(ED.job.status);
        if (locked !== ED.job.locked) { ED.job.locked = locked; edApplyLock(); }
        edJobBadge();
        // ncSender loaded another file meanwhile
        var f = ED.file;
        if (ED.on && !ED.busy && f.status === 'ready' && ED.job.loaded && (ED.job.source || null) !== (f.path || null) && !f.newer &&
            !(ED.job.temp && !ED.job.source && !f.path)) {
          if (edDirtyFile()) { f.newer = { path: ED.job.source, name: ED.job.name }; edNote(); }
          else if (ED.job.source || !ED.job.temp) setTimeout(function () { edOpenFile(true); }, 0);
        }
        return ED.job;
      });
    }

    function edOpenFile(force) {
      var f = ED.file;
      f.status = 'loading'; f.err = ''; f.newer = null;
      edShowSlot();
      return edJobStatus().then(function (job) {
        if (!job.loaded) { f.status = 'none'; f.path = null; edShowSlot(); return; }
        var path = job.source;
        // a different job while there are unsaved edits: ask first
        if (!force && ED.docs.file && f.path !== path && edDirtyFile()) {
          f.status = 'ready'; f.newer = { path: path, name: job.name }; edShowSlot(); edNote(); return;
        }
        if (!force && ED.docs.file && f.path === path && f.name) { f.status = 'ready'; edShowSlot(); edNote(); return; }
        var get = path
          ? fetch(apiBase() + '/api/gcode-files/file?path=' + encodeURIComponent(path)).then(edJson).then(function (j) { return String(j.content !== undefined ? j.content : j.Content || ''); })
          : fetch(apiBase() + '/api/gcode-files/current/download').then(function (r) { if (!r || !r.ok) throw new Error('no file'); return r.text(); });
        return get.then(function (raw) {
          f.eol = /\r\n/.test(raw) ? '\r\n' : '\n';
          var text = raw.replace(/\r\n?/g, '\n');
          f.path = path; f.name = path ? String(path).split('/').pop() : (job.name || 'job.nc');
          f.saved = text;
          var jobCopy = state.gfile.status === 'ready' ? state.gfile.lines.join('\n') : null;
          f.note = !path ? 'This job isn\u2019t a file in ncSender\u2019s list, so it can only be kept with Save as.'
                 : (jobCopy !== null && !job.temp && jobCopy.replace(/\s+$/, '') !== text.replace(/\s+$/, ''))
                   ? 'Another plugin changed this file when ncSender loaded it. You are editing your original; ncSender runs the changed copy.' : '';
          var doc = new ED.CM.Doc(text, 'gcode-explorer');
          ED.docs.file = doc;
          if (ED.src === 'file' && ED.cm) { ED.cm.swapDoc(doc); ED.lines = null; }
          f.status = 'ready';
          edShowSlot(); edNote(); edDirtyChip(); edSchedule(true);
          edDefNow();
          var want = state.gsel.from;
          if (want >= 0 && want < doc.lineCount()) edGoLine(want);
        });
      }).catch(function (err) {
        f.status = 'error'; f.err = String(err && err.message || err); edShowSlot();
      });
    }
    function edDirtyFile() { return !!ED.docs.file && ED.docs.file.getValue('\n') !== ED.file.saved; }

    /* ---------------- entering and leaving Edit ---------------- */
    window.grefEdit = function (on) {
      ED.on = !!on;
      if (ED.on) { state.gfocus = -1; }
      renderExplain();
      if (ED.on) edStartPoll(); else edStopPoll();
    };

    function edRender(body) {
      var isPaste = state.src === 'paste';
      ED.src = isPaste ? 'paste' : 'file';
      var btn = 'class="gcfg-btn gex-b"';
      function seg(src, label, active) {
        return '<button onclick="grefSetSrc(&quot;' + src + '&quot;)" style="flex:1;padding:6px 0;font-size:0.75rem;' +
               'cursor:pointer;border:none;border-radius:0;text-align:center;' +
               (active ? 'background:var(--color-accent,#10b981);color:#fff;font-weight:600;'
                       : 'background:transparent;color:var(--color-text-secondary,#9aa4b2);') + '">' + label + '</button>';
      }
      var ic = function (d) { return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
      var h = '<div class="gref-exwrap gref-exsplit gex-edit" id="gref-exwrap" style="display:flex;flex-direction:row;flex:1;min-height:0;min-width:0;max-width:100%">';
      h += '<div id="gref-leftpane" style="--gx-split-v:' + state.splitPctVEd + '%;flex:0 0 ' + state.splitPctEd + '%;display:flex;flex-direction:column;min-width:0;min-height:0;' +
           'border:1px solid var(--color-border,#333a45);border-radius:var(--radius-small,6px);overflow:hidden">';
      h += '<div style="display:flex;border-bottom:1px solid var(--color-border,#333a45)">' +
           seg('file', 'Loaded file', !isPaste) + seg('paste', 'Scratch pad', isPaste) + '</div>';
      // row 1: what is open, and what happens to it
      h += '<div class="gex-bar">' +
           '<span id="gex-name" class="gex-name"></span><span id="gex-dirty" class="gex-chip" style="display:none"></span>' +
           '<span id="gex-jobbadge" class="gex-chip job" style="display:none">ncSender runs your edited copy</span>' +
           '<span style="flex:1"></span>' +
           '<span class="gex-seg"><button ' + btn + ' onclick="grefEdit(false)" title="Tap a line to explain it; nothing can change by accident">View</button>' +
           '<button class="gcfg-btn gex-b on" title="Editing is on">Edit</button></span>' +
           '<button ' + btn + ' id="gex-saveas" onclick="grefEdSaveAs()">Save as&hellip;</button>' +
           (isPaste ? '' : '<button ' + btn + ' id="gex-save" onclick="grefEdSave()" title="Save over the file (Ctrl+S)">' + ic('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>') + ' Save</button>') +
           '<button class="gcfg-btn gex-b primary" id="gex-commit" onclick="grefEdCommit()" title="Load this text as the job in ncSender, without changing any file">' + ic('<path d="M20 6 9 17l-5-5"/>') + ' Commit to job</button>' +
           '</div>';
      // row 2: editing tools
      h += '<div class="gex-bar">' +
           '<button ' + btn + ' id="gex-undo" onclick="grefEdDo(&quot;undo&quot;)" title="Undo (Ctrl+Z)" aria-label="Undo">' + ic('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>') + '</button>' +
           '<button ' + btn + ' id="gex-redo" onclick="grefEdDo(&quot;redo&quot;)" title="Redo (Ctrl+Y)" aria-label="Redo">' + ic('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>') + '</button>' +
           '<button ' + btn + ' id="gex-findbtn" onclick="grefEdFind()" title="Find and replace (Ctrl+F, Ctrl+H)">' + ic('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>') + ' Find &amp; replace</button>' +
           '<button ' + btn + ' onclick="grefEdDo(&quot;comment&quot;)" title="Comment out the selected lines, or bring them back (Ctrl+/)">( ) Comment</button>' +
           '<button ' + btn + ' id="gex-keysbtn" onclick="grefEdKeys()" title="Big G-code keys for the touch screen">' + ic('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10"/>') + ' Keys</button>' +
           '<span style="flex:1"></span>' +
           (isPaste ? '' : '<button ' + btn + ' onclick="grefEdReload()" title="Open the file from ncSender again">Reload</button>') +
           '</div>';
      h += '<div id="gex-find" class="gex-find" style="display:none"></div>';
      h += '<div id="gex-note" class="gex-note" style="display:none"></div>';
      h += '<div id="gex-slot" style="flex:1;min-height:0;position:relative"></div>';
      h += '<div id="gex-keys" class="gex-keys" style="display:none"></div>';
      h += '<div id="gex-status" class="gex-status"></div>';
      h += '</div>';
      h += '<div class="gref-divider" onpointerdown="grefSplitStart(event)" onmousedown="if(!window.PointerEvent)grefSplitStart(event)" title="Drag to resize the panes" ' +
           'style="flex:0 0 6px;cursor:col-resize;align-self:stretch;margin:0 3px;border-radius:3px;background:var(--color-border,#333a45)"></div>';
      // right: definitions / problems / changes
      h += '<div style="flex:1;display:flex;flex-direction:column;min-width:0;min-height:0;' +
           'border:1px solid var(--color-border,#333a45);border-radius:var(--radius-small,6px);overflow:hidden">';
      h += '<div class="gex-ptabs" id="gex-ptabs"></div>';
      h += '<div id="gref-exout" style="flex:1;overflow-y:auto;min-width:0;padding:8px"></div>';
      h += '<div id="gex-pbody" style="flex:1;overflow-y:auto;min-width:0;padding:8px;display:none"></div>';
      h += '</div></div>';
      h += '<div id="gex-modal" class="gex-ov" style="display:none"></div><div id="gex-toast" class="gex-toast" style="display:none"></div>';
      body.innerHTML = h;
      edKeysRow();
      edPanel();
      if (ED.find.open) edFindRow();
      if (!ED.cm) {
        document.getElementById('gex-slot').innerHTML = '<div class="gref-empty">Starting the editor&hellip;</div>';
        edLoadLib().then(function () {
          edMake();
          edAttach();
        }).catch(function () {
          var slot = document.getElementById('gex-slot');
          if (slot) slot.innerHTML = '<div class="gref-empty">The editor couldn\u2019t start: ' + esc(ED.libErr) +
            '.<br><br>Reinstall the plugin, or use <a href="#" onclick="grefEdit(false);return false" style="color:var(--color-accent,#10b981)">View</a> mode.</div>';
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
      if (ED.src === 'file' && (ED.file.status === 'idle' || ED.file.status === 'none' || ED.file.status === 'error' || !ED.docs.file || ED.docs.file.getValue() === '' && !ED.file.name)) edOpenFile(false);
      else edShowSlot();
      edNote(); edDirtyChip(); edApplyLock(); edSchedule(true); edStatus(); edDefNow();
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
      if (el) el.style.display = ED.job.temp && ED.src === 'file' && ED.job.source && ED.job.source === ED.file.path ? '' : 'none';
    }

    function edDirtyChip() {
      var el = document.getElementById('gex-dirty');
      if (!el) return;
      var n = 0;
      if (ED.src === 'file') ED.hunks.forEach(function (x) { n += Math.max(x.add.length, x.del.length); });
      var dirty = edDirty();
      el.style.display = ED.src === 'file' && ED.file.status === 'ready' ? '' : 'none';
      el.className = 'gex-chip' + (dirty ? ' warn' : '');
      el.textContent = dirty ? (n ? n + ' line' + (n === 1 ? '' : 's') + ' changed, not saved' : 'Changed, not saved') : 'Saved';
      var u = document.getElementById('gex-undo'), r = document.getElementById('gex-redo');
      if (ED.cm) {
        var hs = ED.cm.historySize();
        if (u) u.disabled = !hs.undo || ED.job.locked;
        if (r) r.disabled = !hs.redo || ED.job.locked;
      }
      var s = document.getElementById('gex-save');
      if (s) s.disabled = !dirty || ED.job.locked || !ED.file.path;
    }

    function edApplyLock() {
      if (ED.cm) ED.cm.setOption('readOnly', ED.job.locked ? true : false);
      ['gex-commit', 'gex-saveas'].forEach(function (id) { var b = document.getElementById(id); if (b) b.disabled = ED.job.locked; });
      edDirtyChip(); edNote(); edFindRow();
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
                       (ED.src === 'file' ? t('chg', 'Changes', ED.hunks.length, false) : '');
      var out = document.getElementById('gref-exout'), pb = document.getElementById('gex-pbody');
      if (ED.panel === 'chg' && ED.src !== 'file') ED.panel = 'def';
      out.style.display = ED.panel === 'def' ? '' : 'none';
      pb.style.display = ED.panel === 'def' ? 'none' : '';
      if (ED.panel === 'prob') pb.innerHTML = edProbHtml();
      else if (ED.panel === 'chg') pb.innerHTML = edChgHtml();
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
      to = Math.min(to, from + 49);
      var lines = edLines();
      state.explainText = lines.slice(from, to + 1).join('\n');
      out.innerHTML = state.explainText.trim()
        ? renderExplainOutput(state.explainText, from)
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
      el.innerHTML = '<span>Line <b>' + (c.line + 1) + '</b>, col <b>' + (c.ch + 1) + '</b>' + sel + '</span>' +
        '<span>' + (UNIT_WORD[st.units] === 'in' ? 'inches' : 'mm') + ' &middot; ' + DIST_WORD[st.dist] + ' &middot; ' + st.wcs +
        (st.f !== null ? ' &middot; F' + st.f : '') + (st.s !== null ? ' &middot; S' + st.s : '') + '</span>' +
        '<span style="flex:1"></span>' +
        '<a href="#" onclick="grefEdPanel(&quot;prob&quot;);return false" class="gex-pbcount"><span style="color:#ff6b81">&#9679; ' + ec + '</span> <span style="color:#e3b341">&#9650; ' + wc + '</span></a>' +
        '<span>' + lines.length + ' lines</span>';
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
      edMarks();
      edPanel(); edStatus(); edDirtyChip();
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
        if (!b || !cm || cm.getOption('readOnly')) return;
        var k = b.getAttribute('data-k');
        if (k === 'BS') cm.execCommand('delCharBefore');
        else if (k === 'NL') cm.replaceSelection('\n');
        else { cm.replaceSelection(k); if (/[GgMm0-9.]/.test(k)) edHint(cm, false); }
        cm.focus();
      };
    }
    window.grefEdKeys = function () { ED.keys = !ED.keys; edKeysRow(); if (ED.cm) ED.cm.refresh(); };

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
      var lock = ED.job.locked;
      ['gex-rep1', 'gex-repall'].forEach(function (id) { var b = document.getElementById(id); if (b) b.disabled = lock; });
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
      if (!cm || !re || cm.getOption('readOnly')) return;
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
        '<p class="gex-sub">This replaces the file in ncSender\u2019s file list and loads it again as the job. The old version is kept as a backup. What changed:</p>' +
        '<div class="gex-mb">' + edProbSummary() + shown + '</div>' +
        '<div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Cancel</button>' +
        '<button class="gcfg-btn gex-b" onclick="grefEdSaveAs()">Save as a new file&hellip;</button>' +
        '<button class="gcfg-btn gex-b primary" id="gex-dosave" onclick="grefEdDoSave(false)">Save</button></div>');
    }
    window.grefEdSave = function () { edSave(); };
    window.grefEdDoSave = function (overwrite) {
      var path = ED.file.path, text = edText(), btn = document.getElementById('gex-dosave');
      if (btn) { btn.disabled = true; btn.textContent = 'Saving\u2026'; }
      ED.busy = true;
      // the file may have changed on ncSender since it was opened here
      fetch(apiBase() + '/api/gcode-files/file?path=' + encodeURIComponent(path)).then(edJson).then(function (j) {
        var now = String(j.content !== undefined ? j.content : j.Content || '').replace(/\r\n?/g, '\n');
        if (!overwrite && now !== ED.file.saved) {
          edModal('<h3>' + esc(ED.file.name) + ' changed on ncSender</h3>' +
            '<p class="gex-sub">Someone saved or uploaded a different version since you opened it here. Saving now replaces that version with yours (it is kept as the backup).</p>' +
            '<div class="gex-mf"><button class="gcfg-btn gex-b" onclick="grefEdModalClose()">Cancel</button>' +
            '<button class="gcfg-btn gex-b" onclick="grefEdSaveAs()">Save mine as a new file&hellip;</button>' +
            '<button class="gcfg-btn gex-b primary" id="gex-dosave" onclick="grefEdDoSave(true)">Save over it</button></div>');
          throw null;
        }
        return edPost('/api/gcode-files/file/save', { path: ED_BACKUP_DIR + path, content: edOut(now) }).catch(function () { return null; });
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
    window.grefEdSaveAs = function () { edSaveAs(); };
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
        ED.file.path = path; ED.file.name = name; ED.file.saved = text; ED.file.note = ''; ED.file.newer = null; ED.file.status = 'ready';
        if (fromPaste) { state.src = 'file'; ED.src = 'file'; }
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
    window.grefEdCommit = function () { edCommit(); };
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

    // ncSender has a new job: the View list reloads it next time
    function edAfterJobChange() {
      state.gfile = { status: 'idle', name: '', lines: [] };
      edJobStatus().catch(function () {});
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
      state.gfile = { status: 'idle', name: '', lines: [] };
      ED.docs.file = null;
      ED.file = { status: 'idle', path: null, name: '', saved: '', eol: '\n', note: '', newer: null, err: '' };
      if (ED.cm && ED.src === 'file') ED.cm.swapDoc(edDoc('paste').copy(false));
      edOpenFile(true);
      if (typeof loadGcodeFile === 'function') loadGcodeFile();
    };

    // Escape: close the editor's own pop-ups first, not the ncSender dialog
    function edWantsEscape(e) {
      if (!ED.on || state.tab !== 'explain') return false;
      if (edModalOpen()) return true;
      if (ED.cm && ED.cm.state.completionActive) return true;
      var t = e && e.target;
      if (ED.find.open && t && t.closest && (t.closest('#gex-find') || t.closest('.CodeMirror'))) return true;
      return false;
    }
    /* ================= end of G-code Editor ================= */
