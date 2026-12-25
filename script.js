'use strict';

if('IntersectionObserver' in window){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } });
  },{threshold:.1});
  document.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
} else {
  document.querySelectorAll('.rv').forEach(function(el){ el.classList.add('on'); });
}

(function(){
  var items = document.querySelectorAll('.rail-item');
  if (!items.length) return;
  items.forEach(function(btn){
    btn.addEventListener('click', function(){
      var el = document.getElementById(btn.dataset.target);
      if (el) el.scrollIntoView({behavior:'smooth'});
    });
  });
  if ('IntersectionObserver' in window){
    var map = {};
    items.forEach(function(btn){ map[btn.dataset.target] = btn; });
    var io2 = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        var btn = map[e.target.id];
        if (btn) btn.classList.toggle('active', e.isIntersecting);
      });
    }, {rootMargin:'-40% 0px -40% 0px'});
    Object.keys(map).forEach(function(id){
      var el = document.getElementById(id);
      if (el) io2.observe(el);
    });
  }
})();

// ===== DAFTAR ASET: ganti jalur di sini kalau nama atau foldernya berbeda =====
var WAHYU_PHOTO = 'assets/img/cutout.webp';
var WAHYU_PHOTO_LO = 'assets/img/cutout-1000.webp';
var WAHYU_LOGOS = {
  capcut: 'assets/icon/capcut.svg',
  canva: 'assets/icon/canva.svg',
  ibispaint: 'assets/icon/ibispaint.svg',
  chatgpt: 'assets/icon/chatgpt.webp',
  gw: 'assets/icon/google-workspace.svg',
  notion: 'assets/icon/notion.webp',
  github: 'assets/icon/github.webp',
  claude: 'assets/icon/claude.svg',
  tiktok: 'assets/icon/tiktok-studio.svg',
  m365: 'assets/icon/microsoft-365.svg',
  smp: 'assets/icon/smp.webp',
  smk: 'assets/icon/smk.webp',
  dkv: 'assets/icon/dkv.webp'
};

// pilih ukuran foto sesuai kebutuhan layar, lalu mulai mengunduh semua aset sekarang (saat halo berjalan) supaya sudah siap sebelum "duar"
(function(){
  var port = innerHeight >= innerWidth, pw = port ? Math.min(innerWidth * 1.22, innerHeight * .76) : Math.min(innerHeight * .94, innerWidth * .64);
  window.__photoUse = pw * (window.devicePixelRatio || 1) <= 1000 ? WAHYU_PHOTO_LO : WAHYU_PHOTO;
  [window.WAHYU_STAGE_PHOTO || window.__photoUse].concat(Object.keys(WAHYU_LOGOS).map(function(k){ return WAHYU_LOGOS[k]; })).forEach(function(u){ var im = new Image(); im.decoding = 'async'; im.src = u; });
})();

// ===== Persiapan ringan saat halo berjalan: (1) hangatkan font tiap bahasa agar kata tidak tersendat saat pertama tampil, (2) ukur kelancaran perangkat =====
(function(){
  var el = document.getElementById('p0Welcome'), p0 = document.getElementById('p0');
  if (el && p0) {
    var cs = getComputedStyle(el), h = document.createElement('div');
    h.setAttribute('aria-hidden', 'true');
    h.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;font:' + cs.font;
    h.innerHTML = ['Hello','你好','Hola','नमस्ते','مرحبا','Bonjour','こんにちは','안녕하세요','Привет','Olá','Halo'].map(function(x){ return '<span>' + x + '</span>'; }).join(' ');
    p0.appendChild(h); setTimeout(function(){ if (h.parentNode) h.parentNode.removeChild(h); }, 3000);
  }
  var sd = [], sl = 0, s0 = 0;
  requestAnimationFrame(function sm(t){ if (sl) sd.push(t - sl); sl = t; if (!s0) s0 = t;
    if (t - s0 < 1400) requestAnimationFrame(sm);
    else { sd.shift(); window.__perfAvg = sd.reduce(function(a, b){ return a + b; }, 0) / (sd.length || 1); } });
})();

// ===== PANGGUNG INTRO v3: foto png transparan + animasi dari kode. Gaya berawalan st-/--s-; animasi baru jalan saat "duar" =====
(function(){
  var __go = function(){
  var stage = document.getElementById('stage'), p0 = document.getElementById('p0');
  if (!stage || !p0) return;
  // Foto cutout transparan (siluetnya juga dipakai sebagai mask nama). Kalau di-hosting boleh diganti: window.WAHYU_STAGE_PHOTO = 'foto-cutout.webp'
  var src = window.WAHYU_STAGE_PHOTO || window.__photoUse || WAHYU_PHOTO;
  var phEl = stage.querySelector('.st-photo'), lnEl = stage.querySelector('.st-line'), imgCss = 'url("' + src + '")';
  phEl.style.backgroundImage = imgCss; lnEl.style.webkitMaskImage = imgCss; lnEl.style.maskImage = imgCss;
  function fit(){   // mask nama hanya seluas jalur teks (bukan satu layar penuh), jadi blend jauh lebih murah
    stage.style.setProperty('--s-mx', (phEl.offsetLeft - lnEl.offsetLeft) + 'px'); stage.style.setProperty('--s-my', (phEl.offsetTop - lnEl.offsetTop) + 'px');
    stage.style.setProperty('--s-mw', phEl.offsetWidth + 'px'); stage.style.setProperty('--s-mh', phEl.offsetHeight + 'px');
  }
  fit(); window.addEventListener('resize', fit); window.addEventListener('orientationchange', fit);
  var warm = new Image(); warm.src = src; if (warm.decode) warm.decode().catch(function(){});
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NAME = 'I Gede Wahyu Ananta';
  var L = WAHYU_LOGOS;   // jalur logo: lihat DAFTAR ASET di atas. Ganti satu logo cukup menimpa berkasnya di assets/icon/
  var IC = {
    musik:'<svg viewBox="0 0 100 100"><defs><linearGradient id="stg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8cc0"/><stop offset=".5" stop-color="#e8336f"/><stop offset="1" stop-color="#8f1248"/></linearGradient><linearGradient id="stg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ffd3e6"/></linearGradient></defs><rect width="100" height="100" fill="url(#stg1)"/><circle cx="84" cy="14" r="38" fill="#fff" opacity=".1"/><g fill="url(#stg2)"><path d="M38 27 74 19v13L38 40z"/><rect x="38" y="34" width="6.5" height="34"/><rect x="67.5" y="26" width="6.5" height="34"/><ellipse cx="32" cy="69" rx="11.5" ry="8.5" transform="rotate(-22 32 69)"/><ellipse cx="61.5" cy="61" rx="11.5" ry="8.5" transform="rotate(-22 61.5 61)"/></g></svg>',
    game:'<svg viewBox="0 0 100 100"><defs><linearGradient id="stg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a7bff"/><stop offset=".55" stop-color="#5a3fd6"/><stop offset="1" stop-color="#2b1a86"/></linearGradient><linearGradient id="stg4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9d2ff"/></linearGradient></defs><rect width="100" height="100" fill="url(#stg3)"/><circle cx="16" cy="90" r="40" fill="#fff" opacity=".08"/><path d="M26 32H74C82 32 87.5 37 89.5 45L94 63C95.5 69 91 75 85 75C81.5 75 78.5 73.2 76.8 70.2L71.5 61H28.5L23.2 70.2C21.5 73.2 18.5 75 15 75C9 75 4.5 69 6 63L10.5 45C12.5 37 18 32 26 32Z" fill="url(#stg4)"/><path d="M25 41h6v5.5h5.5v6H31v5.5h-6v-5.5h-5.5v-6H25z" fill="#4a2fb0"/><circle cx="71" cy="43.5" r="3.6" fill="#ff5d7a"/><circle cx="77.5" cy="50" r="3.6" fill="#ffc233"/><circle cx="71" cy="56.5" r="3.6" fill="#3ddc97"/><circle cx="64.5" cy="50" r="3.6" fill="#4aa3ff"/><circle cx="46" cy="55" r="3" fill="#8f86d9"/><circle cx="54" cy="55" r="3" fill="#8f86d9"/></svg>',
    kamera:'<svg viewBox="0 0 100 100"><defs><linearGradient id="stg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34e0cf"/><stop offset=".55" stop-color="#0e8fa0"/><stop offset="1" stop-color="#0b4a63"/></linearGradient><linearGradient id="stg6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfd8e3"/></linearGradient><radialGradient id="stg7" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#6fb3ff"/><stop offset=".45" stop-color="#1c3f8f"/><stop offset="1" stop-color="#070d1f"/></radialGradient></defs><rect width="100" height="100" fill="url(#stg5)"/><path d="M36 27h28l4 7H32z" fill="url(#stg6)"/><rect x="12" y="32" width="76" height="52" rx="10" fill="url(#stg6)"/><rect x="12" y="43" width="76" height="5" fill="#1f2937" opacity=".1"/><circle cx="50" cy="59" r="21" fill="#1f2937"/><circle cx="50" cy="59" r="21" fill="none" stroke="#e5eaf1" stroke-width="3"/><circle cx="50" cy="59" r="14.5" fill="url(#stg7)"/><circle cx="43.5" cy="52.5" r="3.8" fill="#fff" opacity=".85"/><circle cx="56" cy="65" r="1.8" fill="#fff" opacity=".5"/><rect x="72" y="37.5" width="9" height="5.5" rx="1.8" fill="#ffc233"/><circle cx="21" cy="40" r="2.2" fill="#ff5d7a"/></svg>'};
  // [kunci logo, x%, y%, ukuran, rotasi, (warna, egg) untuk ikon buatan]. Pojok: A kiri atas, B kanan atas, C kiri bawah, D kanan bawah
  var Q = [
    {p:'st-l st-top', g:[['capcut',28,19,1,-10],['canva',70,23,1,9],['ibispaint',28,43,1,12],['chatgpt',70,46,1,-8],['gw',50,70,1.1,-5]]},
    {p:'st-r st-top', g:[['notion',68,19,1,9],['github',30,23,1,-11],['claude',68,43,1,12],['tiktok',30,46,1,-9],['m365',50,70,1.1,5]]},
    {p:'st-l st-bot', g:[['smp',30,30,1,-8],['smk',72,45,1,7],['dkv',38,80,1,12]]},   // nanti: smp, smk, itb
    {p:'st-r st-bot', g:[['musik',66,28,1,7,'#e8478b','musik'],['game',28,42,1,-11,'#6d4cd6','game'],['kamera',60,80,1,9,'#0e8fa0','kamera']]}
  ];
  var g3 = ('<span>' + NAME + '</span>').repeat(3);
  stage.querySelectorAll('.st-track').forEach(function(t){ t.innerHTML = g3 + g3; });
  document.getElementById('stQs').innerHTML = Q.map(function(q, i){
    return '<div class="st-q ' + q.p + '" style="--s-i:' + i + ';--s-k:' + (6 + i * 2) + '">' + q.g.map(function(c, j){
      var w = c[0] === 'gw' || c[0] === 'm365', col = c[5], e = c[6];
      return '<div class="st-t' + (w ? ' st-w' : '') + '"' + (e ? ' data-e="' + e + '" role="button" tabindex="0" aria-label="' + e + '"' : '') +
        ' style="--s-j:' + (i * 3 + j) + ';--s-dx:' + c[1] + ';--s-dy:' + c[2] + ';--s-s:' + c[3] + ';--s-r:' + c[4] + (col ? ';--s-c:' + col : '') + '">' +
        '<span class="st-m"><b' + (col ? ' class="st-c"' : '') + '>' + (L[c[0]] ? '<img src="' + L[c[0]] + '" alt="' + c[0] + '" draggable="false">' : IC[c[0]]) + '</b></span></div>';
    }).join('') + '</div>';
  }).join('');

  var spk = document.createElement('div'); spk.className = 'st-spk'; spk.setAttribute('aria-hidden', 'true'); var sh = '';
  for (var n = 0; n < 8; n++) { var sz = 6 + Math.random() * 10; sh += '<i class="st-sp" style="left:' + (Math.random() * 96 + 2).toFixed(1) + '%;top:' + (Math.random() * 96 + 2).toFixed(1) + '%;width:' + sz.toFixed(1) + 'px;height:' + sz.toFixed(1) + 'px;animation-delay:' + (-Math.random() * 5).toFixed(2) + 's"></i>'; }
  spk.innerHTML = sh; stage.insertBefore(spk, document.getElementById('stQs'));
  // decode logo satu per satu (bukan serentak) supaya tidak menyentak
  var imgs = [].slice.call(stage.querySelectorAll('.st-t img'));
  (function nxt(i){ if (i >= imgs.length || !imgs[i].decode) return; imgs[i].decode().catch(function(){}).then(function(){ setTimeout(function(){ nxt(i + 1); }, 40); }); })(0);
  // sorotan acak: 3 dari 5 logo per sisi atas, bergilir adil; hanya jalan setelah "duar" dan saat panggung terlihat
  var running = function(){ return p0.classList.contains('done') && !stage.classList.contains('off'); };
  function spot(idx, delay){
    var ms = [].slice.call(stage.querySelectorAll('.st-q')[idx].querySelectorAll('.st-m')), cnt = ms.map(function(){ return 0; }), prev = '';
    function tick(){
      var o;
      for (var n = 0; n < 4; n++){
        o = ms.map(function(_, k){ return [cnt[k] + Math.random() * 1.6, k]; }).sort(function(a, b){ return a[0] - b[0]; }).slice(0, 3).map(function(x){ return x[1]; });
        if (o.slice().sort().join() !== prev) break;
      }
      prev = o.slice().sort().join(); o.forEach(function(k){ cnt[k]++; });
      ms.forEach(function(m, k){ m.classList.remove('st-in'); m.classList.toggle('st-hi', o.indexOf(k) > -1); });
    }
    setTimeout(function(){ tick(); setInterval(function(){ if (running()) tick(); }, 3400); }, delay);
  }
  stage.querySelectorAll('.st-top .st-m').forEach(function(m){ m.classList.add(reduced ? 'st-hi' : 'st-in'); });   // masuk dalam keadaan terang; sorotan bergilir mulai setelah semuanya muncul
  if (!reduced) { var w8 = setInterval(function(){ if (p0.classList.contains('go')) { clearInterval(w8); spot(0, 5400); spot(1, 7000); } }, 250); }

  // easter egg di pojok kanan bawah (ISI DATA ASLIMU di GAMES dan GALLERY)
  var GAMES = [['Genshin Impact','UID 800000000'],['Mobile Legends','ID 12345678 (1234)'],['Minecraft','Username']];
  var GALLERY = [['Karya 01',''],['Karya 02',''],['Karya 03',''],['Karya 04','']];   // ['Judul','url gambar']
  var pop = document.createElement('div'); pop.id = 'stPop'; pop.hidden = true; stage.appendChild(pop);
  var fl = document.createElement('div'); fl.id = 'stFl'; stage.appendChild(fl);
  var FOUND = {}, nFound = 0, ac, mt = 0, open = '';
  function AC(){ ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); return ac; }
  function stopM(){ clearInterval(mt); mt = 0; }
  function closePop(){ pop.hidden = true; stopM(); open = ''; }
  function show(k, title, html){ open = k; pop.hidden = false; pop.innerHTML = '<button class="st-x" aria-label="Tutup">✕</button><h3>' + title + '</h3>' + html; pop.querySelector('.st-x').onclick = closePop; }
  function music(){
    var a = AC(), N = [261.6,329.6,392,523.3,392,329.6,293.7,349.2,440,587.3,440,349.2], i = 0;
    mt = setInterval(function(){
      var o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
      o.type = 'triangle'; o.frequency.value = N[i++ % N.length];
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + .5);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + .55);
    }, 360);
  }
  function shutter(){
    var a = AC(), n = a.sampleRate * .08, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var s = a.createBufferSource(), g = a.createGain(); g.gain.value = .25; s.buffer = b; s.connect(g); g.connect(a.destination); s.start();
    fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
  }
  function egg(k){
    if (open === k) { closePop(); return; }
    stopM(); if (!FOUND[k]) { FOUND[k] = 1; nFound++; }
    if (k === 'musik') { show(k, 'Now playing', '<div class="st-eq"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><p><span>Judul lagu</span><span>♪ ganti dengan lagumu</span></p>'); music(); }
    else if (k === 'game') show(k, 'ID Game', GAMES.map(function(x){ return '<p><span>' + x[0] + '</span><span>' + x[1] + '</span></p>'; }).join(''));
    else { shutter(); show(k, 'Galeri', '<div class="st-gal">' + GALLERY.map(function(g, i){ return '<div style="--s-a:hsl(' + (200 + i * 65) + ' 70% 58%);--s-b:hsl(' + (240 + i * 65) + ' 70% 38%)">' + (g[1] ? '<img src="' + g[1] + '" alt="' + g[0] + '">' : '') + '<span>' + g[0] + '</span></div>'; }).join('') + '</div>'); }
  }
  var qs = document.getElementById('stQs');
  qs.addEventListener('click', function(e){ var t = e.target.closest('[data-e]'); if (t) egg(t.dataset.e); });
  qs.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { var t = e.target.closest('[data-e]'); if (t) { e.preventDefault(); egg(t.dataset.e); } } });

  // tingkat performa: 0 penuh, 1 menengah (tanpa blend/bintang/bayangan), 2 ringan (tanpa gerak 3D). Hanya bisa naik, tidak turun.
  var tier = 0;
  var frozen = false;   // dikunci saat panggung mulai bergerak, supaya tampilan tidak berganti gaya di tengah animasi
  function setTier(n){ if (frozen || n <= tier) return; tier = n; stage.classList.toggle('lite', n >= 1); stage.classList.toggle('low', n >= 2); }
  if ((navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2) setTier(2);
  else if ((navigator.deviceMemory || 8) <= 4) setTier(1);
  if (/Windows NT 6\.[01]/.test(navigator.userAgent)) setTier(2);   // Windows 7/Vista: browser tua, langsung mode ringan
  if (window.__perfAvg) { if (window.__perfAvg > 45) setTier(2); else if (window.__perfAvg > 26) setTier(1); }   // hasil ukur saat halo
  // parallax mouse (hanya perangkat dengan pointer halus)
  if (window.matchMedia && matchMedia('(pointer:fine)').matches) {
    var raf = 0, qsEl = [].slice.call(stage.querySelectorAll('.st-q')), mx = 0, my = 0;
    window.addEventListener('pointermove', function(e){
      if (tier >= 1 || stage.classList.contains('off')) return;   // hanya tingkat penuh
      mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
      if (!raf) raf = requestAnimationFrame(function(){ raf = 0; qsEl.forEach(function(q, i){ var k = 6 + i * 2; q.style.translate = (mx * k).toFixed(1) + 'px ' + (my * k).toFixed(1) + 'px'; }); });
    }, { passive: true });
  }
  // isi panggung mulai bergerak 0,85 dtk setelah "duar" (tirai sudah terbuka). Kalau 70 frame pertama rata-rata lambat, otomatis pakai mode ringan.
  function startGlint(){
    if (tier < 1 || reduced) return;   // tingkat penuh sudah punya semua efek kilaunya sendiri
    var every = tier >= 2 ? 1700 : 1000, last = null;
    setInterval(function(){
      if (!running()) return;
      var c = [].slice.call(stage.querySelectorAll('.st-q.st-bot .st-m, .st-q.st-top .st-m.st-hi'));
      if (!c.length) return;
      var m, g = 0; do { m = c[Math.floor(Math.random() * c.length)]; } while (m === last && c.length > 1 && ++g < 5);
      last = m; m.classList.add('st-glint'); setTimeout(function(){ m.classList.remove('st-glint'); }, 1300);
    }, every);
  }
  function startGo(){
    p0.classList.add('go');
    // masuk bertahap: (1) Google + Microsoft + 1 logo acak di tiap sisi atas, (2) jeda napas, (3) pojok bawah C dan D berpasangan, (4) 6 logo atas sisanya perlahan
    var tl = [].slice.call(stage.querySelectorAll('.st-q')).map(function(q){ return [].slice.call(q.querySelectorAll('.st-t')); }), k;
    var pick = function(a){ return a[Math.floor(Math.random() * a.length)]; };
    var ta = tl[0].slice(0, 4), tb = tl[1].slice(0, 4), ra = pick(ta), rb = pick(tb), rest = [];
    for (k = 0; k < 4; k++) { if (ta[k] !== ra) rest.push(ta[k]); if (tb[k] !== rb) rest.push(tb[k]); }
    var steps = [[tl[0][4], 0], [tl[1][4], 130], [ra, 330], [rb, 460]], t = 1160;
    for (k = 0; k < 3; k++) { steps.push([tl[2][k], t], [tl[3][k], t]); t += 200; }
    t += 500;
    rest.forEach(function(el, i){ steps.push([el, t + i * 240]); });
    steps.forEach(function(st){ setTimeout(function(){ st[0].classList.add('st-on'); }, reduced ? 0 : st[1]); });
    frozen = true;
    // kunci gaya garis nama: begitu panggung mulai bergerak, mode campur (difference) atau polos ditetapkan lewat gaya inline dan tidak bisa berganti lagi
    // oleh apa pun setelahnya (kelas lite/low, perubahan bagian lain, dsb). Warna polos tetap ikut tema lewat var(--s-ink).
    (function(){ var lt = stage.classList.contains('lite'); lnEl.style.setProperty('mix-blend-mode', lt ? 'normal' : 'difference'); lnEl.style.setProperty('-webkit-text-stroke-width', '1.4px'); lnEl.style.setProperty('-webkit-text-stroke-color', lt ? 'var(--s-ink)' : '#fff'); })();
    setTimeout(startGlint, reduced ? 0 : 4200);   // setelah semua logo masuk
  }
  // nama baru mulai berjalan setelah font Anton benar-benar siap (kalau tidak, huruf berganti rupa mendadak di tengah jalan); panjang jalur disesuaikan lebar layar
  var fontsReady = new Promise(function(res){ var d = false, ok = function(){ if (!d) { d = true; res(); } }; setTimeout(ok, 2800); if (document.fonts && document.fonts.load) document.fonts.load('400 1em Anton').then(ok, ok); else ok(); });
  function buildTracks(){
    // NAMA TANPA HABIS: jalur selalu lebih panjang dari layar (+1 salinan cadangan), dan dibangun ulang saat ukuran layar/zoom berubah.
    // Kecepatan gulir dijaga sama seperti semula lewat durasi animasi yang menyesuaikan jumlah salinan.
    var sp = stage.querySelector('.st-track span'), w = sp ? sp.getBoundingClientRect().width : 0,
        need = w ? Math.max(1, Math.ceil(innerWidth / w)) : 2, reps = need + 1, g = ('<span>' + NAME + '</span>').repeat(reps);
    stage.querySelectorAll('.st-track').forEach(function(t){ t.innerHTML = g + g; t.style.animationDuration = (50 * reps / need) + 's'; });
  }
  var rbt = 0;
  function rebuildTracks(){ clearTimeout(rbt); rbt = setTimeout(function(){ if (p0.classList.contains('done')) buildTracks(); }, 250); }
  window.addEventListener('resize', rebuildTracks); window.addEventListener('orientationchange', rebuildTracks);
  var gwait = setInterval(function(){ if (p0.classList.contains('done')) { clearInterval(gwait); fontsReady.then(function(){ buildTracks(); setTimeout(startGo, reduced ? 0 : 850); }); } }, 100);
  // jeda animasi + musik saat panggung tidak terlihat
  var inView = true;
  function sync(){ var off = !inView || document.hidden; stage.classList.toggle('off', off); stage.style.visibility = inView ? '' : 'hidden'; if (off) closePop(); }   // di luar layar: animasi berhenti, lapisan dilepas, musik mati
  if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ es.forEach(function(e){ inView = e.isIntersecting; sync(); }); }).observe(p0);
  document.addEventListener('visibilitychange', sync);
  };
  setTimeout(__go, 1700);   // setelah 10 kata selesai (1,6 dtk) dan "Halo" sedang diam: main thread longgar, halo tidak tersendat
})();

