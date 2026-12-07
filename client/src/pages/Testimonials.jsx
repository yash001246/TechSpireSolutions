import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import Stars from '../components/Stars.jsx';
import LiveComments from '../components/LiveComments.jsx';
import useFeedback from '../hooks/useFeedback.js';

const initial = { name: '', role: '', company: '', project: '', rating: 0, quote: '' };

const filters = [
  { id: 'all', label: 'All reviews', test: () => true },
  { id: '5', label: '5 stars', test: (f) => f.rating === 5 },
  { id: '4', label: '4 stars and up', test: (f) => f.rating >= 4 }
];

const promises = [
  { title: 'Honest feedback', text: 'Good or bad, we read every word and use it to improve.' },
  { title: 'Reviewed by our team', text: 'New reviews appear here after we have read them.' },
  { title: 'Takes two minutes', text: 'A rating and a few lines is all we need.' }
];

export default function Testimonials() {
  const feedback = useFeedback();
  const [form, setForm] = useState(initial);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [filter, setFilter] = useState('all');

  const count = feedback.length;
  const average = count ? feedback.reduce((sum, f) => sum + f.rating, 0) / count : 0;
  const positive = count ? Math.round((feedback.filter((f) => f.rating >= 4).length / count) * 100) : 0;
  const bars = [5, 4, 3, 2, 1].map((n) => {
    const c = feedback.filter((f) => f.rating === n).length;
    return { n, c, pct: count ? Math.round((c / count) * 100) : 0 };
  });

  const [featured, ...others] = feedback;
  const active = filters.find((f) => f.id === filter) || filters[0];
  const list = others.filter(active.test);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.rating) {
      setStatus({ type: 'error', text: 'Please choose a star rating.' });
      return;
    }
    setStatus({ type: 'sending', text: '' });
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setStatus({ type: 'success', text: data.message });
      setForm(initial);
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const who = (f) => [f.role, f.company].filter(Boolean).join(', ');

  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="What our clients say."
        intro="We ask every client for honest feedback at the end of a project. Here is what they told us."
      />

      <section className="section white">
        <div className="container">
          {/* Rating overview */}
          {count > 0 && (
            <div className="tm-overview">
              <div className="tm-score">
                <div className="tm-big">{average.toFixed(1)}</div>
                <Stars value={Math.round(average)} />
                <div className="muted">Average from {count} client {count === 1 ? 'review' : 'reviews'}</div>
              </div>
              <ul className="tm-bars" aria-label="Rating breakdown">
                {bars.map((b) => (
                  <li key={b.n}>
                    <span className="tm-bar-label">{b.n} star</span>
                    <span className="tm-bar"><i style={{ width: `${b.pct}%` }} /></span>
                    <span className="tm-bar-count">{b.c}</span>
                  </li>
                ))}
              </ul>
              <div className="tm-facts">
                <div><strong>{positive}%</strong><span>rated us 4 stars or more</span></div>
                <div><strong>{count}</strong><span>published reviews</span></div>
              </div>
            </div>
          )}

          {/* Featured review */}
          {featured && (
            <figure className="tm-featured">
              <span className="tm-mark" aria-hidden="true">&ldquo;</span>
              <Stars value={featured.rating} />
              <blockquote>{featured.quote}</blockquote>
              <figcaption>
                <span className="tm-avatar" aria-hidden="true">{featured.name.charAt(0)}</span>
                <span>
                  <strong>{featured.name}</strong>
                  <span>{who(featured)}</span>
                </span>
                {featured.project && <span className="tm-chip">{featured.project}</span>}
              </figcaption>
            </figure>
          )}

          {/* Filters */}
          {others.length > 0 && (
            <div className="filters tm-filters" role="group" aria-label="Filter reviews">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={filter === f.id ? 'chip active' : 'chip'}
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label} <span className="chip-count">{others.filter(f.test).length}</span>
                </button>
              ))}
            </div>
          )}

          <div className="tm-grid">
            {list.map((f, i) => (
              <figure key={`${filter}-${f.name}-${f.company}-${i}`} className="tm-card">
                <span className="tm-mark small" aria-hidden="true">&ldquo;</span>
                <Stars value={f.rating} />
                <blockquote>{f.quote}</blockquote>
                <figcaption>
                  <span className={`tm-avatar c${i % 3}`} aria-hidden="true">{f.name.charAt(0)}</span>
                  <span>
                    <strong>{f.name}</strong>
                    <span>{who(f)}</span>
                  </span>
                </figcaption>
                {f.project && <span className="tm-chip">{f.project}</span>}
              </figure>
            ))}
          </div>
          {others.length > 0 && list.length === 0 && <p className="muted">No reviews match this filter yet.</p>}
          {count === 0 && <p className="muted">Client reviews will appear here soon.</p>}
        </div>
      </section>

      <LiveComments />

      <section className="section" id="share">
        <div className="container tm-share">
          <div className="tm-share-intro">
            <div className="eyebrow">Share your experience</div>
            <h2>Worked with us?</h2>
            <p className="lead">
              Tell us how it went. Your feedback helps us improve and helps future clients decide with confidence.
            </p>
            <ul className="tm-promises">
              {promises.map((p) => (
                <li key={p.title}>
                  <span className="tm-tick" aria-hidden="true" />
                  <span>
                    <strong>{p.title}</strong>
                    <span>{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <form className="form tm-form" onSubmit={submit} noValidate>
            <div className="field-row">
              <div className="field">
                <label htmlFor="fb-name">Name</label>
                <input id="fb-name" name="name" value={form.name} onChange={update} required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="fb-company">Company</label>
                <input id="fb-company" name="company" value={form.company} onChange={update} autoComplete="organization" />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="fb-role">Your role</label>
                <input id="fb-role" name="role" value={form.role} onChange={update} autoComplete="organization-title" />
              </div>
              <div className="field">
                <label htmlFor="fb-project">Project we worked on</label>
                <input id="fb-project" name="project" value={form.project} onChange={update} />
              </div>
            </div>

            <fieldset className="rating-field">
              <legend>Your rating</legend>
              <div className="rating-input" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label
                    key={n}
                    className={n <= (hover || form.rating) ? 'rate on' : 'rate'}
                    onMouseEnter={() => setHover(n)}
                  >
                    <input
                      type="radio"
                      name="rating"
                      value={n}
                      checked={form.rating === n}
                      onChange={() => setForm({ ...form, rating: n })}
                    />
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" />
                    </svg>
                    <span className="sr-only">{n} star{n > 1 ? 's' : ''}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="fb-quote">Your feedback</label>
              <textarea id="fb-quote" name="quote" rows="5" value={form.quote} onChange={update} required />
            </div>

            <button className="btn btn-dark" type="submit" disabled={status.type === 'sending'}>
              {status.type === 'sending' ? 'Sending...' : 'Submit feedback'}
            </button>
            {status.text && (
              <p className={status.type === 'success' ? 'notice ok' : 'notice err'} role="status">
                {status.text}
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}