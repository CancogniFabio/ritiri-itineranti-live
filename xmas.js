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
    '.xmas-snow{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:30}' +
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
    '.xmas-dock .xd-hat{position:absolute;left:-10px;top:-19px;width:50px;height:34px;z-index:2;transform:scaleX(-1) rotate(-22deg);filter:drop-shadow(0 2px 3px rgba(0,0,0,.3));pointer-events:none}' +
    '.xmas-dock-on .site-footer{padding-bottom:110px}' +
    '@media (max-width:600px){.xmas-dock{bottom:12px;padding:7px 6px 7px 22px;border-radius:16px}.xmas-dock .xd-long{display:none}.xmas-dock .xd-main{gap:7px;font-size:.8rem}.xmas-dock .xc-u{min-width:30px;padding:3px 4px}.xmas-dock .xc-u strong{font-size:.85rem}.xmas-dock .xc-u small{font-size:.5rem}.xmas-dock .xc-go{padding:8px 10px;font-size:.8rem}.xmas-dock .xd-x{width:24px}.xmas-dock .xd-hat{left:-8px;top:-14px;width:38px;height:26px}}' +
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

  // ---------- neve su tutta la pagina (strato fisso sopra i contenuti, non blocca i clic) ----------
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('.photo-hero');
  if (!reduce) {
    var c = document.createElement('canvas');
    c.className = 'xmas-snow';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var ctx = c.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), flakes = [], running = false, raf = 0, snowCap = 0;
    function size() {
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(110, Math.max(40, W / 13)));
      while (flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    function make(anywhere) {
      var dk = window.__xmasDock, x = Math.random() * W;
      if (dk && !dk.hidden && Math.random() < 0.4) { var r = dk.getBoundingClientRect(); x = r.left + 14 + Math.random() * Math.max(10, r.width - 28); }
      return { x: x, y: anywhere ? Math.random() * H : -10, r: 1.1 + Math.random() * 2.5, s: 0.35 + Math.random() * 0.85, w: Math.random() * Math.PI * 2, a: 0.55 + Math.random() * 0.45 };
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(35,32,59,.45)'; ctx.shadowBlur = 3;
      var d = window.__xmasDock && !window.__xmasDock.hidden ? window.__xmasDock.getBoundingClientRect() : null;
      var stuckN = 0;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        if (f.stuck) {
          // fiocco posato sopra la barra: resta qualche secondo, poi si scioglie
          f.stuck++;
          if (!d || f.stuck > f.life) { flakes[i] = make(false); continue; }
          f.x = d.left + f.dx; f.y = d.top - f.r * 0.5 - f.lift;
          ctx.globalAlpha = f.a * Math.min(1, (f.life - f.stuck) / 60);
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
          stuckN++; continue;
        }
        f.y += f.s; f.w += 0.012; f.x += Math.sin(f.w) * 0.35;
        if (d && stuckN < 90 && f.x > d.left + 14 && f.x < d.right - 14 && f.y + f.r >= d.top - 2 && f.y < d.top + 6) {
          f.stuck = 1; f.dx = f.x - d.left; f.lift = Math.random() * Math.min(5, stuckN / 12); f.life = 600 + Math.random() * 600; f.r = Math.max(f.r, 2.2); continue;
        }
        if (f.y > H + 10) { flakes[i] = make(false); continue; }
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      if (d) {
        // strato di neve che si forma sulla barra mentre i fiocchi si posano
        snowCap += (Math.min(1, stuckN / 40) - snowCap) * 0.02;
        if (snowCap > 0.02) {
          var hh = 2 + snowCap * 3, x0 = d.left + 16, ww = d.width - 32, y0 = d.top - hh + 1;
          ctx.globalAlpha = Math.min(0.95, snowCap + 0.1);
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(x0, y0, ww, hh + 1, hh); else ctx.rect(x0, y0, ww, hh + 1);
          ctx.fill();
        }
      } else snowCap = 0;
      ctx.globalAlpha = 1;
      if (running) raf = requestAnimationFrame(tick);
    }
    function start() { if (!running) { running = true; raf = requestAnimationFrame(tick); } }
    function stop() { running = false; cancelAnimationFrame(raf); }
    size(); window.addEventListener('resize', size);
    start();
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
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
    dock.innerHTML = '<svg class="xd-hat" viewBox="0 -16 46 30" aria-hidden="true"><path d="M11 9 C13 -2 24 -9 36 -11 C33 -6 34 0 35 9 Z" fill="#C8262B"/><circle cx="37" cy="-11" r="4.6" fill="#fff"/><rect x="8" y="6.5" width="30" height="7.5" rx="3.75" fill="#fff"/></svg>' +
      '<a class="xd-main" href="' + href + '"><span class="xc-label"><span class="xd-long">Early bird Desert Way: </span><b>1.250 €</b><span class="xd-long"> invece di 1.400 €</span>, scade tra</span>' + UNITS + '<span class="xc-go">Prenota →</span></a>' +
      '<button type="button" class="xd-x" aria-label="Chiudi">×</button>';
    document.body.appendChild(dock); window.__xmasDock = dock;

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
        anim.onfinish = function () { if (!shown) dock.hidden = true; };
      } else dock.hidden = true;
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
