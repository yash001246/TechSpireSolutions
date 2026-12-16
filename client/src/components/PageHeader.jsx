import { Link, useLocation } from 'react-router-dom';
import Photo from './Photo.jsx';
import { photosFor } from '../data/images.js';

// Shared hero for every inner page: breadcrumb, eyebrow pill, big title, intro with a real photo and a giant outlined word behind the heading.
export default function PageHeader({ eyebrow, title, intro }) {
  const { pathname } = useLocation();
  const { hero } = photosFor(pathname);
  const words = typeof title === 'string' ? title.split(' ') : null;

  return (
    <>
    <section className={`page-header${hero && hero.src ? ' has-photo-img' : ''}`} data-word={typeof eyebrow === 'string' ? eyebrow : undefined}
      style={typeof eyebrow === 'string' ? { '--wl': eyebrow.length } : undefined}
    >
      <span className="ph-grid" aria-hidden="true" />
      <span className="ph-blobs" aria-hidden="true" />
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{eyebrow}</span>
        </nav>
        <div className="eyebrow hero-eyebrow">
          <span className="live-dot" aria-hidden="true" />
          {eyebrow}
        </div>
        {words ? (
          <h1 className="page-title" aria-label={title}>
            {words.map((word, i) => (
              <span key={`${word}-${i}`} className={`word${i === words.length - 1 ? ' accent' : ''}`} aria-hidden="true">
                <span style={{ animationDelay: `${150 + i * 80}ms` }}>{word}</span>
              </span>
            ))}
          </h1>
        ) : (
          <h1>{title}</h1>
        )}
        {intro && <p className="lead">{intro}</p>}
      </div>
      {hero && hero.src && <Photo src={hero.src} alt={hero.alt} className="ph-photo" />}
    </section>
    </>
  );
}