import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { IconArrow, IconClose, IconMenu } from './Icons';

const ENLACES = [
  { to: '/servicios', etiqueta: 'Servicios' },
  { to: '/trabajos', etiqueta: 'Trabajos' },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { key } = useLocation();

  // Cierra el menú móvil al navegar
  useEffect(() => {
    setAbierto(false);
  }, [key]);

  useEffect(() => {
    // Con histéresis: aparece la píldora pasando los 60 px y se funde con el fondo debajo de los 16 px,
    // así no parpadea cuando se frena el scroll justo en el umbral.
    const onScroll = () => setScrolled((ya) => (ya ? window.scrollY > 16 : window.scrollY > 60));
    const onKey = (e) => e.key === 'Escape' && setAbierto(false);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${abierto ? ' nav--open' : ''}`}>
      <div className="nav__bar">
        <Link to="/" className="nav__brand" aria-label="Gonza Singh, ir al inicio">
          <img src={logo} width="2731" height="832" alt="Gonza Singh" />
        </Link>

        <nav id="menu-principal" className="nav__links" aria-label="Principal">
          {ENLACES.map((e) => (
            <NavLink key={e.to} to={e.to} className="nav__link">
              {e.etiqueta}
            </NavLink>
          ))}
          {/* ancla al bloque de contacto del inicio: no se marca como página activa */}
          <Link to="/#contacto" className="nav__link">
            Contacto
          </Link>
        </nav>

        <div className="nav__actions">
          <Link to="/presupuesto" className="btn btn--primary btn--sm nav__cta">
            Presupuesto <IconArrow />
          </Link>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={abierto}
            aria-controls="menu-principal"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setAbierto((v) => !v)}
          >
            {abierto ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
