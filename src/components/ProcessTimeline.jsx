import { useEffect, useRef } from 'react';
import { PROCESO } from '../data/servicios';
import SectionHeading from './SectionHeading';

// "Cómo trabajo": título a la izquierda y línea de tiempo que se va completando con el scroll.
export default function ProcessTimeline({ kicker, titulo, texto }) {
  const listaRef = useRef(null);

  useEffect(() => {
    const items = [...listaRef.current.children];
    let frame = 0;

    const actualizar = () => {
      frame = 0;
      const guia = window.innerHeight * 0.65; // altura de pantalla hasta donde llega la línea
      items.forEach((item) => {
        const { top, height } = item.getBoundingClientRect();
        const avance = guia - (top + 14); // 14 = centro del punto
        item.style.setProperty('--fill', Math.min(Math.max(avance / height, 0), 1));
        item.classList.toggle('is-active', avance >= 0);
      });
    };
    const pedir = () => {
      if (!frame) frame = requestAnimationFrame(actualizar);
    };

    actualizar();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
    };
  }, []);

  return (
    <section className="section container process" aria-labelledby="proceso-titulo">
      <div className="process__intro">
        <SectionHeading id="proceso-titulo" kicker={kicker} titulo={titulo} texto={texto} />
      </div>
      <ol ref={listaRef} className="timeline">
        {PROCESO.map((p, i) => (
          <li key={p.titulo} className="timeline__item">
            <span className="timeline__dot" aria-hidden="true" />
            <p className="timeline__label">Paso {String(i + 1).padStart(2, '0')}</p>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
