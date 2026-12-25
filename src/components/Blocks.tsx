import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { VERTICALS, type Product, type Vertical } from '../lib/types';
import ProductVisual from './ProductVisual';
import { ArrowRightIcon, BoltIcon, FlaskIcon, GemIcon, MailIcon } from './Icons';
import { INDUSTRIES } from '../data/industries';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'center' | 'left';
  light?: boolean;
}) {
  return (
    <div className={`section-heading align-${align}${light ? ' is-light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export function PageBanner({
  eyebrow,
  title,
  tagline,
  children,
  crumbs,
}: {
  eyebrow?: string;
  title?: ReactNode;
  tagline?: ReactNode;
  children?: ReactNode;
  crumbs?: { to?: string; label: string }[];
}) {
  return (
    <section className="page-banner">
      <svg className="banner-swoosh" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-50 280 C 300 330, 850 260, 1250 40" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="26" />
        <path d="M-50 258 C 320 300, 860 236, 1250 24" fill="none" stroke="url(#bannerGold)" strokeWidth="2.5" pathLength={1} className="swoosh-draw" />
        <defs>
          <linearGradient id="bannerGold" x1="0" x2="1">
            <stop offset="0" stopColor="#E3C164" stopOpacity="0" />
            <stop offset=".5" stopColor="#E3C164" />
            <stop offset="1" stopColor="#B8862F" />
          </linearGradient>
        </defs>
      </svg>
      <div className="container page-banner-inner">
        {crumbs && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={i}>
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                {i < crumbs.length - 1 && <i>/</i>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}
        {title && <h1>{title}</h1>}
        {tagline && <p className="banner-tagline">{tagline}</p>}
        {children}
      </div>
    </section>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const url = `/products/${product.slug}`;
  return (
    <article className="product-card">
      <Link to={url} className="product-card-media" tabIndex={-1} aria-hidden="true">
        <ProductVisual product={product} />
      </Link>
      <div className="product-card-body">
        <h3><Link to={url}>{product.name}</Link></h3>
        <p>{product.short_description}</p>
        <div className="product-card-actions">
          <Link to={url} className="btn btn-outline btn-sm">
            View Details <ArrowRightIcon size={16} />
          </Link>
          <Link to={`${url}#enquiry`} className="btn btn-navy btn-sm">
            <MailIcon size={16} /> Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProductGridSkeleton({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="product-card is-skeleton" aria-hidden="true">
          <div className="product-visual product-visual-card" />
          <div className="product-card-body"><span /><span /><span /></div>
        </div>
      ))}
    </>
  );
}

export function IndustriesGrid() {
  return (
    <div className="industries-grid">
      {INDUSTRIES.map((ind) => (
        <div key={ind.name} className="industry-tile">
          <span className="industry-icon">{ind.icon}</span>
          <h3>{ind.name}</h3>
          <p>{ind.description}</p>
        </div>
      ))}
    </div>
  );
}

const VERTICAL_EXTRAS: Record<Vertical, { icon: ReactNode; tone: string; list: string[]; serving: string }> = {
  'construction-chemicals': {
    icon: <FlaskIcon size={30} strokeWidth={1.5} />,
    tone: '',
    list: ['Sodium Gluconate', 'Selected chemical raw materials', 'Concrete Admixtures', 'Polycarboxylate Ether (PCE)'],
    serving: 'Construction chemical manufacturers, concrete admixture producers, RMC companies and related industries.',
  },
  'industrial-minerals': {
    icon: <GemIcon size={30} strokeWidth={1.5} />,
    tone: ' is-gold',
    list: ['Manganese Oxide (MnO)', 'Manganese Dioxide (MnO₂)', 'Custom grades & particle sizes', 'Bulk & contract supply'],
    serving: 'Ferroalloy manufacturers, the steel industry and other industrial applications.',
  },
  'welding-solutions': {
    icon: <BoltIcon size={30} strokeWidth={1.5} />,
    tone: '',
    list: ['Industrial ARC welding machines', 'Solutions for workshops & fabricators', 'Equipment for industrial users'],
    serving: 'Workshops, fabricators and industrial users.',
  },
};

/** The three business verticals as cards. `detail="list"` shows key items, `"serving"` shows who each serves. */
export function VerticalCards({ detail = 'list' }: { detail?: 'list' | 'serving' }) {
  return (
    <div className="verticals-grid">
      {(Object.keys(VERTICALS) as Vertical[]).map((v) => {
        const x = VERTICAL_EXTRAS[v];
        return (
          <article key={v} className={`vertical-card${x.tone}`}>
            <span className="vertical-icon">{x.icon}</span>
            <span className="vertical-num">{VERTICALS[v].short}</span>
            <h3>{VERTICALS[v].label}</h3>
            <p>{VERTICALS[v].description}</p>
            {detail === 'list' ? (
              <ul className="check-list">{x.list.map((i) => <li key={i}>{i}</li>)}</ul>
            ) : (
              <p className="vertical-meta"><strong>Serving:</strong> {x.serving}</p>
            )}
            <Link to={`/products#${v}`} className="text-link">View {VERTICALS[v].label} <ArrowRightIcon size={16} /></Link>
          </article>
        );
      })}
    </div>
  );
}

export function CtaBand({
  title = 'Looking for Reliable Industrial Supply Solutions?',
  text = 'Share your product, grade and quantity requirements. Our team will respond with specifications, pricing and delivery timelines.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link to="/contact#enquiry" className="btn btn-gold">Get a Quote <ArrowRightIcon size={18} /></Link>
          <Link to="/contact" className="btn btn-ghost-light">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
