import { Link } from 'react-router-dom';
import logo from '../assets/logo-header.webp';
import { CONTACTO, mailLink, waLink } from '../data/contacto';
import { IconBehance, IconMail, IconPin, IconWhatsApp } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={logo} width="192" height="70" alt="Gonza Singh · Graphic & UI Designer" />
          <p>Diseño gráfico, UX/UI, diseño web, branding y community management para marcas que quieren destacar.</p>
        </div>

        <nav aria-label="Secciones del sitio" className="footer__col">
          <h2 className="footer__title">Sitio</h2>
          <Link to="/">Inicio</Link>
          <Link to="/servicios">Servicios</Link>
          <Link to="/trabajos">Trabajos</Link>
          <Link to="/presupuesto">Pedir presupuesto</Link>
        </nav>

        <div className="footer__col">
          <h2 className="footer__title">Contacto</h2>
          <a href={waLink('Hola Gonza! Te escribo desde tu sitio web.')} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp width="18" height="18" /> {CONTACTO.whatsappVisible}
          </a>
          <a href={mailLink()}>
            <IconMail width="18" height="18" /> {CONTACTO.email}
          </a>
          <a href={CONTACTO.behance} target="_blank" rel="noopener noreferrer">
            <IconBehance width="18" height="18" /> behance.net/gonzasinghsingh
          </a>
          <span className="footer__loc">
            <IconPin width="18" height="18" /> {CONTACTO.ubicacion}
          </span>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Gonza Singh. Todos los derechos reservados.</p>
        <Link to="/admin" className="footer__admin">
          Acceso administrador
        </Link>
      </div>
    </footer>
  );
}
