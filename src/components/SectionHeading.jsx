import Reveal from './Reveal';

export default function SectionHeading({ kicker, titulo, texto, as: Titulo = 'h2', id, children }) {
  return (
    <Reveal className="section-heading">
      {kicker && <p className="tag">{kicker}</p>}
      <Titulo id={id} className="section-title">
        {titulo}
      </Titulo>
      {texto && <p className="section-text">{texto}</p>}
      {children}
    </Reveal>
  );
}