(function(){
  var p0 = document.getElementById('p0');
  var el = document.getElementById('p0Welcome');
  var banner = document.getElementById('p0Banner');
  var video = document.getElementById('p0Video');
  if (!p0 || !el) return;

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // sambutan kilat: terjemahan "halo" dalam 10 bahasa, satu kata per bahasa, melaju makin cepat lalu mendarat di "Halo"
  var words = ['Hello','你好','Hola','नमस्ते','مرحبا','Bonjour','こんにちは','안녕하세요','Привет','Olá'];
  var FINAL = 'Halo';
  var START = 160, ACCEL = 0, MIN_STEP = 160;  // jeda per kata SERAGAM 160 ms (10 kata = 1,6 dtk), lalu "Halo" ditahan sampai duar
  var INTRO_MS = 2500;                         // DURASI TETAP: "duar" selalu tepat di detik ini, apa pun yang terjadi (tanpa mode singkat)

  // tidak ada video yang ditunggu: panggung intro murni gambar + animasi kode
  var mediaReady = true;
  function startPreload(){}
  function playVideo(){}

  var revealed = false;
  function reveal(){
    if (revealed) return; revealed = true;
    p0.classList.add('done');                                   // duar
    playVideo();
    setTimeout(function(){ p0.classList.add('ready'); }, 350);  // tombol Lanjut muncul
    try { sessionStorage.setItem('wahyu-cv-intro', '1'); } catch(e) {}
    document.documentElement.classList.remove('lock');
  }

  if (reduced) { el.textContent = FINAL; startPreload(); p0.classList.add('done','ready'); document.documentElement.classList.remove('lock'); return; }

  document.documentElement.classList.add('lock');
  startPreload();

  // JADWAL TETAP, dihitung dari waktu mulai (bukan rantai timer yang bisa melenceng): kata demi kata, "Halo" ditahan, "duar" tepat di INTRO_MS.
  var t0 = Date.now(), timers = [];
  function at(ms, fn){ timers.push(setTimeout(fn, Math.max(0, ms - (Date.now() - t0)))); }
  window.IntroSkip = function(){ if (revealed) return; timers.forEach(clearTimeout); el.textContent = FINAL; reveal(); };   // hanya untuk pengujian/pemanggilan internal
  var t = 0;
  words.forEach(function(w, i){ at(t, function(){ el.textContent = w; }); t += Math.max(MIN_STEP, START - i * ACCEL); });
  at(t, function(){ el.textContent = FINAL; });
  at(INTRO_MS, reveal);
})();

// rail muncul setelah intro keluar dari layar
(function(){
  var p0 = document.getElementById('p0');
  if (!p0 || !('IntersectionObserver' in window)) { document.body.classList.add('past-intro'); return; }
  new IntersectionObserver(function(entries){
    entries.forEach(function(e){ document.body.classList.toggle('past-intro', !e.isIntersecting); });
  }, {threshold:.5}).observe(p0);
})();

var CVMode = (function(){
  function set(mode, btn){
    document.querySelectorAll('#cvTabs button').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    var tb = document.getElementById('cvTabs'); if (tb) tb.dataset.i = (mode === 'lengkap') ? '1' : '0';
    document.querySelectorAll('.cv-mode').forEach(function(m){ m.classList.toggle('active', m.dataset.mode === mode); });
  }
  return { set: set };
})();

var Theme = (function(){
  function get(){ return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function paint(){
    var seg = document.getElementById('orbTheme'); if (!seg) return;
    seg.querySelectorAll('button').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.v === get())); });
  }
  function set(t){
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('wahyu-cv-theme', t); } catch(e) {}
    paint();
  }
  return { get:get, set:set, paint:paint };
})();

