import { Link } from 'react-router-dom';
import mockupMarca from '../assets/mockup-marca.webp';
import CtaPanel from '../components/CtaPanel';
import { IconArrow, IconWhatsApp } from '../components/Icons';
import ProcessTimeline from '../components/ProcessTimeline';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { waLink } from '../data/contacto';
import { SERVICIOS } from '../data/servicios';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Servicios() {
  usePageTitle('Servicios');

  return (
    <>
      <header className="page-hero container">
        <SectionHeading
          as="h1"
          kicker="Servicios"
          titulo={
            <>
              Diseño y <span className="chrome">gestión</span>
            </>
          }
          texto="Elegí un servicio o combiná varios. Cada proyecto se presupuesta a medida: contame qué necesitás y te respondo con una propuesta clara."
        />
      </header>

      <section className="section section--tight container" aria-label="Lista de servicios">
        <div className="bento">
          {SERVICIOS.map((s, i) => (
            <ServiceCard key={s.slug} servicio={s} numero={i + 1} detallado delay={(i % 2) * 80} />
          ))}
        </div>
      </section>

      <section className="container combo-wrap" aria-labelledby="combo-titulo">
        <Reveal className="combo glass">
          <span className="cta__glow" aria-hidden="true" />
          <div>
            <p className="tag">Combo</p>
            <h2 id="combo-titulo" className="cta__title">
              Gestión <span className="chrome">360</span>
            </h2>
            <p className="cta__text">
              Diseño + redes en un solo pack. Diseño las piezas, programo las publicaciones, respondo a tu comunidad y
              te paso un informe mensual, con una sola propuesta y un solo presupuesto.
            </p>
            <div className="cta__actions">
              <Link to="/presupuesto?servicio=combo" className="btn btn--primary btn--lg">
                Quiero el combo <IconArrow />
              </Link>
            </div>
          </div>
          <img className="combo__img" src={mockupMarca} width="894" height="791" alt="" loading="lazy" />
        </Reveal>
      </section>

      <ProcessTimeline
        kicker="Cómo trabajo"
        titulo={
          <>
            Paso a <span className="chrome">paso</span>
          </>
        }
        texto="Del primer mensaje a la entrega final: sabés qué viene en cada etapa y con quién hablás siempre."
      />

      <CtaPanel
        etiqueta="Hablemos"
        titulo={
          <>
            ¿No sabés qué <span className="chrome">elegir?</span>
          </>
        }
        texto="Escribime y lo charlamos. Te ayudo a definir por dónde empezar."
      >
        <Link to="/presupuesto" className="btn btn--primary btn--lg">
          Pedir presupuesto <IconArrow />
        </Link>
        <a
          className="btn btn--ghost btn--lg"
          href={waLink('Hola Gonza! Quiero consultarte por tus servicios.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconWhatsApp /> WhatsApp
        </a>
      </CtaPanel>
    </>
  );
}
