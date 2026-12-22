# Elemark Impex LLP — Website & Admin Panel

React + Vite website with a Supabase (free tier) backend for products, enquiries and the admin dashboard.

| Route | Page |
| --- | --- |
| `/` | Home |
| `/products` | Products (banner, Construction Chemicals, Industrial Minerals, Industries, CTA) |
| `/products/:slug` | Product detail (banner, overview, specifications, applications, packaging, enquiry form) |
| `/about` | About Us |
| `/contact` | Contact Us (details, enquiry form, map) |
| `/admin` | Admin dashboard (products + enquiries) |

**Branding & fonts:** the "ELEMARK IMPEX LLP" name in the header, footer and admin panel is the original logo artwork (`public/logo-wordmark*.png`, `public/logo-mark-*.png`), so it always matches the logo exactly. The `-light` files are for navy backgrounds. Headings use **Cinzel**, the closest free match to the logo's serif. Body text uses **Montserrat**, which matches "IMPEX LLP" and the tagline. Chemical formulas use Montserrat because Cinzel has no true lowercase letters. If the designer provides the logo's exact font, swap it in for `--serif` in `src/index.css`.

The site works before the database is connected: it shows the 5 built-in products from `src/data/seedProducts.ts`.

---

## 1. Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

## 2. Set up Supabase (free)

1. Create a project at <https://supabase.com> (free plan).
2. **SQL Editor → New query**: paste the whole of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
   This creates the `products`, `enquiries` and `admins` tables, the security rules, and the `product-images` storage bucket.
3. **Project Settings → API**: copy the **Project URL** and the **anon public** key into `.env.local`:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
4. **Authentication → Sign In / Providers**: turn off **"Allow new users to sign up"**, so nobody can register themselves.
5. **Authentication → Users → Add user**: create the admin login (email + password, tick *Auto Confirm*).
6. Back in the **SQL Editor**, grant that user admin access:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'admin@example.com'
   on conflict do nothing;
   ```
7. Open `/admin`, sign in, and click **Import default products** to load the 5 products into the database. From then on, every product is managed from the dashboard.

To reset an admin password, use Supabase → Authentication → Users → (user) → reset password.

## 3. Enquiry email notifications (optional, free)

Every enquiry is saved in Supabase and shown under **Admin → Enquiries**. To also receive each enquiry by email:

1. Get a free access key at <https://web3forms.com> using the inbox that should receive enquiries.
2. Add `VITE_WEB3FORMS_KEY=...` to your environment.

## 4. Deploy on Vercel

Add the same `VITE_*` variables in **Vercel → Project → Settings → Environment Variables**, then redeploy.
`vercel.json` already sends all routes to the single-page app, so `/products/...` and `/admin` work on refresh.

## Admin dashboard features

- Create, edit, delete, publish or hide products
- Edit every section of a product page: name, URL, vertical, tagline, card description, overview, key features, grades, specification table, applications, packaging and notes
- Upload product images (stored in Supabase Storage), or paste an image URL; without an image, a branded illustration is shown
- Set the display order
- Enquiries inbox: search, filter by status (New / In progress / Closed), reply by email or WhatsApp, delete, export to CSV

## Where to change things

- Contact details (email, phone, address, hours): `src/lib/config.ts`
- Default product content: `src/data/seedProducts.ts` (only used before import or when the database is unavailable)
- Industries list: `src/data/industries.tsx`
- Styles: `src/index.css` (website) and `src/styles/admin.css` (dashboard)
