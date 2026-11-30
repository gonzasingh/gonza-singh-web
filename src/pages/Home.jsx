import { Link } from 'react-router-dom';
import astronauta from '../assets/astronauta.webp';
import laptop from '../assets/mockup-laptop.webp';
import megafono from '../assets/megafono.webp';
import { IconArrow, IconBehance, IconSpark, IconWhatsApp } from '../components/Icons';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import WorkCard from '../components/WorkCard';
import { CONTACTO, waLink } from '../data/contacto';
import { HERRAMIENTAS, PROCESO, SERVICIOS } from '../data/servicios';
import { TRABAJOS } from '../data/trabajos';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle();

  return (
    <>
      {/* HERO */}
      <section className="hero container" aria-labelledby="hero-titulo">
        <div className="hero__copy">
          <p className="pill">
            <IconSpark width="16" height="16" /> Diseño gráfico · UX/UI · Community Management
          </p>
          <h1 id="hero-titulo">
            Diseño que hace <em>crecer</em> tu marca
          </h1>
          <p className="hero__lead">
            Soy Gonza Singh, diseñador gráfico y UX/UI. Creo identidades, piezas para redes, sitios web e interfaces
            que se ven bien y venden mejor, y me ocupo también de gestionar tus redes sociales.
          </p>
          <div className="hero__cta">
            <Link to="/presupuesto" className="btn btn--primary btn--lg">
              Pedí tu presupuesto <IconArrow />
            </Link>
            <Link to="/trabajos" className="btn btn--ghost btn--lg">
              Ver mis trabajos
            </Link>
          </div>
          <ul className="hero__facts" aria-label="En números">
            <li>
              <strong>+7</strong>
              <span>años de experiencia</span>
            </li>
            <li>
              <strong>6</strong>
              <span>servicios de diseño y gestión</span>
            </li>
            <li>
              <strong>1</strong>
              <span>solo contacto, de principio a fin</span>
            </li>
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <img className="hero__img" src={laptop} width="337" height="278" alt="" fetchPriority="high" />
          <span className="chip chip--lime chip--a">Branding</span>
          <span className="chip chip--yellow chip--b">UX / UI</span>
          <span className="chip chip--grey chip--c">Redes sociales</span>
        </div>
      </section>

      {/* HERRAMIENTAS */}
      <section className="marquee" aria-label="Herramientas con las que trabajo">
        <div className="marquee__track">
          {[0, 1].map((copia) => (
            <ul key={copia} className="marquee__list" aria-hidden={copia === 1 ? 'true' : undefined}>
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
          kicker="Servicios"
          titulo="Todo lo que tu marca necesita para verse y comunicar bien"
          texto="Desde la identidad hasta el día a día en redes. Podés contratar un servicio puntual o combinarlos."
        />
        <div className="grid grid--3">
          {SERVICIOS.map((s, i) => (
            <ServiceCard key={s.slug} servicio={s} delay={(i % 3) * 80} />
          ))}
        </div>
      </section>

      {/* TRABAJOS */}
      <section className="section container" aria-labelledby="trabajos-titulo">
        <SectionHeading
          kicker="Trabajos"
          titulo="Algunos proyectos de mi portfolio"
          texto="Los proyectos completos están en mi perfil de Behance. Acá van los más recientes."
        />
        <div className="grid grid--3">
          {TRABAJOS.slice(0, 3).map((t, i) => (
            <WorkCard key={t.id} trabajo={t} delay={i * 80} />
          ))}
        </div>
        <div className="section__more">
          <Link to="/trabajos" className="btn btn--ghost">
            Ver todos los trabajos
          </Link>
          <a className="btn btn--ghost" href={CONTACTO.behance} target="_blank" rel="noopener noreferrer">
            <IconBehance /> Ver perfil en Behance
          </a>
        </div>
      </section>

      {/* PROCESO */}
      <section className="section container" aria-labelledby="proceso-titulo">
        <SectionHeading
          kicker="Cómo trabajo"
          titulo="Un proceso simple, sin vueltas"
          texto="Sabés qué viene en cada etapa y con quién hablás siempre."
          centrado
        />
        <ol className="steps">
          {PROCESO.map((p, i) => (
            <Reveal as="li" key={p.titulo} delay={i * 80} className="step glass glass--dark">
              <span className="step__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* SOBRE MÍ */}
      <section className="section container about" aria-labelledby="sobre-titulo">
        <Reveal className="about__media">
          <img src={astronauta} width="263" height="361" alt="" loading="lazy" />
        </Reveal>
        <div className="about__copy">
          <SectionHeading kicker="Sobre mí" titulo="Hola, soy Gonza" />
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
            <Link to="/presupuesto" className="btn btn--primary">
              Hablemos de tu proyecto <IconArrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* LLAMADO FINAL */}
      <section className="container cta-band-wrap" aria-labelledby="cta-titulo">
        <Reveal className="cta-band glass glass--lime">
          <div>
            <h2 id="cta-titulo">¿Tenés un proyecto en mente?</h2>
            <p>Contame qué necesitás y te preparo un presupuesto personalizado, sin compromiso.</p>
            <div className="cta-band__actions">
              <Link to="/presupuesto" className="btn btn--dark btn--lg">
                Pedir presupuesto <IconArrow />
              </Link>
              <a
                className="btn btn--wa btn--lg"
                href={waLink('Hola Gonza! Quiero consultarte por un proyecto.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconWhatsApp /> Escribime por WhatsApp
              </a>
            </div>
          </div>
          <img className="cta-band__img" src={megafono} width="234" height="178" alt="" loading="lazy" />
        </Reveal>
      </section>
    </>
  );
}
