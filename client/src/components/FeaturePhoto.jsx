import { Link } from 'react-router-dom';
import Photo from './Photo.jsx';
import { featuresFor } from '../data/images.js';

// A full-width photo with a short message beside it. Drop it between two sections:
// <FeaturePhoto page="/about" index={0} />
export default function FeaturePhoto({ page, index = 0 }) {
  const f = featuresFor(page)[index];
  if (!f) return null;
  return (
    <section className={`section feature-photo${f.flip ? ' flip' : ''}`}>
      <div className="container feature-grid">
        <Photo src={f.src} alt={f.alt} className="feature-img" />
        <div className="feature-copy">
          <div className="eyebrow">{f.eyebrow}</div>
          <h2>{f.title}</h2>
          <p className="lead">{f.text}</p>
          {f.to && <Link to={f.to} className="btn btn-outline">{f.cta}</Link>}
        </div>
      </div>
    </section>
  );
}