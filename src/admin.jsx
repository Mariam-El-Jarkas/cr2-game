import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from './store.jsx';
import { db } from './db.js';
import { CATEGORIES, REGIONS, DEFAULT_SETTINGS, PRODUCTS } from './data.js';
import { CardArt } from './ui.jsx';

const A = {
  en: {
    title: 'Admin', login: 'Sign in', email: 'Email', password: 'Password', signin: 'Sign in', signout: 'Sign out', badlogin: 'Wrong email or password.', chPw: 'Change password', resetSent: 'If this email is an admin, a reset link was sent.', newPw: 'Choose a new password (min. 8 characters)', setPw: 'Set password',
    products: 'Products', banners: 'Banners', orders: 'Orders', settings: 'Settings', add: 'Add', edit: 'Edit', del: 'Delete', save: 'Save', cancel: 'Cancel', saved: 'Saved', confirmDel: 'Delete this? This cannot be undone.',
    search: 'Search products', name: 'Name', category: 'Category', brand: 'Brand / group', descEn: 'Description (English)', descFr: 'Description (French)',
    values: 'Values (comma separated)', valuesHint: 'Example: 10, 20, 50. New values get their price from the rate automatically.', unit: 'Value currency', unitEur: 'Euro (€)', unitFcfa: 'FCFA directly',
    regions: 'Regions', otherRegion: 'Other region (add)', labels: 'Labels', best: 'Best seller', fresh: 'New arrival', featured: 'Featured', discount: 'Discount %', availableL: 'Available',
    image: 'Image', upload: 'Upload image', removeImg: 'Remove image', artColors: 'Card colours (when no image)', previewPrices: 'Price preview',
    cat_gift: 'Gift Cards', cat_gaming: 'Gaming currencies', cat_topup: 'Mobile top-ups', cat_games: 'Digital games',
    rate: 'Conversion rate (FCFA per €1)', rateHint: 'Prices = euro value × this rate.', wa: 'WhatsApp number (digits, with country code)', waDisp: 'WhatsApp number as displayed', openH: 'Opens (hour, GMT)', closeH: 'Closes (hour, GMT)',
    social: 'Social links (leave empty to hide)', wave: 'Wave payment instructions (private)', waveHint: 'Only you see this. Copy it into WhatsApp when you confirm an order.',
    bTitleEn: 'Title (English)', bTitleFr: 'Title (French)', bSubEn: 'Text (English)', bSubFr: 'Text (French)', bLink: 'Link (optional, e.g. /promotions)', active: 'Show on site',
    oCustomer: 'Customer (name or phone)', oProduct: 'Product', oValue: 'Value', oRegion: 'Region', oPrice: 'Price (FCFA)', oStatus: 'Status', oNote: 'Note',
    st_new: 'New', st_awaiting: 'Awaiting payment', st_verified: 'Payment verified', st_delivered: 'Delivered', st_cancelled: 'Cancelled',
    ordersHint: 'Orders arrive on WhatsApp. Log them here to keep track. Only mark “Payment verified” after you check the Wave payment.',
    none: 'Nothing here yet.', starter: 'Load the starter catalogue (editable samples)', viewSite: 'View site', error: 'Something went wrong:',
  },
  fr: {
    title: 'Administration', login: 'Connexion', email: 'E-mail', password: 'Mot de passe', signin: 'Se connecter', signout: 'Déconnexion', badlogin: 'E-mail ou mot de passe incorrect.', chPw: 'Changer le mot de passe', resetSent: 'Si cet e-mail est administrateur, un lien de réinitialisation a été envoyé.', newPw: 'Choisissez un nouveau mot de passe (8 caractères min.)', setPw: 'Enregistrer',
    products: 'Produits', banners: 'Bannières', orders: 'Commandes', settings: 'Réglages', add: 'Ajouter', edit: 'Modifier', del: 'Supprimer', save: 'Enregistrer', cancel: 'Annuler', saved: 'Enregistré', confirmDel: 'Supprimer ? Cette action est définitive.',
    search: 'Rechercher un produit', name: 'Nom', category: 'Catégorie', brand: 'Marque / groupe', descEn: 'Description (anglais)', descFr: 'Description (français)',
    values: 'Valeurs (séparées par des virgules)', valuesHint: 'Exemple : 10, 20, 50. Le prix des nouvelles valeurs est calculé automatiquement avec le taux.', unit: 'Devise de la valeur', unitEur: 'Euro (€)', unitFcfa: 'FCFA directement',
    regions: 'Régions', otherRegion: 'Autre région (ajouter)', labels: 'Étiquettes', best: 'Meilleure vente', fresh: 'Nouveauté', featured: 'En vedette', discount: 'Réduction %', availableL: 'Disponible',
    image: 'Image', upload: 'Téléverser une image', removeImg: 'Retirer l’image', artColors: 'Couleurs de la carte (sans image)', previewPrices: 'Aperçu des prix',
    cat_gift: 'Cartes cadeaux', cat_gaming: 'Monnaies de jeu', cat_topup: 'Recharges mobiles', cat_games: 'Jeux numériques',
    rate: 'Taux de conversion (FCFA pour 1 €)', rateHint: 'Prix = valeur en euros × ce taux.', wa: 'Numéro WhatsApp (chiffres, avec indicatif pays)', waDisp: 'Numéro WhatsApp affiché', openH: 'Ouverture (heure, GMT)', closeH: 'Fermeture (heure, GMT)',
    social: 'Réseaux sociaux (laisser vide pour masquer)', wave: 'Instructions de paiement Wave (privé)', waveHint: 'Visible par vous seul. Copiez-les dans WhatsApp quand vous confirmez une commande.',
    bTitleEn: 'Titre (anglais)', bTitleFr: 'Titre (français)', bSubEn: 'Texte (anglais)', bSubFr: 'Texte (français)', bLink: 'Lien (facultatif, ex. /promotions)', active: 'Afficher sur le site',
    oCustomer: 'Client (nom ou téléphone)', oProduct: 'Produit', oValue: 'Valeur', oRegion: 'Région', oPrice: 'Prix (FCFA)', oStatus: 'Statut', oNote: 'Note',
    st_new: 'Nouvelle', st_awaiting: 'En attente de paiement', st_verified: 'Paiement vérifié', st_delivered: 'Livrée', st_cancelled: 'Annulée',
    ordersHint: 'Les commandes arrivent sur WhatsApp. Notez-les ici pour le suivi. Ne choisissez « Paiement vérifié » qu’après avoir contrôlé le paiement Wave.',
    none: 'Rien pour le moment.', starter: 'Charger le catalogue de départ (exemples modifiables)', viewSite: 'Voir le site', error: 'Une erreur est survenue :',
  },
};
const STATUSES = ['new', 'awaiting', 'verified', 'delivered', 'cancelled'];
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));
const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || uid().slice(0, 8);