// Ganti bahasa ID/EN. Kamus berbasis teks asli (Indonesia) -> Inggris, dicocokkan ke elemen saat init.
var I18N = (function(){
  var DICT = {
    'Lewati intro':'Skip intro',
    'Terima kasih sudah mampir. Kalau ada yang cocok, yuk ngobrol.':'Thanks for stopping by. If something fits, let\'s talk.',
    'Kembali ke atas ↑':'Back to top ↑',
    'Lanjut':'Continue',
    '03 SKILL':'03 SKILLS','04 KARYA':'04 WORK','05 JEJAK':'05 JOURNEY','06 LAINNYA':'06 MORE','07 KONTAK':'07 CONTACT',
    '<b>DKV × Teknik</b><span class="k-more"> · Singaraja, Bali · Tersedia untuk kolaborasi</span>':'<b>DKV × Tech</b><span class="k-more"> · Singaraja, Bali · Open to collaboration</span>',
    'Lokasi':'Location','Sekolah':'School','Lulus':'Graduating','Tersedia untuk kolaborasi':'Open to collaboration','Belum tersedia untuk kolaborasi':'Not available for collaboration',
    'Aku <mark>mendesain</mark> tampilannya, lalu <mark>menulis kodenya</mark> sendiri.':'I <mark>design</mark> the look, then <mark>write the code</mark> myself.','Poster dan identitas visual: logo, tipografi, layout.':'Posters and visual identity: logos, typography, layout.','Merancang alur dan tampilan supaya enak dipakai.':'Designing flows and interfaces that feel good to use.','HTML, CSS, dan JavaScript dari nol, tanpa framework.':'HTML, CSS, and JavaScript from scratch, no framework.','Saya <mark>merancang</mark> tampilannya, lalu <mark>membangunnya</mark> sampai jalan.':'I <mark>design</mark> the look, then <mark>build it</mark> until it works.',
    'Siswa DKV di SMKN 3 Singaraja. Saya paling nyaman di antara desain dan logika: merancang alur dan tampilan, lalu menulis kodenya sendiri. Selebihnya saya belajar mandiri, dari web dan UI/UX sampai matematika dan sains.':'DKV student at SMKN 3 Singaraja. I am most at home between design and logic: designing flows and interfaces, then writing the code myself. Beyond that, I teach myself, from web and UI/UX to math and science.',
    'Situs ini saya buat sendiri. Saya bekerja paling baik dengan brief yang jelas dan tenggat yang masuk akal.':'I built this site myself. I work best with a clear brief and a reasonable deadline.',
    'UI/UX dan Web':'UI/UX and Web','Merancang alur dan tampilan, lalu menulis HTML, CSS, dan JavaScript dari nol.':'Designing flows and interfaces, then writing HTML, CSS, and JavaScript from scratch.',
    'Materi dan Dokumen':'Materials and Documents','Poster, foto yang didesain, dan konten visual.':'Posters, designed photos, and visual content.','Riset materi, presentasi, dan dokumen yang tertata rapi.':'Researching materials, presentations, and neatly organized documents.',
    '<mark>Ide gila</mark> <span class="tt-arrow">→</span> <mark>karya nyata</mark>':'<mark>Crazy ideas</mark> <span class="tt-arrow">→</span> <mark>real work</mark>',
    'Kreatif, teknis, end-to-end.':'Creative, technical, end to end.',
    'SALAH SATU MAHAKARYA':'ONE OF MY MASTERPIECES','Salah satu mahakarya saya adalah ini: web CV.':'One of my masterpieces is this one: the web CV.','Sebuah web yang dirancang untuk menjelaskan diri saya kepada banyak orang dengan berbagai tipe, tanpa kehilangan rasa nyaman.':'A website designed to explain me to many kinds of people, without losing the feeling of comfort.','Aktifkan mode serius':'Turn on serious mode','Kembali ke mode biasa':'Back to normal mode',
    'Kebahasaan':'Language','Teknokratis dan to the point':'Technocratic and to the point','Psikologis dan kebiasaan':'Psychology and habits','Detail brutal':'Brutal detail',
    'Informatif dan mudah dicerna: kalimatnya pendek, istilah teknis dijelaskan, dan tersedia dalam dua bahasa.':'Informative and easy to digest: short sentences, technical terms explained, and available in two languages.',
    'Intro yang bergerak, gradasi lembut, dan interaksi kecil, supaya membuka situs ini jadi pengalaman yang berkesan.':'A moving intro, soft gradients, and small interactions, so opening this site becomes a memorable experience.',
    'Dalam satu layar pertama sudah jelas siapa saya, bidang saya, dan cara menghubungi saya. Tanpa banyak scroll, tanpa buang waktu.':'Within the first screen it is clear who I am, what I do, and how to reach me. No long scrolling, no wasted time.',
    'Dirancang supaya nyaman: satu bagian per layar, menu dalam jangkauan jempol, mengikuti pengaturan "kurangi gerakan", tanpa iklan dan tanpa pop-up.':'Designed to feel comfortable: one section per screen, a menu within thumb reach, respecting the reduce-motion setting, no ads and no pop-ups.',
    'Kalau ingin tahu lebih dalam, ada mode serius yang memperlihatkan seberapa banyak informasi yang bisa digali dari satu halaman.':'If you want to dig deeper, a serious mode shows how much information can be found on a single page.',
    'KARYA UNGGULAN':'FEATURED WORK','Karya unggulan saya: situs CV ini.':'Featured work: this CV site.','Dirancang untuk memperkenalkan saya kepada beragam orang, dengan tetap nyaman dibaca dan dipakai.':'Designed to introduce me to many kinds of people, while staying comfortable to read and use.','Lihat angka dan ukuran asli di balik halaman ini.':'See the real numbers and sizes behind this page.','Kreatif · Teknis · End-to-end':'Creative · Technical · End-to-end','Merancang alur dan tampilan, membangun web dari nol, serta menyusun poster, materi, dan dokumen yang rapi.':'Designing flows and interfaces, building the web from scratch, and putting together posters, materials, and neat documents.','Komunikasi yang jelas':'Clear communication','Informasi disusun ringkas dan mudah dicerna, dengan istilah teknis yang dijelaskan serta dua bahasa, Indonesia dan Inggris.':'Information is organized briefly and is easy to digest, with technical terms explained and two languages, Indonesian and English.','Kreativitas yang berkesan':'Memorable creativity','Intro bergerak, gradasi lembut, dan interaksi halus, supaya setiap kunjungan terasa memiliki identitas.':'A moving intro, soft gradients, and gentle interactions, so every visit feels like it has an identity.','Efisien dan langsung ke inti':'Efficient and straight to the point','Identitas, bidang, dan kontak sudah terbaca di layar pertama, tanpa scroll panjang dan tanpa membuang waktu.':'Identity, field, and contact are readable on the first screen, with no long scrolling and no wasted time.','Dirancang untuk kenyamanan':'Designed for comfort','Satu bagian per layar, menu dalam jangkauan jempol, mengikuti pengaturan kurangi gerakan, serta bebas iklan dan pop-up.':'One section per screen, a menu within thumb reach, respecting the reduce-motion setting, and free of ads and pop-ups.','Kedalaman bagi yang ingin tahu':'Depth for the curious','Mode serius menampilkan angka dan ukuran asli di balik halaman, sehingga setiap klaim dapat diperiksa.':'Serious mode shows the real numbers and sizes behind the page, so every claim can be checked.',
    'Karya yang merepresentasikan saya sepenuhnya: situs CV ini.':'The work that fully represents me: this CV site.','Ketuk tiap poin untuk melihat buktinya.':'Tap each point to see the proof.','Setiap klaim di atas bisa diperiksa langsung, sampai ke ukuran tiap elemen di halaman ini.':'Every claim above can be checked directly, down to the size of every element on this page.','Intro bergerak, gradasi lembut, dan interaksi halus, semuanya dirancang dari nol tanpa template, supaya setiap kunjungan terasa punya identitas.':'A moving intro, soft gradients, and gentle interactions, all designed from scratch without a template, so every visit feels like it has an identity.','Dibangun dengan bantuan AI sebagai alat. Konsep, keputusan desain, dan arah kerjanya dari saya.':'Built with AI as a tool. The concept, design decisions, and direction are mine.','BUKTI LAIN':'OTHER PROOF','Dua tahun belajar mandiri, tanpa platform berbayar.':'Two years of self-learning, without paid platforms.','Saya membangun platform belajar sendiri sebagai pengganti platform berbayar, supaya belajar tetap gratis, dan menjalaninya secara konsisten selama dua tahun. Hasil belajarnya saya dokumentasikan lewat konten edukasi dengan desain grafis yang nyaman dibaca dan isi yang masuk akal.':'I built my own learning platform as a replacement for paid ones, so learning stays free, and I have kept at it consistently for two years. I document what I learn through educational content with graphic design that is comfortable to read and content that makes sense.','Bahasa Indonesia':'Indonesian','Bahasa Inggris':'English','Matematika':'Mathematics','Fisika':'Physics','Kimia':'Chemistry','Biologi':'Biology','Sepertinya bisa diajak kerja sama?':'Seem like someone you could work with?','Lihat dulu hasilnya, lalu ajak saya ngobrol.':'See the results first, then reach out to me.','Lihat Portofolio':'See the portfolio','Langsung hubungi':'Reach out directly',
    'Dibangun dengan bantuan AI sebagai alat. Konsep, alur berpikir, dan keputusan desainnya dari saya.':'Built with AI as a tool. The concept, line of thinking, and design decisions are mine.','Seseorang yang gemar akan berbagai ide gila, di bidang seni maupun teknis. Dari merancang hingga mewujudkannya sampai tuntas.':'Someone who loves all kinds of wild ideas, in art and in technology. From designing them to bringing them to life, all the way through.','Terbuka untuk proyek dan jasa konsultasi. Lihat dulu hasilnya, lalu ajak saya ngobrol.':'Open to projects and consulting. See the results first, then reach out to me.','BELAJAR MANDIRI':'SELF-STUDY','Saya membangun platform belajar sendiri sebagai pengganti platform berbayar, supaya belajar tetap gratis.':'I built my own learning platform to replace paid ones, so learning stays free.','Bahan ajar disusun sendiri dalam bentuk PDF':'Study materials I compile myself as PDFs','Bank soal sekitar 150 butir, dibuat lewat NotebookLM':'A question bank of about 150 items, generated with NotebookLM','Puluhan konten edukasi dengan desain grafis':'Dozens of educational posts with graphic design','Indonesia · Inggris · Matematika · Fisika · Kimia · Biologi':'Indonesian · English · Mathematics · Physics · Chemistry · Biology','PRODUSER':'PRODUCER','Produser film tugas akhir DKV.':'Producer of the DKV final-project film.','dari 9 kelompok di kelas':'out of 9 groups in the class','Memimpin kelompok 10 orang dari rencana sampai hasil akhir.':'Led a group of 10 from plan to final result.','CARA BEKERJA SAMA':'WORKING TOGETHER','Jelas di awal':'Clear from the start','Brief, ruang lingkup, dan imbalan disepakati sebelum mulai.':'Brief, scope, and compensation are agreed before starting.','Waktu yang dihormati':'Time that is respected','Jam kerja ditentukan bersama dan dipatuhi kedua pihak.':'Working hours are set together and kept by both sides.','Langsung ke inti':'Straight to the point','Komunikasi lugas, tanpa kode-kodean, dengan respons cepat.':'Direct communication, no guessing games, with quick responses.',
    'Perpaduan berbagai ilmu':'A blend of many disciplines','Desain visual, UI/UX, bahasa, dan psikologi pengguna dipadukan dalam satu karya, bukan sekadar tampilan yang bagus.':'Visual design, UI/UX, language, and user psychology are blended into one work, not just a good-looking interface.',
    'Situs ini, dalam enam sisi saya.':'This site, in six sides of me.','Kembali ke bawaan':'Back to default','Berasal dari dunia humaniora, tetapi gemar menjelajahi dunia saintek.':'From the world of the humanities, yet happy to explore the world of science and technology.','Ide dipecah menjadi beberapa bagian: rencanakan, eksekusi, uji, sampai selesai.':'Ideas are split into parts: plan, execute, test, through to the end.','Kamu punya ide gila di bidang seni maupun teknologi dan ingin mewujudkannya? Kamu bisa bekerja sama dengan saya. Saya akan merancang dan mengarahkannya hingga selesai, sambil mempelajari hal-hal yang belum saya kuasai. Kita diskusikan dulu: saya riset, lalu kita jalankan setelah cocok. Saya dampingi dari gagasan awal hingga siap digunakan.':'Got a wild idea in art or technology and want to make it real? You can work with me. I will design it and direct it through to the end, learning whatever I have yet to master along the way. We discuss it first: I research, then we proceed once it fits. I will see it through from the first idea to ready for use.','Latar':'Background','Saya siswa DKV yang tidak berhenti di gambar. Saya penasaran cara kerja di baliknya, jadi sisi teknisnya ikut saya pelajari.':'I am a DKV student who does not stop at pictures. I am curious how things work behind them, so I learn the technical side too.','Idenya dari saya: saya rancang sampai selesai. Dari pihak lain: kita adu gagasan dulu, lalu jalan bersama.':'If the idea is mine: I design it through to the end. If it comes from others: we debate it first, then go together.','Enam sifat saya saat bekerja, dalam tiga pasang.':'Six traits of mine at work, in three pairs.','<span class="ap-t1">Satu situs,</span> <span class="ap-em">enam sisi</span> <span class="ap-t3">saya.</span>':'<span class="ap-t1">One site,</span> <span class="ap-em">six sides</span> <span class="ap-t3">of me.</span>','Enam sifat yang paling sering muncul saat saya bekerja. Pilih satu dari tiap pasang, dan situs ikut terasa seperti saya di sisi itu.':'Six traits that show up most when I work. Pick one from each pair, and the site feels like me on that side.','Saya siswa DKV yang tidak berhenti di gambar. Saya penasaran bagaimana sesuatu bekerja di baliknya, jadi sisi teknisnya ikut saya pelajari.':'I am a DKV student who does not stop at pictures. I am curious how things work behind them, so I learn the technical side too.','Cara bekerja':'How I work','Yang saya jaga':'What I protect','Kalau bekerja sama':'When we work together','Ide besar saya pecah jadi langkah kecil, lalu saya rancang, arahkan, dan uji. Teknisnya dibantu AI; keputusan tetap di saya.':'I break big ideas into small steps, then design, direct, and test them. The technical part is assisted by AI; the decisions stay with me.','Hasil yang manusiawi, sesuai keinginanmu, dan sebisa mungkin melampaui harapan.':'Results that feel human, match what you want, and exceed expectations where possible.','Idenya dari saya: saya rancang dan arahkan sampai selesai. Dari pihak lain: kita adu gagasan dulu, lalu jalan bersama.':'If the idea is mine: I design and direct it to the end. If it comes from others: we debate it first, then go together.','Saya peka pada alur yang mulus dan tampilan yang simetris. Kalau rapi, saya tenang.':'I am sensitive to smooth flow and symmetrical layouts. When things are tidy, I am calm.','Santai di luar, tegas kalau sudah bekerja. Saya berani mengambil keputusan.':'Easygoing outside, firm once I am working. I dare to make decisions.','Saya suka langsung ke inti: pilihan yang jelas, rekomendasi yang tegas.':'I like getting to the point: clear options, firm recommendations.','Kalau sesuatu penting, saya gali sampai detail yang jarang dilihat orang.':'When something matters, I dig into details people rarely notice.','Saya suka bereksperimen dengan ide gila, lalu menjadikannya nyata.':'I like experimenting with wild ideas, then making them real.','Saya penasaran cara kerja sesuatu, dan ingin hasilnya presisi dan bisa diuji.':'I am curious how things work, and want results that are precise and testable.','minggu rutin':'weeks running','konten':'posts','akun':'accounts','Bahan ajar PDF · Bank soal · Carousel':'Teaching PDFs · Question bank · Carousel','Animasi · Berbantuan AI · Dari akun 1':'Animation · AI-assisted · From account 1','Kutipan · Dari akun 1 · Baru':'Quotes · From account 1 · New','Kalau idenya dari saya, saya rancang dan arahkan sampai selesai. Kalau dari pihak lain, kita adu gagasan dulu, lalu kita jalankan bersama.':'If the idea is mine, I design it and direct it through to the end. If it comes from someone else, we debate it first, then take it forward together.','Terbuka untuk proyek dan konsultasi. Cek skill dan portofolio saya dulu.':'Open to projects and consulting. Check my skills and portfolio first.','Produser film tugas akhir DKV: memimpin kelompok dari rencana sampai hasil akhir.':'Producer of the DKV final-project film: led the group from planning to the finished result.','Pilih satu sisi dari tiap pasang. Sudut, warna, huruf, sampai panjang teks ikut berubah.':'Pick one side from each pair. Corners, color, type, even text length change with it.','Satu materi inti, tiga bentuk, tiga cara belajar.':'One core lesson, three forms, three ways to learn.','SCIENTECHN adalah sistem produksi materi belajar yang saya rancang dan jalankan. Materi dari satu akun diolah menjadi animasi dan kutipan, supaya sampai ke pembelajar dengan kebiasaan yang berbeda.':'SCIENTECHN is a learning-material production system that I design and run. Material from one account is reworked into animation and quotes, so it reaches learners with different habits.','Akun utama yang sudah saya jalani: bahan ajar PDF, bank soal sekitar 150 butir, dan konten carousel. Untuk pembelajar mandiri yang ingin isi mendalam.':'The main account I have been running: teaching PDFs, a question bank of about 150 items, and carousel posts. For self-directed learners who want depth.','Animasi edukasi berbantuan AI yang mengolah isi akun 1 menjadi tontonan menarik, untuk yang suka belajar lewat visual.':'AI-assisted educational animation that turns the content of account 1 into something engaging to watch, for people who like learning visually.','Kutipan pendek yang enak dibagikan, bersumber dari akun 1, untuk yang suka kata-kata singkat. Baru dimulai.':'Short quotes that are easy to share, drawn from account 1, for people who like short words. Just getting started.','Rutin 20 minggu':'20 weeks running','±90 konten':'~90 posts','3 akun':'3 accounts','Bahan ajar PDF':'Teaching PDFs','Bank soal':'Question bank','Carousel':'Carousel','Berbantuan AI':'AI-assisted','Dari akun 1':'From account 1','Baru':'New','Mau lihat lebih jauh dulu?':'Want to see more first?','Cek Skill':'See Skills','Sudah cocok? Hubungi saya':'Already convinced? Get in touch','EKOSISTEM BELAJAR':'LEARNING ECOSYSTEM','Ketuk satu akun':'Tap an account','Akun 1':'Account 1','Akun 2':'Account 2','Akun 3':'Account 3','Materi':'Lessons','Animasi':'Animation','Kutipan':'Quotes','← akun 1':'← acct 1','sumber':'source','Satu materi inti diolah menjadi tiga bentuk, untuk tiga cara belajar yang berbeda.':'One core lesson, reworked into three forms for three ways of learning.','Bahan ajar PDF, bank soal sekitar 150 butir, dan puluhan konten edukasi. Untuk pembelajar mandiri yang ingin isi mendalam.':'Teaching PDFs, a question bank of about 150 items, and dozens of educational posts. For self-directed learners who want depth.','Animasi edukasi berbantuan AI yang mengolah isi akun 1 menjadi tontonan yang menarik.':'AI-assisted educational animation that turns the content of account 1 into something engaging to watch.','Kutipan pendek yang enak dibagikan, juga bersumber dari akun 1. Baru dimulai.':'Short quotes that are easy to share, also drawn from account 1. Just getting started.','SOROTAN':'HIGHLIGHTS','Produser film':'Film producer','Film tugas akhir DKV':'DKV final-project film','Informasi menyusul':'Details coming soon','Ketuk untuk mencoba':'Tap to try','Sudut membulat, jarak lebih lega, gerak melambat.':'Rounder corners, more space, slower motion.','Kontras naik, judul tebal huruf besar, sudut tajam.':'Higher contrast, bold uppercase headings, sharper corners.','Keterangan dipangkas jadi dua baris, hanya intinya.':'Descriptions trimmed to two lines, just the essentials.','Teks tampil utuh, tiap kartu berlabel ukuran aslinya.':'Full text shown, each card labeled with its real size.','Judul miring berseri, kartu agak miring, warna lebih hidup.':'Serif italic headings, slightly tilted cards, livelier color.','Judul huruf mono, sudut dirapikan, kisi blueprint muncul.':'Monospaced headings, tidier corners, a blueprint grid appears.','Alur dan tampilan yang rapi, dengan keputusan yang diambil secara tegas.':'Clean flow and layout, with decisions made decisively.','Menyesuaikan kedalaman: ringkas untuk keputusan cepat, mendalam untuk hal yang penting.':'Adjusting depth to the need: concise for quick decisions, in-depth for what matters.','Eksplorasi kreatif yang bebas, dipadukan dengan ketelitian teknis yang dapat diuji.':'Free creative exploration, paired with technical precision that can be tested.','Tenang rapi':'Calm and tidy','Berani tegas':'Bold and firm','Ringkas langsung':'Brief and direct','Keterangan panjang dipangkas jadi dua baris. Hanya intinya yang tampil.':'Long descriptions are trimmed to two lines. Only the essence shows.','Detail mendalam':'Deep detail','Semua keterangan tampil utuh, dan setiap kartu diberi label ukuran aslinya.':'Every description shows in full, and each card is labeled with its real size.','Kreatif bebas':'Creative and free','Judul berganti huruf miring berseri, kartu sedikit miring, dan warna lebih hidup.':'Headings switch to serif italics, cards tilt slightly, and colors come alive.','Teknis presisi':'Technical and precise','Judul berganti huruf mono, sudut dirapikan, dan kisi blueprint muncul di latar.':'Headings switch to monospace, corners tighten, and a blueprint grid appears behind.',
    'Dulu':'Before','Sekarang':'Now','Jenjang menengah pertama':'Junior high school','Desain Visual':'Visual Design','Tentang':'About','CERITA':'STORY','PENGALAMAN':'EXPERIENCE','Situs yang lagi kamu buka ini bikinan sendiri.':'This site you are looking at, I built myself.','Desain Komunikasi Visual':'Visual Communication Design','Lihat perjalanan lengkap':'See the full journey','Lulus 2027':'Graduating 2027','Kreatif':'Creative','<span>Desainer</span><span>Grafis</span>':'<span>Graphic</span><span>Designer</span>','<span>Editor</span><span>Video</span>':'<span>Video</span><span>Editor</span>','<span>Analis</span><span>Data</span>':'<span>Data</span><span>Analyst</span>','<span>Mahir</span><span>Office</span>':'<span>Office</span><span>Expert</span>',
    'Siswa DKV dari Singaraja yang suka merancang tampilan, lalu menulis kodenya sendiri. Masih belajar, masih sering salah, tapi tiap minggu selalu ada yang baru dibuat.':'A DKV student from Singaraja who likes designing the look and then writing the code himself. Still learning, still making mistakes, but something new gets built every week.',
    'Siswa DKV yang suka ngoding. Web ini aku bikin sendiri.':'A DKV student who likes coding. I built this site myself.',
    'Unduh CV (PDF)':'Download CV (PDF)',
    'Langsung ke Kontak':'Jump to Contact',
    'Taruh foto-formal.jpg (rasio 4:5) di folder yang sama':'Put foto-formal.jpg (4:5 ratio) in the same folder',
    'Tentang &amp; CV':'About &amp; CV',
    'Ringkas':'Summary','Lengkap':'Full',
    'Suka desain, suka ngoding, dan masih belajar dua-duanya.':'I like design, I like coding, and I’m still learning both.',
    'RINGKASAN':'SUMMARY','FOKUS':'FOCUS','PENDIDIKAN':'EDUCATION','KEAHLIAN':'EXPERTISE','NILAI':'VALUES',
    'Siswa DKV · Tersedia untuk kolaborasi':'DKV student · Open to collaboration',
    'Aku suka desain dan suka bikin web. Situs yang lagi kamu buka ini bikinan sendiri.':'I like design and I like building websites. The site you’re looking at is my own work.',
    'SMKN 3 Singaraja · Lulus 2027 · Singaraja, Bali':'SMKN 3 Singaraja · Graduating 2027 · Singaraja, Bali',
    'Siswa SMKN 3 Singaraja jurusan Desain Komunikasi Visual. Selain desain, aku belajar bikin web sendiri di luar jam sekolah.':'A student at SMKN 3 Singaraja majoring in Visual Communication Design. Besides design, I teach myself web development outside school hours.',
    'SMKN 3 Singaraja, Desain Komunikasi Visual · 2025 sampai 2027':'SMKN 3 Singaraja, Visual Communication Design · 2025 to 2027',
    'Ekosistem Microsoft':'Microsoft ecosystem','Adobe &amp; Kreatif':'Adobe &amp; Creative','Soft Skill':'Soft skills',
    'Teliti, mau belajar, enak diajak kerja bareng.':'Detail-oriented, willing to learn, easy to work with.',
    'Seniman Analitis':'Analytical Artist',
    'Lihat Perjalanan Lengkap →':'See the full journey →',
    'Skill':'Skills','Hardskill':'Hard skills','Softskill':'Soft skills',
    'Portofolio':'Portfolio',
    'Screenshot Web CV Ini':'Screenshot of this CV site',
    '01 / Digital · Sistem':'01 / Digital · Systems',
    'Web CV Personal (Proyek Ini)':'Personal CV Site (This Project)',
    'Dirancang oleh saya dan dibangun dengan bantuan AI, memakai HTML, CSS, dan JS biasa, tanpa framework.':'Designed by me and built with AI assistance, using plain HTML, CSS, and JS, no framework.',
    '● Situs yang lagi kamu buka':'● The site you’re on right now',
    'Foto Karya Visual':'Visual work photo',
    'Karya segera hadir':'Work coming soon',
    'Belum ada karya yang dipasang. Menyusul.':'No work posted yet. Coming later.',
    'Segitu dulu karyanya.':'That’s the work so far.',
    'Lanjut ke pengalaman ↓':'On to my experience ↓',
    'Pengalaman':'Experience',
    'Perjalanan singkat saya di desain dan web.':'A short look at my path in design and web.',
    '2026 sampai sekarang':'2026 to present','Saat ini':'Now',
    'Berlangsung':'Ongoing',
    'Mengerjakan Web CV Ini':'Working on This CV Site',
    'Mengerjakan web CV ini sedikit demi sedikit sambil belajar menyusun kode.':'Working on this CV site bit by bit while learning how to structure code.',
    'Memecah web jadi beberapa bagian: Hero, CV, Skill, Portofolio, dan seterusnya.':'Split the site into sections: Hero, CV, Skills, Portfolio, and so on.',
    'Membuat fitur sticky note: formulir dan dinding catatan.':'Built a sticky note feature: a form and a notes wall.',
    'Mendalami desain komunikasi visual: tipografi, layout, identitas visual. Sekaligus mengembangkan sisi teknis secara mandiri di luar jam sekolah.':'Going deeper into visual communication design: typography, layout, visual identity. While independently developing the technical side outside school hours.',
    'Menyelesaikan tugas identitas visual (logo, tipografi, layout) untuk beberapa proyek kelas DKV.':'Completed visual identity assignments (logo, typography, layout) for several DKV class projects.',
    'Mulai Membuat Web CV Personal':'Started Making a Personal Web CV',
    'Pertama kali serius masuk ke dunia web: belajar HTML, CSS, dan JS.':'First serious step into the web: learning HTML, CSS, and JS.',
    'Belajar struktur HTML semantik dan dasar CSS layout lewat coba-coba proyek kecil berulang.':'Learned semantic HTML structure and CSS layout basics through repeated small experiments.',
    'Mulai Belajar Desain':'Started Learning Design',
    'Mulai eksplorasi Adobe Suite. Mulai suka bikin visual.':'Started exploring Adobe Suite. Started to enjoy making visuals.',
    'Menyelesaikan 3 proyek poster kelas dengan Photoshop dan Illustrator.':'Finished 3 class poster projects with Photoshop and Illustrator.',
    'Kenali Lebih Jauh':'Get to Know Me More',
    'Analisis':'Analysis','Tulisan':'Writing',
    'Analisis &amp; Hipotesis':'Analysis &amp; Hypotheses',
    'Belum ada yang dipublikasikan. PDF analisis dan catatan belajar akan ditambahkan di sini.':'Nothing published yet. Analysis PDFs and study notes will be added here.',
    'Dunia Game':'Gaming World',
    'Belum ada yang dipublikasikan. ID game dan hal-hal seputar game akan ditambahkan di sini.':'Nothing published yet. Game IDs and game-related things will be added here.',
    'Pikiran &amp; Tulisan':'Thoughts &amp; Writing',
    'Belum ada yang dipublikasikan. Tulisan pribadi akan ditambahkan di sini.':'Nothing published yet. Personal writing will be added here.',
    'JEJAK PENGUNJUNG':'VISITOR NOTES',
    'Portfolionya keren banget 🔥':'Your portfolio is amazing 🔥',
    'Hybrid DKV × teknik, rare combo':'Hybrid DKV × engineering, rare combo',
    'Singaraja punya talent, keren banget karyanya 🌊':'Singaraja has talent, love the work 🌊',
    'Timeline hidupnya related banget sama aku':'His life timeline really resonates with me',
    'Semangat terus buat portofolionya!':'Keep going with the portfolio!',
    'CV paling niat yang pernah aku liat':'The most thoughtful CV I’ve seen',
    'Tempel Note':'Pin a Note','Tempel':'Pin',
    'Kontak':'Contact',
    'Yuk <em>ngobrol.</em>':'Let’s <em>talk.</em>',
    'Pintasan':'Shortcuts','Beranda':'Home',
    'Tema':'Theme','Terang':'Light','Gelap':'Dark','Bahasa':'Language'
  };
  var PH = [['snFormName','Nama / username','Name / username'],['snFormMsg','Tulis sesuatu...','Write something...']];
  var lang = 'id';
  try { lang = localStorage.getItem('wahyu-cv-lang') === 'en' ? 'en' : 'id'; } catch(e) {}
  var regs = [], notes = [];

  function get(){ return lang; }

  function register(){
    var skip = '.meta-panel,#skillList,#skillOverview,#gl';
    document.querySelectorAll('body *').forEach(function(el){
      if (['SCRIPT','STYLE','svg','path','circle','VIDEO'].indexOf(el.tagName) > -1 || el.closest('svg')) return;
      if (el.closest(skip)) return;
      if (el.parentElement && el.parentElement.closest('[data-i18n-reg]')) return;
      var html = el.innerHTML.trim().replace(/\s+/g, ' ');
      if (Object.prototype.hasOwnProperty.call(DICT, html)) {
        el.setAttribute('data-i18n-reg', '');
        el._id = el.innerHTML; el._en = DICT[html]; regs.push(el);
      }
      if (el.classList.contains('sn') && el.firstChild && el.firstChild.nodeType === 3) {
        var k = el.firstChild.nodeValue.trim();
        if (Object.prototype.hasOwnProperty.call(DICT, k)) notes.push({ node: el.firstChild, id: el.firstChild.nodeValue, en: DICT[k] });
      }
    });
  }

  function paintSeg(){
    var seg = document.getElementById('orbLang'); if (!seg) return;
    seg.querySelectorAll('button').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.v === lang)); });
  }

  function apply(l, save){
    lang = l;
    regs.forEach(function(el){ el.innerHTML = l === 'en' ? el._en : el._id; });
    notes.forEach(function(n){ n.node.nodeValue = l === 'en' ? n.en : n.id; });
    PH.forEach(function(p){ var el = document.getElementById(p[0]); if (el) el.placeholder = l === 'en' ? p[2] : p[1]; });
    document.documentElement.lang = l;
    var orb = document.getElementById('orb'), panel = document.getElementById('orbPanel');
    if (orb) orb.setAttribute('aria-label', l === 'en' ? 'Open shortcuts' : 'Buka pintasan');
    if (panel) panel.setAttribute('aria-label', l === 'en' ? 'Shortcuts' : 'Pintasan');
    if (save) { try { localStorage.setItem('wahyu-cv-lang', l); } catch(e) {} }
    paintSeg();
    if (typeof SkillCat !== 'undefined' && SkillCat.rerender) SkillCat.rerender();
  }

  function init(){ register(); apply(lang, false); }
  return { get:get, set:function(l){ apply(l, true); }, init:init };
})();


