bindText(); setupMenu(); setupReply();
{ // split the date line into letters so each one can animate
  const w = $('.title .when'), text = w.textContent.replace(/\s+/g, ' ').trim(); w.setAttribute('role', 'img'); w.setAttribute('aria-label', text);
  w.replaceChildren(...[...text.replace(' • ', '  •  ')].map((c, i) => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; s.style.setProperty('--i', i); return s }));
}
history.scrollRestoration = 'manual'; scrollTo(0, 0);
Petals.start($('#petals'), ['#ffd27a', '#ffb45e', '#ffe9b8'], 'ember');

/* ================= opening ================= */
const opening = $('#opening'), pull = $('#pull'), laces = $('#laces'), cloth = $('#cloth'), g = cloth.getContext('2d');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, soft = t => 1 - (1 - t) ** 3;
const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src });
let W, H, dpr, art, ganesha, satin, folded, veil, opened = false, run = 0;
const state = { pull: 0, slit: 0, god: 0, lift: 0 };

const layer = (w, h, fn) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr); const x = c.getContext('2d'); x.scale(dpr, dpr); fn(x); return c };
function prepare() {
  W = opening.clientWidth; H = opening.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2); cloth.width = W * dpr; cloth.height = H * dpr;
  satin = layer(W, H, x => art && x.drawImage(art, 0, 0, W, H));
  // vertical pleats that appear as the satin gathers
  folded = layer(W / 2, 8, x => { const n = 7; for (let i = 0; i < n; i++) { const a = i * W / 2 / n, l = x.createLinearGradient(a, 0, a + W / 2 / n, 0); l.addColorStop(0, '#4a2a8a99'); l.addColorStop(.35, '#ffffff66'); l.addColorStop(.6, '#ffffff11'); l.addColorStop(1, '#4a2a8a99'); x.fillStyle = l; x.fillRect(a, 0, W / 2 / n + 1, 8) } });
  veil = layer(W, H, x => {
    const l = x.createLinearGradient(0, 0, 0, H); l.addColorStop(0, '#d5c0f6'); l.addColorStop(.45, '#f6eefd'); l.addColorStop(1, '#ecd3f1'); x.fillStyle = l; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 13; i++) { const a = i * W / 12 + Math.sin(i * 5) * 9 - 20, w = 26 + 18 * Math.abs(Math.sin(i * 3)), s = x.createLinearGradient(a, 0, a + w, 0); s.addColorStop(0, '#a98ad800'); s.addColorStop(.5, i % 2 ? '#a98ad84d' : '#ffffff99'); s.addColorStop(1, '#a98ad800'); x.fillStyle = s; x.beginPath(); x.moveTo(a, 0); x.lineTo(a + w, 0); x.lineTo(a + w + (i - 6) * 5, H); x.lineTo(a + (i - 6) * 5, H); x.fill() }
    const r = x.createRadialGradient(W / 2, H * .43, 10, W / 2, H * .43, W * .6); r.addColorStop(0, '#fffbe8e0'); r.addColorStop(1, '#fffbe800'); x.fillStyle = r; x.fillRect(0, 0, W, H);
  });
}
// hem of the veil: rises to a peak in the middle, sides follow late
const hem = (t, k) => { const d = Math.abs(t - .5) * 2, q = clamp(k * 1.6 - (1 - Math.cos(Math.PI * d)) * .3); return H * (.965 - 1.12 * (q < 1 ? q * q * (3 - 2 * q) : 1)) + Math.sin(t * 11 + k * 7) * 4 * Math.sin(k * 3.14) };
function drawVeil() {
  if (state.lift >= 1) return; const n = 48, pts = Array.from({ length: n + 1 }, (_, i) => [i / n * W, hem(i / n, state.lift)]);
  const line = () => pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
  g.save(); g.beginPath(); line(); g.lineTo(W, -60); g.lineTo(0, -60); g.closePath(); g.clip(); g.drawImage(veil, 0, 0, W, H); g.restore();
  // lace: net, scallops, gold thread and pearls stitched along the hem
  g.lineJoin = 'round'; const L = (c, w, off) => { g.save(); g.translate(0, off); g.beginPath(); line(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); g.restore() };
  L('#ead0b8e6', 30, 6); L('#fff6ec', 1.4, -4); L('#c08a4a', 3, -8); L('#f7dfa8', 1.2, -8);
  let run = 0, k = 0; for (let i = 1; i <= n; i++) {
    const [a, b] = pts[i - 1], [c, d] = pts[i], len = Math.hypot(c - a, d - b);
    while (run < len) { const t = run / len, x = a + (c - a) * t, y = b + (d - b) * t, nx = -(d - b) / len, ny = (c - a) / len, at = o => [x + nx * o, y + ny * o];
      g.beginPath(); g.arc(...at(20), 8.5, 0, 6.3); g.fillStyle = '#f3dcc9'; g.fill(); g.strokeStyle = '#bd8a55'; g.lineWidth = 1.5; g.stroke(); g.beginPath(); g.arc(...at(20), 3.6, 0, 6.3); g.strokeStyle = '#c4789a'; g.stroke();
      g.beginPath(); g.arc(...at(6), 5, 0, 6.3); g.strokeStyle = '#c9986a'; g.lineWidth = 1.2; g.stroke(); g.beginPath(); g.arc(...at(6), 2, 0, 6.3); g.fillStyle = '#c4789a'; g.fill();
      g.beginPath(); g.arc(...at(31), 2.5, 0, 6.3); g.fillStyle = '#fffaf2'; g.fill(); g.strokeStyle = '#d0a585'; g.lineWidth = .7; g.stroke(); run += 15; k++ }
    run -= len }
}
// satin: every thin row is squeezed towards its own side, the middle first and the top last
function drawSatin() {
  if (state.slit >= 1) return; const step = 1.5, half = W / 2, K = dpr;
  for (let y = 0; y < H; y += step) {
    const v = y / H, late = v < .62 ? (.62 - v) * .72 : (v - .62) * .22, q = ease(clamp((state.slit * 1.5 - late) / 1)), gap = half * 1.04 * q + (q > 0 ? Math.sin(v * 9 + state.slit * 6) * 5 * Math.sin(q * 3.14) : 0), w = Math.max(0, half - gap); if (w < .5) continue;
    const sy = Math.floor(y * K), sh = Math.min(Math.ceil(step * K), satin.height - sy); if (sh <= 0) break;
    // the cloth keeps some of its width, so part of it slides off-screen
    const cw = Math.max(w, half * (1 - q * .62)), L = w - cw;
    g.drawImage(satin, 0, sy, half * K, sh, L, y, cw, step + .6); g.drawImage(satin, half * K, sy, half * K, sh, W - w, y, cw, step + .6);
    if (q > .005) { g.globalAlpha = Math.min(.95, q * 2.2); g.drawImage(folded, 0, 0, folded.width, 1, L, y, cw, step + .6); g.drawImage(folded, 0, 0, folded.width, 1, W - w, y, cw, step + .6); g.globalAlpha = 1 }
  }
}
function draw() {
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  if (state.slit > 0) drawVeil();
  if (state.god > 0 && ganesha && state.slit > 0) { const w = W * .46 * (.9 + .1 * soft(Math.min(1, state.god))), h = w * 1.15; g.globalAlpha = clamp(state.god) * clamp(1 - state.lift * 4.5); g.drawImage(ganesha, W / 2 - w / 2, H * .43 - h / 2, w, h); g.globalAlpha = 1 }
  drawSatin(); drawLaces();
}
/* ribbon threaded through six eyelets; pulling the jhumka draws it out from the top */
const EYE = [.375, .435, .495];
function drawLaces() {
  const p = clamp(state.pull), dx = W * .115, c = W / 2, bowY = H * .555 + p * H * .2 + Math.max(0, state.pull - 1) * H * .75;
  const y = EYE.map(v => v * H), end = [c, bowY + W * .1], cut = p;
  const A = [[c - dx, y[0]], [c + dx, y[1]], [c - dx, y[2]], end], B = [[c + dx, y[0]], [c - dx, y[1]], [c + dx, y[2]], end];
  const trim = pts => { const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), tot = seg.reduce((a, b) => a + b); let d = cut * tot, i = 0; while (i < seg.length - 1 && d > seg[i]) d -= seg[i++]; const t = Math.min(1, d / (seg[i] || 1)), s = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; return 'M' + [s, ...pts.slice(i + 1)].map(q => q.map(n => n.toFixed(1)).join(' ')).join('L') };
  const r = W * .026, rib = d => `<path d="${d}" stroke="#5f174b" stroke-width="${r + 2}" transform="translate(0 1.5)" opacity=".45"/><path d="${d}" stroke="#a8408c" stroke-width="${r}"/><path d="${d}" stroke="#e08fc8" stroke-width="${r * .3}" transform="translate(-1 -1)" opacity=".8"/>`;
  const eyes = state.slit > 0 ? '' : y.flatMap(v => [c - dx, c + dx].map(x => `<circle cx="${x}" cy="${v}" r="${W * .0165}" fill="#e2b257" stroke="#87551c"/><circle cx="${x}" cy="${v}" r="${W * .0085}" fill="#3b1c3f"/>`)).join('');
  laces.innerHTML = eyes + (p < .995 ? `<g fill="none" stroke-linejoin="round">${rib(trim(A))}${rib(trim(B))}</g>` : '');
  pull.style.transform = `translateY(${bowY - W * .02}px)`; pull.style.opacity = clamp(1.9 - state.pull);
}
const tween = (key, to, ms, fn = ease) => new Promise(res => { const from = state[key], id = run, t0 = performance.now(); const f = t => { if (id !== run) return res(false); const k = clamp((t - t0) / ms); state[key] = from + (to - from) * fn(k); draw(); k < 1 ? requestAnimationFrame(f) : res(true) }; requestAnimationFrame(f) });