function Field({ label, hint, children }) {
  return <label className="af"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}

function Login({ a, onDone }) {
  const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const go = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { await db.signIn(email.trim(), pw); onDone(); } catch { setErr(a.badlogin); }
    setBusy(false);
  };
  return (
    <form className="a-login" onSubmit={go}>
      <h1>CR2<b>.GAME</b></h1><p className="muted">{a.title}</p>
      <Field label={a.email}><input type="email" autoCapitalize="none" autoCorrect="off" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></Field>
      <Field label={a.password}><input type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required /></Field>
      {err && <p className="a-err">{err}</p>}
      <button className="btn btn-dark btn-lg" disabled={busy}>{a.signin}</button>
    </form>
  );
}

function NewPassword({ a, onDone }) {
  const [pw, setPw] = useState(''); const [err, setErr] = useState('');
  const go = async (e) => { e.preventDefault(); if (pw.length < 8) { setErr(a.newPw); return; } try { await db.setPassword(pw); onDone(); } catch (x) { setErr(x.message); } };
  return (<form className="a-login" onSubmit={go}><Field label={a.newPw}><input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /></Field>{err && <p className="a-err">{err}</p>}<button className="btn btn-dark btn-lg">{a.setPw}</button></form>);
}

function ProductForm({ a, p, onClose, onSaved, flash }) {
  const app = useApp();
  const isNew = !p;
  const [f, setF] = useState(() => p ? { ...p, valuesText: p.values.join(', '), extraRegion: '' } : {
    id: '', name: '', category: 'gift', brand: '', en: '', fr: '', values: [], valuesText: '10, 20, 50', unit: 'EUR', regions: ['Global'], tags: [], discount: 0, available: true, c: ['#2a2a2e', '#6b6b73'], ink: '#ffffff', image: '', extraRegion: '',
  });
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const vals = f.valuesText.split(/[,\s;]+/).map(Number).filter((n) => n > 0 && Number.isFinite(n));
  const knownRegions = [...new Set([...REGIONS, 'Côte d’Ivoire', ...app.products.flatMap((x) => x.regions), ...f.regions])];
  const toggle = (k, v) => set(k, f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v]);
  const preview = { ...f, values: vals };
  const save = async () => {
    if (!f.name.trim() || !vals.length || !f.regions.length) { flash(`${a.error} ${a.name} / ${a.values} / ${a.regions}`, true); return; }
    setBusy(true);
    try {
      let id = f.id;
      if (!id) { const base = slugify(f.name); const taken = new Set(app.products.map((x) => x.id)); id = base; while (taken.has(id)) id = `${base}-${uid().slice(0, 4)}`; }
      const out = { ...f, name: f.name.trim(), values: vals, id, slug: id, discount: Number(f.discount) || 0, sort: f.sort ?? Date.now() };
      delete out.valuesText; delete out.extraRegion;
      await db.saveProduct(out); await app.reload(); flash(a.saved); onSaved();
    } catch (e) { flash(`${a.error} ${e.message}`, true); }
    setBusy(false);
  };
  const upload = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    setBusy(true);
    try { set('image', await db.uploadImage(file)); } catch (er) { flash(`${a.error} ${er.message}`, true); }
    setBusy(false);
  };
  return (
    <div className="sheet" role="dialog">
      <div className="sheet-in">
        <div className="sheet-head"><b>{isNew ? a.add : a.edit}</b><button className="x" onClick={onClose} aria-label={a.cancel}>×</button></div>
        <div className="sheet-body">
          <div className="a-prev"><CardArt p={{ ...preview, c: f.c, ink: f.ink }} /></div>
          <Field label={a.name}><input value={f.name} onChange={(e) => set('name', e.target.value)} /></Field>
          <div className="a-two">
            <Field label={a.category}><select value={f.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map((c) => <option key={c} value={c}>{a[`cat_${c}`]}</option>)}</select></Field>
            <Field label={a.brand}><input value={f.brand} onChange={(e) => set('brand', e.target.value)} /></Field>
          </div>
          <Field label={a.descEn}><textarea rows="2" value={f.en} onChange={(e) => set('en', e.target.value)} /></Field>
          <Field label={a.descFr}><textarea rows="2" value={f.fr} onChange={(e) => set('fr', e.target.value)} /></Field>
          <div className="a-two">
            <Field label={a.unit}><select value={f.unit} onChange={(e) => set('unit', e.target.value)}><option value="EUR">{a.unitEur}</option><option value="FCFA">{a.unitFcfa}</option></select></Field>
            <Field label={a.discount}><input type="number" min="0" max="90" value={f.discount} onChange={(e) => set('discount', e.target.value)} /></Field>
          </div>
          <Field label={a.values} hint={a.valuesHint}><input inputMode="numeric" value={f.valuesText} onChange={(e) => set('valuesText', e.target.value)} /></Field>
          {vals.length > 0 && <div className="a-prices"><small>{a.previewPrices}</small>{vals.map((v) => <span key={v}>{app.valueLabel(f, v)} → <b>{app.fcfa(app.priceOf(preview, v))}</b></span>)}</div>}
          <div className="af"><span>{a.regions}</span>
            <div className="chips">{knownRegions.map((r) => <button type="button" key={r} className={f.regions.includes(r) ? 'on' : ''} onClick={() => toggle('regions', r)}>{r}</button>)}</div>
            <div className="a-add"><input placeholder={a.otherRegion} value={f.extraRegion} onChange={(e) => set('extraRegion', e.target.value)} />
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => { const r = f.extraRegion.trim(); if (r) setF((x) => ({ ...x, regions: [...new Set([...x.regions, r])], extraRegion: '' })); }}>{a.add}</button></div>
          </div>
          <div className="af"><span>{a.labels}</span>
            <div className="chips">{[['best', a.best], ['new', a.fresh], ['featured', a.featured]].map(([k, l]) => <button type="button" key={k} className={f.tags.includes(k) ? 'on' : ''} onClick={() => toggle('tags', k)}>{l}</button>)}</div></div>
          <div className="af"><span>{a.image}</span>
            <div className="a-img">{f.image && <img src={f.image} alt="" />}
              <label className="btn btn-ghost btn-sm">{a.upload}<input type="file" accept="image/*" hidden onChange={upload} /></label>
              {f.image && <button type="button" className="link" onClick={() => set('image', '')}>{a.removeImg}</button>}</div></div>
          <div className="a-two"><Field label={a.artColors}><div className="a-colors"><input type="color" value={f.c[0]} onChange={(e) => set('c', [e.target.value, f.c[1]])} /><input type="color" value={f.c[1]} onChange={(e) => set('c', [f.c[0], e.target.value])} /></div></Field>
            <label className="a-switch"><input type="checkbox" checked={f.available} onChange={(e) => set('available', e.target.checked)} /><span>{a.availableL}</span></label></div>
        </div>
        <div className="sheet-foot"><button className="btn btn-ghost" onClick={onClose}>{a.cancel}</button><button className="btn btn-dark" disabled={busy} onClick={save}>{a.save}</button></div>
      </div>
    </div>
  );
}

