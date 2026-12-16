const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
// nav
const tog = $('#tog'), nav = $('#nav');
tog?.addEventListener('click', () => { const o = nav.classList.toggle('open'); tog.setAttribute('aria-expanded', o); });
nav?.addEventListener('click', (e) => { if (e.target.closest('a')) { nav.classList.remove('open'); tog.setAttribute('aria-expanded', false); } });
const hdr = $('.hdr');
if (document.body.classList.contains('home')) { const f = () => hdr.classList.toggle('solid', scrollY > innerHeight * 0.55); addEventListener('scroll', f, { passive: true }); f(); }
// reveal
const rv = $$('[data-r]');
if ('IntersectionObserver' in window && !reduced) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); rv.forEach((e) => io.observe(e)); } else rv.forEach((e) => e.classList.add('in'));
// hero 3D (lazy; poster stays as the fallback)
const hero = $('#hero3d');
if (hero) {
  const canvas = $('canvas', hero);
  const ok = !(navigator.connection && navigator.connection.saveData) && (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
  const boot = () => import('/hero.js').then((m) => m.start({ hero, canvas, range: $('#sun'), out: $('#sunout'), buttons: $$('.sunbar [data-h]'), reduced })).catch(() => { });
  if (ok) { const later = () => { let done = false; const run = () => { if (!done) { done = true; boot(); } }; ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => addEventListener(ev, run, { once: true, passive: true })); setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(run, { timeout: 3000 }) : run()), +(hero.dataset.delay || 4500)); }; if (document.readyState === 'complete') later(); else addEventListener('load', later); }
  else $('.sunbar')?.setAttribute('hidden', '');
}
// listings: filter + map
const lp = $('#lp');
if (lp) {
  const f = $('#f'), cards = $$('.pc[data-id]', lp), pins = $$('.pin', lp), cnt = $('#count'), emp = $('#empty'), mp = $('#mpcard');
  const q = new URLSearchParams(location.search);
  for (const k of ['loc', 'type', 'bud', 'bhk']) if (q.get(k) && f.elements[k]) f.elements[k].value = q.get(k);
  const apply = () => {
    const v = Object.fromEntries(new FormData(f)), vis = new Set();
    cards.forEach((c) => {
      const lo = +c.dataset.lo, bhk = +c.dataset.bhk;
      const ok = (!v.type || c.dataset.type === v.type) && (!v.loc || c.dataset.loc === v.loc) && (!v.bud || lo <= +v.bud) && (!v.bhk || (+v.bhk === 4 ? bhk >= 4 : bhk === +v.bhk));
      c.hidden = !ok; if (ok) vis.add(c.dataset.id);
    });
    pins.forEach((p) => p.classList.toggle('off', !vis.has(p.dataset.id)));
    cnt.textContent = `${vis.size} of ${cards.length} sample listings`; emp.hidden = vis.size > 0; if (mp) mp.hidden = true;
    const u = new URLSearchParams(); for (const [k, val] of Object.entries(v)) if (val) u.set(k, val); history.replaceState(null, '', u.size ? '?' + u : location.pathname);
  };
  f.addEventListener('change', apply); apply();
  const hl = (id, on) => { cards.forEach((c) => c.classList.toggle('hl', on && c.dataset.id === id)); pins.forEach((p) => p.classList.toggle('hl', on && p.dataset.id === id)); };
  cards.forEach((c) => { c.addEventListener('mouseenter', () => hl(c.dataset.id, true)); c.addEventListener('mouseleave', () => hl(c.dataset.id, false)); });
  pins.forEach((p) => {
    const show = () => { const c = cards.find((x) => x.dataset.id === p.dataset.id); hl(p.dataset.id, true); if (!mp || !c) return; mp.href = c.href; $('img', mp).src = $('img', c).src; $('b', mp).textContent = $('.price', c).textContent; $('small', mp).textContent = $('h3', c).textContent + ' · ' + $('.loc', c).textContent; mp.hidden = false; };
    p.addEventListener('mouseenter', () => hl(p.dataset.id, true)); p.addEventListener('mouseleave', () => hl(p.dataset.id, false));
    p.addEventListener('click', show); p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
  });
  const setView = (v) => { lp.dataset.view = v; $$('.seg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); };
  $$('.seg button').forEach((b) => b.addEventListener('click', () => setView(b.dataset.v)));
  setView(matchMedia('(max-width:1020px)').matches ? 'list' : 'split');
}
// EMI
const emi = $('#emi');
if (emi) {
  const price = +emi.dataset.price, el = (n) => emi.elements[n], inr = (n) => '₹ ' + Math.round(n).toLocaleString('en-IN');
  const calc = () => {
    const dp = +el('dp').value / 100, r = +el('rate').value / 1200, n = +el('yrs').value * 12, P = price * 1e5 * (1 - dp);
    const e = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1), tot = e * n, int = tot - P;
    $('#emiv').textContent = inr(e); $('#dpv').textContent = el('dp').value + '% · ' + inr(price * 1e5 * dp); $('#ratev').textContent = (+el('rate').value).toFixed(2) + '%'; $('#yrsv').textContent = el('yrs').value + ' yrs';
    $('#bp').style.width = (P / tot * 100) + '%'; $('#bi').style.width = (int / tot * 100) + '%'; $('#lp1').textContent = 'Loan ' + inr(P); $('#li1').textContent = 'Interest ' + inr(int);
  };
  emi.addEventListener('input', calc); calc();
}
// lightbox
const lb = $('#lb');
if (lb) { $$('.gal button').forEach((b) => b.addEventListener('click', () => { $('img', lb).src = b.dataset.full; $('img', lb).alt = $('img', b).alt; lb.classList.add('on'); $('button', lb).focus(); })); const x = () => lb.classList.remove('on'); lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('button')) x(); }); addEventListener('keydown', (e) => e.key === 'Escape' && x()); }
// locality spy
const lgn = $$('.lg-nav a');
if (lgn.length && 'IntersectionObserver' in window) { const sec = lgn.map((a) => $(a.getAttribute('href'))); const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) lgn.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60% 0px' }); sec.forEach((s) => s && io.observe(s)); }
// enquiry -> WhatsApp
const enq = $('#enq');
if (enq) enq.addEventListener('submit', (e) => {
  e.preventDefault(); const d = Object.fromEntries(new FormData(enq)); if (d.website) return;
  const t = `Hi Perfect Homes, I want to ${d.intent || 'buy'}.${d.name ? '\nName: ' + d.name : ''}${d.phone ? '\nPhone: ' + d.phone : ''}\nType: ${d.ptype}${d.loc ? '\nLocation: ' + d.loc : ''}${d.budget ? '\nBudget: ' + d.budget : ''}${d.msg ? '\n' + d.msg : ''}`;
  location.href = `https://wa.me/${enq.dataset.wa}?text=${encodeURIComponent(t)}`;
});
