import { Link } from 'react-router-dom';

const services = [
  'Web Design & UI/UX',
  'Full-Stack Web Development',
  'E-commerce & Booking Solutions',
  'SEO & Performance Optimization',
  'AI, Cloud & Automation',
  'Maintenance & Support'
];

// The list is rendered twice, so the loop never shows a gap.
// The second copy is hidden from screen readers and keyboard focus.
export default function ServicesMarquee() {
  return (
    <section className="svc-marquee" aria-label="Our core services">
      <div className="svc-marquee-mask">
        <div className="svc-marquee-track">
          {[0, 1].map((copy) => (
            <ul className="svc-marquee-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
              {services.map((s) => (
                <li key={s}>
                  <Link to="/services" tabIndex={copy === 1 ? -1 : undefined}>{s}</Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}