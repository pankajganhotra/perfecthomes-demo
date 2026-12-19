// Desktop pointer only: Lenis smooth scroll + pinned horizontal locality row (GSAP ScrollTrigger). Transforms only.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function start() {
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  const sec = document.querySelector('#localities-row'), track = document.querySelector('#lr-track'), out = document.querySelector('#lr-n');
  if (!sec || !track) return;
  const vp = track.parentElement, n = track.children.length;
  sec.classList.add('pinned');
  const dist = () => Math.max(0, track.scrollWidth - (innerWidth - parseFloat(getComputedStyle(vp).paddingLeft) * 2));
  gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: sec, start: 'top top', end: () => '+=' + Math.min(dist() + 200, innerHeight * 2.5), pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (st) => { out.textContent = String(Math.round(st.progress * (n - 1)) + 1).padStart(2, '0'); },
    },
  });
  ScrollTrigger.refresh();
}
