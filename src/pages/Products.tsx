import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/Layout';
import { ArrowRightIcon } from '../components/Icons';
import { CtaBand, IndustriesGrid, PageBanner, ProductCard, ProductGridSkeleton, SectionHeading } from '../components/Blocks';
import { useProducts } from '../lib/products';
import { VERTICALS, type Vertical } from '../lib/types';

export default function Products() {
  usePageMeta('Our Products', 'Industrial minerals (manganese oxide, manganese dioxide), construction chemicals (sodium gluconate, concrete admixtures, PCE) and ARC welding solutions from Elemark Impex LLP.');
  const { products, loading } = useProducts();

  const byVertical = (v: Vertical) => (products ?? []).filter((p) => p.vertical === v);

  return (
    <>
      {/* Section 1: Banner */}
      <PageBanner
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Products' }]}
        eyebrow="Elemark Impex LLP"
        title="Our Products"
        tagline="Industrial Solutions. Reliable Sourcing. Consistent Supply."
      >
        <div className="banner-verticals">
          {(Object.keys(VERTICALS) as Vertical[]).map((v) => (
            <a key={v} href={`#${v}`} className="banner-vertical">
              <span>{VERTICALS[v].short}</span>
              <strong>{VERTICALS[v].label}</strong>
              <p>{VERTICALS[v].description}</p>
            </a>
          ))}
        </div>
      </PageBanner>

      {/* Sections 2 & 3: one per vertical */}
      {(Object.keys(VERTICALS) as Vertical[]).map((v, i) => {
        const list = byVertical(v);
        return (
          <section key={v} id={v} className={`section anchor-section${i % 2 ? ' section-soft' : ''}`}>
            <div className="container">
              <SectionHeading eyebrow={VERTICALS[v].short} title={VERTICALS[v].label} intro={VERTICALS[v].description} />
              {!loading && list.length === 0 ? (
                <div className="vertical-empty">
                  <div>
                    <h3>Tell us your {VERTICALS[v].label.toLowerCase()} requirement</h3>
                    <p>Our detailed product range for this category is being added. Share the specifications you need and our team will respond with suitable options and pricing.</p>
                  </div>
                  <Link to="/contact#enquiry" className="btn btn-navy">Send an Inquiry <ArrowRightIcon size={18} /></Link>
                </div>
              ) : (
                <div className={`product-grid${list.length === 2 ? ' is-two' : ''}`}>
                  {loading ? (
                    <ProductGridSkeleton count={v === 'construction-chemicals' ? 3 : v === 'industrial-minerals' ? 2 : 1} />
                  ) : (
                    list.map((p) => <ProductCard key={p.slug} product={p} />)
                  )}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* Section 4: Industries */}
      <section className="section section-navy">
        <div className="container">
          <SectionHeading light eyebrow="Industries We Serve" title="Trusted Across Core Industries" />
          <IndustriesGrid />
        </div>
      </section>

      {/* Section 5: CTA */}
      <CtaBand />
    </>
  );
}