var SkillCat = (function(){
  var L = WAHYU_LOGOS;
  var GROUPS = [
    { id:'doc', cls:'sk-c-doc', n:'Produktivitas', n2:'Office',
      icons:[[L.m365,'Microsoft 365',22],[L.gw,'Google Workspace',17]],
      out:'Menyusun laporan, data, dan slide di ekosistem Microsoft dan Google.',
      chips:['Word','Excel','PowerPoint','Google Workspace','Notion'],
      ex:'Rekap dan hitung data kegiatan organisasi atau sekolah.' },
    { id:'vis', cls:'sk-c-vis', n:'Desain',
      icons:[[L.canva,'Canva'],[L.ibispaint,'ibisPaint']],
      out:'Membuat logo, poster, layout cetak, dan mengolah foto.',
      chips:['Photoshop','Illustrator','CorelDRAW','Canva','ibisPaint'],
      ex:'Logo dan ikon custom untuk proyek identitas visual sekolah.' },
    { id:'vid', cls:'sk-c-vid', n:'Video',
      icons:[[L.capcut,'CapCut'],[L.tiktok,'TikTok Studio']],
      out:'Memotong video pendek dan dokumentasi kegiatan.',
      chips:['CapCut','Premiere Pro','TikTok Studio'],
      ex:'Dokumentasi kegiatan sekolah jadi konten singkat.' },
    { id:'web', cls:'sk-c-web', n:'Web', icons:[[L.github,'GitHub']], txt:'&lt;/&gt;',
      out:'Merancang alur dan tampilan situs, lalu mengarahkan pembuatannya bersama AI.',
      chips:['UI/UX','HTML','CSS','GitHub'],
      ex:'Merancang konsep, alur, dan tampilan seluruh web CV ini.' }
  ];
  var EN = {
    doc: { n:'Productivity', n2:'Office', out:'Putting together reports, data, and slides across the Microsoft and Google ecosystems.', ex:'Recapping and calculating organization or school activity data.' },
    vis: { n:'Design', out:'Making logos, posters, and print layouts, and editing photos.', ex:'Custom logos and icons for school visual identity projects.' },
    vid: { n:'Video', out:'Cutting short videos and event documentation.', ex:'Turning school activity footage into short content.' },
    web: { n:'Web', out:'Designing the flow and look of a site, then directing its build together with AI.', ex:'Designing the concept, flow, and look of this entire CV site.' }
  };
  var OV = { id:'Yang bisa saya kerjakan, bukan sekadar daftar aplikasi.', en:'What I can make, not just a list of apps.' };
  var SOFT = [
    { k:'Pikir', s:'Memikirkan masalah dulu, lalu mengerjakannya.',
      d:'Memperhitungkan alasan di balik tiap pilihan desain, dan meriset referensi sebelum memakai pola visual baru.' },
    { k:'Cari', s:'Mencari arah lain ketika satu jalan buntu.',
      d:'Menemukan masalah di tampilan, lalu mengarahkan perbaikannya sampai tuntas.' },
    { k:'Jelaskan', s:'Menjelaskan ide rumit sampai mudah diikuti.',
      d:'Menjelaskan konsep desain ke guru dan teman dengan runtut.' },
    { k:'Gali', s:'Menggali kebutuhan sebenarnya sebelum mulai.',
      d:'Menggali kebutuhan di balik permintaan desain sebelum mengerjakannya, dan berbagi peran dengan jelas di tugas kelompok DKV.' },
    { k:'Jujur', s:'Berterus terang soal yang belum dikuasai.',
      d:'Mengakui hal yang belum dikuasai dan meminta masukan, bukan menutupinya.' },
    { k:'Hargai', s:'Menghargai waktu dan karya orang lain.',
      d:'Menghargai waktu, pendapat, dan karya orang lain, termasuk menyebut sumber dan memberi kredit.' }
  ];
  var SOFT_EN = [
    { k:'Think', s:'Thinking the problem through before building.',
      d:'Weighing the reasoning behind each design choice, and researching references before trying a new visual pattern.' },
    { k:'Pivot', s:'Trying another direction when one hits a wall.',
      d:'Spotting problems in the layout, then steering the fix through to the end.' },
    { k:'Explain', s:'Explaining complex ideas until they click.',
      d:'Walking teachers and classmates through a design concept in a clear order.' },
    { k:'Uncover', s:'Finding out what is actually needed first.',
      d:'Digging into what lies behind a design request before starting, and splitting roles clearly in DKV group assignments.' },
    { k:'Honest', s:'Being upfront about what I have yet to learn.',
      d:'Admitting what I have not mastered and asking for feedback instead of hiding it.' },
    { k:'Respect', s:'Respecting other people\'s time and work.',
      d:'Respecting other people\'s time, opinions, and work, including crediting sources.' }
  ];
  var SOFT_HEAD = { id:'Softskill', en:'Soft skills' };
  var SOFT_HUE = ['rose','amber','purple','teal','blue','orange'];
  var FLOW_HUE = ['amber','orange','rose','purple'];
  var FLOW_HEAD = { id:'Alur kerja', en:'Workflow' };
  var FLOW = [
    { w:'Rencana',  d:'Memecah ide jadi bagian-bagian kecil.' },
    { w:'Eksekusi', d:'Mengerjakannya bagian demi bagian.' },
    { w:'Uji',      d:'Mencoba hasilnya dan memperbaiki yang kurang.' },
    { w:'Selesai',  d:'Merapikan sampai siap digunakan.' }
  ];
  var FLOW_EN = [
    { w:'Plan',    d:'Breaking an idea into small parts.' },
    { w:'Execute', d:'Working through it part by part.' },
    { w:'Test',    d:'Trying the result and fixing what falls short.' },
    { w:'Done',    d:'Polishing until it is ready to use.' }
  ];

  function tile(ic){ return ic[2] ? '<span class="sk-tile sk-tile-w"><img src="'+ic[0]+'" alt="'+ic[1]+'" style="height:'+ic[2]+'px" decoding="async"></span>' : '<span class="sk-tile"><img src="'+ic[0]+'" alt="'+ic[1]+'" width="26" height="26" decoding="async"></span>'; }

  function render(){
    var en = I18N.get() === 'en';
    document.getElementById('skillOverview').textContent = en ? OV.en : OV.id;
    document.getElementById('skillList').innerHTML = '<div class="sk-grid">' + GROUPS.map(function(g, gi){
      var t = en ? EN[g.id] : g;
      var icons = (g.icons || []).map(tile).join('') + (g.txt ? '<span class="sk-tile" aria-hidden="true">'+g.txt+'</span>' : '');
      return '<div class="sk-card '+g.cls+'" style="--i:'+gi+'">'+
        '<div class="sk-top"><div class="sk-icons">'+icons+'</div></div>'+
        (t.n2 ? '<h3 class="sk-big sk-big2"><span class="sk-w1"><b class="sk-pro">'+t.n.slice(0,3)+'</b>'+t.n.slice(3)+'</span><span class="sk-w2">'+t.n2+'</span></h3>' : '<h3 class="sk-big">'+t.n+'</h3>')+
        '<p class="sk-out">'+t.out+'</p>'+
        '<div class="sk-chips">'+g.chips.map(function(c){ return '<span class="sk-chip">'+c+'</span>'; }).join('')+'</div>'+
        '<p class="sk-ex">'+t.ex+'</p>'+
      '</div>';
    }).join('') + '</div>' +
      '<div class="sf-outer"><h3 class="sf-head">'+(en ? SOFT_HEAD.en : SOFT_HEAD.id)+'</h3><div class="sf-wrap">' +
      '<div class="sf-grid">' + (en ? SOFT_EN : SOFT).map(function(x, i){ return '<div class="sf h-'+SOFT_HUE[i]+'" style="--i:'+(i+4)+'" title="'+x.d+'"><span class="sf-k">'+x.k+'</span><p class="sf-s">'+x.s+'</p></div>'; }).join('') + '</div>' +
      '</div></div>' +
      '<div class="fl-wrap"><h3 class="fl-head">'+(en ? FLOW_HEAD.en : FLOW_HEAD.id)+'</h3><div class="fl-grid">' +
      (en ? FLOW_EN : FLOW).map(function(f, i){
        return '<div class="fl h-'+FLOW_HUE[i]+'" style="--i:'+(i+10)+'"><span class="fl-n">'+(i+1)+'</span><h4 class="fl-w">'+f.w+'</h4><p class="fl-d">'+f.d+'</p></div>';
      }).join('') + '</div></div>';
  }

  render();
  return { rerender: render };
})();

