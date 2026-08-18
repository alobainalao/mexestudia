import { useState } from 'react';
import { PERSONALIDADES } from '../data/personalidades.js';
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
  { value: 'porfiriato', label: 'Porfiriato' },
  { value: 'revolucion', label: 'Revolución' },
  { value: 'arte', label: 'Arte' },
  { value: 'literatura', label: 'Literatura' },
  { value: 'ciencia', label: 'Ciencia' },
  { value: 'musica', label: 'Música' },
  { value: 'diplomacia', label: 'Diplomacia' },
  { value: 'moderno', label: 'Moderno' },
];

export default function Personalidades() {
  const { search } = useNav();
  const [cat, setCat] = useState('all');
  useHighlight('personalidades');

  const term = search.toLowerCase();
  const list = PERSONALIDADES.filter((p) => {
    const mc = cat === 'all' || p.cat === cat;
    const ms = !term || p.nombre.toLowerCase().includes(term) || p.frase.toLowerCase().includes(term) || p.cat.includes(term);
    return mc && ms;
  });

  return (
    <div id="sec-personalidades" className="section active">
      <div className="sec-title">Personalidades Históricas</div>
      <div className="sec-sub">Haz clic en cualquier hecho, obra o tratado subrayado para ir a su tabla correspondiente</div>
      <div className="table-wrap">
        <div className="table-top">
          <h3>👤 Personajes Clave</h3>
          <FilterBar id="per-filters" options={FILTERS} value={cat} onChange={setCat} />
        </div>
        <div className="tscroll">
          <table id="tbl-per">
            <thead>
              <tr><th>Nombre</th><th>Categoría</th><th>Período</th><th>Hecho / Rol Clave</th><th>Obra / Aportación</th><th>Frase Célebre</th></tr>
            </thead>
            <tbody id="per-body">
              {list.map((p) => (
                <tr key={p.id} data-id={p.id} data-cat={p.cat}>
                  <td><strong>{p.nombre}</strong>{p.apodo ? <><br /><small style={{ color: '#999' }}>{p.apodo}</small></> : null}</td>
                  <td><Badge cat={p.cat} /></td>
                  <td style={{ whiteSpace: 'nowrap', color: '#777' }}>{p.periodo}</td>
                  <td>{p.hechos.length ? p.hechos.map((h, i) => <div key={i}><InternalLink section={h.s} id={h.id}>{h.t}</InternalLink></div>) : <span style={{ color: '#ccc' }}>—</span>}</td>
                  <td>{p.obras.length ? p.obras.map((o, i) => <div key={i}><InternalLink section={o.s} id={o.id}>{o.t}</InternalLink></div>) : <span style={{ color: '#ccc' }}>—</span>}</td>
                  <td><blockquote className="frase">{p.frase}</blockquote></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
