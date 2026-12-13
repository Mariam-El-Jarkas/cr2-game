// Data layer. Supabase in production; in-browser mock when VITE_MOCK=1 (local testing only).
import { createClient } from '@supabase/supabase-js';
import { DEFAULT_SETTINGS, PRODUCTS } from './data.js';

const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const MOCK = import.meta.env.VITE_MOCK === '1';
export const hasBackend = MOCK || Boolean(URL && KEY);

const sb = !MOCK && URL && KEY ? createClient(URL, KEY) : null;

// ---------- mock (localStorage) ----------
const mk = (k, d) => { try { return JSON.parse(localStorage.getItem(`cr2mock-${k}`)) ?? d; } catch { return d; } };
const ms = (k, v) => localStorage.setItem(`cr2mock-${k}`, JSON.stringify(v));
const mock = {
  async loadPublic() { return { products: mk('products', PRODUCTS), settings: mk('settings', {}), banners: mk('banners', []) }; },
  async session() { return mk('auth', false) ? { email: 'admin@test' } : null; },
  async signIn(email, pw) { if (pw !== 'test') throw new Error('Invalid login'); ms('auth', true); },
  async signOut() { ms('auth', false); },
  async resetPassword() {}, async setPassword() {}, onRecovery() {},
  async saveProduct(p) { const l = mk('products', PRODUCTS); const i = l.findIndex((x) => x.id === p.id); i >= 0 ? (l[i] = p) : l.push(p); ms('products', l); },
  async deleteProduct(id) { ms('products', mk('products', PRODUCTS).filter((x) => x.id !== id)); },
  async saveSettings(s) { ms('settings', s); },
  async loadPrivate() { return mk('private', { wave: '' }); },
  async savePrivate(d) { ms('private', d); },
  async saveBanner(b) { const l = mk('banners', []); const i = l.findIndex((x) => x.id === b.id); i >= 0 ? (l[i] = b) : l.push(b); ms('banners', l); },
  async deleteBanner(id) { ms('banners', mk('banners', []).filter((x) => x.id !== id)); },
  async listOrders() { return mk('orders', []); },
  async saveOrder(o) { const l = mk('orders', []); const i = l.findIndex((x) => x.id === o.id); i >= 0 ? (l[i] = o) : l.unshift(o); ms('orders', l); },
  async deleteOrder(id) { ms('orders', mk('orders', []).filter((x) => x.id !== id)); },
  async uploadImage(file) { return new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(file); }); },
};

// ---------- supabase ----------
const wrap = (r) => { if (r.error) throw r.error; return r.data; };
const real = {
  async loadPublic() {
    const [p, s, b] = await Promise.all([
      sb.from('cr2_products').select('data,sort').order('sort'),
      sb.from('cr2_settings').select('data').eq('id', 1).maybeSingle(),
      sb.from('cr2_banners').select('data,sort').order('sort'),
    ]);
    return { products: wrap(p).map((x) => x.data), settings: wrap(s)?.data || {}, banners: wrap(b).map((x) => x.data) };
  },
  async session() { const { data } = await sb.auth.getSession(); return data.session ? { email: data.session.user.email } : null; },
  async signIn(user, pw) { const email = user.includes('@') ? user.trim() : `${user.trim().toLowerCase()}@cr2game.vercel.app`; const { error } = await sb.auth.signInWithPassword({ email, password: pw }); if (error) throw error; },
  async signOut() { await sb.auth.signOut(); },
  async resetPassword(email) { const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/admin` }); if (error) throw error; },
  async setPassword(pw) { const { error } = await sb.auth.updateUser({ password: pw }); if (error) throw error; },
  onRecovery(cb) { return sb.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') cb(); }); },
  async saveProduct(p) { wrap(await sb.from('cr2_products').upsert({ id: p.id, data: p, sort: p.sort ?? 0 })); },
  async deleteProduct(id) { wrap(await sb.from('cr2_products').delete().eq('id', id)); },
  async saveSettings(s) { wrap(await sb.from('cr2_settings').upsert({ id: 1, data: s })); },
  async loadPrivate() { return wrap(await sb.from('cr2_private').select('data').eq('id', 1).maybeSingle())?.data || { wave: '' }; },
  async savePrivate(d) { wrap(await sb.from('cr2_private').upsert({ id: 1, data: d })); },
  async saveBanner(b) { wrap(await sb.from('cr2_banners').upsert({ id: b.id, data: b, sort: b.sort ?? 0 })); },
  async deleteBanner(id) { wrap(await sb.from('cr2_banners').delete().eq('id', id)); },
  async listOrders() { return wrap(await sb.from('cr2_orders').select('data').order('created_at', { ascending: false })).map((x) => x.data); },
  async saveOrder(o) { wrap(await sb.from('cr2_orders').upsert({ id: o.id, data: o })); },
  async deleteOrder(id) { wrap(await sb.from('cr2_orders').delete().eq('id', id)); },
  async uploadImage(file) {
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await sb.storage.from('cr2-product-images').upload(path, file, { contentType: file.type, cacheControl: '31536000' });
    if (error) throw error;
    return sb.storage.from('cr2-product-images').getPublicUrl(path).data.publicUrl;
  },
};

export const db = MOCK ? mock : sb ? real : {
  ...mock,
  // No backend configured: read-only seed catalogue.
  async loadPublic() { return { products: PRODUCTS, settings: {}, banners: [] }; },
};
export const defaults = DEFAULT_SETTINGS;
