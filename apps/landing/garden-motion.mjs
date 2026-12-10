const PUSH = `const aim = { x: -1e4, y: -1e4, vx: 0, vy: 0, t: 0 };
  function track(e, from) {
    const o = from ? from.getBoundingClientRect() : { left: 0, top: 0 }, x = e.clientX - o.left, y = e.clientY - o.top, now = performance.now(), gap = Math.max(16, now - aim.t) / 1000;
    aim.vx = clamp((x - aim.x) / gap, -3000, 3000); aim.vy = clamp((y - aim.y) / gap, -3000, 3000); aim.x = x; aim.y = y; aim.t = now;
  }
  function away() { aim.x = aim.y = -1e4; }
  addEventListener('pointermove', e => track(e, null));
  try { if (frameElement) { parent.addEventListener('pointermove', e => track(e, frameElement)); parent.document.addEventListener('pointerout', e => { if (!e.relatedTarget) away(); }); } } catch (err) { away(); }
  function shove(x, y, k) {
    const dx = x - aim.x, dy = y - aim.y, d = Math.hypot(dx, dy), R = 200; if (d > R) return [0, 0];
    const f = (1 - d / R) ** 2 * k, L = d || 1, fresh = performance.now() - aim.t < 90 ? 9 : 0;
    return [dx / L * 32000 * f + aim.vx * fresh * f, dy / L * 32000 * f + aim.vy * fresh * f];
  }
  function emitter() {`;

const SPRING =
  'if (still) { p.x = hx; p.y = hy; } else { const [fx, fy] = shove(p.x, p.y, 1); p.vx += ((hx - p.x) * 11 - p.vx * 2.6 + fx) * dt; p.vy += ((hy - p.y) * 11 - p.vy * 2.6 + fy) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.spin = (p.spin || 0) * Math.exp(-2.5 * dt) + (fx * p.vy - fy * p.vx) * 3e-9; }';

const FAR =
  'const [fx, fy] = still ? [0, 0] : shove(h.x + (h.ox || 0), h.y + (h.oy || 0), .8); h.vx = (h.vx || 0) + (-(h.ox || 0) * 9 - (h.vx || 0) * 2.2 + fx) * dt; h.vy = (h.vy || 0) + (-(h.oy || 0) * 9 - (h.vy || 0) * 2.2 + fy) * dt; h.ox = (h.ox || 0) + h.vx * dt; h.oy = (h.oy || 0) + h.vy * dt; const x = h.x + h.ox + n1(t * .02 + h.ph, 1) * 60, y = h.y + h.oy + n1(t * .02 + h.ph, 2) * 50;';

const CLEAR_TEXT =
  "br = (() => { try { if (frameElement) { const o = frameElement.getBoundingClientRect(); return [...parent.document.querySelectorAll('.fp-hero > *, .fp-top > *, .fp-cta')].map(n => { const r = n.getBoundingClientRect(); return { left: r.left - o.left, right: r.right - o.left, top: r.top - o.top, bottom: r.bottom - o.top }; }); } } catch (err) { void err; } return [brief, $('cap')].filter(n => n.offsetParent).map(n => n.getBoundingClientRect()); })();";

export const GARDEN_MOTION = [
  [
    "br = [brief, $('cap')].filter(n => n.offsetParent).map(n => n.getBoundingClientRect());",
    CLEAR_TEXT,
  ],
  ['  function emitter() {', `  ${PUSH}`],
  [
    'if (still) { p.x = hx; p.y = hy; } else { p.vx += ((hx - p.x) * 2.4 - p.vx * 2.1) * dt; p.vy += ((hy - p.y) * 2.4 - p.vy * 2.1) * dt; p.x += p.vx * dt; p.y += p.vy * dt; }',
    SPRING,
  ],
  [
    'put(sprite(p.kind, 0), p.x, p.y, h.a + n1(t * .03 * live + h.ph, 3) * 1.1 * live, (1.9 + h.z * 1.7) * (.55 + .45 * a), (.42 + .45 * h.z) * (p.kind < 0 ? .5 : 1) * dimAt(p.x, p.y) * fade * Math.min(1, a * 2));',
    'put(sprite(p.kind, 0), p.x, p.y, h.a + n1(t * .03 * live + h.ph, 3) * 1.1 * live + (p.spin || 0), (2.5 + h.z * 2.1) * (.55 + .45 * a), Math.min(1, (.62 + .38 * h.z) * (p.kind < 0 ? .6 : 1) * dimAt(p.x, p.y) * fade * Math.min(1, a * 2)));',
  ],
  ['const x = h.x + n1(t * .02 + h.ph, 1) * 60, y = h.y + n1(t * .02 + h.ph, 2) * 50;', FAR],
  [
    '6 + h.z * 4, (.17 + .13 * mm) * dimAt(x, y));',
    '7 + h.z * 5, (.24 + .16 * mm) * dimAt(x, y));',
  ],
];
