/* Natale 2026: neve nell'hero, cappellini sui due omini del logo, countdown early bird.
   Attivo dall'8 dicembre 2026 alle 01:00 ora di Lisbona (02:00 in Italia) fino alla fine dell'early bird (31 dicembre 2026, 23:59 ora italiana).
   Anteprima prima delle date: aggiungi ?xmas=1 all'indirizzo. */
(function () {
  var START = new Date('2026-12-08T01:00:00+00:00').getTime();
  var END = new Date('2026-12-31T23:59:59+01:00').getTime();
  var preview = /[?&]xmas=1\b/.test(location.search);
  var now = Date.now();
  if (!preview && (now < START || now > END)) return;

  var css = document.createElement('style');
  css.textContent =
    '.xmas-snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}' +
    '.photo-hero .wrap{z-index:2}' +
    '.xd-snowbox{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:0}' +
    '.xd-snowbox canvas{position:absolute;inset:0;width:100%;height:100%}' +
    '.xmas-dock .xd-main,.xmas-dock .xd-x{position:relative;z-index:1}' +
    '.xmas-cd{display:inline-flex;flex-wrap:wrap;align-items:center;gap:10px 14px;background:rgba(24,21,42,.55);border:1px solid rgba(255,253,248,.28);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;border-radius:18px;padding:10px 16px;margin:0 0 22px;text-decoration:none;font-size:.95rem;line-height:1.3}' +
    '.xmas-cd:hover{border-color:rgba(255,253,248,.6)}' +
    '.xmas-cd .xc-label{font-weight:700}' +
    '.xmas-cd .xc-label b{color:var(--saffron,#E9A23B)}' +
    '.xmas-cd .xc-time{display:inline-flex;gap:6px}' +
    '.xmas-cd .xc-u{display:inline-flex;flex-direction:column;align-items:center;min-width:44px;background:rgba(255,253,248,.14);border-radius:10px;padding:5px 6px}' +
    '.xmas-cd .xc-u strong{font-size:1.15rem;font-variant-numeric:tabular-nums;line-height:1.1}' +
    '.xmas-cd .xc-u small{font-size:.66rem;text-transform:uppercase;letter-spacing:.06em;opacity:.8}' +
    '.xmas-cd .xc-go{font-weight:700;color:var(--saffron,#E9A23B);white-space:nowrap}' +
    '.xmas-dock{position:fixed;left:0;right:0;bottom:18px;margin:0 auto;width:max-content;max-width:calc(100% - 24px);z-index:61;display:flex;align-items:center;gap:4px;background:var(--ink,#23203B);color:#fff;border-radius:20px;padding:8px 8px 8px 16px;box-shadow:0 14px 36px rgba(24,21,42,.4);transform-origin:center;transition:bottom .3s}' +
    '.xmas-dock[hidden]{display:none}' +
    '.xmas-dock .xd-main{display:flex;align-items:center;gap:12px;color:inherit;text-decoration:none;font-size:.92rem;line-height:1.25}' +
    '.xmas-dock .xc-label{font-weight:700}.xmas-dock .xc-label b{color:var(--saffron,#E9A23B)}' +
    '.xmas-dock .xc-time{display:inline-flex;gap:5px}' +
    '.xmas-dock .xc-u{display:inline-flex;flex-direction:column;align-items:center;min-width:38px;background:rgba(255,253,248,.14);border-radius:9px;padding:4px 5px}' +
    '.xmas-dock .xc-u strong{font-size:1rem;font-variant-numeric:tabular-nums;line-height:1.1}.xmas-dock .xc-u small{font-size:.6rem;text-transform:uppercase;letter-spacing:.05em;opacity:.8}' +
    '.xmas-dock .xc-go{background:var(--terra,#B6492B);color:#fff;font-weight:700;padding:9px 14px;border-radius:999px;white-space:nowrap}' +
    '.xmas-dock .xd-x{background:none;border:0;color:#fff;opacity:.7;font-size:1.3rem;width:30px;height:30px;border-radius:50%;cursor:pointer;line-height:1}.xmas-dock .xd-x:hover{opacity:1;background:rgba(255,255,255,.12)}' +
    '.xmas-dock .xd-hat{position:absolute;left:-22px;top:-17px;width:50px;height:34px;z-index:2;transform:rotate(-40deg) scaleX(-1);filter:drop-shadow(0 2px 3px rgba(0,0,0,.3));pointer-events:none}' +
    '.xmas-dock-on .site-footer{padding-bottom:110px}' +
    '@media (max-width:600px){.xmas-dock{bottom:12px;padding:7px 6px 7px 22px;border-radius:16px}.xmas-dock .xd-long{display:none}.xmas-dock .xd-main{gap:7px;font-size:.8rem}.xmas-dock .xc-u{min-width:30px;padding:3px 4px}.xmas-dock .xc-u strong{font-size:.85rem}.xmas-dock .xc-u small{font-size:.5rem}.xmas-dock .xc-go{padding:8px 10px;font-size:.8rem}.xmas-dock .xd-x{width:24px}.xmas-dock .xd-hat{left:-16px;top:-13px;width:38px;height:26px}}' +
    '@media (max-width:600px){.xmas-cd{font-size:.86rem;padding:9px 12px}.xmas-cd .xc-u{min-width:38px}.xmas-cd .xc-u strong{font-size:1rem}}';
  document.head.appendChild(css);

  // ---------- cappellini di Natale sui due omini del logo ----------
  var NS = 'http://www.w3.org/2000/svg';
  function hat() {
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'xmas-hat');
    g.innerHTML =
      '<path d="M11 9 C13 -2 24 -9 36 -11 C33 -6 34 0 35 9 Z" fill="#C8262B"/>' +
      '<circle cx="37" cy="-11" r="4.6" fill="#FFFFFF" stroke="rgba(0,0,0,.12)" stroke-width="1"/>' +
      '<rect x="8" y="6.5" width="30" height="7.5" rx="3.75" fill="#FFFFFF" stroke="rgba(0,0,0,.12)" stroke-width="1"/>';
    return g;
  }
  document.querySelectorAll('.logo .fig').forEach(function (svg) {
    var g = svg.querySelector('g') || svg;
    if (!g.querySelector('.xmas-hat')) g.appendChild(hat());
    svg.style.overflow = 'visible';
  });

  // ---------- neve: nell'hero in alto e dentro la barra early bird in basso ----------
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('.photo-hero');
  // Crea una nevicata dentro un contenitore (canvas che lo riempie). opts.count(w) = quanti fiocchi.
  function snowIn(box, cls, opts) {
    var c = document.createElement('canvas');
    c.className = cls;
    c.setAttribute('aria-hidden', 'true');
    if (opts.before) box.insertBefore(c, opts.before); else box.appendChild(c);
    var ctx = c.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), flakes = [], running = false, raf = 0;
    function make(anywhere) {
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : -6, r: opts.rMin + Math.random() * opts.rVar, s: opts.sMin + Math.random() * opts.sVar, w: Math.random() * Math.PI * 2, a: 0.45 + Math.random() * 0.5 };
    }
    function size() {
      W = box.clientWidth; H = box.clientHeight;
      if (!W || !H) return;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = opts.count(W);
      flakes = []; while (flakes.length < n) flakes.push(make(true));
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#fff';
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s; f.w += 0.012; f.x += Math.sin(f.w) * 0.3;
        if (f.y > H + 6) { flakes[i] = make(false); continue; }
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (running) raf = requestAnimationFrame(tick);
    }
    var api = {
      start: function () { if (!running) { size(); running = true; raf = requestAnimationFrame(tick); } },
      stop: function () { running = false; cancelAnimationFrame(raf); }
    };
    window.addEventListener('resize', function () { if (running) size(); });
    document.addEventListener('visibilitychange', function () { document.hidden ? api.stop() : (opts.active() && api.start()); });
    return api;
  }
  if (hero && !reduce) {
    var bg = hero.querySelector('.bg');
    var heroSnow = snowIn(hero, 'xmas-snow', { before: bg ? bg.nextSibling : null, rMin: 1, rVar: 2.6, sMin: 0.35, sVar: 0.9, count: function (w) { return Math.round(Math.min(110, Math.max(35, w / 14))); }, active: function () { return heroVisible; } });
    var heroVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; heroVisible ? heroSnow.start() : heroSnow.stop(); }).observe(hero);
    } else heroSnow.start();
  }

  // ---------- countdown fine early bird (home e pagina Marocco) ----------
  // Nell'hero c'è il box grande; quando lo superi scorrendo, "vola" in basso e resta attaccato al fondo.
  var path = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  if (hero && (path === '/' || path === '/index' || path === '/marocco')) {
    var bfBar = document.getElementById('bf-float'); if (bfBar) bfBar.remove();
    var href = path === '/marocco' ? '#date' : '/marocco#date';
    var UNITS = '<span class="xc-time"><span class="xc-u"><strong data-u="d">0</strong><small>giorni</small></span><span class="xc-u"><strong data-u="h">00</strong><small>ore</small></span><span class="xc-u"><strong data-u="m">00</strong><small>min</small></span><span class="xc-u"><strong data-u="s">00</strong><small>sec</small></span></span>';
    var wrap = hero.querySelector('.wrap');
    var a = document.createElement('a');
    a.className = 'xmas-cd';
    a.href = href;
    a.innerHTML = '<span class="xc-label">🎄 Early bird Desert Way: <b>1.250 €</b> invece di 1.400 €, scade tra</span>' + UNITS + '<span class="xc-go">Prenota →</span>';
    if (wrap) wrap.insertBefore(a, wrap.firstChild);

    var dock = document.createElement('div');
    dock.className = 'xmas-dock';
    dock.hidden = true;
    dock.innerHTML = '<span class="xd-snowbox"></span><svg class="xd-hat" viewBox="0 -16 46 30" aria-hidden="true"><path d="M11 9 C13 -2 24 -9 36 -11 C33 -6 34 0 35 9 Z" fill="#C8262B"/><circle cx="37" cy="-11" r="4.6" fill="#fff"/><rect x="8" y="6.5" width="30" height="7.5" rx="3.75" fill="#fff"/></svg>' +
      '<a class="xd-main" href="' + href + '"><span class="xc-label"><span class="xd-long">Early bird Desert Way: </span><b>1.250 €</b><span class="xd-long"> invece di 1.400 €</span>, scade tra</span>' + UNITS + '<span class="xc-go">Prenota →</span></a>' +
      '<button type="button" class="xd-x" aria-label="Chiudi">×</button>';
    document.body.appendChild(dock);
    var dockSnow = reduce ? null : snowIn(dock.querySelector('.xd-snowbox'), 'xd-snow', { rMin: 0.8, rVar: 1.6, sMin: 0.2, sVar: 0.35, count: function (w) { return Math.round(Math.max(14, w / 22)); }, active: function () { return shown; } });

    var closed = false; try { closed = sessionStorage.getItem('xmasDock') === 'x'; } catch (e) {}
    var shown = false, anim = null;
    var ease = 'cubic-bezier(.2,.8,.2,1)';
    function placeAboveTripBar() {
      var tb = document.getElementById('trip-bar');
      dock.style.bottom = (tb && !tb.hidden) ? (tb.offsetHeight + 28) + 'px' : '';
    }
    function showDock() {
      if (shown || closed) return; shown = true;
      dock.hidden = false; placeAboveTripBar();
      document.documentElement.classList.add('xmas-dock-on');
      if (dockSnow) dockSnow.start();
      var f = a.getBoundingClientRect(), l = dock.getBoundingClientRect();
      if (anim) anim.cancel();
      if (dock.animate && !reduce) {
        var dx = (f.left + f.width / 2) - (l.left + l.width / 2), dy = (f.top + f.height / 2) - (l.top + l.height / 2), sc = f.width / l.width;
        anim = dock.animate([
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sc + ')', opacity: 0.4 },
          { transform: 'translate(0,0) scale(1.06)', opacity: 1, offset: 0.8 },
          { transform: 'translate(0,0) scale(1)', opacity: 1 }
        ], { duration: 1200, easing: ease });
      }
    }
    function hideDock() {
      if (!shown) return; shown = false;
      document.documentElement.classList.remove('xmas-dock-on');
      if (anim) anim.cancel();
      if (dock.animate && !reduce) {
        anim = dock.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(160%)', opacity: 0 }], { duration: 350, easing: 'ease-in' });
        anim.onfinish = function () { if (!shown) { dock.hidden = true; if (dockSnow) dockSnow.stop(); } };
      } else { dock.hidden = true; if (dockSnow) dockSnow.stop(); }
    }
    function check() {
      var r = a.getBoundingClientRect();
      if (r.bottom < 70) showDock(); else hideDock();
      if (shown) placeAboveTripBar();
    }
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    check();
    dock.querySelector('.xd-x').addEventListener('click', function () {
      closed = true; try { sessionStorage.setItem('xmasDock', 'x'); } catch (e) {}
      hideDock();
    });

    var els = document.querySelectorAll('[data-u]');
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    function upd() {
      var t = Math.max(0, END - Date.now());
      if (t === 0) { a.remove(); dock.remove(); document.documentElement.classList.remove('xmas-dock-on'); return; }
      var s = Math.floor(t / 1000), v = { d: Math.floor(s / 86400), h: pad(Math.floor(s % 86400 / 3600)), m: pad(Math.floor(s % 3600 / 60)), s: pad(s % 60) };
      for (var i = 0; i < els.length; i++) els[i].textContent = v[els[i].getAttribute('data-u')];
      setTimeout(upd, 1000 - (Date.now() % 1000));
    }
    upd();
  }
})();
