import { Link } from 'react-router-dom';
import CtaPanel from '../components/CtaPanel';
import { IconArrow, IconBehance } from '../components/Icons';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import WorkCard from '../components/WorkCard';
import { CONTACTO } from '../data/contacto';
import { DESTACADOS } from '../data/trabajos';
import { usePageTitle } from '../hooks/usePageTitle';
import { useTrabajosBehance } from '../hooks/useTrabajosBehance';

export default function Trabajos() {
  usePageTitle('Trabajos');
  const destacados = new Set(DESTACADOS.map((p) => p.id));
  const behance = useTrabajosBehance().filter((t) => !destacados.has(t.id));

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
          texto="Webs y tiendas online publicadas, y una selección de identidad visual, diseño editorial y UI de mi perfil de Behance."
        />
      </header>

      <section className="section section--tight container" aria-labelledby="webs-titulo">
        <SectionHeading
          id="webs-titulo"
          kicker="Destacados"
          titulo={
            <>
              Webs y <span className="chrome">sistemas</span>
            </>
          }
          texto="Sitios y tiendas reales, funcionando. Tocá cualquiera para recorrerlo."
        />
        <div className="projects projects--feature">
          {DESTACADOS.map((p, i) => (
            <ProjectCard key={p.id} proyecto={p} destacado={i === 0} delay={i === 0 ? 0 : ((i - 1) % 3) * 80} />
          ))}
        </div>
      </section>

      <section className="section container" aria-labelledby="behance-titulo">
        <div className="section-head-row">
          <SectionHeading
            id="behance-titulo"
            kicker="Behance"
            titulo={
              <>
                Identidad, editorial <span className="chrome">y UI</span>
              </>
            }
            texto="Tocá cualquiera para ver el caso completo en Behance."
          />
          <a className="link-lime" href={CONTACTO.behance} target="_blank" rel="noopener noreferrer">
            Perfil <IconArrow width="16" height="16" />
          </a>
        </div>
        <div className="works">
          {behance.map((t, i) => (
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
