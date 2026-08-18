import { useState } from 'react';
import { CULTURAS } from '../data/culturas.js';
import { useNav } from '../context/NavContext.jsx';
import FilterBar from '../components/FilterBar.jsx';
import RawHtml from '../components/RawHtml.jsx';
import { CULTURAS_PRE_EXTRA } from '../data/staticHtml.js';

const FILTERS = [
  { value: 'all', label: 'Todas' },
  { value: 'norte', label: 'Norte/Centro' },
  { value: 'golfo', label: 'Costa del Golfo' },
  { value: 'sur', label: 'Sur' },
  { value: 'sureste', label: 'Sureste/Maya' },
];

export default function CulturasPre() {
  const { search } = useNav();
  const [region, setRegion] = useState('all');

  const term = search.toLowerCase();
  const list = CULTURAS.filter((c) => {
    const mr = region === 'all' || c.region === region;
    const ms = !term || c.nombre.toLowerCase().includes(term) || c.estados.toLowerCase().includes(term) || c.dioses.toLowerCase().includes(term);
    return mr && ms;
  });

  return (
    <div id="sec-culturas-pre" className="section active">
      <div className="sec-title">Culturas Prehispánicas de México</div>
      <div className="sec-sub">Las grandes civilizaciones que forjaron la identidad mesoamericana — deidades, sitios, aportaciones y ubicación</div>
      <div className="table-wrap">
        <div className="table-top">
          <h3>🏺 Civilizaciones de Mesoamérica</h3>
          <FilterBar id="cul-filters" options={FILTERS} value={region} onChange={setRegion} />
        </div>
        <div className="tscroll">
          <table id="tbl-cul">
            <thead>
              <tr><th>Cultura</th><th>Período</th><th>Región / Estado(s)</th><th>Sitios Clave</th><th>Deidades Principales</th><th>Aportaciones</th><th>Dato Clave para el Examen</th></tr>
            </thead>
            <tbody id="cul-body">
              {list.map((c) => (
                <tr key={c.id} data-id={c.id}>
                  <td><strong>{c.nombre}</strong><br /><small style={{ color: '#aaa' }}>{c.apodo}</small></td>
                  <td>{c.periodo}</td>
                  <td>{c.estados}</td>
                  <td style={{ fontSize: '0.82em' }}>{c.sitios}</td>
                  <td style={{ fontSize: '0.82em' }}>{c.dioses}</td>
                  <td style={{ fontSize: '0.82em' }}>{c.aportaciones}</td>
                  <td style={{ fontSize: '0.82em', fontWeight: 'bold', color: '#D4AF37' }}>{c.dato}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <RawHtml html={CULTURAS_PRE_EXTRA} />
    </div>
  );
}
