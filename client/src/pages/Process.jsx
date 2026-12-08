import PageHeader from '../components/PageHeader.jsx';
import CallToAction from '../components/CallToAction.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Timeline from '../components/Timeline.jsx';
import Icon from '../components/Icon.jsx';
import TechMarquee from '../components/TechMarquee.jsx';
import Faq from '../components/Faq.jsx';
import { processSteps, needFromYou, principles } from '../data/extras.js';

const faqs = [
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

export default function Process() {
  return (
    <>
      <PageHeader
        eyebrow="Process"
        title="A clear path from first call to launch."
        intro="Every project follows the same six steps, so you always know what is happening and what comes next."
      />

      {/* Timeline */}
      <section className="section white">
        <div className="container">
          <SectionHead eyebrow="Six steps" title="From idea to launch." text="Scroll down to follow a project from the first conversation to long-term support. Timings are typical and depend on your scope." />
          <Timeline steps={processSteps} />
        </div>
      </section>

      {/* How we work with you */}
      <section className="section">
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
      <section className="section white">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
          <Faq items={faqs} />
        </div>
      </section>

      <CallToAction title="Let's plan your first step." button="Get in touch" />
    </>
  );
}