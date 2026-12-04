import { Link } from 'react-router-dom';
import CtaPanel from '../components/CtaPanel';
import { IconArrow, IconBehance } from '../components/Icons';
import SectionHeading from '../components/SectionHeading';
import WorkCard from '../components/WorkCard';
import { CONTACTO } from '../data/contacto';
import { TRABAJOS } from '../data/trabajos';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Trabajos() {
  usePageTitle('Trabajos');

  return (
    <>
      <header className="page-hero container">
        <SectionHeading
          as="h1"
          kicker="Trabajos"
          titulo={
            <>
              Mi <span className="chrome">portfolio</span>
            </>
          }
          texto="Una selección de proyectos de identidad visual, diseño editorial y UI. Tocá cualquiera para ver el caso completo en Behance."
        />
      </header>

      <section className="section section--tight container" aria-label="Proyectos">
        <div className="works">
          {TRABAJOS.map((t, i) => (
            <WorkCard key={t.id} trabajo={t} delay={(i % 3) * 80} />
          ))}
        </div>
      </section>

      <CtaPanel
        etiqueta="Behance"
        titulo={
          <>
            Hay más en mi <span className="chrome">perfil</span>
          </>
        }
        texto="Entrá a Behance para ver todos los proyectos, con el proceso y los detalles de cada uno."
      >
        <a className="btn btn--primary btn--lg" href={CONTACTO.behance} target="_blank" rel="noopener noreferrer">
          <IconBehance /> Ver perfil en Behance
        </a>
        <Link to="/presupuesto" className="btn btn--ghost btn--lg">
          Quiero algo así <IconArrow />
        </Link>
      </CtaPanel>
    </>
  );
}
