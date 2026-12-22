export type Vertical = 'construction-chemicals' | 'industrial-minerals';

export interface SpecRow {
  parameter: string;
  value: string;
}

export interface Grade {
  name: string;
  details: string;
}

export interface Application {
  title: string;
  description: string;
}

export interface PackagingRow {
  label: string;
  value: string;
}

export interface Product {
  id?: string;
  slug: string;
  name: string;
  /** Formula or short code shown on product visuals, e.g. "MnO₂". */
  short_code: string;
  vertical: Vertical;
  tagline: string;
  short_description: string;
  overview: string;
  highlights: string[];
  image_url: string | null;
  grades: Grade[];
  specifications: SpecRow[];
  spec_note: string;
  applications: Application[];
  packaging: PackagingRow[];
  packaging_note: string;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export type EnquiryStatus = 'new' | 'in_progress' | 'closed';

export interface Enquiry {
  id?: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  product: string;
  quantity: string;
  message: string;
  source: string;
  status?: EnquiryStatus;
  created_at?: string;
}

export const VERTICALS: Record<Vertical, { label: string; short: string; description: string }> = {
  'construction-chemicals': {
    label: 'Construction Chemicals',
    short: 'Vertical 01',
    description:
      'High-performance admixtures and raw materials for construction chemical manufacturers, RMC plants and infrastructure projects.',
  },
  'industrial-minerals': {
    label: 'Industrial Minerals',
    short: 'Vertical 02',
    description:
      'Consistent-grade manganese oxides for ferro alloy producers, steel plants and manganese processing industries.',
  },
};
