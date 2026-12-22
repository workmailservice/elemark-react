import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminDeleteProduct, adminImportSeedProducts, adminListProducts, adminTogglePublished } from '../lib/products';
import { SEED_PRODUCTS } from '../data/seedProducts';
import { VERTICALS, type Product } from '../lib/types';
import ProductVisual from '../components/ProductVisual';
import { EditIcon, EyeIcon, PlusIcon, TrashIcon } from '../components/Icons';

export default function ProductsList() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      setProducts(await adminListProducts());
    } catch (e) {
      setError((e as Error).message);
      setProducts([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function onDelete(p: Product) {
    if (!p.id || !confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    try {
      await adminDeleteProduct(p.id);
      setNotice(`"${p.name}" deleted.`);
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function onToggle(p: Product) {
    if (!p.id) return;
    try {
      await adminTogglePublished(p.id, !p.is_published);
      setProducts((list) => list?.map((x) => (x.id === p.id ? { ...x, is_published: !p.is_published } : x)) ?? null);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function onImport() {
    setBusy(true);
    setError('');
    try {
      const n = await adminImportSeedProducts((products ?? []).map((p) => p.slug));
      setNotice(n ? `Imported ${n} default product${n > 1 ? 's' : ''}.` : 'All default products already exist.');
      load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const missingSeeds = products ? SEED_PRODUCTS.filter((s) => !products.some((p) => p.slug === s.slug)).length : 0;

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <h1>Products</h1>
          <p>Add, edit, publish or remove products shown on the website.</p>
        </div>
        <Link to="/admin/products/new" className="admin-btn admin-btn-primary"><PlusIcon size={16} /> Add Product</Link>
      </div>

      {error && <div className="admin-alert admin-alert-error">{error}</div>}
      {notice && <div className="admin-alert admin-alert-ok">{notice}</div>}

      {products && products.length === 0 && !error && (
        <div className="admin-panel admin-empty">
          <h2>No products in the database yet</h2>
          <p>
            The website is currently showing the 5 built-in default products. Import them to start managing them here,
            or add a new product from scratch.
          </p>
          <button className="admin-btn admin-btn-primary" onClick={onImport} disabled={busy}>
            {busy ? 'Importing…' : 'Import default products'}
          </button>
        </div>
      )}

      {products === null && <div className="admin-spinner" aria-label="Loading" />}

      {products && products.length > 0 && (
        <>
          <div className="admin-panel admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Vertical</th>
                  <th>Order</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="admin-product-cell">
                        <div className="admin-thumb"><ProductVisual product={p} /></div>
                        <div>
                          <Link to={`/admin/products/${p.id}`} className="admin-product-name">{p.name}</Link>
                          <span className="admin-muted">/products/{p.slug}</span>
                        </div>
                      </div>
                    </td>
                    <td>{VERTICALS[p.vertical]?.label ?? p.vertical}</td>
                    <td>{p.sort_order}</td>
                    <td>
                      <button
                        className={`admin-badge ${p.is_published ? 'is-live' : 'is-draft'}`}
                        onClick={() => onToggle(p)}
                        title="Click to toggle"
                      >
                        {p.is_published ? 'Published' : 'Hidden'}
                      </button>
                    </td>
                    <td className="admin-actions">
                      <a href={`/products/${p.slug}`} target="_blank" rel="noopener noreferrer" className="admin-icon-btn" title="View on website"><EyeIcon size={17} /></a>
                      <Link to={`/admin/products/${p.id}`} className="admin-icon-btn" title="Edit"><EditIcon size={17} /></Link>
                      <button className="admin-icon-btn is-danger" onClick={() => onDelete(p)} title="Delete"><TrashIcon size={17} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {missingSeeds > 0 && (
            <p className="admin-muted admin-foot-note">
              {missingSeeds} default product{missingSeeds > 1 ? 's are' : ' is'} not in the database.{' '}
              <button className="admin-link" onClick={onImport} disabled={busy}>Import missing defaults</button>
            </p>
          )}
        </>
      )}
    </div>
  );
}
