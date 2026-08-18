import { useState } from 'react';
import { DEPORTISTAS } from '../data/deportistas.js';
import { PERSONALIDADES } from '../data/personalidades.js';
import { useNav } from '../context/NavContext.jsx';
import InternalLink from '../components/InternalLink.jsx';
import FilterBar from '../components/FilterBar.jsx';
import RawHtml from '../components/RawHtml.jsx';
import { DEP_COLORS, DEP_LABELS } from '../constants/maps.js';
import { DEPORTES_SCIENCE } from '../data/staticHtml.js';

const FILTERS = [
  { value: 'all', label: 'Todos' },
  { value: 'futbol', label: 'Fútbol' },
  { value: 'boxeo', label: 'Boxeo' },
  { value: 'lucha', label: 'Lucha Libre' },
  { value: 'atletismo', label: 'Atletismo/Olímpico' },
  { value: 'beisbol', label: 'Béisbol' },
  { value: 'otro', label: 'Otro' },
];

export default function Deportes() {
  const { search } = useNav();
  const [dep, setDep] = useState('all');

  const term = search.toLowerCase();
  const list = DEPORTISTAS.filter((d) => {
    const md = dep === 'all' || d.deporte === dep;
    const ms = !term || d.nombre.toLowerCase().includes(term) || d.logro.toLowerCase().includes(term);
    return md && ms;
  });

  return (
    <div id="sec-deportes" className="section active">
      <div className="sec-title">Deportes, Ciencia y Tecnología</div>
      <div className="sec-sub">Figuras del deporte mexicano y aportaciones científicas al mundo</div>
      <div className="table-wrap" style={{ marginBottom: 20 }}>
        <div className="table-top">
          <h3>🏆 Deportistas Destacados</h3>
          <FilterBar id="dep-filters" options={FILTERS} value={dep} onChange={setDep} />
        </div>
        <div className="tscroll">
          <table id="tbl-dep">
            <thead>
              <tr><th>Deportista</th><th>Deporte</th><th>Período</th><th>Estado de Origen</th><th>Logros Principales</th></tr>
            </thead>
            <tbody id="dep-body">
              {list.map((d) => {
                const hasProfile = PERSONALIDADES.some((p) => p.id === d.id);
                return (
                  <tr key={d.id} data-id={d.id}>
                    <td><strong>{d.nombre}</strong>{hasProfile ? <><br /><InternalLink section="personalidades" id={d.id}>Ver perfil</InternalLink></> : null}</td>
                    <td><span className="badge" style={{ background: DEP_COLORS[d.deporte] || '#555', color: '#fff', padding: '2px 8px', borderRadius: 10, fontSize: '0.78em' }}>{DEP_LABELS[d.deporte] || d.deporte}</span></td>
                    <td>{d.periodo}</td>
                    <td>{d.estado}</td>
                    <td style={{ fontSize: '0.85em' }}>{d.logro}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <RawHtml html={DEPORTES_SCIENCE} />
    </div>
  );
}
