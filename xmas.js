/* Natale 2026: neve nell'hero, cappellini sui due omini del logo, countdown early bird.
   Attivo dall'8 dicembre 2026 fino alla fine dell'early bird (31 dicembre 2026, 23:59 ora italiana).
   Anteprima prima delle date: aggiungi ?xmas=1 all'indirizzo. */
(function () {
  var START = new Date('2026-12-08T00:00:00+00:00').getTime();
  var END = new Date('2026-12-31T23:59:59+01:00').getTime();
  var preview = /[?&]xmas=1\b/.test(location.search);
  var now = Date.now();
  if (!preview && (now < START || now > END)) return;

  var css = document.createElement('style');
  css.textContent =
    '.xmas-snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}' +
    '.photo-hero .wrap{z-index:2}' +
    '.xmas-cd{display:inline-flex;flex-wrap:wrap;align-items:center;gap:10px 14px;background:rgba(24,21,42,.55);border:1px solid rgba(255,253,248,.28);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;border-radius:18px;padding:10px 16px;margin:0 0 22px;text-decoration:none;font-size:.95rem;line-height:1.3}' +
    '.xmas-cd:hover{border-color:rgba(255,253,248,.6)}' +
    '.xmas-cd .xc-label{font-weight:700}' +
    '.xmas-cd .xc-label b{color:var(--saffron,#E9A23B)}' +
    '.xmas-cd .xc-time{display:inline-flex;gap:6px}' +
    '.xmas-cd .xc-u{display:inline-flex;flex-direction:column;align-items:center;min-width:44px;background:rgba(255,253,248,.14);border-radius:10px;padding:5px 6px}' +
    '.xmas-cd .xc-u strong{font-size:1.15rem;font-variant-numeric:tabular-nums;line-height:1.1}' +
    '.xmas-cd .xc-u small{font-size:.66rem;text-transform:uppercase;letter-spacing:.06em;opacity:.8}' +
    '.xmas-cd .xc-go{font-weight:700;color:var(--saffron,#E9A23B);white-space:nowrap}' +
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

  // ---------- neve nell'hero ----------
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('.photo-hero');
  if (hero && !reduce) {
    var c = document.createElement('canvas');
    c.className = 'xmas-snow';
    c.setAttribute('aria-hidden', 'true');
    var bg = hero.querySelector('.bg');
    if (bg && bg.nextSibling) hero.insertBefore(c, bg.nextSibling); else hero.appendChild(c);
    var ctx = c.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), flakes = [], running = false, raf = 0;
    function size() {
      W = hero.clientWidth; H = hero.clientHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(110, Math.max(35, W / 14)));
      while (flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    function make(anywhere) {
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : -10, r: 1 + Math.random() * 2.6, s: 0.35 + Math.random() * 0.9, w: Math.random() * Math.PI * 2, a: 0.45 + Math.random() * 0.5 };
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s; f.w += 0.012; f.x += Math.sin(f.w) * 0.35;
        if (f.y > H + 10) { flakes[i] = make(false); continue; }
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (running) raf = requestAnimationFrame(tick);
    }
    function start() { if (!running) { running = true; raf = requestAnimationFrame(tick); } }
    function stop() { running = false; cancelAnimationFrame(raf); }
    size(); window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { e[0].isIntersecting ? start() : stop(); }).observe(hero);
    } else start();
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  }

  // ---------- countdown fine early bird (home e pagina Marocco) ----------
  var path = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  if (hero && (path === '/' || path === '/index' || path === '/marocco')) {
    var wrap = hero.querySelector('.wrap');
    var a = document.createElement('a');
    a.className = 'xmas-cd';
    a.href = path === '/marocco' ? '#date' : '/marocco#date';
    a.innerHTML = '<span class="xc-label">🎄 Early bird Desert Way: <b>1.250 €</b> invece di 1.400 €, scade tra</span>' +
      '<span class="xc-time"><span class="xc-u"><strong data-u="d">0</strong><small>giorni</small></span><span class="xc-u"><strong data-u="h">00</strong><small>ore</small></span><span class="xc-u"><strong data-u="m">00</strong><small>min</small></span><span class="xc-u"><strong data-u="s">00</strong><small>sec</small></span></span>' +
      '<span class="xc-go">Prenota →</span>';
    if (wrap) wrap.insertBefore(a, wrap.firstChild);
    var el = {}; ['d', 'h', 'm', 's'].forEach(function (k) { el[k] = a.querySelector('[data-u="' + k + '"]'); });
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    function upd() {
      var t = Math.max(0, END - Date.now());
      if (t === 0) { a.remove(); return; }
      var s = Math.floor(t / 1000);
      el.d.textContent = Math.floor(s / 86400);
      el.h.textContent = pad(Math.floor(s % 86400 / 3600));
      el.m.textContent = pad(Math.floor(s % 3600 / 60));
      el.s.textContent = pad(s % 60);
      setTimeout(upd, 1000 - (Date.now() % 1000));
    }
    upd();
  }
})();
