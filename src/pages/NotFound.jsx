import { Link } from 'react-router-dom';
import { IconArrow } from '../components/Icons';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Página no encontrada', { noindex: true });

  return (
    <section className="notfound container">
      <p className="notfound__code chrome" aria-hidden="true">
        404
      </p>
      <h1>No encontré esa página</h1>
      <p>El enlace puede estar roto o la página ya no existe. Volvé al inicio o pedime un presupuesto.</p>
      <div className="hero__cta">
        <Link to="/" className="btn btn--primary btn--lg">
          Ir al inicio <IconArrow />
        </Link>
        <Link to="/presupuesto" className="btn btn--ghost btn--lg">
          Pedir presupuesto
        </Link>
      </div>
    </section>
  );
}
