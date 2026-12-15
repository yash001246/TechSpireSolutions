import { useState } from 'react';

// A real photo that loads lazily and quietly removes itself if the image cannot be loaded.
export default function Photo({ src, alt, className = '', children }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <figure className={`photo ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      {children}
    </figure>
  );
}