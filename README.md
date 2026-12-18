<p align="center">
  <img src="docs/banner.svg" alt="CR2.GAME" width="100%">
</p>

<p align="center">
  <a href="https://cr2-game.pages.dev"><img alt="Live site" src="https://img.shields.io/badge/live-cr2--game.pages.dev-2F5BFF?style=flat-square"></a>
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-green?style=flat-square">
  <img alt="React" src="https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61DAFB">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres-3ECF8E?style=flat-square&logo=supabase&logoColor=white">
  <img alt="Cloudflare Pages" src="https://img.shields.io/badge/Cloudflare-Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white">
</p>

# CR2.GAME

Online storefront for digital gift cards, game currencies, mobile top-ups and digital games. Customers browse the catalogue and order on WhatsApp, pay with Wave, and the shop owner manages everything from a private admin dashboard.

**Live site:** https://cr2-game.pages.dev

## Features

- **Storefront** in English and French, with a language switch
- **FCFA pricing** calculated from euro prices and an editable exchange rate
- **Categories:** gift cards, gaming currencies, mobile top-ups, digital games, plus promotions
- **WhatsApp ordering** and Wave payment, with an opening-hours banner
- **Admin dashboard** at `/admin`: products, banners, orders and settings (rate, WhatsApp number, hours, social links)
- **Image storage** for product pictures in Supabase Storage
- **Secure by default:** Row Level Security on every table; only authenticated admins can write

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, React Router 7, Vite |
| Backend | Supabase (Postgres, Auth, Storage) |
| Hosting | Cloudflare Pages |
| Tooling | oxlint |

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/Mariam-El-Jarkas/cr2-game-store.git
cd cr2-game-store
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint the code |

### Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase public "anon" key (safe to expose; access is limited by Row Level Security) |

For local development create a `.env.local` file (git-ignored). Never commit a `service_role` key or any password.

### Use your own backend

The live site uses the owner's Supabase project, which only the owner can edit. For a fully separate copy:

1. Create a free project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` once in the SQL editor.
3. Create an admin user (Authentication, Users) and add its id to the `cr2_admins` table.
4. Put your project URL and anon key in `.env.local`.

## Customizing

Day-to-day changes (products, prices, banners, exchange rate, WhatsApp number, opening hours, social links) are done in the admin dashboard at `/admin`, with no code.

| To change | Edit |
| --- | --- |
| Default settings and starter catalogue | `src/data.js` |
| Storefront texts and translations (EN/FR) | `src/i18n.js` |
| Admin texts | top of `src/admin.jsx` |
| Pages and layout | `src/pages.jsx`, `src/ui.jsx`, `src/App.jsx` |
| Colours, fonts, spacing | `src/index.css` |
| Favicon | `public/favicon.svg` |

## Project structure

```
.
├── public/            Static assets (favicon, icons)
├── src/
│   ├── App.jsx        Routes and layout
│   ├── pages.jsx      Storefront pages
│   ├── admin.jsx      Admin dashboard
│   ├── ui.jsx         Shared components
│   ├── store.jsx      App state and WhatsApp links
│   ├── db.js          Supabase client and queries
│   ├── data.js        Default settings and starter catalogue
│   ├── i18n.js        English and French texts
│   └── index.css      Styles
├── supabase/schema.sql  Database schema and security policies
└── vite.config.js
```

## Deployment

The live site runs on **Cloudflare Pages**, connected to this repository's `main` branch, so every push to `main` deploys automatically.

To host your own copy on Cloudflare Pages (or any static host): create a Pages project from this repository, use the **Vite** preset (build command `npm run build`, output directory `dist`), set the two environment variables, and add a single-page-app fallback so every route serves `index.html`.

## License

Released under the MIT License. See the LICENSE file.

<br>

<p align="center">
  <a href="https://kovelis.work">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/kovelis-dark.svg">
      <img src="docs/kovelis-light.svg" alt="Built by Kovelis" width="140">
    </picture>
  </a>
</p>
