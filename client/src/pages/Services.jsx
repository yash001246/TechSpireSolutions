import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import FeaturePhoto from '../components/FeaturePhoto.jsx';
import PagePhotos from '../components/PagePhotos.jsx';
import CallToAction from '../components/CallToAction.jsx';
import { serviceGroups, services, stack } from '../data/services.js';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import TechMarquee from '../components/TechMarquee.jsx';
import Faq from '../components/Faq.jsx';
import { engagements, industries, servicesFaqs } from '../data/extras.js';

export default function Services() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(services.map((s) => s.category)))];
  const q = query.trim().toLowerCase();
  const matches = (s) =>
    (category === 'All' || s.category === category) &&
    (!q || `${s.name} ${s.summary} ${s.category}`.toLowerCase().includes(q));

  const groups = serviceGroups
    .map((g) => ({ ...g, items: g.items.filter(matches) }))
    .filter((g) => g.items.length > 0);
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={`${services.length} services. One team.`}
        intro="Complete digital solutions under one roof: development, design and marketing, with 24/7 support after launch. Open any service to see what is included."
      />

      <section className="section white">
        <div className="container">
          {/* Search and filter */}
          <div className="svc-toolbar">
            <label className="svc-search">
              <span className="sr-only">Search services</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, e.g. app, SEO, logo"
              />
            </label>
            <div className="filters tight" role="group" aria-label="Filter by category">
              {categories.map((c) => (
                <button
                  key={c}
                  className={category === c ? 'chip active' : 'chip'}
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <p className="muted svc-count" aria-live="polite">
            {total} {total === 1 ? 'service' : 'services'}
            {q ? ` matching "${query.trim()}"` : ''}
          </p>

          {groups.map((g) => (
            <div key={g.title} className="svc-group">
              <div className="svc-group-head">
                <div>
                  <h2 className="h3">{g.title}</h2>
                  <p className="muted">{g.text}</p>
                </div>
                <span className="plan-length">{g.items.length} services</span>
              </div>
              <div className="svc-grid">
                {g.items.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="svc-card">
                    <span className="svc-card-cat">{s.category}</span>
                    <span className="svc-name">{s.name}</span>
                    <span className="svc-summary">{s.summary}</span>
                    <span className="svc-card-go">
                      View details <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {total === 0 && (
            <div className="svc-empty">
              <h3>No services match your search.</h3>
              <p className="muted">Try a different word, or tell us what you need and we will help.</p>
              <div className="btn-row">
                <button className="btn btn-outline" onClick={() => { setQuery(''); setCategory('All'); }}>Clear search</button>
                <Link to="/contact" className="btn btn-dark">Talk to us</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <FeaturePhoto page="/services" index={0} />

      <section className="section">
        <div className="container">
          <h2>Technologies we work with</h2>
          <div className="grid-4">
            {stack.map((s) => (
              <div key={s.title} className="line-card">
                <h3>{s.title}</h3>
                <div className="filters tight">
                  {s.items.map((t) => (
                    <span key={t} className="chip static">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="muted stack-note">and more, depending on what your project needs.</p>
        </div>
      </section>

      {/* How you can work with us */}
      <section className="section white">
        <div className="container">
          <SectionHead eyebrow="Ways to work with us" title="Choose the setup that fits your project." text="Start small or go big. Every option comes with clear scope, honest pricing and a team you can reach." />
          <div className="nx-grid">
            {engagements.map((e) => (
              <article key={e.title} className="nx-card">
                <span className="nx-icon"><Icon name={e.icon} /></span>
                <h3>{e.title}</h3>
                <p className="muted">{e.text}</p>
                <ul className="nx-points">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Industries" title="Experience across many industries." text="Whatever your field, we bring the same clear process and the same attention to detail." />
          <div className="nx-chips">
            {industries.map((i) => (
              <span key={i} className="nx-chip">{i}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section tmq-section">
        <TechMarquee />
      </section>

      {/* FAQ */}
      <section className="section white">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" title="Questions about our services." />
          <Faq items={servicesFaqs} />
        </div>
      </section>

      <PagePhotos page="/services" />

      <CallToAction title="Not sure what you need?" button="Talk to us" />
    </>
  );
}