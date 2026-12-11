// Small line icons used on the team profile pages and leader cards.
const I = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></>,
  linkedin: <><rect x="3" y="9" width="4" height="12" /><circle cx="5" cy="5" r="2" fill="currentColor" stroke="none" /><path d="M10 21V9h4v2c1-1.6 2.6-2.4 4.4-2.4C21 8.6 22 10.4 22 13.5V21h-4v-6.6c0-1.4-.6-2.2-1.9-2.2S14 13 14 14.4V21z" /></>,
  x: <><path d="M4 4l16 16M20 4L4 20" /></>,
  github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></>,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" /></>,
  facebook: <><path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.5-3.5 3.7V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5H14V9.2c0-.5.2-.7 0-.7z" /></>,
  whatsapp: <><path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.5z" /><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-.8-.4-1.600-1.200-2-2l.8-1-1-2z" fill="currentColor" stroke="none" /></>,
  website: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3.5 7.5l8.5 6 8.500-6" /></>,
  phone: <><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></>,
  pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  pdf: <><path d="M6 3h8l5 5v13H6z" /><path d="M14 3v5h5" /><path d="M9 15h6M9 18h4" /></>,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.700-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
  close: <><path d="M6 6l12 12M18 6L6 18" /></>,
  download: <><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></>,
  eye: <><path d="M2 12s3.500-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  arrow: <><path d="M7 17L17 7M9 7h8v8" /></>
};
export const PIcon = ({ name }) => (
  <svg className="pm-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[name] || I.link}</svg>
);

export const SOCIAL_LABEL = { instagram: 'Instagram', linkedin: 'LinkedIn', x: 'X (Twitter)', github: 'GitHub', youtube: 'YouTube', facebook: 'Facebook', whatsapp: 'WhatsApp', website: 'Website' };