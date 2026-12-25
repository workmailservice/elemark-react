export type Vertical = 'construction-chemicals' | 'industrial-minerals' | 'welding-solutions';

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

export const VERTICALS: Record<Vertical, { label: string; short: string; description: string; items: string }> = {
  'construction-chemicals': {
    label: 'Construction Chemicals',
    short: 'Vertical 01',
    description:
      'Supplying sodium gluconate and selected chemical raw materials to construction chemical manufacturers, concrete admixture producers and related industries.',
    items: 'Sodium Gluconate · Admixtures · PCE',
  },
  'industrial-minerals': {
    label: 'Industrial Minerals',
    short: 'Vertical 02',
    description:
      'Supplying manganese oxide (MnO) and manganese dioxide (MnO₂) for ferroalloy, steel and other industrial applications.',
    items: 'MnO · MnO₂',
  },
  'welding-solutions': {
    label: 'Welding Solutions',
    short: 'Vertical 03',
    description:
      'Offering industrial ARC welding machines and welding solutions designed to meet the requirements of workshops, fabricators and industrial users.',
    items: 'ARC Welding Machines',
  },
};
