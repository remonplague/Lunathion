/* Lunathion - avvio (lunathionprovegdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato
   (chi non ha un account trova la Porta del Cuore chiusa, con il posto di controllo del Comitium). */
(function () {
  /* I dati salvati nel browser prendono il prefisso "lun:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'lun:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'lun-skin');
  /* tema: Notte di primaluce (predefinito, scuro) o Sole di Valbara (chiaro) */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo la Porta chiusa */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important;background:#07060d!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:block;position:fixed;inset:0;z-index:9;overflow:hidden;background:radial-gradient(ellipse 80% 60% at 50% 100%,#2a1f4a 0%,#120e24 45%,#07060d 80%);font-family:Newsreader,Georgia,serif;color:#efe9f6}' +
    '#al-gate canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
    /* la luna */
    '#al-gate .lg-moon{position:absolute;right:12vw;top:9vh;width:84px;height:84px;border-radius:50%;box-shadow:inset -16px 8px 0 0 #f6e7c4;filter:drop-shadow(0 0 22px rgba(255,226,160,.55));transform:rotate(-18deg)}' +
    /* la citta' in controluce */
    '#al-gate .lg-city{position:absolute;left:0;right:0;bottom:0;height:34vh;background:linear-gradient(180deg,transparent,#05040a 70%);-webkit-mask:linear-gradient(#000,#000);opacity:.95}' +
    '#al-gate .lg-city svg{position:absolute;left:0;bottom:0;width:100%;height:100%}' +
    '#al-gate .lg-city path{fill:#0b0916}' +
    '#al-gate .lg-city rect{fill:#ffd88a;opacity:.55}' +
    /* la Porta del Cuore: un arco di quarzo */
    '#al-gate .lg-door{position:absolute;left:50%;top:52%;width:min(460px,90vw);height:min(640px,84vh);transform:translate(-50%,-50%);border-radius:999px 999px 6px 6px;overflow:hidden;background:radial-gradient(ellipse 70% 45% at 50% 22%,rgba(255,92,122,.18),transparent 70%),radial-gradient(ellipse 90% 60% at 50% 100%,rgba(185,166,255,.14),transparent 70%),linear-gradient(180deg,rgba(23,18,40,.92),rgba(9,8,18,.96));box-shadow:inset 0 0 0 1px rgba(201,184,255,.18),inset 0 0 90px rgba(0,0,0,.6),0 40px 120px -30px rgba(0,0,0,.9)}' +
    '#al-gate .lg-arch{position:absolute;left:50%;top:52%;z-index:3;width:min(460px,90vw);height:min(640px,84vh);transform:translate(-50%,-50%);pointer-events:none;overflow:visible}' +
    '#al-gate .lg-arch .a{fill:none;stroke:url(#lg-q);stroke-width:2;stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 0 8px rgba(185,166,255,.8));transition:stroke-dashoffset 2.4s cubic-bezier(.6,.05,.3,1) .3s}' +
    '#al-gate .lg-arch .a2{stroke-width:1;opacity:.5;transition-delay:.7s}' +
    '#al-gate.is-open .lg-arch .a{stroke-dashoffset:0}' +
    '#al-gate .lg-arch .g{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.3);transition:opacity .5s,transform .5s}' +
    '#al-gate.is-open .lg-arch .g{opacity:1;transform:none}' +
    '#al-gate .lg-in{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:84px 36px 40px;text-align:center;opacity:.1;filter:blur(3px);transition:opacity 1.2s 1.2s,filter 1.2s 1.2s}' +
    '#al-gate.is-open .lg-in{opacity:1;filter:none}' +
    '#al-gate .lg-k{margin:0 0 18px;font:600 10px/1.4 Manrope,"Segoe UI",Arial,sans-serif;letter-spacing:.34em;text-transform:uppercase;color:#f2c46d}' +
    '#al-gate .lg-cres{width:66px;height:66px;margin:0 auto 14px;fill:none;stroke:#ffe3a3;stroke-width:1.6;filter:drop-shadow(0 0 10px rgba(255,206,120,.8))}' +
    '#al-gate h1{margin:0;font:400 clamp(40px,9vw,60px)/1 Italiana,Marcellus,Georgia,serif;letter-spacing:.14em;text-transform:uppercase;background:linear-gradient(100deg,#fff6e0 0%,#f2d38f 30%,#d9c6ff 55%,#a8ecff 75%,#fff6e0 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:lg-sheen 9s linear infinite}' +
    '@keyframes lg-sheen{to{background-position:-200% 0}}' +
    '#al-gate h1 em{display:block;margin-top:12px;font:500 11px/1 Manrope,Arial,sans-serif;letter-spacing:.5em;color:#c9b8ff;-webkit-text-fill-color:#c9b8ff}' +
    '#al-gate p.lg-t{margin:22px auto 26px;max-width:330px;font:400 15.5px/1.65 Newsreader,Georgia,serif;color:rgba(239,233,246,.84)}' +
    '#al-gate .lg-act{display:flex;gap:10px;justify-content:center;width:100%}' +
    '#al-gate a.lg-btn{flex:1;max-width:170px;display:inline-block;padding:15px 14px 14px;font:700 10.5px/1 Manrope,Arial,sans-serif;letter-spacing:.24em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(201,184,255,.42);border-radius:999px;color:#efe9f6;background:rgba(10,8,20,.5);transition:box-shadow .25s,border-color .25s}' +
    '#al-gate a.lg-btn.is-main{background:linear-gradient(180deg,#ffe7b0,#f2c46d 55%,#d39d3c);border-color:#f2c46d;color:#1a1306;box-shadow:0 10px 28px -10px rgba(242,196,109,.8)}' +
    '#al-gate a.lg-btn:hover{border-color:#ffe3a3;box-shadow:0 0 0 3px rgba(242,196,109,.18),0 0 26px rgba(185,166,255,.45)}' +
    '#al-gate .lg-scan{position:relative;margin:26px auto 0;width:220px;height:30px;border-top:1px solid rgba(201,184,255,.2);font:600 9px/30px Manrope,Arial,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:rgba(239,233,246,.5)}' +
    '#al-gate .lg-scan::before{content:"";position:absolute;left:0;top:-1px;width:40px;height:1px;background:#ffe3a3;box-shadow:0 0 8px #ffe3a3;animation:lg-scan 2.6s ease-in-out infinite alternate}' +
    '@keyframes lg-scan{to{left:180px}}' +
    '@media (max-width:560px){#al-gate .lg-in{padding:70px 20px 30px}#al-gate .lg-act{flex-direction:column;align-items:center}#al-gate a.lg-btn{width:100%;max-width:240px}#al-gate .lg-moon{right:6vw;top:5vh;width:56px;height:56px}}' +
    '@media (prefers-reduced-motion:reduce){#al-gate *{transition:none!important;animation:none!important}}';
  document.head.appendChild(css);
  /* le sette gemme lungo l'arco */
  var GEMS = [['#A6AEC0', 8, 86], ['#B9C8FF', 6, 50], ['#3FD39B', 22, 16], ['#FF5C7A', 50, 3], ['#F2C46D', 78, 16], ['#B58CFF', 94, 50], ['#FFA04D', 92, 86]];
  var gems = '';
  GEMS.forEach(function (p, i) {
    gems += '<path class="g" style="transition-delay:' + (1.2 + i * 0.12) + 's" fill="' + p[0] + '" d="M' + (p[1] * 4.6) + ' ' + (p[2] * 6.4 - 9) + 'l7 9-7 9-7-9z"/>';
  });
  /* la citta' in basso: palazzi casuali con qualche finestra accesa */
  var city = 'M0 400', wins = '', x = 0, s = 7;
  function r() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
  while (x < 1600) {
    var w = 30 + r() * 60, h = 90 + r() * 220;
    if (x > 600 && x < 1000) h *= .5;
    city += 'V' + (400 - h).toFixed(0) + 'H' + (x + w).toFixed(0);
    for (var i = 0; i < 6; i++) if (r() < .4) wins += '<rect x="' + (x + 5 + r() * (w - 10)).toFixed(0) + '" y="' + (400 - h + 10 + r() * (h - 20)).toFixed(0) + '" width="3" height="4"/>';
    x += w;
  }
  city += 'V400Z';
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<canvas></canvas><span class="lg-moon"></span>' +
    '<div class="lg-city"><svg viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="' + city + '"/>' + wins + '</svg></div>' +
    '<div class="lg-door"><div class="lg-in"><p class="lg-k">Posto di controllo &middot; Porta del Cuore</p>' +
    '<svg class="lg-cres" viewBox="0 0 40 40" aria-hidden="true"><path d="M27 5a15 15 0 1 0 8 25A12 12 0 0 1 27 5z"/><path d="M31 12l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z"/></svg>' +
    '<h1>Lunathion<em>Crescent City &middot; 15026</em></h1>' +
    '<p class="lg-t">Sette Porte di quarzo, un fiume a forma di luna e una Repubblica che non dimentica nessun volto. Per entrare in citt&agrave; serve un documento: accedi con il tuo account ForumFree, oppure registrati.</p>' +
    '<div class="lg-act"><a class="lg-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="lg-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1086345">Registrati</a></div>' +
    '<p class="lg-scan">verifica dell&rsquo;identit&agrave;</p></div></div>' +
    '<svg class="lg-arch" viewBox="0 0 460 640" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lg-q" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3a3"/><stop offset=".4" stop-color="#c9b8ff"/><stop offset=".7" stop-color="#9fe8ff"/><stop offset="1" stop-color="#ffc2e2"/></linearGradient></defs>' +
    '<path class="a" pathLength="1" d="M3 637V230C3 103 105 3 230 3s227 100 227 227v407"/><path class="a a2" pathLength="1" d="M18 637V232C18 114 113 18 230 18s212 96 212 214v405"/>' + gems + '</svg>';
  b.appendChild(g);
  /* primaluce che sale dalla citta' */
  var cv = g.querySelector('canvas'), ctx = cv.getContext('2d'), W = 0, Hh = 0, A = [];
  function size() { W = cv.width = innerWidth; Hh = cv.height = innerHeight; }
  size();
  addEventListener('resize', size);
  for (var j = 0; j < 70; j++) A.push({ x: Math.random(), y: Math.random(), v: .0003 + Math.random() * .0008, s: .5 + Math.random() * 1.6, c: Math.random() });
  function loop() {
    ctx.clearRect(0, 0, W, Hh);
    A.forEach(function (p) {
      p.y -= p.v;
      if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); }
      ctx.beginPath();
      ctx.fillStyle = p.c < .7 ? 'rgba(255,226,160,.45)' : 'rgba(190,170,255,.4)';
      ctx.arc(p.x * W, p.y * Hh, p.s, 0, 6.283);
      ctx.fill();
    });
    if (!RM) requestAnimationFrame(loop);
  }
  loop();
  function open() { g.classList.add('is-open'); }
  if (RM) open(); else setTimeout(open, 700);
})();
