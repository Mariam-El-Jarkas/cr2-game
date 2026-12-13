import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { T } from './i18n.js';
import { DEFAULT_SETTINGS } from './data.js';
import { db } from './db.js';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const initialLang = () => {
  const saved = localStorage.getItem('cr2-lang');
  if (saved === 'en' || saved === 'fr') return saved;
  return (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr';
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState(initialLang);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [ready, setReady] = useState(false);
  const reload = async () => {
    try {
      const d = await db.loadPublic();
      setProducts(d.products); setBanners(d.banners);
      setSettings({ ...DEFAULT_SETTINGS, ...d.settings, social: { ...DEFAULT_SETTINGS.social, ...(d.settings.social || {}) } });
    } catch (e) { console.error(e); }
    setReady(true);
  };
  useEffect(() => { reload(); }, []);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { localStorage.setItem('cr2-lang', lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(id); }, []);

  const value = useMemo(() => {
    const t = (k) => T[lang][k] ?? T.en[k] ?? k;
    const pn = (n) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US').format(n).replace(/ /g, ' ');
    const fcfa = (n) => `${pn(n)} FCFA`;
    // Price in FCFA for one denomination of a product.
    const priceOf = (prod, v) => {
      const base = prod.unit === 'FCFA' ? v : v * settings.rate;
      return Math.round((base * (1 - (prod.discount || 0) / 100)) / 10) * 10;
    };
    const baseOf = (prod, v) => (prod.unit === 'FCFA' ? v : v * settings.rate);
    const valueLabel = (prod, v) => (prod.unit === 'FCFA' ? fcfa(v) : `€${v}`);
    const h = now.getUTCHours() + now.getUTCMinutes() / 60; // Côte d'Ivoire = GMT
    const isOpen = h >= settings.openHour && h < settings.closeHour;
    const wa = (text) => `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`;
    const orderLink = (prod, v, region) => wa([
      t('msg_hello'), '', t('msg_order'), '',
      `${t('msg_product')}: ${prod.name}`, `${t('msg_value')}: ${valueLabel(prod, v)}`, `${t('msg_region')}: ${region}`, `${t('msg_price')}: ${fcfa(priceOf(prod, v))}`,
      '', t('msg_confirm'), '', t('msg_thanks'),
    ].join('\n'));
    const askLink = (prod) => wa(`${t('msg_hello')}\n\n${t('msg_question')} ${prod ? prod.name : 'CR2.GAME'}.`);
    const supportLink = () => wa(`${t('msg_hello')}\n\n${t('msg_support')}`);
    const generalLink = () => wa(t('msg_hello'));
    return { ready, reload, banners, lang, setLang, t, pn, fcfa, priceOf, baseOf, valueLabel, isOpen, settings, products, orderLink, askLink, supportLink, generalLink };
  }, [lang, now, settings, products, banners, ready]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
