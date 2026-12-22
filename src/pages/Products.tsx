import { usePageMeta } from '../components/Layout';
import { CtaBand, IndustriesGrid, PageBanner, ProductCard, ProductGridSkeleton, SectionHeading } from '../components/Blocks';
import { useProducts } from '../lib/products';
import { VERTICALS, type Vertical } from '../lib/types';

export default function Products() {
  usePageMeta('Our Products', 'Construction chemicals (concrete admixtures, PCE, sodium gluconate) and industrial minerals (manganese oxide, manganese dioxide) from Elemark Impex LLP.');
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
              <div className={`product-grid${list.length === 2 ? ' is-two' : ''}`}>
                {loading ? (
                  <ProductGridSkeleton count={v === 'construction-chemicals' ? 3 : 2} />
                ) : list.length ? (
                  list.map((p) => <ProductCard key={p.slug} product={p} />)
                ) : (
                  <p className="empty-note">Products in this category will be listed soon. Please contact us for your requirement.</p>
                )}
              </div>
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
