import { useState } from 'react';
import { OBRAS } from '../data/obras.js';
import { PERSONALIDADES } from '../data/personalidades.js';
import { HECHOS } from '../data/hechos.js';
import { useNav } from '../context/NavContext.jsx';
import { useHighlight } from '../hooks/useHighlight.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import FilterBar from '../components/FilterBar.jsx';

const FILTERS = [
  { value: 'all', label: 'Todas' },
  { value: 'literatura', label: 'Literatura' },
  { value: 'pintura', label: 'Pintura / Mural' },
  { value: 'musica', label: 'Música' },
  { value: 'arquitectura', label: 'Arquitectura' },
];

export default function Obras() {
  const { search } = useNav();
  const [tipo, setTipo] = useState('all');
  useHighlight('obras');

  const term = search.toLowerCase();
  const list = OBRAS.filter((o) => {
    const mt = tipo === 'all' || o.tipo === tipo;
    const ms = !term || o.titulo.toLowerCase().includes(term) || o.desc.toLowerCase().includes(term);
    return mt && ms;
  });

  return (
    <div id="sec-obras" className="section active">
      <div className="sec-title">Arte y Literatura</div>
      <div className="sec-sub">Obras fundamentales del patrimonio cultural mexicano</div>
      <div className="table-wrap">
        <div className="table-top">
          <h3>🎨 Obras Representativas</h3>
          <FilterBar options={FILTERS} value={tipo} onChange={setTipo} />
        </div>
        <div className="tscroll">
          <table id="tbl-obr">
            <thead>
              <tr><th>Título</th><th>Tipo</th><th>Autor</th><th>Año</th><th>Descripción</th><th>Hecho Relacionado</th></tr>
            </thead>
            <tbody id="obr-body">
              {list.map((o) => {
                const autor = PERSONALIDADES.find((x) => x.id === o.autor);
                const hecho = o.hecho ? HECHOS.find((x) => x.id === o.hecho) : null;
                return (
                  <tr key={o.id} data-id={o.id} data-tipo={o.tipo}>
                    <td><strong>{o.titulo}</strong></td>
                    <td><Badge cat={o.tipo} /></td>
                    <td>{autor ? <InternalLink section="personalidades" id={autor.id}>{autor.nombre}</InternalLink> : (o.autor || '—')}</td>
                    <td style={{ whiteSpace: 'nowrap', color: '#777' }}>{o.año}</td>
                    <td style={{ fontSize: '.78rem', color: '#555', maxWidth: 260 }}>{o.desc}</td>
                    <td>{hecho ? <InternalLink section="hechos" id={hecho.id}>{hecho.evento}</InternalLink> : <span style={{ color: '#ccc' }}>—</span>}</td>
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
