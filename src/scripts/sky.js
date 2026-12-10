// The visitor's sky. Sets data-sky / data-time / data-season / data-dark on <html> and draws weather on one canvas.
//
// Live, as far as it can be: /api/sky gives the visitor's city-level location (Vercel IP headers) and the
// current weather there (MET Norway): sky type, cloud cover, rain or snow per hour, wind, temperature.
// The sun's real position for that place and moment sets dawn, day, golden hour, dusk and night, and moves the
// sun or moon glow across the sky. Season comes from month and hemisphere. Weather refreshes every 15 minutes,
// the sun every minute; every change eases in.
// Fallbacks, in order: the last sky this browser saw (kept 3 hours), then the visitor's clock and time zone.
// Preview any mix: ?sky=rain|snow|clear|cloudy|fog|storm&time=dawn|day|golden|dusk|night&season=spring|summer|autumn|winter

const root = document.documentElement;
const q = new URLSearchParams(location.search);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const R = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- sun position (after Vladimir Agafonkin's SunCalc, BSD) ----
const rad = Math.PI / 180, J2000 = 2451545;
function sunPos(date, lat, lon) {
  const d = date / 864e5 - 0.5 + 2440588 - J2000;
  const M = rad * (357.5291 + 0.98560028 * d);
  const C = rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  const L = M + C + rad * 102.9372 + Math.PI;
  const e = rad * 23.4397;
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const ra = Math.atan2(Math.sin(L) * Math.cos(e), Math.cos(L));
  const lw = rad * -lon, phi = rad * lat;
  const H = rad * (280.16 + 360.9856235 * d) - lw - ra;
  const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi)); // from south, west positive
  return { alt: alt / rad, az: (az / rad + 180) % 360, morning: Math.sin(H) < 0 }; // az: 0 = north, 90 = east
}
// moon phase: 0 new, 0.5 full
const moonPhase = (date) => (((date / 864e5 - 10962.76) / 29.530588853) % 1 + 1) % 1; // days since the new moon of 6 Jan 2000, 18:14 UTC

// ---- time zone hints for the fallback ----
const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } })();
const southTz = /^(Australia|Antarctica)\/|Pacific\/(Auckland|Fiji|Chatham)|America\/(Argentina|Sao_Paulo|Santiago|Montevideo|Asuncion|La_Paz|Lima)|Africa\/(Johannesburg|Maputo|Harare|Windhoek|Lusaka|Gaborone)|Indian\/(Mauritius|Reunion)/.test(tz);
function seasonOf(lat) {
  const m = new Date().getMonth(), south = lat != null ? lat < 0 : southTz;
  if (lat != null && Math.abs(lat) < 12) return [5, 6, 7, 8].includes(m) && !south ? 'spring' : 'summer'; // near the equator: green rains or warm
  const n = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][m];
  return south ? { winter: 'summer', summer: 'winter', spring: 'autumn', autumn: 'spring' }[n] : n;
}
function clockPhase() {
  const h = new Date().getHours() + new Date().getMinutes() / 60;
  return h < 5 ? 'night' : h < 6.2 ? 'dusk' : h < 8 ? 'dawn' : h < 16.5 ? 'day' : h < 18 ? 'golden' : h < 19.3 ? 'dusk' : 'night';
}

// ---- state ----
let wx = null; // last weather from /api/sky
try { const c = JSON.parse(localStorage.getItem('sky') || 'null'); if (c && Date.now() - c.t < 3 * 36e5) wx = c.wx; } catch {}

function phaseAndSun() {
  if (wx && wx.lat != null && wx.lon != null) {
    const s = sunPos(Date.now(), wx.lat, wx.lon);
    const time = s.alt < -10 ? 'night' : s.alt < -1 ? 'dusk' : s.alt < 9 ? (s.morning ? 'dawn' : 'golden') : 'day';
    // glow position: east on the left, west on the right; higher sun sits higher
    const x = clamp(50 + ((s.az - 180) / 90) * 40, 6, 94), y = clamp(92 - s.alt * 1.5, 6, 92);
    return { time, x, y };
  }
  const time = clockPhase();
  return { time, x: time === 'dawn' ? 12 : time === 'golden' ? 88 : 80, y: time === 'day' ? 8 : 88 };
}