function Products({ a, flash }) {
  const app = useApp();
  const [q, setQ] = useState(''); const [edit, setEdit] = useState(undefined);
  const list = app.products.filter((p) => `${p.name} ${p.brand}`.toLowerCase().includes(q.toLowerCase()));
  const toggle = async (p) => { try { await db.saveProduct({ ...p, available: !p.available }); await app.reload(); } catch (e) { flash(`${a.error} ${e.message}`, true); } };
  const del = async (p) => { if (!confirm(a.confirmDel)) return; try { await db.deleteProduct(p.id); await app.reload(); flash(a.saved); } catch (e) { flash(`${a.error} ${e.message}`, true); } };
  return (
    <>
      <div className="a-bar"><input className="a-search" placeholder={a.search} value={q} onChange={(e) => setQ(e.target.value)} /><button className="btn btn-dark" onClick={() => setEdit(null)}>+ {a.add}</button></div>
      <ul className="a-list">
        {list.map((p) => (
          <li key={p.id}>
            <div className="a-th"><CardArt p={p} size="sm" /></div>
            <div className="a-main"><b>{p.name}</b><small>{a[`cat_${p.category}`]} · {p.values.map((v) => app.valueLabel(p, v)).join(', ')}</small>
              <div className="a-act">
                <label className="a-switch sm"><input type="checkbox" checked={p.available} onChange={() => toggle(p)} /><span>{a.availableL}</span></label>
                <button className="link" onClick={() => setEdit(p)}>{a.edit}</button><button className="link red" onClick={() => del(p)}>{a.del}</button>
              </div></div>
          </li>
        ))}
        {!list.length && <p className="muted">{a.none}</p>}
        {!app.products.length && <button className="btn btn-ghost" onClick={async () => { try { for (const [i, p] of PRODUCTS.entries()) await db.saveProduct({ ...p, sort: i }); await app.reload(); flash(a.saved); } catch (e) { flash(`${a.error} ${e.message}`, true); } }}>{a.starter}</button>}
      </ul>
      {edit !== undefined && <ProductForm a={a} p={edit} flash={flash} onClose={() => setEdit(undefined)} onSaved={() => setEdit(undefined)} />}
    </>
  );
}

