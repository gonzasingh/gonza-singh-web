import { useState } from 'react';
import { IconArrow } from './Icons';
import Reveal from './Reveal';

// Tarjeta de un proyecto destacado. Una web publicada muestra su captura en un marco de navegador
// con la versión celular encima; un caso de Behance muestra su portada.
export default function ProjectCard({ proyecto, destacado = false, delay = 0, nivel = 3 }) {
  const { titulo, categoria, url, descripcion, capturas, portada } = proyecto;
  const dominio = new URL(url).host.replace(/^www\./, '');
  const Titulo = `h${nivel}`;
  const [falla, setFalla] = useState(false);

  return (
    <Reveal as="article" delay={delay} className={`project glass${destacado ? ' project--wide' : ''}`}>
      {portada ? (
        <div className="project__media project__media--cover">
          {falla ? (
            <div className="work__fallback" aria-hidden="true">
              <span>{titulo}</span>
            </div>
          ) : (
            <img
              src={portada}
              width="808"
              height="632"
              alt={`Portada del proyecto ${titulo}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFalla(true)}
            />
          )}
        </div>
      ) : (
        <div className="project__media">
          <div className="project__browser" aria-hidden="true">
            <span className="project__dots" />
            <span className="project__url">{dominio}</span>
          </div>
          <div className="project__screen">
            <img
              src={capturas.escritorio}
              width="960"
              height="600"
              alt={`Página de inicio de ${titulo} en computadora`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <img
            className="project__phone"
            src={capturas.celular}
            width="240"
            height="519"
            alt={`${titulo} en celular`}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
      <div className="project__info">
        <p className="project__cat">{categoria}</p>
        <Titulo className="project__title">
          <a className="project__link" href={url} target="_blank" rel="noopener noreferrer">
            {titulo}
            <span className="sr-only">
              {portada ? ' (abre el caso en Behance en una pestaña nueva)' : ' (abre el sitio en una pestaña nueva)'}
            </span>
          </a>
        </Titulo>
        {descripcion && <p className="project__text">{descripcion}</p>}
        <span className="project__go" aria-hidden="true">
          {portada ? 'Ver caso en Behance' : dominio} <IconArrow width="14" height="14" />
        </span>
      </div>
    </Reveal>
  );
}
