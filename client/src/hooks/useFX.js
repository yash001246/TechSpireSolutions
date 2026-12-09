import { useEffect } from 'react';

// Site-wide interaction effects, no markup changes needed:
//  1. 3D tilt + soft glow on cards while the mouse moves over them
//  2. Magnetic pull on buttons
//  3. Parallax on the hero picture/video and page-header graphic
//  4. A scroll progress value (--sp, 0 to 1) on every section, used by the CSS
// Everything is switched off for touch screens and for visitors who prefer reduced motion.

const TILT = '.line-card, .case-card, .review, .plan, .svc-card, .how-step, .stat, .trust-item, .faq-item, .nx-card, .nx-step, .tl-card, .tm-card';
const MAGNET = '.btn';
const PARALLAX = [
  ['.hero-media', 0.07],
  ['.ph-visual', 0.1],
  ['.hero-title', -0.035]
];

export default function useFX() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce) return undefined;

    let tiltEl = null;
    let magEl = null;
    let raf = 0;
    let pending = null;

    const clearTilt = (el) => {
      if (!el) return;
      el.classList.remove('fx-on');
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    };
    const clearMag = (el) => {
      if (!el) return;
      el.style.translate = '';
    };

    const apply = () => {
      raf = 0;
      if (!pending) return;
      const { x, y, target } = pending;
      pending = null;

      // tilt
      const card = target && target.closest ? target.closest(TILT) : null;
      if (card !== tiltEl) {
        clearTilt(tiltEl);
        tiltEl = card;
      }
      if (card) {
        const r = card.getBoundingClientRect();
        const px = (x - r.left) / r.width;
        const py = (y - r.top) / r.height;
        const max = Math.min(10, 3000 / Math.max(r.width, 1)); // big cards tilt less
        card.classList.add('fx-on');
        card.style.setProperty('--rx', `${((0.5 - py) * max * 2).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((px - 0.5) * max * 2).toFixed(2)}deg`);
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      }

      // magnetic buttons
      const near = target && target.closest ? target.closest(MAGNET) : null;
      if (near !== magEl) {
        clearMag(magEl);
        magEl = near;
      }
      if (near) {
        const r = near.getBoundingClientRect();
        const dx = (x - (r.left + r.width / 2)) / r.width;
        const dy = (y - (r.top + r.height / 2)) / r.height;
        near.style.translate = `${(dx * 10).toFixed(1)}px ${(dy * 8).toFixed(1)}px`;
      }
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      pending = { x: e.clientX, y: e.clientY, target: e.target };
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onOut = (e) => {
      if (!e.relatedTarget) {
        clearTilt(tiltEl);
        clearMag(magEl);
        tiltEl = null;
        magEl = null;
      }
    };
    if (fine) {
      document.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerout', onOut);
    }

    // Touch screens: a press effect on cards while a finger is down
    let pressEl = null;
    const onTouchStart = (e) => {
      const t = e.touches[0];
      const card = e.target.closest ? e.target.closest(TILT) : null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(((t.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(((t.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      card.classList.add('fx-press');
      pressEl = card;
    };
    const onTouchEnd = () => {
      if (pressEl) pressEl.classList.remove('fx-press');
      pressEl = null;
    };
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });
    document.addEventListener('touchmove', onTouchEnd, { passive: true });
    document.addEventListener('touchcancel', onTouchEnd, { passive: true });

    // parallax + section progress
    let sRaf = 0;
    const onScroll = () => {
      if (sRaf) return;
      sRaf = requestAnimationFrame(() => {
        sRaf = 0;
        const vh = window.innerHeight;
        const sy = window.scrollY;
        for (const [sel, k] of PARALLAX) {
          document.querySelectorAll(sel).forEach((el) => {
            if (sy > vh * 1.4) return;
            el.style.translate = `0 ${(sy * k).toFixed(1)}px`;
          });
        }
        document.querySelectorAll('.section').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          const p = 1 - (r.top + r.height) / (vh + r.height);
          el.style.setProperty('--sp', Math.min(1, Math.max(0, p)).toFixed(3));
        });
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Stagger cards inside grids so they appear one after another
    const stagger = () => {
      document.querySelectorAll('.grid-3, .grid-4, .case-grid, .how-grid, .reviews, .stats').forEach((grid) => {
        Array.from(grid.children).forEach((c, i) => {
          if (c.classList.contains('reveal') && !c.style.getPropertyValue('--d')) c.style.setProperty('--d', `${(i % 6) * 90}ms`);
        });
      });
    };
    const t = setTimeout(stagger, 120);
    const mo = new MutationObserver(() => stagger());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('touchmove', onTouchEnd);
      document.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearTimeout(t);
      mo.disconnect();
      if (raf) cancelAnimationFrame(raf);
      if (sRaf) cancelAnimationFrame(sRaf);
    };
  }, []);
}