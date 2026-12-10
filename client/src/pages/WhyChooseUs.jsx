import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import CallToAction from '../components/CallToAction.jsx';
import company, { comparison } from '../data/company.js';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import TechMarquee from '../components/TechMarquee.jsx';
import Faq from '../components/Faq.jsx';
import Timeline from '../components/Timeline.jsx';
import { guarantees, whyFaqs, processSteps, needFromYou, principles } from '../data/extras.js';

// Edit any text below freely. Numbers on top come from src/data/company.js.
const reasons = [
  {
    title: '26+ specialized services',
    text: 'Websites, apps, cloud, AI, cybersecurity, marketing and support, all under one roof. You do not need to manage five different vendors for one product.'
  },
  {
    title: 'Experienced and skilled team',
    text: 'Designers, developers and strategists who have worked with clients in India and abroad, and who care about clean code and clear communication.'
  },
  {
    title: 'Client-centric approach',
    text: 'We start with your goals, your users and your budget, then shape the solution around them. No copy-paste templates, no unnecessary extras.'
  },
  {
    title: 'On-time project delivery',
    text: 'A structured process with clear milestones, regular updates and honest timelines, so you always know what is done and what is next.'
  },
  {
    title: '24/7 support and maintenance',
    text: 'Hosting, monitoring, updates and fixes after launch. When something needs attention, someone from our team is there to help.'
  },
  {
    title: 'Innovation-driven strategy',
    text: 'Modern technologies such as React, Node.js, cloud and AI, chosen because they solve your problem and not because they are trendy.'
  }
];

const processFaqs = [
  {
    q: 'What services does TechSpire Solutions offer?',
    a: 'We provide end-to-end IT services including software development, web and mobile app development, cloud solutions and digital transformation services tailored to business needs.'
  },
  {
    q: 'How do you ensure project quality?',
    a: 'We follow agile methodology, conduct regular testing and maintain continuous client communication to ensure high-quality and timely delivery.'
  },
  {
    q: 'What is your project timeline?',
    a: 'Timelines depend on project complexity, but we ensure clear milestones and timely delivery with regular progress updates.'
  },
  {
    q: 'What technologies do you work with?',
    a: 'We work with modern technologies like React, Node.js, Python, Java, cloud platforms (AWS/Azure) and more.'
  },
  {
    q: 'How do you handle client requirements?',
    a: 'We start with requirement analysis to understand your goals, audience and business needs, then agree on a roadmap with timelines and milestones before development begins.'
  },
  {
    q: 'What about pricing?',
    a: 'Our pricing is flexible and depends on project scope, features and duration. We offer cost-effective solutions without compromising quality.'
  },
  {
    q: 'Do you provide support after delivery?',
    a: 'Yes, we offer post-deployment support, maintenance and updates to ensure smooth performance.'
  }
];

const allFaqs = [...whyFaqs, ...processFaqs];

const promises = [
  'Clear, written scope and pricing before we start',
  'Regular progress updates, not silence until launch day',
  'Mobile-friendly, fast and secure by default',
  'You own your code, content and accounts',
  'Honest advice, even when it means a smaller project',
  'Support that continues after the project goes live'
];

export default function WhyChooseUs() {
  const [, projects, clients, care] = company.stats;
  const facts = [projects, clients, care];

  return (
    <>
      <PageHeader
        eyebrow="Why choose us"
        title="Technology partners who care about your growth."
        intro={`${company.name} combines strategy, design and engineering to deliver digital solutions that work for your business today and scale with you tomorrow.`}
      />

      {/* Numbers */}
      <section className="section white">
        <div className="container">
          <div className="stats">
            {facts.map((f) => (
              <div key={f.label} className="stat">
                <div className="stat-value">{f.value}</div>
                <div className="muted">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Six reasons */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Six reasons businesses work with us</h2>
          </div>
          <div className="grid-3 why-grid">
            {reasons.map((r, i) => (
              <div key={r.title} className="line-card">
                <span className="why-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{r.title}</h3>
                <p className="muted">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section white">
        <div className="container">
          <div className="eyebrow">The difference</div>
          <h2>A smarter way to go digital.</h2>
          <div className="compare">
            <div className="compare-col old">
              <h3>{comparison.traditional.title}</h3>
              <ul className="ticks muted-ticks">
                {comparison.traditional.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="compare-vs" aria-hidden="true">vs</div>
            <div className="compare-col new">
              <h3>{comparison.techspire.title}</h3>
              <ul className="ticks">
                {comparison.techspire.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process: six steps */}
      <section className="section" id="process">
        <div className="container">
          <SectionHead eyebrow="Our process" title="From first call to launch, in six steps." text="Scroll down to follow a project from the first conversation to long-term support. Timings are typical and depend on your scope." />
          <Timeline steps={processSteps} />
        </div>
      </section>

      {/* Working together */}
      <section className="section white">
        <div className="container">
          <SectionHead eyebrow="Working together" title="What you can expect along the way." />
          <div className="nx-grid four">
            {principles.map((p) => (
              <article key={p.title} className="nx-card">
                <span className="nx-icon"><Icon name={p.icon} /></span>
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="section dark">
        <div className="container">
          <div className="eyebrow light">Our promise</div>
          <h2>What you can always expect from us.</h2>
          <ul className="ticks promise-list">
            {promises.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="btn-row">
            <Link to="/services" className="btn btn-light">Explore our services</Link>
            <Link to="/portfolio" className="btn btn-ghost">See our work</Link>
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="section white">
        <div className="container">
          <SectionHead eyebrow="Our guarantees" title="Commitments you can count on." text="Four simple promises that apply to every project we take on." />
          <div className="nx-grid four">
            {guarantees.map((g) => (
              <article key={g.title} className="nx-card">
                <span className="nx-icon"><Icon name={g.icon} /></span>
                <h3>{g.title}</h3>
                <p className="muted">{g.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What we need */}
      <section className="section dark nx-dark">
        <div className="container nx-split">
          <SectionHead light eyebrow="To get started" title="What we need from you." text="A little preparation helps us start faster and build exactly what you have in mind." />
          <ul className="nx-checks">
            {needFromYou.map((n) => (
              <li key={n}>
                <span className="nx-check" aria-hidden="true"><Icon name="check" /></span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tmq-section">
        <TechMarquee />
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" title="Questions about working with us?" />
          <Faq items={allFaqs} />
        </div>
      </section>

      <CallToAction title="Ready to build something that lasts?" button="Talk to us" />
    </>
  );
}