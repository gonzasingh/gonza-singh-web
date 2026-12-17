import { Link, Navigate, useParams } from 'react-router-dom';
import CtaPanel from '../components/CtaPanel';
import { IconArrow, IconWhatsApp } from '../components/Icons';
import ProcessTimeline from '../components/ProcessTimeline';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import WorkCard from '../components/WorkCard';
import { waLink } from '../data/contacto';
import { SERVICIOS, buscarServicio } from '../data/servicios';
import { PROYECTOS_WEB, TRABAJOS } from '../data/trabajos';
import { usePageTitle } from '../hooks/usePageTitle';
import NotFound from './NotFound';

export default function Servicio() {
  const { slug } = useParams();
  const servicio = buscarServicio(slug);

  if (!servicio) return <NotFound />;
  if (servicio.slug !== slug) return <Navigate to={`/servicios/${servicio.slug}`} replace />;
  return <Detalle key={servicio.slug} servicio={servicio} />;
}

function Detalle({ servicio }) {
  usePageTitle(servicio.titulo);

  const webs = PROYECTOS_WEB.filter((p) => servicio.trabajos.includes(p.id));
  const behance = TRABAJOS.filter((t) => servicio.trabajos.includes(t.id));
  const otros = SERVICIOS.filter((s) => s.slug !== servicio.slug);
  const consulta = waLink(`Hola Gonza! Quiero consultarte por ${servicio.titulo.toLowerCase()}.`);
  const [inicio, resaltado] = servicio.encabezado;

  return (
    <>
      <header className="page-hero container servicio-hero">
        <Reveal className="section-heading">
          <nav aria-label="Estás en">
            <ol className="crumbs">
              <li>
                <Link to="/servicios">Servicios</Link>
              </li>
              <li aria-current="page">{servicio.corto}</li>
            </ol>
          </nav>
          <h1 className="section-title">
            {inicio} <span className="chrome">{resaltado}</span>
          </h1>
          <p className="section-text">{servicio.detalle}</p>
          <div className="cta__actions">
            <Link to={`/presupuesto?servicio=${servicio.slug}`} className="btn btn--primary btn--lg">
              Pedir presupuesto <IconArrow />
            </Link>
            <a className="btn btn--ghost btn--lg" href={consulta} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp /> Consultar por WhatsApp
            </a>
          </div>
        </Reveal>
      </header>

      <section className="section container incluye" aria-labelledby="incluye-titulo">
        <SectionHeading
          id="incluye-titulo"
          kicker="Qué incluye"
          titulo={
            <>
              Lo que <span className="chrome">recibís</span>
            </>
          }
          texto="Cada proyecto se presupuesta a medida: esto es lo que suele entrar y lo ajustamos a lo que necesites."
        />
        <Reveal as="ul" className="incluye__lista glass">
          {servicio.puntos.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </Reveal>
      </section>

      {(webs.length > 0 || behance.length > 0) && (
        <section className="section container" aria-labelledby="relacionados-titulo">
          <div className="section-head-row">
            <SectionHeading
              id="relacionados-titulo"
              kicker="Trabajos"
              titulo={
                <>
                  Hecho <span className="chrome">así</span>
                </>
              }
            />
            <Link className="link-lime" to="/trabajos">
              Ver todos <IconArrow width="16" height="16" />
            </Link>
          </div>
          {webs.length > 0 && (
            <div className="projects">
              {webs.map((p, i) => (
                <ProjectCard key={p.id} proyecto={p} delay={(i % 3) * 80} />
              ))}
            </div>
          )}
          {behance.length > 0 && (
            <div className="works">
              {behance.map((t, i) => (
                <WorkCard key={t.id} trabajo={t} delay={(i % 3) * 80} />
              ))}
            </div>
          )}
        </section>
      )}

      <ProcessTimeline
        kicker="Cómo trabajo"
        titulo={
          <>
            Paso a <span className="chrome">paso</span>
          </>
        }
        texto="Del primer mensaje a la entrega final: sabés qué viene en cada etapa y con quién hablás siempre."
      />

      <section className="section container" aria-labelledby="otros-titulo">
        <SectionHeading
          id="otros-titulo"
          kicker="Servicios"
          titulo={
            <>
              También <span className="chrome">hago</span>
            </>
          }
        />
        <div className="bento bento--fila">
          {otros.map((s, i) => (
            <ServiceCard
              key={s.slug}
              servicio={s}
              numero={SERVICIOS.indexOf(s) + 1}
              delay={i * 80}
            />
          ))}
        </div>
      </section>

      <CtaPanel
        etiqueta="Hablemos"
        titulo={
          <>
            Contame tu <span className="chrome">idea</span>
          </>
        }
        texto="Te respondo con una propuesta clara, con alcance, plazos y valores."
      >
        <Link to={`/presupuesto?servicio=${servicio.slug}`} className="btn btn--primary btn--lg">
          Pedir presupuesto <IconArrow />
        </Link>
        <a className="btn btn--ghost btn--lg" href={consulta} target="_blank" rel="noopener noreferrer">
          <IconWhatsApp /> WhatsApp
        </a>
      </CtaPanel>
    </>
  );
}
