{
const { him, her, pigeon, el, stroke, shape, lerp, clamp, smooth, f, PLANT, INK, PAPER, RED, TINT } = Crew;
const $ = id => document.getElementById(id);
const hero = $('hero'), stage = $('stage'), pretty = $('pretty'), tag = $('tag'), room = $('room'), knot = $('knot'), phoneHit = $('phoneHit'), pauseBtn = $('pause');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

const CYCLE = 1.12;        // seconds for two steps
const ENTER = 2.5;         // seconds to walk on
const outExpo = t => t >= 1 ? 1 : 1 - Math.pow(2, -9 * t);

/* ---------- stage ---------- */
const lineBack = el(stage, 'path', { fill: 'none', stroke: RED, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
const handles = el(stage, 'g');
const h1 = stroke(handles, '', 1.8, RED), hA = el(handles, 'circle', { r: 4.5, fill: RED }), hB = el(handles, 'circle', { r: 4.5, fill: RED });
const nodes = [0, 1, 2].map(() => el(stage, 'rect', { width: 13, height: 13, fill: PAPER, stroke: RED, 'stroke-width': 2.6 }));
const world = el(stage, 'g');
const ground = el(world, 'g');
const groundLine = stroke(ground, '', 2.6);
const things = el(world, 'g');
const HER = her(world), HIM = him(world), BIRD = pigeon(world);

/* ---------- what they walk past: small drawn things on the pavement ---------- */
const DRAW = [
  g => stroke(g, 'M-6 0C-8 -8 -12 -12 -16 -14M0 0C0 -10 -1 -18 -3 -24M6 0C8 -8 12 -11 15 -12'),
  g => { stroke(g, 'M0 0C2 -14 0 -24 3 -34M1 -14C8 -20 13 -20 17 -18'); shape(g, RED, 'M3 -34C-6 -34 -8 -44 -2 -48C0 -54 8 -54 9 -48C15 -44 12 -34 3 -34Z', 2.2); },
  g => { shape(g, PAPER, 'M-14 0C-20 -8 -14 -20 -4 -20C2 -26 16 -20 16 -10C18 -4 14 0 10 0Z'); stroke(g, 'M-8 -8L0 -12L4 -4M0 -12L8 -14', 1.8); },
  g => stroke(g, 'M-30 -4H-10M4 -4H12'),
  g => { shape(g, TINT, 'M-10 0C-14 -8 -6 -12 2 -11C10 -12 14 -4 11 0Z'); },
];
const SPAN = 1500, props = [0, 1, 3, 2, 0, 4, 1, 3, 4].map((k, i) => { const g = el(things, 'g'); DRAW[k](g); return { g, x: i * SPAN / 9 + (i % 3) * 22 }; });

/* ---------- phone: one scribble untangles into a screen ---------- */
const N = 36;
const seg = (x1, y1, x2, y2) => Array.from({ length: N }, (_, i) => [lerp(x1, x2, i / (N - 1)), lerp(y1, y2, i / (N - 1))]);
const ring = (cx, cy, r) => Array.from({ length: N }, (_, i) => [cx + r * Math.cos(i / (N - 1) * Math.PI * 2 - 1.57), cy + r * Math.sin(i / (N - 1) * Math.PI * 2 - 1.57)]);
const poly = p => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  return Array.from({ length: N }, (_, k) => { const s = k / (N - 1) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const t = (s - L[i - 1]) / (L[i] - L[i - 1]); return [lerp(p[i - 1][0], p[i][0], t), lerp(p[i - 1][1], p[i][1], t)]; }); };
const box = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]);
const SCREENS = [ // [points, stroke width, colour]
  [ // a dashboard
    [seg(-40, -86, 2, -86), 9, INK], [seg(-40, -68, 24, -68), 4, INK],
    [poly([[-42, 6], [-26, -14], [-12, -4], [4, -34], [20, -22], [42, -48]]), 5, RED],
    [seg(-40, 24, -20, 24), 4, INK], [seg(-8, 88, -8, 58), 13, INK], [seg(14, 88, 14, 36), 13, RED], [seg(36, 88, 36, 50), 13, INK]],
  [ // a course
    [seg(-40, -86, 14, -86), 9, INK], [box(-42, -66, 84, 48), 4, RED],
    [ring(-34, 10, 7), 4, RED], [seg(-16, 10, 40, 10), 6, INK],
    [ring(-34, 38, 7), 4, INK], [seg(-16, 38, 28, 38), 6, INK], [seg(-32, 88, 32, 88), 20, RED]],
  [ // a booking
    [seg(-40, -86, -4, -86), 9, INK], [seg(-40, -58, 40, -58), 14, INK], [seg(-40, -26, 40, -26), 14, RED],
    [seg(-40, 6, 40, 6), 14, INK], [seg(-40, 38, 6, 38), 5, INK], [ring(32, 42, 9), 4, RED], [seg(-32, 88, 32, 88), 20, RED]],
];
const LINES = 7, total = LINES * N;
const TANGLE = Array.from({ length: LINES }, (_, k) => Array.from({ length: N }, (_, i) => {
  const t = (k * (N - 1) + i) / (total - LINES) * Math.PI * 2;
  return [31 * Math.sin(3 * t + .5) + 11 * Math.cos(11 * t), 6 + 46 * Math.sin(4 * t) * Math.cos(t * .9) + 16 * Math.sin(9 * t + 1)];
}));
const pens = Array.from({ length: LINES }, () => el(HER.screen, 'path', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
// the wireframe the scribble settles into becomes the screen it was drawn for
const SHOTS = ['s-dhai-home', 's-dona-home', 's-coil-night'];
const clip = el(HER.screen, 'clipPath', { id: 'glass' });
el(clip, 'path', { d: 'M-54 -110C-54 -116 -51 -119 -45 -119L45 -119C51 -119 54 -116 54 -110L54 110C54 116 51 119 45 119L-45 119C-51 119 -54 116 -54 110Z' });
const shots = SHOTS.map(n => el(HER.screen, 'image', { href: `img/${n}.webp`, x: -55, y: -119.5, width: 110, height: 239, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#glass)', opacity: 0 }));
let screen = 0, clearAt = still ? -9 : 2.6;
let held = -1;
function paintPhone(t) {
  const since = t - clearAt;
  // tangle -> clear, hold, clear -> tangle, next screen
  const HOLD = 6.4, BACK = .7;
  if (!still && since > HOLD + BACK) { screen = (screen + 1) % SCREENS.length; clearAt = t + .45; }
  const s = t - clearAt;
  // nothing moves while a finished screen is held up
  if (!still && s > 2.6 && s < HOLD - .4 && held === screen) return; held = s > 2.6 && s < HOLD - .4 ? screen : -1;
  shots.forEach((g, i) => g.setAttribute('opacity', i !== screen ? 0 : still ? 1 : f(clamp((s - 2.1) / .3) * (1 - clamp((s - HOLD + .35) / .3)))));
  SCREENS[screen].forEach(([to, w, c], k) => {
    let u = s < HOLD ? clamp((s - k * .09) / .95) : 1 - clamp((s - HOLD) / BACK);
    u = still ? 1 : u * u * u * (u * (u * 6 - 15) + 10);
    const from = TANGLE[k];
    let d = '';
    for (let i = 0; i < N; i++) d += (i ? 'L' : 'M') + f(lerp(from[i][0], to[i][0], u)) + ' ' + f(lerp(from[i][1], to[i][1], u));
    pens[k].setAttribute('d', d);
    pens[k].setAttribute('stroke-width', f(lerp(2.8, w, Math.pow(u, 3))));
    pens[k].setAttribute('stroke', u > .6 ? c : RED);
  });
}

/* ---------- layout ---------- */
let W, H, box0, s, gy, X, small, fsize = 100;
const rel = r => { const b = hero.getBoundingClientRect(); return { l: r.left - b.left, r: r.right - b.left, t: r.top - b.top, b: r.bottom - b.top }; };
function layout() {
  fsize = parseFloat(getComputedStyle(pretty).fontSize); W = hero.clientWidth; H = hero.clientHeight; small = innerWidth <= 900;
  stage.setAttribute('viewBox', `0 0 ${W} ${H}`);
  // measured against its line, not the screen: the words may still be sliding up
  const row = pretty.closest('.l'), up = row.firstElementChild.getBoundingClientRect(), at = row.getBoundingClientRect(), pr = pretty.getBoundingClientRect();
  box0 = rel({ left: pr.left, right: pr.right, top: at.top + pr.top - up.top, bottom: at.top + pr.bottom - up.top });
  if (small) {
    const rm = rel(room.getBoundingClientRect());
    s = Math.min((rm.b - rm.t) / 500, W / 640); gy = rm.b - 14;
    X = { her: W / 2 - 200 * s, him: W / 2 + 74 * s, bird: W / 2 + 246 * s, from: -20, to: W + 20 };
  } else {
    const introR = rel($('intro').getBoundingClientRect()).r;
    gy = H - 56;
    s = Math.min((gy - box0.b - 6) / 452, (W - introR) / 800, 1.7);
    const mid = Math.max(introR + 385 * s, W - 440 * s);
    X = { her: mid - 205 * s, him: mid + 115 * s, bird: mid + 318 * s, from: introR + 10, to: W + 20 };
  }
  const a = (X.from) / s, b = X.to / s;
  let d = `M${f(a)} 2`;
  for (let i = 1; i <= 8; i++) { const x0 = lerp(a, b, (i - .5) / 8), x1 = lerp(a, b, i / 8); d += `Q${f(x0)} ${i % 2 ? -1 : 5} ${f(x1)} 2`; }
  groundLine.setAttribute('d', d);
  world.setAttribute('transform', `translate(0 ${f(gy)}) scale(${f(s * 1000) / 1000})`);
}

/* ---------- the red line: strike, loop, then into the pen ---------- */
const pull = { x: 0, y: 0, vx: 0, vy: 0, held: false };
let grab = null, struck = 0;
function drawLine(tip, dir, t) {
  const fs = fsize, wide = clamp(fs * .062, 5, 11);
  const x0 = box0.l - fs * .05, x1 = box0.r + fs * .05, y = (box0.t + box0.b) / 2 + fs * .03;
  // the anchor the visitor can pull
  const roomR = W - 24 - x1;
  const kx = small ? Math.min(W - 34, x1 + roomR * .5) : lerp(x1, W, .56), ky = small ? box0.b + fs * .42 : Math.max(108, box0.t - fs * .8);
  const K = [clamp(kx + pull.x, 20, W - 20), clamp(ky + pull.y, 70, H - 40)];
  const back = [-Math.cos(dir), -Math.sin(dir)], reach = Math.hypot(tip[0] - K[0], tip[1] - K[1]);
  const m = small ? .42 : .5, h = clamp(reach * .55, 40, 260);
  let d, a, b;
  if (small) {
    a = [K[0], K[1] - fs * .55]; b = [K[0], K[1] + fs * .4];
    d = `M${f(x0)} ${f(y)}L${f(x1)} ${f(y)}C${f(x1 + roomR * .6)} ${f(y)} ${f(a[0])} ${f(a[1])} ${f(K[0])} ${f(K[1])}C${f(b[0])} ${f(b[1])}`;
  } else {
    const q = (W - x1) * .27;
    a = [K[0] + q, K[1]]; b = [K[0] - q, K[1]];
    d = `M${f(x0)} ${f(y)}L${f(x1)} ${f(y)}C${f(x1 + q * 1.9)} ${f(y)} ${f(a[0])} ${f(a[1])} ${f(K[0])} ${f(K[1])}C${f(b[0])} ${f(b[1])}`;
  }
  const into = small ? [tip[0] + reach * .3, tip[1] - fs * .12] : [tip[0] + back[0] * h * m, tip[1] + back[1] * h * m];
  d += ` ${f(into[0])} ${f(into[1])} ${f(tip[0])} ${f(tip[1])}`;
  lineBack.setAttribute('d', d);
  lineBack.setAttribute('stroke-width', wide);
  const len = lineBack.getTotalLength(), strike = x1 - x0;
  // strike first, then chase the pen
  // on wide screens the nib itself strikes the word as he walks past it
  const u1 = still || struck ? 1 : small ? outExpo(clamp((t - .75) / .7)) : clamp((tip[0] - x0) / strike);
  if (u1 === 1 && !struck) struck = t || .01;
  const u2 = still ? 1 : struck ? smooth(clamp((t - struck) / 1.15)) : 0;
  const at = u1 * strike + u2 * (len - strike);
  lineBack.style.strokeDasharray = `${f(at)} ${f(len + 20)}`;
  lineBack.style.opacity = at < 1 ? 0 : 1;
  tag.classList.toggle('on', u1 > .97);
  const show = [u1 > .02, u1 > .98, u2 > .45];
  [[x0, y], [x1, y], K].forEach((p, i) => { nodes[i].setAttribute('x', f(p[0] - 6.5)); nodes[i].setAttribute('y', f(p[1] - 6.5)); nodes[i].style.opacity = show[i] ? 1 : 0; });
  handles.style.opacity = show[2] ? 1 : 0;
  const lim = v => { const l = Math.hypot(v[0] - K[0], v[1] - K[1]) || 1, m = Math.min(l, small ? 34 : 70); return [K[0] + (v[0] - K[0]) / l * m, K[1] + (v[1] - K[1]) / l * m]; };
  const A = lim(a), B = lim(b);
  h1.setAttribute('d', `M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`);
  hA.setAttribute('cx', f(A[0])); hA.setAttribute('cy', f(A[1])); hB.setAttribute('cx', f(B[0])); hB.setAttribute('cy', f(B[1]));
  knot.style.transform = `translate(${f(K[0])}px,${f(K[1])}px)`;
}

/* ---------- looking ---------- */
const mouse = { x: null, y: null };
const eyes = [{ x: 0, y: 0, tilt: 0 }, { x: 0, y: 0, tilt: 0 }];
function look(e, hx, hy) {
  let tx = .4, ty = 0, tilt = 0;
  if (mouse.x !== null) {
    const dx = mouse.x - hx, dy = mouse.y - hy, d = Math.hypot(dx, dy) || 1;
    tx = dx / d; ty = dy / d; tilt = clamp(dy / 26, -13, 11) * (dx < 0 ? .55 : 1);
    if (dx < 0) tilt = dy < 0 ? -9 : 6;
  }
  const q = 1 - Math.pow(.7, step), r = 1 - Math.pow(.78, step);
  e.x = lerp(e.x, tx, q); e.y = lerp(e.y, ty, q); e.tilt = lerp(e.tilt, tilt, r);
  return e;
}

// every case the visitor finishes sends a pigeon to walk along here
let met = []; try { met = JSON.parse(localStorage.getItem('flock') || '[]').filter(k => ['atyaf', 'coil', 'dhai', 'sara', 'donatella'].includes(k)); } catch {}
const flock = met.map((_, i) => ({ b: Crew.pigeon(BIRD.g.parentNode), ph: i * .23 + .1 }));
const SPOTS = [-96, -330, -425, -250, -165];

/* ---------- the walk ---------- */
let time = still ? 9 : 0, phase = .02, roadX = 0, birdLeft = false, paused = false;
const speed = 2 * HIM.S / PLANT / CYCLE;   // ground speed that keeps planted feet still, in units per second
let step = 1;
function frame(dt) {
  step = dt * 12; Crew.step(step);
  time += dt;
  const e0 = 1 - Math.pow(1 - clamp((time - dt) / ENTER), 2.2), e1 = 1 - Math.pow(1 - clamp(time / ENTER), 2.2);
  const run = (still ? 0 : -(X.him + 260 * s) / s), off = run * (1 - e1), moved = run * (1 - e1) - run * (1 - e0);
  const pace = Math.max(speed * dt, moved * .95);
  phase = (phase + pace / (2 * HIM.S / PLANT)) % 1;
  roadX = (roadX + pace - moved) % SPAN;
  const p1 = phase, p2 = phase + .37;
  const hx = X.him / s + off, gx = X.her / s + off;
  const blink = k => !still && ((time + k) % 3.7) < .13;
  const tip = HIM.pose(p1, look(eyes[0], X.him, gy - 460 * s), blink(0), time);
  HIM.g.setAttribute('transform', `translate(${f(hx)} 0)`);
  HER.pose(p2, look(eyes[1], X.her, gy - 440 * s), blink(1.9));
  HER.g.setAttribute('transform', `translate(${f(gx)} 0)`);
  const bx = X.bird / s + off;
  if (mouse.x !== null) { const d = mouse.x - X.bird; if (d < -46) birdLeft = Math.hypot(d, mouse.y - gy) < 240; else birdLeft = false; }
  BIRD.pose(phase * 1.0 + .2, false); BIRD.g.setAttribute('transform', `translate(${f(bx)} 0) scale(1.12)`);
  flock.forEach((o, i) => { o.b.pose(phase * 1.7 + o.ph, false); o.b.g.setAttribute('transform', `translate(${f(bx + SPOTS[i])} 5) scale(.62)`); });
  props.forEach(o => {
    const a = X.from / s, b = X.to / s, w = b - a + 160, x = a - 80 + (((o.x - roadX) % w) + w) % w;
    o.g.style.display = o.x > w ? 'none' : '';
    o.g.setAttribute('transform', `translate(${f(x)} 1) scale(${f(smooth(clamp((x - a) / 40)))})`);
  });
  if (!pull.held) {
    for (const k of ['x', 'y']) { pull['v' + k] = (pull['v' + k] - pull[k] * .34 * step) * Math.pow(.7, step); pull[k] += pull['v' + k] * step; }
  }
  drawLine([(tip.tip[0] + hx) * s, gy + tip.tip[1] * s], tip.dir, time);
  paintPhone(time);
}
function placePhoneHit() {
  const b = hero.getBoundingClientRect(), r = HER.screen.parentNode.getBoundingClientRect();
  phoneHit.style.cssText = `width:${f(r.width)}px;height:${f(r.height)}px;transform:translate(${f(r.left - b.left)}px,${f(r.top - b.top)}px)`;
}

let last = 0, seen = true, half = false, pace = 16;
function loop(now) {
  requestAnimationFrame(loop);
  if (paused || !seen) { last = now; if (pull.held) { drawNow(); } return; }
  // every frame the screen can show; a slow phone gets an even half rate instead of an uneven full one
  const gap = now - last; if (half && gap < 26) return;
  pace = lerp(pace, Math.min(gap, 60), .04); if (!half && time > 4 && pace > 23) half = true;
  const dt = Math.min(.05, gap / 1000); last = now;
  frame(dt); if (time > ENTER && !phoneHit.dataset.ok) { placePhoneHit(); phoneHit.dataset.ok = 1; }
}
const drawNow = () => frame(0);

/* ---------- touch it ---------- */
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  const b = hero.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top;
  if (!still && !paused && time > ENTER && Math.hypot(mouse.x - X.bird, mouse.y - (gy - 40 * s)) < 60 * s) BIRD.hop();
}, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { mouse.x = null; });
hero.addEventListener('pointerdown', e => {
  const b = hero.getBoundingClientRect();
  if (!still && Math.hypot(e.clientX - b.left - X.bird, e.clientY - b.top - (gy - 40 * s)) < 70 * s) { BIRD.hop(); flock.forEach((o, i) => setTimeout(o.b.hop, 90 + i * 80)); }
});
knot.addEventListener('pointerdown', e => { knot.setPointerCapture(e.pointerId); pull.held = true; pull.vx = pull.vy = 0; grab = [e.clientX - pull.x, e.clientY - pull.y]; });
knot.addEventListener('pointermove', e => { if (!pull.held) return; pull.x = e.clientX - grab[0]; pull.y = e.clientY - grab[1]; if (still || paused) drawNow(); });
const drop = () => { if (!pull.held) return; pull.held = false; if (still || paused) { pull.x = pull.y = 0; drawNow(); } };
knot.addEventListener('pointerup', drop); knot.addEventListener('pointercancel', drop);
knot.addEventListener('keydown', e => {
  const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!m) return;
  e.preventDefault(); if (!still && !paused) { pull.vx += m[0] * 60; pull.vy += m[1] * 60; }
});
phoneHit.addEventListener('click', () => {
  screen = (screen + 1) % SCREENS.length; clearAt = still || paused ? time - 3 : time + .1; if (still || paused) drawNow();
});
pauseBtn.addEventListener('click', () => {
  paused = !paused; pauseBtn.classList.toggle('paused', paused); pauseBtn.setAttribute('aria-label', paused ? 'Resume the walk' : 'Pause the walk');
});

/* ---------- start ---------- */
const relayout = () => { layout(); frame(0); placePhoneHit(); };
new IntersectionObserver(es => { seen = es[0].isIntersecting; }).observe(hero);
let ready = false;
const start = () => {
  if (ready) return; ready = true;
  layout();
  if (still) { pauseBtn.hidden = true; pauseBtn.style.display = 'none'; phase = .02; relayout(); }
  else { last = performance.now(); requestAnimationFrame(loop); }
  new ResizeObserver(relayout).observe(hero);
};
document.fonts.load('900 100px Archivo').then(() => document.fonts.ready).then(start, start);
setTimeout(start, 1500);
}