async function open() {
  if (opened) return; opened = true; run++; Music.play(); if (calm) return finish();
  $('.hint').style.opacity = 0; setTimeout(() => { $('#cover-text').style.opacity = 0 }, 500);
  if (!await tween('pull', 1, 1500 * (1 - state.pull) + 200)) return;
  if (!await tween('pull', 1.95, 520, t => t * t)) return; pull.style.visibility = 'hidden';
  setTimeout(() => tween('god', 1, 1300, t => t), 1250);
  if (!await tween('slit', 1, 2500, t => t)) return;
  $('#mantra').style.opacity = 1; Petals.burst($('#mantra'), 22); const id = run; await wait(1700); if (id !== run) return;
  $('#mantra').style.opacity = 0;
  if (!await tween('lift', 1, 2300, t => t)) return;
  finish();
}
function finish() {
  run++; opened = true; opening.classList.add('done'); document.body.classList.remove('locked'); $('.title').classList.add('in'); $('#dock').classList.add('in'); thread.classList.add('in'); Stage.hold(wait(3600));
}
function reset() {
  Stage.release();
  run++; opened = false; Object.assign(state, { pull: 0, slit: 0, god: 0, lift: 0 }); opening.classList.remove('done'); document.body.classList.add('locked');
  pull.style.visibility = ''; $('#cover-text').style.opacity = $('.hint').style.opacity = ''; $('#mantra').style.opacity = 0; $('.title').classList.remove('in'); $('#dock').classList.remove('in'); thread.classList.remove('in'); scrollTo({ top: 0, behavior: 'instant' }); prepare(); draw();
}
$('#skip').onclick = finish; $('#replay').onclick = $('#restart').onclick = reset;

