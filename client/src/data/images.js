// Real photos for every page. Hosted on Unsplash (free to use) and loaded at runtime.
// To use your OWN photos instead: put files in client/public/images/ and replace a value
// with its path, e.g. '/images/team.jpg'. Anything that fails to load is hidden automatically.
const u = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const P = {
  code: '1498050108023-c5249f4df085',
  team: '1522071820081-009f0129c71c',
  analytics: '1460925895917-afdab827c52f',
  office: '1553877522-43269d4ea984',
  devs: '1551434678-e076c223a692',
  laptops: '1519389950473-47ba0277781c',
  tech: '1531297484001-80022131f5a1',
  workspace: '1504384308090-c894fdcc538d',
  hands: '1486312338219-ce68d2c6f44d',
  meeting: '1556761175-5973dc0f32e7',
  coding: '1517694712202-14dd9538aa97',
  presenting: '1542744173-8e7e53415bb0'
};

// hero = big photo beside the page title; band = three photos under it
export const pagePhotos = {
  '/': {
    hero: { src: u(P.devs), alt: 'Developers working together at a shared desk' },
    band: [
      { src: u(P.code, 900), alt: 'Code on a laptop screen', caption: 'Built with clean code' },
      { src: u(P.meeting, 900), alt: 'Team meeting around a table', caption: 'Planned with you' },
      { src: u(P.analytics, 900), alt: 'Analytics dashboard on a laptop', caption: 'Measured and improved' }
    ]
  },
  '/services': {
    hero: { src: u(P.coding), alt: 'Laptop with code open in an editor' },
    band: [
      { src: u(P.hands, 900), alt: 'Hands typing on a laptop', caption: 'Websites and apps' },
      { src: u(P.workspace, 900), alt: 'Designer workspace with a monitor', caption: 'Design and branding' },
      { src: u(P.analytics, 900), alt: 'Marketing analytics on screen', caption: 'Growth and marketing' }
    ]
  },
  '/portfolio': {
    hero: { src: u(P.presenting), alt: 'Presenting a project to a client' },
    band: [
      { src: u(P.laptops, 900), alt: 'Team reviewing work on laptops', caption: 'Built in the open' },
      { src: u(P.tech, 900), alt: 'Laptop showing a finished product', caption: 'Shipped on time' },
      { src: u(P.office, 900), alt: 'Modern office space', caption: 'Supported after launch' }
    ]
  },
  '/about': {
    hero: { src: u(P.team), alt: 'The team collaborating in an office' },
    band: [
      { src: u(P.office, 900), alt: 'Bright modern office', caption: 'Where we work' },
      { src: u(P.meeting, 900), alt: 'Planning session', caption: 'How we plan' },
      { src: u(P.devs, 900), alt: 'Developers pair programming', caption: 'How we build' }
    ]
  },
  '/testimonials': {
    hero: { src: u(P.meeting), alt: 'A client meeting going well' },
    band: [
      { src: u(P.team, 900), alt: 'Team celebrating a launch', caption: 'Launch day' },
      { src: u(P.presenting, 900), alt: 'Presenting results to a client', caption: 'Results reviews' },
      { src: u(P.laptops, 900), alt: 'Working side by side', caption: 'Working side by side' }
    ]
  },
  '/contact': {
    hero: { src: u(P.hands), alt: 'Typing a message on a laptop' },
    band: [
      { src: u(P.workspace, 900), alt: 'Cosy workspace', caption: 'Remote friendly' },
      { src: u(P.tech, 900), alt: 'Laptop on a desk', caption: 'Reply within a day' },
      { src: u(P.office, 900), alt: 'Office meeting room', caption: 'Meet us anywhere' }
    ]
  }
};

// photo + short text blocks that sit between the content sections of each page
export const pageFeatures = {
  '/': [
    { src: u(P.team, 1400), alt: 'Team planning a project together', eyebrow: 'The people', title: 'Real people behind every project.', text: 'You talk to the same small team from the first call to launch day and after. No hand-offs, no surprises.', to: '/about', cta: 'Meet the team' },
    { src: u(P.hands, 1400), alt: 'Hands typing on a laptop', eyebrow: 'The work', title: 'Built carefully, shipped on time.', text: 'Clear scope in writing, regular updates and clean code you fully own once it is delivered.', to: '/portfolio', cta: 'See our work', flip: true }
  ],
  '/about': [
    { src: u(P.office, 1400), alt: 'Bright modern office', eyebrow: 'Our space', title: 'A small studio with big standards.', text: 'We work remotely and in person with clients across India. Whatever the time zone, you always know what is happening.', to: '/contact', cta: 'Visit or call us' },
    { src: u(P.devs, 1400), alt: 'Developers pair programming', eyebrow: 'Our craft', title: 'We build it the way we would want it built.', text: 'Reviewed code, tested releases and documentation that your next developer will thank you for.', to: '/services', cta: 'What we do', flip: true }
  ],
  '/services': [
    { src: u(P.workspace, 1400), alt: 'Designer workspace', eyebrow: 'How we work', title: 'From first sketch to live product.', text: 'Discovery, design, build, launch and support, all under one roof so nothing gets lost between teams.', to: '/#process', cta: 'See our process' }
  ],
  '/portfolio': [
    { src: u(P.laptops, 1400), alt: 'Team reviewing a project on laptops', eyebrow: 'Behind the scenes', title: 'Every project is a team effort.', text: 'Designers, developers and marketers work in one room, so what you approve is what gets built.', to: '/contact', cta: 'Start yours' }
  ],
  '/contact': [
    { src: u(P.meeting, 1400), alt: 'A friendly planning meeting', eyebrow: 'What happens next', title: 'Send a message and we reply within a day.', text: 'We start with a short call, send a written scope and quote, and begin only when you are happy with it.', to: '/services', cta: 'Browse services' }
  ],
  '/testimonials': [
    { src: u(P.presenting, 1400), alt: 'Presenting finished work to a client', eyebrow: 'Why clients stay', title: 'Honest updates and work they can rely on.', text: 'Most of our projects turn into long relationships because we keep it simple, clear and on schedule.', to: '/contact', cta: 'Work with us' }
  ]
};

export const featuresFor = (pathname) => pageFeatures[pathname] || [];

export const photosFor = (pathname) => pagePhotos[pathname] || pagePhotos['/'];