function apply() {
  const { time, x, y } = phaseAndSun();
  const sky = q.get('sky') || (wx && wx.sky) || 'cloudy';
  const t = q.get('time') || time;
  root.dataset.sky = sky;
  root.dataset.time = t;
  root.dataset.season = q.get('season') || seasonOf(wx && wx.lat);
  if (t === 'night' || t === 'dusk') root.dataset.dark = ''; else delete root.dataset.dark;
  root.style.setProperty('--sun-x', x + '%');
  root.style.setProperty('--sun-y', (t === 'night' ? 16 : y) + '%');
  // how many of the drifting clouds show, from live cloud cover
  const cover = wx && wx.cloud != null && !q.get('sky') ? wx.cloud / 100 : { clear: .15, cloudy: .75, rain: .95, storm: 1, snow: .85, fog: .6 }[sky];
  document.querySelectorAll('.cloud.wind').forEach((c, i, all) => c.classList.toggle('off', i >= Math.max(1, Math.round(cover * all.length))));
  // clouds move with the wind (eased, no jump)
  const rate = wx && wx.wind != null ? clamp(.6 + wx.wind / 6, .6, 2.4) : 1;
  document.querySelectorAll('.cloud.wind').forEach((c) => c.getAnimations().forEach((a) => a.updatePlaybackRate ? a.updatePlaybackRate(rate) : (a.playbackRate = rate)));
  const note = document.getElementById('skyNote');
  if (note && wx && wx.city) note.textContent = `your sky · ${wx.city}${wx.temp != null ? ' · ' + wx.temp + '°' : ''}`;
  setParticles();
}

async function load() {
  try {
    const r = await fetch('/api/sky', { cache: 'no-store' });
    const j = r.ok ? await r.json() : null;
    if (j && j.lat != null) {
      wx = j.ok ? j : { ...(wx || {}), lat: j.lat, lon: j.lon, city: j.city }; // location without weather still gives the real sun
      try { localStorage.setItem('sky', JSON.stringify({ t: Date.now(), wx })); } catch {}
    }
  } catch {}
  apply();
}

// ---- particles: one canvas, sprites drawn once, motion scaled by real elapsed time ----
const cv = document.getElementById('wx');
const cx = cv.getContext('2d', { alpha: true });
let W = 0, H = 0, DPR = 1;
// the back canvas draws at 1x (soft weather behind the page doesn't need more); the front one up to 1.5x
function size() { DPR = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; cv.width = W; cv.height = H; cx.setTransform(1, 0, 0, 1, 0, 0); }
size();
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 120); });

