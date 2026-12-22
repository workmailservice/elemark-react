import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/Layout';
import { CtaBand, IndustriesGrid, PageBanner, SectionHeading } from '../components/Blocks';
import {
  ArrowRightIcon, CompassIcon, FlaskIcon, GemIcon, GlobeIcon, HandshakeIcon, ShieldIcon, TargetIcon, TruckIcon, DocIcon,
} from '../components/Icons';

const VALUES = [
  { icon: <ShieldIcon size={26} />, title: 'Integrity', text: 'Honest specifications, transparent pricing and commitments we keep.' },
  { icon: <DocIcon size={26} />, title: 'Quality', text: 'Every lot backed by documentation — COA, TDS and test reports.' },
  { icon: <TruckIcon size={26} />, title: 'Reliability', text: 'Consistent supply schedules our customers can plan production around.' },
  { icon: <HandshakeIcon size={26} />, title: 'Partnership', text: 'Long-term relationships with suppliers and customers alike.' },
];

const STRENGTHS = [
  'Focused portfolio in construction chemicals and industrial minerals',
  'Qualified manufacturers and mines with consistent quality',
  'Technical documentation and samples for every product',
  'Flexible packaging — from 25 kg bags to bulk container loads',
  'Competitive pricing through efficient sourcing and logistics',
  'Responsive support from enquiry to delivery and beyond',
];

export default function About() {
  usePageMeta('About Us', 'About Elemark Impex LLP — a Nagpur-based global sourcing and industrial supply company for construction chemicals and industrial minerals.');

  return (
    <>
      <PageBanner
        crumbs={[{ to: '/', label: 'Home' }, { label: 'About Us' }]}
        eyebrow="About Elemark Impex LLP"
        title="Connecting Industries. Delivering Trust."
        tagline="A global sourcing and industrial supply partner for construction chemicals and industrial minerals."
      />

      {/* Who we are */}
      <section className="section">
        <div className="container about-intro">
          <div>
            <SectionHeading align="left" eyebrow="Who We Are" title="Your Trusted Partner in Industrial Supply" />
            <div className="prose">
              <p>
                Elemark Impex LLP is a global sourcing and industrial supply company headquartered in Nagpur, Maharashtra —
                at the heart of India. We connect industrial buyers with reliable manufacturers and producers, supplying the
                raw materials that build infrastructure and power metallurgical industries.
              </p>
              <p>
                Our business is built around two focused verticals: <strong>Construction Chemicals</strong>, serving admixture
                manufacturers, ready-mix concrete plants and infrastructure projects; and <strong>Industrial Minerals</strong>,
                serving ferro alloy producers, steel plants and manganese processing industries.
              </p>
              <p>
                By combining a strong sourcing network with a commitment to quality and transparency, we help our customers
                secure the right material, at the right specification, delivered on time.
              </p>
            </div>
          </div>
          <div className="about-figure">
            <img src="/logo-full.jpg" alt="Elemark Impex LLP — Connecting Industries. Delivering Trust." width="768" height="512" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section section-soft">
        <div className="container mv-grid">
          <article className="mv-card">
            <span className="mv-icon"><TargetIcon size={28} /></span>
            <h3>Our Mission</h3>
            <p>
              To be a dependable link between producers and industries by supplying quality construction chemicals and
              industrial minerals with consistency, transparency and service excellence.
            </p>
          </article>
          <article className="mv-card">
            <span className="mv-icon"><CompassIcon size={28} /></span>
            <h3>Our Vision</h3>
            <p>
              To become a trusted name in global industrial sourcing — known for quality, integrity and long-term
              partnerships across India and international markets.
            </p>
          </article>
        </div>
      </section>

      {/* What we do */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="What We Do" title="Our Business Verticals" />
          <div className="verticals-grid">
            <article className="vertical-card">
              <span className="vertical-icon"><FlaskIcon size={30} strokeWidth={1.5} /></span>
              <span className="vertical-num">Vertical 01</span>
              <h3>Construction Chemicals</h3>
              <p>Concrete admixtures, Polycarboxylate Ether (PCE), Sodium Gluconate and other construction chemical raw materials.</p>
              <p className="vertical-meta"><strong>Serving:</strong> Construction chemical manufacturers, concrete admixture manufacturers, RMC companies and the infrastructure industry.</p>
              <Link to="/products#construction-chemicals" className="text-link">Explore <ArrowRightIcon size={16} /></Link>
            </article>
            <article className="vertical-card is-gold">
              <span className="vertical-icon"><GemIcon size={30} strokeWidth={1.5} /></span>
              <span className="vertical-num">Vertical 02</span>
              <h3>Industrial Minerals</h3>
              <p>Manganese Oxide (MnO) and Manganese Dioxide (MnO₂) in multiple grades and particle sizes.</p>
              <p className="vertical-meta"><strong>Serving:</strong> Ferro alloy manufacturers, the steel industry, manganese processing industries and other industrial consumers.</p>
              <Link to="/products#industrial-minerals" className="text-link">Explore <ArrowRightIcon size={16} /></Link>
            </article>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-navy">
        <div className="container">
          <SectionHeading light eyebrow="Our Values" title="What We Stand For" />
          <div className="values-grid">
            {VALUES.map((v) => (
              <div key={v.title} className="value-item">
                <span className="value-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section">
        <div className="container why-layout">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why Choose Us"
              title="Strengths That Set Us Apart"
              intro="From the first enquiry to the final delivery, we make industrial sourcing simple and dependable."
            />
            <div className="about-location">
              <GlobeIcon size={22} />
              <span>Based in <strong>Nagpur, India</strong> — serving customers across India and global markets.</span>
            </div>
          </div>
          <ul className="strength-list">
            {STRENGTHS.map((s, i) => (
              <li key={s}><span>{String(i + 1).padStart(2, '0')}</span>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="Industries We Serve" title="Who We Work With" />
          <IndustriesGrid />
        </div>
      </section>

      <CtaBand title="Let's Build a Reliable Supply Partnership" />
    </>
  );
}
