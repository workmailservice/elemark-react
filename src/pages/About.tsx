import { usePageMeta } from '../components/Layout';
import { CtaBand, IndustriesGrid, PageBanner, SectionHeading, VerticalCards } from '../components/Blocks';
import {
  CompassIcon, FlaskIcon, GlobeIcon, HandshakeIcon, ShieldIcon, TargetIcon,
} from '../components/Icons';

const VALUES = [
  { icon: <FlaskIcon size={26} />, title: 'Product Expertise', text: 'Understanding industrial product specifications and applications.' },
  { icon: <HandshakeIcon size={26} />, title: 'Reliable Sourcing', text: 'Working with dependable manufacturing and supply partners.' },
  { icon: <ShieldIcon size={26} />, title: 'Quality Focus', text: 'Attention to product specifications and quality requirements.' },
  { icon: <GlobeIcon size={26} />, title: 'Global Trade', text: 'Supporting domestic and international procurement requirements.' },
];

const STRENGTHS = [
  'Focused portfolio in industrial minerals, construction chemicals and welding solutions',
  'Qualified manufacturers and mines with consistent quality',
  'Technical documentation and samples for every product',
  'Flexible packaging — from 25 kg bags to bulk container loads',
  'Competitive pricing through efficient sourcing and logistics',
  'Responsive support from enquiry to delivery and beyond',
];

export default function About() {
  usePageMeta('About Us', 'About Elemark Impex LLP — a Nagpur-based global sourcing and industrial supply company for industrial minerals, construction chemicals and welding solutions.');

  return (
    <>
      <PageBanner
        crumbs={[{ to: '/', label: 'Home' }, { label: 'About Us' }]}
        eyebrow="About Elemark Impex LLP"
        title="Connecting Industries. Delivering Trust."
        tagline="A global sourcing and industrial supply partner for industrial minerals, construction chemicals and welding solutions."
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
                materials and equipment that build infrastructure and power industry.
              </p>
              <p>
                Our business is built around three focused verticals: <strong>Industrial Minerals</strong>, serving
                ferroalloy, steel and other industrial applications; <strong>Construction Chemicals</strong>, serving
                construction chemical manufacturers and concrete admixture producers; and <strong>Welding Solutions</strong>,
                serving workshops, fabricators and industrial users.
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
              To be a dependable link between producers and industries by supplying quality industrial minerals,
              construction chemicals and welding solutions with consistency, transparency and service excellence.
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
          <VerticalCards detail="serving" />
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
