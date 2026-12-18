# CR2.GAME

**English** · [Français](#français)

Online storefront for digital gift cards, game currencies, mobile top-ups and digital games. Customers browse the catalogue, then order on WhatsApp and pay with Wave. The shop owner manages everything from a private admin dashboard.

**Live site:** https://cr2-game.vercel.app

## Features

- Storefront in English and French, prices in FCFA (euro price × an editable exchange rate)
- Categories: gift cards, gaming currencies, mobile top-ups, digital games
- WhatsApp-only ordering with Wave payment, opening-hours banner
- Admin dashboard at `/admin`: products, banners, orders, settings (rate, WhatsApp number, hours, social links)
- Product images stored in Supabase Storage

## Tech stack

- React 19 + Vite, React Router
- Supabase (Postgres database, admin login, image storage), with Row Level Security
- Hosted on Vercel (auto-deploys from `main`)

## Run locally

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/Mariam-El-Jarkas/cr2-game-store.git
cd cr2-game-store
npm install
npm run dev      # http://localhost:5173
```

Other commands: `npm run build` (production build into `dist/`), `npm run preview`, `npm run lint`.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase public "anon" key (safe to expose; access is limited by Row Level Security) |

The values for the live site are in `.env.production`. For your own copy, create `.env.local` (it is git-ignored) with your own values. **Never** put a `service_role` key or any password in this repository.

## Customize the content

- **Day-to-day changes** (products, prices, banners, exchange rate, WhatsApp number, opening hours, social links): use the admin dashboard at `/admin`. No code needed.
- **Default settings and starter catalogue:** `src/data.js`
- **Texts and translations (EN/FR):** `src/i18n.js` (storefront) and the top of `src/admin.jsx` (admin)
- **Pages and layout:** `src/pages.jsx`, `src/ui.jsx`, `src/App.jsx`
- **Colours, fonts, spacing:** `src/index.css`
- **Favicon:** `public/favicon.svg`

## Use your own backend (optional)

The live site is connected to the owner's Supabase project, which you cannot edit. To run a fully separate copy:

1. Create a free project at https://supabase.com.
2. In the SQL editor, run `supabase/schema.sql` once.
3. Create an admin user (Authentication → Users), then add its id to the `cr2_admins` table.
4. Put your project URL and anon key in `.env.local`.

## Deploy

Any static host works. On Vercel: import the repository, framework preset **Vite**, build command `npm run build`, output directory `dist`, and set the two environment variables. `vercel.json` already rewrites all routes to `index.html` so deep links work.

Pushing to `main` redeploys the live site automatically.

---

## Français

Boutique en ligne de cartes cadeaux numériques, monnaies de jeux, recharges mobiles et jeux numériques. Les clients parcourent le catalogue, commandent sur WhatsApp et paient avec Wave. Le propriétaire gère tout depuis un tableau de bord d'administration privé.

**Site en ligne :** https://cr2-game.vercel.app

### Fonctionnalités

- Boutique en français et en anglais, prix en FCFA (prix en euros × un taux modifiable)
- Catégories : cartes cadeaux, monnaies de jeux, recharges mobiles, jeux numériques
- Commande uniquement via WhatsApp, paiement Wave, bandeau d'horaires d'ouverture
- Administration sur `/admin` : produits, bannières, commandes, paramètres (taux, numéro WhatsApp, horaires, réseaux sociaux)
- Images des produits stockées dans Supabase Storage

### Technologies

- React 19 + Vite, React Router
- Supabase (base Postgres, connexion admin, stockage d'images) avec Row Level Security
- Hébergé sur Vercel (déploiement automatique depuis `main`)

### Lancer en local

Prérequis : Node.js 20+ et npm.

```bash
git clone https://github.com/Mariam-El-Jarkas/cr2-game-store.git
cd cr2-game-store
npm install
npm run dev      # http://localhost:5173
```

Autres commandes : `npm run build` (build de production dans `dist/`), `npm run preview`, `npm run lint`.

### Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `VITE_SUPABASE_URL` | URL du projet Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clé publique « anon » de Supabase (peut être exposée ; l'accès est limité par la Row Level Security) |

Les valeurs du site en ligne sont dans `.env.production`. Pour votre propre copie, créez un fichier `.env.local` (ignoré par git) avec vos valeurs. Ne mettez **jamais** de clé `service_role` ni de mot de passe dans ce dépôt.

### Personnaliser le contenu

- **Changements courants** (produits, prix, bannières, taux, numéro WhatsApp, horaires, réseaux sociaux) : utilisez l'administration sur `/admin`, sans code.
- **Paramètres par défaut et catalogue de départ :** `src/data.js`
- **Textes et traductions (FR/EN) :** `src/i18n.js` (boutique) et le haut de `src/admin.jsx` (administration)
- **Pages et mise en page :** `src/pages.jsx`, `src/ui.jsx`, `src/App.jsx`
- **Couleurs, polices, espacements :** `src/index.css`
- **Favicon :** `public/favicon.svg`

### Utiliser votre propre backend (optionnel)

Le site en ligne est connecté au projet Supabase du propriétaire, que vous ne pouvez pas modifier. Pour une copie totalement indépendante :

1. Créez un projet gratuit sur https://supabase.com.
2. Dans l'éditeur SQL, exécutez une fois `supabase/schema.sql`.
3. Créez un utilisateur admin (Authentication → Users), puis ajoutez son id dans la table `cr2_admins`.
4. Mettez l'URL du projet et la clé anon dans `.env.local`.

### Déploiement

Tout hébergeur statique convient. Sur Vercel : importez le dépôt, preset **Vite**, commande `npm run build`, dossier de sortie `dist`, puis définissez les deux variables d'environnement. `vercel.json` redirige déjà toutes les routes vers `index.html`.

Un push sur `main` redéploie automatiquement le site en ligne.
