// Lee el feed RSS público del perfil de Behance y devuelve los proyectos en JSON, del más nuevo al más viejo.
// La CDN de Vercel guarda la respuesta una hora, así que un proyecto nuevo aparece en la web en menos de una hora.
const USUARIO = 'gonzasinghsingh';
const FEED = `https://www.behance.net/feeds/user?username=${USUARIO}`;

const ENTIDADES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" };

const limpiar = (texto = '') =>
  texto
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (todo, e) => {
      if (e[0] === '#') {
        const codigo = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(codigo) ? String.fromCodePoint(codigo) : todo;
      }
      return ENTIDADES[e.toLowerCase()] ?? todo;
    })
    .trim();

const etiqueta = (bloque, nombre) => bloque.match(new RegExp(`<${nombre}[^>]*>([\\s\\S]*?)</${nombre}>`, 'i'))?.[1] ?? '';

// La portada del feed viene chica: se pide la misma imagen en el tamaño que usa el resto del sitio.
const portadaGrande = (src) => src.replace(/\/projects\/[^/]+\//, '/projects/max_808_webp/');

export function parsearFeed(xml) {
  return [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)]
    .map(([, item]) => {
      const url = limpiar(etiqueta(item, 'link')) || limpiar(etiqueta(item, 'guid'));
      const id = url.match(/\/gallery\/(\d+)/)?.[1];
      const descripcion = limpiar(etiqueta(item, 'description'));
      const imagen =
        descripcion.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] ??
        item.match(/<(?:media:content|media:thumbnail|enclosure)[^>]+url=["']([^"']+)["']/i)?.[1];
      if (!id || !imagen) return null;
      return {
        id,
        titulo: limpiar(etiqueta(item, 'title')),
        url: url.split('?')[0],
        portada: portadaGrande(limpiar(imagen)),
        fecha: limpiar(etiqueta(item, 'pubDate')) || null,
      };
    })
    .filter(Boolean)
    .sort((a, b) => (Date.parse(b.fecha) || 0) - (Date.parse(a.fecha) || 0));
}

export async function GET() {
  try {
    const respuesta = await fetch(FEED, {
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; portfolio-feed)', accept: 'application/rss+xml, text/xml' },
      signal: AbortSignal.timeout(8000),
    });
    if (!respuesta.ok) throw new Error(`Behance respondió ${respuesta.status}`);
    const proyectos = parsearFeed(await respuesta.text());
    if (!proyectos.length) throw new Error('El feed no trajo proyectos');

    return Response.json(proyectos, {
      headers: { 'cache-control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400' },
    });
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 502, headers: { 'cache-control': 'public, s-maxage=300' } },
    );
  }
}
