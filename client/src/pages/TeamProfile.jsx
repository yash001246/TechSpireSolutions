import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import CallToAction from '../components/CallToAction.jsx';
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
  const [openDoc, setOpenDoc] = useState(0);

  const all = everyone();
  const person = all.find((p) => p.slug === slug);
  if (!person) return <Navigate to="/about#team" replace />;

  const others = all.filter((p) => p.slug !== slug);
  const email = person.email || company.email;
  const phone = person.phone || company.phone;
  const phoneLink = person.phone ? `tel:${person.phone.replace(/[^+\d]/g, '')}` : company.phoneLink;
  const wa = company.whatsapp ? `https://wa.me/${company.whatsapp}` : '';
  const socials = (person.socials || []).filter((s) => s.url);
  const links = (person.links || []).filter((l) => l.url);
  const docs = (person.documents || []).filter((d) => d.url);
  const bio = person.bio || [];
  const first = person.name.split(' ')[0];

  const nav = [
    { id: 'about', label: 'About', show: true },
    { id: 'links', label: 'Links', show: socials.length + links.length > 0 },
    { id: 'documents', label: 'Documents', show: docs.length > 0 },
    { id: 'contact', label: 'Contact', show: true }
  ].filter((n) => n.show);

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

            <div className="pf-cta">
              {email && <a className="pm-btn solid" href={`mailto:${email}`}><PIcon name="mail" />Email {first}</a>}
              {wa && <a className="pm-btn" href={wa} target="_blank" rel="noopener noreferrer"><PIcon name="whatsapp" />WhatsApp</a>}
              {docs[0] && <a className="pm-btn" href={docs[0].url} download target="_blank" rel="noopener noreferrer"><PIcon name="download" />Download PDF</a>}
            </div>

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

      {/* In-page menu */}
      <div className="pf-nav-wrap">
        <nav className="container pf-nav" aria-label="Profile sections">
          {nav.map((n) => <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); const el = document.getElementById(n.id); el && el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{n.label}</a>)}
        </nav>
      </div>

      {/* About */}
      <section className="section white" id="about">
        <div className="container pf-split">
          <div>
            <div className="eyebrow">About</div>
            <h2 className="pf-h2">Know {first} better.</h2>
          </div>
          <div className="pf-prose">
            {bio.map((p) => <p key={p} className="pf-text">{p}</p>)}
            {bio.length === 0 && <p className="pf-text muted">More about {first} will be added soon.</p>}
            {person.philosophy && (
              <blockquote className="pm-quote"><span>Philosophy</span>{person.philosophy}</blockquote>
            )}
            {person.facts && person.facts.length > 0 && (
              <dl className="pm-facts">
                {person.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
            )}
            {person.highlights && person.highlights.length > 0 && (
              <div className="pm-chips">{person.highlights.map((h) => <span key={h} className="pm-chip">{h}</span>)}</div>
            )}
          </div>
        </div>
      </section>

      {/* Links */}
      {socials.length + links.length > 0 && (
        <section className="section" id="links">
          <div className="container pf-split">
            <div>
              <div className="eyebrow">Links</div>
              <h2 className="pf-h2">Find {first} online.</h2>
            </div>
            <div className="pf-prose">
              {socials.length > 0 && (
                <div className="pm-socials">
                  {socials.map((s) => (
                    <a key={s.type} className={`pm-social s-${s.type}`} href={s.url} target="_blank" rel="noopener noreferrer">
                      <PIcon name={s.type} /><span>{SOCIAL_LABEL[s.type] || s.type}</span>
                    </a>
                  ))}
                </div>
              )}
              {links.length > 0 && (
                <ul className="pm-links">
                  {links.map((l) => (
                    <li key={l.url}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer">
                        <span className="pm-link-ico"><PIcon name="link" /></span>
                        <span className="pm-link-t"><strong>{l.label}</strong>{l.text && <span>{l.text}</span>}</span>
                        <PIcon name="arrow" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Documents */}
      {docs.length > 0 && (
        <section className="section white" id="documents">
          <div className="container pf-split">
            <div>
              <div className="eyebrow">Documents</div>
              <h2 className="pf-h2">Read it in full.</h2>
            </div>
            <div className="pf-prose">
              {docs.map((d, i) => (
                <div key={d.url} className="pm-doc">
                  <span className="pm-doc-ico"><PIcon name="pdf" /></span>
                  <div className="pm-doc-t"><strong>{d.label}</strong>{d.text && <span>{d.text}</span>}</div>
                  <div className="pm-doc-actions">
                    <button type="button" className="pm-btn" onClick={() => setOpenDoc(openDoc === i ? -1 : i)}><PIcon name="eye" />{openDoc === i ? 'Hide' : 'Read here'}</button>
                    <a className="pm-btn" href={d.url} target="_blank" rel="noopener noreferrer"><PIcon name="arrow" />Open in new tab</a>
                    <a className="pm-btn solid" href={d.url} download><PIcon name="download" />Download</a>
                  </div>
                  {openDoc === i && (
                    <div className="pm-pdf">
                      <iframe src={`${d.url}#view=FitH`} title={d.label} />
                      <p className="muted pm-pdf-note">If the PDF does not show on your device, use Open in new tab or Download.</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section className={docs.length > 0 ? 'section' : 'section white'} id="contact">
        <div className="container pf-split">
          <div>
            <div className="eyebrow">Contact</div>
            <h2 className="pf-h2">Get in touch with {first}.</h2>
          </div>
          <div className="pf-prose">
            <ul className="pf-contact">
              {person.location && <li><span className="pm-link-ico"><PIcon name="pin" /></span><span><small>Based in</small>{person.location}</span></li>}
              {email && <li><span className="pm-link-ico"><PIcon name="mail" /></span><span><small>Email</small><a href={`mailto:${email}`}>{email}</a></span></li>}
              {phone && <li><span className="pm-link-ico"><PIcon name="phone" /></span><span><small>Phone</small><a href={phoneLink}>{phone}</a></span></li>}
              {wa && <li><span className="pm-link-ico"><PIcon name="whatsapp" /></span><span><small>WhatsApp</small><a href={wa} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></span></li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Rest of the team */}
      {others.length > 0 && (
        <section className="section white">
          <div className="container">
            <div className="eyebrow">Leadership</div>
            <h2 className="pf-h2 pf-more-h">Meet the rest of the team.</h2>
            <div className="leaders">
              {others.map((p) => (
                <article key={p.slug} className="leader">
                  <Link to={`/team/${p.slug}`} className="leader-btn" aria-label={`Open ${p.name}'s profile`}>
                    <div className={`leader-photo lp${p.index % 3}`}>
                      <span className="leader-initials" aria-hidden="true">{initialsOf(p.name)}</span>
                      <span className="leader-badge">{p.role}</span>
                      <span className="leader-view">View profile <PIcon name="arrow" /></span>
                    </div>
                    <h3>{p.name}</h3>
                    <p className="leader-role">{p.role}, {company.name}</p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CallToAction title="Have a project in mind?" button="Talk to us" />
    </>
  );
}