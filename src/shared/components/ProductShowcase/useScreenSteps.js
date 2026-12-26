// Scrolling on the first screens of a product page: the still photo (0), the product filling the
// screen (a), then the second screen (b). One push of the wheel moves one screen.
// Where the product is taller than the screen (phones, short laptops) the page scrolls normally.
import { useLayoutEffect } from 'react';

/** The screen to move to from scroll position y, or null to leave the scroll alone. */
export const nextStop = (y, delta, a, b) => {
  if (delta > 0) return y < a - 2 ? a : y < b - 2 ? b : null;
  if (y <= 0) return null;
  if (y > b + 2) return y + delta < b ? b : null;
  return y > a + 2 ? a : 0;
};

export default function useScreenSteps(section) {
  useLayoutEffect(() => {
    const mv = section.current;
    const box = mv.querySelector('.mv-box');
    const stage = box.querySelector('.mv-stage');
    const root = document.documentElement;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stops = () => [box.offsetTop, mv.offsetHeight];
    const steps = () => window.innerWidth >= 900 && box.offsetHeight <= window.innerHeight + 2 && !window.lenis?.isStopped;
    const moving = () => Boolean(window.lenis?.isLocked);
    let ended = 0; // when the last move finished
    let lastWheel = 0;
    let lastY = window.scrollY;
    let down = true;
    let idle;

    const paint = () => {
      const [a] = stops();
      const p = Math.min(1, window.scrollY / a);
      mv.style.setProperty('--p', p);
      mv.style.setProperty('--lift', `${26 - stage.offsetTop}px`);
      root.classList.toggle('keep-menu', window.scrollY <= a + 4); // read by the menu bar
    };
    const go = (y) => {
      const { lenis } = window;
      const immediate = calm.matches || !lenis;
      ended = performance.now();
      if (!lenis) { window.scrollTo(0, y); return; }
      lenis.resize();
      lenis.scrollTo(y, { duration: 1, immediate, lock: true, force: true, easing: (t) => 1 - (1 - t) ** 3, onComplete: () => { ended = performance.now(); } });
    };
    const onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || !e.target.closest?.('main') || !steps()) return;
      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      // touchpads keep sending after one push: ignore what is left of it
      const leftover = moving() || (now - ended < 900 && gap < 120);
      const next = nextStop(window.scrollY, e.deltaY, ...stops());
      if (next === null && !leftover) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!leftover) go(next);
    };
    // keyboard, scrollbar and touch: carry on to the next screen instead of resting half way
    const onScroll = () => {
      if (window.scrollY !== lastY) down = window.scrollY > lastY;
      lastY = window.scrollY;
      paint();
      clearTimeout(idle);
      idle = setTimeout(() => {
        const y = window.scrollY;
        const [a, b] = stops();
        if (moving() || !steps() || y <= 2 || y >= b - 2 || Math.abs(y - a) <= 2) return;
        go(nextStop(y, down ? 1 : -1, a, b));
      }, 220);
    };

    const size = new ResizeObserver(paint);
    size.observe(mv);
    window.addEventListener('wheel', onWheel, { capture: true, passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    paint();
    return () => {
      size.disconnect();
      clearTimeout(idle);
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('scroll', onScroll);
      root.classList.remove('keep-menu');
    };
  }, [section]);
}
