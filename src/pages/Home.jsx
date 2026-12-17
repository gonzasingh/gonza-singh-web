import { Link } from 'react-router-dom';
import astronauta from '../assets/astronauta.webp';
import laptop from '../assets/mockup-laptop.webp';
import megafono from '../assets/megafono.webp';
import CtaPanel from '../components/CtaPanel';
import { IconArrow, IconWhatsApp } from '../components/Icons';
import ProcessTimeline from '../components/ProcessTimeline';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { CONTACTO, waLink } from '../data/contacto';
import { HERRAMIENTAS, SERVICIOS } from '../data/servicios';
import { PROYECTOS_WEB } from '../data/trabajos';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle();

  return (
    <>
      {/* HERO */}
      <section className="hero container" aria-labelledby="hero-titulo">
        <div className="hero__copy">
          <p className="tag">Disponible · Tucumán → mundo</p>
          <h1 id="hero-titulo">
            Diseñamos <br />
            <span className="chrome">el futuro</span> <br />
            de tu marca
          </h1>
          <p className="hero__lead">
            Identidades, redes, webs e interfaces que se ven bien y venden mejor. Diseño gráfico, UX/UI y Community
            Management en un solo lugar.
          </p>
          <div className="hero__cta">
            <Link to="/presupuesto" className="btn btn--primary btn--lg">
              Empezar un proyecto <IconArrow />
            </Link>
            <Link to="/trabajos" className="btn btn--ghost btn--lg">
              Ver trabajos
            </Link>
          </div>
        </div>

        <div className="hero__visual">
          <img
            className="hero__img"
            src={astronauta}
            width="736"
            height="989"
            alt="Astronauta en un sillón, ilustración de Gonza Singh"
            fetchPriority="high"
          />
          <p className="hero__badge glass">
            <strong>+7</strong> años diseñando
          </p>
        </div>
      </section>

      {/* HERRAMIENTAS */}
      <section className="marquee" aria-label="Herramientas con las que trabajo">
        <div className="marquee__track">
          {/* cuatro copias: la animación recorre la mitad y sigue sin cortes en pantallas anchas */}
          {[0, 1, 2, 3].map((copia) => (
            <ul key={copia} className="marquee__list" aria-hidden={copia > 0 ? 'true' : undefined}>
              {HERRAMIENTAS.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="section container" aria-labelledby="servicios-titulo">
        <SectionHeading
          id="servicios-titulo"
          kicker="Servicios"
          titulo={
            <>
              Un sistema <span className="chrome">completo</span>
            </>
          }
          texto="Desde la identidad hasta el día a día en redes. Podés contratar un servicio puntual o combinarlos."
        />
        <div className="bento">
          {SERVICIOS.map((s, i) => (
            <ServiceCard key={s.slug} servicio={s} numero={i + 1} delay={(i % 2) * 80} />
          ))}
        </div>
      </section>

      {/* TRABAJOS */}
      <section className="section container" aria-labelledby="trabajos-titulo">
        <div className="section-head-row">
          <SectionHeading id="trabajos-titulo" kicker="Trabajos" titulo="Selección" />
          <a className="link-lime" href={CONTACTO.behance} target="_blank" rel="noopener noreferrer">
            Behance <IconArrow width="16" height="16" />
          </a>
        </div>
        <div className="projects">
          {PROYECTOS_WEB.slice(0, 3).map((p, i) => (
            <ProjectCard key={p.id} proyecto={p} delay={i * 80} />
          ))}
        </div>
        <div className="section__more">
          <Link to="/trabajos" className="btn btn--ghost">
            Ver todos los trabajos
          </Link>
        </div>
      </section>

      {/* PROCESO */}
      <ProcessTimeline
        kicker="Cómo trabajo"
        titulo={
          <>
            Un proceso <span className="chrome">sin vueltas</span>
          </>
        }
        texto="Sabés qué viene en cada etapa y con quién hablás siempre."
      />

      {/* SOBRE MÍ */}
      <section className="section container about" aria-labelledby="sobre-titulo">
        <Reveal className="about__media">
          <img src={laptop} width="1100" height="864" alt="" loading="lazy" />
        </Reveal>
        <div className="about__copy">
          <SectionHeading
            id="sobre-titulo"
            kicker="Sobre mí"
            titulo={
              <>
                Hola, soy <span className="chrome">Gonza</span>
              </>
            }
          />
          <Reveal delay={80}>
            <p>
              Soy Diseñador Gráfico Senior con más de siete años de experiencia. Trabajo desde San Miguel de Tucumán
              con marcas y emprendimientos de todo el país, uniendo diseño, estrategia y comunicación para que cada
              pieza tenga un objetivo.
            </p>
            <p>
              Me gusta que el cliente participe: trabajamos con revisiones, tiempos claros y una sola persona
              responsable de todo el proceso.
            </p>
            <ul className="facts" aria-label="En números">
              <li className="glass">
                <strong>+7</strong>
                <span>años de experiencia</span>
              </li>
              <li className="glass">
                <strong>{SERVICIOS.length}</strong>
                <span>servicios de diseño y gestión</span>
              </li>
              <li className="glass">
                <strong>1</strong>
                <span>solo contacto, de principio a fin</span>
              </li>
            </ul>
            <Link to="/presupuesto" className="btn btn--primary">
              Hablemos de tu proyecto <IconArrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CONTACTO */}
      <CtaPanel
        id="contacto"
        etiqueta="Hablemos"
        titulo={
          <>
            ¿Tu próxima <span className="chrome">idea?</span>
          </>
        }
        texto="Contame qué necesitás y te preparo un presupuesto sin compromiso."
        imagen={{ src: megafono, width: 980, height: 745 }}
      >
        <Link to="/presupuesto" className="btn btn--primary btn--lg">
          Pedir presupuesto <IconArrow />
        </Link>
        <a
          className="btn btn--ghost btn--lg"
          href={waLink('Hola Gonza! Quiero consultarte por un proyecto.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconWhatsApp /> WhatsApp
        </a>
      </CtaPanel>
    </>
  );
}