var PE = (function(){
  function tab(name){
    document.querySelectorAll('.exp-tabs button').forEach(function(t){ t.classList.toggle('active', t.dataset.c === name); });
    document.querySelectorAll('.exp-panel').forEach(function(p){ p.classList.toggle('active', p.dataset.c === name); });
  }
  return { tab: tab };
})();

var SNDemo = (function(){
  function toggle(){ document.getElementById('snForm').classList.toggle('open'); }
var KEY = 'wahyu-cv-notes';
  function load(){ try { var a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) ? a : []; } catch(e) { return []; } }
  function store(a){ try { localStorage.setItem(KEY, JSON.stringify(a.slice(-30))); } catch(e) {} }
  function addNote(n){
    var wall = document.querySelector('.sn-wrap');
    var note = document.createElement('div');
    note.className = 'sn ' + (['y','p','b'].indexOf(n.c) > -1 ? n.c : 'y');
    note.style.transform = 'rotate(' + (+n.r || 0) + 'deg)';
    var foot = document.createElement('div');
    foot.className = 'sn-foot'; foot.textContent = n.n || 'anonim';
    note.appendChild(document.createTextNode(n.t)); note.appendChild(foot);
    wall.insertBefore(note, wall.lastElementChild);
  }
  var CFG = window.WAHYU_NOTES || {};
  var remote = !!(CFG.url && CFG.anonKey);          // true = pakai Supabase; false = mode lokal
  var COOLDOWN = 30000, LAST = 'wahyu-cv-notes-last';
  function api(path, opt){
    opt = opt || {};
    opt.headers = Object.assign({ apikey:CFG.anonKey, Authorization:'Bearer ' + CFG.anonKey, 'Content-Type':'application/json' }, opt.headers || {});
    return fetch(CFG.url.replace(/\/$/, '') + '/rest/v1/' + path, opt).then(function(r){
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text().then(function(t){ return t ? JSON.parse(t) : null; });
    });
  }
  function say(idMsg, enMsg){ var m = document.getElementById('snMsg'); if (m) m.textContent = I18N.get() === 'en' ? enMsg : idMsg; }
  function submit(btn){
    var name = document.getElementById('snFormName');
    var msg = document.getElementById('snFormMsg');
    var hp = document.getElementById('snHp');
    if (!msg.value.trim()) { msg.focus(); return; }
    if (hp && hp.value) return;                                      // honeypot: hanya bot yang mengisi
    var last = 0; try { last = +localStorage.getItem(LAST) || 0; } catch(e) {}
    if (Date.now() - last < COOLDOWN) { say('Tunggu sebentar sebelum menempel lagi.', 'Please wait a moment before pinning again.'); return; }
    var n = { t: msg.value.trim(), n: name.value.trim() || 'anonim', c: ['y','p','b'][Math.floor(Math.random()*3)], r: (Math.random()*8-4).toFixed(1) };
    function done(){ burst(btn); name.value = ''; msg.value = ''; try { localStorage.setItem(LAST, String(Date.now())); } catch(e) {} }
    if (remote) {
      // tersimpan di server sebagai "menunggu persetujuan"; baru tampil untuk semua orang setelah kamu setujui
      api('notes', { method:'POST', headers:{ Prefer:'return=minimal' }, body:JSON.stringify({ name:n.n, text:n.t, color:n.c, rot:+n.r }) })
        .then(function(){ done(); say('Terima kasih! Notemu tampil setelah disetujui.', 'Thank you! Your note will appear once approved.'); })
        .catch(function(){ say('Gagal mengirim. Coba lagi nanti.', 'Could not send. Please try again later.'); });
      return;
    }
    addNote(n); var all = load(); all.push(n); store(all); done();
    document.getElementById('snForm').classList.remove('open');
  }
      function burst(fromEl){
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var rect = fromEl.getBoundingClientRect();
    var colors = ['#FFD43B','#FF8FA8','#7CC2FF','#FFE066'];
    for (var i=0;i<14;i++){
      var p = document.createElement('span');
      var angle = Math.random()*Math.PI*2, dist = 40+Math.random()*60;
      p.style.cssText = 'position:fixed;left:'+(rect.left+rect.width/2)+'px;top:'+(rect.top+rect.height/2)+'px;width:6px;height:6px;background:'+colors[i%4]+';border-radius:1px;pointer-events:none;z-index:999;transition:transform .6s cubic-bezier(.16,1,.3,1),opacity .6s ease;opacity:1';
      document.body.appendChild(p);
      requestAnimationFrame((function(el,ang,d){ return function(){ el.style.transform='translate('+(Math.cos(ang)*d)+'px,'+(Math.sin(ang)*d-20)+'px) rotate('+(Math.random()*180)+'deg)'; el.style.opacity='0'; }; })(p,angle,dist));
      setTimeout(function(el){ el.remove(); }, 650, p);
    }
  }
  if (remote) {
    api('notes?select=t:text,n:name,c:color,r:rot&approved=eq.true&order=created_at.desc&limit=30')
      .then(function(rows){ (rows || []).reverse().forEach(addNote); })
      .catch(function(){});
  } else { load().forEach(addNote); }
  return { toggle:toggle, submit:submit };
})();

