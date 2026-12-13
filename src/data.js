// Seed catalogue. Replaced by the database once the admin dashboard is live.
export const DEFAULT_SETTINGS = {
  rate: 850, // FCFA per EUR
  whatsapp: '2250501224471',
  whatsappDisplay: '+225 05 01 22 44 71',
  openHour: 13,
  closeHour: 21,
  social: { instagram: '', tiktok: '', facebook: '', youtube: '' },
};

export const CATEGORIES = ['gift', 'gaming', 'topup', 'subs'];
export const CATEGORY_ROUTE = { gift: '/gift-cards', gaming: '/gaming', topup: '/top-ups', subs: '/subscriptions' };

export const REGIONS = ['France', 'Europe', 'United States', 'United Kingdom', 'Canada', 'Global'];

const D = [5, 10, 20, 25, 50, 100];
const D2 = [10, 20, 50, 100];

// c = card art gradient [from, to], ink = text colour on the art
const p = (id, name, category, brand, c, values, regions, extra = {}) => ({
  id, slug: id, name, category, brand, c, values, regions, available: true, tags: [], discount: 0, ink: '#fff', unit: 'EUR',
  en: `${name}: instant digital code delivered after Wave payment confirmation.`,
  fr: `${name} : code numérique livré après confirmation du paiement Wave.`,
  ...extra,
});

