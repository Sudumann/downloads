/* SUDUMANN downloads — shared script: themes, catalog pages, download counts, reviews, thank-you notes.
   Plain JavaScript, no libraries. Data comes from catalog.js; settings from config.js. */
(function () {
  'use strict';

  var CFG = window.SUDUMANN_CONFIG || {};
  var CAT = window.SUDUMANN_CATALOG || [];
  var root = document.documentElement;

  /* ------------------------------------------------------------------ helpers */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) { return Number(n || 0).toLocaleString('en-IN'); }
  function icon(id, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function byId(id) { for (var i = 0; i < CAT.length; i++) if (CAT[i].id === id) return CAT[i]; return null; }
  function ofKind(k) { return CAT.filter(function (a) { return a.kind === k; }); }
  function fileId(app, f) { return app.id + '-' + f.platform; }
  function released(app) { return (app.files || []).filter(function (f) { return f.file; }); }
  function isOut(app) { return !!(app.play || app.repo) || released(app).length > 0; }

  var LS = (function () {          // localStorage that never throws (private mode, blocked storage)
    try { localStorage.setItem('_t', '1'); localStorage.removeItem('_t'); return localStorage; }
    catch (e) {
      var m = {};
      return {
        getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
        setItem: function (k, v) { m[k] = String(v); },
        removeItem: function (k) { delete m[k]; }
      };
    }
  })();
  function jget(k, d) { try { var v = JSON.parse(LS.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function jset(k, v) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ------------------------------------------------------------------ icon sprite */
  var SPRITE =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<symbol id="i-download" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></symbol>' +
    '<symbol id="i-desktop" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8.5 20.5h7M12 16.5v4"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 4.5 5.6v5.9c0 4.6 3.1 8.4 7.5 9.7 4.4-1.3 7.5-5.1 7.5-9.7V5.6Z"/><path d="m8.7 12 2.3 2.3 4.4-4.6"/></symbol>' +
    '<symbol id="i-hash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9.5 3.5 7.5 20.5M16.5 3.5l-2 17M4.5 9h16M3.5 15h16"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/></symbol>' +
    '<symbol id="i-store" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5h16l-1.2 10.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8Z"/><path d="M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></symbol>' +
    '<symbol id="i-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></symbol>' +
    '<symbol id="i-pad" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.2 6.5h9.6a4.7 4.7 0 0 1 4.6 3.8l1 5.4a2.6 2.6 0 0 1-4.5 2.2l-2.3-2.4H8.4l-2.3 2.4a2.6 2.6 0 0 1-4.5-2.2l1-5.4a4.7 4.7 0 0 1 4.6-3.8Z"/><path d="M7.5 10v3.4M5.8 11.7h3.4"/><circle cx="15.6" cy="10.6" r=".6" fill="currentColor"/><circle cx="17.6" cy="12.7" r=".6" fill="currentColor"/></symbol>' +
    '<symbol id="i-map" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6.2 9 4l6 2.2L20.5 4v13.8L15 20l-6-2.2-5.5 2.2Z"/><path d="M9 4v13.8M15 6.2V20"/></symbol>' +
    '<symbol id="i-wall" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7.5" height="10" rx="1.8"/><rect x="13" y="3.5" width="7.5" height="5.5" rx="1.8"/><rect x="13" y="11" width="7.5" height="9.5" rx="1.8"/><rect x="3.5" y="15.5" width="7.5" height="5" rx="1.8"/></symbol>' +
    '<symbol id="i-nokia" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z"/><rect x="8.5" y="5.5" width="7" height="5.5" rx=".8"/><path d="M9 14.5h.01M12 14.5h.01M15 14.5h.01M9 17.5h.01M12 17.5h.01M15 17.5h.01" stroke-width="2.4"/></symbol>' +
    '<symbol id="i-bird" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 7.5h.01" stroke-width="2.6"/><path d="M14.5 4.5a3.5 3.5 0 0 1 4.6 2.2L21.5 8l-2.6.9c-.2 5.6-4.3 10.6-11.4 10.6H3.5l4-3.6C5.6 14.6 5 12.6 5 10.5c3 2 6 2.5 8 1.5V8a3.5 3.5 0 0 1 1.5-3.5Z"/></symbol>' +
    '<symbol id="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></symbol>' +
    '<symbol id="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.2 8.2 0 1 0 20 14.2Z"/></symbol>' +
    '<symbol id="i-night" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 13.6A7 7 0 0 1 10.4 5.5 7 7 0 1 0 18.5 13.6Z"/><path d="M17.5 3.5v3M16 5h3M21 9.5v2M20 10.5h2"/></symbol>' +
    '<symbol id="i-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17Z" fill="currentColor" stroke="none"/></symbol>' +
    '<symbol id="i-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol>' +
    '<symbol id="i-heart" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.6s-8-4.9-8-10.7A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 8 2.7c0 5.8-8 10.7-8 10.7Z"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></symbol>' +
    '<symbol id="i-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5Z"/></symbol>' +
    '<symbol id="i-pause" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z"/></symbol>' +
    '<symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>' +
    '</defs></svg>';

  /* ------------------------------------------------------------------ theme: light / dark / night / system */
  var THEMES = [
    { id: 'light', label: 'Light', icon: 'i-sun' },
    { id: 'dark', label: 'Dark', icon: 'i-moon' },
    { id: 'night', label: 'Night', icon: 'i-night' },
    { id: 'system', label: 'System', icon: 'i-auto' }
  ];
  var META_COLOR = { light: '#fafaf9', dark: '#131315', night: '#000000' };
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function themePref() {
    var p = LS.getItem('sdm-theme');
    return THEMES.some(function (t) { return t.id === p; }) ? p : 'system';
  }
  function resolveTheme(p) { return p === 'system' ? (mq && mq.matches ? 'dark' : 'light') : p; }
  function applyTheme(p) {
    var t = resolveTheme(p);
    root.setAttribute('data-theme', t);
    root.setAttribute('data-theme-pref', p);
    var m = $('meta[name="theme-color"]');
    if (m) m.setAttribute('content', META_COLOR[t]);
    paintThemeMenu();
  }

  var themeHost, themeBtn, themePop;
  function paintThemeMenu() {
    if (!themeBtn) return;
    var p = themePref(), cur = THEMES.filter(function (t) { return t.id === p; })[0];
    themeBtn.innerHTML = icon(cur.icon);
    themeBtn.title = 'Theme: ' + cur.label + (p === 'system' ? ' (' + resolveTheme(p) + ')' : '');
    themeBtn.setAttribute('aria-label', themeBtn.title);
    $$('button', themePop).forEach(function (b) {
      b.setAttribute('aria-checked', b.getAttribute('data-theme') === p ? 'true' : 'false');
      var s = $('small', b);
      if (s) s.textContent = resolveTheme('system') === 'dark' ? 'Dark' : 'Light';
    });
  }
  function openThemeMenu(open) {
    themePop.hidden = !open;
    themeBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var c = $('[aria-checked="true"]', themePop) || $('button', themePop); c.focus(); }
  }
  function initTheme() {
    themeHost = $('[data-theme-menu]');
    if (mq) {
      var onChange = function () { if (themePref() === 'system') applyTheme('system'); };
      if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
    }
    if (themeHost) {
      themeHost.innerHTML = '<button type="button" class="theme-btn" aria-haspopup="menu" aria-expanded="false"></button>' +
        '<div class="theme-pop" role="menu" aria-label="Theme" hidden></div>';
      themeBtn = themeHost.children[0]; themePop = themeHost.children[1];
      THEMES.forEach(function (t) {
        var b = document.createElement('button');
        b.type = 'button'; b.setAttribute('role', 'menuitemradio'); b.setAttribute('data-theme', t.id);
        b.innerHTML = icon(t.icon) + '<span>' + t.label + '</span>' + (t.id === 'system' ? '<small></small>' : '') + icon('i-tick', 'tick');
        themePop.appendChild(b);
      });
      themeBtn.addEventListener('click', function () { openThemeMenu(themePop.hidden); });
      themePop.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-theme]'); if (!b) return;
        try { LS.setItem('sdm-theme', b.getAttribute('data-theme')); } catch (x) {}
        applyTheme(b.getAttribute('data-theme'));
        openThemeMenu(false); themeBtn.focus();
      });
      themeHost.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !themePop.hidden) { openThemeMenu(false); themeBtn.focus(); return; }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          var items = $$('button', themePop), i = items.indexOf(document.activeElement);
          if (themePop.hidden) { openThemeMenu(true); e.preventDefault(); return; }
          i = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
          items[i].focus(); e.preventDefault();
        }
      });
      document.addEventListener('click', function (e) { if (!themePop.hidden && !themeHost.contains(e.target)) openThemeMenu(false); });
    }
    applyTheme(themePref());
  }

  /* ------------------------------------------------------------------ backend: counts + reviews
     'firebase' = Firestore over its REST API (no SDK, no server). 'local' = this browser only (testing). 'off' = hidden. */
  var Backend = (function () {
    var fb = CFG.firebase || {};
    var mode = CFG.backend === 'local' ? 'local' : (fb.projectId && fb.apiKey ? 'firebase' : 'off');
    var b = { mode: mode, on: mode !== 'off' };

    function num(v) {
      if (!v) return 0;
      if (v.integerValue != null) return parseInt(v.integerValue, 10) || 0;
      if (v.doubleValue != null) return Number(v.doubleValue) || 0;
      return 0;
    }
    function where(appId) { return { fieldFilter: { field: { fieldPath: 'app' }, op: 'EQUAL', value: { stringValue: appId } } }; }

    if (mode === 'firebase') {
      var DOCS = 'projects/' + fb.projectId + '/databases/(default)/documents';
      var BASE = 'https://firestore.googleapis.com/v1/' + DOCS;
      var call = function (method, path, body) {
        var url = BASE + path + (path.indexOf('?') > -1 ? '&' : '?') + 'key=' + encodeURIComponent(fb.apiKey);
        var opt = { method: method };
        if (body) { opt.headers = { 'Content-Type': 'application/json' }; opt.body = JSON.stringify(body); }
        return fetch(url, opt).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
      };
      b.downloads = function () {
        return call('GET', '/counters?pageSize=300').then(function (d) {
          var o = {};
          (d.documents || []).forEach(function (doc) { o[doc.name.split('/').pop()] = num(doc.fields && doc.fields.downloads); });
          return o;
        });
      };
      b.hit = function (id) {   // atomic +1 on the server; the page stays open while the browser downloads the file
        call('POST', ':commit', { writes: [{ transform: { document: DOCS + '/counters/' + id, fieldTransforms: [{ fieldPath: 'downloads', increment: { integerValue: '1' } }] } }] }).catch(function () {});
      };
      b.rating = function (appId) {   // average + count computed by Firestore itself, not by the browser
        return call('POST', ':runAggregationQuery', { structuredAggregationQuery: {
          structuredQuery: { from: [{ collectionId: 'reviews' }], where: where(appId) },
          aggregations: [{ alias: 'n', count: {} }, { alias: 'avg', avg: { field: { fieldPath: 'rating' } } }]
        } }).then(function (res) {
          var f = (res && res[0] && res[0].result && res[0].result.aggregateFields) || {};
          return { n: num(f.n), avg: num(f.avg) };
        });
      };
      b.reviews = function (appId) {
        var q = function (ordered) {
          var sq = { from: [{ collectionId: 'reviews' }], where: where(appId), limit: 50 };
          if (ordered) sq.orderBy = [{ field: { fieldPath: '__name__' }, direction: 'ASCENDING' }];   // ids start with a reversed timestamp → newest first
          return call('POST', ':runQuery', { structuredQuery: sq });
        };
        return q(true).catch(function () { return q(false); }).then(function (res) {
          return (res || []).filter(function (x) { return x.document; }).map(function (x) {
            var f = x.document.fields || {};
            return { name: (f.name && f.name.stringValue) || 'Anonymous', rating: num(f.rating), text: (f.text && f.text.stringValue) || '',
                     ts: (f.created && f.created.timestampValue) || x.document.createTime };
          });
        });
      };
      b.post = function (r) {
        var rev = String(9999999999999 - Date.now()), id = rev + '-' + (Math.random().toString(36) + '000000').slice(2, 8);
        return call('POST', ':commit', { writes: [{
          update: { name: DOCS + '/reviews/' + id, fields: {
            app: { stringValue: r.app }, name: { stringValue: r.name }, rating: { integerValue: String(r.rating) }, text: { stringValue: r.text } } },
          updateTransforms: [{ fieldPath: 'created', setToServerValue: 'REQUEST_TIME' }],
          currentDocument: { exists: false }
        }] }).then(function () { return { name: r.name, rating: r.rating, text: r.text, ts: new Date().toISOString() }; });
      };
    } else if (mode === 'local') {
      var K = 'sdm-local', db = function () { return jget(K, { c: {}, r: [] }); };
      b.downloads = function () { return Promise.resolve(db().c); };
      b.hit = function (id) { var d = db(); d.c[id] = (d.c[id] || 0) + 1; jset(K, d); };
      b.rating = function (appId) {
        var rs = db().r.filter(function (r) { return r.app === appId; });
        var sum = rs.reduce(function (a, r) { return a + r.rating; }, 0);
        return Promise.resolve({ n: rs.length, avg: rs.length ? sum / rs.length : 0 });
      };
      b.reviews = function (appId) {
        return Promise.resolve(db().r.filter(function (r) { return r.app === appId; }).sort(function (a, c) { return a.ts < c.ts ? 1 : -1; }));
      };
      b.post = function (r) { var d = db(), x = { app: r.app, name: r.name, rating: r.rating, text: r.text, ts: new Date().toISOString() }; d.r.push(x); jset(K, d); return Promise.resolve(x); };
    }
    return b;
  })();

  var S = { dl: null, dlP: null, rating: {} };           // caches for this page view
  function loadDownloads() {
    if (!Backend.on) return Promise.resolve({});
    return S.dlP || (S.dlP = Backend.downloads().then(function (d) { S.dl = d; return d; }).catch(function () { S.dl = {}; S.dlErr = true; return S.dl; }));
  }
  function loadRating(id) {
    if (!Backend.on) return Promise.resolve({ n: 0, avg: 0 });
    return S.rating[id] || (S.rating[id] = Backend.rating(id).catch(function () { return { n: 0, avg: 0, err: true }; }));
  }
  function appDownloads(app) {
    var t = 0; (app.files || []).forEach(function (f) { if (f.file) t += (S.dl && S.dl[fileId(app, f)]) || 0; }); return t;
  }
  function starsHTML(v, cls) { return '<span class="stars ' + (cls || '') + '" style="--v:' + (Math.round(v * 10) / 10) + '" role="img" aria-label="Rated ' + (Math.round(v * 10) / 10) + ' out of 5"><i></i></span>'; }

  /* ------------------------------------------------------------------ catalog → cards */
  function factsFor(app) {
    var out = [], first = true;
    released(app).forEach(function (f) {
      if (f.platform === 'android') {
        if (first && f.version) out.push('v' + f.version);
        if (f.min) out.push('Android ' + f.min + '+');
        if (f.size) out.push('APK ' + f.size);
      } else {
        out.push('Windows' + (f.version ? ' v' + f.version : '') + (f.size ? ' · ' + f.size : ''));
      }
      first = false;
    });
    return out.concat(app.extras || []);
  }
  /* store-hosted art (Google Play) is often refused when the request says which site it is for */
  function ext(src) { return /^https:/.test(src) ? ' referrerpolicy="no-referrer"' : ''; }
  function artHTML(app) {
    return '<div class="art t-' + esc(app.art.tint) + '" role="img" aria-label="' + esc(app.name) + '"><div class="tile">' + icon('i-' + app.art.glyph) + '</div></div>';
  }
  function iconHTML(app) {
    return app.icon
      ? '<div class="app-icon"><img src="' + esc(app.icon) + '"' + ext(app.icon) + ' width="48" height="48" alt=""></div>'
      : '<div class="app-icon glyph t-' + esc(app.art.tint) + '">' + icon('i-' + app.art.glyph) + '</div>';
  }
  function mediaHTML(app) {
    return app.cover
      ? '<img src="' + esc(app.cover) + '"' + ext(app.cover) + (app.coverFit === 'contain' ? ' class="fit"' : '') + ' width="960" height="600" loading="lazy" decoding="async" alt="' + esc(app.coverAlt || app.name) + '">'
      : artHTML(app);
  }
  function dlButton(app, f, primary) {
    var label = f.platform === 'windows' ? 'Windows' : 'Android', ic = f.platform === 'windows' ? 'i-desktop' : 'i-phone';
    var cls = 'btn ' + (primary ? 'btn-primary' : 'btn-secondary');
    if (!f.file) return '<a class="' + cls + '" data-dl aria-disabled="true" role="link" title="Download available soon">' + icon(ic) + label + '<span class="soon">Soon</span></a>';
    return '<a class="' + cls + '" href="' + esc(f.file) + '" download data-dl data-app="' + esc(app.id) + '" data-plat="' + esc(f.platform) + '">' + icon(ic) + label + '</a>';
  }
  function playButton(app) {
    if (app.repo) return '<a class="btn btn-primary" href="' + esc(app.repo) + '" target="_blank" rel="noopener">' + icon('i-arrow') + 'View on GitHub</a>';
    return app.play ? '<a class="btn btn-primary" href="' + esc(app.play) + '" target="_blank" rel="noopener">' + icon('i-store') + 'Google Play</a>' : '';
  }
  function cardHTML(app) {
    if (app.kind === 'soon') {
      return '<article class="card soon"><div class="card-media"><span class="pill"><i></i>In development</span>' + mediaHTML(app) + '</div>' +
        '<div class="card-body"><div class="card-head"><div><h3>' + esc(app.name) + '</h3><p class="card-kicker">' + esc(app.kicker) + '</p></div></div>' +
        '<p class="card-desc">' + esc(app.desc) + '</p>' +
        '<ul class="facts">' + (app.platforms || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div></article>';
    }
    var url = 'app.html?id=' + encodeURIComponent(app.id);
    return '<article class="card" data-app-card="' + esc(app.id) + '"><div class="card-media">' + mediaHTML(app) + '</div>' +
      '<div class="card-body"><div class="card-head">' + iconHTML(app) +
      '<div><h3><a href="' + url + '">' + esc(app.name) + '</a></h3><p class="card-kicker">' + esc(app.kicker) + '</p></div></div>' +
      '<p class="card-desc">' + esc(app.desc) + '</p>' +
      '<div class="card-meta" data-meta="' + esc(app.id) + '"' + (Backend.on ? '' : ' hidden') + '></div>' +
      '<ul class="facts">' + factsFor(app).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="actions">' + playButton(app) + (app.files || []).map(function (f, i) { return dlButton(app, f, !app.play && i === 0); }).join('') + '</div>' +
      '<a class="more-link" href="' + url + '">Details' + (Backend.on ? ' &amp; reviews' : '') + icon('i-arrow') + '</a>' +
      (app.play || app.repo ? '' : '<p class="store-line">' + icon('i-store') + 'Google Play listing coming soon</p>') + '</div></article>';
  }
  function renderGrid(host, kind) {
    var apps = ofKind(kind);
    host.innerHTML = apps.map(cardHTML).join('');
  }

  /* rating + download count line on every card */
  function paintMeta() {
    $$('[data-meta]').forEach(function (el) {
      var app = byId(el.getAttribute('data-meta')); if (!app || !Backend.on) return;
      loadRating(app.id).then(function (r) {
        loadDownloads().then(function () {
          if (r.err || S.dlErr) { el.hidden = true; return; }       // couldn't reach the database: show nothing rather than wrong numbers
          var dl = appDownloads(app), parts = [];
          if (r.n) parts.push('<span class="rate-link">' + starsHTML(r.avg) + '<span>' + (Math.round(r.avg * 10) / 10) + ' (' + fmt(r.n) + ')</span></span>');
          else parts.push('<a class="rate-link" href="app.html?id=' + encodeURIComponent(app.id) + '#review">Be the first to review</a>');
          if (released(app).length) parts.push('<span>' + icon('i-download') + ' ' + fmt(dl) + (dl === 1 ? ' download' : ' downloads') + '</span>');
          el.innerHTML = parts.join('');
        });
      });
    });
  }

  /* ------------------------------------------------------------------ thank-you note + download counting */
  var toast, toastTimer, lastHit = {};
  function ensureToast() {
    if (toast) return toast;
    toast = document.createElement('div');
    toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    return toast;
  }
  function hideToast() { if (toast) toast.classList.remove('show'); clearTimeout(toastTimer); }
  function showNanri(app) {
    var t = ensureToast();
    var review = Backend.on
      ? '<p>When you\'ve tried it, we\'d love a quick review — just your name and a few stars.</p>'
      : '';
    t.innerHTML = '<button type="button" class="x" aria-label="Close">' + icon('i-close') + '</button>' +
      '<div class="toast-row"><div class="heart">' + icon('i-heart') + '</div><div>' +
      '<h2><span lang="ta">நன்றி!</span> Nanri</h2>' +
      '<p>Thanks for downloading <b>' + esc(app.name) + '</b>. Your download has started.</p>' + review +
      '</div></div>' +
      (Backend.on ? '<div class="t-actions"><a class="btn btn-primary btn-sm" href="app.html?id=' + encodeURIComponent(app.id) + '#review" data-toast-review>Write a review</a>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-toast-close>Maybe later</button></div>' : '');
    t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 22000);
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && (e.target.closest('.toast .x') || e.target.closest('[data-toast-close]'))) { hideToast(); return; }
    if (e.target.closest && e.target.closest('[data-toast-review]')) { setTimeout(hideToast, 50); return; }
    var a = e.target.closest ? e.target.closest('a[data-dl][data-app]') : null;
    if (!a || a.getAttribute('aria-disabled') === 'true') return;
    var app = byId(a.getAttribute('data-app')); if (!app) return;
    var plat = a.getAttribute('data-plat'), id = app.id + '-' + plat, now = Date.now();
    if (lastHit[id] && now - lastHit[id] < 4000) { showNanri(app); return; }     // ignore double-clicks
    lastHit[id] = now;
    var dl = jget('sdm-dl', {}); dl[app.id] = now; jset('sdm-dl', dl);
    if (Backend.on) {
      Backend.hit(id);
      loadDownloads().then(function (d) { d[id] = (d[id] || 0) + 1; paintMeta(); paintDetailCounts(); });
    }
    showNanri(app);
  });

  /* gentle reminder on a later page view: "you downloaded X — how is it?" */
  function maybeNudge(skipId) {
    if (!Backend.on) return;
    var dl = jget('sdm-dl', {}), done = jget('sdm-rev', {}), snooze = jget('sdm-snooze', {}), now = Date.now(), pick = null;
    Object.keys(dl).forEach(function (id) {
      if (id === skipId || done[id] || !byId(id)) return;
      if (now - dl[id] < 3 * 60 * 1000) return;                 // give them a few minutes to try it first
      if (snooze[id] && snooze[id] > now) return;
      if (!pick || dl[id] > dl[pick]) pick = id;
    });
    var main = $('main'); if (!pick || !main) return;
    var app = byId(pick), w = document.createElement('div');
    w.className = 'wrap';
    w.innerHTML = '<div class="nudge" role="region" aria-label="Review reminder"><p><b><span lang="ta">நன்றி</span> for downloading ' + esc(app.name) + '!</b> How is it going? A quick review helps other people decide.</p>' +
      '<div class="n-actions"><a class="btn btn-primary btn-sm" href="app.html?id=' + encodeURIComponent(app.id) + '#review">Write a review</a>' +
      '<button type="button" class="btn btn-ghost btn-sm">Not now</button></div></div>';
    $('button', w).addEventListener('click', function () {
      snooze[pick] = now + 7 * 24 * 3600 * 1000; jset('sdm-snooze', snooze); w.parentNode.removeChild(w);
    });
    main.insertBefore(w, main.firstChild);
  }

  /* ------------------------------------------------------------------ home page: slideshow + grids */
  function slideHTML(app, i, total) {
    var url = 'app.html?id=' + encodeURIComponent(app.id);
    return '<div class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + total + ': ' + esc(app.name) + '">' +
      '<div class="slide-text"><div class="slide-id">' + iconHTML(app) + '<div><h2><a href="' + url + '">' + esc(app.name) + '</a></h2>' +
      '<p class="card-kicker">' + (app.kind === 'game' ? 'Game · ' : 'App · ') + esc(app.kicker) + '</p></div></div>' +
      '<p class="slide-problem">' + esc(app.problem || app.desc) + '</p>' +
      (app.solution ? '<p class="slide-solution">' + esc(app.solution) + '</p>' : '') +
      '<div class="slide-actions">' + playButton(app) + released(app).map(function (f, n) { return dlButton(app, f, !app.play && n === 0); }).join('') +
      '<a class="btn btn-ghost" href="' + url + '">Details' + icon('i-arrow') + '</a></div></div>' +
      '<a class="slide-media" href="' + url + '" tabindex="-1" aria-hidden="true">' +
      (i ? mediaHTML(app) : mediaHTML(app).replace(' loading="lazy"', '')) + '</a></div>';
  }
  function initSlider(host, apps) {
    var total = apps.length;
    host.innerHTML = '<div class="slides" tabindex="0" aria-live="off">' + apps.map(function (a, i) { return slideHTML(a, i, total); }).join('') + '</div>' +
      '<div class="slide-nav"><button type="button" class="slide-btn" data-prev aria-label="Previous slide">' + icon('i-chev', 'left') + '</button>' +
      '<div class="dots">' + apps.map(function (a, i) { return '<button type="button" data-go="' + i + '" aria-label="Show ' + esc(a.name) + '"></button>'; }).join('') + '</div>' +
      '<button type="button" class="slide-btn" data-next aria-label="Next slide">' + icon('i-chev', 'right') + '</button>' +
      '<button type="button" class="slide-btn" data-play></button></div>';
    var track = $('.slides', host), slides = $$('.slide', host), dots = $$('[data-go]', host), play = $('[data-play]', host);
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var at = 0, paused = false, hover = false, focus = false, timer;
    function mark(i) {
      at = i;
      dots.forEach(function (d, n) { d.setAttribute('aria-current', n === i ? 'true' : 'false'); });
      slides.forEach(function (s, n) { s.inert = n !== i; });      // keep hidden slides out of the tab order
    }
    function go(i) {
      i = (i + total) % total; mark(i);
      track.scrollTo({ left: i * track.clientWidth, behavior: still ? 'auto' : 'smooth' });
      restart();
    }
    function restart() {
      clearTimeout(timer);
      if (!paused && !hover && !focus && !document.hidden) timer = setTimeout(function () { go(at + 1); }, 6000);
    }
    function paintPlay() {
      play.innerHTML = icon(paused ? 'i-play' : 'i-pause');
      play.setAttribute('aria-label', paused ? 'Start the slideshow' : 'Pause the slideshow');
    }
    var settle;
    track.addEventListener('scroll', function () {                 // swipes and trackpads move the track directly
      clearTimeout(settle);
      settle = setTimeout(function () {
        var i = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
        if (i !== at) { mark(i); restart(); }
      }, 120);
    }, { passive: true });
    host.addEventListener('click', function (e) {
      var d = e.target.closest('[data-go]');
      if (d) go(+d.getAttribute('data-go'));
      else if (e.target.closest('[data-prev]')) go(at - 1);
      else if (e.target.closest('[data-next]')) go(at + 1);
      else if (e.target.closest('[data-play]')) { paused = !paused; focus = false; paintPlay(); restart(); }
    });
    host.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; restart(); } });
    host.addEventListener('pointerleave', function () { hover = false; restart(); });
    track.addEventListener('touchstart', function () { clearTimeout(timer); }, { passive: true });
    track.addEventListener('touchend', restart, { passive: true });
    host.addEventListener('focusin', function (e) { focus = e.target.matches(':focus-visible'); restart(); });
    host.addEventListener('focusout', function () { focus = false; restart(); });
    document.addEventListener('visibilitychange', restart);
    window.addEventListener('resize', function () { track.scrollTo({ left: at * track.clientWidth, behavior: 'auto' }); });
    mark(0); paintPlay(); restart();
  }
  function renderHome() {
    var apps = CAT.filter(function (a) { return a.kind !== 'soon' && isOut(a); });
    var first = byId(window.SUDUMANN_FEATURED);
    if (first) apps = [first].concat(apps.filter(function (a) { return a !== first; }));
    var host = $('[data-slider]'); if (host && apps.length) initSlider(host, apps);
    $$('[data-grid]').forEach(function (g) { renderGrid(g, g.getAttribute('data-grid')); });
  }

  /* ------------------------------------------------------------------ install help: checksum table */
  function renderChecksums() {
    var body = $('[data-sha-body]'); if (!body) return;
    var rows = [];
    CAT.forEach(function (app) {
      released(app).forEach(function (f) {
        if (!f.sha256) return;
        rows.push('<tr><td>' + esc(f.file.split('/').pop()) + '</td><td>' + esc(f.size || '') + '</td><td><code>' + esc(f.sha256) + '</code></td></tr>');
      });
    });
    body.innerHTML = '<tr><th scope="col">File</th><th scope="col">Size</th><th scope="col">SHA-256</th></tr>' + rows.join('');
  }

  /* ------------------------------------------------------------------ app detail page + reviews */
  var cur = null;       // app shown on the detail page
  function paintDetailCounts() {
    if (!cur) return;
    $$('[data-dlcount]').forEach(function (el) {
      var f = (cur.files || []).filter(function (x) { return fileId(cur, x) === el.getAttribute('data-dlcount'); })[0];
      var n = (S.dl && S.dl[el.getAttribute('data-dlcount')]) || 0;
      el.textContent = fmt(n) + (n === 1 ? ' download' : ' downloads'); if (f) el.hidden = false;
    });
    var tot = $('[data-total-dl]'); if (tot && released(cur).length) { var n2 = appDownloads(cur); tot.innerHTML = icon('i-download') + ' ' + fmt(n2) + (n2 === 1 ? ' download' : ' downloads'); }
  }
  function reviewHTML(r) {
    var d = r.ts ? new Date(r.ts) : null;
    return '<div class="rv-item"><div class="rv-top">' + starsHTML(r.rating) + '<span class="rv-name">' + esc(r.name) + '</span>' +
      (d && !isNaN(d) ? '<span class="rv-date">' + d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + '</span>' : '') +
      '</div>' + (r.text ? '<p class="rv-text">' + esc(r.text) + '</p>' : '') + '</div>';
  }
  function summaryHTML(sum, list, state) {
    if (state === 'loading') return '<h3>Ratings</h3><p class="rv-sub">Loading…</p>';
    if (state === 'error') return '<h3>Ratings</h3><p class="rv-sub">Not available right now.</p>';
    if (!sum.n) return '<h3>Ratings</h3><p class="rv-sub">No ratings yet — be the first.</p>';
    var bars = '';
    if (list && list.length === sum.n) {            // distribution only when we hold every review
      for (var s = 5; s >= 1; s--) {
        var c = list.filter(function (r) { return r.rating === s; }).length;
        bars += '<div class="bar-row"><span>' + s + '★</span><span class="track"><span class="fill" style="width:' + Math.round(c / sum.n * 100) + '%"></span></span><span>' + c + '</span></div>';
      }
    }
    return '<h3>Ratings</h3><div class="rv-sum"><div class="rv-avg">' + (Math.round(sum.avg * 10) / 10).toFixed(1) + '</div><div>' + starsHTML(sum.avg, 'lg') +
      '<p class="rv-sub">' + fmt(sum.n) + (sum.n === 1 ? ' review' : ' reviews') + '</p></div></div>' + (bars ? '<div class="bars">' + bars + '</div>' : '');
  }
  function thanksHTML(name, rating) {
    return '<div class="thanks"><div class="heart">' + icon('i-heart') + '</div><div><h3><span lang="ta">நன்றி</span>, ' + esc(name) + '!</h3>' +
      '<p>Nanri — your ' + rating + '-star review is live. It really helps other people and it helps us make better things.</p></div></div>';
  }
  function formHTML(app) {
    var stars = '';
    for (var v = 5; v >= 1; v--) stars += '<input type="radio" name="rating" id="rt' + v + '" value="' + v + '"><label for="rt' + v + '" title="' + v + (v === 1 ? ' star' : ' stars') + '"><span class="sr-only">' + v + ' star' + (v === 1 ? '' : 's') + '</span>★</label>';
    return '<h3>Rate ' + esc(app.name) + '</h3><form class="rv-form" novalidate>' +
      '<fieldset class="field"><legend>Your rating</legend><div class="rate">' + stars + '</div></fieldset>' +
      '<div class="field"><label for="rv-name">Your name</label><input type="text" id="rv-name" maxlength="40" autocomplete="nickname" placeholder="e.g. Karthik" required></div>' +
      '<div class="field"><label for="rv-text">Your review <span class="opt">(optional)</span></label><textarea id="rv-text" maxlength="500" placeholder="What did you like? Anything we should fix?"></textarea><span class="count" aria-hidden="true">0 / 500</span></div>' +
      '<div class="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="form-msg" role="alert" hidden></p>' +
      '<button type="submit" class="btn btn-primary">Post review</button>' +
      '<p class="rv-priv">Your name and review are shown publicly. Please don\'t include personal details.</p></form>';
  }

  function renderDetail() {
    var host = $('[data-detail]'); if (!host) return;
    var id = (new URLSearchParams(location.search).get('id') || '').toLowerCase(), app = byId(id);
    if (!app || app.kind === 'soon') {
      host.innerHTML = '<section class="section page-top"><div class="wrap"><div class="section-head"><div><div class="kicker">Not found</div><h1>We couldn\'t find that app</h1></div></div>' +
        '<p class="card-desc">Try the <a class="ulink" href="apps.html">apps</a> or <a class="ulink" href="games.html">games</a> page.</p></div></section>';
      return;
    }
    cur = app;
    document.title = app.name + ' — SUDUMANN Downloads';
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', app.name + ' by SUDUMANN: ' + app.desc);
    var back = app.kind === 'game' ? ['games.html', 'Games'] : ['apps.html', 'Apps'];

    var files = (app.files || []).map(function (f, i) {
      var meta = [];
      if (f.version) meta.push('v' + f.version);
      if (f.platform === 'android' && f.min) meta.push('Android ' + f.min + '+');
      if (f.size) meta.push(f.size);
      return '<div class="dl-row"><div class="dl-top">' + dlButton(app, f, !app.play && i === 0) + '<div class="dl-info">' + (f.file ? esc(meta.join(' · ')) : 'Not available yet') + '</div></div>' +
        (f.file && Backend.on ? '<p class="dl-count" data-dlcount="' + esc(fileId(app, f)) + '" hidden></p>' : '') +
        (f.sha256 ? '<details class="sha"><summary>SHA-256 checksum</summary><code>' + esc(f.sha256) + '</code></details>' : '') + '</div>';
    }).join('');
    if (app.play) files = '<div class="dl-row"><div class="dl-top">' + playButton(app) + '<div class="dl-info">Installs and updates from the store</div></div></div>' + files;
    if (app.repo) files = '<div class="dl-row"><div class="dl-top">' + playButton(app) + '<div class="dl-info">Source code and build steps</div></div></div>';
    var help = app.repo ? '' : !app.play ? 'Not on a store yet, so your device asks once before installing.'
      : released(app).some(function (f) { return f.platform === 'android'; }) ? 'The Android button is the same app as a direct APK. To move from that APK to Google Play, uninstall it first.'
      : released(app).length ? 'Direct downloads ask once before installing.' : '';

    host.innerHTML =
      '<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="' + back[0] + '">' + back[1] + '</a> / ' + esc(app.name) + '</nav>' +
      '<div class="d-head">' + iconHTML(app) + '<div><h1>' + esc(app.name) + '</h1><p class="card-kicker">' + esc(app.kicker) + '</p>' +
      '<div class="d-meta" data-d-meta' + (Backend.on ? '' : ' hidden') + '></div></div></div>' +
      '<div class="d-grid"><div><div class="d-cover">' + mediaHTML(app).replace(' loading="lazy"', '') + '</div>' +
      '<p class="d-desc">' + esc(app.desc) + '</p>' +
      (app.features ? '<ul class="d-features">' + app.features.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      '<ul class="facts">' + factsFor(app).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '<aside class="dl-panel" aria-label="Downloads"><h2>' + (released(app).length ? 'Download' : app.repo ? 'Get it' : 'Get the game') + '</h2>' + files +
      (app.note ? '<p class="dl-note">' + esc(app.note) + '</p>' : '') +
      (help ? '<p class="dl-note">' + help + ' See <a class="ulink" href="help.html">install help</a>.</p>' : '') + '</aside></div></div>' +
      (app.shots ? '<section class="section" aria-labelledby="shots-title"><div class="wrap"><div class="section-head"><div><div class="kicker">Screenshots</div><h2 id="shots-title">A look inside</h2></div>' +
        '<p>Tap a picture to see it full size.</p></div><div class="shots" tabindex="0" role="group" aria-label="Screenshots, scroll sideways">' +
        app.shots.map(function (s) { return '<a href="' + esc(s.src) + '" target="_blank" rel="noopener noreferrer"><img src="' + esc(s.src) + '"' + ext(s.src) + ' alt="' + esc(s.alt) + '" loading="lazy" decoding="async"></a>'; }).join('') +
        '</div></div></section>' : '') +
      (Backend.on ? '<section class="section" id="review" aria-labelledby="rv-title"><div class="wrap"><div class="section-head"><div><div class="kicker">Reviews</div><h2 id="rv-title">What people say</h2></div>' +
        '<p>Tried ' + esc(app.name) + '? Tell others how it went.</p></div><div class="reviews"><div><div class="rv-box" data-summary></div><div class="rv-box" data-form></div></div>' +
        '<div class="rv-box" data-list><p class="rv-empty">Loading reviews…</p></div></div></div></section>' : '');

    if (!Backend.on) return;
    loadDownloads().then(paintDetailCounts);
    var done = jget('sdm-rev', {}), formBox = $('[data-form]');
    if (done[app.id]) formBox.innerHTML = thanksHTML(done[app.id].name, done[app.id].rating);
    else { formBox.innerHTML = formHTML(app); wireForm(app, formBox); }

    var summary = { n: 0, avg: 0 }, list = [], state = 'loading';
    function paintAll() {
      $('[data-summary]').innerHTML = summaryHTML(summary, list, state);
      if (state === 'loading') return;
      $('[data-list]').innerHTML = list.length ? list.map(reviewHTML).join('') : '<p class="rv-empty">No reviews yet. Yours could be the first!</p>';
      var m = $('[data-d-meta]');
      if (m) loadDownloads().then(function () {
        if (S.dlErr) { m.hidden = true; return; }
        m.hidden = false;
        m.innerHTML = (summary.n ? starsHTML(summary.avg) + '<span>' + (Math.round(summary.avg * 10) / 10) + ' · ' + fmt(summary.n) + (summary.n === 1 ? ' review' : ' reviews') + '</span>' : '<span>No reviews yet</span>') +
          '<span data-total-dl></span>';
        paintDetailCounts();
      });
    }
    paintAll();
    Promise.all([loadRating(app.id), Backend.reviews(app.id).catch(function () { return null; })]).then(function (res) {
      if (res[1] === null && res[0].err) {
        state = 'error'; $('[data-summary]').innerHTML = summaryHTML(summary, list, state);
        $('[data-list]').innerHTML = '<p class="rv-empty">Couldn\'t load reviews right now. Please try again later.</p>';
        var dm = $('[data-d-meta]'); if (dm) dm.hidden = true; return;
      }
      state = 'ready';
      summary = { n: res[0].n, avg: res[0].avg }; list = res[1] || [];
      if (!summary.n && list.length) { summary.n = list.length; summary.avg = list.reduce(function (a, r) { return a + r.rating; }, 0) / list.length; }
      paintAll();
    });

    // used by the form after a successful post
    app._added = function (r) {
      summary = { n: summary.n + 1, avg: (summary.avg * summary.n + r.rating) / (summary.n + 1) };
      list = [r].concat(list); state = 'ready'; S.rating[app.id] = Promise.resolve(summary); paintAll();
    };
    if (location.hash === '#review') setTimeout(focusReview, 250);
    window.addEventListener('hashchange', function () { if (location.hash === '#review') focusReview(); });
  }
  function focusReview() {
    var sec = $('#review'); if (!sec) return;
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var f = $('#rv-name'); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 350);
  }

  function wireForm(app, box) {
    var form = $('form', box), msg = $('.form-msg', box), text = $('#rv-text', box), count = $('.count', box), btn = $('button[type=submit]', box);
    var saved = LS.getItem('sdm-name'); if (saved) $('#rv-name', box).value = saved;
    text.addEventListener('input', function () { count.textContent = text.value.length + ' / 500'; });
    function say(m) { msg.textContent = m; msg.hidden = !m; }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); say('');
      var name = $('#rv-name', box).value.replace(/\s+/g, ' ').trim(), body = text.value.trim();
      var picked = $('input[name=rating]:checked', box), rating = picked ? parseInt(picked.value, 10) : 0;
      if (!rating) { say('Please choose a star rating.'); return; }
      if (!name) { say('Please add your name.'); $('#rv-name', box).focus(); return; }
      if ($('input[name=website]', box).value) { box.innerHTML = thanksHTML(name, rating); return; }     // bots fill hidden fields
      btn.disabled = true; btn.textContent = 'Sending…';
      Backend.post({ app: app.id, name: name.slice(0, 40), rating: rating, text: body.slice(0, 500) }).then(function (r) {
        LS.setItem('sdm-name', name);
        var done = jget('sdm-rev', {}); done[app.id] = { name: name, rating: rating, ts: Date.now() }; jset('sdm-rev', done);
        box.innerHTML = thanksHTML(name, rating);
        if (app._added) app._added(r);
        var t = $('.thanks h3', box); if (t) { t.setAttribute('tabindex', '-1'); t.focus(); }
      }).catch(function () {
        btn.disabled = false; btn.textContent = 'Post review';
        say('Sorry, that didn\'t go through. Please check your connection and try again.');
      });
    });
  }

  /* ------------------------------------------------------------------ boot */
  function init() {
    document.body.insertAdjacentHTML('afterbegin', SPRITE);
    initTheme();
    var page = document.body.getAttribute('data-page');
    var y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
    // Optional links (e.g. YouTube) stay hidden until they have a URL.
    $$('[data-optional]').forEach(function (a) { if (!a.getAttribute('href')) a.hidden = true; });
    var h = $('.site-header');
    if (h) { var on = function () { h.classList.toggle('scrolled', window.scrollY > 8); }; window.addEventListener('scroll', on, { passive: true }); on(); }

    if (page === 'home') renderHome();
    if (page === 'games') renderGrid($('[data-grid]'), 'game');
    if (page === 'apps') renderGrid($('[data-grid]'), 'app');
    if (page === 'soon') renderGrid($('[data-grid]'), 'soon');
    if (page === 'help') renderChecksums();
    if (page === 'app') renderDetail();

    if (page === 'home' || page === 'games' || page === 'apps') paintMeta();
    maybeNudge(page === 'app' ? (new URLSearchParams(location.search).get('id') || '').toLowerCase() : null);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
