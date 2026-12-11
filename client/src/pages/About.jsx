import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import CallToAction from '../components/CallToAction.jsx';
import company, { reasons, comparison } from '../data/company.js';
import founder from '../data/founder.js';
import team from '../data/team.js';
import { slugify } from '../data/profiles.js';
import { PIcon } from '../components/ProfileIcons.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import CountUp from '../components/CountUp.jsx';
import TechMarquee from '../components/TechMarquee.jsx';
import { values, aboutFacts } from '../data/extras.js';

const initials = company.founder
  .split(' ')
  .map((w) => w.charAt(0))
  .join('');

const initialsOf = (name) => name.split(' ').map((w) => w.charAt(0)).join('').slice(0, 2);

// A leader card. Click it to open that person's profile page (/team/their-name).
function Leader({ person, index }) {
  const [failed, setFailed] = useState(false);
  return (
    <article className="leader">
      <Link to={`/team/${slugify(person.name)}`} className="leader-btn" aria-label={`Open ${person.name}'s profile`}>
        <div className={`leader-photo lp${index % 3}`}>
          {person.photo && !failed ? (
            <img src={person.photo} alt="" loading="lazy" onError={() => setFailed(true)} />
          ) : (
            <span className="leader-initials" aria-hidden="true">{initialsOf(person.name)}</span>
          )}
          <span className="leader-badge">{person.badge || person.role}</span>
          <span className="leader-view">View profile <PIcon name="arrow" /></span>
        </div>
        <h3>{person.name}</h3>
        <p className="leader-role">{person.role}, {company.name}</p>
        {person.about && <p className="muted">{person.about}</p>}
      </Link>
    </article>
  );
}

export default function About() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Innovating the future of technology."
        intro={`${company.name} is a dynamic and fast-growing technology company delivering comprehensive digital solutions to businesses of all sizes.`}
      />

      <section className="section white">
        <div className="container split">
          <div>
            <h2>Who we are</h2>
          </div>
          <div className="prose">
            <p>
              We provide 26+ professional IT and digital services designed to help brands build, scale and succeed in
              today's competitive digital landscape.
            </p>
            <p>
              With a strong focus on innovation, quality and client satisfaction, we combine technical expertise with
              strategic thinking to deliver impactful results.
            </p>
            <Link to="/services" className="link-arrow">Explore our services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stats">
            {company.stats.map((s) => (
              <div key={s.label} className="stat">
                <div className="stat-value">{s.value}</div>
                <div className="muted">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="facts-line">
            Founded in <strong>{company.founded}</strong> by <strong>{company.founder}</strong>. Support: {company.support}.
          </p>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="eyebrow light">Why choose TechSpire</div>
          <h2>What sets us apart</h2>
          <div className="grid-3">
            {reasons.map((r) => (
              <div key={r.title} className="line-card light">
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="container">
          <h2>Our approach compared</h2>
          <div className="compare">
            <div className="compare-col old">
              <h3>{comparison.traditional.title}</h3>
              <ul className="ticks muted-ticks">
                {comparison.traditional.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div className="compare-vs" aria-hidden="true">VS</div>
            <div className="compare-col new">
              <h3>{comparison.techspire.title}</h3>
              <ul className="ticks">
                {comparison.techspire.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section founder" id="founder">
        <div className="container founder-grid">
          <div className="founder-photo">
            {founder.photo && !photoFailed ? (
              <img src={founder.photo} alt={company.founder} onError={() => setPhotoFailed(true)} />
            ) : (
              <span className="founder-initials" aria-hidden="true">{initials}</span>
            )}
            <span className="founder-badge">Founder</span>
          </div>

          <div className="founder-copy">
            <div className="eyebrow">Meet the founder</div>
            <h2>{company.founder}</h2>
            <p className="founder-role">{company.founderRole}, {company.name}</p>

            {founder.bio.map((p) => (
              <p key={p} className="founder-bio">{p}</p>
            ))}

            <blockquote className="founder-quote">
              <span className="founder-quote-label">His philosophy</span>
              {founder.philosophy}
            </blockquote>

            <dl className="founder-facts">
              {founder.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <Link to={`/team/${slugify(company.founder)}`} className="btn btn-primary founder-more">
              View full profile <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="team">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Leadership</div>
              <h2>Meet the team behind TechSpire.</h2>
            </div>
          </div>
          <div className="leaders">
            {[{ name: company.founder, role: 'Founder', photo: founder.photo }, ...team].map((p, i) => (
              <Leader key={p.name} person={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="section dark nx-dark">
        <div className="container">
          <div className="nx-stats light">
            {aboutFacts.map((f) => (
              <div key={f.label} className="nx-stat">
                <strong><CountUp value={f.value} /></strong>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What we believe" title="The values behind our work." text="These four ideas guide how we plan, build and support every project." />
          <div className="nx-grid four">
            {values.map((v) => (
              <article key={v.title} className="nx-card">
                <span className="nx-icon"><Icon name={v.icon} /></span>
                <h3>{v.title}</h3>
                <p className="muted">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tmq-section">
        <TechMarquee />
      </section>

      <section className="section white">
        <div className="container split">
          <div>
            <h2>Our promise</h2>
          </div>
          <div className="prose">
            <p>
              {company.name} is committed to delivering innovative, reliable and result-driven digital solutions that
              help businesses grow and succeed in the modern digital era. We aim to build long-term partnerships based on
              trust, quality and performance.
            </p>
            <p className="pull">We don't just create digital products. We create digital success stories.</p>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}