function Banners({ a, flash }) {
  const app = useApp();
  const [edit, setEdit] = useState(null);
  const blank = () => ({ id: uid(), title_en: '', title_fr: '', sub_en: '', sub_fr: '', link: '', active: true, sort: Date.now() });
  const save = async () => { try { await db.saveBanner(edit); await app.reload(); setEdit(null); flash(a.saved); } catch (e) { flash(`${a.error} ${e.message}`, true); } };
  const del = async (b) => { if (!confirm(a.confirmDel)) return; try { await db.deleteBanner(b.id); await app.reload(); } catch (e) { flash(`${a.error} ${e.message}`, true); } };
  const S = (k, v) => setEdit((x) => ({ ...x, [k]: v }));
  return (
    <>
      <div className="a-bar"><span /><button className="btn btn-dark" onClick={() => setEdit(blank())}>+ {a.add}</button></div>
      <ul className="a-list">
        {app.banners.map((b) => (<li key={b.id}><div className="a-main"><b>{b.title_en || b.title_fr}</b><small>{b.sub_en}{b.active === false ? ' · hidden' : ''}</small>
          <div className="a-act"><button className="link" onClick={() => setEdit(b)}>{a.edit}</button><button className="link red" onClick={() => del(b)}>{a.del}</button></div></div></li>))}
        {!app.banners.length && <p className="muted">{a.none}</p>}
      </ul>
      {edit && (
        <div className="sheet"><div className="sheet-in">
          <div className="sheet-head"><b>{a.banners}</b><button className="x" onClick={() => setEdit(null)}>×</button></div>
          <div className="sheet-body">
            <Field label={a.bTitleEn}><input value={edit.title_en} onChange={(e) => S('title_en', e.target.value)} /></Field>
            <Field label={a.bTitleFr}><input value={edit.title_fr} onChange={(e) => S('title_fr', e.target.value)} /></Field>
            <Field label={a.bSubEn}><input value={edit.sub_en} onChange={(e) => S('sub_en', e.target.value)} /></Field>
            <Field label={a.bSubFr}><input value={edit.sub_fr} onChange={(e) => S('sub_fr', e.target.value)} /></Field>
            <Field label={a.bLink}><input value={edit.link} onChange={(e) => S('link', e.target.value)} placeholder="/promotions" /></Field>
            <label className="a-switch"><input type="checkbox" checked={edit.active !== false} onChange={(e) => S('active', e.target.checked)} /><span>{a.active}</span></label>
          </div>
          <div className="sheet-foot"><button className="btn btn-ghost" onClick={() => setEdit(null)}>{a.cancel}</button><button className="btn btn-dark" onClick={save}>{a.save}</button></div>
        </div></div>
      )}
    </>
  );
}

