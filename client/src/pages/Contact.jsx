import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import FeaturePhoto from '../components/FeaturePhoto.jsx';
import PagePhotos from '../components/PagePhotos.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import Faq from '../components/Faq.jsx';
import company from '../data/company.js';
import { nextSteps, contactFaqs } from '../data/extras.js';

const initial = { name: '', email: '', company: '', topic: 'project', budget: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'sending', text: 'Sending...' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setStatus({ type: 'success', text: data.message || 'Thanks. We will be in touch.' });
      setForm(initial);
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const cards = [
    { icon: 'mail', label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { icon: 'phone', label: 'Call', value: company.phone, href: company.phoneLink },
    { icon: 'chat', label: 'WhatsApp', value: 'Message us', href: `https://wa.me/${company.whatsapp}`, external: true },
    { icon: 'globe', label: 'Website', value: company.website, href: company.websiteUrl, external: true },
    { icon: 'pin', label: 'Where we work', value: company.address },
    { icon: 'clock', label: 'Support', value: company.support }
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        title="Let's connect and build something amazing together."
        intro={`${company.motto} Send us a message and we will get back to you.`}
      />

      {/* Quick contact cards */}
      <section className="section white nx-contact-top">
        <div className="container">
          <div className="nx-contact-cards">
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="nx-icon"><Icon name={c.icon} /></span>
                  <span className="nx-contact-text">
                    <span className="muted">{c.label}</span>
                    <strong>{c.value}</strong>
                  </span>
                </>
              );
              return c.href ? (
                <a
                  key={c.label}
                  className="nx-contact-card"
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {inner}
                </a>
              ) : (
                <div key={c.label} className="nx-contact-card">{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section">
        <div className="container nx-contact-grid">
          <div className="nx-contact-intro">
            <SectionHead eyebrow="Send a message" title="Tell us about your project." text="Share a few details and we will reply with ideas, questions or a call invitation." />
            <ul className="nx-checks plain">
              <li><span className="nx-check" aria-hidden="true"><Icon name="check" /></span>Free first conversation</li>
              <li><span className="nx-check" aria-hidden="true"><Icon name="check" /></span>Clear, written quote</li>
              <li><span className="nx-check" aria-hidden="true"><Icon name="check" /></span>Your idea stays confidential</li>
            </ul>
          </div>

          <form className="form nx-form" onSubmit={submit} noValidate>
            <div className="field-row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" value={form.name} onChange={update} required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={update} required autoComplete="email" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="company">Company (optional)</label>
              <input id="company" name="company" value={form.company} onChange={update} autoComplete="organization" />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="topic">I am contacting you about</label>
                <select id="topic" name="topic" value={form.topic} onChange={update}>
                  <option value="project">A new project</option>
                  <option value="hello">Just saying hi</option>
                  <option value="careers">Careers</option>
                  <option value="internship">Internships</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="budget">Budget (optional)</label>
                <select id="budget" name="budget" value={form.budget} onChange={update}>
                  <option value="">Not sure yet</option>
                  <option value="<10k">Under $10k</option>
                  <option value="10-50k">$10k to $50k</option>
                  <option value="50-150k">$50k to $150k</option>
                  <option value="150k+">$150k+</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="6" value={form.message} onChange={update} required />
            </div>
            <button className="btn btn-dark" type="submit" disabled={status.type === 'sending'}>
              {status.type === 'sending' ? 'Sending...' : 'Send message'}
            </button>
            {status.text && status.type !== 'sending' && (
              <p className={status.type === 'success' ? 'notice ok' : 'notice err'} role="status">
                {status.text}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* What happens next */}
      <section className="section white">
        <div className="container">
          <SectionHead eyebrow="What happens next" title="Three simple steps." />
          <div className="nx-steps three">
            {nextSteps.map((s, i) => (
              <div key={s.title} className="nx-step">
                <span className="nx-step-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="nx-icon"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FeaturePhoto page="/contact" index={0} />

      <section className="section">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" title="Before you write." />
          <Faq items={contactFaqs} />
        </div>
      </section>
      <PagePhotos page="/contact" />
    </>
  );
}