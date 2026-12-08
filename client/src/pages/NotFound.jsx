import { Link } from 'react-router-dom';
import { quickLinks } from '../data/extras.js';

export default function NotFound() {
  return (
    <section className="section nf">
      <div className="container nf-inner">
        <div className="nf-art" aria-hidden="true">
          <span className="nf-num">4</span>
          <span className="nf-orbit"><i /><i /></span>
          <span className="nf-num">4</span>
        </div>
        <div className="eyebrow">Error 404</div>
        <h1>This page does not exist.</h1>
        <p className="lead">The link may be broken or the page may have moved. Here are some places to go instead.</p>
        <div className="btn-row">
          <Link to="/" className="btn btn-dark">Back to home</Link>
          <Link to="/contact" className="btn btn-outline">Contact us</Link>
        </div>
        <ul className="nf-links">
          {quickLinks.map((l) => (
            <li key={l.to}><Link to={l.to}>{l.label} <span aria-hidden="true">&rarr;</span></Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}