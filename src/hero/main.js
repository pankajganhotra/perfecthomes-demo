// Hero controller: camera flight, sun slider, pointer parallax. Loaded lazily by site.js.
import { createScene, HOURS } from './scene.js';
const ease = (t) => t * t * (3 - 2 * t);
const PHASES = [[6.4, 'Sunrise'], [10, 'Morning'], [15, 'Midday'], [17.3, 'Afternoon'], [18.8, 'Golden hour'], [19.8, 'Dusk'], [99, 'Night']];
export const label = (h) => {
  const hh = Math.floor(h), mm = Math.round((h - hh) * 60 / 5) * 5, m = mm === 60 ? 0 : mm, H = mm === 60 ? hh + 1 : hh;
  const ap = H >= 12 ? 'PM' : 'AM', h12 = H % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ap} · ${PHASES.find((p) => h < p[0])[1]}`;
};
export function start({ hero, canvas, range, out, buttons, reduced }) {
  const mobile = matchMedia('(max-width:700px)').matches;
  let s;
  try { s = createScene(canvas, { mobile }); } catch { return false; }
  if (!s.renderer.getContext()) return false;
  const st = s.state;
  let visible = true, t0 = performance.now(), dirty = true, intro = !reduced, last = 0, tw = null;
  st.u = reduced ? 0.55 : 0;
  const setHour = (h, env = true) => { s.setTime(h, env); range.value = h; out.textContent = label(h); dirty = true; };
  range.min = HOURS[0]; range.max = HOURS[1]; range.step = 0.05;
  setHour(17.6);
  let envT = 0;
  range.addEventListener('input', () => { out.textContent = label(+range.value); s.setTime(+range.value, false); dirty = true; clearTimeout(envT); envT = setTimeout(() => s.setTime(+range.value, true), 140); });
  const go = (h) => { // animate the sun to a time
    cancelAnimationFrame(tw); const a = +range.value, b = h, t = performance.now(), d = reduced ? 1 : 900;
    const f = (n) => { const k = Math.min(1, (n - t) / d); setHour(a + (b - a) * ease(k), k === 1); if (k < 1) tw = requestAnimationFrame(f); }; tw = requestAnimationFrame(f);
  };
  buttons.forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.h === 'now') { const d = new Date(); go(Math.min(HOURS[1], Math.max(HOURS[0], d.getHours() + d.getMinutes() / 60))); } else go(+b.dataset.h);
  }));
  if (!reduced) hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); st.px = (e.clientX - r.left) / r.width - 0.5; st.py = (e.clientY - r.top) / r.height - 0.5; dirty = true; }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }, { threshold: 0.02 }).observe(hero);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });
  let running = false;
  function loop() {
    if (running) return; running = true;
    const tick = (n) => {
      if (!visible || document.hidden) { running = false; return; }
      if (intro) { const k = Math.min(1, (n - t0) / 9500); st.u = ease(ease(k)) ; if (k >= 1) intro = false; dirty = true; }
      else if (!reduced) { st.u = 0.93 + Math.sin(n / 4200) * 0.05; dirty = true; }
      if (dirty) { s.render(); dirty = false; }
      if (!intro && reduced) { running = false; return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  s.render(); hero.classList.add('live'); loop();
  addEventListener('resize', () => { dirty = true; loop(); });
  return true;
}
