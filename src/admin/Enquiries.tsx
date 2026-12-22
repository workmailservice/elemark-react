import { useEffect, useMemo, useState } from 'react';
import { adminDeleteEnquiry, adminListEnquiries, adminUpdateEnquiryStatus } from '../lib/enquiries';
import type { Enquiry, EnquiryStatus } from '../lib/types';
import { MailIcon, TrashIcon, WhatsAppIcon } from '../components/Icons';

const STATUS_LABEL: Record<EnquiryStatus, string> = { new: 'New', in_progress: 'In progress', closed: 'Closed' };

function fmtDate(iso?: string) {
  if (!iso) return '';
  return new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function Enquiries() {
  const [items, setItems] = useState<Enquiry[] | null>(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<EnquiryStatus | 'all'>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    adminListEnquiries().then(setItems).catch((e) => {
      setError((e as Error).message);
      setItems([]);
    });
  }, []);

  const counts = useMemo(() => {
    const c = { all: 0, new: 0, in_progress: 0, closed: 0 };
    items?.forEach((i) => {
      c.all++;
      c[i.status ?? 'new']++;
    });
    return c;
  }, [items]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (items ?? []).filter(
      (i) =>
        (filter === 'all' || i.status === filter) &&
        (!q || [i.name, i.company, i.email, i.phone, i.product, i.message].some((f) => f?.toLowerCase().includes(q))),
    );
  }, [items, filter, query]);

  async function setStatus(e: Enquiry, status: EnquiryStatus) {
    try {
      await adminUpdateEnquiryStatus(e.id!, status);
      setItems((list) => list?.map((x) => (x.id === e.id ? { ...x, status } : x)) ?? null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function remove(e: Enquiry) {
    if (!confirm(`Delete the enquiry from ${e.name}?`)) return;
    try {
      await adminDeleteEnquiry(e.id!);
      setItems((list) => list?.filter((x) => x.id !== e.id) ?? null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  function exportCsv() {
    const cols: (keyof Enquiry)[] = ['created_at', 'status', 'name', 'company', 'email', 'phone', 'country', 'product', 'quantity', 'message', 'source'];
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = [cols.join(','), ...visible.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
    const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `elemark-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <h1>Enquiries</h1>
          <p>Customer enquiries submitted from the website contact and product forms.</p>
        </div>
        <button className="admin-btn admin-btn-ghost" onClick={exportCsv} disabled={!visible.length}>Export CSV</button>
      </div>

      {error && <div className="admin-alert admin-alert-error">{error}</div>}

      <div className="enq-toolbar">
        <div className="enq-filters" role="tablist">
          {(['all', 'new', 'in_progress', 'closed'] as const).map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'is-active' : ''} onClick={() => setFilter(f)}>
              {f === 'all' ? 'All' : STATUS_LABEL[f]} <span>{counts[f]}</span>
            </button>
          ))}
        </div>
        <input className="enq-search" type="search" placeholder="Search name, company, product…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {items === null && <div className="admin-spinner" />}
      {items && visible.length === 0 && (
        <div className="admin-panel admin-empty"><p>{items.length ? 'No enquiries match this filter.' : 'No enquiries yet. They will appear here as soon as customers submit the form.'}</p></div>
      )}

      <div className="enq-list">
        {visible.map((e) => {
          const open = openId === e.id;
          const phoneDigits = e.phone.replace(/\D/g, '');
          return (
            <article key={e.id} className={`admin-panel enq-item${open ? ' is-open' : ''} status-${e.status}`}>
              <button className="enq-summary" onClick={() => setOpenId(open ? null : e.id!)} aria-expanded={open}>
                <span className={`enq-dot status-${e.status}`} aria-hidden="true" />
                <span className="enq-who">
                  <strong>{e.name}</strong>
                  <span>{e.company || e.email}</span>
                </span>
                <span className="enq-product">{e.product || '—'}</span>
                <span className="enq-date">{fmtDate(e.created_at)}</span>
              </button>
              {open && (
                <div className="enq-detail">
                  <dl>
                    <div><dt>Email</dt><dd><a href={`mailto:${e.email}`}>{e.email}</a></dd></div>
                    <div><dt>Phone</dt><dd>{e.phone || '—'}</dd></div>
                    <div><dt>Company</dt><dd>{e.company || '—'}</dd></div>
                    <div><dt>Country</dt><dd>{e.country || '—'}</dd></div>
                    <div><dt>Product</dt><dd>{e.product || '—'}</dd></div>
                    <div><dt>Quantity</dt><dd>{e.quantity || '—'}</dd></div>
                    <div><dt>Page</dt><dd>{e.source || '—'}</dd></div>
                  </dl>
                  <p className="enq-message">{e.message}</p>
                  <div className="enq-actions">
                    <a className="admin-btn admin-btn-primary admin-btn-sm" href={`mailto:${e.email}?subject=${encodeURIComponent(`Re: Your enquiry${e.product ? ` for ${e.product}` : ''} – Elemark Impex LLP`)}`}>
                      <MailIcon size={15} /> Reply by email
                    </a>
                    {phoneDigits.length >= 8 && (
                      <a className="admin-btn admin-btn-ghost admin-btn-sm" href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon size={15} /> WhatsApp
                      </a>
                    )}
                    <label className="enq-status">
                      Status
                      <select value={e.status} onChange={(ev) => setStatus(e, ev.target.value as EnquiryStatus)}>
                        {(Object.keys(STATUS_LABEL) as EnquiryStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                      </select>
                    </label>
                    <button className="admin-icon-btn is-danger" onClick={() => remove(e)} title="Delete enquiry"><TrashIcon size={17} /></button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
