import { useEffect, useState } from 'react';
import { TRABAJOS } from '../data/trabajos';

let pedido = null;

const cargar = () => {
  pedido ??= fetch('/api/behance')
    .then((r) => (r.ok && r.headers.get('content-type')?.includes('json') ? r.json() : []))
    .catch(() => []);
  return pedido;
};

// Une los proyectos que llegan del feed de Behance con la lista de trabajos.js:
// los del feed van primero (más nuevos arriba) y la lista local completa categorías y sirve de respaldo.
export const unirTrabajos = (feed) => {
  const locales = new Map(TRABAJOS.map((t) => [t.id, t]));
  const delFeed = feed.map((p) => ({ categoria: 'Behance', ...p, ...locales.get(p.id) }));
  const ids = new Set(delFeed.map((t) => t.id));
  return [...delFeed, ...TRABAJOS.filter((t) => !ids.has(t.id))];
};

export function useTrabajosBehance() {
  const [trabajos, setTrabajos] = useState(TRABAJOS);

  useEffect(() => {
    let activo = true;
    cargar().then((feed) => {
      if (activo && Array.isArray(feed) && feed.length) setTrabajos(unirTrabajos(feed));
    });
    return () => {
      activo = false;
    };
  }, []);

  return trabajos;
}
