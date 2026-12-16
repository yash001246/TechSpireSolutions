// Photos are switched off. To add some back, fill these in, e.g.
//   '/': { hero: { src: '/images/team.jpg', alt: 'The team' }, band: [{ src: '/images/a.jpg', alt: '...', caption: '...' }] }
// and  pageFeatures['/about'] = [{ src, alt, eyebrow, title, text, to, cta, flip }]
// Put your own files in client/public/images/.
export const pagePhotos = {};
export const pageFeatures = {};

export const featuresFor = (pathname) => pageFeatures[pathname] || [];
export const photosFor = (pathname) => pagePhotos[pathname] || { hero: null, band: [] };