function Orders({ a, flash }) {
  const [list, setList] = useState([]); const [edit, setEdit] = useState(null);
  const load = () => db.listOrders().then(setList).catch((e) => flash(`${a.error} ${e.message}`, true));
  useEffect(() => { load(); }, []);
  const blank = () => ({ id: uid(), created: new Date().toISOString(), customer: '', product: '', value: '', region: '', price: '', status: 'new', note: '' });
  const save = async () => { try { await db.saveOrder(edit); setEdit(null); load(); flash(a.saved); } catch (e) { flash(`${a.error} ${e.message}`, true); } };
  const del = async (o) => { if (!confirm(a.confirmDel)) return; await db.deleteOrder(o.id); load(); };
  const S = (k, v) => setEdit((x) => ({ ...x, [k]: v }));
  return (
    <>
      <p className="muted a-hint">{a.ordersHint}</p>
      <div className="a-bar"><span /><button className="btn btn-dark" onClick={() => setEdit(blank())}>+ {a.add}</button></div>
      <ul className="a-list">
        {list.map((o) => (<li key={o.id}><div className="a-main"><b>{o.customer || '—'} · {o.product}</b><small>{o.value} {o.region} · {o.price ? `${o.price} FCFA` : ''}</small>
          <div className="a-act"><span className={`st st-${o.status}`}>{a[`st_${o.status}`]}</span><button className="link" onClick={() => setEdit(o)}>{a.edit}</button><button className="link red" onClick={() => del(o)}>{a.del}</button></div></div></li>))}
        {!list.length && <p className="muted">{a.none}</p>}
      </ul>
      {edit && (
        <div className="sheet"><div className="sheet-in">
          <div className="sheet-head"><b>{a.orders}</b><button className="x" onClick={() => setEdit(null)}>×</button></div>
          <div className="sheet-body">
            <Field label={a.oCustomer}><input value={edit.customer} onChange={(e) => S('customer', e.target.value)} /></Field>
            <Field label={a.oProduct}><input value={edit.product} onChange={(e) => S('product', e.target.value)} /></Field>
            <div className="a-two"><Field label={a.oValue}><input value={edit.value} onChange={(e) => S('value', e.target.value)} /></Field><Field label={a.oRegion}><input value={edit.region} onChange={(e) => S('region', e.target.value)} /></Field></div>
            <Field label={a.oPrice}><input inputMode="numeric" value={edit.price} onChange={(e) => S('price', e.target.value)} /></Field>
            <Field label={a.oStatus}><select value={edit.status} onChange={(e) => S('status', e.target.value)}>{STATUSES.map((s) => <option key={s} value={s}>{a[`st_${s}`]}</option>)}</select></Field>
            <Field label={a.oNote}><textarea rows="2" value={edit.note} onChange={(e) => S('note', e.target.value)} /></Field>
          </div>
          <div className="sheet-foot"><button className="btn btn-ghost" onClick={() => setEdit(null)}>{a.cancel}</button><button className="btn btn-dark" onClick={save}>{a.save}</button></div>
        </div></div>
      )}
    </>
  );
}