let y0 = null, moved = false;
pull.onpointerdown = e => { if (opened) return; y0 = e.clientY; moved = false; run++; pull.setPointerCapture(e.pointerId) };
pull.onpointermove = e => { if (y0 === null || opened) return; const d = e.clientY - y0; if (Math.abs(d) > 4) moved = true; state.pull = clamp(d / (H * .2)); draw(); if (state.pull > .5) { y0 = null; open() } };
pull.onpointerup = pull.onpointercancel = () => { if (y0 === null) return; y0 = null; if (moved && !opened) tween('pull', 0, 450, soft) };
pull.onclick = () => { if (!moved) open(); moved = false };
Promise.all([load('assets/embroidery.svg'), load('assets/ganesha.svg')]).then(([a, b]) => { art = a; ganesha = b; prepare(); draw() });
prepare(); drawLaces();
addEventListener('resize', () => { if (!opening.classList.contains('done')) { prepare(); draw() } });
// a gold thread down the side: one bead for each section
const thread = $('#thread');
thread.append(...[['hero', 'Beginning'], ...$$('#menu a').map(a => [a.hash.slice(1), a.textContent])].map(([id, name]) => { const a = document.createElement('a'), s = document.createElement('span'); a.href = '#' + id; s.textContent = name; a.append(s); return a }));
spy($$('a', thread).map(a => a.hash.slice(1)), id => $$('a', thread).forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));

