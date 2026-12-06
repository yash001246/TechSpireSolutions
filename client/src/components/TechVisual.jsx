// Animated tech graphic for page headers: glowing orbit rings, a floating code window
// with a typing cursor and a few drifting chips. Pure CSS and SVG, no image files.
const lines = [
  { w: '62%', c: 'var(--blue)' },
  { w: '84%', c: 'var(--coral)' },
  { w: '48%', c: 'var(--sun)' },
  { w: '72%', c: 'var(--blue)' },
  { w: '36%', c: 'var(--mint)' }
];

export default function TechVisual() {
  return (
    <div className="ph-visual" aria-hidden="true">
      <svg className="orbit orbit-1" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="190" />
        <circle className="node n1" cx="200" cy="10" r="7" />
        <circle className="node n2" cx="390" cy="200" r="5" />
      </svg>
      <svg className="orbit orbit-2" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="130" />
        <circle className="node n3" cx="200" cy="70" r="6" />
        <circle className="node n4" cx="70" cy="200" r="4" />
      </svg>
      <span className="orb-glow" />
      <div className="code-win">
        <div className="code-bar">
          <i /><i /><i />
          <b>techspire.js</b>
        </div>
        <div className="code-body">
          {lines.map((l, i) => (
            <span key={i} className="code-line" style={{ '--w': l.w, '--c': l.c, '--i': i }} />
          ))}
          <span className="code-caret" />
        </div>
      </div>
      <span className="v-chip v-chip-1">&lt;/&gt;</span>
      <span className="v-chip v-chip-2">{'{ }'}</span>
      <span className="v-chip v-chip-3">24/7</span>
    </div>
  );
}