function Settings({ a, flash }) {
  const app = useApp();
  const [s, setS] = useState({ ...DEFAULT_SETTINGS, ...app.settings, social: { ...DEFAULT_SETTINGS.social, ...app.settings.social } });
  const [priv, setPriv] = useState({ wave: '' });
  useEffect(() => { db.loadPrivate().then(setPriv).catch(() => {}); }, []);
  const set = (k, v) => setS((x) => ({ ...x, [k]: v }));
  const save = async () => {
    try {
      const out = { ...s, rate: Number(s.rate) || 850, openHour: Number(s.openHour), closeHour: Number(s.closeHour), whatsapp: String(s.whatsapp).replace(/\D/g, '') };
      await db.saveSettings(out); await db.savePrivate(priv); await app.reload(); flash(a.saved);
    } catch (e) { flash(`${a.error} ${e.message}`, true); }
  };
  return (
    <div className="a-form">
      <Field label={a.rate} hint={a.rateHint}><input inputMode="decimal" value={s.rate} onChange={(e) => set('rate', e.target.value)} /></Field>
      <div className="a-two"><Field label={a.wa}><input inputMode="numeric" value={s.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} /></Field><Field label={a.waDisp}><input value={s.whatsappDisplay} onChange={(e) => set('whatsappDisplay', e.target.value)} /></Field></div>
      <div className="a-two"><Field label={a.openH}><input type="number" min="0" max="23" value={s.openHour} onChange={(e) => set('openHour', e.target.value)} /></Field><Field label={a.closeH}><input type="number" min="1" max="24" value={s.closeHour} onChange={(e) => set('closeHour', e.target.value)} /></Field></div>
      <div className="af"><span>{a.social}</span>{['instagram', 'tiktok', 'facebook', 'youtube'].map((k) => <input key={k} placeholder={`${k} URL`} value={s.social[k] || ''} onChange={(e) => set('social', { ...s.social, [k]: e.target.value })} />)}</div>
      <Field label={a.wave} hint={a.waveHint}><textarea rows="4" value={priv.wave || ''} onChange={(e) => setPriv({ ...priv, wave: e.target.value })} /></Field>
      <button className="btn btn-dark btn-lg" onClick={save}>{a.save}</button>
    </div>
  );
}

function ChangePassword({ a, flash }) {
  const [pw, setPw] = useState('');
  const go = async () => { if (pw.length < 8) { flash(a.newPw, true); return; } try { await db.setPassword(pw); setPw(''); flash(a.saved); } catch (e) { flash(`${a.error} ${e.message}`, true); } };
  return (
    <div className="a-form" style={{ marginTop: 32 }}>
      <Field label={a.chPw} hint={a.newPw}><input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /></Field>
      <button className="btn btn-dark" onClick={go}>{a.setPw}</button>
    </div>
  );
}

export default function Admin() {
  const { lang, setLang } = useApp();
  const a = A[lang];
  const [user, setUser] = useState(undefined);
  const [tab, setTab] = useState('products');
  const [toast, setToast] = useState(null);
  const [recovery, setRecovery] = useState(false);
  const flash = (m, bad) => { setToast({ m, bad }); setTimeout(() => setToast(null), 3500); };
  const check = () => db.session().then(setUser).catch(() => setUser(null));
  useEffect(() => { check(); const sub = db.onRecovery(() => setRecovery(true)); return () => sub?.data?.subscription?.unsubscribe?.(); }, []);
  if (user === undefined) return <div className="loading">…</div>;
  const tabs = [['products', a.products], ['banners', a.banners], ['orders', a.orders], ['settings', a.settings]];
  return (
    <div className="admin">
      <header className="a-head">
        <b>CR2<i>.GAME</i> <span>{a.title}</span></b>
        <div className="a-head-r">
          <div className="lang">{['en', 'fr'].map((l) => <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}</div>
          <Link to="/" className="link">{a.viewSite}</Link>
          {user && <button className="a-icon" title={a.signout} aria-label={a.signout} onClick={async () => { await db.signOut(); setUser(null); }}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></svg></button>}
        </div>
      </header>
      {recovery ? <NewPassword a={a} onDone={() => { setRecovery(false); check(); }} /> : !user ? <Login a={a} onDone={check} /> : (
        <>
          <nav className="a-tabs">{tabs.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</nav>
          <main className="a-main-wrap">
            {tab === 'products' && <Products a={a} flash={flash} />}
            {tab === 'banners' && <Banners a={a} flash={flash} />}
            {tab === 'orders' && <Orders a={a} flash={flash} />}
            {tab === 'settings' && <Settings a={a} flash={flash} />}
            {tab === 'settings' && <ChangePassword a={a} flash={flash} />}
          </main>
        </>
      )}
      {toast && <div className={`a-toast ${toast.bad ? 'bad' : ''}`}>{toast.m}</div>}
    </div>
  );
}