// ORB PINTASAN: bisa diseret, menempel ke tepi kiri/kanan, posisi diingat, bisa dipakai lewat keyboard
var Orb = (function(){
  var orb = document.getElementById('orb'), panel = document.getElementById('orbPanel');
  if (!orb || !panel) return {};
  var SZ = 48, M = 12, KEY = 'wahyu-cv-orb', SP = 46;   // SP = jarak minimum antar ikon di busur
  var st = { side:'right', y:16 };
  try {
    var sv = JSON.parse(localStorage.getItem(KEY));
    if (sv && (sv.side === 'left' || sv.side === 'right') && typeof sv.y === 'number') st = sv;
  } catch(e) {}
  var open = false, dragging = false, moved = false, dragEnd = 0, sx = 0, sy = 0, ox = 0, oy = 0;

  var ITEMS = [
    {id:'hero',   ic:'M3 11l9-8 9 8M5 10v10h14V10', l:['Beranda','Home']},
    {id:'cv',     ic:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6', l:['Tentang','About']},
    {id:'skill',  ic:'M13 2L4 14h7l-1 8 9-12h-7l1-8z', l:['Skill','Skills']},
    {id:'porto',  ic:'M4 5h16v14H4zM4 15l5-5 5 5 2-2 4 4', l:['Portofolio','Portfolio']},
    {id:'tl',     ic:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2', l:['Pengalaman','Experience']},
    {id:'exp',    ic:'M12 3l2.6 5.8 6.4.7-4.8 4.3 1.4 6.2L12 17l-5.6 3 1.4-6.2L3 9.5l6.4-.7z', l:['Kenali Lebih Jauh','Get to Know Me']},
    {id:'kontak', ic:'M3 6h18v12H3zM3 7l9 7 9-7', l:['Kontak','Contact']},
    {id:'_theme', l:['Ganti tema','Switch theme']},
    {id:'_lang',  l:['Ganti bahasa','Switch language']}
  ];
  var els = ITEMS.map(function(it, i){
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'orb-item'; b.dataset.id = it.id; b.setAttribute('role','menuitem');
    b.style.setProperty('--i', i);
    if (it.id === '_theme') b.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 010 17z" fill="currentColor"/></svg>';
    else if (it.id !== '_lang') b.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + it.ic + '"/></svg>';
    panel.appendChild(b);
    return b;
  });
  function paint(){
    var en = I18N.get() === 'en';
    ITEMS.forEach(function(it, i){ els[i].setAttribute('data-label', it.l[en ? 1 : 0]); els[i].setAttribute('aria-label', it.l[en ? 1 : 0]); });
    els[els.length - 1].textContent = I18N.get().toUpperCase();
  }

  function railW(){ return 0; }
  function clampY(y){ return Math.max(M, Math.min(window.innerHeight - SZ - M, y)); }
  function xFor(side){ return side === 'left' ? railW() + M : window.innerWidth - SZ - M - 10; }
  function place(){ orb.style.left = xFor(st.side) + 'px'; orb.style.top = clampY(st.y) + 'px'; }
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e) {} }

  // Dua tingkat busur: dalam 4 ikon, luar 5 ikon. Bentuk busur mengikuti ruang tersisa:
  // setengah lingkaran di tengah tepi layar, seperempat di pojok. Radius dibesarkan seperlunya.
  var RINGS = [[0,1,2,3],[4,5,6,7,8]], GAP = 52;
  function layout(){
    var r = orb.getBoundingClientRect(), cx = r.left + SZ / 2, cy = r.top + SZ / 2;
    var W = window.innerWidth, H = window.innerHeight, L = st.side === 'left' ? railW() : 0, m = 26;
    var base = st.side === 'right' ? 180 : 0;
    function span(R){
      function ok(a){ var t = a * Math.PI / 180, x = cx + R * Math.cos(t), y = cy + R * Math.sin(t); return x >= L + m && x <= W - m && y >= m && y <= H - m; }
      var up = 0, dn = 0;
      while (up < 90 && ok(base - up - 1)) up++;
      while (dn < 90 && ok(base + dn + 1)) dn++;
      return { a0: base - up, a1: base + dn, deg: up + dn };
    }
    function fits(R, sp, n){ return R * sp.deg * Math.PI / 180 / (n - 1) >= SP; }
    var R1, s1, s2;
    for (R1 = 64; R1 <= 170; R1 += 4) {
      s1 = span(R1); s2 = span(R1 + GAP);
      if (fits(R1, s1, RINGS[0].length) && fits(R1 + GAP, s2, RINGS[1].length)) break;
    }
    [[R1, s1, RINGS[0]], [R1 + GAP, s2, RINGS[1]]].forEach(function(g){
      var R = g[0], sp = g[1], idx = g[2], n = idx.length, pts = [];
      for (var k = 0; k < n; k++) { var a = (sp.a0 + (sp.a1 - sp.a0) * k / (n - 1)) * Math.PI / 180; pts.push({ x:R * Math.cos(a), y:R * Math.sin(a) }); }
      pts.sort(function(p, q){ return p.y - q.y; });
      pts.forEach(function(p, i){ var el = els[idx[i]]; el.style.setProperty('--x', p.x.toFixed(1) + 'px'); el.style.setProperty('--y', p.y.toFixed(1) + 'px'); });
    });
    panel.style.left = cx + 'px'; panel.style.top = cy + 'px'; panel.dataset.side = st.side;
  }

  var tipEl = null;
  function clearTip(){ if (tipEl) tipEl.classList.remove('tip', 'sel'); tipEl = null; panel.classList.remove('has-sel'); }
  function select(b){ clearTip(); tipEl = b; b.classList.add('sel'); panel.classList.add('has-sel'); }
  function setOpen(v, returnFocus, kbd){
    open = v; clearTip();
    if (v) orb.classList.remove('hint');
    orb.setAttribute('aria-expanded', String(v));
    if (v) {
      layout(); panel.classList.add('open');
      if (kbd) setTimeout(function(){ els[0].focus({ preventScroll:true }); }, 30);
    } else {
      panel.classList.remove('open');
      if (returnFocus) orb.focus({ preventScroll:true });
    }
  }

  function go(id){
    var el = document.getElementById(id); if (!el) return;
    if (document.documentElement.classList.contains('lock') && window.IntroSkip) {
      window.IntroSkip();
      setTimeout(function(){ if (window.Glide) Glide.to(el); else el.scrollIntoView({ behavior:'smooth' }); }, 900);
    } else if (window.Glide) { Glide.to(el); } else { el.scrollIntoView({ behavior:'smooth' }); }
  }

  orb.addEventListener('pointerdown', function(e){
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true; moved = false; sx = e.clientX; sy = e.clientY;
    var r = orb.getBoundingClientRect(); ox = r.left; oy = r.top;
    try { orb.setPointerCapture(e.pointerId); } catch(err) {}
  });
  orb.addEventListener('pointermove', function(e){
    if (!dragging) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.hypot(dx, dy) > 6) { moved = true; orb.classList.add('dragging'); if (open) setOpen(false); }
    if (moved) {
      orb.style.left = Math.max(4, Math.min(window.innerWidth - SZ - 4, ox + dx)) + 'px';
      orb.style.top  = Math.max(4, Math.min(window.innerHeight - SZ - 4, oy + dy)) + 'px';
    }
  });
  function endDrag(e){
    if (!dragging) return;
    dragging = false;
    try { orb.releasePointerCapture(e.pointerId); } catch(err) {}
    if (moved) {
      var r = orb.getBoundingClientRect();
      st.side = (r.left + SZ / 2) < window.innerWidth / 2 ? 'left' : 'right';
      st.y = clampY(r.top);
      orb.classList.remove('dragging');
      place(); save(); dragEnd = Date.now();
    }
  }
  orb.addEventListener('pointerup', endDrag);
  orb.addEventListener('pointercancel', endDrag);
  orb.addEventListener('click', function(e){ if (Date.now() - dragEnd < 350) return; setOpen(!open, false, e.detail === 0); });

  orb.addEventListener('keydown', function(e){
    var k = e.key, used = true;
    if (k === 'ArrowLeft') st.side = 'left';
    else if (k === 'ArrowRight') st.side = 'right';
    else if (k === 'ArrowUp' && e.shiftKey) st.y = clampY(st.y - 40);     // tanpa Shift, panah atas/bawah tetap menggulir halaman (orb tetap fokus setelah diklik)
    else if (k === 'ArrowDown' && e.shiftKey) st.y = clampY(st.y + 40);
    else used = false;
    if (used) { e.preventDefault(); if (open) setOpen(false); place(); save(); }
  });

  panel.addEventListener('click', function(e){
    var b = e.target.closest('.orb-item'); if (!b) return;
    var id = b.dataset.id;
    if (id === '_theme') { Theme.set(Theme.get() === 'dark' ? 'light' : 'dark'); return; }
    if (id === '_lang') { I18N.set(I18N.get() === 'en' ? 'id' : 'en'); paint(); return; }
    // sentuh/pena: ketukan pertama memilih (ikon menyala, label + panah), ketukan kedua pada ikon yang sama berpindah
    if (e.detail !== 0 && (lastPT === 'touch' || lastPT === 'pen') && b !== tipEl) { select(b); return; }
    setOpen(false); go(id);
  });
  // label: mouse = hover; sentuh = lewat status terpilih (lihat select)
  panel.addEventListener('pointerover', function(e){ if (e.pointerType !== 'mouse') return; var b = e.target.closest('.orb-item'); if (b) b.classList.add('hv'); });
  panel.addEventListener('pointerout', function(e){ var b = e.target.closest('.orb-item'); if (b) b.classList.remove('hv'); });
  var lastPT = 'mouse';
  panel.addEventListener('pointerdown', function(e){ lastPT = e.pointerType; });
  panel.addEventListener('keydown', function(e){
    var i = els.indexOf(document.activeElement); if (i < 0) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); els[(i + 1) % els.length].focus(); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); els[(i - 1 + els.length) % els.length].focus(); }
  });
  document.addEventListener('pointerdown', function(e){
    if (open && !panel.contains(e.target) && !orb.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && open) setOpen(false, true); });
  window.addEventListener('resize', function(){ place(); if (open) layout(); });

  var links = {};
  els.forEach(function(b){ if (b.dataset.id.charAt(0) !== '_') links[b.dataset.id] = b; });
  var ids = Object.keys(links), spyRaf = 0;
  function spy(){
    var line = window.innerHeight * .4, cur = null;
    ids.forEach(function(id){ var el = document.getElementById(id); if (!el) return; var r = el.getBoundingClientRect(); if (r.top <= line && r.bottom > line) cur = id; });
    ids.forEach(function(id){ links[id].classList.toggle('active', id === cur); });
  }
  window.addEventListener('scroll', function(){ if (!spyRaf) spyRaf = requestAnimationFrame(function(){ spyRaf = 0; spy(); }); }, {passive:true});
  window.addEventListener('resize', spy); spy();

  function home(){ st.side = 'right'; st.y = (window.innerHeight - SZ) / 2; place(); save(); }   // kanan tengah
  place(); paint();
  return { place:place, home:home };
})();

// Orb lahir di Hero setelah "Lanjut" ditekan, satu rangkaian yang saling menyambung (±1,6 detik):
// POP di tengah -> langsung meluncur (sonic boom halus) -> riak menyapu dan memunculkan Hero -> mendarat di kanan tengah.
// Semua efek memakai satu bahasa visual: cincin tipis warna aksen. Tidak memblokir scroll maupun klik.
(function(){
  var root = document.documentElement;
  var wrap = document.getElementById('orbWrap'), orb = document.getElementById('orb'), fx = document.getElementById('orbFx');
  var btn = document.getElementById('p0Scroll'), p0 = document.getElementById('p0');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function showHero(){ root.classList.remove('hero-wait'); }
  if (!wrap || !orb || !Orb.home) { showHero(); return; }
  if (!fx || !orb.animate || reduced) { showHero(); Orb.home(); wrap.classList.add('ready'); return; }
  var started = false, RS = 480;
  function mk(css, parent){ var i = document.createElement('i'); i.style.cssText = css; (parent || fx).appendChild(i); return i; }
  function bz(s){ var u = 1 - s; return [3*u*u*s*.2 + 3*u*s*s*.25 + s*s*s, 3*u*u*s*.7 + 3*u*s*s + s*s*s]; }   // kurva riak (.2,.7,.25,1)
  function tFor(y, dur){ var lo = 0, hi = 1; for (var k = 0; k < 24; k++) { var m = (lo + hi) / 2; if (bz(m)[1] < y) lo = m; else hi = m; } return bz((lo + hi) / 2)[0] * dur; }
  function ring(x, y, size, from, to, dur, op){
    return mk('width:' + size + 'px;height:' + size + 'px;margin:' + (-size / 2) + 'px 0 0 ' + (-size / 2) + 'px;left:' + x + 'px;top:' + y + 'px;opacity:0;box-sizing:border-box;border:1px solid var(--accent)')
      .animate([{ transform:'scale(' + from + ')', opacity:op }, { transform:'scale(' + to + ')', opacity:0 }], { duration:dur, easing:'cubic-bezier(.2,.7,.25,1)', fill:'forwards' });
  }
  function charge(){
    if (started) return; started = true;
    if (btn) { btn.style.transition = 'opacity .2s ease'; btn.style.opacity = '0'; btn.style.pointerEvents = 'none'; }   // tombol memudar saat diklik
    orb.style.transition = 'none'; Orb.home(); void orb.offsetWidth; orb.style.transition = '';
    var r = orb.getBoundingClientRect(), fx0 = r.left + r.width / 2, fy0 = r.top + r.height / 2;
    var mx = window.innerWidth / 2, my = window.innerHeight / 2, dx = mx - fx0, dy = my - fy0, vx = -dx, vy = -dy, ph = Math.atan2(vy, vx) + 'rad';
    var maxD = Math.hypot(Math.max(mx, window.innerWidth - mx), Math.max(my, window.innerHeight - my));
    var smax = maxD / (RS / 2) * 1.05;
    // 1) POP: orb muncul membal kecil di tengah, satu cincin tipis ikut mekar
    orb.style.translate = dx + 'px ' + dy + 'px';
    wrap.classList.add('ready'); orb.classList.add('flying');
    orb.animate([{ opacity:0, scale:'.3' }, { opacity:1, scale:'1.12', offset:.6 }, { opacity:1, scale:'1' }], { duration:450, easing:'cubic-bezier(.23,1,.32,1)', fill:'backwards' });
    ring(mx, my, 90, .6, 2.2, 650, .4);
    // 2) BOOM: dari posisi pop, orb langsung meluncur; riak menyapu dan Hero muncul bersamanya
    setTimeout(function(){
      var D = 950, E = 'cubic-bezier(.45,0,.1,1)';
      orb.style.translate = '';
      var fl = orb.animate([
        { translate:dx + 'px ' + dy + 'px', rotate:ph, scale:'1 1' },
        { rotate:ph, scale:'1.28 .86', offset:.25 },
        { rotate:ph, scale:'1.06 .97', offset:.65 },
        { translate:'0px 0px', rotate:ph, scale:'1 1' }], { duration:D, easing:E });
      ring(mx, my, RS, .1, smax, 1000, .35);
      showHero();
      document.querySelectorAll('#hero .rv').forEach(function(e){
        e.classList.add('on');
        var b = e.getBoundingClientRect(), d = Math.hypot(b.left + b.width / 2 - mx, b.top + b.height / 2 - my);
        var y = Math.max(0, Math.min(1, (d / (RS / 2) - .1) / (smax - .1)));
        e.animate([{ opacity:0, transform:'translateY(8px)' }, { opacity:1, transform:'none' }], { duration:520, delay:tFor(y, 1000) * .8, easing:'cubic-bezier(.23,1,.32,1)', fill:'backwards' });
      });
      // dua garis tipis kerucut Mach mengikuti orb
      var w = mk('left:' + mx + 'px;top:' + my + 'px;width:0;height:0;border-radius:0');
      w.animate([{ transform:'translate(0,0) rotate(' + ph + ')' }, { transform:'translate(' + vx + 'px,' + vy + 'px) rotate(' + ph + ')' }], { duration:D, easing:E, fill:'forwards' });
      [14, -14].forEach(function(rot){
        mk('position:absolute;left:-110px;top:-.5px;width:110px;height:1px;transform-origin:100% 50%;opacity:0;background:linear-gradient(to left,var(--accent),transparent)', w)
          .animate([{ transform:'rotate(' + rot + 'deg) scaleX(.1)', opacity:0 }, { transform:'rotate(' + rot + 'deg) scaleX(1)', opacity:.55, offset:.25 }, { transform:'rotate(' + rot + 'deg) scaleX(.3)', opacity:.25, offset:.65 }, { transform:'rotate(' + rot + 'deg) scaleX(0)', opacity:0 }], { duration:D, easing:E, fill:'forwards' });
      });
      // 3) MENDARAT: orb berhenti di kanan tengah, denyut petunjuk memakai cincin yang sama
      fl.onfinish = function(){ orb.classList.remove('flying'); orb.classList.add('hint'); setTimeout(function(){ fx.textContent = ''; }, 500); };
    }, 560);
  }
  // pemicu utama: tombol "Lanjut". Cadangan: pengunjung scroll sendiri keluar dari thumbnail.
  function check(){
    if (started) return;
    if (p0 && p0.getBoundingClientRect().bottom < window.innerHeight * 0.5) { window.removeEventListener('scroll', check); charge(); }
  }
  window.addEventListener('scroll', check, { passive:true });
  if (btn) btn.addEventListener('click', charge);
  // coba scroll di thumbnail: tombol "Lanjut" menyentak halus, mengajak diklik
  ['wheel', 'touchmove'].forEach(function(ev){
    window.addEventListener(ev, function(){ if (started || !btn || !btn.offsetParent) return; btn.classList.remove('nudge'); void btn.offsetWidth; btn.classList.add('nudge'); }, { passive:true });
  });
})();

// aria-pressed mengikuti class "active" pada semua tab
(function(){
  document.querySelectorAll('.tabs button, .exp-tabs button').forEach(function(b){
    function sync(){ b.setAttribute('aria-pressed', String(b.classList.contains('active'))); }
    sync(); new MutationObserver(sync).observe(b, { attributes:true, attributeFilter:['class'] });
  });
})();

I18N.init();

