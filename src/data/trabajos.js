import eunoiaCelular from '../assets/trabajos/eunoia-celular.webp';
import eunoiaEscritorio from '../assets/trabajos/eunoia-escritorio.webp';
import lilaCelular from '../assets/trabajos/lila-celular.webp';
import lilaEscritorio from '../assets/trabajos/lila-escritorio.webp';
import saturnoCelular from '../assets/trabajos/saturno-celular.webp';
import saturnoEscritorio from '../assets/trabajos/saturno-escritorio.webp';

// Proyectos del perfil de Behance (behance.net/gonzasinghsingh).
// Los proyectos nuevos aparecen solos: la web los lee del feed de Behance (api/behance.js).
// Esta lista corrige títulos y categorías, y es la que se muestra si Behance no responde.
// `portada` es la imagen en el CDN de Behance; si no carga se muestra un fondo con el título.
const CDN = 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/';

export const TRABAJOS = [
  {
    id: '260079245',
    titulo: 'FINIX Center',
    categoria: 'Diseño y desarrollo web',
    url: 'https://www.behance.net/gallery/260079245/FINIX-Center-Diseno-y-desarrollo-web',
    portada: `${CDN}371ed9260079245.Y3JvcCwyNDgxLDE5NDAsMCww.png`,
  },
  {
    id: '252664227',
    titulo: 'SHUGO',
    categoria: 'Identidad visual',
    url: 'https://www.behance.net/gallery/252664227/SHUGO',
    portada: `${CDN}a75139252664227.Y3JvcCwyNTIyLDE5NzMsNDkzLDA.png`,
  },
  {
    id: '220318445',
    titulo: 'Propuesta de Dashboard',
    categoria: 'UI / Dashboard',
    url: 'https://www.behance.net/gallery/220318445/Propuesta-de-Dashboard',
    portada: `${CDN}bd8212220318445.Y3JvcCwxMDg1LDg0OSwxNTgsMA.png`,
  },
  {
    id: '181781161',
    titulo: 'CARPETA 3',
    categoria: 'Diseño editorial',
    url: 'https://www.behance.net/gallery/181781161/CARPETA-3',
    portada: `${CDN}348f63181781161.Y3JvcCwyNTA0LDE5NTksNDksMA.png`,
  },
  {
    id: '181764593',
    titulo: 'CARPETA 1',
    categoria: 'Diseño editorial',
    url: 'https://www.behance.net/gallery/181764593/CARPETA-1',
    portada: `${CDN}f9f32e181764593.Y3JvcCwyNTA0LDE5NTksNDksMA.png`,
  },
  {
    id: '181763265',
    titulo: 'CARPETA 2',
    categoria: 'Diseño editorial',
    url: 'https://www.behance.net/gallery/181763265/CARPETA-2',
    portada: `${CDN}d1597f181763265.Y3JvcCwxMzQzLDEwNTEsMjYsMA.png`,
  },
  {
    id: '155694115',
    titulo: 'PORTFOLIO · Gonzalo Singh',
    categoria: 'Portfolio',
    url: 'https://www.behance.net/gallery/155694115/PORTFOLIO-GONZALO-SINGH',
    portada: `${CDN}7f2653155694115.Y3JvcCwxMDA3LDc4OCwxOTcsMA.png`,
  },
];

// Proyectos destacados: van primero en Trabajos. Los que tienen `capturas` son webs publicadas
// (capturas de escritorio 16:10 y celular); los que tienen `portada`, casos de Behance.
export const DESTACADOS = [
  {
    ...TRABAJOS[0],
    descripcion: 'Diseño y desarrollo web. El caso completo, con el proceso, está en Behance.',
  },
  {
    id: 'lila-del-alba',
    titulo: 'Lila del Alba',
    categoria: 'Tienda online',
    url: 'https://liladelalba.vercel.app',
    descripcion:
      'Tienda de aromas y cuidado personal: catálogo por categorías con buscador, descuentos por cantidad y carrito de compras.',
    capturas: { escritorio: lilaEscritorio, celular: lilaCelular },
  },
  {
    id: 'eunoia',
    titulo: 'Eunoia',
    categoria: 'Tienda online',
    url: 'https://eunoiajoyas.vercel.app',
    descripcion:
      'Joyas en plata 925: catálogo por tipo de joya, carrito y pedido que se cierra por WhatsApp, con envíos a todo el país.',
    capturas: { escritorio: eunoiaEscritorio, celular: eunoiaCelular },
  },
  {
    id: 'sa-turno',
    titulo: 'Sa-Turno',
    categoria: 'Turnos online',
    url: 'https://sa-turno.vercel.app',
    descripcion:
      'Turnero para negocios: los clientes reservan desde un link y el negocio ve la agenda, los clientes y la caja en un solo panel.',
    capturas: { escritorio: saturnoEscritorio, celular: saturnoCelular },
  },
];

export const PROYECTOS_WEB = DESTACADOS.filter((p) => p.capturas);
