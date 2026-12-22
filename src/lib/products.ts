import { useEffect, useState } from 'react';
import { SEED_PRODUCTS } from '../data/seedProducts';
import { supabase, PRODUCT_IMAGE_BUCKET } from './supabase';
import type { Product } from './types';

const TABLE = 'products';

function normalise(row: Partial<Product>): Product {
  return {
    id: row.id,
    slug: row.slug ?? '',
    name: row.name ?? '',
    short_code: row.short_code ?? '',
    vertical: row.vertical ?? 'construction-chemicals',
    tagline: row.tagline ?? '',
    short_description: row.short_description ?? '',
    overview: row.overview ?? '',
    highlights: row.highlights ?? [],
    image_url: row.image_url ?? null,
    grades: row.grades ?? [],
    specifications: row.specifications ?? [],
    spec_note: row.spec_note ?? '',
    applications: row.applications ?? [],
    packaging: row.packaging ?? [],
    packaging_note: row.packaging_note ?? '',
    sort_order: row.sort_order ?? 0,
    is_published: row.is_published ?? true,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

// ─── Public (website) ────────────────────────────────────────────────────────
let cache: Promise<Product[]> | null = null;

async function loadPublished(): Promise<Product[]> {
  if (!supabase) return SEED_PRODUCTS;
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });
  if (error) {
    console.warn('Could not load products from database, using defaults.', error.message);
    return SEED_PRODUCTS;
  }
  // Fresh database with nothing imported yet: keep the site populated.
  if (!data || data.length === 0) return SEED_PRODUCTS;
  return data.map(normalise);
}

export function getPublishedProducts(): Promise<Product[]> {
  if (!cache) cache = loadPublished();
  return cache;
}

export function clearProductCache() {
  cache = null;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[] | null>(null);
  useEffect(() => {
    let alive = true;
    getPublishedProducts().then((p) => alive && setProducts(p));
    return () => {
      alive = false;
    };
  }, []);
  return { products, loading: products === null };
}

// ─── Admin ───────────────────────────────────────────────────────────────────
function requireClient() {
  if (!supabase) throw new Error('Supabase is not configured.');
  return supabase;
}

export async function adminListProducts(): Promise<Product[]> {
  const { data, error } = await requireClient().from(TABLE).select('*').order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []).map(normalise);
}

export async function adminGetProduct(id: string): Promise<Product> {
  const { data, error } = await requireClient().from(TABLE).select('*').eq('id', id).single();
  if (error) throw error;
  return normalise(data);
}

function toRow(p: Product) {
  // Strip fields the database manages itself.
  const { id: _id, created_at: _c, updated_at: _u, ...row } = p;
  return row;
}

export async function adminSaveProduct(p: Product): Promise<Product> {
  const client = requireClient();
  const query = p.id
    ? client.from(TABLE).update(toRow(p)).eq('id', p.id).select().single()
    : client.from(TABLE).insert(toRow(p)).select().single();
  const { data, error } = await query;
  if (error) throw error;
  clearProductCache();
  return normalise(data);
}

export async function adminDeleteProduct(id: string) {
  const { error } = await requireClient().from(TABLE).delete().eq('id', id);
  if (error) throw error;
  clearProductCache();
}

export async function adminTogglePublished(id: string, is_published: boolean) {
  const { error } = await requireClient().from(TABLE).update({ is_published }).eq('id', id);
  if (error) throw error;
  clearProductCache();
}

export async function adminImportSeedProducts(existingSlugs: string[]) {
  const rows = SEED_PRODUCTS.filter((p) => !existingSlugs.includes(p.slug)).map(toRow);
  if (rows.length === 0) return 0;
  const { error } = await requireClient().from(TABLE).insert(rows);
  if (error) throw error;
  clearProductCache();
  return rows.length;
}

export async function adminUploadProductImage(file: File): Promise<string> {
  const client = requireClient();
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const path = `products/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await client.storage.from(PRODUCT_IMAGE_BUCKET).upload(path, file, {
    cacheControl: '31536000',
    upsert: false,
    contentType: file.type,
  });
  if (error) throw error;
  return client.storage.from(PRODUCT_IMAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[₀-₉]/g, (d) => String(d.charCodeAt(0) - 0x2080))
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function emptyProduct(): Product {
  return normalise({ sort_order: 99, is_published: true, highlights: [], grades: [], specifications: [], applications: [], packaging: [] });
}
