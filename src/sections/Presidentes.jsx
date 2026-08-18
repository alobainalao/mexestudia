import { useState } from 'react';
import { PRESIDENTES } from '../data/presidentes.js';
import { useNav } from '../context/NavContext.jsx';
import InternalLink from '../components/InternalLink.jsx';
import FilterBar from '../components/FilterBar.jsx';
import { ERA_COLORS, ERA_LABELS } from '../constants/maps.js';

const FILTERS = [
  { value: 'all', label: 'Todos' },
  { value: 'siglo-xix', label: 'Siglo XIX' },
  { value: 'revolucion', label: 'Revolución' },
  { value: 'pri', label: 'Era PRI' },
  { value: 'moderno', label: 'Moderno (2000+)' },
];

export default function Presidentes() {
  const { search } = useNav();
  const [era, setEra] = useState('all');

  const term = search.toLowerCase();
  const list = PRESIDENTES.filter((p) => {
    const me = era === 'all' || p.era === era;
    const ms = !term || p.nombre.toLowerCase().includes(term) || p.dato.toLowerCase().includes(term);
    return me && ms;
  });

  return (
    <div id="sec-presidentes" className="section active">
      <div className="sec-title">Presidentes de México</div>
      <div className="sec-sub">Todos los presidentes desde la Independencia — dato clave, partido y período</div>
      <div className="table-wrap">
        <div className="table-top">
          <h3>👑 Lista de Presidentes</h3>
          <FilterBar id="pre-filters" options={FILTERS} value={era} onChange={setEra} />
        </div>
        <div className="tscroll">
          <table id="tbl-pres">
            <thead>
              <tr><th>#</th><th>Presidente</th><th>Período</th><th>Era</th><th>Dato Clave / Logro Principal</th><th>Perfil</th></tr>
            </thead>
            <tbody id="pres-body">
              {list.map((p) => (
                <tr key={p.n} data-id={`pres-${p.n}`}>
                  <td style={{ textAlign: 'center', fontSize: '1.1em', fontWeight: 'bold', color: '#D4AF37' }}>{p.n}</td>
                  <td><strong>{p.nombre}</strong></td>
                  <td>{p.periodo}</td>
                  <td><span className="badge" style={{ background: ERA_COLORS[p.era] || '#555', color: '#fff', padding: '2px 8px', borderRadius: 10, fontSize: '0.78em' }}>{ERA_LABELS[p.era] || p.era}</span></td>
                  <td>{p.dato}</td>
                  <td>{p.pid ? <InternalLink section="personalidades" id={p.pid}>Ver perfil</InternalLink> : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
