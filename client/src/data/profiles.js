// Extra details shown when someone clicks a leader card on the About page.
// The key is the person's name in lowercase with dashes (Vinay Verma -> 'vinay-verma').
// Fill in only what you have: any link, number or file that is left empty is simply not shown.
//
// socials: type can be instagram, linkedin, x, github, youtube, facebook, whatsapp, website
// links:   any extra links (portfolio, booking page, article...), shown as a list
// documents: PDFs. Put the file in client/public/team/ and write its path, for example '/team/vinay-verma-profile.pdf'
const profiles = {
  'vinay-verma': {
    tagline: 'Founder of TechSpire Solutions. Think big, build smart, and create something that lasts.',
    location: 'Lucknow, India',
    email: 'contact@vinayverma.dev',     // leave empty to use the company email from company.js
    phone: '+91 63924 93623',     // leave empty to use the company phone from company.js
    socials: [
      { type: 'instagram', url: 'https://www.instagram.com/x.vinay.vermaaa?cnvx=MTdzNDNkaDNteTYxbQ==' },   // e.g. https://www.instagram.com/yourhandle
      { type: 'linkedin', url: 'https://www.linkedin.com/in/rajpootvinay' },    // e.g. https://www.linkedin.com/in/yourname
      { type: 'x', url: '' },
      { type: 'github', url: '' },
      { type: 'youtube', url: '' },
      { type: 'facebook', url: '' }
    ],
    links: [
      // { label: 'Portfolio', text: 'A selection of projects I have led', url: 'https://...' }
    ],
    // highlights: ['Web & app development', 'AI and machine learning', 'Cybersecurity', 'Digital services'],
    // documents: [
    //   { label: 'Profile (PDF)', text: 'Background, vision and experience', url: '/team/vinay-verma-profile.pdf' }
    // ]
  },
  'saurabh-singh': {
    tagline: 'CMD of TechSpire Solutions.',
    location: '',
    email: '',
    phone: '',
    socials: [
      { type: 'instagram', url: '' },
      { type: 'linkedin', url: 'https://www.linkedin.com/in/the-veloura-soul/' },
      { type: 'x', url: '' }
    ],
    links: [],
    highlights: [],
    documents: [
      // { label: 'Profile (PDF)', text: 'Background and experience', url: '/team/saurabh-singh-profile.pdf' }
    ]
  }
};

export const slugify = (name = '') => name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default profiles;