import { useId } from 'react';
import Reveal from './Reveal';

// Panel de vidrio grande para el llamado a la acción del final de cada página.
// `imagen` (opcional) es { src, width, height } y se muestra a la derecha en pantallas anchas.
export default function CtaPanel({ id, etiqueta, titulo, texto, imagen, children }) {
  const tituloId = useId();

  return (
    <section id={id} className="container cta-wrap" aria-labelledby={tituloId}>
      <Reveal className={`cta glass${imagen ? ' cta--img' : ''}`}>
        <span className="cta__glow" aria-hidden="true" />
        <div>
          <p className="tag">{etiqueta}</p>
          <h2 id={tituloId} className="cta__title">
            {titulo}
          </h2>
          <p className="cta__text">{texto}</p>
          <div className="cta__actions">{children}</div>
        </div>
        {imagen && <img className="cta__img" {...imagen} alt="" loading="lazy" />}
      </Reveal>
    </section>
  );
}