/* ================= sections ================= */
$$('#app h2').forEach(h => onSee(h, null, .6)); $$('.fade').forEach(e => onSee(e));
const noon = INVITE.wedding + 'T12:00:00', gates = $('#gates');
$$('.paper > div > *').forEach((e, i) => e.style.setProperty('--n', i));
$('#long-date').textContent = $('#day').textContent = fmt(noon, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const unlock = () => { if (gates.classList.contains('open')) return; gates.classList.add('open'); Petals.burst(gates, 26) };
Stage.add(gates, () => { setTimeout(unlock, 700) }, 4600, .6); gates.onclick = unlock;

// embroidery hoop: last month is stitched first, then it turns to the wedding month
const [Y, M, D] = INVITE.wedding.split('-').map(Number), grid = $('#grid'), hoop = $('#hoop'), heart = $('#heart');
const show = (y, m) => { monthGrid(grid, y, m, true); $('#month').textContent = new Date(y, m - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) };
show(M === 1 ? Y - 1 : Y, M === 1 ? 12 : M - 1);
// plays on every visit to the hoop; tap it to play again
let visit = 0;
const before = () => show(M === 1 ? Y - 1 : Y, M === 1 ? 12 : M - 1);
const clearDate = () => { visit++; hoop.classList.remove('done'); heart.classList.remove('in'); heart.style.opacity = 0; grid.classList.remove('swap'); before() };
const playDate = async () => {
  const id = ++visit, alive = () => id === visit; hoop.classList.add('in'); before();
  await wait(calm ? 0 : 1700); if (!alive()) return; grid.classList.add('swap'); await wait(calm ? 0 : 350); if (!alive()) return; show(Y, M); grid.classList.remove('swap');
  await wait(calm ? 0 : 1150); if (!alive() || !await walkDates(grid, heart, D, { hop: false, alive })) return;
  heart.classList.add('in'); await wait(calm ? 0 : 1000); if (!alive()) return; hoop.classList.add('done'); Petals.burst(heart, 28);
};
Stage.add(hoop, async () => { await playDate(); eachVisit(grid, playDate, clearDate) }, 0, .8); // first run holds the page, later visits just replay
hoop.onclick = () => { if (hoop.classList.contains('done')) { clearDate(); playDate() } };
addEventListener('resize', () => { if (hoop.classList.contains('done')) { clearDate(); playDate() } });
const target = dt(INVITE.ceremony), count = $('#count');
function tick() {
  const s = Math.max(0, Math.floor((target - Date.now()) / 1000)), v = [['Days', s / 86400], ['Hours', s / 3600 % 24], ['Minutes', s / 60 % 60], ['Seconds', s % 60]];
  if (!count.children.length) count.innerHTML = v.map(([n]) => `<div><b></b><small>${n}</small></div>`).join('');
  v.forEach(([, n], i) => { // the old number sinks away as the new one drops in
    const b = count.children[i].firstChild, t = String(Math.floor(n)).padStart(2, '0'); if (b.textContent === t) return; const had = b.textContent; b.textContent = t;
    if (had && !calm) b.animate([{ transform: 'translateY(-55%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.22,.8,.24,1)' });
  });
}
tick(); setInterval(tick, 1000);
$('#save-wedding').onclick = () => saveEvent({ name: 'Wedding', start: INVITE.ceremony, end: INVITE.events.at(-1).end });

const make = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild };
const first = INVITE.events[0].start, last = INVITE.events.at(-1).start;
$('#ev-range').textContent = `${fmt(first, { day: 'numeric' })} to ${fmt(last, { day: 'numeric', month: 'long' })}`;
INVITE.events.forEach((ev, i, all) => {
  const e = make('<article class="ev"><div class="card"><div class="frame-gold"><div class="pic"><img alt=""></div></div><div class="info"><h3></h3><time></time><p></p><button class="link">Add to calendar</button></div></div></article>');
  $('img', e).src = ev.img; $('h3', e).textContent = ev.name; $('p', e).textContent = ev.line; $('button', e).onclick = () => saveEvent(ev);
  $('time', e).textContent = `${fmt(ev.start, { weekday: 'short', day: 'numeric', month: 'long' }).replace(',', '')} • ${fmt(ev.start, { hour: 'numeric', minute: '2-digit', hour12: true })}`;
  if (i < all.length - 1) e.append(make('<div class="link-thread" aria-hidden="true"><svg viewBox="0 0 300 120"><path pathLength="1" d="M150 0C150 50 40 30 40 62S150 74 150 120"/></svg><img src="assets/brooch.svg" alt=""></div>'));
  $('#events').append(e); Stage.add($('.card', e), () => { e.classList.add('in'); Petals.burst($('.pic', e), 14) }, 2350);
});
Stage.add($('#painting'), null, 1950);
$('#map').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(INVITE.venue.map);
