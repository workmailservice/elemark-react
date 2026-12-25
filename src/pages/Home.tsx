import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/Layout';
import { CtaBand, IndustriesGrid, ProductCard, ProductGridSkeleton, SectionHeading, VerticalCards } from '../components/Blocks';
import CountUp from '../components/CountUp';
import { ArrowRightIcon, GlobeIcon, HandshakeIcon, ShieldIcon, TruckIcon } from '../components/Icons';
import { useProducts } from '../lib/products';
import { VERTICALS, type Vertical } from '../lib/types';

const WHY = [
  { icon: <ShieldIcon size={26} />, title: 'Quality Assured', text: 'Products sourced from qualified manufacturers, with batch-wise COA and test reports.' },
  { icon: <GlobeIcon size={26} />, title: 'Global Sourcing Network', text: 'Established supplier relationships across India and international markets.' },
  { icon: <TruckIcon size={26} />, title: 'Consistent Supply', text: 'Scheduled dispatches and bulk logistics to keep your operations running.' },
  { icon: <HandshakeIcon size={26} />, title: 'Transparent Dealing', text: 'Clear specifications, competitive pricing and honest timelines — every time.' },
];

const STEPS = [
  { n: '01', title: 'Share Requirement', text: 'Tell us the product, grade, quantity and delivery location.' },
  { n: '02', title: 'Specification & Quote', text: 'We match the right grade and send TDS, COA and a competitive quote.' },
  { n: '03', title: 'Sample & Approval', text: 'Samples are arranged for trials where required.' },
  { n: '04', title: 'Supply & Support', text: 'Packed, documented and delivered on schedule — with ongoing support.' },
];

export default function Home() {
  usePageMeta('', 'Elemark Impex LLP supplies industrial minerals (MnO, MnO₂), construction chemicals (sodium gluconate, admixtures, PCE) and ARC welding solutions to domestic and international markets.');
  const { products, loading } = useProducts();

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="hero">
        <svg className="hero-swoosh" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-100 700 C 400 800, 1100 640, 1540 140" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="60" />
          <path d="M-100 680 C 420 770, 1100 610, 1540 100" fill="none" stroke="url(#heroGold)" strokeWidth="3" pathLength={1} className="swoosh-draw" />
          <defs>
            <linearGradient id="heroGold" x1="0" x2="1">
              <stop offset="0" stopColor="#E3C164" stopOpacity="0" />
              <stop offset=".45" stopColor="#E3C164" />
              <stop offset="1" stopColor="#B8862F" />
            </linearGradient>
          </defs>
        </svg>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">Global Sourcing &amp; Industrial Supply</span>
            <h1>
              Connecting Industries.
              <span>Delivering Trust.</span>
            </h1>
            <div className="hero-lead">
              <p>
                Elemark Impex LLP supplies industrial minerals, construction chemicals and welding solutions to businesses
                across domestic and international markets.
              </p>
              <p>
                With a focus on product quality, dependable sourcing and consistent supply, we work with manufacturers,
                distributors and industrial buyers to meet their procurement requirements.
              </p>
            </div>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-gold">Explore Products <ArrowRightIcon size={18} /></Link>
              <Link to="/contact#enquiry" className="btn btn-ghost-light">Send an Inquiry</Link>
            </div>
            <ul className="hero-stats">
              <li><strong><CountUp to={3} /></strong><span>Business Verticals</span></li>
              <li><strong><CountUp to={5} /></strong><span>Core Products</span></li>
              <li><strong><CountUp to={6} suffix="+" /></strong><span>Industries Served</span></li>
            </ul>
          </div>
          <div className="hero-card">
            <img src="/logo-mark.png" alt="" className="hero-mark" width="120" height="120" />
            <div className="hero-card-rows">
              {(Object.keys(VERTICALS) as Vertical[]).map((v) => (
                <Link key={v} to={`/products#${v}`} className="hero-vertical">
                  <span className="hero-vertical-num">{VERTICALS[v].short}</span>
                  <span className="hero-vertical-name">{VERTICALS[v].label}</span>
                  <span className="hero-vertical-items">{VERTICALS[v].items}</span>
                  <ArrowRightIcon size={18} className="hero-vertical-arrow" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Verticals ─── */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What We Supply"
            title="Three Focused Business Verticals"
            intro="Industrial minerals, construction chemicals and welding solutions — sourced and supplied with consistent quality."
          />
          <VerticalCards />
        </div>
      </section>

      {/* ─── Products ─── */}
      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="Our Products" title="Products We Deliver" intro="Reliable grades, documented quality and supply you can plan around." />
          <div className="product-grid">
            {loading ? <ProductGridSkeleton count={5} /> : products!.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
          <div className="center-actions">
            <Link to="/products" className="btn btn-outline">View All Products <ArrowRightIcon size={18} /></Link>
          </div>
        </div>
      </section>

      {/* ─── Why us ─── */}
      <section className="section">
        <div className="container why-layout">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why Elemark Impex"
              title="Your Trusted Partner in Industrial Supply"
              intro="We bring together quality industrial minerals, construction chemicals and welding solutions to serve businesses across global markets — backed by reliable supply, product knowledge and lasting business relationships."
            />
            <Link to="/about" className="btn btn-navy">About Our Company <ArrowRightIcon size={18} /></Link>
          </div>
          <div className="why-grid">
            {WHY.map((w) => (
              <div key={w.title} className="why-item">
                <span className="why-icon">{w.icon}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Industries ─── */}
      <section className="section section-navy">
        <div className="container">
          <SectionHeading light eyebrow="Industries We Serve" title="Supplying Core Industries" />
          <IndustriesGrid />
        </div>
      </section>

      {/* ─── Process ─── */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="How We Work" title="Simple, Transparent Process" />
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.n} className="step">
                <span className="step-num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
