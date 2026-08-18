import { useState } from 'react';
import { TRATADOS } from '../data/tratados.js';
import { PERSONALIDADES } from '../data/personalidades.js';
import { useNav } from '../context/NavContext.jsx';
import { useHighlight } from '../hooks/useHighlight.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import FilterBar from '../components/FilterBar.jsx';

const FILTERS = [
  { value: 'all', label: 'Todos' },
  { value: 'tratado', label: 'Tratados' },
  { value: 'constitucion', label: 'Constituciones' },
  { value: 'plan', label: 'Planes' },
  { value: 'ley', label: 'Leyes' },
];

export default function Tratados() {
  const { search } = useNav();
  const [tipo, setTipo] = useState('all');
  useHighlight('tratados');

  const term = search.toLowerCase();
  const list = TRATADOS.filter((t) => {
    const mt = tipo === 'all' || t.tipo === tipo;
    const ms = !term || t.nombre.toLowerCase().includes(term) || t.impacto.toLowerCase().includes(term) || t.autor.toLowerCase().includes(term);
    return mt && ms;
  });

  return (
    <div id="sec-tratados" className="section active">
      <div className="sec-title">Tratados, Planes y Constituciones</div>
      <div className="sec-sub">Documentos fundamentales de la historia jurídica e histórica de México</div>
      <div className="table-wrap">
        <div className="table-top">
          <h3>📜 Documentos Históricos</h3>
          <FilterBar options={FILTERS} value={tipo} onChange={setTipo} />
        </div>
        <div className="tscroll">
          <table id="tbl-tra">
            <thead>
              <tr><th>Año</th><th>Documento</th><th>Tipo</th><th>Autor / Firmantes</th><th>Contexto</th><th>Impacto / Resultado</th></tr>
            </thead>
            <tbody id="tra-body">
              {list.map((t) => (
                <tr key={t.id} data-id={t.id} data-tipo={t.tipo}>
                  <td style={{ whiteSpace: 'nowrap', fontWeight: 700, color: 'var(--verde)' }}>{t.año}</td>
                  <td><strong>{t.nombre}</strong></td>
                  <td><Badge cat={t.tipo} /></td>
                  <td style={{ color: '#555', fontSize: '.78rem' }}>{t.autor}</td>
                  <td style={{ color: '#666', fontSize: '.77rem', maxWidth: 180 }}>{t.contexto}</td>
                  <td style={{ fontSize: '.78rem', color: '#333', maxWidth: 240 }}>
                    {t.impacto}
                    {t.pers.length ? (
                      <><br /><br /><small>Personajes: {t.pers.map((pid, i) => {
                        const p = PERSONALIDADES.find((x) => x.id === pid);
                        return <span key={pid}>{i > 0 ? ', ' : ''}{p ? <InternalLink section="personalidades" id={pid}>{p.nombre}</InternalLink> : pid}</span>;
                      })}</small></>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
