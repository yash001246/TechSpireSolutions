import Photo from './Photo.jsx';
import { photosFor } from '../data/images.js';

// Row of photos. Renders nothing while no photos are set in data/images.js.
export default function PagePhotos({ page }) {
  const { band } = photosFor(page);
  if (!band || !band.length) return null;
  return (
    <section className="photo-band" aria-label="Photos">
      <div className="container photo-band-grid">
        {band.map((p) => (
          <Photo key={p.src} src={p.src} alt={p.alt} className="photo-card">
            <figcaption>{p.caption}</figcaption>
          </Photo>
        ))}
      </div>
    </section>
  );
}