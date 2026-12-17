import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PIcon, SOCIAL_LABEL } from '../components/ProfileIcons.jsx';
import company from '../data/company.js';
import founder from '../data/founder.js';
import team from '../data/team.js';
import profiles, { slugify } from '../data/profiles.js';

// A full profile page for the founder or a team member, at /team/their-name
// (for example /team/vinay-verma). Details come from data/profiles.js, data/team.js and data/founder.js.

const initialsOf = (name = '') => name.split(' ').map((w) => w.charAt(0)).join('').slice(0, 2);

function everyone() {
  return [
    { name: company.founder, role: 'Founder', photo: founder.photo, bio: founder.bio, philosophy: founder.philosophy, facts: founder.facts },
    ...team
  ].map((p, i) => ({ index: i, slug: slugify(p.name), ...p, ...(profiles[slugify(p.name)] || {}) }));
}

export default function TeamProfile() {
  const { slug } = useParams();
  const [photoFailed, setPhotoFailed] = useState(false);

  const all = everyone();
  const person = all.find((p) => p.slug === slug);
  if (!person) return <Navigate to="/about#team" replace />;

  const socials = (person.socials || []).filter((s) => s.url);
  const docs = (person.documents || []).filter((d) => d.url);
  const bio = (Array.isArray(person.bio) ? person.bio : person.bio ? [person.bio] : []).filter(Boolean);
  const links = (person.links || []).filter((l) => l.url);
  const highlights = person.highlights || [];
  const first = person.name.split(' ')[0];

  return (
    <>
      {/* Hero */}
      <section className="pf-hero" data-word={first} style={{ '--wl': first.length }}>
        <div className="container pf-hero-grid">
          <div className="pf-hero-copy">
            <Link to="/about#team" className="pf-back">← Back to team</Link>
            <div className="eyebrow">{person.role}, {company.name}</div>
            <h1 className="pf-name">{person.name}</h1>
            {person.tagline && <p className="lead pf-tagline">{person.tagline}</p>}

            {docs[0] && (
              <div className="pf-cta">
                <a className="pm-btn" href={docs[0].url} download target="_blank" rel="noopener noreferrer"><PIcon name="download" />Download PDF</a>
              </div>
            )}

            {socials.length > 0 && (
              <div className="pf-icons" aria-label="Social links">
                {socials.map((s) => (
                  <a key={s.type} className={`pf-icon s-${s.type}`} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={SOCIAL_LABEL[s.type] || s.type} title={SOCIAL_LABEL[s.type] || s.type}>
                    <PIcon name={s.type} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className={`pf-photo lp${person.index % 3}`}>
            {person.photo && !photoFailed ? (
              <img src={person.photo} alt={person.name} onError={() => setPhotoFailed(true)} />
            ) : (
              <span className="pf-initials" aria-hidden="true">{initialsOf(person.name)}</span>
            )}
            <span className="leader-badge">{person.badge || person.role}</span>
          </div>
        </div>
      </section>

      {/* About */}
      {(bio.length > 0 || highlights.length > 0 || person.location) && (
        <section className="pf-section" id="about">
          <div className="container pf-block">
            <div className="eyebrow">About {first}</div>
            <div className="pf-block-body">
              {bio.map((para, n) => <p key={n} className="pf-bio">{para}</p>)}
              {person.location && <p className="pf-loc">📍 {person.location}</p>}
              {highlights.length > 0 && (
                <div className="pf-tags">
                  {highlights.map((h) => <span key={h} className="tl-chip">{h}</span>)}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Social links */}
      {(socials.length > 0 || links.length > 0) && (
        <section className="pf-section" id="links">
          <div className="container pf-block">
            <div className="eyebrow">Social links</div>
            <ul className="pf-linklist">
              {socials.map((s) => (
                <li key={s.type}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    <span className="pf-li-ic"><PIcon name={s.type} /></span>
                    <span className="pf-li-t"><b>{SOCIAL_LABEL[s.type] || s.type}</b><small>{s.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</small></span>
                    <span className="pf-li-go" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
              {links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    <span className="pf-li-ic"><PIcon name="website" /></span>
                    <span className="pf-li-t"><b>{l.label}</b>{l.text && <small>{l.text}</small>}</span>
                    <span className="pf-li-go" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}