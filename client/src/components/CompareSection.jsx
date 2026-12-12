import { useEffect, useRef, useState } from 'react';
import { comparison } from '../data/company.js';

// "Our approach compared" with motion: the two cards slide in and meet at VS,
// the rows appear one after another, the old points get crossed out and the
// new points get ticked. It plays once when the section scrolls into view.
export default function CompareSection() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rows = (items, startAt) =>
    items.map((text, i) => <li key={text} style={{ '--i': i + startAt }}>{text}</li>);

  return (
    <section className="section white cmp-section">
      <div className="container">
        <h2>Our approach compared</h2>
        <div ref={ref} className={`compare cmp ${seen ? 'cmp-in' : ''}`}>
          <div className="compare-col old cmp-left">
            <span className="cmp-tag">Before</span>
            <h3>{comparison.traditional.title}</h3>
            <ul className="ticks muted-ticks cmp-list">{rows(comparison.traditional.items, 0)}</ul>
          </div>

          <div className="compare-vs cmp-vs" aria-hidden="true"><span>VS</span></div>

          <div className="compare-col new cmp-right">
            <span className="cmp-tag">With us</span>
            <h3>{comparison.techspire.title}</h3>
            <ul className="ticks cmp-list">{rows(comparison.techspire.items, 2)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}