import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { adminGetProduct, adminSaveProduct, adminUploadProductImage, emptyProduct, slugify } from '../lib/products';
import { VERTICALS, type Product, type Vertical } from '../lib/types';
import ProductVisual from '../components/ProductVisual';
import { PlusIcon, TrashIcon, UploadIcon } from '../components/Icons';

// ─── Small building blocks ──────────────────────────────────────────────────
function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="admin-panel editor-section">
      <header>
        <h2>{title}</h2>
        {hint && <p>{hint}</p>}
      </header>
      {children}
    </section>
  );
}

function Field({ label, hint, children, full }: { label: string; hint?: string; children: ReactNode; full?: boolean }) {
  return (
    <label className={`admin-field${full ? ' is-full' : ''}`}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

/** Editable list of rows with fixed string columns (specs, grades, etc.). */
function RowsEditor<T extends Record<keyof T, string>>({
  rows,
  onChange,
  columns,
  addLabel,
}: {
  rows: T[];
  onChange: (rows: T[]) => void;
  columns: { key: keyof T & string; label: string; wide?: boolean; multiline?: boolean }[];
  addLabel: string;
}) {
  const update = (i: number, key: string, value: string) =>
    onChange(rows.map((r, idx) => (idx === i ? ({ ...r, [key]: value } as T) : r)));
  const remove = (i: number) => onChange(rows.filter((_, idx) => idx !== i));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  const add = () => onChange([...rows, Object.fromEntries(columns.map((c) => [c.key, ''])) as unknown as T]);

  return (
    <div className="rows-editor">
      {rows.length > 0 && (
        <div className="rows-head" style={{ gridTemplateColumns: gridCols(columns) }}>
          {columns.map((c) => <span key={c.key}>{c.label}</span>)}
          <span />
        </div>
      )}
      {rows.map((row, i) => (
        <div key={i} className="rows-row" style={{ gridTemplateColumns: gridCols(columns) }}>
          {columns.map((c) =>
            c.multiline ? (
              <textarea key={c.key} rows={2} aria-label={c.label} value={row[c.key] ?? ''} onChange={(e) => update(i, c.key, e.target.value)} />
            ) : (
              <input key={c.key} aria-label={c.label} value={row[c.key] ?? ''} onChange={(e) => update(i, c.key, e.target.value)} />
            ),
          )}
          <div className="rows-tools">
            <button type="button" onClick={() => move(i, -1)} disabled={i === 0} title="Move up" aria-label="Move up">↑</button>
            <button type="button" onClick={() => move(i, 1)} disabled={i === rows.length - 1} title="Move down" aria-label="Move down">↓</button>
            <button type="button" className="is-danger" onClick={() => remove(i)} title="Remove" aria-label="Remove"><TrashIcon size={15} /></button>
          </div>
        </div>
      ))}
      <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm" onClick={add}><PlusIcon size={15} /> {addLabel}</button>
    </div>
  );
}

const gridCols = (columns: { wide?: boolean }[]) => `${columns.map((c) => (c.wide ? '2fr' : '1fr')).join(' ')} auto`;

// ─── Editor ─────────────────────────────────────────────────────────────────
export default function ProductEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;

  const [product, setProduct] = useState<Product | null>(isNew ? emptyProduct() : null);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!id) return;
    adminGetProduct(id).then(setProduct).catch((e) => setError((e as Error).message));
  }, [id]);

  if (!product) {
    return <div className="admin-page">{error ? <div className="admin-alert admin-alert-error">{error}</div> : <div className="admin-spinner" />}</div>;
  }

  const set = <K extends keyof Product>(key: K, value: Product[K]) => {
    setNotice('');
    setProduct((p) => (p ? { ...p, [key]: value } : p));
  };

  const onName = (name: string) => {
    setProduct((p) => (p ? { ...p, name, slug: slugTouched ? p.slug : slugify(name) } : p));
  };

  async function onUpload(file: File) {
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5 MB.');
      return;
    }
    setUploading(true);
    setError('');
    try {
      set('image_url', await adminUploadProductImage(file));
    } catch (e) {
      setError(`Upload failed: ${(e as Error).message}`);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!product) return;
    const slug = slugify(product.slug || product.name);
    if (!product.name.trim() || !slug) {
      setError('Product name and URL slug are required.');
      return;
    }
    // Drop empty rows before saving.
    const clean: Product = {
      ...product,
      slug,
      name: product.name.trim(),
      highlights: product.highlights.map((h) => h.trim()).filter(Boolean),
      grades: product.grades.filter((g) => g.name.trim()),
      specifications: product.specifications.filter((s) => s.parameter.trim()),
      applications: product.applications.filter((a) => a.title.trim()),
      packaging: product.packaging.filter((r) => r.label.trim()),
    };
    setSaving(true);
    setError('');
    try {
      const saved = await adminSaveProduct(clean);
      setProduct(saved);
      setNotice('Saved. Changes are now live on the website.');
      if (isNew) navigate(`/admin/products/${saved.id}`, { replace: true });
    } catch (err) {
      const msg = (err as Error).message;
      setError(msg.includes('duplicate key') ? 'Another product already uses this URL slug. Please choose a different one.' : msg);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="admin-page editor" onSubmit={onSubmit}>
      <div className="admin-page-head editor-head">
        <div>
          <Link to="/admin/products" className="admin-link">← All products</Link>
          <h1>{isNew ? 'Add Product' : product.name || 'Edit Product'}</h1>
        </div>
        <div className="editor-head-actions">
          {!isNew && product.is_published && (
            <a href={`/products/${product.slug}`} target="_blank" rel="noopener noreferrer" className="admin-btn admin-btn-ghost">View live</a>
          )}
          <button className="admin-btn admin-btn-primary" disabled={saving || uploading}>{saving ? 'Saving…' : 'Save Product'}</button>
        </div>
      </div>

      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
      {notice && <div className="admin-alert admin-alert-ok">{notice}</div>}

      <div className="editor-layout">
        <div className="editor-main">
          <Section title="Basic Information">
            <div className="admin-grid">
              <Field label="Product name *" full>
                <input required value={product.name} onChange={(e) => onName(e.target.value)} placeholder="e.g. Sodium Gluconate" />
              </Field>
              <Field label="URL slug *" hint={`Page address: /products/${product.slug || '…'}`}>
                <input
                  required
                  value={product.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set('slug', e.target.value);
                  }}
                  onBlur={(e) => set('slug', slugify(e.target.value))}
                />
              </Field>
              <Field label="Short code / formula" hint="Shown on the product illustration when no photo is uploaded, e.g. MnO₂">
                <input value={product.short_code} onChange={(e) => set('short_code', e.target.value)} maxLength={14} />
              </Field>
              <Field label="Business vertical">
                <select value={product.vertical} onChange={(e) => set('vertical', e.target.value as Vertical)}>
                  {(Object.keys(VERTICALS) as Vertical[]).map((v) => <option key={v} value={v}>{VERTICALS[v].label}</option>)}
                </select>
              </Field>
              <Field label="Tagline" hint="One line shown under the product name on its page.">
                <input value={product.tagline} onChange={(e) => set('tagline', e.target.value)} />
              </Field>
              <Field label="Short description" hint="Shown on product cards (1–2 sentences)." full>
                <textarea rows={2} value={product.short_description} onChange={(e) => set('short_description', e.target.value)} />
              </Field>
            </div>
          </Section>

          <Section title="Product Overview" hint="Separate paragraphs with a blank line.">
            <Field label="Overview" full>
              <textarea rows={8} value={product.overview} onChange={(e) => set('overview', e.target.value)} />
            </Field>
            <div className="admin-subhead">Key features</div>
            <RowsEditor
              rows={product.highlights.map((h) => ({ text: h }))}
              onChange={(rows) => set('highlights', rows.map((r) => r.text))}
              columns={[{ key: 'text', label: 'Feature' }]}
              addLabel="Add feature"
            />
          </Section>

          <Section title="Technical Specifications" hint="Product grades, chemical composition and specifications.">
            <div className="admin-subhead">Grades</div>
            <RowsEditor
              rows={product.grades}
              onChange={(rows) => set('grades', rows)}
              columns={[{ key: 'name', label: 'Grade' }, { key: 'details', label: 'Details', wide: true }]}
              addLabel="Add grade"
            />
            <div className="admin-subhead">Specification table</div>
            <RowsEditor
              rows={product.specifications}
              onChange={(rows) => set('specifications', rows)}
              columns={[{ key: 'parameter', label: 'Parameter' }, { key: 'value', label: 'Specification', wide: true }]}
              addLabel="Add specification"
            />
            <Field label="Note below specifications" full>
              <textarea rows={2} value={product.spec_note} onChange={(e) => set('spec_note', e.target.value)} />
            </Field>
          </Section>

          <Section title="Applications" hint="Industries and uses.">
            <RowsEditor
              rows={product.applications}
              onChange={(rows) => set('applications', rows)}
              columns={[{ key: 'title', label: 'Application' }, { key: 'description', label: 'Description', wide: true }]}
              addLabel="Add application"
            />
          </Section>

          <Section title="Packaging & Supply">
            <RowsEditor
              rows={product.packaging}
              onChange={(rows) => set('packaging', rows)}
              columns={[{ key: 'label', label: 'Label' }, { key: 'value', label: 'Details', wide: true }]}
              addLabel="Add packaging row"
            />
            <Field label="Packaging note" full>
              <textarea rows={2} value={product.packaging_note} onChange={(e) => set('packaging_note', e.target.value)} />
            </Field>
          </Section>
        </div>

        <aside className="editor-side">
          <Section title="Visibility">
            <label className="admin-toggle">
              <input type="checkbox" checked={product.is_published} onChange={(e) => set('is_published', e.target.checked)} />
              <span>{product.is_published ? 'Published on website' : 'Hidden from website'}</span>
            </label>
            <Field label="Display order" hint="Lower numbers appear first.">
              <input type="number" value={product.sort_order} onChange={(e) => set('sort_order', Number(e.target.value) || 0)} />
            </Field>
          </Section>

          <Section title="Product Image" hint="JPG, PNG or WebP, up to 5 MB. A landscape image (4:3) works best.">
            <div className="editor-image">
              <ProductVisual product={product} />
            </div>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])} />
            <div className="editor-image-actions">
              <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => fileRef.current?.click()} disabled={uploading}>
                <UploadIcon size={15} /> {uploading ? 'Uploading…' : product.image_url ? 'Replace image' : 'Upload image'}
              </button>
              {product.image_url && (
                <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm is-danger" onClick={() => set('image_url', null)}>
                  Remove
                </button>
              )}
            </div>
            <Field label="…or image URL">
              <input value={product.image_url ?? ''} onChange={(e) => set('image_url', e.target.value.trim() || null)} placeholder="https://" />
            </Field>
          </Section>

          <button className="admin-btn admin-btn-primary admin-btn-block" disabled={saving || uploading}>{saving ? 'Saving…' : 'Save Product'}</button>
        </aside>
      </div>
    </form>
  );
}
