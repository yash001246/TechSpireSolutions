import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import FeaturePhoto from '../components/FeaturePhoto.jsx';
import PagePhotos from '../components/PagePhotos.jsx';
import Stars from '../components/Stars.jsx';
import LiveComments from '../components/LiveComments.jsx';
import useFeedback from '../hooks/useFeedback.js';

const MIN = 20;
const MAX = 1500;
const labels = { 5: 'Excellent', 4: 'Great', 3: 'Good', 2: 'Fair', 1: 'Poor' };

// Review formatting: the first sentence becomes a bold headline, the rest is the body.
// Long reviews are clamped to a few lines with a "Read more" toggle.
function formatReview(quote = '') {
  const text = quote.trim().replace(/\s+/g, ' ');
  const m = text.match(/^(.{12,110}?[.!?])\s+(.+)$/);
  return m ? { head: m[1], body: m[2] } : { head: '', body: text };
}
const initials = (name = '') => name.trim().split(/\s+/).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('') || '?';
const monthYear = (d) => {
  if (!d) return '';
  const t = new Date(d);
  return Number.isNaN(t.getTime()) ? '' : t.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
};

function ReviewCard({ f, i = 0, preview = false }) {
  const [open, setOpen] = useState(false);
  const { head, body } = formatReview(f.quote);
  const long = (head + body).length > 210;
  const who = [f.role, f.company].filter(Boolean).join(', ');
  const date = monthYear(f.createdAt);
  return (
    <figure className={preview ? 'tm-card tm-rv is-preview' : 'tm-card tm-rv'}>
      <div className="rv-top">
        <span className="rv-score"><b>{f.rating ? f.rating.toFixed(1) : '0.0'}</b></span>
        <span className="rv-meta">
          <Stars value={f.rating || 0} />
          <span className="rv-label">{labels[f.rating] || 'Select a rating'}</span>
        </span>
        {date && <time className="rv-date">{date}</time>}
      </div>
      <blockquote className={long && !open ? 'rv-text clamp' : 'rv-text'}>
        {head && <strong className="rv-head">{head}</strong>}
        {body || (!head && <span className="muted">Your feedback will appear here.</span>)}
      </blockquote>
      {long && (
        <button type="button" className="rv-more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Show less' : 'Read more'}
        </button>
      )}
      <figcaption>
        <span className={`tm-avatar c${i % 3}`} aria-hidden="true">{initials(f.name) || '?'}</span>
        <span className="rv-who">
          <strong>{f.name || 'Your name'}</strong>
          {who && <span>{who}</span>}
        </span>
        {!preview && <span className="rv-verified" title="Reviewed and published by TechSpire">Verified client</span>}
      </figcaption>
      {f.project && <span className="tm-chip">{f.project}</span>}
    </figure>
  );
}

const sorts = [
  { id: 'new', label: 'Newest first', fn: (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0) },
  { id: 'high', label: 'Highest rated', fn: (a, b) => b.rating - a.rating },
  { id: 'low', label: 'Lowest rated', fn: (a, b) => a.rating - b.rating }
];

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
  const [sort, setSort] = useState('new');
  const [query, setQuery] = useState('');

  const count = feedback.length;
  const average = count ? feedback.reduce((sum, f) => sum + f.rating, 0) / count : 0;
  const positive = count ? Math.round((feedback.filter((f) => f.rating >= 4).length / count) * 100) : 0;
  const bars = [5, 4, 3, 2, 1].map((n) => {
    const c = feedback.filter((f) => f.rating === n).length;
    return { n, c, pct: count ? Math.round((c / count) * 100) : 0 };
  });

  const [featured, ...others] = feedback;
  const active = filters.find((f) => f.id === filter) || filters[0];
  const sorter = (sorts.find((x) => x.id === sort) || sorts[0]).fn;
  const q = query.trim().toLowerCase();
  const list = useMemo(
    () =>
      others
        .filter(active.test)
        .filter((f) => !q || [f.name, f.company, f.project, f.quote].join(' ').toLowerCase().includes(q))
        .sort(sort === 'new' && !others.some((f) => f.createdAt) ? () => 0 : sorter),
    [others, active, q, sort] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setStatus({ type: 'error', text: 'Please tell us your name.' });
      return;
    }
    if (!form.rating) {
      setStatus({ type: 'error', text: 'Please choose a star rating.' });
      return;
    }
    if (form.quote.trim().length < MIN) {
      setStatus({ type: 'error', text: `Please write at least ${MIN} characters so your review is useful to others.` });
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
                  <span>{who(featured)}{monthYear(featured.createdAt) ? ` · ${monthYear(featured.createdAt)}` : ''}</span>
                </span>
                {featured.project && <span className="tm-chip">{featured.project}</span>}
              </figcaption>
            </figure>
          )}

          {/* Filters, search and sort */}
          {others.length > 0 && (
            <div className="tm-toolbar">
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
              <div className="tm-tools">
                <label className="tm-search">
                  <span className="sr-only">Search reviews</span>
                  <input type="search" placeholder="Search reviews" value={query} onChange={(e) => setQuery(e.target.value)} />
                </label>
                <label className="tm-sort">
                  <span className="sr-only">Sort reviews</span>
                  <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    {sorts.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
                  </select>
                </label>
              </div>
            </div>
          )}

          <div className="tm-grid">
            {list.map((f, i) => (
              <ReviewCard key={`${filter}-${sort}-${f._id || f.name}-${i}`} f={f} i={i} />
            ))}
          </div>
          {others.length > 0 && list.length === 0 && <p className="muted">No reviews match your filters yet.</p>}
          {count === 0 && <p className="muted">Client reviews will appear here soon.</p>}
        </div>
      </section>

      <LiveComments />

      <FeaturePhoto page="/testimonials" index={0} />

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
              <textarea id="fb-quote" name="quote" rows="5" maxLength={MAX} value={form.quote} onChange={update} required
                placeholder="Start with one sentence that sums it up, for example: Great team, delivered on time. Then add the details." />
              <div className={form.quote.trim().length >= MIN ? 'rv-count ok' : 'rv-count'}>
                <span>{form.quote.trim().length < MIN ? `${MIN - form.quote.trim().length} more characters needed` : 'Looks good'}</span>
                <span>{form.quote.length}/{MAX}</span>
              </div>
            </div>

            <div className="rv-preview">
              <div className="rv-preview-label">Live preview: this is how your review will look</div>
              <ReviewCard f={form} preview />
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

      <PagePhotos page="/testimonials" />

      <section className="section dark tm-cta">
        <div className="container tm-cta-in">
          <div>
            <div className="eyebrow">Your turn</div>
            <h2>Want to be our next success story?</h2>
            <p className="lead">Tell us about your idea. We reply the same working day.</p>
          </div>
          <Link to="/contact" className="btn btn-light">Start a project <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}