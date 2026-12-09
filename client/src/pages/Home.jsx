import { useState } from 'react';
import { Link } from 'react-router-dom';
import Stars from '../components/Stars.jsx';
import CountUp from '../components/CountUp.jsx';
import Faq from '../components/Faq.jsx';
import Icon from '../components/Icon.jsx';
import ServicesMarquee from '../components/ServicesMarquee.jsx';
import useFeedback from '../hooks/useFeedback.js';
import useProjects from '../hooks/useProjects.js';
import company, { reasons } from '../data/company.js';
import { getThumb } from '../utils/media.js';

const heroWords = ['We', 'build', 'tech', 'that', 'climbs.'];

// Split panel under the hero: hover (or tap) a side to expand it. Edit the text freely.
const heroSplit = [
  {
    key: 'build', tag: '01', title: 'Build', to: '/services',
    text: 'Websites, web apps, e-commerce and cloud, engineered to be fast, secure and easy to grow.',
    items: ['Web design & UI/UX', 'Full-stack MERN apps', 'E-commerce & booking', 'Cloud & hosting']
  },
  {
    key: 'grow', tag: '02', title: 'Grow', to: '/services',
    text: 'Brand, content and marketing that bring the right people to what you have built.',
    items: ['SEO & digital marketing', 'Graphic design & branding', 'Video & motion', 'Social media']
  }
];

const heroChecks = ['On-time delivery', '24/7 support', 'Clear, written scope'];

// Core services shown on the home page (edit text freely)
const coreServices = [
  { icon: 'design', title: 'Web Design & UI/UX', text: 'Clean, brand-led interfaces that are easy to use on every screen.' },
  { icon: 'code', title: 'Full-Stack Web Development', text: 'Scalable MERN applications, from business websites to custom platforms.' },
  { icon: 'cart', title: 'E-commerce & Booking Solutions', text: 'Online stores, secure payments and booking flows that are simple to manage.' },
  { icon: 'search', title: 'SEO & Performance Optimization', text: 'Fast load times, clean structure and search-friendly content that gets found.' },
  { icon: 'ai', title: 'AI, Cloud & Automation', text: 'Smart tools, cloud hosting and automation that save time and cut costs.' },
  { icon: 'support', title: 'Maintenance & Support', text: 'Hosting, updates and ongoing improvements after launch.' }
];

const steps = [
  { icon: 'chat', title: 'Discover', text: 'We listen, learn your goals and agree on scope, timeline and budget in writing.' },
  { icon: 'design', title: 'Design', text: 'Wireframes and visual design you can review and change before any code is written.' },
  { icon: 'code', title: 'Build', text: 'We develop in short cycles and show real progress at every step.' },
  { icon: 'rocket', title: 'Launch & grow', text: 'We deploy, test, support and keep improving as your business grows.' }
];

// Edit these questions and answers freely
const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'A business website usually takes 2 to 6 weeks, and custom web or mobile apps take longer. We confirm the timeline in writing before we start, based on your scope.'
  },
  {
    q: 'How much will it cost?',
    a: 'It depends on what you need. Tell us about your project and we will send a clear, itemised quote, with no hidden charges.'
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes. We offer hosting, monitoring, updates and fixes, with 24/7 customer assistance for the projects we maintain.'
  },
  {
    q: 'Will I own the website or app you build?',
    a: 'Yes. You own your code, content and accounts. We hand everything over when the project is complete.'
  },
  {
    q: 'Can you work with clients outside India?',
    a: 'Yes. We work with clients in India and abroad, and keep in touch over WhatsApp, email and video calls.'
  },
  {
    q: 'Do you also do video editing and graphic design?',
    a: 'Yes. Besides web and app development, we edit videos and Reels and design logos, brand kits and social media creatives. See them in our portfolio.'
  }
];

