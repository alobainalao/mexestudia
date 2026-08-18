import { useState } from 'react';
import { HECHOS } from '../data/hechos.js';
import { PERSONALIDADES } from '../data/personalidades.js';
import { TRATADOS } from '../data/tratados.js';
import { LUGARES } from '../data/lugares.js';
import { useNav } from '../context/NavContext.jsx';
import { useHighlight } from '../hooks/useHighlight.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import FilterBar from '../components/FilterBar.jsx';

const FILTERS = [
  { value: 'all', label: 'Todos' },
  { value: 'prehispanico', label: 'Prehispánico' },
  { value: 'colonial', label: 'Colonial' },
  { value: 'independencia', label: 'Independencia' },
  { value: 'reforma', label: 'Reforma' },
  { value: 'revolucion', label: 'Revolución' },
  { value: 'moderno', label: 'Moderno' },
];

function findLugar(lugarStr) {
  const kw = lugarStr.split(',')[0].trim().toLowerCase();
  return LUGARES.find((x) => {
    const first = x.nombre.toLowerCase().split(' ')[0];
    return x.nombre.toLowerCase().startsWith(kw) || kw.startsWith(first) || lugarStr.toLowerCase().includes(first);
  });
}

export default function Hechos() {
  const { search, focusLugar } = useNav();
  const [cat, setCat] = useState('all');
  useHighlight('hechos');

  const term = search.toLowerCase();
  const list = HECHOS.filter((h) => {
    const mc = cat === 'all' || h.cat === cat;
    const ms = !term || h.evento.toLowerCase().includes(term) || h.sig.toLowerCase().includes(term) || h.lugar.toLowerCase().includes(term);
    return mc && ms;
  });

  return (
    <div id="sec-hechos" className="section active">
      <div className="sec-title">Hechos Históricos</div>
      <div className="sec-sub">Eventos fundamentales que forjaron la nación mexicana</div>
      <div className="table-wrap">
        <div className="table-top">
          <h3>📅 Cronología de Eventos</h3>
          <FilterBar id="hec-filters" options={FILTERS} value={cat} onChange={setCat} />
        </div>
        <div className="tscroll">
          <table id="tbl-hec">
            <thead>
              <tr><th>Fecha</th><th>Evento</th><th>Categoría</th><th>Lugar</th><th>Personalidades</th><th>Documentos Relacionados</th><th>Significado</th></tr>
            </thead>
            <tbody id="hec-body">
              {list.map((h) => {
                const lugar = findLugar(h.lugar);
                return (
                  <tr key={h.id} data-id={h.id} data-cat={h.cat}>
                    <td style={{ whiteSpace: 'nowrap', fontWeight: 700, color: 'var(--verde)' }}>{h.fecha}</td>
                    <td><strong>{h.evento}</strong></td>
                    <td><Badge cat={h.cat} /></td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {lugar ? <span className="lnk" onClick={() => focusLugar(lugar.id)}>{h.lugar}</span> : <span style={{ color: '#777' }}>{h.lugar}</span>}
                    </td>
                    <td>
                      {h.pers.length ? h.pers.map((pid, i) => {
                        const p = PERSONALIDADES.find((x) => x.id === pid);
                        const label = p ? [p.nombre.split(' ')[0], p.nombre.split(' ')[1]].filter(Boolean).join(' ') : pid;
                        return <span key={pid}>{i > 0 ? ', ' : ''}{p ? <InternalLink section="personalidades" id={pid}>{label}</InternalLink> : pid}</span>;
                      }) : <span style={{ color: '#ccc' }}>—</span>}
                    </td>
                    <td>
                      {h.docs.length ? h.docs.map((did) => {
                        const d = TRATADOS.find((x) => x.id === did);
                        return <div key={did}>{d ? <InternalLink section="tratados" id={did}>{d.nombre}</InternalLink> : did}</div>;
                      }) : <span style={{ color: '#ccc' }}>—</span>}
                    </td>
                    <td style={{ fontSize: '.77rem', color: '#555', maxWidth: 220 }}>{h.sig}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
