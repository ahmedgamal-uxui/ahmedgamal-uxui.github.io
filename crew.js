/* The walking crew: every figure is posed from a small skeleton (feet planted on the
   ground, knees and elbows solved from there), then inked as outlines on top of it.
   Units: 1 = 1px at scale 1. Ground is y = 0, up is negative, everyone walks right. */
const Crew = (() => {
  const INK = '#1F1612', PAPER = '#FFF8F4', RED = '#F0420E', DEEP = '#C9330A', SKIN = '#E8B094', TINT = '#F3D3C4';
  const NS = 'http://www.w3.org/2000/svg';
  const TAU = Math.PI * 2, rad = a => a * Math.PI / 180;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const smooth = t => t * t * (3 - 2 * t);
  const f = n => Math.round(n * 100) / 100;
  let K = 1;                     // how much of a 1/12 s step this frame is, so springs feel the same at any frame rate
  const rot = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];

  /* ---------- svg helpers ---------- */
  function el(parent, tag, attrs = {}) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  }
  const shape = (parent, fill, d = '', w = 2.6) => el(parent, 'path', { d, fill, stroke: INK, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  const stroke = (parent, d = '', w = 2.2, c = INK) => el(parent, 'path', { d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  const place = (g, x, y, deg = 0) => g.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(deg)})`);

  // smooth curve through points
  function through(p, start = 'M') {
    let d = `${start}${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
    }
    return d;
  }

  /* ---------- skeleton ---------- */
  // joint between a and b for two bones; side +1 bends one way, -1 the other
  function joint(a, b, l1, l2, side) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const d = Math.min(Math.hypot(dx, dy), l1 + l2 - .5);
    const base = Math.atan2(dy, dx), k = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    return [a[0] + Math.cos(base + side * k) * l1, a[1] + Math.sin(base + side * k) * l1];
  }

  const PLANT = .58;             // share of the cycle a foot spends on the ground
  const PITCH = [[0, -24], [.09, 0], [.3, 0], [.46, 20], [.58, 52], [.68, 58], [.82, 12], [.93, -22], [1, -24]];
  // a monotone cubic through the keys: no kinks when the foot rolls from heel to toe
  const SLOPE = PITCH.map((k, i) => {
    if (!i || i === PITCH.length - 1) return 0;
    const [t0, a] = PITCH[i - 1], [t1, b] = k, [t2, d] = PITCH[i + 1], m0 = (b - a) / (t1 - t0), m1 = (d - b) / (t2 - t1);
    return m0 * m1 <= 0 ? 0 : 2 * m0 * m1 / (m0 + m1);
  });
  const herm = (a, b, ma, mb, u) => { const u2 = u * u, u3 = u2 * u; return a * (2 * u3 - 3 * u2 + 1) + ma * (u3 - 2 * u2 + u) + b * (3 * u2 - 2 * u3) + mb * (u3 - u2); };
  function pitchAt(p) {
    for (let i = 1; i < PITCH.length; i++) if (p <= PITCH[i][0]) {
      const [t0, a] = PITCH[i - 1], [t1, b] = PITCH[i], w = t1 - t0;
      return herm(a, b, SLOPE[i - 1] * w, SLOPE[i] * w, (p - t0) / w);
    }
    return PITCH[0][1];
  }
  // ankle position and foot pitch at phase p. S: half a step, A: ankle height
  function planted(p, S, A) {
    const x = S - 2 * S * p / PLANT, deg = pitchAt(p), a = rad(deg);
    const pivot = deg < 0 ? [-14, 0] : [30, 0];
    const off = rot([-pivot[0], -A], a);
    return { x: x + pivot[0] + off[0], y: off[1], deg };
  }
  function foot(p, S, A) {
    p = ((p % 1) + 1) % 1;
    if (p <= PLANT) return planted(p, S, A);
    // the swing leaves and lands at the speed of the ground, so the foot never jerks
    const u = (p - PLANT) / (1 - PLANT), a = planted(PLANT, S, A), b = planted(0, S, A), e = .004, w = (1 - PLANT) / e;
    const a0 = planted(PLANT - e, S, A), b1 = planted(e, S, A), up = Math.sin(Math.PI * u);
    return { x: herm(a.x, b.x, (a.x - a0.x) * w, (b1.x - b.x) * w, u), y: Math.min(a.y, b.y, herm(a.y, b.y, (a.y - a0.y) * w * .6, (b1.y - b.y) * w * .6, u)) * up * up + herm(a.y, b.y, (a.y - a0.y) * w * .6, (b1.y - b.y) * w * .6, u) * (1 - up * up) - up * up * 9, deg: pitchAt(p) };
  }

  /* ---------- cloth ---------- */
  // a sleeve or trouser leg around a -> b -> c. half(t) is the half width, front side first
  function tube(a, b, c, half, bend = .3) {
    const p1 = [lerp(b[0], a[0], bend), lerp(b[1], a[1], bend)], p2 = [lerp(b[0], c[0], bend), lerp(b[1], c[1], bend)];
    const line = [];
    for (let i = 0; i < 4; i++) line.push([lerp(a[0], p1[0], i / 4), lerp(a[1], p1[1], i / 4)]);
    for (let i = 0; i <= 5; i++) {
      const t = i / 5, q = 1 - t;
      line.push([q * q * p1[0] + 2 * q * t * b[0] + t * t * p2[0], q * q * p1[1] + 2 * q * t * b[1] + t * t * p2[1]]);
    }
    for (let i = 1; i <= 4; i++) line.push([lerp(p2[0], c[0], i / 4), lerp(p2[1], c[1], i / 4)]);
    const L = [], R = [], n = line.length;
    line.forEach((p, i) => {
      const q0 = line[Math.max(0, i - 1)], q1 = line[Math.min(n - 1, i + 1)];
      const l = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) || 1, nx = (q1[1] - q0[1]) / l, ny = -(q1[0] - q0[0]) / l;
      const [w1, w2] = half(i / (n - 1));
      L.push([p[0] + nx * w1, p[1] + ny * w1]);
      R.push([p[0] - nx * w2, p[1] - ny * w2]);
    });
    return { L, R, line };
  }
  const closed = (t, sag = 0) => {
    const a = t.L[t.L.length - 1], b = t.R[t.R.length - 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const n = t.line.length, d0 = t.line[n - 2], d1 = t.line[n - 1], l = Math.hypot(d1[0] - d0[0], d1[1] - d0[1]) || 1;
    return through(t.L) + `Q${f(m[0] + (d1[0] - d0[0]) / l * sag)} ${f(m[1] + (d1[1] - d0[1]) / l * sag)} ${f(b[0])} ${f(b[1])}` + through(t.R.slice().reverse(), 'L') + 'Z';
  };

  // same tube, but the outline skips the first edge so a sleeve grows out of the shoulder
  const open = (t, skip, skipBack = 2) => {
    const a = t.L[t.L.length - 1], b = t.R[t.R.length - 1];
    return through(t.L.slice(skip)) + `L${f(b[0])} ${f(b[1])}` + through(t.R.slice(skipBack).reverse(), 'L');
  };
  const sleeveOn = (parent, fill) => { const a = el(parent, 'path', { fill }), b = stroke(parent, '', 2.6); return (t, sag, skip) => { a.setAttribute('d', closed(t, sag)); b.setAttribute('d', open(t, skip)); }; };

  /* ---------- drawn parts, each in its own small space ---------- */
  function sneaker(parent, upper, accent, sole = PAPER) {   // origin: ankle, sole at y = 14
    const g = el(parent, 'g');
    shape(g, upper, 'M-13 -12C-15 -4 -18 2 -17 8L42 8C43 1 36 -2 27 -4C18 -6 13 -10 10 -14Z');
    shape(g, sole, 'M-18 6C-20 11 -18 15 -14 15L38 15C45 15 46 9 43 5C36 8 28 6 20 6Z');
    stroke(g, 'M12 -8L18 -12M17 -5L23 -9M22 -3L28 -7', 2, accent);
    return g;
  }

  const setCurls = (pts, r) => pts.map((p, i) => i ? `A${r} ${r} 0 0 1 ${p[0]} ${p[1]}` : `M${p[0]} ${p[1]}`).join('');

  function headHim(parent) {     // origin: base of the neck, facing right
    const g = el(parent, 'g');
    shape(g, SKIN, 'M-12 8L-11 -18L14 -14L13 8Z');
    shape(g, SKIN, 'M-16 -48C-16 -66 -2 -74 10 -73C23 -72 28 -63 28 -54C28 -51 29 -49 31 -46L38 -35C39 -32 36 -31 31 -31C32 -29 32 -27 31 -25C32 -23 32 -21 30 -19C31 -12 26 -7 19 -7C8 -7 -2 -12 -8 -22C-13 -29 -16 -38 -16 -48Z');
    stroke(g, 'M31 -23C28 -19 23 -18 18 -23', 2.2);
    stroke(g, 'M16 -57C20 -60 25 -60 28 -57', 3);
    const eye = el(g, 'circle', { cx: 23, cy: -47, r: 2.9, fill: INK });
    const lid = stroke(g, 'M18 -46C21 -44 25 -44 28 -46', 2.4); lid.style.display = 'none';
    const hair = el(g, 'g');
    shape(hair, INK, setCurls([[-10, -28], [-19, -34], [-24, -45], [-25, -57], [-20, -69], [-11, -78], [0, -84], [12, -85], [23, -81], [30, -72], [28, -62]], 7.4)
      + 'C22 -64 18 -61 14 -64C10 -58 5 -58 2 -60C2 -54 0 -50 -3 -49L-4 -38C-7 -36 -8 -31 -10 -28Z', 1.5);
    stroke(hair, 'M-13 -60C-10 -66 -4 -68 1 -66M4 -75C10 -78 16 -76 18 -72M-16 -47C-14 -51 -11 -53 -8 -53', 1.8, '#6b5348');
    shape(g, SKIN, 'M-7 -42C-13 -45 -17 -39 -14 -34C-12 -29 -6 -28 -5 -33Z');
    stroke(g, 'M-8 -39C-11 -40 -12 -36 -10 -34', 1.8);
    return { g, eye, lid, hair };
  }

  function headHer(parent) {
    const g = el(parent, 'g');
    const back = shape(g, INK, '', 1.5);
    shape(g, SKIN, 'M-9 10L-9 -18L11 -14L11 10Z');
    shape(g, SKIN, 'M-15 -48C-15 -64 -3 -71 8 -70C20 -69 25 -61 25 -53C25 -50 26 -48 27 -46L33 -37C34 -34 31 -33 28 -33C30 -31 30 -29 28 -28C30 -26 30 -24 28 -22C28 -14 24 -10 17 -9C7 -8 -2 -13 -8 -22C-13 -29 -15 -38 -15 -48Z');
    stroke(g, 'M28 -27C25 -22 20 -21 15 -26', 2.2);
    stroke(g, 'M14 -57C18 -60 22 -60 25 -57', 2.4);
    const eye = el(g, 'circle', { cx: 20.5, cy: -46, r: 2.8, fill: INK });
    const lash = stroke(g, 'M17 -49.5C20 -51 23 -50.5 25 -48.5', 2);
    const lid = stroke(g, 'M16 -45C19 -43 22 -43 25 -45', 2.4); lid.style.display = 'none';
    el(g, 'circle', { cx: 13, cy: -33, r: 4.4, fill: RED, opacity: .35 });
    shape(g, INK, 'M27 -58C22 -61 17 -60 12 -63C10 -52 4 -46 -4 -42L-7 -26C-16 -30 -22 -44 -19 -59C-16 -74 -2 -81 12 -78C22 -76 28 -68 27 -58Z', 1.5);
    stroke(g, 'M9 -70C2 -69 -6 -63 -9 -54', 1.8, '#6b5348');
    shape(g, SKIN, 'M-3 -41C-8 -44 -12 -39 -10 -34C-8 -29 -3 -29 -2 -33Z');
    el(g, 'circle', { cx: -5, cy: -24, r: 4.6, fill: 'none', stroke: RED, 'stroke-width': 2.4 });
    return { g, eye, lid, back, lash };
  }

  /* ---------- him: hoodie, giant pen over the shoulder ---------- */
  function him(root) {
    const g = el(root, 'g');
    const farArm = shape(g, DEEP), farHand = el(g, 'g');
    shape(farHand, SKIN, 'M-8 -4C-9 6 -8 14 -3 19C1 22 5 20 5 15L6 9C9 11 11 8 9 4L8 -4Z');
    const farShoe = sneaker(g, INK, PAPER), farLeg = shape(g, TINT), farFold = stroke(g);
    const nearShoe = sneaker(g, INK, PAPER), nearLeg = shape(g, PAPER), nearFold = stroke(g);
    const body = el(g, 'g');
    shape(body, DEEP, 'M-37 -118C-48 -130 -44 -152 -26 -158C-12 -163 6 -160 14 -150L6 -128Z');        // hood
    const head = headHim(body);
    shape(body, RED, 'M-34 24C-44 -10 -46 -52 -42 -90C-40 -118 -34 -136 -20 -146C-10 -150 -6 -140 6 -140C14 -140 18 -146 22 -144C36 -134 41 -108 42 -76C43 -40 42 -4 38 22C14 30 -12 31 -34 24Z');
    shape(body, DEEP, 'M-34 24C-36 17 -37 12 -38 7C-14 15 14 14 40 5L38 22C14 30 -12 31 -34 24Z');   // rib
    stroke(body, 'M-24 14V24M-12 16V26M0 16V27M12 15V26M25 12V23', 1.8);
    stroke(body, 'M41 -44C30 -46 20 -44 14 -40L4 -10C16 -8 30 -9 41 -12', 2.2);                       // pocket
    stroke(body, 'M15 -141C17 -128 16 -118 18 -108M23 -142C27 -130 26 -122 29 -114', 2.2, PAPER);     // strings
    stroke(body, 'M-41 -30C-34 -26 -28 -26 -22 -29M-42 -14C-36 -10 -31 -9 -26 -11', 2);
    // pen: origin at the grip, tip far behind and above
    const pen = el(body, 'g');
    shape(pen, INK, 'M-196 -7L30 -7C36 -7 36 7 30 7L-196 7Z', 1);
    stroke(pen, 'M-180 -2.6L-60 -2.6', 2, '#6b5348');
    shape(pen, RED, 'M-206 -11L-184 -11L-184 11L-206 11Z');
    shape(pen, PAPER, 'M-206 -14C-226 -30 -244 -22 -286 0C-244 22 -226 30 -206 14Z');
    stroke(pen, 'M-284 0L-240 0', 2.4);
    shape(pen, INK, 'M-240 0A6 6 0 1 0 -228 0A6 6 0 1 0 -240 0Z', 1);
    const nearArm = sleeveOn(g, RED), armFold = stroke(g), cuff = shape(g, DEEP), hand = el(g, 'g');
    shape(hand, SKIN, 'M-13 -9C-15 -14 -8 -17 -4 -14C0 -18 6 -17 8 -13C13 -15 17 -10 15 -5C18 0 16 7 11 9C8 14 -2 15 -8 12C-15 10 -17 -3 -13 -9Z');
    stroke(hand, 'M-4 -13C-3 -8 -4 -3 -6 1M7 -12C8 -7 7 -2 5 2M14 -4C12 1 10 4 7 6', 2);

    const S = 84, A = 15, T = 138, C = 130, TIP = [-286, 0], PEN_AT = [52, -106], PEN_DEG = 32;
    return {
      S, g,
      pose(p, look, blink, t) {
        const hip = [4, -(T + C + A) + 8 + 6 * Math.cos(2 * TAU * (p - .06))];
        const lean = 7 + 1.4 * Math.sin(2 * TAU * (p - .1));
        const leg = (ph, dx, path, shoe, fold) => {
          const k = foot(ph, S, A), an = [k.x, k.y], h = [hip[0] + dx, hip[1]], kn = joint(h, an, T, C, -1);
          place(shoe, an[0], an[1], k.deg);
          const cu = [lerp(kn[0], an[0], .95), lerp(kn[1], an[1], .95)];
          const tb = tube(h, kn, cu, u => u < .5 ? [lerp(31, 23, u * 2), lerp(30, 24, u * 2)] : [lerp(23, 21, u * 2 - 1), lerp(24, 24, u * 2 - 1)]);
          path.setAttribute('d', closed(tb, 5));
          const b = tb.R[7], b2 = tb.R[8], e1 = tb.R[11], e2 = tb.L[11], m = tb.line[7], m2 = tb.line[11];
          fold.setAttribute('d', `M${f(b[0])} ${f(b[1])}Q${f(lerp(b[0], m[0], .5))} ${f(lerp(b[1], m[1], .5) + 4)} ${f(lerp(b[0], m[0], .95))} ${f(lerp(b[1], m[1], .95) - 2)}`
            + `M${f(b2[0])} ${f(b2[1] + 5)}L${f(lerp(b2[0], m[0], .6))} ${f(lerp(b2[1], m[1], .4) + 7)}`
            + `M${f(e1[0])} ${f(e1[1])}Q${f(m2[0])} ${f(m2[1] + 6)} ${f(lerp(m2[0], e2[0], .3))} ${f(lerp(m2[1], e2[1], .3) + 1)}`);
        };
        leg(p + .5, 6, farLeg, farShoe, farFold);
        leg(p, -4, nearLeg, nearShoe, nearFold);
        place(body, hip[0], hip[1], lean);
        const L = rad(lean), at = v => add(hip, rot(v, L));
        const penDeg = PEN_DEG + 1.6 * Math.sin(2 * TAU * (p - .2));
        place(pen, PEN_AT[0], PEN_AT[1], penDeg);
        place(head.g, 4, -142, look.tilt - lean * .7 + 1.5 * Math.sin(2 * TAU * (p - .18))); head.g.setAttribute('transform', head.g.getAttribute('transform') + ' scale(1.08)');
        head.eye.setAttribute('transform', `translate(${f(look.x * 2)} ${f(look.y * 2)})`);
        head.eye.style.display = blink ? 'none' : ''; head.lid.style.display = blink ? '' : 'none';
        head.hair.setAttribute('transform', `translate(0 ${f(-1.4 * Math.sin(2 * TAU * (p - .3)))})`);
        // near arm holds the pen
        const sh = at([-8, -116]), grip = at(PEN_AT), wr = add(grip, rot([-3, 12], L)), eb = joint(sh, wr, 60, 56, 1);
        const sl = tube(sh, eb, [lerp(eb[0], wr[0], .8), lerp(eb[1], wr[1], .8)], u => { const w = lerp(22, 14, u); return [w, w]; }, .34);
        nearArm(sl, 0, 7);
        const c1 = sl.L[13], c2 = sl.R[13], q = [(wr[0] - eb[0]) / 56 * 10, (wr[1] - eb[1]) / 56 * 10];
        cuff.setAttribute('d', `M${f(c1[0])} ${f(c1[1])}L${f(c2[0])} ${f(c2[1])}L${f(c2[0] + q[0])} ${f(c2[1] + q[1])}L${f(c1[0] + q[0])} ${f(c1[1] + q[1])}Z`);
        const i1 = sl.L[8], i2 = sl.line[8];
        armFold.setAttribute('d', `M${f(i1[0])} ${f(i1[1])}Q${f(lerp(i1[0], i2[0], .5) - 3)} ${f(lerp(i1[1], i2[1], .5))} ${f(lerp(i1[0], i2[0], .8))} ${f(lerp(i1[1], i2[1], .8) + 3)}`);
        place(hand, grip[0], grip[1], lean + penDeg);
        // far arm swings against the far leg
        const sw = Math.cos(TAU * (p + .5)), fs = at([10, -118]), fw = [fs[0] - sw * 52 + 10, fs[1] + 100 - sw * sw * 14 - 12 * smooth(clamp((.6 - sw) / 1.2))], fe = joint(fs, fw, 58, 56, 1);
        farArm.setAttribute('d', closed(tube(fs, fe, fw, u => { const w = lerp(20, 14, u); return [w, w]; }, .34), 3));
        place(farHand, fw[0], fw[1], Math.atan2(fw[1] - fe[1], fw[0] - fe[0]) * 180 / Math.PI - 90);
        return { tip: add(hip, rot(add(PEN_AT, rot(TIP, rad(penDeg))), L)), dir: rad(lean + penDeg) };
      }
    };
  }

  /* ---------- her: flared trousers, a phone as big as she is ---------- */
  function her(root) {
    const g = el(root, 'g');
    const farShoe = sneaker(g, PAPER, RED), farLeg = shape(g, DEEP), farFold = stroke(g);
    const nearShoe = sneaker(g, PAPER, RED), nearLeg = shape(g, RED), nearFold = stroke(g);
    const body = el(g, 'g');
    const head = headHer(body);
    const tee = 'M-26 6C-24 -14 -20 -30 -22 -48C-26 -70 -30 -88 -26 -104C-22 -116 -12 -122 -6 -123C-2 -116 8 -115 12 -122C22 -119 28 -108 31 -92C34 -72 28 -52 27 -36C26 -20 28 -8 30 6C12 12 -10 12 -26 6Z';
    shape(body, PAPER, tee, 0);
    const clip = el(el(g, 'defs'), 'clipPath', { id: 'tee' }); el(clip, 'path', { d: tee });
    const st = el(body, 'g', { 'clip-path': 'url(#tee)' });
    stroke(st, [-104, -88, -72, -56, -40, -24, -8].map(y => `M-40 ${y - 3}Q0 ${y + 7} 40 ${y - 3}`).join(''), 4.6);
    shape(body, 'none', tee);
    shape(body, RED, 'M-27 -2C-10 5 14 5 30 -3L32 16C12 22 -12 22 -29 15Z');
    const phone = el(body, 'g');
    shape(phone, INK, 'M-62 -112C-62 -122 -56 -127 -47 -127L47 -127C56 -127 62 -122 62 -112L62 112C62 122 56 127 47 127L-47 127C-56 127 -62 122 -62 112Z', 2.6);
    el(phone, 'path', { d: 'M-54 -110C-54 -116 -51 -119 -45 -119L45 -119C51 -119 54 -116 54 -110L54 110C54 116 51 119 45 119L-45 119C-51 119 -54 116 -54 110Z', fill: PAPER });
    el(phone, 'rect', { x: -15, y: -112, width: 30, height: 8, rx: 4, fill: INK });
    const screen = el(phone, 'g');
    const farHand = el(phone, 'g');
    shape(farHand, SKIN, 'M54 -76C48 -78 42 -76 43 -71C38 -70 38 -63 43 -62C39 -60 40 -53 45 -53C43 -49 47 -45 52 -46L67 -48L67 -76Z');
    stroke(farHand, 'M43 -71L56 -70M43 -62L56 -61M45 -53L56 -53', 2);
    const nearArm = shape(body, SKIN), sleeve = sleeveOn(body, PAPER), band = stroke(body, '', 4.6), hand = el(body, 'g');
    shape(hand, SKIN, 'M-16 -9C-6 -14 4 -14 12 -11L26 -10C31 -9 31 -3 26 -2L27 2C30 5 27 10 22 9C20 14 14 14 10 12C0 14 -10 12 -16 8Z');
    stroke(hand, 'M26 -2L13 -2M22 9L11 6', 2);
    const S = 82, A = 15, T = 138, C = 130;
    let tail = 0, tailV = 0, lastHip = 0;
    return {
      S, g, screen,
      pose(p, look, blink) {
        const hip = [0, -(T + C + A) + 8 + 6 * Math.cos(2 * TAU * (p - .06))];
        const lean = 1.5 + 1.6 * Math.sin(2 * TAU * (p - .1));
        const leg = (ph, dx, path, shoe, fold) => {
          const k = foot(ph, S, A), was = foot(ph - .07, S, A), an = [k.x, k.y], h = [hip[0] + dx, hip[1]], kn = joint(h, an, T, C, -1);
          place(shoe, an[0], an[1], k.deg);
          const drag = clamp((k.x - was.x) * .34, -11, 11);
          const hem = [lerp(kn[0], an[0], 1.0) - drag, lerp(kn[1], an[1], 1.0) + 2];
          const tb = tube(h, kn, hem, u => {
            if (u < .5) { const w = lerp(29, 20, smooth(u * 2)); return [w, w]; }
            const v = Math.pow(u * 2 - 1, 1.5); return [lerp(20, 37, v), lerp(20, 44, v)];
          });
          path.setAttribute('d', closed(tb, 9));
          const a1 = tb.line[8], e = tb.L[13], e2 = tb.R[13], z = u => [lerp(e[0], e2[0], u), lerp(e[1], e2[1], u)], m1 = z(.36), m2 = z(.66);
          fold.setAttribute('d', `M${f(lerp(m1[0], a1[0], .06))} ${f(lerp(m1[1], a1[1], .06))}Q${f(lerp(m1[0], a1[0], .4))} ${f(lerp(m1[1], a1[1], .5))} ${f(lerp(m1[0], a1[0] + 5, .72))} ${f(lerp(m1[1], a1[1], .72))}`
            + `M${f(lerp(m2[0], a1[0], .06))} ${f(lerp(m2[1], a1[1], .06))}Q${f(lerp(m2[0], a1[0], .3))} ${f(lerp(m2[1], a1[1], .36))} ${f(lerp(m2[0], a1[0] - 5, .5))} ${f(lerp(m2[1], a1[1], .5))}`);
        };
        leg(p + .5, 5, farLeg, farShoe, farFold);
        leg(p, -4, nearLeg, nearShoe, nearFold);
        place(body, hip[0], hip[1], lean);
        const ph = [40, -26 + 2 * Math.cos(2 * TAU * (p - .16))], pd = 5 + 1.2 * Math.sin(2 * TAU * (p - .22));
        place(phone, ph[0], ph[1], pd); phone.setAttribute('transform', phone.getAttribute('transform') + ' scale(.72)');
        place(head.g, 2, -120, look.tilt + 1.5 * Math.sin(2 * TAU * (p - .18)));
        head.eye.setAttribute('transform', `translate(${f(look.x * 2)} ${f(look.y * 2)})`);
        head.eye.style.display = blink ? 'none' : ''; head.lash.style.display = blink ? 'none' : ''; head.lid.style.display = blink ? '' : 'none';
        // hair: follows the body a beat late
        const v = hip[1] - lastHip; lastHip = hip[1];
        tailV = (tailV + v * .5 - tail * .35 * K) * Math.pow(.72, K); tail += tailV * K;
        const s = Math.sin(TAU * (p * 2 - .35)) * 5, u = clamp(tail, -9, 9);
        head.back.setAttribute('d', `M8 -76C-14 -82 -27 -62 -25 -42C-24 -22 ${f(-36 - s * .4)} ${f(-6 - u * .4)} ${f(-44 - s)} ${f(20 - u)}C${f(-36 - s)} ${f(20 - u)} ${f(-34 - s)} ${f(26 - u)} ${f(-38 - s)} ${f(36 - u)}C${f(-24 - s * .8)} ${f(32 - u)} ${f(-14 - s * .4)} ${f(18 - u * .6)} -6 2C2 -14 4 -40 8 -76Z`);
        // near arm wraps the phone from below
        const sh = [-12, -100], wr = [ph[0] - 40, ph[1] + 48], eb = joint(sh, wr, 66, 62, 1);
        const ar = tube(sh, eb, wr, q => { const w = lerp(12.5, 9, q); return [w, w]; }, .28);
        nearArm.setAttribute('d', closed(ar, 0));
        const mid = [lerp(sh[0], eb[0], .62), lerp(sh[1], eb[1], .62)];
        const sl = tube(sh, [lerp(sh[0], mid[0], .5), lerp(sh[1], mid[1], .5)], mid, q => { const w = lerp(15, 18, q); return [w, w]; });
        sleeve(sl, 0, 3);
        const b1 = sl.L[9], b2 = sl.R[9], b3 = sl.L[5], b4 = sl.R[5];
        band.setAttribute('d', `M${f(b1[0])} ${f(b1[1])}L${f(b2[0])} ${f(b2[1])}M${f(b3[0])} ${f(b3[1])}L${f(b4[0])} ${f(b4[1])}`);
        place(hand, wr[0] + 9, wr[1] + 1, 6);
      }
    };
  }

  /* ---------- pigeon ---------- */
  function pigeon(root) {
    const g = el(root, 'g'), flip = el(g, 'g');
    const legs = stroke(flip, '', 3, RED);
    const b = el(flip, 'g');
    shape(b, INK, 'M-34 -36C-52 -34 -66 -28 -78 -20C-70 -18 -66 -17 -60 -18L-68 -12C-50 -12 -36 -18 -24 -26Z', 1.5);
    shape(b, PAPER, 'M-38 -38C-26 -56 2 -62 22 -52C36 -45 38 -30 28 -20C16 -9 -12 -10 -26 -20C-34 -26 -40 -30 -38 -38Z');
    const head = el(b, 'g');
    shape(head, RED, 'M4 -48C10 -58 14 -66 16 -76L38 -74C38 -60 40 -46 34 -30C22 -34 12 -40 4 -48Z');
    shape(head, PAPER, 'M14 -72C12 -84 20 -92 29 -91C38 -90 43 -82 40 -73C34 -66 20 -65 14 -72Z');
    shape(head, INK, 'M40 -82L53 -77C49 -74 44 -74 40 -75Z', 1.5);
    const eye = el(head, 'circle', { cx: 31, cy: -81, r: 2.6, fill: INK });
    const wing = shape(b, TINT, ''), bars = stroke(b, '', 4);
    let y = 0, vy = 0;
    return {
      g,
      hop() { if (y >= 0) vy = -15; },
      pose(p, faceLeft) {
        const q = p * 2; // two quick steps for each of theirs
        vy += 2.4 * K; y = Math.min(0, y + vy * K); if (y === 0) vy = 0;
        const air = y < 0, u = q % 1, bob = u < .62 ? lerp(6, -5, u / .62) : lerp(-5, 6, smooth((u - .62) / .38));
        const L = [q / 2, q / 2 + .5].map(h => { const k = foot(h, 13, 0); return air ? [-6 + 10 * (h % 1), -8] : [k.x - k.deg * .05, Math.min(0, k.y * .4)]; });
        legs.setAttribute('d', L.map(([x, yy], i) => `M${i ? 4 : -8} -24L${f(x)} ${f(yy)}M${f(x - 5)} ${f(yy)}L${f(x + 10)} ${f(yy)}M${f(x)} ${f(yy)}L${f(x + 8)} ${f(yy - 4)}`).join(''));
        b.setAttribute('transform', 'translate(0 -9)'); head.setAttribute('transform', `translate(${f(bob)} 0)`);
        const up = air && Math.round(-y / 9) % 2 === 0;
        wing.setAttribute('d', up ? 'M-20 -42C-40 -66 -52 -84 -56 -104C-34 -98 -4 -84 12 -50C6 -36 -10 -34 -20 -42Z' : 'M-46 -30C-34 -48 -10 -54 8 -46C14 -36 4 -24 -12 -22C-26 -20 -36 -24 -46 -30Z');
        bars.setAttribute('d', up ? 'M-40 -78L-20 -70M-30 -62L-10 -56' : 'M-26 -44L-20 -25M-15 -48L-9 -25');
        flip.setAttribute('transform', `translate(0 ${f(y)}) scale(${faceLeft ? -1 : 1} 1)`);
      }
    };
  }

  return { step: k => { K = k; }, him, her, pigeon, el, shape, stroke, place, through, lerp, clamp, smooth, f, PLANT, INK, PAPER, RED, DEEP, TINT };
})();
