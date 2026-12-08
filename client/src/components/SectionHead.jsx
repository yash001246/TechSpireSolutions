// Small heading block used by the new sections: eyebrow, title and an optional short line.
export default function SectionHead({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`nx-head${center ? ' center' : ''}${light ? ' light' : ''}`}>
      {eyebrow && <div className={light ? 'eyebrow light' : 'eyebrow'}>{eyebrow}</div>}
      <h2>{title}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}