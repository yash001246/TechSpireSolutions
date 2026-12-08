// A slow, endless strip of technology names. Pauses when the mouse is over it.
const defaults = [
  'React', 'Node.js', 'MongoDB', 'Express', 'Python', 'Java', 'AWS', 'Azure', 'Vercel', 'GitHub',
  'Figma', 'Photoshop', 'Illustrator', 'Premiere Pro', 'DaVinci Resolve', 'After Effects'
];

export default function TechMarquee({ items = defaults, label = 'Tools and technologies we use' }) {
  return (
    <div className="tmq" role="group" aria-label={label}>
      <div className="tmq-track">
        {[0, 1].map((n) => (
          <ul key={n} className="tmq-list" aria-hidden={n === 1 ? 'true' : undefined}>
            {items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}