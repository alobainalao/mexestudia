import { useMemo, useState } from 'react';
import { LUGARES } from '../data/lugares.js';
import { useNav } from '../context/NavContext.jsx';
import { useHighlight } from '../hooks/useHighlight.js';
import Badge from '../components/Badge.jsx';
import FilterBar from '../components/FilterBar.jsx';
import MapaLugares from '../components/MapaLugares.jsx';

const TIPO_FILTERS = [
  { value: 'all', label: 'Todos' },
  { value: 'arqueologico', label: '🏛️ Arqueológico' },
  { value: 'historico', label: '📜 Histórico' },
  { value: 'cultural', label: '🎨 Cultural / UNESCO' },
  { value: 'capital', label: '🏙️ Capitales' },
  { value: 'natural', label: '🌿 Natural' },
];

export default function Lugares() {
  const { search, focusLugar } = useNav();
  const [tipo, setTipo] = useState('all');
  const [estado, setEstado] = useState('all');
  useHighlight('lugares');

  const estados = useMemo(() => [...new Set(LUGARES.map((l) => l.estado))].sort(), []);

  const term = search.toLowerCase();
  const list = LUGARES.filter((l) => {
    const mt = tipo === 'all' || l.tipo === tipo;
    const me = estado === 'all' || l.estado === estado;
    const ms = !term || l.nombre.toLowerCase().includes(term) || l.estado.toLowerCase().includes(term) || l.desc.toLowerCase().includes(term);
    return mt && me && ms;
  });

  return (
    <div id="sec-lugares" className="section active">
      <div className="sec-title">Lugares Importantes de México</div>
      <div className="sec-sub">Sitios históricos, arqueológicos, culturales y geográficos — haz clic en el mapa para explorar</div>

      <div className="table-wrap" style={{ marginBottom: 20 }}>
        <div className="map-filters">
          {TIPO_FILTERS.map((f) => (
            <button key={f.value} className={`fbtn${tipo === f.value ? ' on' : ''}`} onClick={() => setTipo(f.value)}>{f.label}</button>
          ))}
          <select className="fsel" id="estado-filter" value={estado} onChange={(e) => setEstado(e.target.value)}>
            <option value="all">Todos los estados</option>
            {estados.map((e) => <option key={e} value={e}>{e}</option>)}
          </select>
        </div>
        <MapaLugares tipo={tipo} estado={estado} />
      </div>

      <div className="table-wrap">
        <div className="table-top"><h3>📍 Tabla de Lugares</h3></div>
        <div className="tscroll">
          <table id="tbl-lug">
            <thead>
              <tr><th>Lugar</th><th>Estado</th><th>Tipo</th><th>Época</th><th>Descripción</th><th>Ver en Mapa</th></tr>
            </thead>
            <tbody id="lug-body">
              {list.map((l) => (
                <tr key={l.id} data-id={l.id}>
                  <td><strong>{l.nombre}</strong></td>
                  <td style={{ whiteSpace: 'nowrap', color: '#777' }}>{l.estado}</td>
                  <td><Badge cat={l.tipo} /></td>
                  <td style={{ color: '#999', fontSize: '.76rem' }}>{l.epoca}</td>
                  <td style={{ fontSize: '.77rem', color: '#555', maxWidth: 250 }}>{l.desc}</td>
                  <td><span className="lnk" onClick={() => focusLugar(l.id)}>📍 Ver mapa</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
