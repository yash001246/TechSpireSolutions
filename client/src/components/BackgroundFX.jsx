import { useEffect, useRef } from 'react';

// Animated "network" background for the whole site: drifting dots joined by thin lines.
// The dots react to the mouse and drift with scrolling. It sits behind all content
// (sections with their own solid background simply cover it) and follows the theme colours.
// It pauses when the tab is hidden and stays still if the visitor prefers reduced motion.

function toRgb(ctx, value, fallback) {
  try {
    ctx.fillStyle = '#000';
    ctx.fillStyle = value || fallback;
    const c = ctx.fillStyle; // browsers normalise to #rrggbb or rgba(...)
    if (c.startsWith('#')) {
      const n = parseInt(c.slice(1), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    const m = c.match(/\d+(\.\d+)?/g);
    return m ? [Number(m[0]), Number(m[1]), Number(m[2])] : [61, 75, 255];
  } catch {
    return [61, 75, 255];
  }
}

export default function BackgroundFX() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let dpr = 1;
    let dots = [];
    let raf = 0;
    let running = true;
    let colors = { dot: [61, 75, 255], line: [61, 75, 255], hot: [255, 106, 77] };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const blue = cs.getPropertyValue('--blue').trim();
      const coral = cs.getPropertyValue('--coral').trim();
      colors = { dot: toRgb(ctx, blue, '#3d4bff'), line: toRgb(ctx, blue, '#3d4bff'), hot: toRgb(ctx, coral, '#ff6a4d') };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(24, Math.min(80, Math.round((w * h) / 20000)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        z: 0.35 + Math.random() * 0.65,
        r: 1.2 + Math.random() * 1.8,
        hot: Math.random() < 0.12
      }));
    };

    const LINK = 150;
    const frame = () => {
      raf = 0;
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      const sy = window.scrollY * 0.22;
      const pts = dots.map((d) => {
        if (!reduce) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < -20) d.x = w + 20;
          if (d.x > w + 20) d.x = -20;
          if (d.y < -20) d.y = h + 20;
          if (d.y > h + 20) d.y = -20;
        }
        // scroll parallax: nearer dots (bigger z) travel further
        let py = (d.y - sy * d.z) % h;
        if (py < 0) py += h;
        return { x: d.x, y: py, d };
      });

      const [lr, lg, lb] = colors.line;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = dx * dx + dy * dy;
          if (dist < LINK * LINK) {
            const a = (1 - Math.sqrt(dist) / LINK) * 0.2;
            ctx.strokeStyle = `rgba(${lr},${lg},${lb},${a})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
        // lines to the mouse
        const mx = pts[i].x - mouse.x;
        const my = pts[i].y - mouse.y;
        const md = Math.sqrt(mx * mx + my * my);
        if (md < 190) {
          const a = (1 - md / 190) * 0.5;
          const [hr, hg, hb] = colors.hot;
          ctx.strokeStyle = `rgba(${hr},${hg},${hb},${a})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
          if (!reduce) {
            pts[i].d.x += (mx / (md + 1)) * 0.35; // gentle push away from the cursor
            pts[i].d.y += (my / (md + 1)) * 0.35;
          }
        }
      }
      for (const p of pts) {
        const [r, g, b] = p.d.hot ? colors.hot : colors.dot;
        ctx.fillStyle = `rgba(${r},${g},${b},${0.25 + p.d.z * 0.35})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.d.r * p.d.z + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (reduce) start();
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVis = () => {
      running = !document.hidden;
      if (running) start();
    };
    const onScroll = () => {
      if (reduce) start();
    };

    readColors();
    resize();
    start();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    const mo = new MutationObserver(readColors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] });

    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
      mo.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="bg-fx" aria-hidden="true" />;
}