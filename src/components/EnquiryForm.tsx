import { useState, type FormEvent } from 'react';
import { submitEnquiry } from '../lib/enquiries';
import { useProducts } from '../lib/products';
import { SEED_PRODUCTS } from '../data/seedProducts';
import { CheckIcon } from './Icons';

interface Props {
  /** Pre-selected product name (on product detail pages). */
  defaultProduct?: string;
  /** Hide the product dropdown and lock to defaultProduct. */
  lockProduct?: boolean;
  compact?: boolean;
}

const EMPTY = { name: '', company: '', email: '', phone: '', country: 'India', product: '', quantity: '', message: '' };

export default function EnquiryForm({ defaultProduct = '', lockProduct = false, compact = false }: Props) {
  const { products } = useProducts();
  const productNames = (products ?? SEED_PRODUCTS).map((p) => p.name);

  const [values, setValues] = useState({ ...EMPTY, product: defaultProduct });
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot) {
      setStatus('sent'); // silently drop bots
      return;
    }
    setStatus('sending');
    setError('');
    try {
      await submitEnquiry({
        ...values,
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        source: window.location.pathname,
      });
      setStatus('sent');
      setValues({ ...EMPTY, product: defaultProduct });
    } catch (err) {
      setStatus('error');
      setError((err as Error).message);
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <span className="form-success-icon"><CheckIcon size={28} strokeWidth={2.2} /></span>
        <h3>Thank you for your enquiry</h3>
        <p>We have received your requirement and our team will get back to you within one business day.</p>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className={`enquiry-form${compact ? ' is-compact' : ''}`} onSubmit={onSubmit} noValidate={false}>
      <div className="form-grid">
        <label className="field">
          <span>Full Name <b>*</b></span>
          <input required maxLength={200} value={values.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
        </label>
        <label className="field">
          <span>Company Name</span>
          <input maxLength={200} value={values.company} onChange={set('company')} autoComplete="organization" placeholder="Company / organisation" />
        </label>
        <label className="field">
          <span>Email Address <b>*</b></span>
          <input required type="email" maxLength={320} value={values.email} onChange={set('email')} autoComplete="email" placeholder="you@company.com" />
        </label>
        <label className="field">
          <span>Phone / WhatsApp</span>
          <input type="tel" maxLength={50} value={values.phone} onChange={set('phone')} autoComplete="tel" placeholder="+91 ..." />
        </label>
        {!lockProduct && (
          <label className="field field-full">
            <span>Product of Interest</span>
            <select value={values.product} onChange={set('product')}>
              <option value="">Select a product</option>
              {productNames.map((n) => <option key={n} value={n}>{n}</option>)}
              <option value="Other / Multiple products">Other / Multiple products</option>
            </select>
          </label>
        )}
        <label className="field">
          <span>Required Quantity</span>
          <input maxLength={200} value={values.quantity} onChange={set('quantity')} placeholder="e.g. 20 MT / month" />
        </label>
        <label className="field">
          <span>Country</span>
          <input maxLength={100} value={values.country} onChange={set('country')} autoComplete="country-name" />
        </label>
        <label className="field field-full">
          <span>Your Requirement <b>*</b></span>
          <textarea
            required
            maxLength={5000}
            rows={compact ? 4 : 5}
            value={values.message}
            onChange={set('message')}
            placeholder="Grade, specifications, packaging, delivery location and any other details"
          />
        </label>
        {/* Honeypot field: hidden from people, filled by bots. */}
        <label className="hp" aria-hidden="true">
          Leave empty
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      {status === 'error' && <p className="form-error" role="alert">{error}</p>}

      <div className="form-footer">
        <button type="submit" className="btn btn-navy" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Submit Enquiry'}
        </button>
        <span className="form-note">We respect your privacy. Your details are used only to respond to your enquiry.</span>
      </div>
    </form>
  );
}
