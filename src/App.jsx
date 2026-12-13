import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Footer, FloatingWA, Header } from './ui.jsx';
import { useApp } from './store.jsx';
import Admin from './admin.jsx';
import { About, Contact, Faq, Home, Policy, Product, Promotions, Shop } from './pages.jsx';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const { ready } = useApp();
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) return <Admin />;
  return (
    <>
      <ScrollTop />
      <Header />
      <main>
        {!ready ? <div className="loading">…</div> : <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/gift-cards" element={<Shop category="gift" />} />
          <Route path="/gaming" element={<Shop category="gaming" />} />
          <Route path="/subscriptions" element={<Shop category="subs" />} />
          <Route path="/top-ups" element={<Shop category="topup" />} />
          <Route path="/promotions" element={<Promotions />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/privacy" element={<Policy kind="privacy" />} />
          <Route path="/terms" element={<Policy kind="terms" />} />
          <Route path="/refund" element={<Policy kind="refund" />} />
          <Route path="*" element={<Home />} />
        </Routes>}
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}
