import Photo from './Photo.jsx';
import { photosFor } from '../data/images.js';

// Three real photos in a row, shown under the page hero on every page.
export default function PagePhotos({ page }) {
  const { band } = photosFor(page);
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