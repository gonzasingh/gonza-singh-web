// Servicios que se ofrecen. `corto` es el nombre en las tarjetas; `titulo`, el del formulario; `encabezado`, el título
// de su página (la segunda parte va con degradado).
// `alias` son slugs viejos que siguen funcionando en los enlaces. `trabajos` son ids de TRABAJOS o PROYECTOS_WEB.
export const SERVICIOS = [
  {
    slug: 'redes-sociales',
    alias: ['community-management'],
    titulo: 'Redes sociales y Community Management',
    encabezado: ['Redes sociales y', 'Community Management'],
    corto: 'Redes sociales y Community Management',
    resumen: 'Diseño de posteos, reels y stories, más la estrategia, la programación y la moderación de tus cuentas en Meta.',
    detalle:
      'Me ocupo de tus redes de punta a punta: planifico el mes, diseño cada pieza con la identidad de tu marca, escribo los textos, programo las publicaciones y respondo a tu comunidad. Se trabaja en packs mensuales.',
    puntos: [
      'Calendario editorial mensual con objetivos',
      'Posteos, carruseles, reels y stories con tu identidad',
      'Copy orientado a conversión',
      'Programación y moderación de comentarios y mensajes',
      'Kit de redes: portadas de destacadas y avatar',
      'Informe mensual de métricas y campañas en Meta Ads',
    ],
    trabajos: [],
  },
  {
    slug: 'apps',
    alias: [],
    titulo: 'Diseño de interfaces para apps',
    encabezado: ['UI para', 'apps'],
    corto: 'UI para apps',
    resumen: 'Interfaces UI para iOS y Android con Design System y prototipo navegable.',
    detalle:
      'Diseño la interfaz de tu app desde los wireframes hasta la alta fidelidad, con un prototipo navegable para probarla antes de programar y un Design System para que crezca ordenada.',
    puntos: [
      'Wireframes y diseño de alta fidelidad en Figma',
      'Prototipo interactivo para pruebas de usabilidad',
      'UI Kit y Design System modular',
      'Archivos listos para desarrollo',
    ],
    trabajos: ['220318445'],
  },
  {
    slug: 'diseno-web',
    alias: [],
    titulo: 'Diseño web',
    encabezado: ['Diseño', 'web'],
    corto: 'Diseño web',
    resumen: 'Landing pages, sitios institucionales y tiendas online responsive, pensados para convertir.',
    detalle:
      'Diseño y desarrollo tu web a medida: landing, sitio institucional o tienda online. Se ve bien en el celular, carga rápido y está pensada para que la visita termine en consulta o en venta.',
    puntos: [
      'Diseño a medida en Figma con tu identidad',
      'Desarrollo responsive: móvil, tablet y escritorio',
      'SEO básico, botón a WhatsApp y formularios',
      'Métricas con Google Analytics 4 y Search Console',
    ],
    trabajos: ['lila-del-alba', 'eunoia', 'sa-turno'],
  },
  {
    slug: 'marca',
    alias: ['identidad-empresarial'],
    titulo: 'Diseño de marca e identidad empresarial',
    encabezado: ['Marca e', 'identidad'],
    corto: 'Marca e identidad',
    resumen: 'Logo, sistema visual y manual de marca, desde un emprendimiento que arranca hasta el rebranding de una empresa.',
    detalle:
      'Creo o renuevo la identidad de tu marca: estrategia, logo, colores, tipografías y todas sus aplicaciones, con archivos listos para imprenta y pantalla. El alcance va de una guía rápida a un manual completo, según lo que necesites.',
    puntos: [
      'Investigación de mercado y estrategia de marca',
      'Logotipo con variantes: color, monocromo, positivo y negativo',
      'Paleta de colores y tipografías corporativas',
      'Guía de uso o manual de marca completo en PDF',
      'Papelería física y digital, brochures y cartelería',
      'Aplicaciones de marca: merchandising y redes sociales',
      'Masterfiles AI, EPS, SVG, PDF y PNG',
    ],
    trabajos: ['252664227', '181781161', '181764593', '181763265'],
  },
];

export const buscarServicio = (slug) => SERVICIOS.find((s) => s.slug === slug || s.alias.includes(slug));

// Opciones extra del selector del formulario
export const OPCIONES_EXTRA = ['Combo diseño + gestión de redes', 'Otro / todavía no lo sé'];

export const OPCIONES_SERVICIO = [...SERVICIOS.map((s) => s.titulo), ...OPCIONES_EXTRA];

export const PLAZOS = ['Lo antes posible', 'En el próximo mes', 'En 2 o 3 meses', 'Sin apuro'];

export const HERRAMIENTAS = [
  'Figma',
  'Illustrator',
  'Meta Ads',
  'WixStudio',
  'WordPress',
  'Tiendanube',
  'WooCommerce',
  'Canva',
  'Google Analytics 4',
  'Search Console',
];

export const PROCESO = [
  {
    titulo: 'Me contás tu proyecto',
    texto: 'Por el formulario o por WhatsApp: qué necesitás, para cuándo y qué referencias tenés.',
  },
  {
    titulo: 'Recibís tu presupuesto',
    texto: 'Una propuesta clara con alcance, plazos y valores, vigente por 10 días.',
  },
  {
    titulo: 'Diseño con revisiones',
    texto: 'Te voy mostrando avances, con hasta 2 rondas de correcciones incluidas.',
  },
  {
    titulo: 'Entrega y seguimiento',
    texto: 'Archivos finales listos para usar y, si lo necesitás, gestión mensual de tus redes.',
  },
];
