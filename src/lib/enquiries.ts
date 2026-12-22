import { supabase } from './supabase';
import { EMAIL } from './config';
import type { Enquiry, EnquiryStatus } from './types';

const TABLE = 'enquiries';
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

/**
 * Submits a customer enquiry.
 * 1. Saves it in Supabase (visible in the admin dashboard).
 * 2. Sends an email notification through Web3Forms when a key is configured.
 * Succeeds if at least one channel accepted the enquiry.
 */
export async function submitEnquiry(enquiry: Enquiry): Promise<void> {
  const results: { ok: boolean; channel: string; error?: string }[] = [];

  if (supabase) {
    const { error } = await supabase.from(TABLE).insert({ ...enquiry, status: 'new' });
    results.push({ ok: !error, channel: 'database', error: error?.message });
  }

  if (WEB3FORMS_KEY) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New enquiry${enquiry.product ? ` – ${enquiry.product}` : ''} | Elemark Impex website`,
          from_name: 'Elemark Impex Website',
          replyto: enquiry.email,
          Name: enquiry.name,
          Company: enquiry.company || '—',
          Email: enquiry.email,
          Phone: enquiry.phone || '—',
          Country: enquiry.country || '—',
          Product: enquiry.product || '—',
          Quantity: enquiry.quantity || '—',
          Message: enquiry.message,
          'Submitted from': enquiry.source,
        }),
      });
      const json = await res.json().catch(() => ({}));
      results.push({ ok: res.ok && json.success !== false, channel: 'email', error: json.message });
    } catch (e) {
      results.push({ ok: false, channel: 'email', error: (e as Error).message });
    }
  }

  if (results.length === 0) {
    throw new Error(`Online enquiries are not set up yet. Please email us at ${EMAIL}.`);
  }
  if (!results.some((r) => r.ok)) {
    console.error('Enquiry submission failed', results);
    throw new Error(`We couldn't send your enquiry. Please try again or email us at ${EMAIL}.`);
  }
}

// ─── Admin ───────────────────────────────────────────────────────────────────
export async function adminListEnquiries(): Promise<Enquiry[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from(TABLE).select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminUpdateEnquiryStatus(id: string, status: EnquiryStatus) {
  if (!supabase) return;
  const { error } = await supabase.from(TABLE).update({ status }).eq('id', id);
  if (error) throw error;
}

export async function adminDeleteEnquiry(id: string) {
  if (!supabase) return;
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw error;
}
