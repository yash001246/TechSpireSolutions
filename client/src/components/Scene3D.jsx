import { useEffect, useRef } from 'react';

// Moving 3D scene for the page headers (pure CSS 3D, no images, no libraries).
// A different centrepiece on every page, plus small shapes floating at different depths.
// The whole scene tilts with the pointer and keeps spinning on its own.

const Cube = ({ cls = '' }) => (
  <div className={`s3-cube ${cls}`}>
    {['f', 'b', 'r', 'l', 't', 'u'].map((k) => <i key={k} className={`s3-face s3-${k}`} />)}
  </div>
);

// ~140 points evenly spread over a sphere
const GLOBE = Array.from({ length: 140 }, (_, i) => {
  const y = 1 - (i / 139) * 2;
  const r = Math.sqrt(1 - y * y);
  const t = Math.PI * (3 - Math.sqrt(5)) * i;
  return { lat: (Math.asin(y) * 180) / Math.PI, lon: (t * 180) / Math.PI };
});

const PIECES = {
  '/services': () => <Cube />,
  '/portfolio': () => (
    <div className="s3-layers">
      {[0, 1, 2, 3, 4].map((i) => <i key={i} className={`s3-slab s3-slab-${i}`} style={{ '--i': i }} />)}
    </div>
  ),
  '/process': () => (
    <div className="s3-gyro">
      <i className="s3-ring r1" /><i className="s3-ring r2" /><i className="s3-ring r3" /><i className="s3-core" />
    </div>
  ),
  '/about': () => (
    <div className="s3-globe">
      {GLOBE.map((p, i) => <i key={i} className="s3-dot" style={{ '--lat': `${p.lat}deg`, '--lon': `${p.lon}deg` }} />)}
      <i className="s3-eq" />
    </div>
  ),
  '/why-choose-us': () => (
    <div className="s3-pyramid">
      {[0, 1, 2, 3].map((i) => <i key={i} className="s3-tri" style={{ '--a': `${i * 90}deg` }} />)}
      <i className="s3-base" />
    </div>
  ),
  '/testimonials': () => (
    <div className="s3-carousel">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="s3-card" style={{ '--a': `${i * 45}deg` }}>
          <b>★★★★★</b><span /><span /><span />
        </div>
      ))}
    </div>
  ),
  '/contact': () => (
    <div className="s3-nest"><Cube cls="big" /><Cube cls="small" /></div>
  )
};

export default function Scene3D({ page = '/services' }) {
  const key = Object.keys(PIECES).find((k) => page === k || page.startsWith(`${k}/`)) || '/services';
  const Piece = PIECES[key];
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / Math.max(window.innerWidth / 2, 1);
        const dy = (e.clientY - (r.top + r.height / 2)) / Math.max(window.innerHeight / 2, 1);
        el.style.setProperty('--tx', Math.max(-1, Math.min(1, dx)).toFixed(3));
        el.style.setProperty('--ty', Math.max(-1, Math.min(1, dy)).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="ph-visual ph-3d" ref={ref} aria-hidden="true">
      <span className="orb-glow" />
      <div className="s3-stage">
        <div className="s3-world">
          <div className="s3-main"><Piece /></div>
          <i className="s3-float fl1"><Cube cls="mini" /></i>
          <i className="s3-float fl2"><Cube cls="mini" /></i>
          <i className="s3-float fl3"><span className="s3-gem" /></i>
          <i className="s3-float fl4"><span className="s3-ball" /></i>
          <i className="s3-float fl5"><span className="s3-gem" /></i>
          <i className="s3-float fl6"><span className="s3-ball" /></i>
        </div>
      </div>
      <span className="v-chip v-chip-1">&lt;/&gt;</span>
      <span className="v-chip v-chip-3">24/7</span>
    </div>
  );
}