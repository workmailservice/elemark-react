import { Link, useParams } from 'react-router-dom';
import { usePageMeta } from '../components/Layout';
import { PageBanner, ProductCard, SectionHeading } from '../components/Blocks';
import ProductVisual from '../components/ProductVisual';
import EnquiryForm from '../components/EnquiryForm';
import { ArrowRightIcon, BoxIcon, CheckIcon, MailIcon, WhatsAppIcon } from '../components/Icons';
import { useProducts } from '../lib/products';
import { VERTICALS } from '../lib/types';
import { whatsappUrl } from '../lib/config';
import NotFound from './NotFound';

export default function ProductDetail() {
  const { slug } = useParams();
  const { products, loading } = useProducts();
  const product = products?.find((p) => p.slug === slug);

  usePageMeta(product?.name ?? (loading ? 'Products' : 'Product not found'), product?.short_description);

  if (loading) {
    return (
      <div className="container section"><div className="loading-block" aria-busy="true">Loading product…</div></div>
    );
  }
  if (!product) return <NotFound />;

  const vertical = VERTICALS[product.vertical];
  const related = products!.filter((p) => p.slug !== product.slug && p.vertical === product.vertical).slice(0, 3);
  const paragraphs = product.overview.split(/\n\s*\n/).filter(Boolean);

  return (
    <>
      {/* 1. Product banner */}
      <PageBanner
        crumbs={[
          { to: '/', label: 'Home' },
          { to: '/products', label: 'Products' },
          { to: `/products#${product.vertical}`, label: vertical.label },
          { label: product.name },
        ]}
      >
        <div className="detail-hero">
          <div className="detail-hero-copy">
            <span className="eyebrow eyebrow-light">{vertical.label}</span>
            <h1>{product.name}</h1>
            {product.tagline && <p className="banner-tagline">{product.tagline}</p>}
            <div className="hero-actions">
              <a href="#enquiry" className="btn btn-gold"><MailIcon size={18} /> Send Enquiry</a>
              <a
                href={whatsappUrl(`Hello Elemark Impex, I would like a quote for ${product.name}.`)}
                className="btn btn-ghost-light"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>
          <div className="detail-hero-media">
            <ProductVisual product={product} size="hero" />
          </div>
        </div>
      </PageBanner>

      {/* Quick section nav */}
      <nav className="detail-tabs" aria-label="Product sections">
        <div className="container detail-tabs-inner">
          <a href="#overview">Overview</a>
          <a href="#specifications">Specifications</a>
          <a href="#applications">Applications</a>
          <a href="#packaging">Packaging &amp; Supply</a>
          <a href="#enquiry" className="is-cta">Enquire Now</a>
        </div>
      </nav>

      {/* 2. Overview */}
      <section id="overview" className="section anchor-section">
        <div className="container overview-layout">
          <div>
            <SectionHeading align="left" eyebrow="Product Overview" title={product.name} />
            <div className="prose">
              {paragraphs.map((para, i) => <p key={i}>{para}</p>)}
            </div>
          </div>
          {product.highlights.length > 0 && (
            <aside className="highlight-box">
              <h3>Key Features</h3>
              <ul>
                {product.highlights.map((h) => (
                  <li key={h}><span><CheckIcon size={16} strokeWidth={2.4} /></span>{h}</li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>

      {/* 3. Technical specifications */}
      <section id="specifications" className="section section-soft anchor-section">
        <div className="container">
          <SectionHeading eyebrow="Technical Specifications" title="Grades & Specifications" />
          {product.grades.length > 0 && (
            <div className="grades-grid">
              {product.grades.map((g) => (
                <div key={g.name} className="grade-card">
                  <h3>{g.name}</h3>
                  {g.details && <p>{g.details}</p>}
                </div>
              ))}
            </div>
          )}
          {product.specifications.length > 0 && (
            <div className="spec-table-wrap">
              <table className="spec-table">
                <thead>
                  <tr><th scope="col">Parameter</th><th scope="col">Specification</th></tr>
                </thead>
                <tbody>
                  {product.specifications.map((s) => (
                    <tr key={s.parameter}><th scope="row">{s.parameter}</th><td>{s.value}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {product.spec_note && <p className="spec-note">{product.spec_note}</p>}
        </div>
      </section>

      {/* 4. Applications */}
      <section id="applications" className="section anchor-section">
        <div className="container">
          <SectionHeading eyebrow="Applications" title="Industries & Uses" />
          <div className="applications-grid">
            {product.applications.map((a, i) => (
              <div key={a.title} className="application-card">
                <span className="application-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{a.title}</h3>
                {a.description && <p>{a.description}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Packaging & supply */}
      <section id="packaging" className="section section-navy anchor-section">
        <div className="container packaging-layout">
          <div>
            <SectionHeading light align="left" eyebrow="Packaging & Supply" title="Packed Right. Delivered On Time." />
            {product.packaging_note && <p className="packaging-note">{product.packaging_note}</p>}
          </div>
          <dl className="packaging-list">
            {product.packaging.map((row) => (
              <div key={row.label} className="packaging-row">
                <span className="packaging-icon"><BoxIcon size={20} /></span>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 6. Enquiry form */}
      <section id="enquiry" className="section anchor-section">
        <div className="container enquiry-layout">
          <div className="enquiry-aside">
            <SectionHeading
              align="left"
              eyebrow="Product Enquiry"
              title={`Enquire About ${product.name}`}
              intro="Share your grade, quantity and delivery requirements. Our team will respond with specifications, pricing and availability."
            />
            <ul className="check-list">
              <li>Response within one business day</li>
              <li>TDS / COA shared on request</li>
              <li>Samples available for trials</li>
            </ul>
          </div>
          <div className="form-card">
            <EnquiryForm key={product.slug} defaultProduct={product.name} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <SectionHeading eyebrow={vertical.label} title="Related Products" />
            <div className={`product-grid${related.length === 2 ? ' is-two' : ''}`}>
              {related.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
            <div className="center-actions">
              <Link to="/products" className="btn btn-outline">All Products <ArrowRightIcon size={18} /></Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