export default function Home() {
  const { projects } = useProjects();
  const feedback = useFeedback();

  const [side, setSide] = useState('build');

  return (
    <>
      {/* 1. Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-inner">
            <div className="hero-eyebrow">
              <span className="live-dot" aria-hidden="true" />
              {company.tagline}
            </div>
            <h1 className="hero-title" aria-label="We build tech that climbs.">
              {heroWords.map((word, i) => (
                <span key={word} className={i === heroWords.length - 1 ? 'word accent' : 'word'} aria-hidden="true">
                  <span style={{ animationDelay: `${180 + i * 100}ms` }}>{word}</span>
                </span>
              ))}
            </h1>
            <p className="lead">
              {company.name} is a dynamic and fast-growing technology company delivering comprehensive digital
              solutions to businesses of all sizes.
            </p>
            <div className="btn-row">
              <Link to="/services" className="btn btn-dark">Our services</Link>
              <Link to="/contact" className="btn btn-outline">Start a project</Link>
            </div>
            <ul className="hero-checks">
              {heroChecks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="hero-media">
            <video
              className="hero-video"
              src="/hero.mp4"
              poster="/hero-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="Illustration of the TechSpire team building web, cloud and marketing solutions"
            />
            <div className="float-chip chip-a">
              <strong>26+</strong>
              <span>digital services</span>
            </div>
            <div className="float-chip chip-b">
              <span className="live-dot" aria-hidden="true" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>

        {/* Split section */}
        <div className="container">
          <div className="hero-split" data-side={side}>
            {heroSplit.map((p) => (
              <Link
                key={p.key}
                to={p.to}
                className={side === p.key ? `hs-panel hs-${p.key} on` : `hs-panel hs-${p.key}`}
                onMouseEnter={() => setSide(p.key)}
                onFocus={() => setSide(p.key)}
                onClick={(e) => { if (side !== p.key) { e.preventDefault(); setSide(p.key); } }}
              >
                <span className="hs-tag">{p.tag}</span>
                <h2 className="hs-title">{p.title}</h2>
                <p className="hs-text">{p.text}</p>
                <ul className="hs-list">
                  {p.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
                <span className="hs-go">Explore <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust numbers */}
      <section className="trust">
        <div className="container">
          <div className="trust-bar">
            {company.stats.map((s) => (
              <div key={s.label} className="trust-item">
                <strong><CountUp value={s.value} /></strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services loop: the top 6 services, scrolling non-stop under the numbers */}
      <ServicesMarquee />

      {/* 2. Company about */}
      <section className="section white">
        <div className="container split">
          <div>
            <div className="eyebrow">About {company.name}</div>
            <h2>A creative technology studio for growing businesses.</h2>
          </div>
          <div className="prose">
            <p>
              {company.name} designs and builds fast, modern websites, apps and digital products. We combine clear
              strategy and thoughtful design to turn ideas into experiences that look sharp, load quickly and convert
              visitors into customers.
            </p>
            <p>
              Founded in {company.founded} by {company.founder}, we work with clients in India and abroad, and act as an
              extension of your team from the first sketch to launch and beyond.
            </p>
            <Link to="/about" className="link-arrow">More about us</Link>
          </div>
        </div>
      </section>

      {/* 3. Core services */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Core services</h2>
            <Link to="/services" className="link-arrow">View all 26+ services</Link>
          </div>
          <div className="grid-3 home-grid">
            {coreServices.map((s) => (
              <div key={s.title} className="line-card">
                <span className="icon-tile"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why choose us */}
      <section className="section dark why-section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow light">Why choose us</div>
              <h2>Built around your goals.</h2>
            </div>
            <Link to="/why-choose-us" className="link-arrow">Read more</Link>
          </div>
          <div className="grid-3 home-grid">
            {reasons.map((r, i) => (
              <div key={r.title} className="line-card light">
                <span className="reason-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section white">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">How we work</div>
              <h2>From idea to launch in four steps.</h2>
            </div>
            <Link to="/process" className="link-arrow">See our full process</Link>
          </div>
          <div className="how-grid">
            {steps.map((s, i) => (
              <div key={s.title} className="how-step">
                <span className="how-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="icon-tile"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Showcase portfolio */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Portfolio showcase</h2>
            <Link to="/portfolio" className="link-arrow">See full portfolio</Link>
          </div>
          <div className="case-grid">
            {projects.slice(0, 4).map((p, i) => {
              const thumb = getThumb(p);
              const hasImage = Boolean(thumb);
              return (
                <article key={`${p.slug}-${i}`} className="case-card">
                  <div
                    className={hasImage ? 'case-media has-image' : 'case-media'}
                    style={{ background: p.color, color: hasImage ? '#fff' : p.textColor }}
                  >
                    {hasImage && <img className="case-img" src={thumb} alt={`${p.name} preview`} loading="lazy" />}
                    {!hasImage && <span className="case-orb" style={{ background: p.accent }} aria-hidden="true" />}
                    <span className="case-sector">{p.category || p.sector}</span>
                    <span className="case-title-on">{p.name}</span>
                  </div>
                  <div className="case-body">
                    <div className="case-meta">
                      {p.tags.map((t) => (
                        <span key={t} className="project-tag">{t}</span>
                      ))}
                      {p.year && <span className="case-year">{p.year}</span>}
                    </div>
                    <h3>{p.title}</h3>
                    <p className="case-summary">{p.summary}</p>
                    <Link to="/portfolio" className="project-link">
                      View in portfolio <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Reviews */}
      <section className="section white">
        <div className="container">
          <div className="section-head">
            <h2>What our clients say</h2>
            <Link to="/testimonials" className="link-arrow">Read all reviews</Link>
          </div>
          {feedback.length > 0 ? (
            <div className="grid-3 reviews">
              {feedback.slice(0, 3).map((f) => (
                <figure key={f.name + f.company} className="review">
                  <Stars value={f.rating} />
                  <blockquote>{f.quote}</blockquote>
                  <figcaption>
                    <span className="avatar" aria-hidden="true">{f.name.charAt(0)}</span>
                    <span>
                      <strong>{f.name}</strong>
                      <span className="muted">{[f.role, f.company].filter(Boolean).join(', ')}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="muted">Reviews from our clients will appear here soon.</p>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container faq-wrap">
          <div>
            <div className="eyebrow">FAQ</div>
            <h2>Questions? We have answers.</h2>
            <p className="muted faq-note">
              Cannot find what you are looking for? <Link to="/contact" className="link-arrow">Ask us directly</Link>
            </p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}