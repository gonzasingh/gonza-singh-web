import { IconArrow } from './Icons';
import Reveal from './Reveal';

// Tarjeta de una web publicada: captura de escritorio en un marco de navegador y, encima, la versión celular.
export default function ProjectCard({ proyecto, destacado = false, delay = 0, nivel = 3 }) {
  const { titulo, categoria, url, descripcion, capturas } = proyecto;
  const dominio = new URL(url).host;
  const Titulo = `h${nivel}`;

  return (
    <Reveal as="article" delay={delay} className={`project glass${destacado ? ' project--wide' : ''}`}>
      <div className="project__media">
        <div className="project__browser" aria-hidden="true">
          <span className="project__dots" />
          <span className="project__url">{dominio}</span>
        </div>
        <div className="project__screen">
          {capturas ? (
            <img
              src={capturas.escritorio}
              width="1280"
              height="800"
              alt={`Página de inicio de ${titulo} en computadora`}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="work__fallback" aria-hidden="true">
              <span>{titulo}</span>
            </div>
          )}
        </div>
        {capturas?.celular && (
          <img
            className="project__phone"
            src={capturas.celular}
            width="390"
            height="844"
            alt={`${titulo} en celular`}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="project__info">
        <p className="project__cat">{categoria}</p>
        <Titulo className="project__title">
          <a className="project__link" href={url} target="_blank" rel="noopener noreferrer">
            {titulo}
            <span className="sr-only"> (abre el sitio en una pestaña nueva)</span>
          </a>
        </Titulo>
        {descripcion && <p className="project__text">{descripcion}</p>}
        <span className="project__go" aria-hidden="true">
          {dominio} <IconArrow width="14" height="14" />
        </span>
      </div>
    </Reveal>
  );
}
