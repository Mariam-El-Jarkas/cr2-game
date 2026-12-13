import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { useApp } from './store.jsx';
import { CATEGORY_ROUTE } from './data.js';
import { FAQ, POLICY } from './i18n.js';
import { BannerStrip, CardArt, Icon, ProductCard, Section, Status, minPrice } from './ui.jsx';

const catKeys = ['gift', 'gaming', 'topup', 'games'];

function HeroCards() {
  const { products } = useApp();
  const pick = ['playstation-store', 'steam', 'apple-gift-card'].map((id) => products.find((p) => p.id === id)).filter(Boolean);
  return (
    <div className="hero-cards" aria-hidden="true">
      {pick.map((p, i) => <div key={p.id} className={`hc hc${i}`}><CardArt p={p} size="lg" /></div>)}
      <div className="hc-badge"><Icon.check /> Wave</div>
    </div>
  );
}

export function Home() {
  const app = useApp();
  const { t, products, settings } = app;
  const best = products.filter((p) => p.tags.includes('best'));
  const featured = products.filter((p) => p.tags.includes('featured'));
  const fresh = products.filter((p) => p.tags.includes('new'));
  const offers = products.filter((p) => p.discount > 0);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <span className="eyebrow">CR2.GAME · Côte d’Ivoire</span>
            <h1>{t('hero_h')}</h1>
            <p>{t('hero_s')}</p>
            <div className="hero-cta">
              <Link to="/shop" className="btn btn-dark btn-lg">{t('shop_now')} <Icon.arrow /></Link>
              <a className="btn btn-wa btn-lg" href={app.generalLink()} target="_blank" rel="noreferrer"><Icon.wa />{t('pill_wa')}</a>
            </div>
            <ul className="pills"><li>{t('pill_wave')}</li><li>{t('pill_wa')}</li><li>{t('pill_hours')}</li></ul>
          </div>
          <HeroCards />
        </div>
      </section>

      <BannerStrip />

      <Section title={t('cats')}>
        <div className="cat-grid">
          {catKeys.map((c) => (
            <Link key={c} to={CATEGORY_ROUTE[c]} className={`cat cat-${c}`}>
              <h3>{t(`cat_${c}`)}</h3><p>{t(`cat_${c}_d`)}</p><span><Icon.arrow /></span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title={t('featured')} to="/shop" tone="soft"><div className="grid">{featured.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div></Section>
      <Section title={t('best')} to="/shop?sort=pop"><div className="grid">{best.slice(0, 8).map((p) => <ProductCard key={p.id} p={p} />)}</div></Section>
      {fresh.length > 0 && <Section title={t('fresh')} to="/shop?sort=new" tone="soft"><div className="grid">{fresh.map((p) => <ProductCard key={p.id} p={p} />)}</div></Section>}
      {offers.length > 0 && <Section title={t('offers')} to="/promotions"><div className="grid">{offers.map((p) => <ProductCard key={p.id} p={p} />)}</div></Section>}

      <Section title={t('how')}>
        <ol className="steps">
          {[1, 2, 3, 4].map((n) => <li key={n}><span>{n}</span><h3>{t(`how${n}`)}</h3><p>{t(`how${n}d`)}</p></li>)}
        </ol>
      </Section>

      <section className="section soft">
        <div className="wrap two">
          <div className="panel">
            <h2>{t('support')}</h2>
            <p>{t('support_d')}</p>
            <div className="row">
              <a className="btn btn-wa" href={app.supportLink()} target="_blank" rel="noreferrer"><Icon.wa />{t('contact_support')}</a>
              <a className="btn btn-ghost" href={app.askLink()} target="_blank" rel="noreferrer">{t('ask')}</a>
            </div>
          </div>
          <div className="panel">
            <h2>{t('hours')}</h2>
            <p className="big-hours">{t('hours_d')}<br /><b>13:00 – 21:00</b></p>
            <p className="muted">{t('tz')}</p>
            <Status />
            {!app.isOpen && <p className="muted small">{t('closedNote')}</p>}
          </div>
        </div>
      </section>

      <Location />
    </>
  );
}

function Location() {
  const app = useApp();
  const { t, settings } = app;
  return (
    <section className="section">
      <div className="wrap two">
        <div>
          <h2>{t('where')}</h2>
          <p className="lead">{t('where_d')}</p>
          <a className="btn btn-wa" href={app.generalLink()} target="_blank" rel="noreferrer"><Icon.wa />{t('contact_wa')}</a>
        </div>
        <dl className="facts">
          <div><dt>WhatsApp</dt><dd>{settings.whatsappDisplay}</dd></div>
          <div><dt>{t('country')}</dt><dd>{t('ci')}</dd></div>
          <div><dt>{t('hours')}</dt><dd>13:00 – 21:00 (GMT)</dd></div>
          <div><dt>{t('payment')}</dt><dd>{t('wave_only')}</dd></div>
        </dl>
      </div>
    </section>
  );
}

export function Shop({ category, promo }) {
  const app = useApp();
  const { t, products, priceOf } = app;
  const [sp, setSp] = useSearchParams();
  const [showF, setShowF] = useState(false);
  const q = (sp.get('q') || '').toLowerCase();
  const cat = category || sp.get('cat') || '';
  const brand = sp.get('brand') || '';
  const region = sp.get('region') || '';
  const sort = sp.get('sort') || 'pop';
  const max = Number(sp.get('max') || 0);
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n, { replace: true }); };

  const base = useMemo(() => products.filter((p) => (category ? p.category === category : true) && (promo ? p.discount > 0 : true)), [products, category, promo]);
  const brands = [...new Set(base.map((p) => p.brand))].sort();
  const regions = [...new Set(base.flatMap((p) => p.regions))];
  const maxAll = Math.max(...base.map((p) => minPrice(app, p)), 0);
  const list = useMemo(() => {
    let r = base.filter((p) => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!region || p.regions.includes(region)) && (!q || `${p.name} ${p.brand}`.toLowerCase().includes(q)) && (!max || minPrice(app, p) <= max));
    const rank = (p) => (p.tags.includes('best') ? 2 : p.tags.includes('featured') ? 1 : 0);
    if (sort === 'low') r = [...r].sort((a, b) => minPrice(app, a) - minPrice(app, b));
    else if (sort === 'high') r = [...r].sort((a, b) => minPrice(app, b) - minPrice(app, a));
    else if (sort === 'new') r = [...r].sort((a, b) => Number(b.tags.includes('new')) - Number(a.tags.includes('new')));
    else r = [...r].sort((a, b) => rank(b) - rank(a));
    return r;
  }, [base, cat, brand, region, q, max, sort, app]);
  const title = promo ? t('promo_h') : category ? t(`cat_${category}`) : t('all_products');
  const active = [q, !category && cat, brand, region, max].filter(Boolean).length;

  const Filters = (
    <div className="filters">
      {!category && !promo && (
        <label>{t('category')}<select value={cat} onChange={(e) => set('cat', e.target.value)}><option value="">{t('all')}</option>{catKeys.map((c) => <option key={c} value={c}>{t(`cat_${c}`)}</option>)}</select></label>
      )}
      <label>{t('brand')}<select value={brand} onChange={(e) => set('brand', e.target.value)}><option value="">{t('all')}</option>{brands.map((b) => <option key={b}>{b}</option>)}</select></label>
      <label>{t('region')}<select value={region} onChange={(e) => set('region', e.target.value)}><option value="">{t('all')}</option>{regions.map((r) => <option key={r}>{r}</option>)}</select></label>
      <label>{t('max_price')}: {max ? app.fcfa(max) : t('all')}
        <input type="range" min="0" max={Math.ceil(maxAll / 1000) * 1000 || 1000} step="500" value={max || Math.ceil(maxAll / 1000) * 1000} onChange={(e) => set('max', Number(e.target.value) >= Math.ceil(maxAll / 1000) * 1000 ? '' : e.target.value)} /></label>
      {(active > 0) && <button className="link" onClick={() => setSp({}, { replace: true })}>{t('clear')}</button>}
    </div>
  );
  return (
    <div className="page">
      <div className="wrap">
        {promo && <BannerStrip />}
        <h1 className="page-h">{title}</h1>
        <div className="toolbar">
          <span className="muted">{list.length} {t('results')}</span>
          <button className="btn btn-ghost btn-sm filt-btn" onClick={() => setShowF((s) => !s)}>{t('show_filters')}{active ? ` (${active})` : ''}</button>
          <label className="sort">{t('sort')}
            <select value={sort} onChange={(e) => set('sort', e.target.value)}>
              <option value="pop">{t('s_pop')}</option><option value="new">{t('s_new')}</option><option value="low">{t('s_low')}</option><option value="high">{t('s_high')}</option>
            </select></label>
        </div>
        <div className="shop">
          <aside className={`side ${showF ? 'show' : ''}`}>{Filters}</aside>
          <div>
            {list.length ? <div className="grid g3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
              : <p className="empty">{promo ? t('promo_none') : t('none')}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Product() {
  const app = useApp();
  const { t, products, fcfa, pn, priceOf, baseOf, valueLabel, lang } = app;
  const { slug } = useParams();
  const p = products.find((x) => x.slug === slug);
  const [value, setValue] = useState(null);
  const [region, setRegion] = useState(null);
  if (!p) return <div className="page"><div className="wrap"><p className="empty">{t('not_found')}</p><Link className="btn btn-dark" to="/shop">{t('back')}</Link></div></div>;
  const v = value ?? p.values[Math.min(1, p.values.length - 1)];
  const r = region ?? p.regions[0];
  const price = priceOf(p, v);
  const base = baseOf(p, v);
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  const restricted = p.category !== 'topup';
  return (
    <div className="page">
      <div className="wrap">
        <nav className="crumbs"><Link to="/">{t('nav_home')}</Link> / <Link to={CATEGORY_ROUTE[p.category]}>{t(`cat_${p.category}`)}</Link> / <span>{p.name}</span></nav>
        <div className="pdp">
          <div className="pdp-art"><CardArt p={p} size="xl" /></div>
          <div className="pdp-info">
            <div className="labels inline">
              {p.tags.includes('best') && <span className="lab lab-best">{t('l_best')}</span>}
              {p.tags.includes('new') && <span className="lab lab-new">{t('l_new')}</span>}
              {p.discount > 0 && <span className="lab lab-off">-{p.discount}%</span>}
            </div>
            <h1>{p.name}</h1>
            <p className="lead">{p[lang]}</p>
            <div className="avail"><span className={p.available ? 'dot ok' : 'dot no'} />{p.available ? t('available') : t('unavailable')}</div>

            <h4 className="opt-h">{t('value')}</h4>
            <div className="opts">{p.values.map((x) => (
              <button key={x} className={x === v ? 'on' : ''} onClick={() => setValue(x)}>{valueLabel(p, x)}</button>))}
            </div>
            <h4 className="opt-h">{t('select_region')}</h4>
            <div className="opts">{p.regions.map((x) => (
              <button key={x} className={x === r ? 'on' : ''} onClick={() => setRegion(x)}>{x}</button>))}
            </div>

            <div className="price-box">
              <div>
                <div className="price">{fcfa(price)}</div>
                <div className="price-sub">
                  {p.unit === 'EUR' && <>{valueLabel(p, v)} · </>}
                  {p.discount > 0 && <><s>{fcfa(base)}</s> · </>}
                  {p.unit === 'EUR' && `€1 = ${pn(app.settings.rate)} FCFA`}
                </div>
              </div>
            </div>

            <div className="cta-stack">
              <a className={`btn btn-wa btn-lg ${p.available ? '' : 'disabled'}`} href={p.available ? app.orderLink(p, v, r) : undefined} target="_blank" rel="noreferrer"><Icon.wa />{t('order_wa')}</a>
              <div className="row">
                <a className="btn btn-ghost" href={app.askLink(p)} target="_blank" rel="noreferrer">{t('ask')}</a>
                <a className="btn btn-ghost" href={app.supportLink()} target="_blank" rel="noreferrer">{t('contact_support')}</a>
              </div>
            </div>

            {restricted && <div className="notice warn"><Icon.warn /><div><b>{t('region_warn_t')}: {r}</b><p>{t('region_warn')}</p></div></div>}
            <div className="notice"><Icon.check /><div><p>{t('pay_note')}</p></div></div>
          </div>
        </div>
      </div>
      <div className="m-bar">
        <div><b>{fcfa(price)}</b><small>{valueLabel(p, v)} · {r}</small></div>
        <a className={`btn btn-wa ${p.available ? '' : 'disabled'}`} href={p.available ? app.orderLink(p, v, r) : undefined} target="_blank" rel="noreferrer"><Icon.wa />{t('order_wa').split(' ')[0]}</a>
      </div>
      {related.length > 0 && <Section title={t('related')}><div className="grid">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div></Section>}
    </div>
  );
}

export function Promotions() { return <Shop promo />; }

export function About() {
  const { t } = useApp();
  return <div className="page"><div className="wrap narrow"><h1 className="page-h">{t('about_h')}</h1><p className="lead">{t('about_p1')}</p><p>{t('about_p2')}</p><p>{t('about_p3')}</p></div></div>;
}

export function Contact() {
  const app = useApp();
  const { t } = app;
  return (
    <div className="page">
      <div className="wrap narrow">
        <h1 className="page-h">{t('contact_h')}</h1>
        <p className="lead">{t('contact_d')}</p>
        <div className="row"><a className="btn btn-wa btn-lg" href={app.generalLink()} target="_blank" rel="noreferrer"><Icon.wa />{t('contact_wa')}</a></div>
        <dl className="facts" style={{ marginTop: 32 }}>
          <div><dt>{t('wa_label')}</dt><dd>{app.settings.whatsappDisplay}</dd></div>
          <div><dt>{t('country')}</dt><dd>{t('ci')}</dd></div>
          <div><dt>{t('hours')}</dt><dd>{t('hours_d')}, 13:00 – 21:00 (GMT)</dd></div>
          <div><dt>{t('payment')}</dt><dd>{t('wave_only')}</dd></div>
        </dl>
        <p style={{ marginTop: 24 }}><Status /></p>
        {!app.isOpen && <p className="muted">{t('closedNote')}</p>}
      </div>
    </div>
  );
}

export function Faq() {
  const { t, lang } = useApp();
  return (
    <div className="page"><div className="wrap narrow">
      <h1 className="page-h">{t('faq_h')}</h1>
      {FAQ[lang].map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}
    </div></div>
  );
}

export function Policy({ kind }) {
  const { t, lang } = useApp();
  return (
    <div className="page"><div className="wrap narrow">
      <h1 className="page-h">{t(`${kind}_h`)}</h1>
      {POLICY[lang][kind].map(([h, b]) => <section key={h} className="pol"><h3>{h}</h3><p>{b}</p></section>)}
    </div></div>
  );
}