export const PRODUCTS = [
  p('apple-gift-card', 'Apple Gift Card', 'gift', 'Apple', ['#2a2a2e', '#6b6b73'], [10, 25, 50, 100], ['France', 'United States', 'United Kingdom', 'Canada'], { tags: ['best', 'featured'],
    en: 'Use for the App Store, iTunes, Apple Music, iCloud+ and more. The card must match the country of the Apple ID.',
    fr: "À utiliser sur l'App Store, iTunes, Apple Music, iCloud+ et plus. La carte doit correspondre au pays de l'identifiant Apple." }),
  p('google-play', 'Google Play', 'gift', 'Google Play', ['#1fa463', '#4285f4'], [5, 10, 25, 50], ['France', 'United States', 'United Kingdom', 'Europe'], { tags: ['best'],
    en: 'Top up your Google Play balance for apps, games and in-app purchases.',
    fr: 'Rechargez votre solde Google Play pour les applications, jeux et achats intégrés.' }),
  p('amazon', 'Amazon Gift Card', 'gift', 'Amazon', ['#1b2430', '#ff9900'], [10, 25, 50, 100], ['France', 'United States', 'United Kingdom', 'Canada'],
    { en: 'Shop on Amazon with a digital gift card. Valid only on the Amazon site of the selected region.', fr: "Achetez sur Amazon avec une carte cadeau numérique. Valable uniquement sur le site Amazon de la région choisie." }),
  p('steam', 'Steam Wallet', 'gift', 'Steam', ['#101c2c', '#2f6ea5'], [5, 10, 20, 50, 100], ['Europe', 'United States', 'Global'], { tags: ['best', 'featured'],
    en: 'Add funds to your Steam Wallet to buy games, DLC and items.', fr: 'Ajoutez des fonds à votre portefeuille Steam pour acheter jeux, DLC et objets.' }),
  p('playstation-store', 'PlayStation Store', 'gift', 'PlayStation', ['#00297a', '#0a78e0'], [10, 20, 50, 100], ['France', 'Europe', 'United States', 'United Kingdom'], { tags: ['best', 'featured'],
    en: 'Credit for the PlayStation Store: games, add-ons and more. Works only with an account of the same region.',
    fr: 'Crédit pour le PlayStation Store : jeux, extensions et plus. Fonctionne uniquement avec un compte de la même région.' }),
  p('playstation-plus', 'PlayStation Plus', 'gift', 'PlayStation', ['#0d1e4a', '#e8b400'], [20, 50, 70], ['France', 'Europe', 'United States', 'United Kingdom'], { tags: ['new'],
    en: 'PlayStation Plus membership credit. Final plan and duration depend on region.', fr: "Crédit d'abonnement PlayStation Plus. L'offre et la durée dépendent de la région." }),
  p('xbox', 'Xbox Gift Card', 'gift', 'Xbox', ['#0e6b0e', '#21b521'], [10, 25, 50, 100], ['France', 'Europe', 'United States', 'United Kingdom', 'Canada'],
    { en: 'Buy games, add-ons and apps on Xbox and Microsoft Store.', fr: 'Achetez jeux, extensions et applications sur Xbox et Microsoft Store.' }),
  p('nintendo-eshop', 'Nintendo eShop', 'gift', 'Nintendo', ['#c8101e', '#ff4b57'], [15, 25, 50, 75], ['France', 'Europe', 'United States'],
    { en: 'Credit for the Nintendo eShop. Must match the region of your Nintendo account.', fr: 'Crédit pour le Nintendo eShop. Doit correspondre à la région de votre compte Nintendo.' }),
  p('roblox-card', 'Roblox Gift Card', 'gift', 'Roblox', ['#1f2329', '#e8403a'], [10, 25, 50], ['United States', 'Global'], { tags: ['new'],
    en: 'Roblox credit for Robux and Premium.', fr: 'Crédit Roblox pour les Robux et Premium.' }),
  p('spotify', 'Spotify', 'gift', 'Spotify', ['#0f8a3d', '#1ed760'], [10, 30, 60], ['France', 'Europe'],
    { en: 'Spotify Premium gift card.', fr: 'Carte cadeau Spotify Premium.' }),
  p('netflix', 'Netflix', 'gift', 'Netflix', ['#8a050c', '#e50914'], [15, 25, 50], ['France', 'United States', 'United Kingdom'], { tags: ['best'],
    en: 'Netflix gift card. Redeem it on an account in the same country.', fr: 'Carte cadeau Netflix. À utiliser sur un compte du même pays.' }),
  p('razer-gold', 'Razer Gold', 'gift', 'Razer', ['#0a0a0a', '#00c800'], [10, 20, 50, 100], ['Global'],
    { en: 'Razer Gold works across many games and publishers.', fr: 'Razer Gold fonctionne avec de nombreux jeux et éditeurs.' }),

  p('v-bucks', 'Fortnite V-Bucks', 'gaming', 'Fortnite', ['#5a2fd6', '#25c2ff'], [10, 20, 50, 100], ['Global'], { tags: ['best', 'featured'],
    en: 'V-Bucks card for Fortnite. Redeem in the Epic Games or console store.', fr: 'Carte V-Bucks pour Fortnite. À utiliser sur Epic Games ou la boutique console.' }),
  p('robux', 'Roblox Robux', 'gaming', 'Roblox', ['#22262c', '#ff5a52'], [10, 25, 50, 100], ['Global'], { tags: ['best'],
    en: 'Robux for Roblox experiences and items.', fr: 'Robux pour les expériences et objets Roblox.' }),
  p('free-fire', 'Free Fire Diamonds', 'gaming', 'Free Fire', ['#f56a00', '#b3150a'], [5, 10, 20, 50], ['Global'], { tags: ['best', 'featured'],
    en: 'Diamonds for Free Fire, credited to your player ID.', fr: 'Diamants pour Free Fire, crédités sur votre ID joueur.' }),
  p('pubg-uc', 'PUBG Mobile UC', 'gaming', 'PUBG Mobile', ['#caa33a', '#3a2c0a'], [5, 10, 20, 50], ['Global'], { tags: ['new'],
    en: 'UC for PUBG Mobile, credited to your player ID.', fr: 'UC pour PUBG Mobile, crédités sur votre ID joueur.' }),
  p('fc-points', 'EA SPORTS FC Points', 'gaming', 'EA SPORTS FC', ['#06284a', '#12c98c'], [10, 20, 50, 100], ['Europe', 'United States', 'Global'], { tags: ['new'],
    en: 'FC Points for EA SPORTS FC.', fr: 'FC Points pour EA SPORTS FC.' }),
  p('valorant-points', 'Valorant Points', 'gaming', 'Valorant', ['#1a1d26', '#ff4655'], [10, 20, 50], ['Europe', 'United States', 'Global'],
    { en: 'Valorant Points for skins and the battle pass.', fr: 'Valorant Points pour les skins et le passe de combat.' }),
  p('cod-points', 'Call of Duty Points', 'gaming', 'Call of Duty', ['#2a2d27', '#7c8a4a'], [10, 20, 50], ['Global', 'United States', 'Europe'],
    { en: 'COD Points for Warzone and Call of Duty.', fr: 'COD Points pour Warzone et Call of Duty.' }),

  p('orange-topup', 'Orange Top-up', 'topup', 'Orange', ['#ff7a00', '#d95a00'], [1000, 2000, 5000, 10000], ['Côte d’Ivoire'], { unit: 'FCFA',
    en: 'Mobile credit for Orange Côte d’Ivoire numbers.', fr: 'Crédit mobile pour les numéros Orange Côte d’Ivoire.' }),
  p('mtn-topup', 'MTN Top-up', 'topup', 'MTN', ['#ffd000', '#e0a800'], [1000, 2000, 5000, 10000], ['Côte d’Ivoire'], { unit: 'FCFA', ink: '#1a1500',
    en: 'Mobile credit for MTN Côte d’Ivoire numbers.', fr: 'Crédit mobile pour les numéros MTN Côte d’Ivoire.' }),
  p('moov-topup', 'Moov Top-up', 'topup', 'Moov', ['#0a7fd0', '#064f8a'], [1000, 2000, 5000, 10000], ['Côte d’Ivoire'], { unit: 'FCFA',
    en: 'Mobile credit for Moov Africa Côte d’Ivoire numbers.', fr: 'Crédit mobile pour les numéros Moov Africa Côte d’Ivoire.' }),

  p('gaming-sub', 'Xbox Game Pass', 'subs', 'Gaming subscription', ['#0e6b0e', '#0b2a0b'], [10, 20, 30], ['Global'],
    { en: 'Gaming subscription. Plans and availability are confirmed on WhatsApp.', fr: 'Abonnement gaming. Les offres et disponibilités sont confirmées sur WhatsApp.' }),
  p('ent-sub', 'Entertainment Subscription', 'subs', 'Entertainment', ['#3a1470', '#b13cff'], [10, 20, 30], ['Global'],
    { en: 'Streaming and entertainment subscriptions. Tell us the service you want on WhatsApp.', fr: 'Abonnements streaming et divertissement. Indiquez-nous le service voulu sur WhatsApp.' }),
  p('software-sub', 'Software & Digital Services', 'subs', 'Software', ['#0b3a66', '#2f8cff'], [10, 20, 50], ['Global'],
    { en: 'Software licences and digital services. Tell us what you need on WhatsApp.', fr: 'Licences logicielles et services numériques. Dites-nous ce qu’il vous faut sur WhatsApp.' }),
];
