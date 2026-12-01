import Reveal from './Reveal';

export default function SectionHeading({ kicker, titulo, texto, centrado = false, as: Tag = 'h2', id, children }) {
  return (
    <Reveal className={`section-heading${centrado ? ' section-heading--center' : ''}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <Tag id={id} className="section-title">{titulo}</Tag>
      {texto && <p className="section-text">{texto}</p>}
      {children}
    </Reveal>
  );
}
