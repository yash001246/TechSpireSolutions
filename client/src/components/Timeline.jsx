import { useEffect, useRef, useState } from 'react';

// Vertical timeline. The line draws itself and each step lights up as you scroll.
// steps = [{ title, text, time?, output? }]
export default function Timeline({ steps }) {
  const ref = useRef(null);
  const [active, setActive] = useState(-1);
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setActive(steps.length);
      setFill(1);
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mark = window.innerHeight * 0.6;
      setFill(Math.min(1, Math.max(0, (mark - r.top) / r.height)));
      let a = -1;
      el.querySelectorAll('.tl-item').forEach((it, i) => {
        if (it.getBoundingClientRect().top < mark) a = i;
      });
      setActive(a);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [steps.length]);

  return (
    <ol className="tl" ref={ref} style={{ '--fill': fill }}>
      <span className="tl-line" aria-hidden="true"><i /></span>
      {steps.map((s, i) => (
        <li key={s.title} className={i <= active ? 'tl-item on' : 'tl-item'}>
          <span className="tl-dot" aria-hidden="true">{i + 1}</span>
          <div className="tl-card">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            {(s.time || s.output) && (
              <div className="tl-meta">
                {s.time && <span className="tl-chip">{s.time}</span>}
                {s.output && <span className="tl-chip alt">You get: {s.output}</span>}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}