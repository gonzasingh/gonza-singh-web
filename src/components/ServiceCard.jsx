import { Link } from 'react-router-dom';
import { IconArrow } from './Icons';
import Reveal from './Reveal';

// Toda la tarjeta es clickeable. `detallado` muestra la lista de puntos
// y lleva al formulario con el servicio ya elegido.
export default function ServiceCard({ servicio, numero, detallado = false, delay = 0 }) {
  const destino = detallado ? `/presupuesto?servicio=${servicio.slug}` : '/servicios';

  return (
    <Reveal as="article" delay={delay} className={`service glass${detallado ? ' service--detail' : ''}`}>
      <span className="service__glow" aria-hidden="true" />
      <div className="service__top" aria-hidden="true">
        <span>/{String(numero).padStart(2, '0')}</span>
        <IconArrow width="20" height="20" />
      </div>
      <div className="service__body">
        <h3>
          <Link className="service__link" to={destino}>
            {servicio.corto}
          </Link>
        </h3>
        <p>{servicio.resumen}</p>
        {detallado && (
          <>
            <ul className="service__list">
              {servicio.puntos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <span className="service__more" aria-hidden="true">
              Pedir presupuesto
            </span>
          </>
        )}
      </div>
    </Reveal>
  );
}