// === Judul bagian aktif + scrollbar kanan ===
(function(){
  var de = document.documentElement, secs = [].slice.call(document.querySelectorAll('#hero,.sec')),
      title = document.getElementById('sectTitle'), sl = document.getElementById('slider'), th = document.getElementById('slThumb');
  if (!title || !sl || !th) return;
  de.classList.add('has-slider');
  var vh = function(){ return window.innerHeight; }, max = function(){ return Math.max(1, de.scrollHeight - vh()); };
  var cur = null, idle = 0, raf = 0, drag = null;
  function nameOf(s){ var h = s.querySelector('.sec-head h2'); return (s.id === 'hero' || !h) ? '' : h.textContent.trim(); }
  function update(){
    var H = sl.clientHeight, tH = Math.min(H, Math.max(40, H * vh() / de.scrollHeight));
    th.style.height = tH + 'px';
    th.style.transform = 'translateY(' + (window.scrollY / max() * (H - tH)) + 'px)';
    var act = null; secs.forEach(function(s){ var r = s.getBoundingClientRect(); if (r.top <= vh() * .4 && r.bottom > vh() * .4) act = s; });
    var hd = act && act.querySelector('.sec-head'), seen = hd && hd.getBoundingClientRect().bottom > 64;   // judul aslinya masih terlihat: pil disembunyikan agar tidak menimpa
    var t = (act && !seen) ? nameOf(act) : '';
    if (t !== cur){ cur = t; title.classList.remove('show'); setTimeout(function(){ title.textContent = cur; title.classList.toggle('show', !!cur); }, 140); }
  }
  function tick(){ if (!raf) raf = requestAnimationFrame(function(){ raf = 0; update(); }); }
  window.addEventListener('scroll', function(){ sl.classList.add('on'); clearTimeout(idle); idle = setTimeout(function(){ sl.classList.remove('on'); }, 900); tick(); }, {passive:true});
  window.addEventListener('resize', tick); window.addEventListener('load', tick); tick();
  th.addEventListener('pointerdown', function(e){ drag = {y:e.clientY, s:window.scrollY}; th.setPointerCapture(e.pointerId); sl.classList.add('drag'); e.preventDefault(); });
  th.addEventListener('pointermove', function(e){ if (!drag) return; if (e.pointerType === 'mouse' && !(e.buttons & 1)) { end(); return; }   // tombol tidak ditekan: drag dibatalkan, gerak kursor tidak boleh menggulir
    window.scrollTo({top: drag.s + (e.clientY - drag.y) * max() / Math.max(1, sl.clientHeight - th.offsetHeight), behavior:'instant'}); });
  function end(){ drag = null; sl.classList.remove('drag'); }
  th.addEventListener('pointerup', end); th.addEventListener('pointercancel', end); th.addEventListener('lostpointercapture', end); window.addEventListener('blur', end);
  sl.addEventListener('pointerdown', function(e){ if (e.target !== sl) return; var r = sl.getBoundingClientRect(); var ty = (e.clientY - r.top) / r.height * max(); if (window.Glide) Glide.toY(ty); else window.scrollTo({top: ty, behavior:'smooth'}); });
})();

/* Tentang: karya unggulan. Tiap poin bisa diketuk untuk membuka buktinya. Semua angka dibaca langsung dari halaman ini (tidak dikarang) */
window.AP = (function(){
  var sec = document.getElementById('cv'), bp = false, t = 0;
  var SEL = '.cv-card,.edu-item,.ap-q,.porto-item', st = { 1: 0, 2: 0, 3: 0 };
  function en(){ return document.documentElement.lang === 'en'; }
  function mode(){
    var st = document.querySelector('.stage'), low, lite;   // kelas lite/low diset sistem tier di panggung intro
    if (st) { low = st.classList.contains('low'); lite = st.classList.contains('lite'); }
    else { var m = navigator.deviceMemory || 8, c = navigator.hardwareConcurrency || 8; low = c <= 2 || m <= 2 || /Windows NT 6\.[01]/.test(navigator.userAgent); lite = low || m <= 4; }
    return en() ? (low ? 'Light' : lite ? 'Medium' : 'Full') : (low ? 'Ringan' : lite ? 'Sedang' : 'Penuh');
  }
  function loadText(){
    var n = performance.getEntriesByType && performance.getEntriesByType('navigation')[0], ms = n ? Math.round(n.domContentLoadedEventEnd) : 0;
    if (!ms && performance.timing && performance.timing.domContentLoadedEventEnd) ms = performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart;
    if (!ms || ms < 0) return '—';
    return ms < 1000 ? ms + ' ms' : (ms / 1000).toFixed(1).replace('.', en() ? '.' : ',') + ' s';
  }
  function libs(){ return Array.prototype.filter.call(document.scripts, function(s){ if (!s.src) return false; try { return new URL(s.src).origin !== location.origin; } catch (e) { return false; } }).length; }
  function cssStats(){
    var rules = 0, kf = 0;
    Array.prototype.forEach.call(document.styleSheets, function(ss){ try { Array.prototype.forEach.call(ss.cssRules, function(r){ rules++; if (r.type === 7) kf++; }); } catch (e) {} });
    return { rules: rules, kf: kf };
  }
  function avgWords(){
    var words = 0, sents = 0;
    Array.prototype.forEach.call(document.querySelectorAll('section p'), function(p){
      var tx = (p.textContent || '').trim(); if (!tx) return;
      tx.split(/[.!?]+(?:\s|$)/).forEach(function(x){ x = x.trim(); if (x.length > 2) { words += x.split(/\s+/).length; sents++; } });
    });
    return sents ? (words / sents).toFixed(1).replace('.', en() ? '.' : ',') : '—';
  }
  function label(){ /* dimatikan atas permintaan Wahyu: mode 04 tidak menampilkan angka ukuran (px) */ }
  function clearLabels(){ document.querySelectorAll('[data-dim]').forEach(function(el){ el.removeAttribute('data-dim'); }); }
  function applyBody(){
    var b = document.body, any = false;
    [1, 2, 3].forEach(function(p){
      b.classList.remove('m' + p + 'a'); b.classList.remove('m' + p + 'b');
      if (st[p]) { b.classList.add('m' + p + (st[p] === 1 ? 'a' : 'b')); any = true; }
    });
    b.classList.toggle('m-any', any);
    if (st[2] === 2) setTimeout(label, 140); else clearLabels();   // label ukuran dibaca setelah gaya baru terpasang
  }
  /* SEKAT: selalu terbuka. Tiap pasang punya satu sekat yang langsung berisi deskripsi.
     Bawaan (versi ketujuh): kalimat yang membawa kedua sisi pasangannya. Memilih satu sisi mengganti isinya dengan sisi itu; mengetuk lagi mengembalikan ke bawaan. */
  var PX = { 0: '50%', 1: '25%', 2: '75%' };   // posisi segitiga: tengah = bawaan (dua-duanya), kiri/kanan = sisi terpilih
  function slotEl(p){ return document.querySelectorAll('.ap-slot')[p - 1]; }
  function rowEl(p, side){ return document.querySelectorAll('.ap-row')[(p - 1) * 2 + (side === 1 ? 0 : 1)]; }
  function textFor(p, side){
    if (!side) { var d = slotEl(p) && slotEl(p).querySelector('.ap-def'); return d ? d.textContent.trim() : ''; }
    var li = rowEl(p, side), x = li && li.querySelector('.ap-d'); return x ? x.textContent.trim() : '';
  }
  function fillSlot(p, animate){
    var slot = slotEl(p); if (!slot) return;
    var side = st[p], body = slot.querySelector('.ap-slot-body'), view = body.querySelector('.ap-view-d'), li = side ? rowEl(p, side) : null;
    if (li) { var cs = getComputedStyle(li); slot.style.setProperty('--g1', cs.getPropertyValue('--g1')); slot.style.setProperty('--g2', cs.getPropertyValue('--g2')); }
    slot.style.setProperty('--px', PX[side]);
    slot.classList.toggle('open', !!side);   // open = garis berwarna menyala (ada sisi terpilih)
    function put(){ view.textContent = textFor(p, side); body.classList.remove('fade'); }
    clearTimeout(slot._ft);
    if (animate) { body.classList.add('fade'); slot._ft = setTimeout(put, 150); } else put();   // crossfade, tinggi tetap
  }
  function fillAll(animate){ [1, 2, 3].forEach(function(p){ fillSlot(p, animate); }); }
  function equalize(){
    // semua sekat memakai tinggi yang sama: diukur dari kalimat terpanjang (3 bawaan + 6 sisi) pada lebar saat ini
    var body = document.querySelector('.ap-slot-body'); if (!body) return;
    var holder = body.parentNode, w = holder.clientWidth; if (!w) return;
    var m = body.cloneNode(true); m.removeAttribute('style'); m.className = 'ap-slot-body';
    m.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;width:' + w + 'px;height:auto;min-height:0;margin:0';   // height:auto: tanpa ini ukuran lama (--sh) ikut terukur
    holder.appendChild(m);
    var v = m.querySelector('.ap-view-d'), max = 0;
    [1, 2, 3].forEach(function(p){ [0, 1, 2].forEach(function(s){ v.textContent = textFor(p, s); max = Math.max(max, m.offsetHeight); }); });
    holder.removeChild(m);
    document.querySelector('.ap-rows').style.setProperty('--sh', max + 'px');
  }
  function mark(p, side){
    [rowEl(p, 1), rowEl(p, 2)].forEach(function(r){
      var on = r.getAttribute('data-i') === String((p - 1) * 2 + side);
      r.classList.toggle('open', on); var q = r.querySelector('.ap-q'); q.setAttribute('aria-pressed', String(on)); q.setAttribute('aria-expanded', String(on));
    });
  }
  function toggle(btn){
    // tiga pasang saklar. Satu pilihan per pasang; ketiganya bisa ditumpuk. Sekat pasangannya mengikuti pilihan.
    if (!document.querySelector('.ap-rows').style.getPropertyValue('--sh')) equalize();   // pastikan tinggi seragam sudah terukur
    var li = btn.closest('.ap-row'), i = +li.getAttribute('data-i'), p = Math.ceil(i / 2), side = i % 2 ? 1 : 2;
    st[p] = (st[p] === side) ? 0 : side;
    mark(p, st[p]); fillSlot(p, true);
    if (st[p] && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} }   // getaran halus di HP
    applyBody();
  }
  function reset(){
    st = { 1: 0, 2: 0, 3: 0 };
    [1, 2, 3].forEach(function(p){ mark(p, 0); });
    fillAll(true); applyBody();
  }
  window.addEventListener('resize', function(){ clearTimeout(t); t = setTimeout(function(){ equalize(); if (st[2] === 2) label(); }, 150); });
  if ('MutationObserver' in window) new MutationObserver(function(){
    setTimeout(function(){ fillAll(false); equalize(); if (st[2] === 2) label(); }, 80);   // ganti bahasa: isi sekat dibaca ulang dari teks yang sudah diterjemahkan
  }).observe(document.documentElement, { attributes:true, attributeFilter:['lang'] });
  window.addEventListener('load', equalize); setTimeout(equalize, 400);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(equalize);
  fillAll(false); equalize();
  return { toggle: toggle, reset: reset };
})();

/* BAR NAVIGASI ATAS: semua nama bagian, yang aktif menyala. Muncul setelah intro; menggantikan pil judul */
(function(){
  var bar = document.getElementById('topBar'); if (!bar) return;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ITEMS = [['hero','Beranda','Home','Beranda','Home'],['cv','Tentang','About','Tentang','About'],['skill','Skill','Skills','Skill','Skills'],['porto','Portofolio','Portfolio','Porto','Work'],['tl','Pengalaman','Experience','Jejak','Path'],['exp','Kenali Lebih Jauh','Get to Know Me','Kenali','Know me'],['kontak','Kontak','Contact','Kontak','Contact']];
  var inner = document.createElement('div'); inner.className = 'tb-in'; var ind = document.createElement('i'); ind.className = 'tb-ind'; inner.appendChild(ind);
  var links = ITEMS.map(function(it, k){
    var a = document.createElement('a'); a.className = 'tb-a'; a.href = '#' + it[0]; a.setAttribute('data-id', it[0]);
    a.addEventListener('click', function(e){ e.preventDefault(); var s = document.getElementById(it[0]); if (s) { if (window.Glide) Glide.to(s); else s.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); } });
    inner.appendChild(a); return a;
  });
  bar.appendChild(inner);
  var current = null;
  function names(){
    var en = document.documentElement.lang === 'en', sh = window.matchMedia && matchMedia('(max-width: 640px)').matches;   // layar sempit: nama dipendekkan agar semuanya muat tanpa digeser
    links.forEach(function(a, k){ a.textContent = ITEMS[k][en ? (sh ? 4 : 2) : (sh ? 3 : 1)]; }); place();
  }
  function place(){
    var a = current && inner.querySelector('.tb-a[data-id="' + current + '"]'); if (!a) { ind.style.transform = 'translateX(0) scaleX(0)'; return; }
    var pad = parseFloat(getComputedStyle(a).paddingLeft) || 0;
    ind.style.transform = 'translateX(' + (a.offsetLeft + pad) + 'px) scaleX(' + (Math.max(0, a.offsetWidth - pad * 2) / 100) + ')';
  }
  function setActive(id){
    if (id === current) return; current = id;
    links.forEach(function(a){ var on = a.getAttribute('data-id') === id; a.classList.toggle('on', on); if (on) { a.setAttribute('aria-current', 'true'); a.classList.remove('lit'); void a.offsetWidth; a.classList.add('lit'); } else a.removeAttribute('aria-current'); });
    place();
  }
  var ticking = false, hold = false;   // hold: selama Glide berjalan, penanda langsung ke tujuan (tidak meloncat melewati tiap bagian)
  window.addEventListener('glide', function(e){ var d = e.detail || {}; if (d.state === 'start') { hold = true; if (d.id) setActive(d.id); } else { hold = false; onScroll(); } });
  function onScroll(){
    if (ticking || hold) return; ticking = true;
    requestAnimationFrame(function(){
      ticking = false; var vh = window.innerHeight, act = null;
      ITEMS.forEach(function(it){ var s = document.getElementById(it[0]); if (s && s.getBoundingClientRect().top <= vh * 0.4) act = it[0]; });
      setActive(act);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function(){ names(); });
  if ('MutationObserver' in window) new MutationObserver(names).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  names(); onScroll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
})();

/* GLIDE: satu-satunya gerak scroll untuk semua perpindahan bagian (bar atas, menu bulat, tombol tautan, tombol Lanjut, klik jalur slider).
   Menggantikan scrollIntoView bawaan browser yang melaju kencang di tengah lalu berhenti mendadak.
   Durasi mengikuti jarak, awal dan akhir lembut, tujuan baru di tengah jalan melanjutkan laju (tidak berhenti dulu), sentuhan pengguna langsung mengambil alih. */
(function(){
  var root = document.documentElement, reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raf = 0, on = false, curId = null, vel = 0, lastY = 0, lastT = 0;   // vel: kecepatan terakhir (px/ms), dipakai agar tujuan baru melanjutkan laju
  function maxY(){ return Math.max(0, root.scrollHeight - window.innerHeight); }
  function weak(){   // perangkat lemah: tier intro lite/low, atau Windows 7/8, atau <= 4 inti, atau <= 4 GB
    var st = document.querySelector('.stage'); if (st && (st.classList.contains('lite') || st.classList.contains('low'))) return true;
    var m = navigator.deviceMemory || 8, c = navigator.hardwareConcurrency || 8;
    return c <= 4 || m <= 4 || /Windows NT 6\.[01]/.test(navigator.userAgent);
  }
  function ease(t){ var s = .5 - .5 * Math.cos(Math.PI * t), c = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; return .6 * s + .4 * c; }
  function fire(state, id){ try { window.dispatchEvent(new CustomEvent('glide', { detail: { state: state, id: id || null } })); } catch (x) {} }
  function end(){ if (!on) return; cancelAnimationFrame(raf); on = false; root.style.scrollBehavior = ''; fire('end', curId); curId = null; }
  function run(y1, dur, id){
    var tgt = typeof y1 === 'function' ? y1 : null; if (tgt) y1 = tgt();   // tujuan berupa fungsi: posisi bagian dihitung ulang tiap frame, jadi bergesernya tata letak (font, gambar) saat meluncur tidak membuat mendarat di bagian lain
    y1 = Math.min(Math.max(0, y1), maxY());
    var y0 = window.scrollY, d = Math.abs(y1 - y0);
    if (d < 2) return;
    if (reduced) { root.style.scrollBehavior = 'auto'; window.scrollTo(0, y1); root.style.scrollBehavior = ''; return; }
    var resumed = on, v0 = on ? vel : 0, tPrev = on ? lastT : 0; if (on) cancelAnimationFrame(raf);
    on = true; curId = id || null; lastT = 0; root.style.scrollBehavior = 'auto';   // CSS global memakai scroll-behavior:smooth; matikan selama Glide agar tidak berebut
    fire('start', curId);
    var vh = window.innerHeight;
    if (!resumed && d > 2.5 * vh && weak()) {   // jauh + perangkat lemah: lewati isi di tengah (tak terbaca pada kecepatan itu), luncurkan 2,5 layar terakhir
      y0 = y1 - (y1 > y0 ? 1 : -1) * 2.5 * vh; d = 2.5 * vh; window.scrollTo(0, y0);
    }
    var T = dur || Math.round(Math.min(1300, 480 + 300 * Math.log(1 + d / vh))), t0 = tPrev || null;   // tujuan baru di tengah jalan: waktu dilanjutkan dari frame sebelumnya (tanpa satu frame diam)
    raf = requestAnimationFrame(function step(now){
      if (t0 === null) t0 = now;   // waktu dihitung dari frame pertama, bukan dari klik, supaya frame awal yang berat tidak memakan gerak
      var p = Math.min(1, (now - t0) / T), y;
      if (tgt) y1 = Math.min(Math.max(0, tgt()), maxY());
      if (resumed) { var p2 = p * p, p3 = p2 * p; y = y0 * (2 * p3 - 3 * p2 + 1) + v0 * T * (p3 - 2 * p2 + p) + y1 * (3 * p2 - 2 * p3); }   // Hermite: mulai dengan kecepatan lama, berakhir lembut di nol
      else y = y0 + (y1 - y0) * ease(p);
      y = Math.min(Math.max(0, y), maxY());
      if (lastT) vel = (y - lastY) / Math.max(1, now - lastT); lastY = y; lastT = now;
      window.scrollTo(0, y);
      if (p < 1) raf = requestAnimationFrame(step); else { on = false; root.style.scrollBehavior = ''; var i = curId; curId = null; fire('end', i); }
    });
  }
  window.Glide = {
    to: function(el, o){ if (el) run(function(){ return el.getBoundingClientRect().top + window.scrollY; }, o && o.dur, el.id); },
    toY: function(y, o){ run(y, o && o.dur, null); },
    cancel: end,
    get active(){ return on; }
  };
  ['wheel', 'touchstart', 'keydown'].forEach(function(ev){ window.addEventListener(ev, end, { passive: true, capture: true }); });
  // tautan # di dalam halaman (Lihat Portofolio, Langsung ke Kontak, Unduh/kembali, tombol Lanjut) ikut Glide
  document.addEventListener('click', function(e){
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute('href').slice(1), el = id && document.getElementById(id); if (!el) return;
    e.preventDefault();
    Glide.to(el, a.id === 'p0Scroll' ? { dur: 580 } : null);   // Lanjut: durasi sama dengan paging roda (intro > beranda)
    if (a.id === 'p0Scroll') setTimeout(function(){   // pengaman: tombol Lanjut sudah memudar, jadi bila halaman tetap di intro (scroll tidak bergerak) lompatkan langsung ke Hero
      if (!Glide.active && window.scrollY < 4) { var r = document.documentElement; r.style.scrollBehavior = 'auto'; window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY); r.style.scrollBehavior = ''; }
    }, 1600);
  });
})();

