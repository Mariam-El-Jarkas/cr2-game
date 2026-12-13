import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from './store.jsx';
import { CATEGORY_ROUTE } from './data.js';

export const Icon = {
  wa: (p) => (<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...p}><path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.04-1.58A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 14.96l-.3-.19-2.99.94.97-2.91-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.1 4.1c-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.24s.96 2.6 1.1 2.78c.13.18 1.87 2.99 4.6 4.07 2.28.9 2.74.72 3.23.67.5-.04 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.31-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.14-.18.27-.7.88-.85 1.06-.16.18-.31.2-.58.07-.27-.14-1.14-.42-2.17-1.34-.8-.72-1.34-1.6-1.5-1.87-.16-.27-.02-.41.12-.55.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.6-1.5-.84-2.04-.2-.48-.4-.41-.6-.42h-.5Z"/></svg>),
  search: (p) => (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>),
  menu: (p) => (<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M4 7h16M4 12h16M4 17h16"/></svg>),
  close: (p) => (<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6 6 18"/></svg>),
  arrow: (p) => (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>),
  warn: (p) => (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17.5v.01"/></svg>),
  check: (p) => (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m5 12 5 5 9-10"/></svg>),
};

export function Logo({ light }) {
  return (
    <Link to="/" className="logo" aria-label="CR2.GAME">
      <svg viewBox="0 0 64 64" width="34" height="34"><rect width="64" height="64" rx="16" fill="#0B0B0F"/><path d="M40 22a12 12 0 1 0 0 20" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round"/><circle cx="46" cy="42" r="4" fill="#2F5BFF"/></svg>
      <span>CR2<b>.GAME</b></span>
    </Link>
  );
}

export function LangSwitch() {
  const { lang, setLang } = useApp();
  return (
    <div className="lang" role="group" aria-label="Language">
      {['en', 'fr'].map((l) => (
        <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)} aria-pressed={lang === l}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

export function Status() {
  const { t, isOpen } = useApp();
  return <span className={`status ${isOpen ? 'open' : 'closed'}`}><i />{isOpen ? t('open') : t('closed')}</span>;
}

function SearchBar({ onDone }) {
  const { t } = useApp();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  return (
    <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); nav(`/shop${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`); onDone?.(); }}>
      <Icon.search />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} aria-label={t('search')} />
    </form>
  );
}

export function Header() {
  const { t, isOpen, settings } = useApp();
  const [open, setOpen] = useState(false);
  const items = [['/shop', 'nav_shop'], [CATEGORY_ROUTE.gift, 'nav_gift'], [CATEGORY_ROUTE.gaming, 'nav_gaming'], [CATEGORY_ROUTE.subs, 'nav_subs'], [CATEGORY_ROUTE.topup, 'nav_topup'], ['/promotions', 'nav_promo']];
  return (
    <header className="header">
      <div className="topbar">
        <div className="wrap topbar-in">
          <Status />
          <span className="tb-hours">{t('pill_hours')} · GMT</span>
          <span className="tb-spacer" />
          <LangSwitch />
        </div>
      </div>
      <div className="wrap head-in">
        <button className="burger" onClick={() => setOpen(true)} aria-label={t('menu')}><Icon.menu /></button>
        <Logo />
        <nav className="nav">
          {items.map(([to, k]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{t(k)}</NavLink>)}
        </nav>
        <div className="head-search"><SearchBar /></div>
        <a className="btn btn-wa btn-sm head-wa" href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer"><Icon.wa width="18" height="18" /><span>WhatsApp</span></a>
      </div>
      <div className="wrap m-search"><SearchBar /></div>
      {open && createPortal(
        <div className="drawer" onClick={() => setOpen(false)}>
          <aside onClick={(e) => e.stopPropagation()}>
            <div className="drawer-top"><Logo /><button onClick={() => setOpen(false)} aria-label="Close"><Icon.close /></button></div>
            <NavLink to="/" end onClick={() => setOpen(false)}>{t('nav_home')}</NavLink>
            {items.map(([to, k]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{t(k)}</NavLink>)}
            <hr />
            {[['/about', 'nav_about'], ['/contact', 'nav_contact'], ['/faq', 'nav_faq']].map(([to, k]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{t(k)}</NavLink>)}
          </aside>
        </div>,
        document.body
      )}
    </header>
  );
}

export function Footer() {
  const { t, settings } = useApp();
  const soc = Object.entries(settings.social).filter(([, v]) => v);
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <Logo />
          <p className="foot-about">{t('f_about')}</p>
          {soc.length > 0 && (<><h4>{t('f_follow')}</h4><div className="soc">{soc.map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</div></>)}
        </div>
        <div><h4>{t('f_shop')}</h4>
          <Link to="/shop">{t('nav_shop')}</Link><Link to="/gift-cards">{t('nav_gift')}</Link><Link to="/gaming">{t('nav_gaming')}</Link><Link to="/subscriptions">{t('nav_subs')}</Link><Link to="/top-ups">{t('nav_topup')}</Link><Link to="/promotions">{t('nav_promo')}</Link></div>
        <div><h4>{t('f_help')}</h4>
          <Link to="/about">{t('nav_about')}</Link><Link to="/contact">{t('nav_contact')}</Link><Link to="/faq">{t('nav_faq')}</Link></div>
        <div><h4>{t('f_legal')}</h4>
          <Link to="/privacy">{t('nav_privacy')}</Link><Link to="/terms">{t('nav_terms')}</Link><Link to="/refund">{t('nav_refund')}</Link></div>
      </div>
      <div className="wrap foot-bottom">
        <p>{t('trademark')}</p>
        <p>© {new Date().getFullYear()} CR2.GAME · {t('rights')}</p>
      </div>
    </footer>
  );
}

export function FloatingWA() {
  const { t, generalLink } = useApp();
  return (
    <a className="fab" href={generalLink()} target="_blank" rel="noreferrer" aria-label={t('float_wa')}>
      <Icon.wa width="26" height="26" /><span>{t('float_wa')}</span>
    </a>
  );
}

// Neutral generic card art: brand name as text on a gradient. No official logos.
export function CardArt({ p, size = 'md' }) {
  const { t } = useApp();
  const label = { gift: t('cat_gift'), gaming: t('cat_gaming'), topup: t('cat_topup'), subs: t('cat_subs') }[p.category];
  return (
    p.image ? (
      <div className={`art art-img art-${size}`}><img src={p.image} alt={p.name} loading="lazy" /></div>
    ) : (
    <div className={`art art-${size}`} style={{ '--a': p.c[0], '--b': p.c[1], color: p.ink }}>
      <span className="art-ring r1" /><span className="art-ring r2" />
      <span className="art-label">{label}</span>
      <span className="art-name">{p.name}</span>
      <span className="art-chip" />
    </div>)
  );
}

export function BannerStrip() {
  const { banners, lang } = useApp();
  const b = banners.filter((x) => x.active !== false);
  if (!b.length) return null;
  return (
    <div className="wrap banners">
      {b.map((x) => {
        const inner = (<><div><b>{x[`title_${lang}`] || x.title_en}</b>{(x[`sub_${lang}`] || x.sub_en) && <span>{x[`sub_${lang}`] || x.sub_en}</span>}</div>{x.link && <Icon.arrow />}</>);
        return x.link ? <Link key={x.id} className="banner" to={x.link}>{inner}</Link> : <div key={x.id} className="banner">{inner}</div>;
      })}
    </div>
  );
}

export function minPrice(app, p) { return Math.min(...p.values.map((v) => app.priceOf(p, v))); }

export function ProductCard({ p }) {
  const app = useApp();
  const { t, fcfa, pn } = app;
  const price = minPrice(app, p);
  return (
    <Link to={`/product/${p.slug}`} className={`card ${p.available ? '' : 'na'}`}>
      <div className="card-art">
        <CardArt p={p} />
        <div className="labels">
          {p.discount > 0 && <span className="lab lab-off">-{p.discount}%</span>}
          {p.tags.includes('best') && <span className="lab lab-best">{t('l_best')}</span>}
          {p.tags.includes('new') && <span className="lab lab-new">{t('l_new')}</span>}
        </div>
      </div>
      <div className="card-body">
        <h3>{p.name}</h3>
        <p className="card-sub">{p.regions.length > 2 ? `${p.regions.slice(0, 2).join(' · ')} +${p.regions.length - 2}` : p.regions.join(' · ')}</p>
        <div className="card-price">
          <span className="from">{t('from')}</span>
          <b>{fcfa(price)}</b>
          {p.unit === 'EUR' && <small>€{pn(Math.min(...p.values))}</small>}
        </div>
      </div>
    </Link>
  );
}

export function Section({ title, to, children, tone }) {
  const { t } = useApp();
  return (
    <section className={`section ${tone || ''}`}>
      <div className="wrap">
        <div className="sec-head"><h2>{title}</h2>{to && <Link to={to} className="more">{t('see_all')} <Icon.arrow /></Link>}</div>
        {children}
      </div>
    </section>
  );
}
