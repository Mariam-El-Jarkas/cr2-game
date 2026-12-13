# CR2.GAME

Digital gift cards, game currencies, mobile top-ups and subscriptions. React + Vite, Supabase (database, admin login, image storage), hosted on Vercel.

- Storefront: English / French, prices in FCFA (euro value x editable rate), WhatsApp-only ordering, Wave payment.
- Admin: `/admin` (products, banners, orders, settings).
- Backend setup: run `supabase/schema.sql` once, create an admin user, then add its id to `cr2_admins`.
- Env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (see `.env.production`; the anon key is public by design).