function sprite(w, h, draw) { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; const g = c.getContext('2d'); g.scale(2, 2); draw(g); return c; }
const flake = sprite(16, 16, (g) => { const r = g.createRadialGradient(8, 8, 0, 8, 8, 8); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.45, 'rgba(255,255,255,.85)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 16, 16); });
const starDot = sprite(10, 10, (g) => { const r = g.createRadialGradient(5, 5, 0, 5, 5, 5); r.addColorStop(0, 'rgba(255,248,224,1)'); r.addColorStop(.35, 'rgba(255,240,210,.6)'); r.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = r; g.fillRect(0, 0, 10, 10); });
const petal = (col) => sprite(16, 12, (g) => { g.fillStyle = col; g.beginPath(); g.ellipse(8, 6, 7, 4.2, 0, 0, 6.283); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(6, 5, 3, 1.6, -.3, 0, 6.283); g.fill(); });
const leaf = (col) => sprite(18, 12, (g) => { g.fillStyle = col; g.beginPath(); g.moveTo(1, 6); g.quadraticCurveTo(9, -2, 17, 6); g.quadraticCurveTo(9, 14, 1, 6); g.fill(); g.strokeStyle = 'rgba(80,30,20,.35)'; g.lineWidth = .8; g.beginPath(); g.moveTo(2, 6); g.lineTo(16, 6); g.stroke(); });
const petals = ['#f4b8cf', '#f8d6e4', '#efc6e6'].map(petal), leaves = ['#d98a4e', '#c4643f', '#e0ad57', '#b8577a'].map(leaf);

let idle = false, parts = [], stars = [], moon = null, fade = 0, fadeTo = 1, kindNow = '', flashAt = 0;
function setParticles() {
  const sky = root.dataset.sky, season = root.dataset.season, dark = 'dark' in root.dataset, small = W < 700 ? .55 : 1;
  const mmh = wx && wx.precip != null && !q.get('sky') ? wx.precip : null;
  let kind = '', n = 0;
  if (sky === 'rain' || sky === 'storm') { kind = 'rain'; n = sky === 'storm' ? 190 : mmh != null ? clamp(50 + mmh * 45, 50, 220) : 110; }
  else if (sky === 'snow') { kind = 'snow'; n = mmh != null ? clamp(60 + mmh * 50, 60, 200) : 110; }
  else if (season === 'spring') { kind = 'petal'; n = 18; } else if (season === 'autumn') { kind = 'leaf'; n = 16; }
  n = Math.round(n * small * quality);
  const wind = wx && wx.wind != null ? wx.wind : 3;
  const key = kind + n + wind + dark;
  if (key !== kindNow) {
    kindNow = key;
    // a share of everything falls in FRONT of the page, and can land on the headings
    const share = kind === 'rain' ? .2 : kind === 'snow' ? .4 : .45;
    const make = () => {
      const front = Math.random() < share;
      return kind === 'rain' ? { x: R(-.2, 1.2) * W, y: R(-1, 1) * H, v: R(9, 15), l: R(12, 26), a: Math.random() < .5 ? 0 : 1, front }
        : kind === 'snow' ? { x: R(0, W), y: R(-1, 1) * H, v: R(.5, 1.4), r: front ? R(3.5, 7.5) : R(2.5, 6), p: R(0, 6.28), front }
        : { x: R(0, W), y: R(-1, 1) * H, v: R(.5, 1.2), p: R(0, 6.28), rot: R(0, 6.28), s: front ? R(1, 1.4) : R(.8, 1.15), img: (kind === 'petal' ? petals : leaves)[Math.floor(R(0, kind === 'petal' ? 3 : 4))], front };
    };
    parts = Array.from({ length: n }, make); parts.kind = kind; parts.slant = clamp(.1 + wind / 25, .1, .6);
    landed.length = 0; splashes.length = 0;
    fade = 0; fadeTo = 1;
  }
  const starry = dark && sky !== 'rain' && sky !== 'storm' && sky !== 'fog';
  if (starry && !stars.length) stars = Array.from({ length: Math.round(120 * small) }, () => ({ x: R(0, W), y: R(0, H * .85), r: R(.6, 1.8), p: R(0, 6.28), s: R(.4, 1.6) }));
  if (!starry) stars = [];
  const ph = q.has('moon') ? +q.get('moon') : moonPhase(Date.now()), litFrac = ph <= .5 ? ph * 2 : (1 - ph) * 2;
  moon = root.dataset.time === 'night' && (sky === 'clear' || sky === 'cloudy') && litFrac > .06 ? ph : null; // no moon to see around new moon
  flashAt = sky === 'storm' ? performance.now() + R(4000, 9000) : 0;
  // nothing to draw (a clear day in summer or winter): take the canvases out so they cost nothing
  idle = !parts.kind && !stars.length && moon == null;
  cv.style.display = idle ? 'none' : ''; if (front) front.style.display = parts.kind ? '' : 'none';
  if (calm) { draw(16.7); }
}

// ---- headings things can land on: a height map of each heading's real letter tops ----
// Each big script heading is drawn once into a small offscreen canvas with the same font, and for every
// column of pixels we keep the topmost inked row. Falling things stop there, so snow sits on the letters.
const front = document.getElementById('wxFront');
const fx = front ? front.getContext('2d') : null;
function fsize() { if (!front) return; front.width = W * DPR; front.height = H * DPR; fx.setTransform(DPR, 0, 0, DPR, 0, 0); }
fsize(); addEventListener('resize', () => { clearTimeout(rt2); rt2 = setTimeout(() => { fsize(); buildShelves(); }, 160); });
let rt2;
const shelves = []; // { el, map: Int16Array (top offset per css px, -1 = empty), w, rect, on }
const shelfIO = new IntersectionObserver((es) => es.forEach((e) => { const s = shelves.find((x) => x.el === e.target); if (s) s.on = e.isIntersecting; }));
function heightMap(el) {
  const cs = getComputedStyle(el), r = el.getBoundingClientRect();
  const w = Math.ceil(r.width), h = Math.ceil(r.height); if (!w || !h || w > 4000) return null;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true });
  const fs = parseFloat(cs.fontSize);
  g.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`; g.fillStyle = '#000'; g.textBaseline = 'alphabetic';
  const text = el.textContent.trim(); const m = g.measureText(text);
  const lh = parseFloat(cs.lineHeight) || fs * 1.1, pl = parseFloat(cs.paddingLeft) || 0, pt = parseFloat(cs.paddingTop) || 0;
  if (m.width > w + 4) return null; // wraps onto more lines: skip
  const asc = m.fontBoundingBoxAscent || fs * .8, desc = m.fontBoundingBoxDescent || fs * .25;
  // where the browser actually put the text inside the box
  const range = document.createRange(); range.selectNodeContents(el); const tr = range.getBoundingClientRect();
  const x = tr.width ? tr.left - r.left + (tr.width - m.width) / 2 : pl;
  const base = tr.height ? tr.top - r.top + (tr.height - (asc + desc)) / 2 + asc : pt + (lh - (asc + desc)) / 2 + asc;
  g.fillText(text, x, base);
  const d = g.getImageData(0, 0, w, h).data, map = new Int16Array(w).fill(-1);
  for (let col = 0; col < w; col++) for (let row = 0; row < h; row++) if (d[(row * w + col) * 4 + 3] > 120) { map[col] = row; break; }
  return { map, w };
}
function buildShelves() {
  shelves.forEach((s) => shelfIO.unobserve(s.el)); shelves.length = 0;
  document.querySelectorAll('.sec-head .script, .hero-title > span, .page-title, .feature-text .script, .contact .script, .pk-name').forEach((el) => {
    const hm = heightMap(el); if (!hm) return;
    shelves.push({ el, ...hm, depth: new Float32Array(hm.w), rect: null, on: false }); shelfIO.observe(el);
  });
}
if (front) (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(buildShelves, 300));
const landed = [], splashes = [];
// front flakes and leaves often start above a heading on screen, so some of them land on it
function frontX() {
  if (Math.random() < .55) { const on = shelves.filter((s) => s.rect); if (on.length) { const s = on[Math.floor(Math.random() * on.length)]; return s.rect.left + Math.random() * s.w; } }
  return R(0, W);
}
function shelfHit(x, y0, y1) {
  for (const s of shelves) {
    if (!s.on || !s.rect) continue;
    let col = Math.round(x - s.rect.left); if (col < -2 || col >= s.w + 2) continue;
    // catch on the nearest letter edge within a couple of pixels
    let top = -1, best = col;
    for (let c = Math.max(0, col - 2); c <= Math.min(s.w - 1, col + 2); c++) if (s.map[c] >= 0 && (top < 0 || s.map[c] < top)) { top = s.map[c]; best = c; }
    if (top < 0) continue; col = best;
    const yy = s.rect.top + top;
    if (y0 <= yy && y1 >= yy) return { s, col, top };
  }
  return null;
}
let moonSprite = null, moonKey = '';
function drawMoon(ph) {
  const x = W * .74, y = H * .16, r = Math.round(Math.min(W, H) * .028 + 8);
  const key = r + ':' + ph.toFixed(3);
  if (key !== moonKey) { // draw the lit part once into its own little canvas; the dark side is cut away, so the sky shows through
    moonKey = key; const S = r * 2 + 4; moonSprite = sprite(S, S, (g) => {
      const c = S / 2; g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(c, c, r, 0, 6.283); g.fill();
      const wax = ph < .5, lit = wax ? ph * 2 : (1 - ph) * 2, k = Math.cos(lit * Math.PI);
      g.globalCompositeOperation = 'destination-out'; g.beginPath();
      g.arc(c, c, r + .5, Math.PI / 2, -Math.PI / 2, !wax);
      g.ellipse(c, c, (r + .5) * Math.abs(k), r + .5, 0, -Math.PI / 2, Math.PI / 2, (k > 0) === wax ? false : true);
      g.fill();
    });
  }
  cx.globalAlpha = .28; cx.drawImage(starDot, x - r * 4, y - r * 4, r * 8, r * 8);
  cx.globalAlpha = 1; cx.drawImage(moonSprite, x - r - 2, y - r - 2, r * 2 + 4, r * 2 + 4);
}

let last = 0, raf = 0;
// quality guard: if this device can't keep up (frames slower than ~20 ms on average), draw less
let quality = (navigator.hardwareConcurrency || 8) <= 4 ? .6 : 1, slow = 0, sampled = 0;
const fixedQuality = q.has('fullfx'); // for testing on slow machines
function guard(dt) {
  if (fixedQuality) return;
  sampled++; if (dt > 20) slow++;
  if (sampled >= 90) {
    if (slow > 30 && quality > .3) { quality = Math.max(.3, quality * .6); parts.length = Math.round(parts.length * .6); stars.length = Math.round(stars.length * .6); }
    sampled = 0; slow = 0;
  }
}
function drawParts(ctx, isFront, k) {
  const PR = isFront ? DPR : 1;
  const kind = parts.kind;
  if (kind === 'rain') {
    const dark = 'dark' in root.dataset, sl = parts.slant;
    ctx.lineWidth = isFront ? 1.5 : 1.2; ctx.lineCap = 'round'; ctx.strokeStyle = dark ? '#c9d2ff' : '#4d5a9c';
    for (const band of [0, 1]) {
      ctx.globalAlpha = (band ? .5 : .28) * fade * (isFront ? .8 : 1); ctx.beginPath();
      for (const o of parts) {
        if (o.front !== isFront || o.a !== band) continue;
        const y0 = o.y; o.y += o.v * k; o.x -= o.v * sl * k;
        if (isFront) { const hit = shelfHit(o.x, y0, o.y); if (hit) { if (splashes.length < 40) splashes.push({ x: o.x, y: hit.s.rect.top + hit.top, s: hit.s, col: hit.col, t: 0 }); o.y = R(-60, -10); o.x = R(0, 1.25) * W; continue; } }
        if (o.y > H + 30) { o.y = R(-60, -10); o.x = R(0, 1.25) * W; }
        ctx.moveTo(o.x, o.y); ctx.lineTo(o.x + o.l * sl, o.y - o.l);
      }
      ctx.stroke();
    }
  } else if (kind === 'snow') {
    ctx.globalAlpha = .9 * fade;
    for (const o of parts) {
      if (o.front !== isFront) continue;
      const y0 = o.y; o.p += .012 * k; o.y += o.v * k; o.x += Math.sin(o.p) * .5 * k;
      if (isFront) { const hit = shelfHit(o.x, y0 + o.r * .5, o.y + o.r * .5); if (hit) { const d = hit.s.depth, rr = Math.round(o.r * 1.6); for (let c = -rr; c <= rr; c++) { const j = hit.col + c; if (j >= 0 && j < d.length && hit.s.map[j] >= 0) d[j] = Math.min(4.5, d[j] + o.r * .32 * (1 - Math.abs(c) / (rr + 1))); } o.y = -8; o.x = frontX(); continue; } }
      if (o.y > H + 8) { o.y = -8; o.x = o.front ? frontX() : R(0, W); }
      ctx.drawImage(flake, o.x - o.r, o.y - o.r, o.r * 2, o.r * 2);
    }
  } else if (kind) {
    ctx.globalAlpha = (isFront ? .9 : .8) * fade;
    for (const o of parts) {
      if (o.front !== isFront) continue;
      const y0 = o.y; o.p += .015 * k; o.rot += .01 * k; o.y += o.v * k; o.x += (Math.sin(o.p) * 1.1 + .25) * k;
      if (isFront) { const hit = shelfHit(o.x, y0 + 3, o.y + 3); if (hit && landed.length < 24) { landed.push({ kind: 'leaf', s: hit.s, col: hit.col, dy: -3, img: o.img, sc: o.s, rot: R(-.25, .25), life: R(150, 320), t: 0 }); o.y = -12; o.x = R(-50, W); continue; } }
      if (o.y > H + 12) { o.y = -12; o.x = R(-50, W); }
      const sx = o.s, sy = o.s * (.55 + Math.sin(o.p * 2) * .3), c = Math.cos(o.rot), sn = Math.sin(o.rot);
      ctx.setTransform(PR * c * sx, PR * sn * sx, -PR * sn * sy, PR * c * sy, PR * o.x, PR * o.y);
      ctx.drawImage(o.img, -8, -6, 16, 12);
    }
    ctx.setTransform(PR, 0, 0, PR, 0, 0);
  }
}
function drawFront(k) {
  if (!fx) return;
  fx.clearRect(0, 0, W, H);
  if (!parts.kind) return;
  for (const s of shelves) s.rect = s.on ? s.el.getBoundingClientRect() : null;
  drawParts(fx, true, k);
  // snow caps: a soft white rim along the letter tops that builds up and slowly melts
  if (parts.kind === 'snow' || shelves.some((s) => s.snowy)) {
    fx.globalAlpha = .92 * fade; fx.fillStyle = '#ffffff';
    for (const s of shelves) {
      const d = s.depth; let any = false;
      if (!s.rect) { continue; }
      fx.beginPath();
      for (let c = 0; c < d.length; c++) {
        if (d[c] <= .25) continue;
        d[c] -= .0018 * k; any = true;
        fx.rect(s.rect.left + c, s.rect.top + s.map[c] - d[c] + .6, 1.05, d[c]);
      }
      if (any) fx.fill();
      s.snowy = any;
    }
  }
  // things resting on the letters: snow melts away, petals and leaves rest, then slide off and fall
  for (let i = landed.length - 1; i >= 0; i--) {
    const L = landed[i]; L.t += k;
    if (!L.s.rect) { if (L.t > L.life) landed.splice(i, 1); continue; }
    const x = L.s.rect.left + L.col, y = L.s.rect.top + L.s.map[L.col] + L.dy;
    if (L.kind === 'snow') {
      const a = L.t < 20 ? 1 : clamp(1 - (L.t - L.life * .7) / (L.life * .3), 0, 1);
      if (a <= 0) { landed.splice(i, 1); continue; }
      fx.globalAlpha = .95 * a * fade; fx.drawImage(flake, x - L.r, y - L.r * .7, L.r * 2, L.r * 1.4);
    } else {
      if (L.t > L.life) { // slide off and drop back into the air
        const o = parts.find((p) => p.front && p.y < 0); if (o) { o.x = x; o.y = y; }
        landed.splice(i, 1); continue;
      }
      fx.globalAlpha = .92 * fade;
      const c = Math.cos(L.rot), sn = Math.sin(L.rot), sc = L.sc;
      fx.setTransform(DPR * c * sc, DPR * sn * sc, -DPR * sn * sc * .6, DPR * c * sc * .6, DPR * x, DPR * y);
      fx.drawImage(L.img, -8, -6, 16, 12); fx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
  }
  // rain splashes: two tiny droplets that hop off the letter
  if (splashes.length) {
    fx.strokeStyle = 'dark' in root.dataset ? '#dfe4ff' : '#4d5a9c'; fx.lineWidth = 1;
    for (let i = splashes.length - 1; i >= 0; i--) {
      const S = splashes[i]; S.t += k; if (S.t > 14 || !S.s.rect) { splashes.splice(i, 1); continue; }
      const x = S.s.rect.left + S.col, y = S.s.rect.top + S.s.map[S.col], u = S.t / 14;
      fx.globalAlpha = (1 - u) * .7 * fade; fx.beginPath();
      fx.arc(x - 4 * u, y - 5 * Math.sin(u * Math.PI), 1, 0, 6.283); fx.moveTo(x + 4 * u + 1, y); fx.arc(x + 4 * u, y - 5 * Math.sin(u * Math.PI), 1, 0, 6.283);
      fx.stroke();
    }
  }
  fx.globalAlpha = 1;
}
function draw(dtMs) {
  const k = dtMs / 16.667; // frames' worth of movement, so speed is the same at 60, 90 or 120 Hz
  cx.clearRect(0, 0, W, H);
  fade += (fadeTo - fade) * Math.min(1, .04 * k);
  for (const s of stars) { s.p += .02 * s.s * k; cx.globalAlpha = (.45 + Math.sin(s.p) * .35) * fade; const d = s.r * 4; cx.drawImage(starDot, s.x - d / 2, s.y - d / 2, d, d); }
  if (moon != null) { cx.globalAlpha = 1; drawMoon(moon); }
  drawParts(cx, false, k);
  cx.globalAlpha = 1;
  drawFront(k);
}
function loop(t) {
  const dt = last ? Math.min(t - last, 50) : 16.7; last = t;
  if (!idle) { draw(dt); if (!document.hidden) guard(dt); }
  if (flashAt && t > flashAt) { const f = document.querySelector('.wx-flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); flashAt = t + R(7000, 15000); }
  raf = requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); last = 0; if (!document.hidden && !calm) raf = requestAnimationFrame(loop); });

apply();
requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('sky-ready')));
if (!calm) raf = requestAnimationFrame(loop);
load();
setInterval(apply, 60e3);   // the sun keeps moving
setInterval(load, 15 * 60e3); // fresh weather
