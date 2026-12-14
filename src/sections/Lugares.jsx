import { lazy, Suspense, useMemo, useState } from 'react';
import { LUGARES } from '../data/lugares.js';
import { ESTADOS, splitEstados } from '../constants/catalog.js';
import { useNav } from '../context/NavContext.jsx';
import Badge from '../components/Badge.jsx';
import ListSection from '../components/ListSection.jsx';

// Leaflet solo se descarga al entrar a esta sección.
const MapaLugares = lazy(() => import('../components/MapaLugares.jsx'));

const ORDER = ['arqueologico', 'colonial', 'historico', 'monumento', 'museo', 'cultural', 'capital', 'natural'];

export default function Lugares() {
  const { params } = useNav();
  const [tipo, setTipo] = useState(params.f || 'all');
  const [estado, setEstado] = useState('all');

  const estados = useMemo(() => {
    const c = new Map();
    LUGARES.forEach((l) => splitEstados(l.estado).forEach((e) => c.set(e, (c.get(e) || 0) + 1)));
    return ESTADOS.filter((e) => c.has(e)).map((e) => [e, c.get(e)]);
  }, []);

  return (
    <ListSection
      section="lugares"
      items={LUGARES}
      filterOf={(l) => l.tipo}
      filterOrder={ORDER}
      filterLabel="Filtrar por tipo de lugar"
      allLabel="Todos"
      onFilterChange={setTipo}
      extraFilter={(l) => estado === 'all' || splitEstados(l.estado).includes(estado)}
      extraControls={(
        <label className="select">
          <span className="sr-only">Estado</span>
          <select value={estado} onChange={(e) => setEstado(e.target.value)}>
            <option value="all">Todos los estados</option>
            {estados.map(([e, n]) => <option key={e} value={e}>{e} ({n})</option>)}
          </select>
        </label>
      )}
      before={(
        <div className="mapa-wrap">
          <Suspense fallback={<div className="mapa mapa-loading">Cargando mapa…</div>}>
            <MapaLugares tipo={tipo} estado={estado} />
          </Suspense>
        </div>
      )}
      row={(l) => ({
        meta: <Badge cat={l.tipo} />,
        title: l.nombre,
        sub: `${l.estado}. ${l.epoca}`,
        body: <p className="clamp">{l.desc}</p>,
      })}
    />
  );
}