/* EKOSISTEM BELAJAR: tiga kolom akun. Ketuk memilih (ketuk lagi = kembali ke bawaan SCIENTECHN). Semua deskripsi ditumpuk di satu sel grid,
   jadi tinggi blok = teks terpanjang dan tidak ada loncatan; yang dianimasikan hanya opacity. */
(function(){
  var b = document.getElementById('stBlock'); if (!b) return;
  var cols = b.querySelectorAll('.st-col'), ds = b.querySelectorAll('.st-d');
  function show(i){
    ds.forEach(function(d, k){ var on = k === i; d.classList.toggle('on', on); d.setAttribute('aria-hidden', on ? 'false' : 'true'); });
    cols.forEach(function(x, k){ var on = k === i - 1; x.classList.toggle('open', on); x.setAttribute('aria-pressed', String(on)); });
  }
  cols.forEach(function(x, k){ x.addEventListener('click', function(){ show(x.classList.contains('open') ? 0 : k + 1); }); });
})();

/* KARTU PEMBUKA: pas satu frame, rapat. Semua ukuran isi (huruf, jarak, padding) dikali faktor --k yang dicari otomatis
   (pencarian biner) sampai tinggi isi persis sebesar frame layar. Jalan saat muat, ubah ukuran, ganti bahasa, dan setelah font siap. */
(function(){
  var c = document.querySelector('.cv-card-hl'); if (!c) return;
  var probe = document.createElement('div'); probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none';
  document.body.appendChild(probe);
  function fit(){
    var fr = probe.offsetHeight - 34; if (fr < 260) return;   // 34 px = tinggi bar atas
    if (window.innerWidth >= 700) fr = Math.min(fr, Math.max(740, window.innerWidth * .75));   // sama dengan batas --fr di CSS: layar lebar tapi sangat tinggi tidak menarik kartu setinggi layar
    c.setAttribute('data-fit', '');
    var fl = window.innerHeight < 420 ? .92 : .7, lo = fl, hi = 1.8, i, mid, old = c.style.minHeight;   // layar sangat pendek (HP landscape): huruf tidak dikecilkan di bawah ~13px (faktor .92), kartu boleh lebih tinggi dari layar dan digulir
    function hgt(k){ c.style.setProperty('--k', k); c.style.minHeight = '0'; var x = c.getBoundingClientRect().height; c.style.minHeight = old; return x; }
    for (i = 0; i < 14; i++){ mid = (lo + hi) / 2; if (hgt(mid) <= fr) lo = mid; else hi = mid; }
    var k = lo; while (hgt(k) > fr && k > fl) k -= .01;   // verifikasi akhir: turunkan selangkah sampai benar-benar muat (batas baris bisa bergeser sedikit)
    c.style.setProperty('--k', k);
  }
  var t; function later(){ clearTimeout(t); t = setTimeout(fit, 120); }
  fit(); window.addEventListener('resize', later); window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  if ('MutationObserver' in window) new MutationObserver(function(){ setTimeout(fit, 90); }).observe(document.documentElement, { attributes:true, attributeFilter:['lang'] });
})();

/* Galeri karya (putar tanpa ujung). Isi KARYA: id/en = [kategori, judul, deskripsi], img = gambar, link = alamat karya. */
(function(){
  var root=document.getElementById('gl'); if(!root) return;
  var soon=[[['Tujuan','Menyusul bersama karyanya.'],['Proses','Menyusul bersama karyanya.'],['Hasil','Menyusul bersama karyanya.']],[['Goal','Coming with the work.'],['Process','Coming with the work.'],['Result','Coming with the work.']]];
  function item(hue,c,ce,t,te,a,ae){return {hue:hue,id:[c,t,a,soon[0]],en:[ce,te,ae,soon[1]],img:'',link:''};}
  var KARYA=[{hue:'st',nolink:true,img:'',link:'',
      id:['Ekosistem belajar','SCIENTECHN','Belajar nggak harus satu cara.',[['Masalah','Tiap orang menyerap materi dengan cara yang berbeda.'],['Solusi','Saya merancang satu materi inti yang diolah menjadi tiga bentuk di tiga akun.'],['Hasil','Berjalan rutin 20 minggu dengan sekitar 90 konten.']]],
      en:['Learning ecosystem','SCIENTECHN','Learning is not one-size-fits-all.',[['Problem','People absorb the same lesson in different ways.'],['Solution','I designed one core lesson that becomes three formats across three accounts.'],['Result','Running steadily for 20 weeks with about 90 pieces of content.']]]},
    item('orange','Desain grafis','Graphic design','Poster','Posters','Bikin orang berhenti menggulir.','Made to stop the scroll.'),
    item('blue','Identitas visual','Visual identity','Logo','Logos','Satu tanda, langsung dikenali.','One mark, instantly known.'),
    item('purple','Video','Video','Video dan film','Video and film','Dari naskah sampai layar.','From script to screen.'),
    item('teal','Olah foto','Photo editing','Edit foto','Photo edits','Foto biasa, cerita baru.','Same photo, new story.'),
    item('rose','Cetak','Print','Stiker','Stickers','Kecil, nempel, diingat.','Small, sticky, remembered.')];
  var TAGS=[[['Animasi','Materi belajar','Konten'],['Animation','Learning material','Content']],
    [['Desain grafis','Tipografi','Layout'],['Graphic design','Typography','Layout']],
    [['Identitas','Vektor'],['Identity','Vector']],
    [['Editor video','Cerita'],['Video editing','Story']],
    [['Retouch','Warna'],['Retouch','Color']],
    [['Ilustrasi','Cetak'],['Illustration','Print']]];
  var t=root.querySelector('.gl-track'), num=root.querySelector('.gl-n'), more=root.querySelector('.gl-more'), N=KARYA.length, L=KARYA.slice();
  while(N>1&&L.length<12) L=L.concat(KARYA);
  var M=L.length, cur=0, old=[], x0=null, y0=0, dx=0, moved=false;
  var S=L.map(function(){var s=document.createElement('article'); s.className='gl-slide'; t.appendChild(s); return s;});
  function fill(){var en=document.documentElement.lang==='en';
    S.forEach(function(s,i){var w=L[i], x=w[en?'en':'id'];
      s.innerHTML='<div class="gl-card h-'+w.hue+'"><div class="gl-art">'+(w.img?'<img draggable="false" alt="'+x[1]+'" src="'+w.img+'">':'<b>'+x[1]+'</b>')+'</div><div class="gl-tx"><p class="gl-cat">'+x[0]+'</p><h3>'+x[1]+'</h3><p>'+x[2]+'</p><ul class="gl-pills">'+TAGS[i%N][en?1:0].map(function(g){return '<li>'+g+'</li>';}).join('')+'</ul>'+(w.nolink&&!w.link?'<span class="gl-btn off gl-hp">'+(en?'Link coming soon':'Link menyusul')+'</span>':w.link?'<a class="gl-btn" target="_blank" rel="noopener" draggable="false" href="'+w.link+'">'+(en?'View work':'Lihat karya')+'</a>':'<span class="gl-btn off">'+(en?'Coming soon':'Segera hadir')+'</span>')+'</div></div>';});
    shown=-1; place();}
  // Gerak roda: posisi pecahan + pegas tanpa pantulan. Sisi dibentuk oleh "jendela" tetap (clip-path).
  var GAP=12, pos=0, tg=0, v=0, p0=0, lx=0, lt=0, fl=0, last=0, run=false, shown=-1;
  function mod(n,m){return ((n%m)+m)%m;}
  function rounded(pt,r){var n=pt.length, d='';
    for(var i=0;i<n;i++){var c=pt[i], a=pt[(i+n-1)%n], b=pt[(i+1)%n];
      var u=function(o){var dx=o[0]-c[0], dy=o[1]-c[1], l=Math.hypot(dx,dy)||1, m=Math.min(r,l/2); return [c[0]+dx/l*m, c[1]+dy/l*m];};
      var s=u(a), e=u(b); d+=(i?'L':'M')+s[0]+' '+s[1]+'Q'+c[0]+' '+c[1]+' '+e[0]+' '+e[1];}
    return d+'Z';}
  function frame(){var W=t.clientWidth, H=t.clientHeight, w=S[0].offsetWidth; if(!W||!H) return;
    }
  function place(){var w=S[0].offsetWidth||220, h=(S[0].offsetHeight||360)-92;
    S.forEach(function(s,i){var p=mod(i-pos,M); if(p>M/2) p-=M;
      var a=Math.abs(p), q=Math.min(a,1), sg=p<0?-1:1;
      s.style.transform='translateX('+(p*(w+GAP)-sg*q*5)+'px) perspective(900px) rotateY('+(-sg*q*18)+'deg) scale(1,'+(1+Math.pow(q,6)*92/h)+')';
      s.style.visibility=a<2?'visible':'hidden';
      s.style.setProperty('--side',q);});
    var c=mod(Math.round(pos),M); if(c!==shown){shown=cur=c; draw();}}
  function draw(){var c=cur%N;
    S.forEach(function(s,i){var on=i===cur; s.classList.toggle('on',on); s.setAttribute('aria-hidden',!on);
      var l=s.querySelector('a'); if(l) l.tabIndex=on?0:-1;});
    num.setAttribute('aria-label',(c+1)+' / '+N);
    num.innerHTML=KARYA.map(function(_,i){return '<i'+(i===c?' class="on"':'')+'></i>';}).join('');
    more.innerHTML=KARYA[c][document.documentElement.lang==='en'?'en':'id'][3].map(function(r){return '<div><b>'+r[0]+'</b><p>'+r[1]+'</p></div>';}).join('');
    frame();}
  function tick(now){var dt=Math.min(.032,(now-last)/1000||.016); last=now;
    if(x0!==null){run=false; return;}
    v+=(70*(tg-pos)-16.7*v)*dt; pos+=v*dt;
    if(Math.abs(tg-pos)<.001&&Math.abs(v)<.01){pos=tg; v=0; run=false;}
    place(); if(run) requestAnimationFrame(tick);}
  function move(){ if(matchMedia('(prefers-reduced-motion: reduce)').matches){pos=tg; place(); return;}
    if(!run){run=true; last=performance.now(); requestAnimationFrame(tick);}}
  function go(k){tg=Math.round(tg)+k; move();}
  root.querySelector('.gl-prev').onclick=function(){go(-1);};
  root.querySelector('.gl-next').onclick=function(){go(1);};
  t.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(-1); if(e.key==='ArrowRight')go(1);});
  t.addEventListener('pointerdown',function(e){if(e.button)return; x0=lx=e.clientX; y0=e.clientY; p0=pos; moved=false; fl=0; lt=e.timeStamp; v=0;});
  addEventListener('pointermove',function(e){if(x0===null)return; dx=e.clientX-x0;
    if(!moved&&(Math.abs(dx)<9||Math.abs(dx)<Math.abs(e.clientY-y0)))return;
    moved=true; var w=S[0].offsetWidth+GAP, dt=(e.timeStamp-lt)/1000; if(dt>0) fl=-(e.clientX-lx)/w/dt;
    lx=e.clientX; lt=e.timeStamp; pos=p0-dx/w; place();});
  function end(e){if(x0===null)return; x0=null;
    if(moved){ if(e.timeStamp-lt>90) fl=0; v=Math.max(-5,Math.min(5,fl)); tg=Math.round(pos+v*.18); }
    else tg=Math.round(tg);
    move();}
  addEventListener('pointerup',end); addEventListener('pointercancel',end);
  t.addEventListener('click',function(e){if(moved){e.preventDefault(); moved=false; return;}
    var s=e.target.closest('.gl-slide'); if(s&&!s.classList.contains('on')){e.preventDefault(); var k=mod(S.indexOf(s)-Math.round(pos),M); if(k>M/2) k-=M; go(k);}},true);
  if(window.ResizeObserver) new ResizeObserver(function(){frame(); place();}).observe(t);
  new MutationObserver(fill).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  fill();
})();
