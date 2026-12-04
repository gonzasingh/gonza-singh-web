import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';
import WhatsAppFab from './WhatsAppFab';

// Al navegar vuelve arriba (o baja hasta el #ancla, aunque ya se esté en esa dirección).
function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);
  return null;
}

export default function Layout() {
  return (
    <>
      <a href="#contenido" className="skip">
        Saltar al contenido
      </a>
      {/* dos auroras y la grilla de fondo */}
      <div className="ambient" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Navbar />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
      <ScrollToTop />
    </>
  );
}
